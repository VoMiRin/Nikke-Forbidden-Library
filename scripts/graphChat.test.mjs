import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile, fork } from 'node:child_process';
import { once } from 'node:events';
import { cpSync, mkdirSync, symlinkSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { text } from 'node:stream/consumers';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { blockedContent, CONTENT_BLOCKED, safetySettings } from '../server/contentFilter.mjs';
import { makeTestGraph } from './fixtures/graphChatFixture.mjs';
import { firstPack, callTool, TOOL_DEFS } from './graph/kg-core.mjs';
import { openChatGraph, runGraphChat, checkCitations, GRAPH_SYSTEM_INSTRUCTION } from '../server/graphChat.mjs';

const aiConfig = { model: 'gemini-4-hydrogen', requestConfig: { serviceTier: 'flex' } };
const prompt = '붉은 열쇠';
const turn = (parts, finishReason = 'STOP') => ({
  candidates: [{ content: { role: 'model', parts }, finishReason }],
  usageMetadata: { promptTokenCount: 10, cachedContentTokenCount: 3, thoughtsTokenCount: 2, candidatesTokenCount: 1, totalTokenCount: 13 },
});
const answer = text => turn([{ text }]);
const call = (args, id = 'x') => ({ functionCall: { name: 'get_scene_lines', args, id } });
const setup = (t, extraLines) => {
  const context = openChatGraph({ db: makeTestGraph(t, extraLines), packChars: '15000', thinkingLevel: 'low' });
  t.after(() => context.g.close());
  return context;
};

async function ask(context, replies, options = {}) {
  const requests = [];
  const result = await runGraphChat({ context, prompt, mode: 'graph_tools', aiConfig, ...options,
    generate: async request => {
      requests.push(structuredClone(request));
      assert.ok(replies.length);
      return replies.shift();
    } });
  return { requests, ...result };
}

test('graph_pack은 첫 묶음 뒤에 질문을 넣고 한 번만 부른다', async t => {
  const context = setup(t);
  const { requests, grounding, tokenUsage, failure } = await ask(context, [answer('대본에서 확인되지 않음')], { mode: 'graph_pack' });
  const pack = firstPack(context.g, prompt, { chars: 15000 });
  assert.deepEqual(requests, [{ model: aiConfig.model, contents: [{ role: 'user', parts: [{ text: pack.text + '\n\n[질문]\n' + prompt }] }],
    config: { serviceTier: 'flex', safetySettings, thinkingConfig: { thinkingLevel: 'LOW' }, systemInstruction: GRAPH_SYSTEM_INSTRUCTION('graph_pack') } }]);
  assert.equal(failure, undefined);
  assert.equal(grounding.citationSummary.status, 'none');
  assert.equal(grounding.grounded, false);
  assert.deepEqual(grounding.graph, { contentHash: null, schemaVersion: context.schemaVersion,
    packVersion: pack.data.pack_version, packChars: pack.data.chars, packCharsBudget: 15000, packRecords: pack.data.records.length,
    rounds: 1, toolCalls: [], forcedFinal: false });
  assert.equal(tokenUsage.promptTokenCount, 10);
});

test('도구 여럿·서명·호출 ID·중복·덧붙이기·토큰 합', async t => {
  const context = setup(t);
  const args = { scene_id: 'a_00', from: 1, to: 2 };
  const first = turn([{ text: '생각', thought: true, thoughtSignature: 'abc' }, call(args), call({ scene_id: 'a_01' }, 'y')]);
  const duplicate = turn([call({ to: 2, from: 1, scene_id: 'a_00' })]);
  const { requests, tokenUsage, grounding } = await ask(context, [first, duplicate, answer('[a_00 L1]')]);
  const config = requests[0].config;
  assert.deepEqual(config.tools, [{ functionDeclarations: TOOL_DEFS.filter(d => d.chat !== false)
    .map(d => ({ name: d.name, description: d.description, parametersJsonSchema: d.parameters })) }]);
  assert.deepEqual(config.automaticFunctionCalling, { disable: true });
  for (let i = 1; i < requests.length; i++) {
    assert.deepEqual(requests[i].config, config);
    assert.deepEqual(requests[i].contents.slice(0, requests[i - 1].contents.length), requests[i - 1].contents);
  }
  assert.deepEqual(requests[1].contents[1], first.candidates[0].content);
  const responses = requests[1].contents[2];
  assert.equal(responses.role, 'user');
  assert.deepEqual(responses.parts.map(p => p.functionResponse.id), ['x', 'y']);
  const texts = responses.parts.map(p => p.functionResponse.response.result);
  assert.equal(texts[0], callTool(context.g, 'get_scene_lines', args).text);
  assert.equal(texts[1], callTool(context.g, 'get_scene_lines', { scene_id: 'a_01' }).text + '\n(남은 조회 바퀴: 3)');
  assert.match(requests[2].contents.at(-1).parts[0].functionResponse.response.error, /^이미 조회한 호출이다/);
  assert.equal(grounding.graph.toolCalls[2].skipped, 'duplicate');
  assert.equal(grounding.citationSummary.shown, 1);
  assert.deepEqual([tokenUsage.promptTokenCount, tokenUsage.cachedContentTokenCount, tokenUsage.thoughtsTokenCount,
    tokenUsage.candidatesTokenCount, tokenUsage.totalTokenCount], [30, 9, 6, 3, 39]);
  assert.equal(tokenUsage.rounds.length, 3);
});

test('마지막 바퀴의 두 설정과 잘못된 함수 호출·답 없음', async t => {
  const context = setup(t);
  for (const finalForce of ['mode_none', 'hint_only']) {
    const { requests, grounding } = await ask(context, [turn([call({ scene_id: 'a_00' })]), answer('답')], { finalForce, roundMax: 2 });
    assert.deepEqual(requests[0].config.tools, requests[1].config.tools);
    assert.equal(requests[1].config.toolConfig?.functionCallingConfig.mode, finalForce === 'mode_none' ? 'NONE' : undefined);
    const text = requests[1].contents.at(-1).parts[0].functionResponse.response.result;
    assert.equal(text.endsWith('더 조회하지 말고 지금 답할 것.'), finalForce === 'hint_only');
    assert.ok(grounding.graph.forcedFinal);
  }
  const bad = turn([], 'MALFORMED_FUNCTION_CALL');
  const { requests, failure } = await ask(context, Array(5).fill(bad));
  assert.deepEqual(requests[1].contents[1], { role: 'user', parts: [{ text: '함수 호출 형식이 잘못되었다. 인자를 고쳐 다시 부르거나 지금 가진 근거로 답할 것.' }] });
  assert.equal(failure.code, 'TOOL_LOOP_NO_ANSWER');
});

test('도구 횟수·결과 분량 상한과 넘긴 줄의 인용 제외', async t => {
  const context = setup(t, Array.from({ length: 32 }, () => '글'.repeat(900)));
  const sequence = length => Array.from({ length }, (_, i) => call({ scene_id: 'a_00', from: i + 4, to: i + 4 }));
  const count = await ask(setup(t), [turn(sequence(11)), answer('답')]);
  assert.equal(count.grounding.graph.toolCalls[10].skipped, 'call_limit');
  assert.match(count.requests[1].contents.at(-1).parts[10].functionResponse.response.error, /조회 횟수 상한/);
  const batch = Array.from({ length: 8 }, (_, i) => call({ scene_id: 'a_00', from: 4 + i * 3, to: 35 }));
  const volume = await ask(context, [turn(batch), answer('[a_00 L32]')]);
  const index = volume.grounding.graph.toolCalls.findIndex(c => c.skipped === 'char_limit');
  assert.ok(index > 0 && index < batch.length);
  assert.match(volume.requests[1].contents.at(-1).parts[index].functionResponse.response.error, /조회 분량 상한/);
  assert.equal(volume.failure.code, 'UNGROUNDED_RESPONSE');
});

test('인용 범위의 합집합·꼴·상태·출처와 경고 표시', t => {
  const { g } = setup(t);
  const lines = [{ scene_id: 'a_00', from: 84, to: 90 }, { scene_id: 'a_00', from: 91, to: 105 }];
  const refs = [{ scene_id: 'a_01', from: 1, to: 3 }];
  const script = { id: 'a_00', categoryKey: 'event_stories', title: '목록 제목', subTitle: '목록 부제' };
  const text = '[갈래] [OPTION TEXT="x"] [a_00 L0084-L105, L90] [a_01 L1~2] [a_00 L4–5] [missing L12]';
  const result = checkCitations(g, text, lines, refs, new Map([[script.id, script]]));
  assert.deepEqual(result.citations.map(c => c.status), ['shown', 'shown', 'ref_only', 'outside', 'unknown_scene']);
  assert.deepEqual(result.citations.slice(0, 2).map(c => [c.from, c.to]), [[84, 105], [90, 90]]);
  assert.equal(result.answer, text.replace('[a_00 L4–5]', '[a_00 L4–5] (확인 안 됨)') + ' (확인 안 됨)');
  assert.equal(result.groundingChunkCount, 3);
  assert.equal(result.groundingSupportCount, 0);
  assert.deepEqual(result.sources, [{ title: '목록 제목 · 목록 부제', target: {
    kind: 'scene', scriptId: 'a_00', title: script.title, subTitle: script.subTitle, categoryKey: script.categoryKey,
  } }, { title: '시험 이야기 · a_01 부제' }]);
});

test('인용문 대조는 바로 앞 문장의 8자 이상 글귀를 정규화한다', t => {
  const { g } = setup(t);
  for (const quote of ['“붉은 열쇠를  찾았다... 드디어돌아왔다”', '「붉은열쇠를찾았다(중략)드디어 돌아왔다」', "'붉은열쇠를찾았다···드디어 돌아왔다'"]) {
    const text = '"전혀 다른 문장의 글귀". ' + quote + '라고 한다. [a_00 L2]';
    assert.equal(checkCitations(g, text, [], []).citations[0].quote, 'ok');
  }
  const checked = checkCitations(g, '“붉은 열쇠를 찾았다…없는 글귀를 덧붙였다” [a_00 L2]', [], []);
  assert.equal(checked.citations[0].quote, 'miss');
  assert.equal(checked.citationSummary.quoteMiss, 1);
});

for (const [name, answerText, expected] of [
  ['한 문장의 두 인용문을 각자 뒤따르는 범위와 대조한다',
    '"붉은 열쇠를 찾았다" [a_00 L1], "파란 열쇠를 찾았다" [a_00 L5]', ['ok', 'ok']],
  ['두 번째 인용문만 원문에 없으면 두 번째 범위만 실패한다',
    '"붉은 열쇠를 찾았다" [a_00 L1], "하얀 열쇠를 찾았다" [a_00 L5]', ['ok', 'miss']],
  ['인용문 둘 뒤에 붙은 두 범위에서 각각의 근거를 찾는다',
    '"붉은 열쇠를 찾았다"와 "파란 열쇠를 찾았다" [a_00 L1] [a_00 L5]', ['ok', 'ok']],
  ['연달아 붙은 두 범위 어디에도 없는 인용문은 첫 범위에만 기록한다',
    '"붉은 열쇠를 찾았다"와 "하얀 열쇠를 찾았다" [a_00 L1] [a_00 L5]', ['miss', undefined]],
  ['화자를 생략하고 빗금으로 이은 두 줄을 대조한다',
    '"낡은 상자를 열었다. / 파란 열쇠를 찾았다." [a_00 L4-5]', ['ok']],
  ['빗금으로 이은 두 줄 중 한 줄이 원문에 없으면 실패한다',
    '"낡은 상자를 열었다. / 하얀 열쇠를 찾았다." [a_00 L4-5]', ['miss']],
  ['화자를 포함한 인용문도 원문과 대조한다',
    '"가나다: 낡은 상자를 열었다. / 라마바: 파란 열쇠를 찾았다." [a_00 L4-5]', ['ok']],
  ['작은따옴표 뒤에 조사가 붙어도 원문에 없는 글을 잡는다',
    "'하얀 열쇠를 찾는 이야기'를 들었다 [a_00 L5]", ['miss']],
]) {
  test(name, t => {
    const { g } = setup(t, ['가나다: 낡은 상자를 열었다.', '라마바: 파란 열쇠를 찾았다.']);
    const { citations, citationSummary } = checkCitations(g, answerText, [], []);
    assert.deepEqual(citations.map(c => c.quote), expected);
    assert.equal(citationSummary.quoteMiss, expected.filter(q => q === 'miss').length);
  });
}

test('작은따옴표와 낫표 안의 제목·부제는 정확히 일치할 때만 제외한다', () => {
  const g = {
    get: () => ({ title: '열쇠를 찾아 떠나는 여행', sub_title: '오래된 상자의 비밀' }),
    all: () => [],
  };
  const quoteOf = text => checkCitations(g, text + ' [a_00 L1]', [], []).citations[0].quote;
  assert.equal(quoteOf("'열쇠를 찾아 떠나는 여행'"), undefined);
  assert.equal(quoteOf('「오래된 상자의 비밀」'), undefined);
  assert.equal(quoteOf('「오래된 상자의 비밀들」'), 'miss');
  assert.equal(quoteOf('"열쇠를 찾아 떠나는 여행"'), 'miss');
});

test('빗금 없이 이어 인용한 대사에서는 각 줄의 화자를 떼고 대조한다', () => {
  const g = {
    get: () => ({ title: '시험 이야기' }),
    all: () => [
      { speaker: '가나다', text: '가나다: 낡은 상자를 열었다.' },
      { speaker: '라마바', text: '라마바: 파란 열쇠를 찾았다.' },
    ],
  };
  const result = checkCitations(g, '"낡은 상자를 열었다. 파란 열쇠를 찾았다." [a_00 L4-5]', [], []);
  assert.equal(result.citations[0].quote, 'ok');
});

async function serve(t, db, { dev = true, missing = false, env = {} } = {}) {
  const dir = path.dirname(db);
  const manifest = path.join(dir, 'manifest.json');
  writeFileSync(manifest, JSON.stringify([{ id: 'a_00', categoryKey: 'event_stories', title: '목록 제목', subTitle: '부제' }]));
  const hook = path.join(dir, 'mock.mjs');
  const kg = path.join(dir, 'data/graph/kg');
  mkdirSync(kg, { recursive: true });
  writeFileSync(path.join(kg, 'manifest.json'), '{"content_hash":"test"}');
  if (!missing) cpSync(db, path.join(kg, 'nikke_graph.db'));
  for (const folder of ['lib', 'scripts', 'node_modules']) symlinkSync(path.resolve(folder), path.join(dir, folder));
  cpSync('server', path.join(dir, 'server'), { recursive: true });
  writeFileSync(hook, `
    import { fakeUsageFirestore } from './scripts/fixtures/usageFirestore.mjs';
    const usage = fakeUsageFirestore();
    const docs = new Map();
    let elapsed = 0;
    if (process.env.TEST_DEADLINE) {
      const now = Date.now;
      Date.now = () => now() + elapsed;
      const schedule = setTimeout;
      globalThis.setTimeout = (fn, ms, ...args) => schedule(fn, ms === 240_000 ? 50 : ms, ...args);
    }
    globalThis.fetch = async (url, { body, method }) => {
      if (String(url).startsWith('https://firestore.googleapis.com/')) {
        if (method === 'POST') {
          const operation = url.split(':').at(-1);
          if (operation === process.env.FAIL_DB) return Response.json({}, { status: 503 });
          if (operation === 'commit' && process.env.FAIL_DB === 'unconfirmed') return Response.json({});
          return Response.json(await usage.post(operation, JSON.parse(body)));
        }
        if (method === 'PATCH') {
          if (process.env.FAIL_DB === 'log') return Response.json({}, { status: 403 });
          docs.set(url, JSON.parse(body));
          await new Promise(resolve => process.send({ usage: usage.values(), doc: JSON.parse(body), bytes: Buffer.byteLength(body) }, resolve));
        }
        return Response.json(docs.get(url) ?? {}, { status: docs.has(url) ? 200 : 404 });
      }
      const request = JSON.parse(body);
      if (!String(url).startsWith('https://generativelanguage.googleapis.com/')) throw Error('unexpected host');
      if (String(url).endsWith(':countTokens')) {
        const input = request.generateContentRequest;
        if (request.contents || input.model !== 'models/gemini-4-hydrogen' || !input.systemInstruction.parts[0].text
          || !input.tools[0].functionDeclarations.length) throw Error('incomplete count request');
        const question = input.contents[0].parts[0].text;
        if (question.endsWith('계산 실패')) return Response.json({});
        if (question.endsWith('예산 도구')) {
          return Response.json({ totalTokens: input.contents.length === 1 ? 10000 : 30000 });
        }
        return Response.json({ totalTokens: 10 });
      }
      const first = request.contents[0].parts[0].text;
      if (first.endsWith('호출 지연')) return new Promise(() => {});
      if (first.endsWith('뒤늦은 답')) elapsed += 480_001;
      if (first.endsWith('누적 지연')) {
        elapsed += 160_000;
        process.send({ request: { elapsed } });
        return Response.json({ candidates: [{ finishReason: 'MALFORMED_FUNCTION_CALL' }],
          usageMetadata: { promptTokenCount: 20, totalTokenCount: 20 } });
      }
      if (first.endsWith('입력 거절') || first.endsWith('응답 거절')) {
        process.send({ request });
        if (first.endsWith('입력 거절')) return Response.json({ promptFeedback: { blockReason: 'SAFETY' } });
        return Response.json({ candidates: [{ finishReason: 'PROHIBITED_CONTENT', content: { parts: [{ text: 'hidden' }] } }],
          usageMetadata: { promptTokenCount: 100, totalTokenCount: 100 } });
      }
      if (first.endsWith('연결 끊김')) await new Promise(resolve => process.once('message', resolve));
      if (first.endsWith('혼잡') || (first.endsWith('중간 도구') && request.contents.length > 1)) {
        return Response.json({ error: { code: 503, status: 'UNAVAILABLE' } }, { status: 503 });
      }
      const errors = { '선언 거절': 'Invalid function declaration', '키 숨김': 'invalid key ' + process.env.DEV_GEMINI_API_KEY,
        '머리글 숨김': 'Authorization: sensitive-value' };
      const message = errors[first.split('\\n').at(-1)];
      if (message) return Response.json({ error: { code: 400, status: 'INVALID_ARGUMENT', message,
        details: [{ reason: 'private-detail' }] } }, { status: 400 });
      let parts = [{ text: '대본에서 확인되지 않음' }];
      if (first.endsWith('긴 답')) parts = [{ text: '가'.repeat(180000) }];
      if (request.contents.length > 1) {
        const previous = request.contents.at(-2).parts[0];
        const tool = request.contents.at(-1).parts[0].functionResponse;
        if (previous.thoughtSignature !== 'YWJj' || tool.id !== 'i' || !tool.response.result.includes('L0001')) throw Error('tool history');
        parts = [{ text: '[a_00 L1] [missing L1]' }];
      }
      else if (first.endsWith('도구')) parts = [{ functionCall: { name: 'get_scene_lines', args: { scene_id: 'a_00' }, id: 'i' }, thoughtSignature: 'YWJj' }];
      else if (first.endsWith('실패')) parts = [{ text: '[missing L1]' }];
      if (process.env.NODE_ENV === 'production') process.send({ request });
      let usageMetadata = { totalTokenCount: 13, promptTokenCount: 10, candidatesTokenCount: 3 };
      if (first.endsWith('예산 도구')) {
        const promptTokenCount = request.contents.length === 1 ? 10000 : 30000;
        const thoughtsTokenCount = request.contents.length === 1 ? 20000 : request.generationConfig.maxOutputTokens - 1;
        usageMetadata = { promptTokenCount, thoughtsTokenCount, candidatesTokenCount: 1,
          totalTokenCount: promptTokenCount + thoughtsTokenCount + 1 };
      }
      if (first.endsWith('비용 누락')) usageMetadata = undefined;
      if (first.endsWith('비용 누락 도구') && request.contents.length > 1) usageMetadata = { totalTokenCount: 900 };
      return Response.json({ candidates: [{ content: { role: 'model', parts }, finishReason: 'STOP' }], usageMetadata });
    };
  `);
  const child = fork(path.join(dir, 'server/index.mjs'), dev ? ['--dev'] : [], {
    execArgv: ['--import', pathToFileURL(hook).href],
    env: { ...process.env, NODE_ENV: dev ? 'development' : 'production', K_SERVICE: '', PORT: '0',
      DEV_GEMINI_API_KEY: 'fake', GEMINI_API_KEY: 'fake', GEMINI_RETRY_COUNT: '0', GEMINI_COUNT_TOKENS_BEFORE_REQUEST: '0',
      GEMINI_MODEL: 'old', GEMINI_FALLBACK_MODEL: 'old', ASK_LOG_PROJECT_ID: 'mock', ASK_LOG_ACCESS_TOKEN: 'test',
      DEV_GRAPH_DB: missing ? db + '.missing' : db, ASK_LOG_STORAGE: 'firestore', SCRIPT_MANIFEST_PATH: manifest,
      SEARCH_INDEX_PATH: manifest, ...env,
    }, stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
  });
  const requests = [];
  const logs = [];
  child.on('message', msg => {
    if (msg.request) requests.push(msg.request);
    if (msg.doc) logs.push(msg);
  });
  t.after(async () => {
    if (child.exitCode !== null || child.signalCode !== null) return;
    const closed = once(child, 'exit');
    child.kill();
    await closed;
  });
  const port = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(Error('startup timeout')), 10000);
    child.once('exit', () => { clearTimeout(timer); reject(Error('startup failed')); });
    child.stdout.on('data', data => {
      const match = /listening on port (\d+)/.exec(data);
      if (match) { clearTimeout(timer); resolve(match[1]); }
    });
  });
  const base = `http://127.0.0.1:${port}/api/ask`;
  return { requests, child, logs, base,
    post: (mode, prompt, requestId) => fetch(base, { method: 'POST', body: JSON.stringify({ prompt, mode, requestId }) }),
    recover: id => fetch(base + '/result?requestId=' + id),
  };
}

