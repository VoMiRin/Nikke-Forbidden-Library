// Pass 4 그래프 검증 카드 명령줄(지시서 docs/graphrag/GRAPH_RAG_PASS4_VERIFY2.md·VERIFY3.md). 계산은 kg-cards-lib.mjs(who)·kg-cards-hook.mjs·kg-cards-recall.mjs
//   node scripts/graph/kg-cards.mjs build   --run=who1 [--kind=who|hook|recall] [--size=quiet:40,thin:40,normal:50] [--db=]
//   node scripts/graph/kg-cards.mjs run     --run=who1 --pass=1|2 [--bundles=] [--limit=] [--concurrency=4] [--model=] [--reasoning=high] [--dry]
//   node scripts/graph/kg-cards.mjs check   --run=who1 --pass=1|2
//   node scripts/graph/kg-cards.mjs compare --run=who1
//   node scripts/graph/kg-cards.mjs grep '<낱말>' [--title=<title_id>] [--offset=<수>] [--db=]   (hook 카드에서 GPT가 쓰는 검색, 파일을 쓰지 않는다)
// 카드 종류는 build의 --kind(없으면 who)로 정하고 plan.json의 kind에 적는다(who는 적지 않는다). 나머지 명령은 plan.json에서 읽는다
// 자료: data/graph/kg/cards/<run>/. 그래프 파일은 읽기 전용으로 연다. 그래프·overrides.json은 고치지 않는다
// 실행은 Pass 3 실행기(pass3-codex-runner.mjs)의 codex 호출·이벤트 읽기·동시 실행을 그대로 쓴다
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openGraph } from './kg-core.mjs';
import { DB_NAME, KG_DIR } from './kg-lib.mjs';
import { ROOT_DIR } from './lib.mjs';
import { relPath } from './pass2-lib.mjs';
import { RUN_RE } from './pass3.mjs';
import { failingIdsOf, findCodex, parseEvents, pool, runCodex as codexExec } from './pass3-codex-runner.mjs';
import { VERIFY_DIR, graphHash } from './kg-verify.mjs';
import { cmpStr } from './kg-verify-lib.mjs';
import { buildFiles, checkShard, commandAllowed, commandsOf, compareAnswers, compareMarkdown, selectCards } from './kg-cards-lib.mjs';
import { buildHookFiles, checkHookShard, commandAllowedHook, compareHookAnswers, compareHookMarkdown, grepText, grepWordProblem, selectHookCards } from './kg-cards-hook.mjs';
import { STRATA, buildRecallFiles, checkRecallShard, compareRecallAnswers, compareRecallMarkdown, failingCardIds, parseSizes, recallStrata, sampleStrata, selectRecallCards } from './kg-cards-recall.mjs';

const __filename = fileURLToPath(import.meta.url);
export const CARDS_DIR = path.join(KG_DIR, 'cards');
export const RULES_PATH = path.join(ROOT_DIR, 'docs', 'graphrag', 'GRAPH_RAG_PASS4_CARD_RULES.md');
export const SCHEMA_PATH = path.join(ROOT_DIR, 'scripts', 'graph', 'kg-cards.schema.json');
const docPath = (name) => path.join(ROOT_DIR, 'docs', 'graphrag', name);
const schemaPath = (name) => path.join(ROOT_DIR, 'scripts', 'graph', name);
/** Pass 3 실행기의 기본 모델과 같게 둔다 */
const DEFAULT_MODEL = 'gpt-6.2-astra';

export const pathsOf = (run, dir = CARDS_DIR) => {
  const base = path.join(dir, run);
  return {
    dir: base,
    cards: path.join(base, 'cards.json'),
    plan: path.join(base, 'plan.json'),
    bundles: path.join(base, 'bundles'),
    raw: (pass) => path.join(base, 'raw', `p${pass}`),
    shards: (pass) => path.join(base, 'shards', `p${pass}`),
    runLog: path.join(base, 'run_log.jsonl'),
    compare: path.join(base, 'compare.json'),
    compareMd: path.join(base, 'compare.md'),
  };
};
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const shardPath = (P, pass, id) => path.join(P.shards(pass), `${id}.json`);
const readBundle = (P, id) => {
  const json = fs.readFileSync(path.join(P.bundles, `${id}.json`), 'utf8');
  return { json, excerpt: fs.readFileSync(path.join(P.bundles, `${id}.excerpts.txt`), 'utf8'), bundle: JSON.parse(json) };
};

