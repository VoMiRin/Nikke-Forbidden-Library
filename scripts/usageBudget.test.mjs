import test from 'node:test';
import assert from 'node:assert/strict';
import { clientKey, createRequestLimits, createUsageBudget, remainingOutputTokens, usageMicros } from '../server/usageBudget.mjs';
import { fakeUsageFirestore } from './fixtures/usageFirestore.mjs';

const start = Date.parse('2026-12-31T14:59:59.500Z');
function fixture(env = {}) {
  let time = start;
  const { post, values } = fakeUsageFirestore();
  const restart = () => createUsageBudget({ env, now: () => time, post, documents: 'projects/test/databases/(default)/documents' });
  return { ...restart(), restart, values, advance(ms) { time += ms; } };
}

test('새 환경 변수 검증과 이전 한도 무시, 기본 20개', async () => {
  for (const key of ['ASK_DAILY_QUESTIONS', 'ASK_MONTHLY_BUDGET_USD', 'ASK_PERSON_DAILY_QUESTIONS']) {
    for (const bad of ['0', '-1', '', 'Infinity', 'abc']) {
      assert.throws(() => createUsageBudget({ env: { [key]: bad } }), new RegExp(key));
    }
  }
  const { reserve, restart, advance, values } = fixture({ ASK_DAILY_LIMIT_MAX_REQUESTS: 1, ASK_RATE_LIMIT_MAX_REQUESTS: 1 });
  for (let i = 0; i < 20; i++) assert.ok((await reserve(i % 4)).settle);
  assert.deepEqual(values(), { 'day_2026-12-31': 20, 'month_2026-12': 2_600_000 });
  assert.equal((await reserve(0)).status, 'PERSON_LIMIT');
  const result = await restart().reserve(0);
  assert.equal(result.status, 'DAILY_LIMIT');
  assert.equal(result.retryAfter, 1);
  advance(500);
  assert.ok((await reserve(0)).settle);
  assert.equal(values()['day_2027-01-01'], 1);
});

test('마지막 한 자리 동시 트랜잭션에서 하나만 승인', async () => {
  const { reserve, restart, values } = fixture({ ASK_DAILY_QUESTIONS: 1 });
  const results = await Promise.all([reserve('a'), restart().reserve('b')]);
  assert.equal(results.filter(r => r.settle).length, 1);
  assert.equal(results.filter(r => r.status === 'DAILY_LIMIT').length, 1);
  assert.deepEqual(values(), { 'day_2026-12-31': 1, 'month_2026-12': 130000 });
});

test('개인 5개는 동시 예약에 적용되고, 재시작은 개인 한도만 초기화한다', async () => {
  const { reserve, restart, advance, values } = fixture();
  const held = await Promise.all(Array.from({ length: 6 }, () => reserve('same')));
  assert.equal(held.filter(r => r.settle).length, 5);
  assert.equal(held.at(-1).status, 'PERSON_LIMIT');
  assert.ok((await restart().reserve('same')).settle);
  assert.equal(values()['day_2026-12-31'], 6);
  advance(500);
  for (let i = 0; i < 5; i++) assert.ok((await reserve('same')).settle);
  await held[0].settle({}, true);
  assert.equal((await reserve('same')).status, 'PERSON_LIMIT');
  assert.deepEqual(values(), { 'day_2026-12-31': 5, 'month_2026-12': 650000, 'day_2027-01-01': 5, 'month_2027-01': 650000 });
});