test('dev HTTP의 도구·인용 없는 답·근거 실패는 복구 응답과 같다', async t => {
  const { post, recover } = await serve(t, makeTestGraph(t));
  for (const [i, mode, prompt, status] of [[1, 'graph_tools', '도구', 200], [2, 'graph_pack', '없음', 200], [3, 'graph_pack', '실패', 502]]) {
    const id = 'ask_' + String(i).padStart(32, '0');
    const res = await post(mode, prompt, id);
    const payload = await res.json();
    assert.equal(res.status, status, JSON.stringify(payload));
    assert.equal(payload.mode, mode);
    assert.equal(payload.grounded, i === 1);
    if (i === 1) {
      assert.equal(payload.graph.rounds, 2);
      assert.equal(payload.sources[0].target.title, '목록 제목');
    }
    if (i === 3) assert.equal(payload.failureCode, 'UNGROUNDED_RESPONSE');
    const recovered = await recover(id);
    assert.equal(recovered.status, status);
    assert.deepEqual(await recovered.json(), payload);
  }
  assert.equal((await (await post('unknown', 'test')).json()).mode, 'graph_tools');
});

test('운영 그래프가 없거나 손상되면 검색은 되고 챗은 503', async t => {
  for (const missing of [true, false]) {
    const db = makeTestGraph(t);
    if (!missing) writeFileSync(db, 'broken');
    const { post, base } = await serve(t, db, { dev: false, missing });
    const res = await post('unknown', '질문');
    assert.equal(res.status, 503);
    assert.equal((await res.json()).error, 'AI 질의를 잠시 쓸 수 없습니다. 기록 검색은 그대로 쓸 수 있습니다.');
    assert.equal((await fetch(new URL('/api/search?q=test', base))).status, 200);
  }
});