// ---------------------------------------------------------------------------
// 그래프 읽기

const loadGraph = (g) => {
  const scenes = g.all('SELECT scene_id, title_id, scene_order, sub_title, line_count FROM scenes ORDER BY scene_order, scene_id').map((r) => ({ ...r }));
  const titleOrder = new Map(g.all('SELECT title_id, title_order FROM titles ORDER BY title_order').map((r) => [r.title_id, r.title_order]));
  const lines = new Map();
  for (const r of g.all('SELECT scene_id, line_no, text, speaker FROM scene_lines ORDER BY scene_id, line_no')) {
    if (!lines.has(r.scene_id)) lines.set(r.scene_id, []);
    lines.get(r.scene_id).push({ line_no: r.line_no, text: r.text, speaker: r.speaker });
  }
  const appearances = g.all("SELECT scene_id, item_id, mode, label, node_key, resolved_by FROM appearances ORDER BY scene_id, item_id, ifnull(node_key, '')").map((r) => ({ ...r }));
  return { scenes, titleOrder, lines, appearances, names: readNames(g) };
};
const readNames = (g) => g.all('SELECT name, name_vk, node_key, name_kind, scope_title, source FROM names ORDER BY name, node_key, name_kind, scope_title').map((r) => ({ ...r }));

/** 형식 검사·명령 감시에 쓰는 조회(그래프에서 필요할 때만 읽는다) */
export const makeCtx = (g) => ({
  titleOf: (sid) => g.get('SELECT title_id FROM scenes WHERE scene_id = ?', String(sid ?? ''))?.title_id ?? null,
  lineOf: (sid, n) => { const r = g.get('SELECT text, speaker FROM scene_lines WHERE scene_id = ? AND line_no = ?', String(sid), n); return r ? { text: r.text, speaker: r.speaker } : null; },
  // 그 묶음 이야기의 장면. 없는 장면 번호를 열어 본 것은 아무것도 안 나오므로 규칙 밖으로 치지 않는다
  scenesOf: (titles) => ({ has: (sid) => { const t = g.get('SELECT title_id FROM scenes WHERE scene_id = ?', String(sid))?.title_id; return t === undefined || titles.includes(t); } }),
  linesOf: (sid) => g.all('SELECT line_no, text, speaker FROM scene_lines WHERE scene_id = ? ORDER BY line_no', String(sid)).map((r) => ({ ...r })),
});

// ---------------------------------------------------------------------------
// build

const writeFiles = (P, files) => {
  fs.rmSync(P.bundles, { recursive: true, force: true });
  for (const [name, text] of files) {
    const p = path.join(P.dir, name);
    fs.mkdirSync(path.dirname(p), { recursive: true });
    fs.writeFileSync(p, text);
  }
};
const logPasses = (plan, unit = '카드') => {
  for (const pass of [1, 2]) {
    const x = plan.passes[pass];
    console.log(`[build]   ${pass}회차: 묶음 ${x.bundles}개, 발췌 ${x.chars.toLocaleString()}자(묶음 최대 ${Math.max(...x.list.map((b) => b.chars)).toLocaleString()}, ${unit} 최대 ${Math.max(...x.list.map((b) => b.card_ids.length))}${unit === '카드' ? '장' : '개'})`);
  }
};
const sceneMap = (g) => new Map(g.all('SELECT scene_id, title_id, scene_order, sub_title, line_count FROM scenes ORDER BY scene_order, scene_id').map((r) => [r.scene_id, { ...r }]));
/** 장면 몇 개의 원문 줄 */
const linesOfScenes = (g, sids) => {
  const lines = new Map();
  for (const sid of [...new Set(sids)].sort(cmpStr)) lines.set(sid, g.all('SELECT line_no, text, speaker FROM scene_lines WHERE scene_id = ? ORDER BY line_no', sid).map((r) => ({ ...r })));
  return lines;
};
const countMap = (rows) => new Map(rows.map((r) => [r.scene_id, r.n]));

