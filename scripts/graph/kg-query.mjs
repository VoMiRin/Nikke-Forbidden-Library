// Pass 4 P4-2 조회 명령줄(지시서 docs/graphrag/GRAPH_RAG_PASS4_P42_QUERY.md 8절)
//   node scripts/graph/kg-query.mjs ask "<질문>" [--db <경로>] [--json]
//   node scripts/graph/kg-query.mjs tool <도구 이름> '<인자 JSON>' [--db <경로>] [--json]
//   node scripts/graph/kg-query.mjs gate <질문지.jsonl> <출력 run.json> [--db <경로>]
//   node scripts/graph/kg-query.mjs probe quotes|subtitles [--category <분류>|all] [--budget '<JSON>'] [--misses <n>] [--db <경로>]
//     (1.3 R7 자기 점검: 정답 없이 그래프에서 질문을 만들어 센다. 화면에는 분류마다 한 줄)
// --db가 없으면 data/graph/kg/nikke_graph.db, 그것이 없으면 data/graph/kg/build/nikke_graph.db.
// gate는 질문지의 question_id·type·question 말고는 아무것도 읽지 않는다(정답 파일은 저장소 밖이고 여기서 찾지 않는다).
// 화면에 찍는 것은 이 파일뿐이다(kg-core.mjs는 찍지 않는다).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, PACK, PACK_VERSION, callTool, firstPack, graphMeta, openGraph, subtitleForm } from './kg-core.mjs';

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
      named_scenes: r.data.named_scenes,
      empty_reason: r.data.empty_reason,
    };
  });
  return {
    generated_at: now.toISOString(),
    pack_version: PACK_VERSION,
    method: `kg-core.mjs firstPack ${PACK_VERSION} (질문 문장만으로 이름·이야기·글귀·열쇠 찾기 → 쌍·개요·정체·단서·글귀 재료 → 장면 점수(낱말 희소도[대표 이름과 같은 이름만 출연 장면 전체, 그 밖의 이름은 그 표기가 적힌 장면만, 후보를 못 고른 이름은 표기가 적힌 장면, 호칭·단서 낱말·묘사형 화자·색인에 없는 출연 표기·??? 열쇠, 더 긴 열쇠에 통째로 덮인 이름은 빼기] + 이야기. 글귀 ×${PACK.phraseWeight}·따옴표 없는 낱말 ×${PACK.wordWeight}·기록 ×${PACK.recordWeight}·공개 근거 ×${PACK.revealWeight}[1.2: 장면 점수는 낱말·이야기만, 그래프는 기록으로 싣는다]. 1.3: 정확한 인용[따옴표 어구가 ${PACK.phraseExactMaxScenes}장면 이하에만 맞으면 글귀 ×${PACK.phraseExactWeight}] · 부제로 가리킨 장면[제목 + 부제 ×${PACK.subtitlePairWeight}(부제 ${PACK.subtitlePairMinChars}글자 이상), 부제만 ×${PACK.subtitleWeight}(${PACK.subtitleMinChars}글자 이상 · ${PACK.subtitleMaxScenes}장면 이하 · 이름·제목 아님 · 다른 장면 원문 ${PACK.subtitleTextMaxScenes}장면 이하), 점수 순 ${PACK.namedScenesMax}장면까지 원문 ${PACK.namedSceneLineMax}줄까지 통째로] · 한 글자 이름[범위 없는 로마자 한 글자 대표 이름·표기, 대문자·경계가 맞을 때만]) → 원문 후보 상위 ${PACK.scenes}장면(유실물·블라블라 몫 ${PACK.sceneQuota}은 순위 ${PACK.sceneQuotaRank}위 안에서만) → 자리 나누기(머리 ${Math.floor(PACK.chars * PACK.headShare)}자까지 · 원문 ${Math.floor(PACK.chars * PACK.rawShare)}자 보장 · 기록 나머지))`,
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

// ---------------------------------------------------------------------------
// 자기 점검(1.3 R7): 정답 없이 그래프에서 질문을 만들어 센다

const probeCategories = (category) => (category === 'all' ? CATEGORIES : [category]);
const scenesOfCategory = (g, cat) => g.all('SELECT s.scene_id, s.sub_title, s.line_count, t.title FROM scenes s JOIN titles t ON t.title_id = s.title_id WHERE t.category = ? ORDER BY s.scene_order', cat);
const linesShown = (p, sid) => p.lines.filter((l) => l.scene_id === sid).reduce((n, l) => n + l.to - l.from + 1, 0);
const lineShown = (p, sid, n) => p.lines.some((l) => l.scene_id === sid && l.from <= n && n <= l.to);

/** 인용 줄 고르기: 화자가 있는 줄 가운데 화자 머리를 뗀 내용이 10~40글자이고 큰따옴표가 없는 줄, 장면 가운데에 가장 가까운 줄(같으면 앞 줄) */
export const probeQuoteLine = (g, scene) => {
  const mid = scene.line_count / 2;
  let best = null;
  for (const r of g.all("SELECT line_no, text FROM scene_lines WHERE scene_id = ? AND speaker IS NOT NULL AND speaker != '' ORDER BY line_no", scene.scene_id)) {
    const content = String(r.text).replace(/^[^:]{1,20}:\s*/, '').trim();
    const n = [...content].length;
    if (n < 10 || n > 40 || content.includes('"')) continue;
    const d = Math.abs(r.line_no - mid);
    if (!best || d < best.d) best = { line_no: r.line_no, content, d };
  }
  return best;
};

/** quotes: 장면마다 대사 한 줄로 `"<내용>" 이거 누가 한 말이야?`. → 분류마다 { scenes, no_line, found, unique, in_lines, unique_in_lines, top1, misses(줄이 안 실린 장면) } */
export const probeQuotes = (g, { category = 'outpost_stories', budget = {} } = {}) => probeCategories(category).map((cat) => {
  const c = { category: cat, scenes: 0, no_line: 0, found: 0, unique: 0, in_lines: 0, unique_in_lines: 0, top1: 0, misses: [] };
  for (const s of scenesOfCategory(g, cat)) {
    c.scenes += 1;
    const line = probeQuoteLine(g, s);
    if (!line) { c.no_line += 1; continue; }
    const p = firstPack(g, `"${line.content}" 이거 누가 한 말이야?`, budget);
    const u = p.data.phrases.find((x) => x.quoted);
    const inLines = lineShown(p, s.scene_id, line.line_no);
    if (u && u.scenes > 0) c.found += 1;
    if (u && u.scenes === 1) c.unique += 1;
    if (inLines) c.in_lines += 1; else c.misses.push(s.scene_id);
    if (inLines && u && u.scenes === 1) c.unique_in_lines += 1;
    if (p.scenes[0]?.scene_id === s.scene_id) c.top1 += 1;
  }
  return c;
});

/** subtitles: 부제가 숫자만이 아닌 장면마다 `<제목> <부제> 줄거리 알려줘`. → 분류마다 { scenes, top1, raw, named, title_subtitle, subtitle, full90, named_not_top1, named_not_raw, misses(가리킨 장면으로 안 잡힌 장면) } */
export const probeSubtitles = (g, { category = 'all', budget = {} } = {}) => probeCategories(category).map((cat) => {
  const c = { category: cat, scenes: 0, top1: 0, raw: 0, named: 0, title_subtitle: 0, subtitle: 0, full90: 0, named_not_top1: 0, named_not_raw: 0, misses: [] };
  for (const s of scenesOfCategory(g, cat)) {
    if (!subtitleForm(s.sub_title)) continue;
    c.scenes += 1;
    const p = firstPack(g, `${s.title} ${s.sub_title} 줄거리 알려줘`, budget);
    const top1 = p.scenes[0]?.scene_id === s.scene_id;
    const raw = p.data.raw_scenes.includes(s.scene_id);
    const nm = (p.data.named_scenes ?? []).find((x) => x.scene_id === s.scene_id);
    if (top1) c.top1 += 1;
    if (raw) c.raw += 1;
    if (nm) { c.named += 1; c[nm.via] += 1; if (!top1) c.named_not_top1 += 1; if (!raw) c.named_not_raw += 1; } else c.misses.push(s.scene_id);
    if (s.line_count > 0 && linesShown(p, s.scene_id) >= 0.9 * s.line_count) c.full90 += 1;
  }
  return c;
});

const probeLine = (kind, c) => (kind === 'quotes'
  ? `${c.category}: 장면 ${c.scenes} · 고를 줄 없음 ${c.no_line} · 글귀를 찾음 ${c.found} · 한 장면에만 맞음 ${c.unique} · 그 줄이 실림 ${c.in_lines}(한 장면 인용 가운데 ${c.unique_in_lines}) · 그 장면이 1위 ${c.top1}`
  : `${c.category}: 장면 ${c.scenes} · 1위 ${c.top1} · 원문에 듦 ${c.raw} · 가리킨 장면 ${c.named}(제목과 부제 ${c.title_subtitle} · 부제만 ${c.subtitle}) · 가리켰는데 1위 아님 ${c.named_not_top1} · 가리켰는데 원문에 없음 ${c.named_not_raw} · 90% 이상 실림 ${c.full90}`);

const usage = () => {
  console.error([
    '사용법:',
    '  node scripts/graph/kg-query.mjs ask "<질문>" [--db <경로>] [--json]',
    "  node scripts/graph/kg-query.mjs tool <도구 이름> '<인자 JSON>' [--db <경로>] [--json]",
    '  node scripts/graph/kg-query.mjs gate <질문지.jsonl> <출력 run.json> [--db <경로>]',
    "  node scripts/graph/kg-query.mjs probe quotes|subtitles [--category <분류>|all] [--budget '<JSON>'] [--misses <n>] [--db <경로>]",
  ].join('\n'));
  process.exit(2);
};

const main = async (argv) => {
  const args = [...argv];
  const take = (flag) => { const i = args.indexOf(flag); if (i < 0) return null; const v = args[i + 1]; args.splice(i, 2); return v; };
  const flag = (f) => { const i = args.indexOf(f); if (i < 0) return false; args.splice(i, 1); return true; };
  const dbArg = take('--db');
  const categoryArg = take('--category');
  const budgetArg = take('--budget');
  const missesArg = take('--misses');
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
    } else if (cmd === 'probe') {
      const [kind] = rest;
      if (kind !== 'quotes' && kind !== 'subtitles') usage();
      let budget = {};
      if (budgetArg) { try { budget = JSON.parse(budgetArg); } catch (e) { console.error(`--budget JSON을 읽지 못했다: ${e.message}`); process.exit(2); } }
      const category = categoryArg ?? (kind === 'quotes' ? 'outpost_stories' : 'all');
      if (category !== 'all' && !CATEGORIES.includes(category)) { console.error(`없는 분류: ${category} (${CATEGORIES.join(', ')}, all)`); process.exit(2); }
      const misses = missesArg ? Number(missesArg) : 0;
      const counts = (kind === 'quotes' ? probeQuotes : probeSubtitles)(g, { category, budget });
      for (const c of counts) {
        if (asJson) { console.log(JSON.stringify(misses ? c : { ...c, misses: c.misses.length })); continue; }
        console.log(probeLine(kind, c));
        if (misses && c.misses.length) console.log(`  놓친 장면 ${c.misses.length}: ${c.misses.slice(0, misses).join(', ')}${c.misses.length > misses ? ' …' : ''}`);
      }
    } else usage();
  } finally {
    g.close();
  }
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) await main(process.argv.slice(2));