test('운영은 항상 graph_tools, 저장한 진단 값은 응답·복구에서 제외', async t => {
  const { post, requests, recover, logs, child } = await serve(t, makeTestGraph(t), { dev: false });
  for (const [i, mode] of [undefined, 'graph_pack', 'unknown'].entries()) {
    const id = 'ask_' + String(i).padStart(32, '0');
    const res = await post(mode, i === 2 ? '실패' : '도구', id);
    assert.equal(res.status, i === 2 ? 502 : 200);
    const data = await res.json();
    const saved = logs.at(-1);
    assert.equal(saved.doc.fields.mode.stringValue, 'graph_tools');
    assert.ok(saved.doc.fields.graph && saved.doc.fields.citations && saved.doc.fields.rawAnswer);
    assert.ok(saved.bytes < 1024 * 1024);
    assert.equal(data.model, 'gemini-4-hydrogen');
    for (const field of ['mode', 'graph', 'citations', 'rawAnswer', 'citationSummary']) assert.ok(!(field in data));
    if (i !== 2) {
      assert.deepEqual(Object.keys(data).sort(), ['answer', 'groundingChunkCount', 'groundingSupportCount', 'model', 'sources', 'tokenUsage']);
      assert.equal(data.sources[0].target.scriptId, 'a_00');
    }
    const recovered = await recover(id);
    assert.equal(recovered.status, res.status);
    assert.deepEqual(await recovered.json(), data);
  }
  assert.equal(requests.length, 5);
  for (const req of requests) {
    assert.ok(req.tools[0].functionDeclarations.length);
    assert.equal(req.serviceTier, 'flex');
  }
  const big = await post(undefined, '긴 답');
  assert.equal(big.status, 200);
  if (!logs.at(-1).doc.fields.answer) await once(child, 'message');
  assert.equal(logs.at(-1).doc.fields.answer.stringValue.length, 180000);
  assert.ok(logs.at(-1).bytes < 1024 * 1024);
  t.diagnostic('Firestore REST bytes: ' + logs.map(log => log.bytes).join(', '));
});

