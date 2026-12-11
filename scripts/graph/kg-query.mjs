// Pass 4 P4-2 조회 명령줄(지시서 docs/graphrag/GRAPH_RAG_PASS4_P42_QUERY.md 8절)
//   node scripts/graph/kg-query.mjs ask "<질문>" [--db <경로>] [--json]
//   node scripts/graph/kg-query.mjs tool <도구 이름> '<인자 JSON>' [--db <경로>] [--json]
//   node scripts/graph/kg-query.mjs gate <질문지.jsonl> <출력 run.json> [--db <경로>]
// --db가 없으면 data/graph/kg/nikke_graph.db, 그것이 없으면 data/graph/kg/build/nikke_graph.db.
// gate는 질문지의 question_id·type·question 말고는 아무것도 읽지 않는다(정답 파일은 저장소 밖이고 여기서 찾지 않는다).
// 화면에 찍는 것은 이 파일뿐이다(kg-core.mjs는 찍지 않는다).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACK, PACK_VERSION, callTool, firstPack, graphMeta, openGraph } from './kg-core.mjs';

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), '..', '..');
const KG_DIR = path.join(ROOT, 'data', 'graph', 'kg');
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

export const defaultDbPath = () => {
  const live = path.join(KG_DIR, 'nikke_graph.db');
  if (fs.existsSync(live)) return live;
  return path.join(KG_DIR, 'build', 'nikke_graph.db');
};

const readJsonl = (file) => fs.readFileSync(file, 'utf8').split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l));

/** 게이트 실행: 질문마다 첫 묶음 → gate-score.mjs가 읽는 모양 */
export const runGateQuestions = (g, questions, { contentHash = null, dbLabel = null, now = new Date() } = {}) => {
  const meta = graphMeta(g);
  const results = questions.map((q) => {
    const r = firstPack(g, q.question);
    return {
      question_id: q.question_id,
      type: q.type,
      candidate_count: r.candidate_count,
      top: r.scenes.map((s) => ({ scene_id: s.scene_id, score: s.score })),
      pack_scenes: r.pack_scenes,
      pack_chars: r.data.chars,
      pack_records: r.data.records.length,
      pack_raw_scenes: r.data.raw_scenes.length,
      pack_slots: r.data.slots,
      terms: r.data.terms,
      titles: r.data.titles,
      phrases: r.data.phrases,
      empty_reason: r.data.empty_reason,
    };
  });
  return {
    generated_at: now.toISOString(),
    pack_version: PACK_VERSION,
    method: `kg-core.mjs firstPack ${PACK_VERSION} (질문 문장만으로 이름·이야기·글귀·열쇠 찾기 → 쌍·개요·정체·단서·글귀 재료 → 장면 점수(낱말 희소도[대표 이름과 같은 이름만 출연 장면 전체, 그 밖의 이름은 그 표기가 적힌 장면만, 후보를 못 고른 이름은 표기가 적힌 장면, 호칭·단서 낱말·묘사형 화자·색인에 없는 출연 표기·??? 열쇠, 더 긴 열쇠에 통째로 덮인 이름은 빼기] + 이야기. 글귀 ×${PACK.phraseWeight}·따옴표 없는 낱말 ×${PACK.wordWeight}·기록 ×${PACK.recordWeight}·공개 근거 ×${PACK.revealWeight}[1.2: 장면 점수는 낱말·이야기만, 그래프는 기록으로 싣는다]) → 원문 후보 상위 ${PACK.scenes}장면(유실물·블라블라 몫 ${PACK.sceneQuota}은 순위 ${PACK.sceneQuotaRank}위 안에서만) → 자리 나누기(머리 ${Math.floor(PACK.chars * PACK.headShare)}자까지 · 원문 ${Math.floor(PACK.chars * PACK.rawShare)}자 보장 · 기록 나머지))`,
    top_k: PACK.topScenes,
    budget: { ...PACK },
    graph: {
      db: dbLabel,
      content_hash: contentHash,
      meta: { schema_version: meta.schema_version, pass3_manifest_sha256: meta.pass3_manifest_sha256, pass3_base_increment: meta.pass3_base_increment, hook_cluster_mode: meta.hook_cluster_mode, inputs: JSON.parse(meta.inputs ?? '{}') },
    },
    results,
  };
};