test('월 마지막 두 예약은 동시 정산해도 45달러 안에 든다', async () => {
  const { post, values } = fakeUsageFirestore();
  const month = 'test/aiUsage/month_2026-12';
  await post('commit', { writes: [{ update: { name: month, fields: { micros: { integerValue: '44740000' } } } }] });
  const ask = () => createUsageBudget({ env: {}, documents: 'test', post, now: () => start }).reserve('a');
  const results = await Promise.all([ask(), ask(), ask()]);
  assert.equal(results.filter(r => r.status === 'MONTHLY_BUDGET').length, 1);
  await Promise.all(results.filter(r => r.settle).map((r, i) => {
    const promptTokenCount = 40003;
    const candidatesTokenCount = remainingOutputTokens({}, promptTokenCount);
    const usage = { promptTokenCount, candidatesTokenCount };
    assert.ok(usageMicros(usage) <= 130000);
    assert.equal(remainingOutputTokens(usage, 1), 0);
    return r.settle(usage, Boolean(i));
  }));
  assert.deepEqual(values(), { 'month_2026-12': 45000000, 'day_2026-12-31': 2 });
  assert.equal((await ask()).status, 'MONTHLY_BUDGET');
});

test('불완전하거나 모순되는 Firestore 읽기는 승인하지 않는다', async () => {
  for (const invalid of [{ error: { status: 'UNAVAILABLE' } }, { missing: 'day' }, { value: false }, { value: ' ' }]) {
    const ops = [];
    const { reserve } = createUsageBudget({ env: {}, documents: 'test', post: async (op, data) => {
      ops.push(op);
      if (op !== 'batchGet') return {};
      const [day, month] = data.documents;
      const counter = { found: { name: day, fields: { count: { integerValue: invalid.value ?? '0' } } } };
      return [{ transaction: 't' }, { missing: month }, counter,
        ...('value' in invalid ? [] : [invalid.missing ? { missing: day } : invalid])];
    } });
    await assert.rejects(reserve('a'));
    assert.deepEqual(ops, ['batchGet', 'rollback']);
  }
});

test('월 예산에 예약까지 꼭 맞으면 승인, 자정 뒤에도 원래 달에 정산', async () => {
  const { reserve, restart, advance, values } = fixture({ ASK_MONTHLY_BUDGET_USD: '0.13' });
  const first = await reserve('a');
  const blocked = await restart().reserve('b');
  assert.equal(blocked.status, 'MONTHLY_BUDGET');
  assert.equal(blocked.retryAfter, 1);
  advance(500);
  const next = await reserve('a');
  const usage = { promptTokenCount: 100, cachedContentTokenCount: 20, candidatesTokenCount: 10, thoughtsTokenCount: 5, toolUsePromptTokenCount: 4 };
  assert.equal(usageMicros(usage), 120);
  await first.settle(usage, true);
  await first.settle({}, true);
  await next.settle({}, true);
  assert.deepEqual(values(), { 'day_2026-12-31': 1, 'month_2026-12': 120, 'day_2027-01-01': 0, 'month_2027-01': 0 });
});

test('토큰 없는 실패만 개인·일·월 한도를 돌려준다', async () => {
  const { reserve, values } = fixture({ ASK_PERSON_DAILY_QUESTIONS: 1 });
  const first = await reserve('a');
  assert.equal((await reserve('a')).status, 'PERSON_LIMIT');
  await first.settle({}, true);
  assert.deepEqual(values(), { 'day_2026-12-31': 0, 'month_2026-12': 0 });
  await (await reserve('a')).settle({ promptTokenCount: 10 }, true);
  assert.equal((await reserve('a')).status, 'PERSON_LIMIT');
  assert.deepEqual(values(), { 'day_2026-12-31': 1, 'month_2026-12': 8 });
});

test('개발에서는 저장소나 질문 예산으로 막지 않는다', async () => {
  const { reserve } = createUsageBudget({ development: true, env: { ASK_DAILY_QUESTIONS: '1' } });
  for (let i = 0; i < 25; i++) await (await reserve('a')).settle({ promptTokenCount: 10 }, false);
});