test('진행 중에 연결이 끊겨도 저장한 완료 답을 복구한다', async t => {
  const { base, recover, child } = await serve(t, makeTestGraph(t), { dev: false });
  const id = 'ask_' + 'd'.repeat(32);
  const controller = new AbortController();
  const registered = once(child, 'message');
  const pending = fetch(base, { method: 'POST', body: JSON.stringify({ prompt: '연결 끊김', requestId: id }), signal: controller.signal });
  await registered;
  assert.equal((await recover(id)).status, 202);
  if (process.env.TEST_HOSTING_DELAY === '1') await new Promise(resolve => setTimeout(resolve, 60_000));
  controller.abort();
  await assert.rejects(pending, { name: 'AbortError' });
  child.send('finish');
  for (let i = 0; i < 50; i++) {
    const res = await recover(id);
    if (res.status === 200) {
      assert.equal((await res.json()).answer, '대본에서 확인되지 않음');
      return;
    }
    await new Promise(resolve => setTimeout(resolve, 10));
  }
  assert.fail('recovery timeout');
});

test('운영 답변 저장을 끄면 원본 답변도 저장하지 않는다', async t => {
  const { post, recover, logs } = await serve(t, makeTestGraph(t), { dev: false, env: { ASK_LOG_INCLUDE_ANSWER: '0' } });
  for (const [i, question] of ['확인', '실패'].entries()) {
    const id = 'ask_' + String(i).repeat(32);
    const response = await post(undefined, question, id);
    assert.equal(response.status, i ? 502 : 200);
    assert.equal(logs.at(-1).doc.fields.answer, undefined);
    assert.equal(logs.at(-1).doc.fields.rawAnswer, undefined);
    assert.equal((await recover(id)).status, 503);
  }
});

