import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { TOOL_DEFS, callTool, openGraph } from './kg-core.mjs';
import { defaultDbPath } from './kg-query.mjs';

const instructions = `니케 대본 아카이브의 지식 그래프(관계·정체·단서 기록과 대본 원문 줄)를 읽기 전용으로 조회한다.
질문을 받으면 먼저 first_pack(question)을 불러 근거 묶음을 받고, 모자란 것만 다른 도구로 더 찾는다.
근거는 원문 줄이다. 기록의 설명과 [Pass 1 추출] 줄은 어디를 볼지 알려 주는 길잡이다.
"주장(이름)"은 그 사람의 말이고 사실로 확정된 것이 아니다. [갈래]·[역할극·시뮬]·[꿈·가정]은 그 범위 안의 일이다.
확신도 "가능성"·"판단 보류"와 [미검증]은 답에서도 그대로 드러낸다. 순서 근거가 "순서 모름"이면 앞뒤를 정하지 않는다.
그래프에 기록이 없다는 것은 작중에 없다는 뜻이 아니다. "그래프 미반영" 이야기는 그렇게 밝힌다.
인용은 [장면ID L시작-끝] 꼴로 쓰고, 글로 읽은 줄만 인용한다. 위치만 적힌 줄은 get_scene_lines로 읽은 뒤 인용한다.`;

const annotations = { readOnlyHint: true, destructiveHint: false, openWorldHint: false };
// The received text is never repeated here.
const BAD_INPUT = '인자가 너무 길거나 꼴이 맞지 않는다. 글자는 1,200자, 목록은 20칸까지이고 쪽·줄 번호는 정수다. 줄여서 다시 부른다';
const validText = value => typeof value === 'string' && value.length <= 1200;
const validRange = value => validText(value) && (!value.includes(':')
  || value.slice(value.indexOf(':') + 1).split('-').every(n => /^\d+$/.test(n.trim()) && Number.isSafeInteger(Number(n))));

function withinLimits(name, args) {
  if (!validText(name)) return false;
  return Object.entries(args).every(([key, value]) => {
    if (!validText(key)) return false;
    if (Array.isArray(value)) return value.length <= 20 && value.every(validRange);
    if (typeof value === 'number' || ['page', 'from', 'to'].includes(key)) return Number.isSafeInteger(value);
    return validText(value);
  });
}

export function createGraphServer(g, { onCall, filter } = {}) {
  const server = new Server({
    name: 'nikke-forbidden-library', version: '1.0.0', title: '니케 금서고',
    websiteUrl: 'https://nikkeforbiddenlibrary.com',
    description: '승리의 여신: 니케 대본과 인물 관계·떡밥 기록을 찾아 읽는 아카이브',
  }, {
    capabilities: { tools: {} }, instructions,
  });
  server.setRequestHandler(ListToolsRequestSchema, () => ({
    tools: TOOL_DEFS.map(({ name, description, parameters }) => ({ name, description, inputSchema: parameters, annotations })),
  }));
  server.setRequestHandler(CallToolRequestSchema, ({ params }) => {
    const start = performance.now();
    const args = params.arguments ?? {};
    let error = null;
    if (!withinLimits(params.name, args)) error = BAD_INPUT;
    else if (filter) {
      // ranges and scene_id are archive coordinates, not free-text searches.
      const terms = ['question', 'query', 'keyword', 'name_or_id', 'entity', 'a', 'b', 'title']
        .map(key => args[key]).filter(value => typeof value === 'string');
      error = filter(terms.join(' '));
    }
    const result = error ? { ok: false, error } : callTool(g, params.name, args);
    if (!result.ok && result.error.startsWith('도구 실행 오류:')) result.error = 'Internal error';
    if (TOOL_DEFS.some(tool => tool.name === params.name)) {
      onCall?.({ name: params.name, ms: Math.round(performance.now() - start), chars: (result.text ?? result.error).length });
    }
    return {
      content: [{ type: 'text', text: result.ok ? result.text : result.error }],
      ...(!result.ok && { isError: true }),
      _meta: { 'kg/lines': result.lines ?? [], 'kg/refs': result.refs ?? [], 'kg/truncated': result.truncated ?? false },
    };
  });
  return server;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values } = parseArgs({ options: { db: { type: 'string' } } });
  const db = values.db ?? defaultDbPath();
  if (existsSync(db)) {
    const g = openGraph(db);
    const server = createGraphServer(g);
    server.onclose = () => g.close();
    await server.connect(new StdioServerTransport());
  } else {
    console.error('그래프 파일이 없습니다. node scripts/graph/kg-build.mjs build 를 먼저 실행하세요.');
    process.exitCode = 1;
  }
}