const usage = () => {
  console.error([
    '사용법:',
    '  node scripts/graph/kg-query.mjs ask "<질문>" [--db <경로>] [--json]',
    "  node scripts/graph/kg-query.mjs tool <도구 이름> '<인자 JSON>' [--db <경로>] [--json]",
    '  node scripts/graph/kg-query.mjs gate <질문지.jsonl> <출력 run.json> [--db <경로>]',
  ].join('\n'));
  process.exit(2);
};

const main = async (argv) => {
  const args = [...argv];
  const take = (flag) => { const i = args.indexOf(flag); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
  const flag = (f) => { const i = args.indexOf(f); if (i < 0) return false; args.splice(i, 1); return true; };
  const dbArg = take('--db');
  const asJson = flag('--json');
  const [cmd, ...rest] = args;
  if (!cmd) usage();
  const dbPath = dbArg ? path.resolve(dbArg) : defaultDbPath();
  if (!fs.existsSync(dbPath)) { console.error(`그래프 파일이 없다: ${rel(dbPath)} (node scripts/graph/kg-build.mjs build로 굽는다)`); process.exit(1); }
  const g = openGraph(dbPath);
  try {
    if (cmd === 'ask') {
      const q = rest.join(' ').trim();
      if (!q) usage();
      const t = performance.now();
      const r = firstPack(g, q);
      const sec = ((performance.now() - t) / 1000).toFixed(2);
      if (asJson) { console.log(JSON.stringify({ ...r, elapsed_sec: Number(sec) }, null, 1)); return; }
      console.log(r.text);
      console.log(`\n--- 글자 수 ${r.data.chars}(머리 ${r.data.slots.head} · 기록 ${r.data.slots.records} · 원문 ${r.data.slots.raw}) · 담은 기록 ${r.data.records.length} · 원문 장면 ${r.data.raw_scenes.length} · 걸린 시간 ${sec}초 · 찾은 대상 ${r.data.nodes.join(', ') || '없음'}${r.data.empty_reason ? ` · 빈 묶음(${r.data.empty_reason})` : ''}`);
    } else if (cmd === 'tool') {
      const [name, json = '{}'] = rest;
      if (!name) usage();
      let a;
      try { a = JSON.parse(json); } catch (e) { console.error(`인자 JSON을 읽지 못했다: ${e.message}`); process.exit(2); }
      const t = performance.now();
      const r = callTool(g, name, a);
      const sec = ((performance.now() - t) / 1000).toFixed(2);
      if (asJson) { console.log(JSON.stringify({ ...r, elapsed_sec: Number(sec) }, null, 1)); return; }
      if (!r.ok) { console.log(`오류: ${r.error}`); process.exitCode = 1; return; }
      console.log(r.text);
      console.log(`\n--- 글자 수 ${r.text.length} · 원문 범위 ${r.lines.length} · 위치만 적은 범위 ${r.refs?.length ?? 0}${r.data?.pages ? ` · 쪽 ${r.data.page}/${r.data.pages}` : ''} · 걸린 시간 ${sec}초`);
    } else if (cmd === 'gate') {
      const [qPath, outPath] = rest;
      if (!qPath || !outPath) usage();
      const questions = readJsonl(qPath).map((q) => ({ question_id: q.question_id, type: q.type, question: q.question }));
      const { contentHashOf } = await import('./kg-lib.mjs');
      const t = performance.now();
      const run = runGateQuestions(g, questions, { contentHash: contentHashOf(dbPath), dbLabel: rel(dbPath) });
      run.elapsed_sec = Number(((performance.now() - t) / 1000).toFixed(1));
      fs.mkdirSync(path.dirname(path.resolve(outPath)), { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify(run, null, 1));
      const empty = run.results.filter((r) => r.empty_reason).map((r) => `${r.question_id}(${r.empty_reason})`);
      console.log(`질문 ${run.results.length}개 → ${outPath} · ${run.elapsed_sec}초 · 빈 묶음 ${empty.length ? empty.join(', ') : '없음'}`);
    } else usage();
  } finally {
    g.close();
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) await main(process.argv.slice(2));