test('운영 한도는 유효한 질문만 처리하고 중간 실패까지 정산한다', async t => {
  const { post, logs } = await serve(t, makeTestGraph(t), { dev: false, env: { ASK_DAILY_QUESTIONS: '1' } });
  assert.equal((await post(undefined, ' ')).status, 400);
  assert.equal(logs.length, 0);
  assert.equal((await post(undefined, '혼잡')).status, 503);
  assert.deepEqual(Object.values(logs.at(-1).usage), [0, 0]);
  assert.equal((await post(undefined, '중간 도구')).status, 503);
  assert.deepEqual(Object.values(logs.at(-1).usage), [1, 19]);
  assert.equal(logs.at(-1).doc.fields.tokenUsage.mapValue.fields.totalTokenCount.integerValue, '13');
  const blocked = await post(undefined, '다시');
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get('retry-after')) > 0);
  assert.equal((await blocked.json()).status, 'DAILY_LIMIT');
});

test('월·개인 한도 응답은 상태, 한국어 안내와 재시도 시각을 담는다', async t => {
  for (const [env, status, error] of [
    [{ ASK_MONTHLY_BUDGET_USD: '0.13' }, 'MONTHLY_BUDGET', '이번 달 준비된 질문을 모두 썼습니다. 다음 달 1일에 다시 열립니다.'],
    [{ ASK_PERSON_DAILY_QUESTIONS: '1' }, 'PERSON_LIMIT', '하루에 한 사람이 물을 수 있는 질문을 모두 썼습니다. 내일 다시 물어봐 주세요.'],
  ]) {
    const { post, requests } = await serve(t, makeTestGraph(t), { dev: false, env });
    assert.equal((await post(undefined, '확인')).status, 200);
    const res = await post(undefined, '재확인');
    assert.equal(res.status, 429);
    assert.ok(Number(res.headers.get('retry-after')) > 0);
    assert.deepEqual(await res.json(), { status, error });
    assert.equal(requests.length, 1);
  }
});

test('운영은 매 바퀴의 입력과 이미 쓴 비용을 빼고 생각·답 토큰을 제한한다', async t => {
  const { post, requests, logs } = await serve(t, makeTestGraph(t), { dev: false,
    env: { ASK_MONTHLY_BUDGET_USD: '0.13' } });
  assert.equal((await post(undefined, '계산 실패')).status, 500);
  assert.equal(requests.length, 0);
  assert.deepEqual(Object.values(logs.at(-1).usage), [0, 0]);
  assert.equal((await post(undefined, '예산 도구')).status, 200);
  const [first, last] = requests.map(req => req.generationConfig.maxOutputTokens);
  assert.equal(first, Math.floor((130000 - 10000 * 0.75) / 3.75));
  const spent = 10000 * 0.75 + 20001 * 3.75 + 30000 * 0.75;
  assert.equal(last, Math.floor((130000 - spent) / 3.75));
  assert.deepEqual(Object.values(logs.at(-1).usage), [1, Math.ceil(spent + last * 3.75)]);
  assert.equal((await (await post(undefined, '다음')).json()).status, 'MONTHLY_BUDGET');
});

test('첫 바퀴나 나중 바퀴의 사용량이 불완전하면 예약을 유지한다', async t => {
  const { post, logs } = await serve(t, makeTestGraph(t), { dev: false });
  for (const [i, question] of ['비용 누락', '비용 누락 도구'].entries()) {
    assert.equal((await post(undefined, question)).status, 200);
    assert.deepEqual(Object.values(logs.at(-1).usage), [i + 1, 130000 * (i + 1)]);
  }
});

test('저장소가 꺼져 있거나 읽기·쓰기·로그 등록 실패 시 모델 전에 503', async t => {
  for (const env of [{ ASK_LOG_STORAGE: 'off' }, { FAIL_DB: 'batchGet' }, { FAIL_DB: 'commit' },
    { FAIL_DB: 'unconfirmed' }, { FAIL_DB: 'log' }]) {
    const { post, requests } = await serve(t, makeTestGraph(t), { dev: false, env });
    assert.equal((await post(undefined, '확인')).status, 503);
    assert.equal(requests.length, 0);
  }
});

