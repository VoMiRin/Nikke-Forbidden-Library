import test from 'node:test';
import assert from 'node:assert/strict';
import { clientKey, createRequestLimits, createUsageBudget, usageMicros } from '../server/usageBudget.mjs';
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

test('직접 연결의 가짜 XFF는 IP를 바꾸지 못하고 프록시 앞에 덧붙인 주소는 피해자와 분리된다', () => {
  const key = (peer, xff, managed) => clientKey({ socket: { remoteAddress: peer }, headers: { 'x-forwarded-for': xff } }, managed);
  assert.equal(key('192.0.2.1', '192.0.2.2', false), '192.0.2.1');
  assert.notEqual(key('proxy', '192.0.2.2, 192.0.2.1, 192.0.2.3', true), key('proxy', '192.0.2.2, 192.0.2.3', true));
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