const browser = '192.0.2.10';
const other = '198.51.100.23';
const proxies = ['66.249.82.42', '192.178.14.17'];
const runKey = (chain, headers = {}) => clientKey({
  socket: { remoteAddress: '127.0.0.1' },
  headers: { host: 'example.a.run.app', 'x-forwarded-for': chain, ...headers },
}, true);
const hostingHeaders = address => ({
  host: 'fh-0123456789abcdef---example.a.run.app',
  'x-forwarded-host': 'nikkeforbiddenlibrary.com',
  'fastly-client-ip': address,
});
const hostedKey = (address, proxy) => runKey(address + ', ' + proxy, hostingHeaders(address));

test('로컬은 소켓, 직접 Cloud Run은 마지막 주소만 사용하고 임의 전달 헤더는 무시한다', () => {
  assert.equal(clientKey({ socket: { remoteAddress: browser }, headers: {
    ...hostingHeaders(other), 'x-forwarded-for': other + ', ' + proxies[0],
  } }, false), browser);
  const key = runKey(browser);
  assert.ok(!key.includes(browser));
  assert.notEqual(key, runKey(other));
  assert.equal(runKey(other + ', ' + browser, hostingHeaders(other)), key);
  assert.equal(runKey(other + ', ' + proxies[0] + ', ' + browser, hostingHeaders(other)), key);
  assert.equal(runKey('garbage, ' + browser), key);
  assert.equal(runKey(undefined, hostingHeaders(other)), runKey('127.0.0.1'));
  assert.equal(runKey(browser + ', invalid'), runKey('127.0.0.1'));
});

test('Hosting은 태그 주소, Google 중계 대역과 일치하는 두 주소를 함께 확인한다', () => {
  const key = runKey(browser);
  const [proxy] = proxies;
  const chain = browser + ', ' + proxy;
  assert.equal(hostedKey(browser, proxy), key);
  assert.equal(hostedKey(browser, proxies[1]), key);
  assert.equal(runKey(other + ', ' + chain, hostingHeaders(browser)), key);
  for (const host of ['nikkeforbiddenlibrary.web.app', 'nikkeforbiddenlibrary--test-123.web.app', 'nikkeforbiddenlibrary.firebaseapp.com']) {
    assert.equal(runKey(chain, { ...hostingHeaders(browser), 'x-forwarded-host': host }), key);
  }
  assert.notEqual(runKey(chain, { ...hostingHeaders(browser), 'x-forwarded-host': 'nikkeforbiddenlibrary.com.example.org' }), key);
  assert.notEqual(hostedKey(other, proxy), key);
  assert.notEqual(runKey(chain, { ...hostingHeaders(browser), host: 'example.a.run.app' }), key);
  assert.notEqual(runKey(chain, { ...hostingHeaders(browser), 'fastly-client-ip': undefined }), key);
  assert.notEqual(runKey(chain, hostingHeaders(other)), key);
  assert.notEqual(runKey(chain, hostingHeaders(browser + ', ' + other)), key);
  assert.notEqual(hostedKey(browser, '192.178.14.32'), key);
  assert.notEqual(hostedKey(browser, 'invalid'), key);
  assert.notEqual(runKey(browser + ', invalid, ' + proxy, hostingHeaders(browser)), key);
});

test('IPv6 표기 차이와 IPv4 매핑이 사용자를 나누지 않는다', () => {
  assert.equal(runKey('::ffff:c000:020a'), runKey(browser));
  assert.equal(runKey('2001:0db8:0:0::A, 2001:4860:4801:4004::5', hostingHeaders('2001:db8::a')), runKey('2001:db8::a'));
  assert.notEqual(hostedKey('2001:db8::b', proxies[0]), runKey('2001:db8::a'));
});