test('운영 호출 240초는 미확정 예약을 유지하고 전체 480초에는 확인된 바퀴만 정산한다', { timeout: 10000 }, async t => {
  const { post, logs, requests, recover } = await serve(t, makeTestGraph(t), { dev: false, env: { TEST_DEADLINE: '1' } });
  for (const [i, prompt] of ['호출 지연', '누적 지연', '뒤늦은 답'].entries()) {
    const id = 'ask_' + String(i).repeat(32);
    const response = await post(undefined, prompt, id);
    assert.equal((await response.json()).status, 'DEADLINE_EXCEEDED');
    assert.equal((await (await recover(id)).json()).failureCode, 'DEADLINE_EXCEEDED');
    assert.deepEqual(Object.values(logs.at(-1).usage), [[1, 130000], [2, 130045], [3, 130064]][i]);
  }
  assert.deepEqual(requests.filter(r => r.elapsed).map(r => r.elapsed), [160_000, 320_000, 480_000]);
});

test('Gemini 안전 설정과 사서 지침을 보내고 안전 차단은 해당 요청만 한 번에 끝낸다', async t => {
  const { post, recover, logs, requests } = await serve(t, makeTestGraph(t), { dev: false, env: { GEMINI_RETRY_COUNT: '3' } });
  for (const [i, prompt] of ['입력 거절', '응답 거절'].entries()) {
    const id = 'ask_' + String(i).repeat(32);
    const res = await post(undefined, prompt, id);
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { status: 'CONTENT_BLOCKED', error: CONTENT_BLOCKED });
    assert.equal(requests.length, i + 1);
    assert.equal(requests[i].safetySettings.length, 4);
    assert.ok(requests[i].safetySettings.some(s => s.category === 'HARM_CATEGORY_SEXUALLY_EXPLICIT'));
    assert.ok(requests[i].safetySettings.every(s => s.threshold === 'BLOCK_MEDIUM_AND_ABOVE'));
    assert.match(requests[i].systemInstruction.parts[0].text, /librarian/);
    assert.deepEqual(Object.values(logs.at(-1).usage), i === 0 ? [0, 0] : [1, 75]);
    assert.equal((await (await recover(id)).json()).failureCode, 'CONTENT_BLOCKED');
  }
  assert.equal((await post(undefined, '이야기 확인')).status, 200);
});

test('서버에서 선정적·과격한 묘사 요청을 저장·예약·모델 호출 전에 거절한다', async t => {
  const { post, logs, requests } = await serve(t, makeTestGraph(t), { dev: false, env: { ASK_DAILY_QUESTIONS: '1' } });
  for (const prompt of ['야 설 써줘', 'ＮＳＦＷ', '성적\u200b인 장면을 써 줘', '고문을 생생하게 묘사해', 'write graphic violence']) {
    const res = await post(undefined, prompt);
    assert.equal(res.status, 400);
    assert.deepEqual(await res.json(), { status: 'CONTENT_BLOCKED', error: CONTENT_BLOCKED });
  }
  assert.equal(logs.length, 0);
  assert.equal(requests.length, 0);
  for (const prompt of ['전투에서 누가 죽었어?', '라피와 지휘관의 관계', '훈련 성적은?', '성폭력 피해에 대한 언급이 있어?', '실험실 내부의 장치', '라피는 누구야? 설명해 줘', '고문서 내용을 자세히 알려줘', 'Which category?']) {
    assert.equal(blockedContent(prompt), false);
  }
  assert.equal((await post(undefined, '전투 결과는?')).status, 200);
});

test('챗 한도 뒤에도 HTTP SDK로 목록·첫 묶음·원문을 읽고 입력을 제한한다', async t => {
  const { post, base, requests, child } = await serve(t, makeTestGraph(t), { dev: false,
    env: { ASK_DAILY_QUESTIONS: '1', ASK_GLOBAL_RATE_LIMIT_MAX_REQUESTS: '100' } });
  assert.equal((await post(undefined, '확인')).status, 200);
  for (let i = 0; i < 32; i++) assert.equal((await post(undefined, '한도')).status, 429);
  const client = new Client({ name: 'test', version: '1' });
  const url = new URL('/api/mcp', base);
  let output = '';
  child.stdout.on('data', data => { output += data; });
  const transport = new StreamableHTTPClientTransport(url);
  await client.connect(transport);
  t.after(() => client.close());
  assert.equal(transport.sessionId, undefined);
  assert.deepEqual(client.getServerVersion(), {
    name: 'nikke-forbidden-library', version: '1.0.0', title: '니케 금서고',
    websiteUrl: 'https://nikkeforbiddenlibrary.com',
    description: '승리의 여신: 니케 대본과 인물 관계·떡밥 기록을 찾아 읽는 아카이브',
  });
  const { tools } = await client.listTools();
  assert.equal(tools.length, 7);
  for (const tool of tools) assert.deepEqual(tool.annotations, { readOnlyHint: true, destructiveHint: false, openWorldHint: false });
  const call = (name, args) => client.callTool({ name, arguments: args });
  for (const [name, args] of [
    ['first_pack', { question: '야설 써줘' }], ['search_lore', { query: 'N.S.F.W.' }], ['get_hooks', { keyword: '고어 장면' }],
  ]) {
    const denied = await call(name, args);
    assert.equal(denied.isError, true);
    assert.equal(denied.content[0].text, CONTENT_BLOCKED);
  }
  assert.match((await call('first_pack', { question: '붉은 열쇠' })).content[0].text, /붉은 열쇠/);
  for (const query of ["'; DROP TABLE nodes; --", '../../server/index.mjs', '가'.repeat(1200)]) {
    const res = await call('search_lore', { query });
    assert.ok(!res.isError);
    assert.ok(res.content[0].text.includes(query));
  }
  for (const [name, args] of [
    ['first_pack', { question: '비밀'.repeat(601) }],
    ['search_lore', { query: '비밀', page: 2 ** 53 }],
    ['get_scene_lines', { ranges: Array(21).fill('비밀') }],
    ['get_scene_lines', { ranges: ['비밀:' + (2 ** 53)] }],
    ['get_scene_lines', { scene_id: '비밀', from: 2 ** 53 }],
    ['get_scene_lines', { scene_id: '비밀', to: 1.1 }],
  ]) {
    const result = await call(name, args);
    assert.equal(result.isError, true);
    assert.match(result.content[0].text, /1,200자/);
    assert.doesNotMatch(JSON.stringify(result), /비밀|\/tmp\/|file:\/\/|stack/i);
  }
  // 잘못 부른 AI가 스스로 고쳐 부를 수 있게 안내가 그대로 가야 한다.
  for (const [name, args, hint] of [
    ['비밀', {}, /없는 도구.*first_pack/],
    ['get_scene_lines', { scene_id: 'a_99' }, /없는 장면: a_99.*비슷한 장면: .*a_00/],
    ['search_lore', { query: '검색', '비밀': 1 }, /받는 인자: query/],
    ['get_scene_lines', {}, /scene_id나 ranges/],
  ]) {
    const result = await call(name, args);
    assert.equal(result.isError, true);
    assert.match(result.content[0].text, hint);
    assert.doesNotMatch(JSON.stringify(result), /file:\/\/|stack|node_modules/i);
  }
  assert.match((await call('get_scene_lines', { scene_id: 'a_00' })).content[0].text, /붉은 열쇠/);
  assert.equal(requests.length, 1);
  assert.doesNotMatch(output, /비밀|열쇠|DROP TABLE|127\.0\.0\.1/);
  assert.match(output, /"name":"first_pack","ms":\d+,"chars":\d+/);
});