const buildWho = ({ dbPath, run, hash }) => {
  const speakers = readJson(path.join(VERIFY_DIR, 'speakers.json'));
  if (speakers.graph_content_hash !== hash) throw new Error(`speakers.json의 그래프 해시(${speakers.graph_content_hash})가 지금 그래프(${hash})와 다르다. kg-verify.mjs speakers를 다시 돌린다`);
  const g = openGraph(dbPath);
  let data;
  try { data = loadGraph(g); } finally { g.close(); }
  const inferred = speakers.S6.filter((x) => x.result === 'undecided' && x.label_differs);
  const cards = selectCards({ ...data, inferred });
  const sceneOf = new Map(data.scenes.map((s) => [s.scene_id, s]));
  const files = buildFiles({ cards, run, graphHash: hash, sceneOf, lines: data.lines });
  return { files, log: () => {
    const c = JSON.parse(files.get('cards.json'));
    console.log(`[build] ${run}: 카드 ${c.counts.cards}장(${Object.entries(c.counts.by_kind).map(([k, v]) => `${k} ${v}`).join(' · ')}), 이야기 ${c.counts.titles}(unlinked ${c.counts.unlinked_titles})`);
    console.log(`[build]   unlinked 까닭: ${Object.entries(c.counts.unlinked_by_why).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
    console.log(`[build]   카드마다 따로 잰 발췌(줄+6자): unlinked ${c.per_card_excerpt_chars.unlinked.toLocaleString()} · 전체 ${c.per_card_excerpt_chars.all.toLocaleString()}`);
    logPasses(JSON.parse(files.get('plan.json')));
  } };
};

/** 5.1 검색 예산이 떨어진 열린 떡밥 */
const buildHook = ({ dbPath, run, hash }) => {
  const g = openGraph(dbPath);
  try {
    const sceneOf = sceneMap(g);
    const hooks = g.all(`SELECT o.item_id, o.scene_id, o.title_id, o.status, o.clue_category, o.clue_links, o.cluster_id, o.note, p.text, p.line_start, p.line_end
      FROM open_hooks o LEFT JOIN p1_items p ON p.item_id = o.item_id WHERE o.budget_exhausted = 1 ORDER BY o.item_id`).map((r) => ({ ...r }));
    const bad = hooks.filter((h) => h.text == null || !Number.isInteger(h.line_start) || !Number.isInteger(h.line_end) || !sceneOf.has(h.scene_id));
    if (bad.length) throw new Error(`단서 항목·줄·장면이 없는 열린 떡밥: ${bad.map((h) => h.item_id).join(', ')}`);
    const cards = selectHookCards({ hooks, sceneOf });
    const files = buildHookFiles({ cards, run, graphHash: hash, sceneOf, lines: linesOfScenes(g, cards.map((c) => c.scene_id)) });
    return { files, log: () => {
      const c = JSON.parse(files.get('cards.json'));
      console.log(`[build] ${run}(hook): 카드 ${c.counts.cards}장(${Object.entries(c.counts.by_status).map(([k, v]) => `${k} ${v}`).join(' · ')}), 이야기 ${c.counts.titles}`);
      logPasses(JSON.parse(files.get('plan.json')));
    } };
  } finally {
    g.close();
  }
};

/** 6.1 층을 나누고 뽑은 장면 */
const buildRecall = ({ dbPath, run, hash, args }) => {
  const sizes = parseSizes(argOf(args, 'size'));
  const g = openGraph(dbPath);
  try {
    const sceneOf = sceneMap(g);
    const n = countMap(g.all("SELECT scene_id, count(*) AS n FROM p1_items WHERE kind IN ('rln', 'clh') GROUP BY scene_id"));
    const relEv = countMap(g.all("SELECT e.scene_id, count(*) AS n FROM evidence e JOIN relations r ON r.link_id = e.link_id WHERE e.role IN ('supporting', 'anchor') GROUP BY e.scene_id"));
    const hookEnds = countMap(g.all('SELECT scene_id, count(*) AS n FROM hook_ends WHERE scene_id IS NOT NULL GROUP BY scene_id'));
    const strata = recallStrata({ scenes: [...sceneOf.values()], n, relEv, hookEnds });
    const strataSizes = Object.fromEntries(STRATA.map((k) => [k, [...strata.values()].filter((x) => x === k).length]));
    const picked = sampleStrata(strata, sizes);
    const cards = selectRecallCards({ picked, sceneOf, n });
    const files = buildRecallFiles({ cards, run, graphHash: hash, sceneOf, lines: linesOfScenes(g, cards.map((c) => c.card_id)), sizes, strataSizes });
    return { files, log: () => {
      const c = JSON.parse(files.get('cards.json'));
      console.log(`[build] ${run}(recall): 장면 ${c.counts.cards}개(${STRATA.map((k) => `${k} ${c.strata[k].picked}/${c.strata[k].size}`).join(' · ')}), 이야기 ${c.counts.titles}, 원문 ${c.counts.lines.toLocaleString()}줄`);
      logPasses(JSON.parse(files.get('plan.json')), '장면');
    } };
  } finally {
    g.close();
  }
};

const runBuild = ({ dbPath, P, run, args }) => {
  const kind = argOf(args, 'kind') ?? 'who';
  if (!KINDS[kind]) throw new Error(`--kind는 ${Object.keys(KINDS).join('|')}: ${kind}`);
  const hash = graphHash(dbPath).content_hash;
  const { files, log } = KINDS[kind].build({ dbPath, run, hash, args });
  writeFiles(P, files);
  log();
  console.log(`[build] → ${relPath(P.dir)}`);
};

// ---------------------------------------------------------------------------
// run

const whoHead = (bundle) => `너는 NIKKE 대본 화자 판정자다. 아래 규칙대로 카드 ${bundle.cards.length}장을 원문으로 판정해, bundle_id "${bundle.bundle_id}"와 answers(카드마다 한 번씩)만 담은 지정 JSON 스키마 출력을 낸다.`;
const hookHead = (bundle) => `너는 NIKKE 대본 떡밥 탐색자다. 아래 규칙대로 카드 ${bundle.cards.length}장마다 의문에 답하는 자리를 대본 원문에서 찾아, bundle_id "${bundle.bundle_id}"와 answers(카드마다 한 번씩)만 담은 지정 JSON 스키마 출력을 낸다.`;
const recallHead = (bundle) => `너는 NIKKE 대본 장면 추출자다. 아래 규칙대로 장면 ${bundle.cards.length}개를 처음부터 끝까지 읽고 뽑아, bundle_id "${bundle.bundle_id}"와 answers(장면마다 한 번씩)만 담은 지정 JSON 스키마 출력을 낸다.`;

export const buildPrompt = ({ bundle, bundleJson, excerpt, rulesText, head = whoHead(bundle) }) => [
  head,
  '',
  '=== 규칙 ===',
  rulesText.trim(),
  '',
  '=== 카드 JSON ===',
  bundleJson.trim(),
  '',
  '=== 원문 발췌 ===',
  excerpt.trim(),
  '',
].join('\n');

export const buildRetryPrompt = (errors, ids) => [
  ids
    ? `형식 검사에서 카드 ${ids.length}장(${ids.join(', ')})에 오류 ${errors.length}개가 나왔다. 그 카드만 원문을 다시 보고 고쳐, answers에 이 ${ids.length}장의 답만 담은 JSON을 낸다.`
    : `형식 검사에서 오류 ${errors.length}개가 나왔다. 오류가 난 답을 고쳐, 카드 전체의 answers를 담은 JSON을 다시 낸다.`,
  ...errors.slice(0, 80).map((e) => `- ${e.code} ${e.where}: ${e.msg}`),
].join('\n');

const appendJsonl = (p, obj) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.appendFileSync(p, `${JSON.stringify(obj)}\n`); };

/** 묶음 하나: 형식 오류면 같은 세션에 그 카드만 다시(최대 maxRetries번), 규칙 밖 명령이 있으면 off_rule로 답을 쓰지 않는다 */
export const runBundle = async ({ P, pass, entry, opts, ctx, bin, kind = 'who', runCodex = codexExec, rulesText = fs.readFileSync(KINDS[kind].rules, 'utf8'), log = console.log }) => {
  const K = KINDS[kind];
  const id = entry.bundle_id;
  const { json, excerpt, bundle } = readBundle(P, id);
  const prompt = buildPrompt({ bundle, bundleJson: json, excerpt, rulesText, head: K.head(bundle) });
  const cardIds = bundle.cards.map((c) => c.card_id);
  const allowed = K.allowed(entry, ctx);
  fs.mkdirSync(P.raw(pass), { recursive: true });
  const common = ['--json', '-m', opts.model, '-c', `model_reasoning_effort="${opts.reasoning}"`, '-c', 'approval_policy="never"', '--output-schema', K.schema];
  let threadId = null;
  let prev = null;
  let errors = [];
  for (let attempt = 0; attempt <= opts.maxRetries; attempt++) {
    const outPath = path.join(P.raw(pass), `${id}.a${attempt}.out.json`);
    const eventsPath = path.join(P.raw(pass), `${id}.a${attempt}.events.jsonl`);
    let args;
    let input;
    let partial = null;
    if (attempt === 0) {
      args = ['exec', ...common, '-s', 'read-only', '-C', ROOT_DIR, '--skip-git-repo-check', '-o', outPath, '-'];
      input = prompt;
    } else {
      if (!threadId) break;
      partial = prev ? K.failingIds(errors, cardIds) : null;
      args = ['exec', 'resume', threadId, ...common, '--skip-git-repo-check', '-o', outPath, '-'];
      input = buildRetryPrompt(errors, partial);
    }
    const r = await runCodex({ bin, args, input, eventsPath, cwd: ROOT_DIR });
    const evText = fs.existsSync(eventsPath) ? fs.readFileSync(eventsPath, 'utf8') : '';
    const ev = parseEvents(evText);
    threadId = ev.threadId ?? threadId;
    const offRule = commandsOf(evText).filter((c) => !allowed(c));
    let status;
    let shard = null;
    if (offRule.length) status = 'off_rule';
    else if (!fs.existsSync(outPath) || !fs.statSync(outPath).size) status = 'no_output';
    else {
      let out = null;
      try { out = JSON.parse(fs.readFileSync(outPath, 'utf8')); } catch { /* 형식 검사가 잡는다 */ }
      shard = out;
      if (partial && Array.isArray(out?.answers)) {
        const byId = new Map(out.answers.map((a) => [a.card_id, a]));
        const answers = prev.answers.map((a) => byId.get(a.card_id) ?? a);
        for (const a of out.answers) if (!prev.answers.some((b) => b.card_id === a.card_id)) answers.push(a);
        shard = { ...prev, answers };
      }
      errors = K.check(bundle, shard, ctx);
      if (Array.isArray(shard?.answers)) prev = shard;
      status = errors.length ? 'invalid' : 'pass';
    }
    const last = status !== 'invalid' || attempt === opts.maxRetries || !threadId;
    appendJsonl(P.runLog, {
      at: new Date().toISOString(), pass, bundle_id: id, attempt, thread_id: threadId, exit_code: r.code, ms: r.ms, model: opts.model, reasoning: opts.reasoning,
      cards: cardIds.length, partial_retry: attempt > 0 ? (partial?.length ?? 'all') : undefined, usage: ev.usage, commands: ev.commands, status,
      errors: status === 'invalid' ? errors.length : undefined, error_codes: status === 'invalid' ? [...new Set(errors.map((e) => e.code))] : undefined,
      off_rule: offRule.length ? offRule.slice(0, 5) : undefined, codex_errors: ev.errors.length ? ev.errors.slice(0, 3) : undefined,
      stderr_tail: r.code ? String(r.stderr ?? '').slice(-400) : undefined, final_status: last ? (status === 'invalid' ? 'fail' : status) : undefined,
    });
    log(`[${status}] p${pass} ${id} 시도 ${attempt + 1}: ${Math.round((r.ms ?? 0) / 1000)}초, 입력 ${ev.usage?.input_tokens ?? '?'}(캐시 ${ev.usage?.cached_input_tokens ?? '?'}), 출력 ${ev.usage?.output_tokens ?? '?'}, 명령 ${ev.commands}${status === 'invalid' ? `, 오류 ${errors.length}(${[...new Set(errors.map((e) => e.code))].join(',')})` : ''}${offRule.length ? `, 규칙 밖 명령: ${offRule[0].slice(0, 120)}` : ''}${r.code ? `, 종료 코드 ${r.code}` : ''}`);
    if (status === 'pass') {
      fs.mkdirSync(P.shards(pass), { recursive: true });
      fs.writeFileSync(shardPath(P, pass, id), `${JSON.stringify({ bundle_id: id, bundle_sha256: entry.sha256, answers: shard.answers }, null, 1)}\n`);
      return { id, status };
    }
    if (status !== 'invalid') return { id, status };
  }
  return { id, status: 'fail' };
};

/** 통과한 답: 파일이 있고, 묶음 해시가 같고, 형식 검사를 통과 */
const passedShard = (P, pass, entry, ctx, K) => {
  const p = shardPath(P, pass, entry.bundle_id);
  if (!fs.existsSync(p)) return { state: 'missing' };
  const shard = readJson(p);
  if (shard.bundle_sha256 !== entry.sha256) return { state: 'stale' };
  const errors = K.check(readBundle(P, entry.bundle_id).bundle, shard, ctx);
  return errors.length ? { state: 'invalid', errors } : { state: 'pass', shard };
};

const runRun = async ({ dbPath, P, run, args }) => {
  const pass = Number(argOf(args, 'pass'));
  if (![1, 2].includes(pass)) throw new Error('--pass=1|2가 필요하다');
  const plan = readJson(P.plan);
  const kind = kindOf(plan);
  const K = KINDS[kind];
  let entries = plan.passes[pass].list;
  if (argOf(args, 'bundles')) {
    const want = argOf(args, 'bundles').split(',').map((x) => x.trim()).filter(Boolean);
    for (const id of want) if (!entries.some((e) => e.bundle_id === id)) throw new Error(`계획에 없는 묶음 ${id}`);
    entries = entries.filter((e) => want.includes(e.bundle_id));
  }
  const g = openGraph(dbPath);
  try {
    const ctx = makeCtx(g);
    const before = entries.length;
    entries = entries.filter((e) => passedShard(P, pass, e, ctx, K).state !== 'pass');
    if (argOf(args, 'limit')) entries = entries.slice(0, Number(argOf(args, 'limit')));
    const opts = { model: argOf(args, 'model') ?? DEFAULT_MODEL, reasoning: argOf(args, 'reasoning') ?? 'high', maxRetries: 2 };
    const concurrency = Number(argOf(args, 'concurrency') ?? 4);
    const rulesText = fs.readFileSync(K.rules, 'utf8');
    const lens = entries.map((e) => { const b = readBundle(P, e.bundle_id); return buildPrompt({ bundle: b.bundle, bundleJson: b.json, excerpt: b.excerpt, rulesText, head: K.head(b.bundle) }).length; });
    console.log(`[run] ${run}${kind === 'who' ? '' : `(${kind})`} ${pass}회차: 묶음 ${entries.length}개 실행(통과해서 건너뜀 ${before - entries.length}), 카드 ${entries.reduce((n, e) => n + e.card_ids.length, 0)}장, 프롬프트 ${lens.reduce((a, b) => a + b, 0).toLocaleString()}자(최대 ${Math.max(0, ...lens).toLocaleString()}), 모델 ${opts.model} ${opts.reasoning}, 동시 ${concurrency}, 재시도 ${opts.maxRetries}`);
    if (args.includes('--dry') || !entries.length) return;
    const bin = findCodex();
    const results = await pool(entries, concurrency, (entry) => runBundle({ P, pass, entry, opts, ctx, bin, kind, rulesText }));
    const n = (s) => results.filter((r) => r.status === s).length;
    console.log(`[run] 통과 ${n('pass')}, 실패 ${n('fail')}, 규칙 밖 명령 ${n('off_rule')}, 출력 없음 ${n('no_output')} → ${relPath(P.runLog)}`);
    if (n('pass') !== results.length) process.exitCode = 1;
  } finally {
    g.close();
  }
};

// ---------------------------------------------------------------------------
// check · compare

const runCheck = ({ dbPath, P, run, args }) => {
  const pass = Number(argOf(args, 'pass'));
  if (![1, 2].includes(pass)) throw new Error('--pass=1|2가 필요하다');
  const plan = readJson(P.plan);
  const K = KINDS[kindOf(plan)];
  const g = openGraph(dbPath);
  try {
    const ctx = makeCtx(g);
    const tally = { pass: 0, missing: 0, stale: 0, invalid: 0 };
    for (const e of plan.passes[pass].list) {
      const r = passedShard(P, pass, e, ctx, K);
      tally[r.state] += 1;
      if (r.state === 'invalid') for (const x of r.errors.slice(0, 20)) console.log(`  ${e.bundle_id} ${x.code} ${x.where}: ${x.msg}`);
      if (r.state === 'stale') console.log(`  ${e.bundle_id}: 묶음이 바뀌어 답이 옛것이다`);
    }
    console.log(`[check] ${run} ${pass}회차: 통과 ${tally.pass}, 형식 오류 ${tally.invalid}, 옛 답 ${tally.stale}, 답 없음 ${tally.missing} / 묶음 ${plan.passes[pass].list.length}`);
    if (tally.invalid || tally.stale) process.exitCode = 1;
  } finally {
    g.close();
  }
};

const compareWho = ({ g, cardsFile, p1, p2 }) => {
  const rep = compareAnswers({ cards: cardsFile.cards, p1, p2, names: readNames(g) });
  const out = { run: cardsFile.run, graph_content_hash: cardsFile.graph_content_hash, ...rep };
  const s = rep.summary;
  return { out, md: compareMarkdown(out), line: `견준 카드 ${s.compared}/${s.cards}(한쪽 답 없음 ${s.missing}) · ${Object.entries(s.by_result).map(([k, v]) => `${k} ${v}`).join(' · ')} · 그래프 ${Object.entries(s.graph).map(([k, v]) => `${k} ${v}`).join(' · ')}` };
};

const compareHook = ({ cardsFile, p1, p2 }) => {
  const rep = compareHookAnswers({ cards: cardsFile.cards, p1, p2 });
  const out = { run: cardsFile.run, kind: 'hook', graph_content_hash: cardsFile.graph_content_hash, ...rep };
  const s = rep.summary;
  return { out, md: compareHookMarkdown(out), line: `견준 카드 ${s.compared}/${s.cards}(한쪽 답 없음 ${s.missing}) · ${Object.entries(s.by_result).map(([k, v]) => `${k} ${v}`).join(' · ')}` };
};

/** 6.6에 쓰는 그래프 행: 관계·관계 근거(대안 뺌)는 전부, Pass 1 항목·hook_ends·등장은 뽑힌 장면만 */
const recallGraph = (g, sids) => {
  const per = (sql) => sids.flatMap((sid) => g.all(sql, sid).map((r) => ({ ...r })));
  return {
    relations: g.all('SELECT link_id, subject_key, target_key, relation_type, bidirectional FROM relations ORDER BY link_id').map((r) => ({ ...r })),
    relEvidence: g.all("SELECT e.link_id, e.scene_id, e.line_start, e.line_end FROM evidence e JOIN relations r ON r.link_id = e.link_id WHERE e.role != 'alternative' ORDER BY e.link_id, e.role, e.seq").map((r) => ({ ...r })),
    p1Items: per("SELECT scene_id, item_id, kind, line_start, line_end, subject_key, target_key FROM p1_items WHERE scene_id = ? AND kind IN ('rln', 'clh', 'eac') ORDER BY item_id"),
    hookEnds: per('SELECT scene_id, end_key, line_start, line_end FROM hook_ends WHERE scene_id = ? ORDER BY end_key'),
    appearances: per("SELECT scene_id, mode, label, node_key FROM appearances WHERE scene_id = ? ORDER BY item_id, ifnull(node_key, '')"),
    names: readNames(g),
    nodes: g.all('SELECT node_key, name FROM nodes ORDER BY node_key').map((r) => ({ ...r })),
  };
};

const compareRecall = ({ g, cardsFile, p1, p2 }) => {
  const rep = compareRecallAnswers({ cards: cardsFile.cards, p1, p2, graph: recallGraph(g, cardsFile.cards.map((c) => c.card_id)) });
  const out = { run: cardsFile.run, kind: 'recall', graph_content_hash: cardsFile.graph_content_hash, ...rep };
  const s = rep.summary;
  return { out, md: compareRecallMarkdown(out), line: `견준 장면 ${s.compared}/${s.cards}(한쪽 답 없음 ${s.missing}) · 합친 항목 ${s.rows} · ${STRATA.map((k) => `${k} 두 번 다 빠진 후보 ${s.strata[k].both_missing}(KEY ${s.strata[k].both_missing_key}) 거꾸로 ${s.strata[k].reverse.found}/${s.strata[k].reverse.relations}`).join(' · ')}` };
};

const runCompare = ({ dbPath, P, run }) => {
  const cardsFile = readJson(P.cards);
  const plan = readJson(P.plan);
  const K = KINDS[kindOf(plan)];
  const g = openGraph(dbPath);
  try {
    const ctx = makeCtx(g);
    const answersOf = (pass) => {
      const m = new Map();
      for (const e of plan.passes[pass].list) {
        const r = passedShard(P, pass, e, ctx, K);
        if (r.state === 'pass') for (const a of r.shard.answers) m.set(a.card_id, a);
      }
      return m;
    };
    const { out, md, line } = K.compare({ g, cardsFile, p1: answersOf(1), p2: answersOf(2) });
    fs.writeFileSync(P.compare, `${JSON.stringify(out, null, 1)}\n`);
    fs.writeFileSync(P.compareMd, md);
    console.log(`[compare] ${run}: ${line}`);
    console.log(`[compare] → ${relPath(P.compareMd)}`);
  } finally {
    g.close();
  }
};

// ---------------------------------------------------------------------------
// grep(5.2): 원문에 글자 그대로 든 줄. 읽기만 한다

const runGrep = ({ dbPath, args }) => {
  const word = args.find((a) => !a.startsWith('--'));
  const bad = grepWordProblem(word);
  if (bad) throw new Error(bad);
  const title = argOf(args, 'title');
  const offset = Number(argOf(args, 'offset') ?? 0);
  if (!Number.isInteger(offset) || offset < 0) throw new Error('--offset은 0 이상의 정수다');
  const g = openGraph(dbPath);
  try {
    if (title != null && !g.get('SELECT title_id FROM titles WHERE title_id = ?', title)) throw new Error(`없는 이야기 ID다: ${title}`);
    const rows = g.all(`SELECT l.scene_id, l.line_no, l.text, s.title_id FROM scene_lines l JOIN scenes s ON s.scene_id = l.scene_id WHERE instr(l.text, ?) > 0${title != null ? ' AND s.title_id = ?' : ''} ORDER BY s.scene_order, l.line_no`, ...(title != null ? [word, title] : [word]));
    console.log(grepText({ word, rows, offset }));
  } finally {
    g.close();
  }
};

// ---------------------------------------------------------------------------
// 카드 종류: 종류마다 다른 것만 모은다. 실행·재시도·기록·통과 판정은 위 함수를 함께 쓴다

const KINDS = {
  who: {
    rules: RULES_PATH, schema: SCHEMA_PATH, head: whoHead, build: buildWho, compare: compareWho, failingIds: failingIdsOf,
    check: (bundle, shard, ctx) => checkShard({ bundle, shard, titleOf: ctx.titleOf, lineOf: ctx.lineOf }),
    allowed: (entry, ctx) => { const scenes = ctx.scenesOf(entry.titles); return (c) => commandAllowed(c, scenes); },
  },
  hook: {
    rules: docPath('GRAPH_RAG_PASS4_HOOK_RULES.md'), schema: schemaPath('kg-cards-hook.schema.json'), head: hookHead, build: buildHook, compare: compareHook, failingIds: failingIdsOf,
    check: (bundle, shard, ctx) => checkHookShard({ bundle, shard, titleOf: ctx.titleOf, lineOf: ctx.lineOf }),
    allowed: () => commandAllowedHook,
  },
  recall: {
    rules: docPath('GRAPH_RAG_PASS4_RECALL_RULES.md'), schema: schemaPath('kg-cards-recall.schema.json'), head: recallHead, build: buildRecall, compare: compareRecall, failingIds: failingCardIds,
    check: (bundle, shard, ctx) => checkRecallShard({ bundle, shard, linesOf: ctx.linesOf }),
    // 명령은 쓰지 않는다. 그 묶음 장면의 show만 규칙 밖으로 치지 않는다
    allowed: (entry) => { const scenes = new Set(entry.card_ids); return (c) => commandAllowed(c, scenes); },
  },
};
export const CARD_KINDS = Object.keys(KINDS);
/** plan.json의 카드 종류. 없으면 who */
export const kindOf = (plan) => plan?.kind ?? 'who';
export const kindSpec = (kind) => KINDS[kind];

// ---------------------------------------------------------------------------

const argOf = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const dbPath = argOf(args, 'db') ?? path.join(KG_DIR, DB_NAME);
  if (!fs.existsSync(dbPath)) throw new Error(`그래프 파일이 없다: ${path.basename(dbPath)}`);
  if (cmd === 'grep') return runGrep({ dbPath, args });
  const run = argOf(args, 'run');
  if (!run || !RUN_RE.test(run)) throw new Error('--run=<run>이 필요하다');
  const P = pathsOf(run);
  if (cmd === 'build') return runBuild({ dbPath, P, run, args });
  if (cmd === 'run') return runRun({ dbPath, P, run, args });
  if (cmd === 'check') return runCheck({ dbPath, P, run, args });
  if (cmd === 'compare') return runCompare({ dbPath, P, run });
  throw new Error("명령: build --run= [--kind=who|hook|recall] [--size=quiet:40,thin:40,normal:50] [--db=] | run --run= --pass=1|2 [--bundles=] [--limit=] [--concurrency=4] [--model=] [--reasoning=high] [--dry] | check --run= --pass=1|2 | compare --run= | grep '<낱말>' [--title=] [--offset=]");
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((e) => {
    console.error(`[kg-cards] ${e.message}`);
    process.exitCode = 1;
  });
}
