import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile, fork } from 'node:child_process';
import { once } from 'node:events';
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { text } from 'node:stream/consumers';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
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
    config: { serviceTier: 'flex', thinkingConfig: { thinkingLevel: 'LOW' }, systemInstruction: GRAPH_SYSTEM_INSTRUCTION('graph_pack') } }]);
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

async function serve(t, db, { dev = true, missing = false, routerUrl } = {}) {
  const dir = path.dirname(db);
  const manifest = path.join(dir, 'manifest.json');
  writeFileSync(manifest, JSON.stringify([{ id: 'a_00', categoryKey: 'event_stories', title: '목록 제목', subTitle: '부제' }]));
  const hook = path.join(dir, 'mock.mjs');
  writeFileSync(hook, `
    import { registerHooks } from 'node:module';
    import fs from 'node:fs/promises';
    const read = fs.readFile;
    fs.readFile = (name, ...args) => /(?:^|\\/)\\.env(?:\\.|$)/.test(String(name)) ? Promise.resolve('') : read(name, ...args);
    registerHooks({ resolve(specifier, context, next) {
      if (${Boolean(routerUrl)} && specifier === './geminiFallback.mjs') {
        return { url: ${JSON.stringify(routerUrl)}, shortCircuit: true };
      }
      if (process.env.NODE_ENV === 'production' && /graphChat|kg-core/.test(specifier)) throw Error('graph import');
      return next(specifier, context);
    } });
    globalThis.fetch = async (url, { body }) => {
      const request = JSON.parse(body);
      if (!String(url).startsWith('https://generativelanguage.googleapis.com/')) throw Error('unexpected host');
      const first = request.contents[0].parts[0].text;
      const isGraph = first.includes('[질문]');
      const errors = { '선언 거절': 'Invalid function declaration', '키 숨김': 'invalid key ' + process.env.DEV_GEMINI_API_KEY,
        '머리글 숨김': 'Authorization: sensitive-value' };
      const message = errors[first.split('\\n').at(-1)];
      if (message) return Response.json({ error: { code: 400, status: 'INVALID_ARGUMENT', message,
        details: [{ reason: 'private-detail' }] } }, { status: 400 });
      const metadata = { groundingChunks: [{ retrievedContext: { title: '출처' } }] };
      let parts = [{ text: isGraph ? '대본에서 확인되지 않음' : '답' }];
      if (request.contents.length > 1) {
        const previous = request.contents.at(-2).parts[0];
        const tool = request.contents.at(-1).parts[0].functionResponse;
        if (previous.thoughtSignature !== 'YWJj' || tool.id !== 'i' || !tool.response.result.includes('L0001')) throw Error('tool history');
        parts = [{ text: '[a_00 L1] [missing L1]' }];
      }
      else if (first.endsWith('도구')) parts = [{ functionCall: { name: 'get_scene_lines', args: { scene_id: 'a_00' }, id: 'i' }, thoughtSignature: 'YWJj' }];
      else if (first.endsWith('실패')) parts = [{ text: '[missing L1]' }];
      if (process.env.NODE_ENV === 'production') process.send({ request });
      return Response.json({ candidates: [{ content: { role: 'model', parts }, finishReason: 'STOP', groundingMetadata: metadata }] });
    };
  `);
  const child = fork('server/index.mjs', dev ? ['--dev'] : [], {
    execArgv: ['--import', pathToFileURL(hook).href],
    env: { ...process.env, NODE_ENV: dev ? 'development' : 'production', K_SERVICE: '', PORT: '0',
      DEV_GEMINI_API_KEY: 'fake', GEMINI_API_KEY: 'fake', GEMINI_RETRY_COUNT: '0', GEMINI_COUNT_TOKENS_BEFORE_REQUEST: '0',
      GEMINI_FILE_SEARCH_STORE: dev && !missing ? '' : 'fileSearchStores/test', DEV_GEMINI_FILE_SEARCH_STORE: '',
      DEV_GRAPH_DB: missing ? db + '.missing' : db, ASK_LOG_STORAGE: 'off', SCRIPT_MANIFEST_PATH: manifest,
    }, stdio: ['ignore', 'pipe', 'pipe', 'ipc'],
  });
  const requests = [];
  child.on('message', msg => { if (msg.request) requests.push(msg.request); });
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
  return { requests, child,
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
  assert.equal((await post('unknown', 'test')).status, 503);
});

test('그래프 파일이 없어도 File Search는 응답한다', async t => {
  const { post } = await serve(t, makeTestGraph(t), { missing: true });
  for (const mode of ['graph_tools', 'graph_pack']) {
    const res = await post(mode, '질문');
    assert.equal(res.status, 503);
    assert.equal((await res.json()).error, '그래프 파일이 없습니다. node scripts/graph/kg-build.mjs build 를 먼저 실행하세요.');
  }
  assert.equal((await post('unknown', '질문')).status, 200);
});

test('운영 HTTP는 mode를 무시하고 그래프 모듈을 불러오지 않는다', async t => {
  const { post, requests } = await serve(t, makeTestGraph(t), { dev: false });
  const baseline = await post(undefined, '질문');
  const graphRequest = await post('graph_tools', '질문');
  assert.equal(baseline.status, 200);
  assert.deepEqual(await baseline.json(), await graphRequest.json());
  assert.equal(requests.length, 2);
  assert.deepEqual(requests[0], requests[1]);
  assert.deepEqual(requests[1].tools, [{ fileSearch: { fileSearchStoreNames: ['fileSearchStores/test'] } }]);
  assert.ok(requests[1].systemInstruction);
  assert.equal(requests[1].serviceTier, undefined);
});

test('File Search는 등록 시점에 고른 모델을 라우터 요청에 넘긴다', async t => {
  const db = makeTestGraph(t);
  const routerPath = path.join(path.dirname(db), 'test-router.mjs');
  const original = new URL('../server/geminiFallback.mjs', import.meta.url);
  writeFileSync(routerPath, `
    export * from ${JSON.stringify(original.href)};
    export function createGeminiFallbackRouter() {
      let selections = 0;
      return {
        getPreferredModel: () => ++selections === 1 ? 'model-at-registration' : 'model-after-registration',
        generate: async (request, generateContent) => ({ model: request.model, response: await generateContent(request) }),
      };
    }
  `);
  const { post } = await serve(t, db, { dev: false, routerUrl: pathToFileURL(routerPath).href });
  const result = await post('file_search', '질문');
  assert.equal(result.status, 200);
  assert.equal((await result.json()).model, 'model-at-registration');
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