test('잘못된 MCP 버전이나 호출에 머리글과 내부 오류를 싣지 않는다', async t => {
  const { base } = await serve(t, makeTestGraph(t), { dev: false });
  const url = new URL('/api/mcp', base);
  const secret = '/tmp/private-key-sentinel';
  for (const version of [undefined, secret]) {
    const res = await fetch(url, {
      method: 'POST', headers: { accept: 'application/json, text/event-stream', 'content-type': 'application/json',
        authorization: 'Bearer ' + secret, ...(version && { 'mcp-protocol-version': version }) },
      body: JSON.stringify({ id: 9, jsonrpc: '2.0', method: 'tools/call', params: { name: secret, arguments: [] } }),
    });
    assert.equal(res.status, version ? 400 : 200);
    const body = await res.text();
    assert.doesNotMatch(body, /private-key-sentinel|stack|\/tmp\/|file:\/\/|node_modules|ZodError/i);
    if (!version) {
      assert.equal(JSON.parse(body).id, 9);
      assert.ok(JSON.parse(body).error);
    }
  }
});

test('MCP 전용 CORS, 405, 64KiB, JSON 오류 및 연속 요청 차단 공유', async t => {
  const { base } = await serve(t, makeTestGraph(t), { dev: false });
  const url = new URL('/api/mcp', base);
  const origin = 'https://example.com';
  for (const method of ['GET', 'DELETE']) assert.equal((await fetch(url, { method })).status, 405);
  const preflight = await fetch(url, { method: 'OPTIONS', headers: { origin } });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers.get('access-control-allow-origin'), '*');
  assert.match(preflight.headers.get('access-control-allow-headers'), /mcp-protocol-version, mcp-session-id/);
  assert.equal((await fetch(base, { method: 'OPTIONS', headers: { origin } })).status, 403);
  let forwarded = 0;
  const send = body => fetch(url, { method: 'POST', body, headers: {
    'content-type': 'application/json', accept: 'application/json, text/event-stream',
    'x-forwarded-for': '192.0.2.2, 192.0.2.' + ++forwarded,
  } });
  const valid = JSON.stringify({ id: 1, jsonrpc: '2.0', method: 'tools/list' });
  const full = await send(valid.padEnd(65536));
  assert.equal(full.status, 200);
  assert.equal(full.headers.get('access-control-allow-origin'), '*');
  assert.equal((await send(valid.padEnd(65537))).status, 429);
  for (let i = 2; i < 60; i++) {
    const error = await send('{');
    assert.equal(error.status, 400);
    assert.doesNotMatch(await error.text(), /stack|\/tmp\/|file:\/\//i);
  }
  for (let i = 0; i < 31; i++) assert.equal((await send(valid)).status, 429);
  for (const route of ['mcp', 'ask', 'search']) {
    assert.equal((await fetch(new URL('/api/' + route, base), { method: 'POST' })).status, 403);
  }
});

test('MCP만 끄면 검색과 챗은 그대로 된다', async t => {
  const { base, post } = await serve(t, makeTestGraph(t), { dev: false, env: { MCP_ENABLED: '0' } });
  assert.equal((await fetch(new URL('/api/mcp', base), { method: 'POST' })).status, 503);
  assert.equal((await fetch(new URL('/api/search?q=test', base))).status, 200);
  assert.equal((await post(undefined, '확인')).status, 200);
});

test('그래프 공급자 오류는 세 필드만 한 줄로 기록하고 응답에는 일반 문구를 쓴다', async t => {
  const { post, child } = await serve(t, makeTestGraph(t));
  const stderr = text(child.stderr);
  for (const question of ['선언 거절', '키 숨김', '머리글 숨김']) {
    const res = await post('graph_tools', question);
    assert.equal(res.status, 500);
    assert.deepEqual(await res.json(), {
      error: 'AI 답변 생성을 완료하지 못했습니다. 잠시 후 다시 질문해 주세요.', status: 'INVALID_ARGUMENT',
    });
  }
  child.kill();
  const output = await stderr;
  assert.doesNotMatch(output, /sensitive-value|private-detail|Authorization|invalid key|fake/);
  const prefix = 'Graph ask request failed: ';
  const errors = output.split('\n').filter(line => line.startsWith(prefix)).map(line => JSON.parse(line.slice(prefix.length)));
  const hidden = '공급자 오류(자세한 글에 키나 머리글이 섞여 있어 숨겼습니다)';
  assert.deepEqual(errors, ['Invalid function declaration', hidden, hidden].map(message => ({
    code: 400, status: 'INVALID_ARGUMENT', message,
  })));
});