test('중계 주소가 바뀌어도 하루 5개, 분당 MCP 60회, 1시간 차단을 같은 사용자에게 적용한다', async () => {
  const { reserve } = fixture();
  const limits = createRequestLimits({ now: () => start });
  const key = i => hostedKey(browser, proxies[i % proxies.length]);
  const neighbor = hostedKey(other, proxies[0]);
  for (let i = 0; i < 5; i++) assert.ok((await reserve(key(i))).settle);
  assert.equal((await reserve(key(5))).status, 'PERSON_LIMIT');
  assert.equal((await reserve(runKey(browser))).status, 'PERSON_LIMIT');
  assert.ok((await reserve(neighbor)).settle);
  for (let i = 0; i < 60; i++) assert.equal(limits.takeRequest(key(i), 'mcp'), null);
  for (let i = 0; i < 31; i++) assert.equal(limits.takeRequest(key(i), 'mcp'), 60);
  assert.ok(limits.blocked(key(1)));
  assert.ok(limits.blocked(runKey(browser)));
  assert.equal(limits.blocked(neighbor), false);
  assert.equal(limits.takeRequest(neighbor, 'mcp'), null);
});

test('MCP 전체 분당 300회와 결과 조회 429는 차단 횟수에서 제외', () => {
  let time = 0;
  const limits = createRequestLimits({ now: () => time });
  for (let i = 0; i < 300; i++) assert.equal(limits.takeRequest(i % 5, 'mcp'), null);
  for (let i = 0; i < 32; i++) assert.equal(limits.takeRequest('new', 'mcp'), 60);
  for (let i = 0; i < 160; i++) limits.takeRequest('new', 'result');
  assert.equal(limits.blocked('new'), false);
  time += 60_000;
  assert.equal(limits.takeRequest('new', 'mcp'), null);
});

test('10분 이동 구간에서 개인 속도 제한 31번째부터 한 시간 차단', () => {
  let time = 0;
  const { takeRequest, blocked } = createRequestLimits({ now: () => time });
  for (let i = 0; i < 120; i++) assert.equal(takeRequest('a', 'search'), null);
  for (let i = 0; i < 30; i++) assert.equal(takeRequest('a', 'search'), 60);
  assert.equal(blocked('a'), false);
  time += 10 * 60_000;
  for (let i = 0; i < 60; i++) assert.equal(takeRequest('a', 'mcp'), null);
  assert.equal(takeRequest('a', 'mcp'), 60);
  assert.equal(blocked('a'), false);
  for (let i = 0; i < 150; i++) takeRequest('a', 'search');
  assert.equal(blocked('a'), true);
  assert.equal(blocked('b'), false);
  for (let i = 0; i < 10_000; i++) takeRequest(i, 'search');
  assert.equal(blocked('a'), true);
  time += 3_599_999;
  assert.equal(blocked('a'), true);
  time++;
  assert.equal(blocked('a'), false);
});

test('월 45달러 경계는 날이 바뀌어도 유지되며 다음 달에만 열린다', async () => {
  const { reserve, restart, advance, values } = fixture();
  advance(-86_400_000);
  await (await reserve('a')).settle({ candidatesTokenCount: 11_965_334 }, false);
  assert.equal(values()['month_2026-12'], 44_870_003);
  const limited = await reserve('b');
  assert.equal(limited.status, 'MONTHLY_BUDGET');
  assert.equal(limited.retryAfter, 86_401);
  advance(500);
  assert.equal((await restart().reserve('b')).status, 'MONTHLY_BUDGET');
  advance(86_400_000);
  assert.ok((await reserve('b')).settle);
});

test('정산 실패 때는 예약을 남기고 이중 환불을 시도하지 않는다', async () => {
  const { values, post } = fakeUsageFirestore();
  const { reserve } = createUsageBudget({ now: () => start, env: {}, documents: 'test', post: async (op, data) => {
    if (op === 'commit' && !data.transaction) throw new Error('connection lost');
    return post(op, data);
  } });
  const held = await reserve('a');
  await assert.rejects(held.settle({}, true), /connection lost/);
  await held.settle({}, true);
  assert.deepEqual(values(), { 'day_2026-12-31': 1, 'month_2026-12': 130_000 });
});
