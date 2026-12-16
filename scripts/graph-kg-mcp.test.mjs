import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
import { spawn, spawnSync } from 'node:child_process';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import { TOOL_DEFS, callTool, openGraph } from './graph/kg-core.mjs';
import { createGraphServer } from './graph/kg-mcp.mjs';
import { makeTestGraph } from './fixtures/graphChatFixture.mjs';

const args = {
  search_lore: { query: '붉은 열쇠' }, get_pair_interactions: { a: '가나다', b: '라마바' },
  get_entity_overview: { name_or_id: '가나다' }, get_hooks: { keyword: '열쇠' },
  get_mystery_dossier: { query: '가나다' }, get_scene_lines: { scene_id: 'a_00' }, first_pack: { question: '가나다' },
};
const list = TOOL_DEFS.map(({ name, description, parameters }) => ({ name, description, inputSchema: parameters,
  annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false } }));

test('MCP 안내문·선언과 일곱 도구의 글·범위·오류', async t => {
  const g = openGraph(makeTestGraph(t));
  t.after(() => g.close());
  const server = createGraphServer(g);
  const client = new Client({ name: 'test', version: '1' });
  const [left, right] = InMemoryTransport.createLinkedPair();
  await server.connect(left);
  await client.connect(right);
  t.after(() => client.close());
  assert.equal(client.getInstructions(), INSTRUCTIONS);
  assert.deepEqual((await client.listTools()).tools, list);
  for (const [name, input] of [...Object.entries(args), ['search_lore', { extra: 1 }], ['missing', {}]]) {
    const expected = callTool(g, name, input);
    const result = await client.callTool({ name, arguments: input });
    assert.equal(expected.ok, Object.hasOwn(args, name) && !input.extra);
    assert.equal(Boolean(result.isError), !expected.ok);
    assert.deepEqual(result.content, [{ type: 'text', text: expected.text ?? expected.error }]);
    assert.deepEqual(result._meta, { 'kg/lines': expected.lines ?? [], 'kg/refs': expected.refs ?? [], 'kg/truncated': expected.truncated ?? false });
    assert.ok(!('structuredContent' in result));
  }
  assert.deepEqual((await client.listTools()).tools, list);
});

test('MCP stdio의 초기화·목록·호출 응답과 없는 파일 종료 코드', { timeout: 10000 }, async t => {
  const db = makeTestGraph(t);
  const requests = [
    { id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: {}, clientInfo: { name: 'test', version: '1' } } },
    { method: 'notifications/initialized' }, { id: 2, method: 'tools/list' },
    { id: 3, method: 'tools/call', params: { name: 'get_scene_lines', arguments: args.get_scene_lines } },
  ];
  const cli = ['--disable-warning=ExperimentalWarning', 'scripts/graph/kg-mcp.mjs', '--db'];
  const child = spawn(process.execPath, [...cli, db], { stdio: ['pipe', 'pipe', 'pipe'] });
  t.after(() => child.kill());
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  const replies = [];
  for (const request of requests) {
    child.stdin.write(JSON.stringify({ jsonrpc: '2.0', ...request }) + '\n');
    if (request.id) {
      const reply = JSON.parse((await lines.next()).value);
      assert.equal(reply.jsonrpc, '2.0');
      assert.equal(reply.id, request.id);
      replies.push(reply.result);
    }
  }
  const exited = once(child, 'exit');
  child.stdin.end();
  assert.deepEqual(await exited, [0, null]);
  assert.ok((await lines.next()).done);
  assert.equal(replies[0].instructions, INSTRUCTIONS);
  assert.equal(replies[0].serverInfo.name, 'nikke-forbidden-library');
  assert.deepEqual(replies[1].tools, list);
  assert.match(replies[2].content[0].text, /붉은 열쇠/);
  const missing = spawnSync(process.execPath, [...cli, db + '.missing'], { encoding: 'utf8' });
  assert.equal(missing.status, 1);
  assert.equal(missing.stdout, '');
  assert.equal(missing.stderr.trim().split('\n').length, 1);
});
const INSTRUCTIONS = `니케 대본 아카이브의 지식 그래프(관계·정체·단서 기록과 대본 원문 줄)를 읽기 전용으로 조회한다.
질문을 받으면 먼저 first_pack(question)을 불러 근거 묶음을 받고, 모자란 것만 다른 도구로 더 찾는다.
근거는 원문 줄이다. 기록의 설명과 [Pass 1 추출] 줄은 어디를 볼지 알려 주는 길잡이다.
"주장(이름)"은 그 사람의 말이고 사실로 확정된 것이 아니다. [갈래]·[역할극·시뮬]·[꿈·가정]은 그 범위 안의 일이다.
확신도 "가능성"·"판단 보류"와 [미검증]은 답에서도 그대로 드러낸다. 순서 근거가 "순서 모름"이면 앞뒤를 정하지 않는다.
그래프에 기록이 없다는 것은 작중에 없다는 뜻이 아니다. "그래프 미반영" 이야기는 그렇게 밝힌다.
인용은 [장면ID L시작-끝] 꼴로 쓰고, 글로 읽은 줄만 인용한다. 위치만 적힌 줄은 get_scene_lines로 읽은 뒤 인용한다.`;