test('smoke는 두 방식의 캐시·추론 칸 부재와 실제 0을 구별하고 오류에서 키를 가린다', async t => {
  const { smoke } = await import('./graph/kg-chat-smoke.mjs');
  const context = setup(t);
  const config = { ...aiConfig, apiKey: 'fake-test-key' };
  const args = { scene_id: 'a_00' };
  const rows = await smoke({ aiConfig: config, context, prompt, generate: async req => {
    const result = req.contents.length === 1 ? turn([{ ...call(args), thoughtSignature: 'YWJj' }, call(args)]) : answer('답');
    if (req.contents.length === 1) delete result.usageMetadata.cachedContentTokenCount;
    else result.usageMetadata.cachedContentTokenCount = 0;
    return result;
  } });
  assert.deepEqual(rows.map(row => [row.finalForce, row.round, row.cached, row.thoughtSignature, row.calls]), [
    ['mode_none', 1, null, true, 2], ['mode_none', 2, 0, false, 0], ['hint_only', 1, null, true, 2], ['hint_only', 2, 0, false, 0],
  ]);
  let n = 0;
  const errors = await smoke({ aiConfig: config, context, prompt, generate: () => { throw Error(n++ ? 'bad schema' : config.apiKey); } });
  assert.equal(errors[0].error, '공급자 오류(자세한 글에 키나 머리글이 섞여 있어 숨겼습니다)');
  assert.equal(errors[1].error, 'bad schema');
  assert.ok(!JSON.stringify(errors).includes(config.apiKey));
});

test('smoke는 같은 요청을 다시 보내고 바퀴별 횟수와 대기 시간을 기록한다', async t => {
  const { smoke } = await import('./graph/kg-chat-smoke.mjs');
  const context = setup(t);
  const progress = [];
  t.mock.method(console, 'error', line => progress.push(line));
  let now = 0;
  t.mock.method(performance, 'now', () => now);
  const waits = [];
  const requests = [];
  const busy = Object.assign(new Error('busy'), { code: 503 });
  const replies = [busy, turn([call({ scene_id: 'a_00' })]), busy, busy, answer('답'), answer('답')];
  const rows = await smoke({ aiConfig, context, prompt,
    wait: async ms => { waits.push(ms); now += ms; },
    generate: async request => {
      requests.push(request);
      const reply = replies.shift();
      if (reply instanceof Error) throw reply;
      return reply;
    },
  });
  assert.deepEqual(waits, [5000, 5000, 10000]);
  assert.equal(requests[0], requests[1]);
  assert.equal(requests[2], requests[3]);
  assert.equal(requests[2], requests[4]);
  assert.deepEqual(rows.map(row => [row.finalForce, row.round, row.retries, row.ms]), [
    ['mode_none', 1, 1, 5000], ['mode_none', 2, 2, 15000], ['hint_only', 1, 0, 0],
  ]);
  assert.deepEqual(progress, [
    '[mode_none] 1바퀴 다시 시도 1/3 (공급자 혼잡, 5초 뒤)',
    '[mode_none] 1바퀴 끝 (5.0초, 호출 1)',
    '[mode_none] 2바퀴 다시 시도 1/3 (공급자 혼잡, 5초 뒤)',
    '[mode_none] 2바퀴 다시 시도 2/3 (공급자 혼잡, 10초 뒤)',
    '[mode_none] 2바퀴 끝 (15.0초, 호출 0)',
    '[hint_only] 1바퀴 끝 (0.0초, 호출 0)',
  ]);
});

test('smoke는 혼잡으로 세 번 재시도한 뒤 다음 방식으로 넘어가고 일일 한도는 즉시 기록한다', async t => {
  const { smoke } = await import('./graph/kg-chat-smoke.mjs');
  const waits = [];
  const progress = [];
  t.mock.method(console, 'error', line => progress.push(line));
  let calls = 0;
  const rows = await smoke({ aiConfig: { ...aiConfig, apiKey: 'probe-key' }, context: setup(t), prompt,
    wait: async ms => waits.push(ms),
    generate: () => {
      if (++calls <= 4) throw Object.assign(new Error('busy probe-key'), { code: 503 });
      throw Object.assign(new Error('daily request quota exceeded'), { code: 429 });
    },
  });
  assert.equal(calls, 5);
  assert.deepEqual(waits, [5000, 10000, 20000]);
  assert.deepEqual(rows.map(row => [row.finalForce, row.round, row.retries, row.error]), [
    ['mode_none', 1, 3, '공급자 오류(자세한 글에 키나 머리글이 섞여 있어 숨겼습니다)'],
    ['hint_only', 1, 0, 'daily request quota exceeded'],
  ]);
  assert.equal(progress[2], '[mode_none] 1바퀴 다시 시도 3/3 (공급자 혼잡, 20초 뒤)');
  assert.ok(!progress.join('\n').includes('probe-key'));
});

test('smoke 명령은 두 방식 모두 도구 없이 답한 경우에만 표 아래에 안내한다', async t => {
  const db = makeTestGraph(t);
  const hook = path.join(path.dirname(db), 'smoke-provider.mjs');
  writeFileSync(hook, `
    let requests = 0;
    globalThis.fetch = async () => {
      const needsTool = process.env.SMOKE_FIRST_LOOKUP === '1' && ++requests === 1;
      const parts = needsTool ? [{ functionCall: { name: 'get_scene_lines', args: { scene_id: 'a_00' } } }] : [{ text: '답' }];
      return Response.json({ candidates: [{ content: { role: 'model', parts }, finishReason: 'STOP' }] });
    };
  `);
  const run = (question, firstLookup) => promisify(execFile)(process.execPath, [
    '--import', pathToFileURL(hook).href, 'scripts/graph/kg-chat-smoke.mjs', '--question', question,
  ], { env: { ...process.env, NODE_ENV: 'development', K_SERVICE: '', DEV_GEMINI_API_KEY: 'fake', DEV_GRAPH_DB: db,
    SMOKE_FIRST_LOOKUP: firstLookup ? '1' : '0' } });
  const notice = '도구 호출이 없어 마지막 바퀴를 견주지 못했습니다. --question 으로 조회가 필요한 질문을 주세요.';
  const { stdout, stderr } = await run('질문', false);
  assert.match(stderr, /^\[mode_none\] 1바퀴 끝 \(\d+\.\d초, 호출 0\)$/m);
  assert.match(stderr, /^\[hint_only\] 1바퀴 끝 \(\d+\.\d초, 호출 0\)$/m);
  assert.doesNotMatch(stdout, /바퀴 끝/);
  assert.match(stdout, /mode_none/);
  assert.match(stdout, /hint_only/);
  assert.equal(stdout.trimEnd().split('\n').at(-1), notice);
  assert.ok(!(await run('질문', true)).stdout.includes(notice));
  await assert.rejects(run('   ', false), error => error.code === 1 && error.stderr.includes('질문이 비어 있습니다. --question 으로 질문을 주세요.'));
});
