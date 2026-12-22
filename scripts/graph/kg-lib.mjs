// Pass 4 P4-1 병합기(지시서 docs/graphrag/GRAPH_RAG_PASS4_P41_MERGER.md, 설계 GRAPH_RAG_PASS4_DESIGN.md 5·11·12절)
// 확정된 자료(Pass 3 확정본 D·C·B, 공식 표, Pass 1 병합본, 원문)를 읽기 전용 SQLite 파일 하나로 굽는다.
// - 모델 호출·판정 없음. 기계로 정할 수 없는 것은 넣지 않고 보고서에 낸다
// - 파일 읽기는 loadInputs에만 둔다. bakeGraph는 입력 객체만 보고 굽는다(시험에서 가짜 입력을 넣는다)
// - DB 안에는 시각·경로·임의 값을 넣지 않는다. 같은 입력이면 같은 내용 해시
// - DB 접근(여닫기·실행)은 이 파일의 openDb 한 곳에 모은다
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import {
  CATEGORY_NAMES,
  GRAPH_DATA_DIR,
  ROOT_DIR,
  SCRIPTS_ROOT_DIR,
  GENERATED_DIR,
  buildNumberedScript,
  getBranchingOptionRanges,
  lineSpeakerAt,
  loadNewScriptsData,
  normalizeNewlines,
  parseChapterTextBlocks,
  resolveBranchOption,
} from './lib.mjs';
import { SceneStore, checkQuote, compareRelease, loadByTitle, loadRegistry, loadReleaseDates, readJsonIfExists } from './pass2-lib.mjs';
import { extractRawLinesFromNumberedScript } from './validate-output.mjs';
import { officialResolutions, variantKey } from './pass2-a2.mjs';
import { annotateLinks, clhIndexByScene, normalizeEnd, withUserAliases } from './pass2-c.mjs';
import { makeCanon, parseCsv, timelineOfScenes } from './pass2-d.mjs';
import { loadScopes } from './increment-scope.mjs';
import { PASS3_BASE_INCREMENT_NO } from './pass3-reflect-write.mjs';
import { knownKeys } from './pass3-reflect-check.mjs';

export const KG_SCHEMA_VERSION = 'kg-0.1.0';
export const KG_OVERRIDES_SCHEMA_VERSION = 'kg-overrides-0.1.0';
export const KG_DIR = path.join(GRAPH_DATA_DIR, 'kg');
export const DB_NAME = 'nikke_graph.db';

const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const rel = (p) => path.relative(ROOT_DIR, p).split(path.sep).join('/');
const COMMANDER_VK = variantKey('지휘관'); // pass2-d D-0과 같다: 직책 다의어는 전역 사전 유일 대응에서 뺀다
const HOOK_MODES = ['strict', 'with_pending', 'with_overlap', 'loose'];

/** 키를 정렬한 JSON 문자열(값이 null·undefined면 NULL) */
export const sortedJson = (v) => {
  if (v === undefined || v === null) return null;
  const norm = (x) => {
    if (Array.isArray(x)) return x.map(norm);
    if (x && typeof x === 'object') return Object.fromEntries(Object.keys(x).sort(cmpStr).map((k) => [k, norm(x[k])]));
    return x;
  };
  return JSON.stringify(norm(v));
};
const b01 = (v) => (v === undefined || v === null ? null : v ? 1 : 0);
const nn = (v) => (v === undefined ? null : v);
const minStr = (xs) => { let m = null; for (const x of xs) if (x != null && (m === null || x < m)) m = x; return m; };
const maxStr = (xs) => { let m = null; for (const x of xs) if (x != null && (m === null || x > m)) m = x; return m; };

// ---------------------------------------------------------------------------
// DB 한 곳(여닫기·실행)

export const openDb = (dbPath, { readOnly = false } = {}) => {
  const db = new DatabaseSync(dbPath, { readOnly });
  const stmts = new Map();
  const prep = (sql) => { if (!stmts.has(sql)) stmts.set(sql, db.prepare(sql)); return stmts.get(sql); };
  return {
    exec: (sql) => db.exec(sql),
    all: (sql, ...params) => prep(sql).all(...params),
    get: (sql, ...params) => prep(sql).get(...params),
    run: (sql, ...params) => prep(sql).run(...params),
    /** 표 하나에 넣는 함수. 칸 순서대로 값 배열을 받는다 */
    inserter: (table, cols) => {
      const st = prep(`INSERT INTO ${table} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`);
      return (vals) => st.run(...vals.map((v) => (v === undefined ? null : v)));
    },
    /** 행을 하나씩 읽는다(큰 표 해시용) */
    iterate: (sql, ...params) => prep(sql).iterate(...params),
    close: () => db.close(),
  };
};

// ---------------------------------------------------------------------------
// 스키마(지시서 4.1). 칸을 더한 곳: relations.memo_ids, p1_items.keyword_key

const SCHEMA = `
CREATE TABLE titles (title_id TEXT PRIMARY KEY, category TEXT, category_name TEXT, title TEXT, title_order INTEGER, release_date TEXT, release_order INTEGER, scene_count INTEGER, graph_level TEXT);
CREATE TABLE scenes (scene_id TEXT PRIMARY KEY, title_id TEXT, scene_order INTEGER, index_in_title INTEGER, sub_title TEXT, line_count INTEGER, release_date TEXT, history_order NUMERIC, history_unit TEXT, chronology_type TEXT, chronology_segments TEXT, route TEXT, is_plot_critical INTEGER, summary TEXT, source_sha256 TEXT);
CREATE TABLE scene_lines (line_id INTEGER PRIMARY KEY, scene_id TEXT NOT NULL, line_no INTEGER NOT NULL, text TEXT, speaker TEXT, branch_option TEXT, UNIQUE (scene_id, line_no));
CREATE VIRTUAL TABLE fts_lines USING fts5(text, content='scene_lines', content_rowid='line_id', tokenize='trigram');
CREATE TABLE nodes (node_key TEXT PRIMARY KEY, kind TEXT, entity_type TEXT, name TEXT, qualifier TEXT, scope TEXT, scope_titles TEXT, attrs TEXT);
CREATE TABLE names (name TEXT NOT NULL, name_vk TEXT, node_key TEXT NOT NULL, name_kind TEXT NOT NULL, scope_title TEXT NOT NULL, first_release TEXT, source TEXT, PRIMARY KEY (name, node_key, name_kind, scope_title));
CREATE INDEX names_vk ON names (name_vk);
CREATE INDEX names_node ON names (node_key);
CREATE TABLE cautions (node_key TEXT NOT NULL, text TEXT NOT NULL, PRIMARY KEY (node_key, text));
CREATE TABLE relations (link_id TEXT PRIMARY KEY, subject_key TEXT, target_key TEXT, subject_name TEXT, target_name TEXT, pair_key TEXT, bidirectional INTEGER, relation_type TEXT, epistemic_status TEXT, context_scope TEXT, temporal_anchor TEXT, anchor TEXT, progression TEXT, order_basis TEXT, chain_id TEXT, chain_seq INTEGER, confidence TEXT, evidence_tier TEXT, semantic_validated INTEGER, pass3_status TEXT, pass3_source TEXT, rationale TEXT, search_hints TEXT, titles TEXT, history_min NUMERIC, history_max NUMERIC, release_min TEXT, release_max TEXT, release_missing INTEGER, split_from TEXT, memo_ids TEXT);
CREATE INDEX relations_subject ON relations (subject_key);
CREATE INDEX relations_target ON relations (target_key);
CREATE INDEX relations_pair ON relations (pair_key);
CREATE TABLE relation_claimants (link_id TEXT NOT NULL, seq INTEGER NOT NULL, node_key TEXT, name TEXT, PRIMARY KEY (link_id, seq));
CREATE INDEX relation_claimants_node ON relation_claimants (node_key);
CREATE TABLE relation_prev (link_id TEXT NOT NULL, prev_link_id TEXT NOT NULL, PRIMARY KEY (link_id, prev_link_id));
CREATE INDEX relation_prev_prev ON relation_prev (prev_link_id);
CREATE TABLE identities (link_id TEXT PRIMARY KEY, title_id TEXT, link_type TEXT, verdict TEXT, confidence TEXT, target_key TEXT, target_name TEXT, evidence_tier TEXT, semantic_validated INTEGER, pass3_status TEXT, pass3_source TEXT, rationale TEXT, search_hints TEXT, release_order TEXT, first_reveal_release TEXT, release_min TEXT, release_max TEXT, release_missing INTEGER);
CREATE INDEX identities_target ON identities (target_key);
CREATE TABLE identity_subjects (link_id TEXT NOT NULL, seq INTEGER NOT NULL, item_id TEXT, unknown_id TEXT, voice_index INTEGER, PRIMARY KEY (link_id, seq));
CREATE INDEX identity_subjects_item ON identity_subjects (item_id);
CREATE TABLE hooks (link_id TEXT PRIMARY KEY, verdict TEXT, confidence TEXT, subject_end TEXT, target_end TEXT, clue_side TEXT, evidence_tier TEXT, semantic_validated INTEGER, pass3_status TEXT, pass3_source TEXT, rationale TEXT, search_hints TEXT, release_result TEXT, release_basis TEXT, release_min TEXT, release_max TEXT, release_missing INTEGER, merged_from TEXT);
CREATE INDEX hooks_subject ON hooks (subject_end);
CREATE INDEX hooks_target ON hooks (target_end);
CREATE TABLE hook_ends (end_key TEXT PRIMARY KEY, ref TEXT, item_id TEXT, scene_id TEXT, line_start INTEGER, line_end INTEGER, cluster_id INTEGER, cluster_seq INTEGER);
CREATE INDEX hook_ends_cluster ON hook_ends (cluster_id);
CREATE INDEX hook_ends_item ON hook_ends (item_id);
CREATE TABLE hook_end_items (end_key TEXT NOT NULL, item_id TEXT NOT NULL, how TEXT NOT NULL, PRIMARY KEY (end_key, item_id, how));
CREATE INDEX hook_end_items_item ON hook_end_items (item_id);
CREATE TABLE hook_clusters (cluster_id INTEGER PRIMARY KEY, size INTEGER, link_count INTEGER, titles TEXT, nodes TEXT, has_open INTEGER, release_min TEXT, release_max TEXT);
CREATE TABLE open_hooks (item_id TEXT PRIMARY KEY, scene_id TEXT, title_id TEXT, clue_category TEXT, keyword TEXT, status TEXT, note TEXT, budget_exhausted INTEGER, clue_links TEXT, cluster_id INTEGER);
CREATE TABLE evidence (link_id TEXT NOT NULL, role TEXT NOT NULL, alt_index INTEGER NOT NULL, seq INTEGER NOT NULL, scene_id TEXT, line_start INTEGER, line_end INTEGER, quote TEXT, reveals_identity INTEGER, PRIMARY KEY (link_id, role, alt_index, seq));
CREATE INDEX evidence_scene ON evidence (scene_id, line_start);
CREATE TABLE alternatives (link_id TEXT NOT NULL, alt_index INTEGER NOT NULL, source TEXT, candidate_key TEXT, candidate_known INTEGER, name TEXT, why TEXT, pass3_source TEXT, PRIMARY KEY (link_id, alt_index));
CREATE TABLE p1_items (item_id TEXT PRIMARY KEY, scene_id TEXT, kind TEXT, line_start INTEGER, line_end INTEGER, claim_line INTEGER, subtype TEXT, actor TEXT, subject TEXT, target TEXT, text TEXT, quote TEXT, chronology_type TEXT, in_branch_option TEXT, refers_to_past INTEGER, actor_key TEXT, subject_key TEXT, target_key TEXT, keyword_key TEXT, resolved_by TEXT, extra TEXT);
CREATE INDEX p1_items_scene ON p1_items (scene_id, line_start);
CREATE INDEX p1_items_actor ON p1_items (actor_key);
CREATE INDEX p1_items_subject ON p1_items (subject_key);
CREATE INDEX p1_items_target ON p1_items (target_key);
CREATE TABLE appearances (scene_id TEXT, item_id TEXT NOT NULL, mode TEXT, label TEXT, node_key TEXT, resolved_by TEXT, medium TEXT, line_start INTEGER, line_end INTEGER, chronology_type TEXT, in_branch_option TEXT);
CREATE UNIQUE INDEX appearances_pk ON appearances (item_id, ifnull(node_key, ''));
CREATE INDEX appearances_node ON appearances (node_key);
CREATE INDEX appearances_scene ON appearances (scene_id);
CREATE VIRTUAL TABLE fts_items USING fts5(text, kind UNINDEXED, ref_id UNINDEXED, tokenize='trigram');
CREATE TABLE excluded (kind TEXT NOT NULL, link_id TEXT NOT NULL, reason TEXT, detail TEXT, PRIMARY KEY (kind, link_id));
CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE scoped_aliases (name_key TEXT PRIMARY KEY, name TEXT, node_key TEXT NOT NULL, has_user INTEGER NOT NULL, has_a2 INTEGER NOT NULL, alias_titles INTEGER NOT NULL, text_titles INTEGER NOT NULL, both_titles INTEGER NOT NULL);
`;

/** 내용 해시에 쓰는 표와 행 순서(PK 순). FTS·SQLite 내부 표는 뺀다 */
export const HASH_ORDER = {
  alternatives: 'link_id, alt_index',
  appearances: "item_id, ifnull(node_key, '')",
  cautions: 'node_key, text',
  evidence: 'link_id, role, alt_index, seq',
  excluded: 'kind, link_id',
  hook_clusters: 'cluster_id',
  hook_end_items: 'end_key, item_id, how',
  hook_ends: 'end_key',
  hooks: 'link_id',
  identities: 'link_id',
  identity_subjects: 'link_id, seq',
  meta: 'key',
  names: 'name, node_key, name_kind, scope_title',
  nodes: 'node_key',
  open_hooks: 'item_id',
  p1_items: 'item_id',
  relation_claimants: 'link_id, seq',
  relation_prev: 'link_id, prev_link_id',
  relations: 'link_id',
  scene_lines: 'line_id',
  scenes: 'scene_id',
  scoped_aliases: 'name_key',
  titles: 'title_id',
};
export const COUNT_TABLES = Object.keys(HASH_ORDER).filter((t) => t !== 'meta').sort(cmpStr);
/** 더하기만 한 표(kg-pack-1.4 scoped_aliases). 이 표가 없던 그래프는 해시·행 수에서 빼고 본다(지금 쓰는 그래프의 해시가 그대로이게) */
const OPTIONAL_TABLES = new Set(['scoped_aliases']);
const tablesIn = (db) => new Set(db.all("SELECT name FROM sqlite_master WHERE type = 'table'").map((r) => r.name));
const presentTables = (db, list) => { const have = tablesIn(db); return list.filter((t) => !OPTIONAL_TABLES.has(t) || have.has(t)); };

/** 표(이름순)마다 행을 PK 순으로 읽어 JSON 줄로 이은 sha256 */
export const contentHashOf = (dbOrPath) => {
  const own = typeof dbOrPath === 'string';
  const db = own ? openDb(dbOrPath, { readOnly: true }) : dbOrPath;
  try {
    const h = createHash('sha256');
    for (const t of presentTables(db, Object.keys(HASH_ORDER).sort(cmpStr))) {
      h.update(`#${t}\n`);
      for (const row of db.iterate(`SELECT * FROM ${t} ORDER BY ${HASH_ORDER[t]}`)) h.update(`${JSON.stringify(Object.values(row))}\n`);
    }
    return h.digest('hex');
  } finally {
    if (own) db.close();
  }
};

export const tableCountsOf = (dbOrPath) => {
  const own = typeof dbOrPath === 'string';
  const db = own ? openDb(dbOrPath, { readOnly: true }) : dbOrPath;
  try {
    return Object.fromEntries([...presentTables(db, COUNT_TABLES), 'fts_items'].map((t) => [t, db.get(`SELECT count(*) AS n FROM ${t}`).n]));
  } finally {
    if (own) db.close();
  }
};

// ---------------------------------------------------------------------------
// 입력 읽기(파일은 여기서만 읽는다)

const P = (...xs) => path.join(GRAPH_DATA_DIR, ...xs);
const PASS3_MERGED_DIR = P('pass3', 'merged');
const DEFAULT_CHECK_REPORT = P('pass3', 'main', 'reflect', 'check_report.md');

/** 확정본 manifest에서 증분 번호·검사 보고서 경로를 읽는다. 칸이 없으면(본 실행 확정본) 예전 값 */
export const pass3Settings = (pass3Manifest) => {
  const no = pass3Manifest?.increment_no;
  if (no != null && !Number.isInteger(no)) throw new Error(`확정본 manifest의 increment_no가 정수가 아니다: ${no}`);
  let checkReport = DEFAULT_CHECK_REPORT;
  if (pass3Manifest?.check_report != null) {
    const p = path.resolve(ROOT_DIR, String(pass3Manifest.check_report));
    const r = path.relative(ROOT_DIR, p);
    if (!r || r.startsWith('..') || path.isAbsolute(r)) throw new Error(`확정본 manifest의 check_report가 저장소 밖을 가리킨다: ${pass3Manifest.check_report}`);
    checkReport = p;
  }
  return { baseIncrement: no ?? PASS3_BASE_INCREMENT_NO, checkReport, hasSuperseded: Object.hasOwn(pass3Manifest?.files ?? {}, 'superseded_links.json') };
};

/** 입력 목록. 확정본 manifest(없으면 파일을 읽음)에 따라 검사 보고서·대체 목록이 달라진다 */
export const inputFiles = (pass3Manifest = readJson(path.join(PASS3_MERGED_DIR, 'manifest.json'))) => {
  const st = pass3Settings(pass3Manifest);
  return [
    { path: P('manifest.json') },
    { path: P('pass1', 'batches'), dir: true, filter: (f) => f.endsWith('.json') },
    { path: P('pass1', 'by_title'), dir: true, filter: (f) => f.endsWith('.json') },
    { path: P('entity_registry.json') },
    { path: P('pass2', 'entities.json') },
    { path: P('pass2', 'terms.json') },
    { path: P('pass2', 'user_entity_merges.json') },
    { path: P('pass2', 'a2', 'merged', 'A2_resolutions.json') },
    { path: P('pass3', 'merged', 'manifest.json') },
    { path: P('pass3', 'merged', 'verified_D_relations.json') },
    { path: P('pass3', 'merged', 'verified_C_links.json') },
    { path: P('pass3', 'merged', 'verified_B_identities.json') },
    { path: P('pass3', 'merged', 'alternative_candidates.json') },
    { path: P('pass3', 'merged', 'retracted_links.json') },
    ...(st.hasSuperseded ? [{ path: P('pass3', 'merged', 'superseded_links.json') }] : []),
    { path: P('pass2', 'c', 'merged', 'unresolved_hooks.json') },
    { path: P('pass2', 'd', 'merged', 'D_relations.json') },
    { path: P('pass2', 'd', 'merged', 'D_excluded_memos.json') },
    { path: P('pass2', 'c', 'merged', 'C_unit_status.json') },
    { path: P('release_dates.csv') },
    { path: P('world_history_order.csv') },
    { path: P('increments'), dir: true, filter: (f) => /^inc_\d{3}\.json$/.test(f) },
    { path: st.checkReport },
    { path: P('kg', 'overrides.json') },
  ];
};

/** 입력 경로(저장소 기준) → sha256. 폴더는 파일 이름순으로 이어 붙인 내용의 해시 하나 */
export const inputHashes = (files = inputFiles()) => {
  const out = {};
  for (const f of files) {
    if (f.dir) {
      const h = createHash('sha256');
      for (const name of fs.readdirSync(f.path).filter(f.filter ?? (() => true)).sort(cmpStr)) h.update(fs.readFileSync(path.join(f.path, name)));
      out[`${rel(f.path)}/`] = h.digest('hex');
    } else out[rel(f.path)] = sha256(fs.readFileSync(f.path));
  }
  return out;
};

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

/** 반영 검사 보고서(check_report.md)의 경고 표 */
export const parseCheckWarnings = (md) => {
  const out = {};
  const sec = /## 경고\s*\n([\s\S]*?)(?:\n## |\n- |$)/.exec(md ?? '');
  for (const line of (sec?.[1] ?? '').split('\n')) {
    const m = /^\|\s*([A-Z_]+)\s*\|\s*(\d+)\s*\|/.exec(line);
    if (m) out[m[1]] = Number(m[2]);
  }
  return out;
};

/** 그래프 원문과 지금 public/scripts를 build-manifest와 같은 방식으로 견준다(보고서 11번) */
export const publicScriptDiff = (corpus) => {
  const compiled = path.join(GENERATED_DIR, 'data', 'newScripts.js');
  if (!fs.existsSync(compiled)) return { status: '미구현', note: '.generated-search-assets/data/newScripts.js가 없어 등록 목록을 읽지 못함(npm run build:search-assets 필요)', scenes: [] };
  const data = loadNewScriptsData();
  const blocks = new Map();
  const files = new Set(data.map((s) => `${s.categoryKey}/${s.mainChapterFile}`));
  for (const relFile of [...files].sort(cmpStr)) {
    const abs = path.join(SCRIPTS_ROOT_DIR, relFile);
    if (!fs.existsSync(abs)) continue;
    for (const b of parseChapterTextBlocks(normalizeNewlines(fs.readFileSync(abs, 'utf8')))) blocks.set(b.scene_id, b);
  }
  const scenes = [];
  for (const [sid, s] of corpus.scenes) {
    const b = blocks.get(sid);
    if (!b) { scenes.push({ scene_id: sid, kind: 'public_missing', lines: [] }); continue; }
    const pub = extractRawLinesFromNumberedScript(buildNumberedScript(b.body_lines));
    const mine = s.lines.slice(1);
    const diff = [];
    for (let i = 0; i < Math.max(pub.length, mine.length); i++) if (pub[i] !== mine[i]) diff.push(i + 1);
    if (diff.length) scenes.push({ scene_id: sid, kind: 'lines_differ', lines: diff.slice(0, 20), line_count: { graph: mine.length, public: pub.length } });
  }
  const registered = new Set(data.map((s) => s.id));
  const extra = [...registered].filter((sid) => !corpus.scenes.has(sid)).sort(cmpStr);
  return { status: 'ok', scenes, public_only: extra };
};

/** 실제 자료 읽기. bakeGraph에 넘길 입력 객체를 만든다 */
export const loadInputs = ({ withPublicDiff = true } = {}) => {
  const store = new SceneStore();
  const manifest = readJson(P('manifest.json'));
  const corpus = { titles: [], scenes: new Map() };
  for (const t of store.titles) corpus.titles.push({ title_id: t.title_id, category: t.category, title: t.title, scene_ids: [...t.scene_ids] });
  for (const sid of store.allSceneIds()) {
    const m = store.meta(sid);
    const ms = manifest.scenes[sid];
    const lines = store.lines(sid);
    if (!lines) throw new Error(`${sid}: 배치 입력에서 원문을 찾지 못했다`);
    corpus.scenes.set(sid, { scene_id: sid, title_id: m.title_id, sub_title: m.sub_title, source_sha256: ms.source_sha256, route: ms.route ?? null, mgt: m.mgt, lines });
  }
  const pass3Dir = PASS3_MERGED_DIR;
  const pass3Manifest = readJson(path.join(pass3Dir, 'manifest.json'));
  const st = pass3Settings(pass3Manifest);
  const kgManifest = readJsonIfExists(path.join(KG_DIR, 'manifest.json'));
  const pass3FileHashes = {};
  for (const name of Object.keys(pass3Manifest.files ?? {})) {
    const p = path.join(pass3Dir, name);
    pass3FileHashes[name] = fs.existsSync(p) ? sha256(fs.readFileSync(p)) : null;
  }
  const userMerges = readJsonIfExists(P('pass2', 'user_entity_merges.json')) ?? {};
  const inputs = {
    corpus,
    byTitle: loadByTitle(),
    registry: loadRegistry(),
    official: readJson(P('pass2', 'entities.json')),
    terms: readJson(P('pass2', 'terms.json')).terms,
    userMerges,
    a2: readJson(P('pass2', 'a2', 'merged', 'A2_resolutions.json')).resolutions,
    verified: {
      D: readJson(path.join(pass3Dir, 'verified_D_relations.json')).relations,
      C: readJson(path.join(pass3Dir, 'verified_C_links.json')).links,
      B: readJson(path.join(pass3Dir, 'verified_B_identities.json')).links,
      alternatives: readJson(path.join(pass3Dir, 'alternative_candidates.json')).links,
      retracted: readJson(path.join(pass3Dir, 'retracted_links.json')).links.map((x) => x.link_id),
      superseded: st.hasSuperseded ? readJson(path.join(pass3Dir, 'superseded_links.json')).links.map((x) => x.link_id) : [],
    },
    pass3Manifest,
    pass3ManifestSha256: sha256(fs.readFileSync(path.join(pass3Dir, 'manifest.json'))),
    pass3FileHashes,
    unresolvedHooks: readJson(P('pass2', 'c', 'merged', 'unresolved_hooks.json')).hooks,
    pass2DMemoIds: readJson(P('pass2', 'd', 'merged', 'D_relations.json')).relations.flatMap((r) => r.memo_ids ?? []),
    dExcludedMemos: readJson(P('pass2', 'd', 'merged', 'D_excluded_memos.json')).excluded.map((x) => x.item_id),
    cUnitStatusIds: Object.keys(readJson(P('pass2', 'c', 'merged', 'C_unit_status.json')).statuses ?? {}),
    releaseDates: loadReleaseDates(),
    historyRows: parseCsv(fs.readFileSync(P('world_history_order.csv'), 'utf8')),
    scopes: loadScopes(),
    pass3BaseIncrement: st.baseIncrement,
    checkWarnings: parseCheckWarnings(fs.readFileSync(st.checkReport, 'utf8')),
    overrides: readJson(P('kg', 'overrides.json')),
    inputHashes: inputHashes(inputFiles(pass3Manifest)),
    prevCounts: kgManifest?.counts ?? null,
    externalKnownKeys: [...knownKeys().keys].sort(cmpStr),
  };
  inputs.publicDiff = withPublicDiff ? publicScriptDiff(corpus) : null;
  return inputs;
};

// ---------------------------------------------------------------------------
// 굽기

/** 묶음 찾기(union-find). 대표는 가장 작은 값(cmp) */
const makeUF = (cmp = cmpStr) => {
  const parent = new Map();
  const find = (x) => {
    if (!parent.has(x)) parent.set(x, x);
    let r = x;
    while (parent.get(r) !== r) r = parent.get(r);
    while (parent.get(x) !== r) { const n = parent.get(x); parent.set(x, r); x = n; }
    return r;
  };
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return;
    if (cmp(ra, rb) <= 0) parent.set(rb, ra); else parent.set(ra, rb);
  };
  return { find, union, keys: () => [...parent.keys()] };
};

/**
 * 입력 객체로 dbPath에 그래프를 굽는다. 반환: { errors, warnings, counts, contentHash, report }
 * 오류가 있어도 끝까지 굽고 오류를 모아 낸다(build가 종료 코드로 막는다)
 */
export const bakeGraph = (inputs, dbPath) => {
  const errors = [];
  const warnings = [];
  const err = (code, msg) => errors.push({ code, msg });
  const warn = (code, msg) => warnings.push({ code, msg });
  const ov = inputs.overrides ?? {};
  const hookMode = ov.hook_cluster_mode ?? 'strict';
  if (!HOOK_MODES.includes(hookMode)) err('OVERRIDES', `hook_cluster_mode가 ${HOOK_MODES.join('·')}가 아니다: ${hookMode}`);
  const globalSurfaces = new Set((ov.global_surfaces ?? []).map((x) => variantKey(x)));

  // --- 이야기·장면 ---
  const { corpus } = inputs;
  const titleOrder = new Map(corpus.titles.map((t, i) => [t.title_id, i]));
  const sceneOrder = new Map();
  const sceneTitle = new Map();
  const sceneIndex = new Map();
  let n = 0;
  for (const t of corpus.titles) t.scene_ids.forEach((sid, i) => { sceneOrder.set(sid, n++); sceneTitle.set(sid, t.title_id); sceneIndex.set(sid, i); });
  const relDateOf = (tid) => { const d = inputs.releaseDates.get(tid)?.release_date; return d ? d : null; };
  const sceneRelease = (sid) => (sceneTitle.has(sid) ? relDateOf(sceneTitle.get(sid)) : null);
  const timeline = timelineOfScenes(inputs.historyRows ?? [], { titleIndex: titleOrder, titles: corpus.titles });
  const linesOf = (sid) => corpus.scenes.get(sid)?.lines ?? null;
  const byTitleOrder = (a, b) => (titleOrder.get(a) ?? 1e9) - (titleOrder.get(b) ?? 1e9) || cmpStr(a, b);

  // Pass 1 장면(등록 장면만)
  const p1Scene = new Map();
  let p1Unregistered = 0;
  for (const [, doc] of inputs.byTitle) for (const s of doc.scenes ?? []) { if (corpus.scenes.has(s.scene_id)) p1Scene.set(s.scene_id, s); else p1Unregistered += 1; }
  if (p1Unregistered) warn('P1_UNREGISTERED', `Pass 1 병합본 장면 가운데 매니페스트에 없는 장면 ${p1Unregistered}개는 넣지 않았다`);
  // Pass 1 항목 색인(줄 찾기·존재 확인)
  const itemById = new Map();
  const walkItems = (sid, v) => {
    if (Array.isArray(v)) v.forEach((x) => walkItems(sid, x));
    else if (v && typeof v === 'object') {
      if (typeof v.item_id === 'string' && !itemById.has(v.item_id)) itemById.set(v.item_id, { scene_id: sid, obj: v });
      for (const x of Object.values(v)) if (x && typeof x === 'object') walkItems(sid, x);
    }
  };
  for (const [sid, s] of p1Scene) walkItems(sid, s);

  // --- 대상 키(4.2) ---
  const registry = withUserAliases(inputs.registry, inputs.a2);
  const official = inputs.official ?? {};
  const terms = inputs.terms ?? [];
  const um = inputs.userMerges ?? {};
  const canon = makeCanon({ registry, official, terms, userMerges: um });
  const late = new Map((um.late_id_merges ?? []).map((x) => [x.from, x.to]));
  const gone = new Set([...(um.id_merges ?? []), ...(um.late_id_merges ?? []), ...(um.kind_redirects ?? [])].map((x) => x.from));
  /** canon 위에 늦은 합침을 입힌다 */
  const lateKey = (key) => {
    let k = key;
    for (let i = 0; i < 5 && k; i++) {
      const m = /^entity:(.+)$/.exec(k);
      if (!m || !late.has(m[1])) break;
      k = canon.entityNode(late.get(m[1]))?.key ?? null;
    }
    return k;
  };
  const entityKey = (id) => (id ? lateKey(canon.entityNode(id)?.key ?? null) : null);
  const termKey = (tk) => lateKey(canon.termNode(tk)?.key ?? null);
  const refToKey = (r) => (r?.ref === 'term' ? termKey(r.term_key) : r?.ref === 'entity' ? entityKey(r.entity_id) : null);
  // 늦은 합침 전 키(makeCanon까지만 푼 키). 장면 범위 규칙은 이 키에 대어 본다(4.8·4.9: 규칙 → 늦은 합침 순서)
  const preEntity = (id) => (id ? canon.entityNode(id)?.key ?? null : null);
  const preTerm = (tk) => canon.termNode(tk)?.key ?? null;
  const preRef = (r) => (r?.ref === 'term' ? preTerm(r.term_key) : r?.ref === 'entity' ? preEntity(r.entity_id) : null);
  /** 대안 대상 키를 4.2처럼(id_merges·종류 돌림·늦은 합침) 푼다. 못 풀면 그대로 */
  const resolveCandKey = (ck) => {
    const m = /^(entity|term):(.+)$/.exec(ck ?? '');
    if (!m) return ck;
    return (m[1] === 'entity' ? entityKey(m[2]) : termKey(m[2])) ?? ck;
  };

  const nodes = new Map(); // node_key → 행
  const addNode = (row) => {
    if (nodes.has(row.node_key)) { err('NODE_DUP', `대상 키가 겹친다: ${row.node_key}`); return; }
    nodes.set(row.node_key, row);
  };
  for (const e of registry.values()) {
    if (gone.has(e.entity_id)) continue;
    addNode({ node_key: `entity:${e.entity_id}`, kind: 'registry', entity_type: e.entity_type ?? 'character', name: e.canonical_name, qualifier: null, scope: 'global', scope_titles: null,
      attrs: { is_generic_role: Boolean(e.is_generic_role), is_voice_or_handle_variant: Boolean(e.is_voice_or_handle_variant), is_episode_or_blabla_hero: Boolean(e.is_episode_or_blabla_hero), ...(e.user_aliases?.length ? { user_aliases: e.user_aliases } : {}) } });
  }
  for (const e of official.entities ?? []) {
    if (gone.has(e.entity_id)) continue;
    const attrs = { title_ids: e.title_ids ?? [] };
    for (const k of ['manual', 'note', 'removed_surfaces']) if (e[k] !== undefined) attrs[k] = e[k];
    addNode({ node_key: `entity:${e.entity_id}`, kind: 'official', entity_type: e.entity_type ?? null, name: e.canonical_name, qualifier: e.qualifier ?? null, scope: 'global', scope_titles: null, attrs });
  }
  for (const t of terms) {
    const attrs = { title_ids: t.title_ids ?? [] };
    for (const k of ['manual', 'note']) if (t[k] !== undefined) attrs[k] = t[k];
    addNode({ node_key: `term:${t.term_key}`, kind: 'term', entity_type: t.entity_type ?? null, name: t.canonical_name, qualifier: t.qualifier ?? null, scope: 'global', scope_titles: null, attrs });
  }
  const known = new Set(nodes.keys()); // = knownKeys()(pass3-reflect-check)
  const notes = []; // 보고서 덧붙임의 알림(경고는 아님)
  if (inputs.externalKnownKeys) {
    const ext = new Set(inputs.externalKnownKeys);
    const a = [...known].filter((k) => !ext.has(k));
    const b = [...ext].filter((k) => !known.has(k));
    if (a.length || b.length) {
      // 차이 나는 키를 확정본 기록(끝점·주장한 사람·B 대상·대안)이 가리킬 때만 경고, 아니면 알림
      const diff = new Set([...a, ...b]);
      const refs = new Set();
      const addRef = (r) => { if (r?.ref === 'entity' && r.entity_id) refs.add(`entity:${r.entity_id}`); else if (r?.ref === 'term') refs.add(`term:${r.term_key}`); };
      for (const r of inputs.verified.D) for (const x of [...(r.subject ?? []), ...(r.target ?? []), ...(r.claimants ?? [])]) addRef(x);
      for (const r of inputs.verified.B) { for (const x of r.target ?? []) addRef(x); for (const x of r.alternatives ?? []) if (x.entity_id) refs.add(`entity:${x.entity_id}`); }
      for (const l of inputs.verified.alternatives ?? []) for (const c of l.candidates ?? []) refs.add(c.candidate_ref);
      const hit = [...diff].filter((k) => refs.has(k)).sort(cmpStr);
      const msg = `knownKeys()와 다르다: 병합기에만 ${a.length}(${a.slice(0, 5).join(', ')}) · knownKeys에만 ${b.length}(${b.slice(0, 5).join(', ')})`;
      if (hit.length) warn('KNOWN_KEYS_DIFF', `${msg} · 가리키는 기록 있음: ${hit.join(', ')}`);
      else notes.push(`${msg} — 이 키를 가리키는 기록이 없어 결과에 영향 없음`);
    }
  }
  // --- 손 대상(new_nodes, PASS4_REBAKE2 3.1): 등록부·공식 표에 없는 대상. knownKeys()와 비교한 뒤에 더한다 ---
  const ruleIds = new Set();
  const checkRuleId = (id, kind) => {
    if (!id) err('OVERRIDES', `${kind}: id가 없는 규칙이 있다`);
    else if (ruleIds.has(id)) err('OVERRIDES', `규칙 id가 겹친다: ${id}`);
    ruleIds.add(id);
  };
  const newNodes = []; // { id, node_key, titles }
  if (ov.new_nodes != null && !Array.isArray(ov.new_nodes)) err('OVERRIDES', 'new_nodes가 배열이 아니다');
  for (const x of Array.isArray(ov.new_nodes) ? ov.new_nodes : []) {
    checkRuleId(x.id, 'new_nodes');
    const where = `new_nodes ${x.id}`;
    let ok = true;
    if (typeof x.node_key !== 'string' || !x.node_key.startsWith('entity:kg_') || x.node_key === 'entity:kg_') { err('OVERRIDES', `${where}: node_key는 entity:kg_로 시작해야 한다 ${x.node_key}`); ok = false; } else if (nodes.has(x.node_key)) { err('OVERRIDES', `${where}: 이미 있는 대상 키다 ${x.node_key}`); ok = false; }
    if (typeof x.name !== 'string' || !variantKey(x.name)) { err('OVERRIDES', `${where}: 이름이 비었다`); ok = false; }
    if (!(x.titles ?? []).length) { err('OVERRIDES', `${where}: 이야기가 없다`); ok = false; }
    for (const tid of x.titles ?? []) if (!titleOrder.has(tid)) { err('OVERRIDES', `${where}: 이야기가 없다 ${tid}`); ok = false; }
    if (!ok) continue;
    const titles = [...new Set(x.titles)].sort(byTitleOrder);
    addNode({ node_key: x.node_key, kind: 'official', entity_type: x.entity_type ?? null, name: x.name, qualifier: x.qualifier ?? null, scope: 'title', scope_titles: titles, attrs: { user_rule: x.id } });
    known.add(x.node_key);
    newNodes.push({ id: x.id, node_key: x.node_key, name: x.name, titles, stats: { names: 0, used_by_rules: [], rows: 0 } });
  }
  const newNodeKeys = new Set(newNodes.map((x) => x.node_key));
  /** 확정본 기록의 entity·term 참조 → 키. 사라진 ID·없는 키는 오류 */
  const recordRefKey = (r, where) => {
    if (r?.ref === 'entity') {
      if (gone.has(r.entity_id)) { err('MERGED_ID', `${where}: 합쳐져 사라진 ID ${r.entity_id}`); return null; }
      const k = `entity:${r.entity_id}`;
      if (!known.has(k)) { err('UNRESOLVED_REF', `${where}: 대상으로 안 풀린다 ${k}`); return null; }
      return k;
    }
    if (r?.ref === 'term') {
      const k = `term:${r.term_key}`;
      if (!known.has(k)) { err('UNRESOLVED_REF', `${where}: 대상으로 안 풀린다 ${k}`); return null; }
      return k;
    }
    err('UNRESOLVED_REF', `${where}: 알 수 없는 참조 ${JSON.stringify(r)}`);
    return null;
  };

  // --- 장면 범위 규칙(4.9) ---
  const rules = [];
  const ruleStats = { p1_fields_by_col: {}, appearances_changed: 0, appearances_both: 0, p1_fields_changed: 0, p1_fields_split_no_line: 0, alias_a2_changed: 0, a2_both: 0, names_added: 0 };
  for (const r of ov.scene_entity_rules ?? []) {
    const scope = new Map(); // scene_id → { to: true } | { line }
    const titles = new Set();
    if (!known.has(r.from)) err('OVERRIDES', `규칙 ${r.id}: from 대상이 없다 ${r.from}`);
    if (!known.has(r.to)) err('OVERRIDES', `규칙 ${r.id}: to 대상이 없다 ${r.to}`);
    for (const tid of r.titles ?? []) {
      const t = corpus.titles[titleOrder.get(tid)];
      if (!t) { err('OVERRIDES', `규칙 ${r.id}: 이야기가 없다 ${tid}`); continue; }
      titles.add(tid);
      for (const sid of t.scene_ids) scope.set(sid, { to: true });
    }
    for (const sr of r.scene_range ?? []) {
      const t = corpus.titles[titleOrder.get(sr.title_id)];
      if (!t) { err('OVERRIDES', `규칙 ${r.id}: 이야기가 없다 ${sr.title_id}`); continue; }
      const a = t.scene_ids.indexOf(sr.from);
      const b = t.scene_ids.indexOf(sr.to);
      if (a < 0 || b < 0 || a > b) { err('OVERRIDES', `규칙 ${r.id}: 장면 범위가 맞지 않다 ${sr.from}~${sr.to}`); continue; }
      titles.add(sr.title_id);
      for (let i = a; i <= b; i++) scope.set(t.scene_ids[i], { to: true });
    }
    for (const sp of r.split_scenes ?? []) {
      if (!sceneTitle.has(sp.scene_id)) { err('OVERRIDES', `규칙 ${r.id}: 장면이 없다 ${sp.scene_id}`); continue; }
      if (!Number.isInteger(sp.line) || sp.line < 1) { err('OVERRIDES', `규칙 ${r.id}: 줄 번호가 맞지 않다 ${sp.line}`); continue; }
      titles.add(sceneTitle.get(sp.scene_id));
      scope.set(sp.scene_id, { line: sp.line });
    }
    rules.push({ id: r.id, from: r.from, to: r.to, scope, titles: [...titles].sort(byTitleOrder) });
  }
  /** 키 하나 → [{ key, how }]. how: null(그대로) | 'rule'(to로 읽음) | 'both'(줄 없는 나눔 장면: 두 대상) */
  const rawRules = (key, sid, lineStart) => {
    for (const r of rules) {
      if (key !== r.from) continue;
      const s = r.scope.get(sid);
      if (!s) continue;
      if (s.to) return [{ key: r.to, how: 'rule', rule: r.id }];
      if (lineStart == null) return [{ key, how: 'both', rule: r.id }, { key: r.to, how: 'both', rule: r.id }];
      return lineStart < s.line ? [{ key: r.to, how: 'rule', rule: r.id }] : [{ key, how: null }];
    }
    return [{ key, how: null }];
  };
  /** 늦은 합침 전 키 → 규칙 → 늦은 합침(4.8·4.9). noRule이면 늦은 합침만. 같은 키가 둘 나오면 하나로 */
  const applyRules = (preKey, sid, lineStart, noRule = false) => {
    const res = (noRule ? [{ key: preKey, how: null }] : rawRules(preKey, sid, lineStart)).map((x) => ({ ...x, key: lateKey(x.key) }));
    if (res.length === 2 && res[0].key === res[1].key) return [{ key: res[0].key, how: null }];
    return res;
  };

  // --- 손 연결(label_links·surface_links·scoped_names) ---
  for (const r of ov.scene_entity_rules ?? []) checkRuleId(r.id, 'scene_entity_rules');
  const HAND_KINDS = ['label_links', 'surface_links', 'scoped_names'];
  const hand = []; // { id, kind, surface, vk, to, scenes, titles, stats }
  const labelAt = new Map(); // `${scene}\u0000${vk}` → 규칙
  const titleRuleAt = new Map(); // `${title}\u0000${vk}` → 규칙(surface_links·scoped_names)
  const surfLinksByVk = new Map(); // vk → [surface_links 규칙]
  const P1_LABELS = [['present_in_scene', 'speaker_label'], ['remote_or_voice_only', 'speaker_label'], ['present_silent', 'name'], ['mentioned_only', 'surface_text']];
  for (const kind of HAND_KINDS) {
    const list = ov[kind] ?? [];
    if (!Array.isArray(list)) { err('OVERRIDES', `${kind}가 배열이 아니다`); continue; }
    for (const x of list) {
      checkRuleId(x.id, kind);
      const where = `${kind} ${x.id}`;
      const vk = variantKey(x.surface ?? '');
      let ok = true;
      if (!vk) { err('OVERRIDES', `${where}: 이름이 비었다`); ok = false; }
      if (!known.has(x.to)) { err('OVERRIDES', `${where}: to 대상이 없다 ${x.to}`); ok = false; }
      const scenes = [];
      const titles = [];
      if (kind === 'label_links') {
        if (!(x.scenes ?? []).length) { err('OVERRIDES', `${where}: 장면이 없다`); ok = false; }
        for (const sid of x.scenes ?? []) {
          if (!sceneTitle.has(sid)) { err('OVERRIDES', `${where}: 장면이 없다 ${sid}`); ok = false; continue; }
          scenes.push(sid);
          const p = p1Scene.get(sid)?.participants ?? {};
          const fixed = [...P1_LABELS.flatMap(([col, lab]) => (p[col] ?? []).map((it) => [it, it[lab]])), ...(p.document_author ? [[p.document_author, p.document_author.name]] : [])]
            .filter(([it, lab]) => it.entity_id && variantKey(lab ?? '') === vk);
          if (vk && fixed.length) { err('OVERRIDES', `${where}: ${sid}에 entity_id가 적힌 같은 이름표가 있다(${fixed.map(([it]) => it.item_id).join(', ')}) — scene_entity_rules를 쓴다`); ok = false; }
        }
      } else {
        if (!(x.titles ?? []).length) { err('OVERRIDES', `${where}: 이야기가 없다`); ok = false; }
        for (const tid of x.titles ?? []) {
          if (!titleOrder.has(tid)) { err('OVERRIDES', `${where}: 이야기가 없다 ${tid}`); ok = false; continue; }
          titles.push(tid);
        }
      }
      if (!ok) continue;
      const h = { id: x.id, kind, surface: x.surface, vk, to: x.to, scenes, titles, stats: { appearances: 0, p1_fields: 0, a2_dropped: 0, records: new Set(), names: 0, names_existing: 0, vanished: [] } };
      const at = kind === 'label_links' ? labelAt : titleRuleAt;
      for (const s of kind === 'label_links' ? scenes : titles) {
        const k = `${s}\u0000${vk}`;
        const prev = at.get(k);
        if (prev && prev.to !== h.to) err('OVERRIDES', `${where}: ${prev.id}와 같은 이름(${x.surface})·${kind === 'label_links' ? '장면' : '이야기'}(${s})에 다른 대상을 준다`);
        else if (!prev) at.set(k, h);
      }
      if (kind === 'surface_links') { if (!surfLinksByVk.has(vk)) surfLinksByVk.set(vk, []); surfLinksByVk.get(vk).push(h); }
      hand.push(h);
    }
  }
  // --- ??? 화자 정체(unknown_links, PASS4_REBAKE2 3.2): p1_items.extra의 resolved_in_same_scene_to만 바꾼다 ---
  const unkLinks = []; // { id, items, to, stats }
  const unkLinkOf = new Map(); // item_id → 규칙
  const bSubjectItems = new Set();
  for (const r of inputs.verified.B ?? []) for (const s of r.subject ?? []) if (s?.item_id) bSubjectItems.add(s.item_id);
  if (ov.unknown_links != null && !Array.isArray(ov.unknown_links)) err('OVERRIDES', 'unknown_links가 배열이 아니다');
  for (const x of Array.isArray(ov.unknown_links) ? ov.unknown_links : []) {
    checkRuleId(x.id, 'unknown_links');
    const where = `unknown_links ${x.id}`;
    let ok = true;
    if (!known.has(x.to)) { err('OVERRIDES', `${where}: to 대상이 없다 ${x.to}`); ok = false; } else if (!/^entity:./.test(x.to)) { err('OVERRIDES', `${where}: to가 entity: 대상이 아니다 ${x.to}`); ok = false; }
    if (!(x.items ?? []).length) { err('OVERRIDES', `${where}: 항목이 없다`); ok = false; }
    const items = [];
    for (const id of x.items ?? []) {
      const it = itemById.get(id);
      const isUnk = it && (p1Scene.get(it.scene_id)?.unknown_speakers ?? []).includes(it.obj);
      if (!it) { err('OVERRIDES', `${where}: 항목이 없다 ${id}`); ok = false; continue; }
      if (!isUnk) { err('OVERRIDES', `${where}: unknown_speakers 항목이 아니다 ${id}`); ok = false; continue; }
      if (bSubjectItems.has(id)) { err('OVERRIDES', `${where}: 확정본 B 정체의 주체다 ${id}(확정본을 손 규칙으로 덮지 않는다)`); ok = false; continue; }
      const prev = unkLinkOf.get(id);
      if (prev && prev.to !== x.to) { err('OVERRIDES', `${where}: ${prev.id}와 같은 항목(${id})에 다른 대상을 준다`); ok = false; continue; }
      items.push(id);
    }
    if (!ok) continue;
    const h = { id: x.id, kind: 'unknown_links', to: x.to, items, stats: { items: 0 } };
    for (const id of items) if (!unkLinkOf.has(id)) unkLinkOf.set(id, h);
    unkLinks.push(h);
  }

  // --- 기록 제외 판정(5절) ---
  const revalScenes = new Map();
  for (const s of inputs.scopes ?? []) {
    const no = Number(/^inc_(\d+)$/.exec(s.increment_id ?? '')?.[1] ?? 0);
    if (no <= inputs.pass3BaseIncrement) continue;
    for (const x of [...(s.changed_scenes ?? []), ...(s.deleted_scenes ?? [])]) revalScenes.set(x.scene_id, s.increment_id);
  }
  const evidenceOf = (kind, r) => [
    ...(r.supporting_evidence ?? []).map((e) => ({ ...e, role: 'supporting' })),
    ...(r.contradicting_evidence ?? []).map((e) => ({ ...e, role: 'contradicting' })),
    ...(kind === 'D' ? (r.anchor?.evidence ?? []).map((e) => ({ ...e, role: 'anchor' })) : []),
  ];
  const excluded = [];
  const isExcluded = new Set();
  const retracted = new Set(inputs.verified.retracted ?? []);
  const quoteStats = { checked: 0, mismatched: 0, alt_checked: 0, alt_mismatched: 0 };
  const dupRecs = new Set(); // 같은 link_id가 두 번 나오면 뒤엣것은 넣지 않는다(수 검사에서 걸린다)
  for (const kind of ['D', 'C', 'B']) {
    const seen = new Set();
    for (const r of inputs.verified[kind]) {
      if (seen.has(r.link_id)) { err('DUPLICATE', `${kind} ${r.link_id}: 확정본에 같은 link_id가 두 번 있다`); dupRecs.add(r); }
      seen.add(r.link_id);
    }
  }
  const superseded = new Set(inputs.verified.superseded ?? []);
  for (const kind of ['D', 'C', 'B']) for (const r of inputs.verified[kind]) {
    if (dupRecs.has(r)) continue;
    if (retracted.has(r.link_id)) err('RETRACTED', `${kind} ${r.link_id}: 철회된 기록이 확정본에 있다`);
    if (superseded.has(r.link_id)) err('SUPERSEDED', `${kind} ${r.link_id}: 대체된 번호가 확정본에 살아 있다`);
    for (const p of r.prev_link_ids ?? []) if (superseded.has(p)) err('SUPERSEDED', `${kind} ${r.link_id}: 앞 기록 ${p}이 대체된 번호다`);
    if (r.pass3_status === 'split_pending') err('SPLIT_PENDING', `${kind} ${r.link_id}: split_pending이 남아 있다`);
    const ev = evidenceOf(kind, r);
    const reval = ev.filter((e) => revalScenes.has(e.scene_id));
    if (reval.length) {
      excluded.push({ kind, link_id: r.link_id, reason: 'needs_revalidation', detail: [...new Set(reval.map((e) => `${e.scene_id}(${revalScenes.get(e.scene_id)})`))].join(', ') });
      isExcluded.add(r.link_id);
      continue;
    }
    const bad = [];
    for (const e of ev) {
      quoteStats.checked += 1;
      const lines = linesOf(e.scene_id);
      const why = lines ? checkQuote(lines, e.line_start, e.line_end, e.quote) : `장면 ${e.scene_id}이 그래프 원문에 없다`;
      if (why) bad.push(`${e.role} ${e.scene_id} L${e.line_start}-${e.line_end}: ${why}`);
    }
    if (bad.length) {
      quoteStats.mismatched += 1;
      excluded.push({ kind, link_id: r.link_id, reason: 'quote_mismatch', detail: bad.join(' / ') });
      isExcluded.add(r.link_id);
    }
  }
  const keep = (r) => !isExcluded.has(r.link_id) && !dupRecs.has(r);
  const live = { D: inputs.verified.D.filter(keep), C: inputs.verified.C.filter(keep), B: inputs.verified.B.filter(keep) };
  for (const k of ['D', 'C', 'B']) live[k].sort((a, b) => cmpStr(a.link_id, b.link_id));

  // --- 주장자 빼기(claimant_drops, PASS4_VERIFY3 7.1): 확정본은 그대로 두고 살아 있는 D 기록의 주장자만 뺀다 ---
  const claimDrops = []; // { id, link_id, drop, why, kept }
  const keptClaimants = new Map(); // link_id → 뺀 뒤 주장자
  if (ov.claimant_drops != null && !Array.isArray(ov.claimant_drops)) err('OVERRIDES', 'claimant_drops가 배열이 아니다');
  {
    const liveDOf = new Map(live.D.map((r) => [r.link_id, r]));
    // 이름만 있는 주장자는 surface:<이름 열쇠>나 구운 키(surface:<이름 열쇠>@<이야기>)로 가리킨다
    const claimKey = (c) => (c?.ref === 'entity' ? `entity:${c.entity_id}` : c?.ref === 'term' ? `term:${c.term_key}` : c?.ref === 'surface' ? `surface:${variantKey(c.name ?? '')}` : null);
    const sameClaim = (ck, k) => Boolean(ck) && (ck === k || (ck.startsWith('surface:') && String(k).startsWith(`${ck}@`)));
    const seenLinks = new Set();
    for (const x of Array.isArray(ov.claimant_drops) ? ov.claimant_drops : []) {
      checkRuleId(x.id, 'claimant_drops');
      const where = `claimant_drops ${x.id}`;
      const r = liveDOf.get(x.link_id);
      if (!r) { err('OVERRIDES', `${where}: 살아 있는 D 기록이 아니다 ${x.link_id}`); continue; }
      if (seenLinks.has(x.link_id)) { err('OVERRIDES', `${where}: 같은 기록(${x.link_id})에 규칙이 두 번 있다`); continue; }
      seenLinks.add(x.link_id);
      const cl = r.claimants ?? [];
      const drop = Array.isArray(x.drop) ? x.drop : [];
      let ok = true;
      if (!drop.length) { err('OVERRIDES', `${where}: drop이 비었다`); ok = false; }
      const idx = new Set();
      for (const k of drop) {
        const hits = cl.map((c, i) => [claimKey(c), i]).filter(([ck]) => sameClaim(ck, k));
        if (hits.length !== 1 || idx.has(hits[0][1])) { err('OVERRIDES', `${where}: ${k}가 ${x.link_id} 주장자 가운데 정확히 하나가 아니다(${hits.length})`); ok = false; } else idx.add(hits[0][1]);
      }
      const rest = cl.filter((_, i) => !idx.has(i));
      if (ok && !rest.length) { err('OVERRIDES', `${where}: 빼면 ${x.link_id}에 주장자가 하나도 안 남는다`); ok = false; }
      if (!ok) continue;
      keptClaimants.set(x.link_id, rest);
      claimDrops.push({ id: x.id, link_id: x.link_id, drop: [...drop], why: x.why ?? null, kept: rest.length });
    }
  }
  /** D 기록의 주장자(claimant_drops를 입힌 뒤) */
  const claimantsOfD = (r) => keptClaimants.get(r.link_id) ?? r.claimants ?? [];

  // --- 떡밥 답(hook_answers, PASS4_VERIFY4): 규칙 하나 = 확정본 C와 같은 모양의 떡밥 연결 하나. 확정본은 그대로 두고 live.C에 더한다 ---
  const hookAns = []; // { id, link_id, item_id, end_key, confidence, remaining }
  const hookAnsOf = new Map(); // 단서 항목 → 규칙
  if (ov.hook_answers != null && !Array.isArray(ov.hook_answers)) err('OVERRIDES', 'hook_answers가 배열이 아니다');
  if (Array.isArray(ov.hook_answers) && ov.hook_answers.length) {
    const clhUnits = [];
    for (const [sid, s] of p1Scene) for (const c of s.clues_and_hooks ?? []) clhUnits.push({ item_id: c.item_id, scene_id: sid, line_start: c.line_start, line_end: c.line_end ?? c.line_start });
    const clhByScene = clhIndexByScene(clhUnits);
    const clhIds = new Set(clhUnits.map((u) => u.item_id));
    // lines 끝과 겹치는 항목(pass2-c overlapIndexOf와 같은 규칙). B 공개 근거는 확정본 B에서 읽는다
    const overlapIndex = new Map();
    const addOv = (sid, s, e, id) => {
      if (!Number.isInteger(s) || s < 1) return;
      if (!overlapIndex.has(sid)) overlapIndex.set(sid, []);
      overlapIndex.get(sid).push({ line_start: s, line_end: e ?? s, id });
    };
    for (const [sid, s] of p1Scene) {
      for (const e of s.events_and_claims ?? []) addOv(sid, e.line_start, e.line_end, e.item_id);
      for (const x of [...(s.unknown_speakers ?? []), ...(s.descriptor_speakers ?? [])]) if (x.resolved_in_same_scene_to) addOv(sid, x.resolved_in_same_scene_to.line_start, x.resolved_in_same_scene_to.line_end, x.item_id);
    }
    for (const l of inputs.verified.B ?? []) for (const ev of l.supporting_evidence ?? []) if (ev.reveals_identity) addOv(ev.scene_id, ev.line_start, ev.line_end, l.link_id);
    const sceneStore = { meta: (sid) => (sceneTitle.has(sid) ? { title_id: sceneTitle.get(sid) } : null) };
    const openSet = new Set((inputs.unresolvedHooks ?? []).map((h) => h.item_id));
    const takenIds = new Set(inputs.verified.C.map((r) => r.link_id));
    /** 줄 범위가 장면 안이면 null, 아니면 까닭 */
    const badRange = (x) => {
      const lines = linesOf(x?.scene_id);
      if (!lines) return `장면이 없다 ${x?.scene_id}`;
      if (!Number.isInteger(x.line_start) || !Number.isInteger(x.line_end) || x.line_start < 1 || x.line_start > x.line_end || x.line_end > lines.length - 1) return `${x.scene_id} 줄 범위가 맞지 않다 L${x.line_start}-${x.line_end}`;
      return null;
    };
    const evRow = (x) => ({ scene_id: x.scene_id, line_start: x.line_start, line_end: x.line_end, quote: linesOf(x.scene_id).slice(x.line_start, x.line_end + 1).join('\n') });
    const recs = [];
    for (const x of ov.hook_answers) {
      checkRuleId(x.id, 'hook_answers');
      const where = `hook_answers ${x.id}`;
      let ok = true;
      const bad = (m) => { err('OVERRIDES', `${where}: ${m}`); ok = false; };
      if (typeof x.link_id !== 'string' || !/^C90__[A-Za-z0-9]+__\d{3}$/.test(x.link_id)) bad(`link_id가 C90__<영숫자>__<세 자리>가 아니다 ${x.link_id}`);
      else if (takenIds.has(x.link_id)) bad(`link_id가 확정본이나 다른 규칙과 겹친다 ${x.link_id}`);
      else takenIds.add(x.link_id);
      if (!openSet.has(x.item_id)) bad(`open_hooks 입력에 없는 항목이다 ${x.item_id}`);
      else if (hookAnsOf.has(x.item_id)) bad(`같은 항목(${x.item_id})에 규칙이 둘 있다(${hookAnsOf.get(x.item_id).id})`);
      else hookAnsOf.set(x.item_id, { id: x.id });
      let target = null;
      if (x.to?.item_id != null) {
        if (!clhIds.has(x.to.item_id)) bad(`to 항목이 clh 항목이 아니다 ${x.to.item_id}`);
        else target = { ref: 'item', item_id: x.to.item_id };
      } else {
        const why = badRange(x.to);
        if (why) bad(`to ${why}`);
        else target = { ref: 'lines', scene_id: x.to.scene_id, line_start: x.to.line_start, line_end: x.to.line_end };
      }
      if (!Array.isArray(x.evidence) || !x.evidence.length) bad('evidence가 비었다');
      else for (const e of x.evidence) { const why = badRange(e); if (why) bad(`evidence ${why}`); }
      if (!['유력한 해석', '가능성'].includes(x.confidence)) bad(`confidence가 유력한 해석 | 가능성이 아니다 ${x.confidence}`);
      if (!['EXTRACTED', 'INFERRED'].includes(x.evidence_tier)) bad(`evidence_tier가 EXTRACTED | INFERRED가 아니다 ${x.evidence_tier}`);
      if (typeof x.rationale !== 'string' || !x.rationale.trim()) bad('rationale이 비었다');
      if (x.remaining !== null && (typeof x.remaining !== 'string' || !x.remaining.trim())) bad('remaining이 null도 글도 아니다');
      if (!ok) continue;
      const subject = { ref: 'item', item_id: x.item_id };
      // 줄 범위가 단서 하나 안에 완전히 들면(normalizeEnd) 확정본처럼 item 참조로 둔다
      let tn = normalizeEnd(target, clhByScene);
      if (target.ref === 'lines' && tn.item_id) { target = { ref: 'item', item_id: tn.item_id }; tn = normalizeEnd(target, clhByScene); }
      const sn = normalizeEnd(subject, clhByScene);
      if (sn.key === tn.key) { err('OVERRIDES', `${where}: 끝점 둘이 같다 ${sn.key}`); continue; }
      const [rec] = annotateLinks({ store: sceneStore, releaseDates: inputs.releaseDates, overlapIndex, links: [{
        link_id: x.link_id, link_type: 'hook', subject: [subject], target: [target], roles: { clue: 'subject', reveal: 'target' }, verdict: '같은 대상', confidence: x.confidence,
        rationale: x.rationale, supporting_evidence: x.evidence.map(evRow), contradicting_evidence: [], search_hints: [], normalized: { subject: sn, target: tn },
      }] });
      recs.push({ ...rec, pass3_status: 'hand_checked', pass3_source: `overrides:${x.id}`, evidence_tier: x.evidence_tier, semantic_validated: true });
      const h = { id: x.id, link_id: x.link_id, item_id: x.item_id, end_key: tn.key, confidence: x.confidence, remaining: x.remaining };
      hookAnsOf.set(x.item_id, h);
      hookAns.push(h);
    }
    // 오류로 빠진 규칙의 항목은 open_hooks를 그대로 둔다
    for (const [k, v] of [...hookAnsOf]) if (!v.link_id) hookAnsOf.delete(k);
    live.C.push(...recs);
    live.C.sort((a, b) => cmpStr(a.link_id, b.link_id));
  }

  // 근거 줄에서 공개일 범위(4.5)
  const releaseRange = (evRows) => {
    const titles = [...new Set(evRows.map((e) => sceneTitle.get(e.scene_id)).filter(Boolean))];
    const dates = titles.map(relDateOf);
    return { release_min: minStr(dates), release_max: maxStr(dates), release_missing: dates.filter((d) => d == null).length };
  };

  // --- D 이름만 있는 끝점(4.2) ---
  const memoTitles = (r) => [...new Set((r.memo_ids ?? []).map((id) => sceneTitle.get(id.replace(/__rln_\d+$/, ''))).filter(Boolean))].sort(byTitleOrder);
  const surfOcc = []; // { link_id, side, seq, name, vk, form, titles }
  for (const r of live.D) {
    const segs = String(r.pair_key ?? '').split(' || ');
    const sides = [['subject', r.subject?.[0], 0], ['target', r.target?.[0], 0], ...claimantsOfD(r).map((c, i) => ['claimant', c, i])];
    for (const [side, x, seq] of sides) {
      if (x?.ref !== 'surface') continue;
      const vk = variantKey(x.name);
      if (!vk) { err('UNRESOLVED_REF', `D ${r.link_id} ${side}: 빈 이름`); continue; }
      let form = side === 'claimant' ? 'claimant' : 'none';
      let titles = null;
      if (side !== 'claimant') {
        const hit = segs.find((s) => /^(gen|unres|surface):/.test(s) && s.endsWith(`:${vk}`));
        if (hit) {
          form = hit.slice(0, hit.indexOf(':'));
          if (form === 'unres') {
            const tid = hit.slice('unres:'.length, hit.length - vk.length - 1);
            if (!titleOrder.has(tid)) err('UNRESOLVED_REF', `D ${r.link_id} ${side}: unres 키의 이야기가 없다 ${tid}`);
            else titles = [tid];
          }
        }
      }
      if (!titles) titles = memoTitles(r);
      if (!titles.length) { err('UNRESOLVED_REF', `D ${r.link_id} ${side}: 이름만 있는 끝점 '${x.name}'의 이야기를 정하지 못함(메모 장면 없음)`); continue; }
      // 손 연결(surface_links): 이야기가 모두 규칙 안이면 표면 대상 대신 규칙의 대상
      let link = null;
      for (const h of surfLinksByVk.get(vk) ?? []) {
        const inside = titles.filter((t) => h.titles.includes(t));
        if (inside.length === titles.length) { if (!link) link = h; } else if (inside.length) err('OVERRIDES', `surface_links ${h.id}: D ${r.link_id} ${side} '${x.name}'의 이야기가 일부만 겹친다(${titles.join(', ')})`);
      }
      surfOcc.push({ link_id: r.link_id, side, seq, name: x.name, vk, form, titles, link });
    }
  }
  /** 이름만 있는 끝점을 이름·이야기로 묶어 키를 매긴다 */
  const groupSurfaces = (occs) => {
    const uf = makeUF((a, b) => {
      const [, ta] = a.split('\u0000');
      const [, tb] = b.split('\u0000');
      return byTitleOrder(ta, tb);
    });
    for (const o of occs) {
      if (globalSurfaces.has(o.vk)) continue;
      for (const t of o.titles) uf.find(`${o.vk}\u0000${t}`);
      for (let i = 1; i < o.titles.length; i++) uf.union(`${o.vk}\u0000${o.titles[0]}`, `${o.vk}\u0000${o.titles[i]}`);
    }
    const keyOf = new Map();
    const unioned = new Map(); // 묶음 대표 → 기록 ID
    for (const o of occs) {
      if (globalSurfaces.has(o.vk)) { keyOf.set(o, `surface:${o.vk}`); continue; }
      const key = `surface:${o.vk}@${uf.find(`${o.vk}\u0000${o.titles[0]}`).split('\u0000')[1]}`;
      keyOf.set(o, key);
      if (o.titles.length > 1) { if (!unioned.has(key)) unioned.set(key, new Set()); unioned.get(key).add(o.link_id); }
    }
    const scope = new Map(); // key → Set(title)
    for (const k of uf.keys()) {
      const [vk, t] = k.split('\u0000');
      const key = `surface:${vk}@${uf.find(k).split('\u0000')[1]}`;
      if (!scope.has(key)) scope.set(key, new Set());
      scope.get(key).add(t);
    }
    return { keyOf, unioned, scope };
  };
  const freeOcc = surfOcc.filter((o) => !o.link);
  const linkedOcc = surfOcc.filter((o) => o.link);
  const grouped = groupSurfaces(freeOcc);
  for (const o of freeOcc) o.key = grouped.keyOf.get(o);
  for (const o of linkedOcc) { o.key = o.link.to; o.link.stats.records.add(o.link_id); }
  const unionedBy = grouped.unioned;
  const surfScope = grouped.scope;
  if (linkedOcc.length) {
    // 규칙이 없었으면 생겼을 표면 대상 가운데 사라진 키
    const all = groupSurfaces(surfOcc);
    const freeKeys = new Set(freeOcc.map((o) => o.key));
    for (const o of linkedOcc) {
      const k = all.keyOf.get(o);
      if (!freeKeys.has(k) && !o.link.stats.vanished.includes(k)) o.link.stats.vanished.push(k);
    }
  }
  const surfByKey = new Map();
  for (const o of freeOcc) { if (!surfByKey.has(o.key)) surfByKey.set(o.key, []); surfByKey.get(o.key).push(o); }
  const surfKeyOf = new Map(surfOcc.map((o) => [`${o.link_id}|${o.side}|${o.seq}`, o.key]));
  const surfOccByLink = new Map();
  for (const o of surfOcc) { if (!surfOccByLink.has(o.link_id)) surfOccByLink.set(o.link_id, []); surfOccByLink.get(o.link_id).push(o); }
  for (const [key, occ] of [...surfByKey].sort(([a], [b]) => cmpStr(a, b))) {
    const freq = new Map();
    for (const o of occ) freq.set(o.name, (freq.get(o.name) ?? 0) + 1);
    const name = [...freq].sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0]))[0][0];
    const isGlobal = !key.includes('@');
    addNode({ node_key: key, kind: 'surface', entity_type: null, name, qualifier: null, scope: isGlobal ? 'global' : 'title', scope_titles: isGlobal ? null : [...surfScope.get(key)].sort(byTitleOrder),
      attrs: { vk: occ[0].vk, forms: [...new Set(occ.map((o) => o.form))].sort(cmpStr), record_count: new Set(occ.map((o) => o.link_id)).size } });
  }

  // --- B 임시 대상(4.2) ---
  const provOcc = [];
  for (const r of live.B) {
    const t = r.target?.[0];
    if (t && t.entity_id === null) {
      const vk = variantKey(t.name);
      if (!vk || !titleOrder.has(r.title_id)) { err('UNRESOLVED_REF', `B ${r.link_id}: 임시 대상의 이름·이야기가 맞지 않다`); continue; }
      provOcc.push({ link_id: r.link_id, name: t.name, vk, title_id: r.title_id, key: `prov:${vk}@${r.title_id}`, entity_type: t.entity_type ?? null });
    }
  }
  const provByKey = new Map();
  for (const o of provOcc) { if (!provByKey.has(o.key)) provByKey.set(o.key, []); provByKey.get(o.key).push(o); }
  for (const [key, occ] of [...provByKey].sort(([a], [b]) => cmpStr(a, b))) {
    addNode({ node_key: key, kind: 'provisional', entity_type: occ[0].entity_type, name: occ.map((o) => o.name).sort(cmpStr)[0], qualifier: null, scope: 'title', scope_titles: [occ[0].title_id], attrs: { vk: occ[0].vk, record_count: occ.length } });
  }

  // --- 이름 풀기 재료(4.8, D-0 resolveMemos와 같은 순서) ---
  const resolvedA2 = officialResolutions(inputs.a2 ?? [], official);
  /** A-2 판정의 대상(늦은 합침 전 키) */
  const a2Node = (r) => {
    const gm = r.group_key ? official.group_map?.[r.group_key] : null;
    if (gm?.entity_id) return preEntity(gm.entity_id);
    if (gm?.term_key) return preTerm(gm.term_key);
    if (r.assigned_entity_id) return preEntity(r.assigned_entity_id);
    if (r.target?.ref === 'entity' && r.target.entity_id) return preEntity(r.target.entity_id);
    return null;
  };
  const a2BySceneSurface = new Map();
  const genericBySceneSurface = new Map();
  const holdBySceneSurface = new Map();
  for (const r of resolvedA2) {
    const vk = variantKey(r.surface);
    if (!vk) continue;
    if (r.link_type === 'generic_term') {
      if (!genericBySceneSurface.has(r.scene_id)) genericBySceneSurface.set(r.scene_id, new Set());
      genericBySceneSurface.get(r.scene_id).add(vk);
      continue;
    }
    // 판단 보류는 후보만 적어 둔 것이라 잇지 않는다(target은 후보). 손 규칙·승인 별칭만 이을 수 있다
    if (r.link_type === 'unresolved') {
      if (!holdBySceneSurface.has(r.scene_id)) holdBySceneSurface.set(r.scene_id, new Set());
      holdBySceneSurface.get(r.scene_id).add(vk);
      continue;
    }
    const key = a2Node(r);
    if (!key) continue;
    if (!a2BySceneSurface.has(r.scene_id)) a2BySceneSurface.set(r.scene_id, new Map());
    const m = a2BySceneSurface.get(r.scene_id);
    if (!m.has(vk)) m.set(vk, key);
  }
  const scopedByTitle = new Map();
  const aliasVks = new Set();
  for (const a of um.scoped_aliases ?? []) {
    const key = preRef(a.to);
    if (!key) { err('UNRESOLVED_REF', `user_entity_merges: 별칭 대상이 없다 ${a.surface}`); continue; }
    aliasVks.add(variantKey(a.surface));
    for (const t of a.title_ids ?? []) {
      if (!scopedByTitle.has(t)) scopedByTitle.set(t, new Map());
      scopedByTitle.get(t).set(variantKey(a.surface), key);
    }
  }
  // 전체 사전: "대상이 하나" 판정은 늦은 합침 뒤 키로, 규칙에 쓸 합침 전 키는 따로 든다
  const globalDict = new Map();
  const globalPre = new Map(); // `${vk}\u0000${늦은 합침 뒤 키}` → Set(합침 전 키)
  const addG = (name, pre) => {
    const vk = variantKey(name);
    const key = lateKey(pre);
    if (!vk || !key) return;
    if (!globalDict.has(vk)) globalDict.set(vk, new Set());
    globalDict.get(vk).add(key);
    const gk = `${vk}\u0000${key}`;
    if (!globalPre.has(gk)) globalPre.set(gk, new Set());
    globalPre.get(gk).add(pre);
  };
  for (const e of registry.values()) for (const nm of [e.canonical_name, ...(e.surface_labels ?? [])]) addG(nm, preEntity(e.entity_id));
  for (const e of official.entities ?? []) for (const nm of [e.canonical_name, ...(e.surface_labels ?? [])]) addG(nm, preEntity(e.entity_id));
  for (const t of terms) for (const nm of [t.canonical_name, ...(t.surfaces ?? [])]) addG(nm, preTerm(t.term_key));
  // 확정본 B 정체 후보 있음: 항목(+목소리 번호) → 대상(등록 대상만)
  const bTarget = new Map();
  for (const r of live.B) {
    if (r.verdict !== '정체 후보 있음') continue;
    const t = r.target?.[0];
    if (!t?.entity_id) continue;
    const key = `entity:${t.entity_id}`;
    if (!known.has(key)) continue;
    for (const s of r.subject ?? []) bTarget.set(`${s.item_id}#${s.voice_index ?? ''}`, { key, link_id: r.link_id });
  }

  const resolveStats = { by: {}, unresolved: {} };
  const bumpBy = (col, by) => { const k = `${col}:${by}`; resolveStats.by[k] = (resolveStats.by[k] ?? 0) + 1; };
  const bumpUnres = (col) => { resolveStats.unresolved[col] = (resolveStats.unresolved[col] ?? 0) + 1; };

  // 장면별 사전
  const revealConflicts = []; // 장면 안 같은 이름표가 서로 다른 대상으로 밝혀진 것(이름표를 넣지 않음)
  const titleNodesOf = new Map();
  const localOf = new Map();
  const titlesP1 = [...new Set([...p1Scene.values()].map((s) => sceneTitle.get(s.scene_id)))].sort(byTitleOrder);
  const scenesOfTitle = new Map();
  for (const [sid] of [...p1Scene].sort(([a], [b]) => sceneOrder.get(a) - sceneOrder.get(b))) {
    const t = sceneTitle.get(sid);
    if (!scenesOfTitle.has(t)) scenesOfTitle.set(t, []);
    scenesOfTitle.get(t).push(p1Scene.get(sid));
  }
  for (const tid of titlesP1) {
    const tn = new Set();
    const scoped = scopedByTitle.get(tid) ?? new Map();
    for (const s of scenesOfTitle.get(tid)) {
      const m = new Map();
      const put = (name, key, by) => {
        if (!name || !key) return;
        const vk = variantKey(name);
        if (!vk || m.has(vk)) return;
        m.set(vk, { key, by });
        tn.add(lateKey(key));
      };
      // 손 연결(label_links)이 가장 먼저. 장면 범위 규칙은 입히지 않는다
      for (const h of hand) if (h.kind === 'label_links' && h.scenes.includes(s.scene_id) && labelAt.get(`${s.scene_id}\u0000${h.vk}`) === h) { m.set(h.vk, { key: h.to, by: 'label_link', noRule: true, link: h }); tn.add(h.to); }
      const p = s.participants ?? {};
      for (const x of p.present_in_scene ?? []) if (x.entity_id) put(x.speaker_label, preEntity(x.entity_id), 'participants');
      for (const x of p.remote_or_voice_only ?? []) if (x.entity_id) put(x.speaker_label, preEntity(x.entity_id), 'participants');
      for (const x of p.present_silent ?? []) if (x.entity_id) put(x.name, preEntity(x.entity_id), 'participants');
      for (const x of p.mentioned_only ?? []) if (x.entity_id) put(x.surface_text, preEntity(x.entity_id), 'participants');
      if (p.document_author?.entity_id) put(p.document_author.name, preEntity(p.document_author.entity_id), 'participants');
      // 장면 안에서 밝혀진 화자: 밝혀진 이름과 함께 묘사형 화자의 이름표도 넣는다(PASS4_VERIFY1 3절).
      // ???(unknown_speakers)는 이름표를 넣지 않는다. 같은 이름표가 서로 다른 대상으로 밝혀지면 이름표는 넣지 않고 보고서에 적는다
      const revealTo = new Map(); // 이름표 vk → { label, keys: Map(늦은 합침 전 키 → [item_id]) }
      for (const u of s.descriptor_speakers ?? []) {
        const rr = u.resolved_in_same_scene_to;
        const key = rr?.entity_id ? preEntity(rr.entity_id) : null;
        const vk = typeof u.speaker_label === 'string' && u.speaker_label.trim() !== '???' ? variantKey(u.speaker_label) : '';
        if (!key || !vk) continue;
        if (!revealTo.has(vk)) revealTo.set(vk, { label: u.speaker_label, keys: new Map() });
        const x = revealTo.get(vk);
        if (!x.keys.has(key)) x.keys.set(key, []);
        x.keys.get(key).push(u.item_id);
      }
      for (const [vk, x] of revealTo) if (x.keys.size > 1) revealConflicts.push({ scene_id: s.scene_id, label: x.label, vk, targets: [...x.keys].sort(([a], [b]) => cmpStr(a, b)).map(([key, items]) => ({ key, item_ids: [...items].sort(cmpStr) })) });
      const descriptorSet = new Set(s.descriptor_speakers ?? []);
      for (const u of [...(s.unknown_speakers ?? []), ...(s.descriptor_speakers ?? [])]) {
        const rr = u.resolved_in_same_scene_to;
        if (!rr?.entity_id) continue;
        put(rr.surface_text, preEntity(rr.entity_id), 'same_scene_reveal');
        if (!descriptorSet.has(u)) continue;
        const vk = typeof u.speaker_label === 'string' && u.speaker_label.trim() !== '???' ? variantKey(u.speaker_label) : '';
        if (vk && revealTo.get(vk)?.keys.size === 1) put(u.speaker_label, preEntity(rr.entity_id), 'same_scene_reveal');
      }
      for (const [vk, key] of a2BySceneSurface.get(s.scene_id) ?? []) if (!m.has(vk)) { m.set(vk, { key, by: 'a2' }); tn.add(lateKey(key)); }
      for (const [vk, key] of scoped) if (!m.has(vk)) { m.set(vk, { key, by: 'scoped_alias' }); tn.add(lateKey(key)); }
      localOf.set(s.scene_id, m);
    }
    titleNodesOf.set(tid, tn);
  }
  /** 장면 안 이름 → { key(늦은 합침 전 키), by, noRule }. 못 풀면 key null. b_identity는 확정본 값이라 규칙을 입히지 않는다 */
  const resolveName = (s, name) => {
    if (typeof name !== 'string' || !name.trim() || name.trim() === '???') return { key: null, by: null, skip: true };
    const vk = variantKey(name);
    if (!vk) return { key: null, by: null, skip: true };
    const hit = localOf.get(s.scene_id)?.get(vk);
    if (hit) return hit;
    // 확정본 B(작성자·목소리·묘사형 화자)
    const p = s.participants ?? {};
    const da = p.document_author;
    let b = null;
    if (da && variantKey(da.name) === vk) b = bTarget.get(`${da.item_id}#`);
    if (!b && da) { const vi = (da.voices ?? []).findIndex((v) => variantKey(v) === vk); if (vi >= 0) b = bTarget.get(`${da.item_id}#${vi}`); }
    if (!b) { const d = (s.descriptor_speakers ?? []).find((x) => variantKey(x.speaker_label) === vk); if (d) b = bTarget.get(`${d.item_id}#`); }
    if (b) return { key: b.key, by: 'b_identity', noRule: true };
    if (genericBySceneSurface.get(s.scene_id)?.has(vk)) return { key: null, by: 'generic' };
    const g = vk === COMMANDER_VK || aliasVks.has(vk) ? [] : [...(globalDict.get(vk) ?? [])];
    // 판단 보류 표기는 이야기 안 유일 이름으로도 잇지 않는다. 대상의 본이름과 같은 표기만 예외
    if (holdBySceneSurface.get(s.scene_id)?.has(vk) && !(g.length === 1 && variantKey(nodes.get(g[0])?.name ?? '') === vk)) return { key: null, by: 'a2_hold' };
    if (g.length === 1 && titleNodesOf.get(sceneTitle.get(s.scene_id))?.has(g[0])) {
      const pres = globalPre.get(`${vk}\u0000${g[0]}`) ?? new Set();
      return { key: pres.size === 1 ? [...pres][0] : g[0], by: 'title_unique' };
    }
    return { key: null, by: null };
  };

  // --- 굽기 시작 ---
  for (const f of [dbPath, `${dbPath}-journal`, `${dbPath}-wal`, `${dbPath}-shm`]) if (fs.existsSync(f)) fs.rmSync(f);
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = openDb(dbPath);
  db.exec('PRAGMA journal_mode = OFF; PRAGMA synchronous = OFF; PRAGMA temp_store = MEMORY;');
  db.exec(SCHEMA);
  db.exec('BEGIN');
  const ftsItems = [];

  // titles·scenes·scene_lines
  const insScene = db.inserter('scenes', ['scene_id', 'title_id', 'scene_order', 'index_in_title', 'sub_title', 'line_count', 'release_date', 'history_order', 'history_unit', 'chronology_type', 'chronology_segments', 'route', 'is_plot_critical', 'summary', 'source_sha256']);
  const insLine = db.inserter('scene_lines', ['line_id', 'scene_id', 'line_no', 'text', 'speaker', 'branch_option']);
  let lineId = 0;
  let lineTotal = 0;
  for (const t of corpus.titles) for (const sid of t.scene_ids) {
    const s = corpus.scenes.get(sid);
    if (!s) { err('CORPUS', `장면 ${sid}의 원문이 없다`); continue; }
    const p1 = p1Scene.get(sid);
    const tl = timeline.get(sid);
    insScene([sid, t.title_id, sceneOrder.get(sid), sceneIndex.get(sid), nn(s.sub_title), s.lines.length - 1, relDateOf(t.title_id), tl?.history_order ?? null, tl?.unit ?? null,
      nn(p1?.chronology_type), sortedJson(p1?.chronology_segments ?? null), sortedJson(p1?.route ?? s.route ?? null), b01(p1?.is_plot_critical), nn(p1?.summary), nn(s.source_sha256)]);
    if (p1?.summary) ftsItems.push([p1.summary, 'scene_summary', sid]);
    const ranges = getBranchingOptionRanges(s.mgt);
    for (let i = 1; i < s.lines.length; i++) {
      const bo = ranges.length ? resolveBranchOption(ranges, i, i).option : null;
      insLine([++lineId, sid, i, s.lines[i], lineSpeakerAt(s.mgt, i), sortedJson(bo)]);
      lineTotal += 1;
    }
  }

  // --- D 관계 ---
  /** 기록 참조의 이름. 이름 칸에 내부 ID가 그대로 든 entity 참조는 늦은 합침을 거친 대상의 이름으로(PASS4_VERIFY3 7.2) */
  const refName = (x) => (x?.ref === 'entity' && x.entity_id && x.name === x.entity_id ? nodes.get(entityKey(x.entity_id))?.name ?? x.name : x?.name);
  const insRel = db.inserter('relations', ['link_id', 'subject_key', 'target_key', 'subject_name', 'target_name', 'pair_key', 'bidirectional', 'relation_type', 'epistemic_status', 'context_scope', 'temporal_anchor', 'anchor', 'progression', 'order_basis', 'chain_id', 'chain_seq', 'confidence', 'evidence_tier', 'semantic_validated', 'pass3_status', 'pass3_source', 'rationale', 'search_hints', 'titles', 'history_min', 'history_max', 'release_min', 'release_max', 'release_missing', 'split_from', 'memo_ids']);
  const insClaim = db.inserter('relation_claimants', ['link_id', 'seq', 'node_key', 'name']);
  const insPrev = db.inserter('relation_prev', ['link_id', 'prev_link_id']);
  const insEv = db.inserter('evidence', ['link_id', 'role', 'alt_index', 'seq', 'scene_id', 'line_start', 'line_end', 'quote', 'reveals_identity']);
  const putEvidence = (linkId, rows) => {
    const seqOf = new Map();
    for (const e of rows) {
      const k = `${e.role}#${e.alt_index ?? 0}`;
      const seq = seqOf.get(k) ?? 0;
      seqOf.set(k, seq + 1);
      insEv([linkId, e.role, e.alt_index ?? 0, seq, e.scene_id, e.line_start, e.line_end, nn(e.quote), e.role === 'alternative' ? null : b01(e.reveals_identity)]);
    }
  };
  // 사슬(4.4)
  const allD = new Map(inputs.verified.D.map((r) => [r.link_id, r]));
  const liveD = new Map(live.D.map((r) => [r.link_id, r]));
  const chainUF = makeUF();
  const inChain = new Set();
  for (const r of live.D) for (const p of r.prev_link_ids ?? []) {
    const pr = liveD.get(p);
    if (!pr) { err('CHAIN', `D ${r.link_id}: 앞 기록 ${p}이 ${allD.has(p) ? '제외된 기록이다' : '살아 있는 기록이 아니다'}`); continue; }
    if (pr.pair_key !== r.pair_key) err('CHAIN', `D ${r.link_id}: 앞 기록 ${p}의 pair_key가 다르다(${pr.pair_key} / ${r.pair_key})`);
    chainUF.union(r.link_id, p);
    inChain.add(r.link_id);
    inChain.add(p);
  }
  const chainSeq = new Map();
  const visiting = new Set();
  const seqOfD = (id) => {
    if (chainSeq.has(id)) return chainSeq.get(id);
    if (visiting.has(id)) { err('CHAIN', `D ${id}: 사슬에 고리가 있다`); return 0; }
    visiting.add(id);
    const prevs = (liveD.get(id)?.prev_link_ids ?? []).filter((p) => liveD.has(p));
    const v = prevs.length ? Math.max(...prevs.map(seqOfD)) + 1 : 0;
    visiting.delete(id);
    chainSeq.set(id, v);
    return v;
  };
  const surfFirst = new Map(); // `${name}|${key}` → Set(scene) (근거 장면)
  const surfSource = new Map();
  const linkNames = new Map(); // `${규칙}\u0000${name}` → { h, name, titles, scenes } (surface_links 이름)
  const linkSelfLoops = []; // 손 연결로 끝점 둘이 같은 대상이 된 기록
  for (const r of live.D) {
    const where = `D ${r.link_id}`;
    const endKey = (side) => {
      const x = r[side]?.[0];
      if (x?.ref === 'surface') return surfKeyOf.get(`${r.link_id}|${side}|0`) ?? null;
      return recordRefKey(x, `${where} ${side}`);
    };
    const sk = endKey('subject');
    const tk = endKey('target');
    if (sk && sk === tk && (surfOccByLink.get(r.link_id) ?? []).some((o) => o.link && o.side !== 'claimant')) linkSelfLoops.push({ link_id: r.link_id, node_key: sk, relation_type: r.relation_type });
    const ev = evidenceOf('D', r);
    const tlv = (r.timeline_info ?? []).map((x) => x.history_order).filter((x) => typeof x === 'number');
    const rr = releaseRange(ev);
    const titles = [...new Set((r.evidence_scenes ?? []).map((s) => sceneTitle.get(typeof s === 'string' ? s : s.scene_id)).filter(Boolean))].sort(byTitleOrder);
    insRel([r.link_id, sk, tk, nn(refName(r.subject?.[0])), nn(refName(r.target?.[0])), nn(r.pair_key), b01(r.bidirectional), nn(r.relation_type), nn(r.epistemic_status), nn(r.context_scope), nn(r.temporal_anchor), sortedJson(r.anchor), nn(r.progression), nn(r.order_basis),
      inChain.has(r.link_id) ? chainUF.find(r.link_id) : null, inChain.has(r.link_id) ? seqOfD(r.link_id) : null,
      nn(r.confidence), nn(r.evidence_tier), b01(r.semantic_validated), nn(r.pass3_status), nn(r.pass3_source), nn(r.rationale), sortedJson(r.search_hints ?? []), sortedJson(titles),
      tlv.length ? Math.min(...tlv) : null, tlv.length ? Math.max(...tlv) : null, rr.release_min, rr.release_max, rr.release_missing, nn(r.pass3_split_from), sortedJson(r.memo_ids ?? [])]);
    claimantsOfD(r).forEach((c, i) => {
      const k = c?.ref === 'surface' ? surfKeyOf.get(`${r.link_id}|claimant|${i}`) ?? null : recordRefKey(c, `${where} claimants[${i}]`);
      insClaim([r.link_id, i, k, nn(refName(c))]);
    });
    for (const p of [...new Set(r.prev_link_ids ?? [])].sort(cmpStr)) insPrev([r.link_id, p]);
    putEvidence(r.link_id, ev);
    if (r.rationale) ftsItems.push([r.rationale, 'relation', r.link_id]);
    // 이름만 있는 끝점의 근거 장면(names.first_release)
    for (const o of surfOccByLink.get(r.link_id) ?? []) {
      if (o.link) {
        const k = `${o.link.id}\u0000${o.name}`;
        if (!linkNames.has(k)) linkNames.set(k, { h: o.link, name: o.name, titles: new Set(), scenes: new Set() });
        for (const t of o.titles) linkNames.get(k).titles.add(t);
        for (const e of ev) linkNames.get(k).scenes.add(e.scene_id);
        continue;
      }
      const k = `${o.name}|${o.key}`;
      if (!surfFirst.has(k)) surfFirst.set(k, new Set());
      for (const e of ev) surfFirst.get(k).add(e.scene_id);
      if (!surfSource.has(k) || cmpStr(r.link_id, surfSource.get(k)) < 0) surfSource.set(k, r.link_id);
    }
  }

  // --- B 정체 ---
  const insId = db.inserter('identities', ['link_id', 'title_id', 'link_type', 'verdict', 'confidence', 'target_key', 'target_name', 'evidence_tier', 'semantic_validated', 'pass3_status', 'pass3_source', 'rationale', 'search_hints', 'release_order', 'first_reveal_release', 'release_min', 'release_max', 'release_missing']);
  const insSubj = db.inserter('identity_subjects', ['link_id', 'seq', 'item_id', 'unknown_id', 'voice_index']);
  const insAlt = db.inserter('alternatives', ['link_id', 'alt_index', 'source', 'candidate_key', 'candidate_known', 'name', 'why', 'pass3_source']);
  const altNext = new Map();
  const altUnknown = [];
  const identityNames = []; // { name, key, title, link_id, scenes }
  const provNames = new Map(); // `${name}|${key}` → { title, link_ids, scenes }
  for (const r of live.B) {
    const where = `B ${r.link_id}`;
    const t = r.target?.[0];
    let tk = null;
    if (t) tk = t.entity_id === null ? `prov:${variantKey(t.name)}@${r.title_id}` : recordRefKey(t, `${where} target`);
    const ev = evidenceOf('B', r);
    const rr = releaseRange(ev);
    const reveal = ev.filter((e) => e.reveals_identity === true);
    insId([r.link_id, nn(r.title_id), nn(r.link_type), nn(r.verdict), nn(r.confidence), tk, nn(refName(t)), nn(r.evidence_tier), b01(r.semantic_validated), nn(r.pass3_status), nn(r.pass3_source), nn(r.rationale), sortedJson(r.search_hints ?? []), sortedJson(r.release_order),
      minStr(reveal.map((e) => sceneRelease(e.scene_id))), rr.release_min, rr.release_max, rr.release_missing]);
    (r.subject ?? []).forEach((s, i) => {
      if (!itemById.has(s.item_id)) err('MISSING_ITEM', `${where}: 주체 항목 ${s.item_id}이 Pass 1에 없다`);
      insSubj([r.link_id, i, s.item_id, nn(s.unknown_id), nn(s.voice_index)]);
    });
    const altEv = [];
    (r.alternatives ?? []).forEach((a, i) => {
      const ai = i + 1;
      const ck = a.entity_id ? resolveCandKey(`entity:${a.entity_id}`) : null;
      const kn = ck ? nodes.has(ck) : false;
      if (!kn) altUnknown.push({ link_id: r.link_id, candidate_key: ck, source: 'record' });
      insAlt([r.link_id, ai, 'record', ck, kn ? 1 : 0, nn(a.name), nn(a.why), null]);
      for (const e of a.supporting_evidence ?? []) altEv.push({ ...e, role: 'alternative', alt_index: ai });
    });
    altNext.set(r.link_id, (r.alternatives ?? []).length + 1);
    putEvidence(r.link_id, [...ev, ...altEv]);
    if (r.rationale) ftsItems.push([r.rationale, 'identity', r.link_id]);
    // identity_b 이름(정체 후보 있음, 주체가 묘사형 화자·작성자·목소리)
    if (r.verdict === '정체 후보 있음' && tk) {
      const scenes = (reveal.length ? reveal : ev).map((e) => e.scene_id);
      for (const s of r.subject ?? []) {
        const it = itemById.get(s.item_id)?.obj;
        if (!it) continue;
        let name = null;
        if (/__dsp_\d+$/.test(s.item_id)) name = it.speaker_label;
        else if (/__dca_\d+$/.test(s.item_id)) name = s.voice_index != null ? it.voices?.[s.voice_index] : it.name;
        if (!name || name.trim() === '???') continue;
        identityNames.push({ name, key: tk, title: r.title_id, link_id: r.link_id, scenes });
      }
    }
    if (t && t.entity_id === null) {
      const k = `${t.name}|${tk}`;
      if (!provNames.has(k)) provNames.set(k, { name: t.name, key: tk, title: r.title_id, link_ids: [], scenes: new Set() });
      provNames.get(k).link_ids.push(r.link_id);
      for (const e of ev) provNames.get(k).scenes.add(e.scene_id);
    }
  }

  // --- C 단서 ---
  const insHook = db.inserter('hooks', ['link_id', 'verdict', 'confidence', 'subject_end', 'target_end', 'clue_side', 'evidence_tier', 'semantic_validated', 'pass3_status', 'pass3_source', 'rationale', 'search_hints', 'release_result', 'release_basis', 'release_min', 'release_max', 'release_missing', 'merged_from']);
  const ends = new Map(); // end_key → { ref, item_id, scene_id, line_start, line_end, items: Set(`${item}|${how}`) }
  for (const r of live.C) {
    const where = `C ${r.link_id}`;
    for (const side of ['subject', 'target']) {
      const nz = r.normalized?.[side];
      const x = r[side]?.[0];
      if (!nz?.key) { err('HOOK_END', `${where} ${side}: normalized 키가 없다`); continue; }
      let e;
      if (x?.ref === 'item') {
        const it = itemById.get(nz.item_id ?? x.item_id);
        if (!it) { err('MISSING_ITEM', `${where} ${side}: 끝점 항목 ${nz.item_id ?? x.item_id}이 Pass 1에 없다`); }
        e = { ref: 'item', item_id: nz.item_id ?? x.item_id, scene_id: it?.scene_id ?? null, line_start: it?.obj.line_start ?? null, line_end: it?.obj.line_end ?? null };
      } else if (x?.ref === 'lines') {
        e = { ref: 'lines', item_id: nz.item_id ?? null, scene_id: x.scene_id, line_start: x.line_start, line_end: x.line_end };
      } else { err('HOOK_END', `${where} ${side}: 알 수 없는 끝점 ${JSON.stringify(x)}`); continue; }
      const prev = ends.get(nz.key);
      if (prev && (prev.ref !== e.ref || prev.item_id !== e.item_id || prev.scene_id !== e.scene_id || prev.line_start !== e.line_start || prev.line_end !== e.line_end)) err('HOOK_END', `${where} ${side}: 같은 끝점 키 ${nz.key}의 내용이 기록마다 다르다`);
      const cur = prev ?? { ...e, items: new Set() };
      for (const it of nz.partial ?? []) cur.items.add(`${it}|partial`);
      // overlapping_items에는 Pass 1 항목과 함께 B 공개 근거의 기록 ID도 들어 있다(pass2-c overlapIndexOf). 기록 ID는 how = overlap_b로 가른다
      for (const it of r.overlapping_items?.[side] ?? []) cur.items.add(`${it}|${itemById.has(it) || !/^B[A-Z]*\d*__/.test(it) ? 'overlap' : 'overlap_b'}`);
      ends.set(nz.key, cur);
    }
    const ev = evidenceOf('C', r);
    const rr = releaseRange(ev);
    let ro = r.release_order && typeof r.release_order === 'object' && !Array.isArray(r.release_order) ? r.release_order : null;
    // Pass 3 확정 뒤 공개일이 채워진 경우, 확정된 단서·공개 역할로 순서만 다시 계산한다.
    if (ro?.result === '공개 시점 없음' && r.roles && r.verdict !== '다른 대상') {
      const titleOf = (side) => sceneTitle.get(ends.get(r.normalized?.[side]?.key)?.scene_id);
      const clue = titleOf(r.roles.clue);
      const reveal = titleOf(r.roles.reveal);
      if (relDateOf(clue) && relDateOf(reveal)) ro = compareRelease(inputs.releaseDates, clue, reveal);
    }
    insHook([r.link_id, nn(r.verdict), nn(r.confidence), nn(r.normalized?.subject?.key), nn(r.normalized?.target?.key), nn(r.roles?.clue), nn(r.evidence_tier), b01(r.semantic_validated), nn(r.pass3_status), nn(r.pass3_source), nn(r.rationale), sortedJson(r.search_hints ?? []),
      nn(ro?.result), nn(ro?.basis), rr.release_min, rr.release_max, rr.release_missing, sortedJson(r.merged_from ?? null)]);
    putEvidence(r.link_id, ev);
    if (r.rationale) ftsItems.push([r.rationale, 'hook', r.link_id]);
  }

  // --- Pass 3 대안 후보(alternative_candidates.json) ---
  const liveIds = new Set([...live.D, ...live.C, ...live.B].map((r) => r.link_id));
  const altCount = { D: 0, C: 0, B: 0 };
  for (const l of [...(inputs.verified.alternatives ?? [])].sort((a, b) => cmpStr(a.link_id, b.link_id))) {
    if (!liveIds.has(l.link_id)) { warn('ALT_ORPHAN', `대안 후보의 기록 ${l.link_id}이 표에 없다`); continue; }
    let ai = altNext.get(l.link_id) ?? 1;
    const evRows = [];
    for (const c of l.candidates ?? []) {
      const ck = resolveCandKey(c.candidate_ref ?? null);
      let kn = false;
      let name = null;
      if (/^(entity|term):/.test(ck ?? '')) { kn = nodes.has(ck); name = nodes.get(ck)?.name ?? null; } else if (/^item:/.test(ck ?? '')) kn = itemById.has(ck.slice(5)); else if (/^lines:/.test(ck ?? '')) kn = true;
      if (!kn) altUnknown.push({ link_id: l.link_id, candidate_key: ck, source: 'pass3' });
      insAlt([l.link_id, ai, 'pass3', ck, kn ? 1 : 0, name, null, nn(l.source)]);
      for (const e of c.line_refs ?? []) evRows.push({ ...e, role: 'alternative', alt_index: ai });
      for (const e of c.supporting_evidence ?? []) evRows.push({ ...e, role: 'alternative', alt_index: ai });
      ai += 1;
      altCount[l.kind] = (altCount[l.kind] ?? 0) + 1;
    }
    altNext.set(l.link_id, ai);
    // 대안 근거는 기존 근거 뒤 번호로(대안 번호가 달라 PK가 겹치지 않는다)
    const seqOf = new Map();
    for (const e of evRows) {
      const k = e.alt_index;
      const seq = seqOf.get(k) ?? 0;
      seqOf.set(k, seq + 1);
      insEv([l.link_id, 'alternative', e.alt_index, seq, e.scene_id, e.line_start, e.line_end, nn(e.quote), null]);
    }
  }
  for (const a of altUnknown) warn('ALT_UNKNOWN', `${a.link_id}: 대안 대상 ${a.candidate_key}이 nodes에 없다(${a.source})`);
  // 대안 근거 인용 대조(경고만)
  for (const r of [...live.B]) for (const a of r.alternatives ?? []) for (const e of a.supporting_evidence ?? []) {
    quoteStats.alt_checked += 1;
    const lines = linesOf(e.scene_id);
    const why = lines ? checkQuote(lines, e.line_start, e.line_end, e.quote) : '장면 없음';
    if (why) { quoteStats.alt_mismatched += 1; warn('ALT_QUOTE', `${r.link_id} 대안 ${a.entity_id}: ${e.scene_id} L${e.line_start}: ${why}`); }
  }
  for (const l of inputs.verified.alternatives ?? []) for (const c of l.candidates ?? []) for (const e of c.line_refs ?? []) {
    quoteStats.alt_checked += 1;
    const lines = linesOf(e.scene_id);
    const why = lines ? checkQuote(lines, e.line_start, e.line_end, e.quote) : '장면 없음';
    if (why) { quoteStats.alt_mismatched += 1; warn('ALT_QUOTE', `${l.link_id} 대안 ${c.candidate_ref}: ${e.scene_id} L${e.line_start}: ${why}`); }
  }

  // --- Pass 1 표(p1_items·appearances) ---
  const insItem = db.inserter('p1_items', ['item_id', 'scene_id', 'kind', 'line_start', 'line_end', 'claim_line', 'subtype', 'actor', 'subject', 'target', 'text', 'quote', 'chronology_type', 'in_branch_option', 'refers_to_past', 'actor_key', 'subject_key', 'target_key', 'keyword_key', 'resolved_by', 'extra']);
  const insApp = db.inserter('appearances', ['scene_id', 'item_id', 'mode', 'label', 'node_key', 'resolved_by', 'medium', 'line_start', 'line_end', 'chronology_type', 'in_branch_option']);
  const p1Keys = new Map(); // item_id → { subject_key, keyword_key } (단서 묶음 대상)
  const confirmed = new Map(); // `${vk}\u0000${key}` → Set(scene) (names.first_release)
  const confirm = (name, key, sid) => {
    const vk = variantKey(name);
    if (!vk || !key) return;
    const k = `${vk}\u0000${key}`;
    if (!confirmed.has(k)) confirmed.set(k, new Set());
    confirmed.get(k).add(sid);
  };
  const omit = (o, keys) => { const out = {}; for (const k of Object.keys(o)) if (!keys.includes(k)) out[k] = o[k]; return Object.keys(out).length ? out : null; };
  const COMMON = ['item_id', 'line_start', 'line_end', 'claim_line', 'quote', 'chronology_type', 'in_branch_option', 'refers_to_past'];
  for (const sid of [...p1Scene.keys()].sort((a, b) => sceneOrder.get(a) - sceneOrder.get(b))) {
    const s = p1Scene.get(sid);
    const items = [];
    const field = (col, name, line, direct = null) => {
      const dk = direct ? preEntity(direct) : null;
      const r = dk ? { key: dk, by: 'entity_id' } : resolveName(s, name);
      if (r.skip) return { key: null, by: null };
      if (!r.key) { bumpUnres(col); if (r.by) bumpBy(col, r.by); return { key: null, by: r.by }; }
      bumpBy(col, r.by);
      if (r.link) r.link.stats.p1_fields += 1;
      const res = applyRules(r.key, sid, line, r.noRule);
      if (res[0].how === 'both') { ruleStats.p1_fields_split_no_line += 1; return { key: res[0].key, by: r.by }; }
      if (res[0].how === 'rule') ruleStats.p1_fields_by_col[col] = (ruleStats.p1_fields_by_col[col] ?? 0) + 1;
      if (res[0].how === 'rule') { ruleStats.p1_fields_changed += 1; return { key: res[0].key, by: `${r.by}+scene_rule` }; }
      return { key: res[0].key, by: r.by };
    };
    const push = (kind, it, cols, extraKeys) => {
      const ls = cols.line_start ?? it.line_start ?? null;
      const rb = {};
      const act = cols.actor != null ? field('actor', cols.actor, ls, cols.actor_direct) : { key: null, by: null };
      const sub = cols.subject != null ? field('subject', cols.subject, ls) : { key: null, by: null };
      const tgt = cols.target != null ? field('target', cols.target, ls) : { key: null, by: null };
      const kw = cols.keyword != null ? field('keyword', cols.keyword, ls) : { key: null, by: null };
      if (act.by) rb.actor = act.by;
      if (sub.by) rb.subject = sub.by;
      if (tgt.by) rb.target = tgt.by;
      if (kw.by) rb.keyword = kw.by;
      const extra = { ...(omit(it, [...COMMON, ...extraKeys]) ?? {}), ...(cols.extra ?? {}) };
      items.push([it.item_id, sid, kind, ls, cols.line_end ?? it.line_end ?? null, nn(it.claim_line), nn(cols.subtype), nn(cols.actor), nn(cols.subject), nn(cols.target), nn(cols.text), nn(it.quote), nn(it.chronology_type), sortedJson(it.in_branch_option ?? null), b01(it.refers_to_past),
        act.key, sub.key, tgt.key, kw.key, Object.keys(rb).length ? sortedJson(rb) : null, Object.keys(extra).length ? sortedJson(extra) : null]);
      if (kind === 'clh') p1Keys.set(it.item_id, { subject_key: sub.key, keyword_key: kw.key });
    };
    for (const it of s.events_and_claims ?? []) push('eac', it, { subtype: it.epistemic_type, actor: it.actor_or_speaker, text: it.summary }, ['epistemic_type', 'actor_or_speaker', 'summary']);
    for (const it of s.relationship_and_lore_notes ?? []) push('rln', it, { subtype: it.epistemic_type, actor: it.claimant, subject: it.subject, target: it.target, text: it.relation_or_change }, ['epistemic_type', 'claimant', 'subject', 'target', 'relation_or_change']);
    for (const it of s.clues_and_hooks ?? []) push('clh', it, { subtype: it.category, subject: it.subject, keyword: it.keyword, text: `${it.keyword ?? ''} — ${it.detail ?? ''}`, extra: { keyword: it.keyword } }, ['category', 'subject', 'keyword', 'detail']);
    for (const it of s.forms_of_address ?? []) push('foa', it, { actor: it.from_speaker, subject: it.from_speaker, target: it.to_target, text: it.address_term }, ['from_speaker', 'to_target', 'address_term']);
    for (const it of s.unknown_speakers ?? []) {
      // unknown_links: 정체 칸만 바꾼다. actor_key·resolved_by·등장 행·장면 사전은 그대로
      const ul = unkLinkOf.get(it.item_id);
      const ulExtra = ul ? { resolved_in_same_scene_to: { entity_id: ul.to.slice('entity:'.length), surface_text: nodes.get(ul.to)?.name ?? null, user_rule: ul.id, replaced: it.resolved_in_same_scene_to ?? null } } : undefined;
      if (ul) ul.stats.items += 1;
      push('unk', it, { actor: '???', target: it.target_addressed, text: it.quote, line_start: it.line ?? null, line_end: it.line ?? null, extra: ulExtra }, ['target_addressed', 'line']);
    }
    for (const it of s.descriptor_speakers ?? []) push('dsp', it, { actor: it.speaker_label, target: it.target_addressed, text: it.quote }, ['speaker_label', 'target_addressed']);
    const da = s.participants?.document_author;
    if (da) push('dca', da, { actor: da.name, actor_direct: da.entity_id ?? null, text: da.name, extra: { voices: da.voices ?? [] } }, ['name', 'voices']);
    for (const row of items.sort((a, b) => cmpStr(a[0], b[0]))) insItem(row);
    for (const row of items) if (row[10]) ftsItems.push([row[10], 'p1_item', row[0]]);

    // 출연
    const apps = [];
    const p = s.participants ?? {};
    const addApp = (mode, it, label, extra = {}) => {
      const ls = extra.line_start ?? it.line_start ?? null;
      let key = null;
      let by = null;
      let noRule = false;
      if (it.entity_id) {
        key = preEntity(it.entity_id);
        by = key ? 'entity_id' : 'unknown_entity_id';
        bumpBy('appearance', by);
        if (!key) bumpUnres('appearance');
      } else {
        const r = resolveName(s, label);
        if (r.key) { key = r.key; by = r.by; noRule = Boolean(r.noRule); bumpBy('appearance', by); if (r.link) r.link.stats.appearances += 1; } else { by = r.by; if (!r.skip) { bumpUnres('appearance'); if (r.by) bumpBy('appearance', r.by); } }
      }
      const res = key ? applyRules(key, sid, ls, noRule) : [{ key: null, how: null }];
      for (const x of res) {
        const rb = x.how === 'both' ? 'scene_rule_both' : x.how === 'rule' ? `${by}+scene_rule` : by;
        if (x.how === 'both') ruleStats.appearances_both += 1;
        if (x.how === 'rule') ruleStats.appearances_changed += 1;
        apps.push([sid, it.item_id, mode, nn(label), x.key, nn(rb), nn(extra.medium ?? it.medium ?? null), ls, extra.line_end ?? it.line_end ?? null, nn(it.chronology_type), sortedJson(it.in_branch_option ?? null)]);
        if (x.key && it.entity_id) confirm(label, x.key, sid);
      }
    };
    for (const x of p.present_in_scene ?? []) addApp('present', x, x.speaker_label);
    for (const x of p.present_silent ?? []) addApp('silent', x, x.name);
    for (const x of p.remote_or_voice_only ?? []) addApp('remote', x, x.speaker_label);
    for (const x of p.mentioned_only ?? []) addApp('mentioned', x, x.surface_text);
    if (p.document_author) addApp('author', p.document_author, p.document_author.name);
    const seen = new Set();
    for (const row of apps.sort((a, b) => cmpStr(a[1], b[1]) || cmpStr(a[4] ?? '', b[4] ?? ''))) {
      const k = `${row[1]}|${row[4] ?? ''}`;
      if (seen.has(k)) continue;
      seen.add(k);
      insApp(row);
    }
  }

  // A-2 판정이 표기를 대상으로 본 장면(names.first_release)·별칭 이름
  const aliasA2 = new Map(); // `${name}|${key}|${title}` → { name, key, title, link_id }
  for (const r of resolvedA2) {
    if (!r.surface || r.link_type === 'generic_term') continue;
    const key0 = a2Node(r);
    if (!key0 || !nodes.has(lateKey(key0))) continue;
    const line = itemById.get(r.item_id)?.obj?.line_start ?? null;
    const res = applyRules(key0, r.scene_id, line);
    const lk = labelAt.get(`${r.scene_id}\u0000${variantKey(r.surface)}`);
    for (const x of res) {
      // 손 연결이 그 장면의 그 표기를 다른 대상에 이었으면 이 판정은 이름 표에 남기지 않는다
      if (lk && x.key !== lk.to) { lk.stats.a2_dropped += 1; continue; }
      if (r.link_type === 'alias' || r.link_type === 'new_entity') confirm(r.surface, x.key, r.scene_id);
      if (r.link_type !== 'alias') continue;
      if (x.how === 'rule') ruleStats.alias_a2_changed += 1;
      if (x.how === 'both') ruleStats.a2_both += 1;
      const title = sceneTitle.get(r.scene_id) ?? r.title_id;
      const k = `${r.surface}|${x.key}|${title}`;
      const cur = aliasA2.get(k);
      if (!cur || cmpStr(r.link_id, cur.link_id) < 0) aliasA2.set(k, { name: r.surface, key: x.key, title, link_id: r.link_id });
    }
  }

  // --- 이름(4.3) ---
  const names = new Map(); // PK → 행
  const globalPairs = new Set(); // canonical·label·merged_label (이름, 대상)
  const putName = (name, key, kind, scopeTitle, source, firstRelease) => {
    if (typeof name !== 'string' || !name) return;
    const k = `${name}\u0000${key}\u0000${kind}\u0000${scopeTitle}`;
    if (names.has(k)) return;
    names.set(k, { name, name_vk: variantKey(name), node_key: key, name_kind: kind, scope_title: scopeTitle, first_release: firstRelease, source });
  };
  const firstFromConfirmed = (name, key, scopeTitle = '') => {
    const s = confirmed.get(`${variantKey(name)}\u0000${key}`);
    if (!s) return null;
    return minStr([...s].filter((sid) => !scopeTitle || sceneTitle.get(sid) === scopeTitle).map(sceneRelease));
  };
  for (const node of nodes.values()) {
    if (!['registry', 'official', 'term'].includes(node.kind)) continue;
    if (newNodeKeys.has(node.node_key)) continue; // 손 대상은 이야기 범위 이름만(아래)
    putName(node.name, node.node_key, 'canonical', '', null, firstFromConfirmed(node.name, node.node_key));
    globalPairs.add(`${node.name}\u0000${node.node_key}`);
  }
  for (const e of registry.values()) {
    if (gone.has(e.entity_id)) continue;
    for (const l of e.surface_labels ?? []) { putName(l, `entity:${e.entity_id}`, 'label', '', null, firstFromConfirmed(l, `entity:${e.entity_id}`)); globalPairs.add(`${l}\u0000entity:${e.entity_id}`); }
  }
  for (const e of official.entities ?? []) {
    if (gone.has(e.entity_id)) continue;
    for (const l of e.surface_labels ?? []) { putName(l, `entity:${e.entity_id}`, 'label', '', null, firstFromConfirmed(l, `entity:${e.entity_id}`)); globalPairs.add(`${l}\u0000entity:${e.entity_id}`); }
  }
  for (const t of terms) for (const l of t.surfaces ?? []) { putName(l, `term:${t.term_key}`, 'label', '', null, firstFromConfirmed(l, `term:${t.term_key}`)); globalPairs.add(`${l}\u0000term:${t.term_key}`); }
  const officialById = new Map((official.entities ?? []).map((e) => [e.entity_id, e]));
  const mergedLabels = [];
  for (const m of [...(um.id_merges ?? []), ...(um.late_id_merges ?? []), ...(um.kind_redirects ?? [])]) {
    const src = registry.get(m.from) ?? officialById.get(m.from);
    const to = entityKey(m.from);
    if (!to || !nodes.has(to)) { err('UNRESOLVED_REF', `합침 ${m.from}: 살아남은 대상이 없다`); continue; }
    if (!src) { mergedLabels.push({ from: m.from, to, names: 0 }); continue; }
    let c = 0;
    for (const nm of [...new Set([src.canonical_name, ...(src.surface_labels ?? [])])].sort(cmpStr)) {
      if (globalPairs.has(`${nm}\u0000${to}`)) continue;
      putName(nm, to, 'merged_label', '', `merge:${m.from}`, firstFromConfirmed(nm, to));
      c += 1;
    }
    for (const nm of [src.canonical_name, ...(src.surface_labels ?? [])]) globalPairs.add(`${nm}\u0000${to}`);
    mergedLabels.push({ from: m.from, to, names: c });
  }
  for (const a of [...aliasA2.values()].sort((x, y) => cmpStr(`${x.name}|${x.key}|${x.title}`, `${y.name}|${y.key}|${y.title}`))) {
    if (globalPairs.has(`${a.name}\u0000${a.key}`)) continue;
    putName(a.name, a.key, 'alias_a2', a.title, a.link_id, firstFromConfirmed(a.name, a.key, a.title));
  }
  for (const a of um.scoped_aliases ?? []) {
    const key = refToKey(a.to);
    if (!key) continue;
    for (const t of a.title_ids ?? []) putName(a.surface, key, 'alias_user', t, nn(a.approval_id), firstFromConfirmed(a.surface, key, t));
  }
  // 손 연결 이름(alias_user). 같은 행이 이미 있으면 한 줄만
  const putHandName = (h, name, t, fr) => {
    const had = names.has(`${name}\u0000${h.to}\u0000alias_user\u0000${t}`);
    putName(name, h.to, 'alias_user', t, h.id, fr);
    if (had) h.stats.names_existing += 1; else h.stats.names += 1;
  };
  for (const h of hand) if (h.kind === 'label_links') for (const t of [...new Set(h.scenes.map((sid) => sceneTitle.get(sid)))].sort(byTitleOrder)) putHandName(h, h.surface, t, null);
  for (const x of [...linkNames.values()].sort((a, b) => cmpStr(`${a.h.id}|${a.name}`, `${b.h.id}|${b.name}`))) {
    const fr = minStr([...x.scenes].map(sceneRelease));
    for (const t of [...x.titles].sort(byTitleOrder)) putHandName(x.h, x.name, t, fr);
  }
  for (const h of hand) if (h.kind === 'scoped_names') for (const t of h.titles) putHandName(h, h.surface, t, firstFromConfirmed(h.surface, h.to, t));
  // 손 대상 이름: 그 이야기 범위로만(전체 범위 이름은 넣지 않는다), 공개일은 그 이야기 공개일
  for (const x of newNodes) for (const t of x.titles) {
    const had = names.has(`${x.name}\u0000${x.node_key}\u0000alias_user\u0000${t}`);
    putName(x.name, x.node_key, 'alias_user', t, x.id, relDateOf(t));
    if (!had) x.stats.names += 1;
  }
  for (const h of hand) {
    const used = h.kind === 'label_links' ? h.stats.appearances + h.stats.p1_fields : h.kind === 'surface_links' ? h.stats.records.size : h.stats.names;
    if (!used) err('OVERRIDES', `${h.kind} ${h.id}: 맞는 자리가 하나도 없다(${h.kind === 'scoped_names' ? '더한 이름 행 없음' : h.kind === 'surface_links' ? '잡힌 기록 없음' : '등장 행·Pass 1 칸 없음'})`);
  }
  for (const x of identityNames.sort((a, b) => cmpStr(a.link_id, b.link_id))) {
    const k = `${x.name}\u0000${x.key}\u0000identity_b\u0000${x.title}`;
    const fr = minStr(x.scenes.map(sceneRelease));
    const cur = names.get(k);
    if (cur) { if (fr && (!cur.first_release || fr < cur.first_release)) cur.first_release = fr; continue; }
    putName(x.name, x.key, 'identity_b', x.title, x.link_id, fr);
  }
  for (const r of rules) {
    const fromNode = nodes.get(r.from);
    if (!fromNode) continue;
    for (const t of r.titles) {
      putName(fromNode.name, r.to, 'scene_rule', t, r.id, firstFromConfirmed(fromNode.name, r.to, t));
      ruleStats.names_added += 1;
    }
  }
  for (const [k, scenes] of surfFirst) {
    const [name, key] = [k.slice(0, k.lastIndexOf('|')), k.slice(k.lastIndexOf('|') + 1)];
    const node = nodes.get(key);
    const fr = minStr([...scenes].map(sceneRelease));
    for (const t of node.scope === 'global' ? [''] : node.scope_titles) putName(name, key, 'surface', t, surfSource.get(k), fr);
  }
  for (const x of provNames.values()) putName(x.name, x.key, 'provisional', x.title, x.link_ids.sort(cmpStr)[0], minStr([...x.scenes].map(sceneRelease)));

  // --- 대상·이름·주의 글 넣기 ---
  const insNode = db.inserter('nodes', ['node_key', 'kind', 'entity_type', 'name', 'qualifier', 'scope', 'scope_titles', 'attrs']);
  for (const k of [...nodes.keys()].sort(cmpStr)) { const x = nodes.get(k); insNode([x.node_key, x.kind, x.entity_type, x.name, x.qualifier, x.scope, sortedJson(x.scope_titles), sortedJson(x.attrs)]); }
  const insName = db.inserter('names', ['name', 'name_vk', 'node_key', 'name_kind', 'scope_title', 'first_release', 'source']);
  for (const k of [...names.keys()].sort(cmpStr)) {
    const x = names.get(k);
    insName([x.name, x.name_vk, x.node_key, x.name_kind, x.scope_title, x.first_release, x.source]);
  }
  // --- 이야기 한정 이름(kg-pack-1.4, 지시서 GRAPH_RAG_PASS4_P46_PACK14.md 3절): 판정 없이 센 값만. 통과 기준은 조회 쪽 PACK ---
  const saT0 = performance.now();
  const nameKeyOf = (s) => String(s ?? '').normalize('NFKC').toLowerCase().trim(); // 조회 쪽 이름 색인(nameIndex)의 열쇠와 같은 꼴
  const saByKey = new Map();
  for (const k of [...names.keys()].sort(cmpStr)) {
    const x = names.get(k);
    const nk = nameKeyOf(x.name);
    if ([...nk].length < 2 || /^[?？]+$/.test(nk)) continue;
    if (!saByKey.has(nk)) saByKey.set(nk, []);
    saByKey.get(nk).push(x);
  }
  const saRows = [];
  for (const [nk, rows] of saByKey) {
    if (rows.some((x) => !x.scope_title)) continue; // ① 전체 범위 행이 없다
    const keys = new Set(rows.map((x) => x.node_key));
    if (keys.size !== 1) continue; // ② 대상 하나
    const node = nodes.get(rows[0].node_key);
    if (!node || node.kind === 'surface' || node.kind === 'provisional' || node.attrs?.is_generic_role) continue; // ③
    const hasUser = rows.some((x) => x.name_kind === 'alias_user');
    const hasA2 = rows.some((x) => x.name_kind === 'alias_a2');
    if (!hasUser && !hasA2) continue; // ④
    saRows.push({ nk, name: rows.map((x) => x.name).sort(cmpStr)[0], node_key: node.node_key, hasUser, hasA2, titles: new Set(rows.map((x) => x.scope_title)) });
  }
  // 이야기마다 원문 줄을 같은 꼴로 바꿔 한 글로(이미 메모리에 있는 원문 줄. 낱말 경계는 보지 않는다)
  const titleTexts = [];
  if (saRows.length) for (const t of corpus.titles) {
    const parts = [];
    for (const sid of t.scene_ids) { const s = corpus.scenes.get(sid); if (s) for (let i = 1; i < s.lines.length; i++) parts.push(String(s.lines[i] ?? '').normalize('NFKC').toLowerCase()); }
    titleTexts.push([t.title_id, parts.join('\u0000')]);
  }
  const insSA = db.inserter('scoped_aliases', ['name_key', 'name', 'node_key', 'has_user', 'has_a2', 'alias_titles', 'text_titles', 'both_titles']);
  for (const x of saRows) {
    let text = 0;
    let both = 0;
    for (const [tid, tx] of titleTexts) if (tx.includes(x.nk)) { text += 1; if (x.titles.has(tid)) both += 1; }
    insSA([x.nk, x.name, x.node_key, x.hasUser ? 1 : 0, x.hasA2 ? 1 : 0, x.titles.size, text, both]);
  }
  const scopedAliasStats = { rows: saRows.length, sec: Math.round((performance.now() - saT0) / 100) / 10 };

  const insCaution = db.inserter('cautions', ['node_key', 'text']);
  for (const c of [...(ov.cautions ?? [])].sort((a, b) => cmpStr(`${a.node_key}|${a.text}`, `${b.node_key}|${b.text}`))) {
    if (!nodes.has(c.node_key)) err('OVERRIDES', `cautions: 없는 대상 ${c.node_key}`);
    insCaution([c.node_key, c.text]);
  }

  // --- 단서 묶음(4.7) ---
  const endKeys = [...ends.keys()].sort(cmpStr);
  const clusterOf = (mode) => {
    const uf = makeUF();
    for (const k of endKeys) uf.find(k);
    const verdicts = mode === 'with_pending' || mode === 'loose' ? new Set(['같은 대상', '판단 보류']) : new Set(['같은 대상']);
    const overlap = mode === 'with_overlap' || mode === 'loose';
    for (const r of live.C) if (verdicts.has(r.verdict) && r.normalized?.subject?.key && r.normalized?.target?.key) uf.union(r.normalized.subject.key, r.normalized.target.key);
    if (overlap) for (const k of endKeys) { const e = ends.get(k); if (e.ref === 'lines') for (const x of e.items) if (!x.endsWith('|overlap_b')) uf.union(k, `item:${x.slice(0, x.lastIndexOf('|'))}`); }
    const groups = new Map();
    for (const k of endKeys) { const r = uf.find(k); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(k); }
    const list = [...groups.values()].map((g) => g.sort(cmpStr)).sort((a, b) => cmpStr(a[0], b[0]));
    const idOf = new Map();
    list.forEach((g, i) => { for (const k of g) idOf.set(k, i + 1); });
    const bucket = (s) => (s === 1 ? '1' : s === 2 ? '2' : s <= 5 ? '3~5' : s <= 10 ? '6~10' : s <= 50 ? '11~50' : '51 이상');
    const dist = { '1': 0, '2': 0, '3~5': 0, '6~10': 0, '11~50': 0, '51 이상': 0 };
    for (const g of list) dist[bucket(g.length)] += 1;
    return { list, idOf, verdicts, summary: { clusters: list.length, ends: endKeys.length, distribution: dist, largest: list.reduce((m, g) => Math.max(m, g.length), 0) } };
  };
  const clusterModes = Object.fromEntries(HOOK_MODES.map((m) => [m, clusterOf(m)]));
  const cm = clusterModes[HOOK_MODES.includes(hookMode) ? hookMode : 'strict'];
  // hook_answers(PASS4_VERIFY4 4절): 남은 의문이 없으면 행을 빼고, 있으면 해결됨(남은 의문)으로. inputs.unresolvedHooks는 그대로
  const openList = [];
  for (const h of inputs.unresolvedHooks ?? []) {
    const a = hookAnsOf.get(h.item_id);
    if (!a) openList.push(h);
    else if (a.remaining !== null) openList.push({ ...h, status: '해결됨(남은 의문)', note: a.remaining, budget_exhausted: 0, clue_links: [...new Set([...(h.clue_links ?? []), a.link_id])].sort(cmpStr) });
  }
  const openIds = new Set(openList.map((h) => h.item_id));
  const endSortKey = (k) => {
    const e = ends.get(k);
    const rd = sceneRelease(e.scene_id);
    return [rd == null ? 1 : 0, rd ?? '', titleOrder.get(sceneTitle.get(e.scene_id)) ?? 1e9, sceneOrder.get(e.scene_id) ?? 1e9, e.line_start ?? 0, k];
  };
  const cmpArr = (a, b) => { for (let i = 0; i < a.length; i++) { if (a[i] < b[i]) return -1; if (a[i] > b[i]) return 1; } return 0; };
  const bIds = new Set(inputs.verified.B.map((r) => r.link_id));
  const insEnd = db.inserter('hook_ends', ['end_key', 'ref', 'item_id', 'scene_id', 'line_start', 'line_end', 'cluster_id', 'cluster_seq']);
  const insEndItem = db.inserter('hook_end_items', ['end_key', 'item_id', 'how']);
  const insCluster = db.inserter('hook_clusters', ['cluster_id', 'size', 'link_count', 'titles', 'nodes', 'has_open', 'release_min', 'release_max']);
  const linkCountOf = new Map();
  for (const r of live.C) if (cm.verdicts.has(r.verdict)) { const id = cm.idOf.get(r.normalized?.subject?.key); if (id) linkCountOf.set(id, (linkCountOf.get(id) ?? 0) + 1); }
  const seqOfEnd = new Map();
  cm.list.forEach((g, i) => {
    const id = i + 1;
    const sorted = [...g].sort((a, b) => cmpArr(endSortKey(a), endSortKey(b)));
    sorted.forEach((k, j) => seqOfEnd.set(k, j));
    const scenes = g.map((k) => ends.get(k).scene_id).filter(Boolean);
    const titles = [...new Set(scenes.map((s) => sceneTitle.get(s)).filter(Boolean))].sort(byTitleOrder);
    const nk = new Set();
    let open = 0;
    for (const k of g) {
      const it = ends.get(k).item_id;
      if (!it) continue;
      const pk = p1Keys.get(it);
      if (pk?.subject_key) nk.add(pk.subject_key);
      if (pk?.keyword_key) nk.add(pk.keyword_key);
      if (openIds.has(it)) open = 1;
    }
    const rds = scenes.map(sceneRelease);
    insCluster([id, g.length, linkCountOf.get(id) ?? 0, sortedJson(titles), sortedJson([...nk].sort(cmpStr)), open, minStr(rds), maxStr(rds)]);
  });
  for (const k of endKeys) {
    const e = ends.get(k);
    if (e.item_id && !itemById.has(e.item_id)) err('MISSING_ITEM', `hook_ends ${k}: 항목 ${e.item_id}이 Pass 1에 없다`);
    insEnd([k, e.ref, e.item_id, e.scene_id, e.line_start, e.line_end, cm.idOf.get(k), seqOfEnd.get(k)]);
    for (const x of [...e.items].sort(cmpStr)) {
      const i = x.lastIndexOf('|');
      const it = x.slice(0, i);
      if (x.endsWith('|overlap_b')) { if (!bIds.has(it)) warn('END_ITEM_MISSING', `hook_end_items ${k}: B 기록 ${it}이 확정본 B에 없다`); } else if (!itemById.has(it)) warn('END_ITEM_MISSING', `hook_end_items ${k}: 항목 ${it}이 Pass 1에 없다`);
      insEndItem([k, it, x.slice(i + 1)]);
    }
  }
  const insOpen = db.inserter('open_hooks', ['item_id', 'scene_id', 'title_id', 'clue_category', 'keyword', 'status', 'note', 'budget_exhausted', 'clue_links', 'cluster_id']);
  for (const h of [...openList].sort((a, b) => cmpStr(a.item_id, b.item_id))) {
    insOpen([h.item_id, nn(h.scene_id), nn(h.title_id), nn(h.clue_category), nn(h.keyword), nn(h.status), nn(h.note), b01(h.budget_exhausted), sortedJson(h.clue_links ?? []), cm.idOf.get(`item:${h.item_id}`) ?? null]);
    const txt = [h.keyword, h.note].filter(Boolean).join(' ');
    if (txt) ftsItems.push([txt, 'open_hook', h.item_id]);
  }

  // --- 이야기별 반영 단계(4.6) ---
  const dMemos = new Set([...(inputs.pass2DMemoIds ?? []), ...(inputs.dExcludedMemos ?? [])]);
  const cStatus = new Set(inputs.cUnitStatusIds ?? []);
  const pendingTitles = new Set();
  for (const s of inputs.scopes ?? []) {
    const no = Number(/^inc_(\d+)$/.exec(s.increment_id ?? '')?.[1] ?? 0);
    if (no > inputs.pass3BaseIncrement) for (const t of s.new_titles ?? []) pendingTitles.add(t);
  }
  const p1TitleIds = new Set([...inputs.byTitle.keys()]);
  const levelOf = new Map();
  const levelWhy = new Map();
  const insTitle = db.inserter('titles', ['title_id', 'category', 'category_name', 'title', 'title_order', 'release_date', 'release_order', 'scene_count', 'graph_level']);
  for (const t of corpus.titles) {
    let lv = 'pass3';
    let why = null;
    const missing = t.scene_ids.filter((sid) => !p1Scene.has(sid));
    if (!p1TitleIds.has(t.title_id) || missing.length) { lv = 'none'; why = p1TitleIds.has(t.title_id) ? `Pass 1에 없는 장면 ${missing.length}` : 'Pass 1 병합본에 없음'; } else {
      const scs = t.scene_ids.map((sid) => p1Scene.get(sid));
      const rln = scs.flatMap((s) => (s.relationship_and_lore_notes ?? []).map((x) => x.item_id)).filter((id) => !dMemos.has(id));
      const clh = scs.flatMap((s) => (s.clues_and_hooks ?? []).map((x) => x.item_id)).filter((id) => !cStatus.has(id));
      if (rln.length || clh.length) { lv = 'pass1'; why = `D에 없는 관계 메모 ${rln.length} · C에 없는 단서 ${clh.length}`; } else if (pendingTitles.has(t.title_id)) { lv = 'pass2'; why = 'Pass 3이 다루지 않은 증분'; }
    }
    levelOf.set(t.title_id, lv);
    if (why) levelWhy.set(t.title_id, why);
    const rd = inputs.releaseDates.get(t.title_id);
    insTitle([t.title_id, t.category, CATEGORY_NAMES[t.category] ?? null, t.title, titleOrder.get(t.title_id), relDateOf(t.title_id), Number.isFinite(rd?.order) ? rd.order : null, t.scene_ids.length, lv]);
  }

  // --- 제외 목록 ---
  const insExc = db.inserter('excluded', ['kind', 'link_id', 'reason', 'detail']);
  for (const x of [...excluded].sort((a, b) => cmpStr(`${a.kind}|${a.link_id}`, `${b.kind}|${b.link_id}`))) insExc([x.kind, x.link_id, x.reason, x.detail]);

  // --- 공개일 범위(4.5): 근거 줄(supporting·contradicting·anchor, 대안 근거는 뺌) 장면의 공개일 ---
  for (const t of ['relations', 'identities', 'hooks']) {
    db.exec(`UPDATE ${t} SET
      release_min = (SELECT min(s.release_date) FROM evidence e JOIN scenes s ON s.scene_id = e.scene_id WHERE e.link_id = ${t}.link_id AND e.role != 'alternative'),
      release_max = (SELECT max(s.release_date) FROM evidence e JOIN scenes s ON s.scene_id = e.scene_id WHERE e.link_id = ${t}.link_id AND e.role != 'alternative'),
      release_missing = (SELECT count(DISTINCT s.title_id) FROM evidence e JOIN scenes s ON s.scene_id = e.scene_id WHERE e.link_id = ${t}.link_id AND e.role != 'alternative' AND s.release_date IS NULL)`);
  }

  // --- FTS ---
  db.exec("INSERT INTO fts_lines(fts_lines) VALUES('rebuild')");
  const insFts = db.inserter('fts_items', ['text', 'kind', 'ref_id']);
  for (const row of ftsItems.sort((a, b) => cmpStr(a[1], b[1]) || cmpStr(a[2], b[2]))) insFts(row);
  db.exec('COMMIT');

  // --- 검사(7.1) ---
  // 1. Pass 3 확정본 파일 해시
  for (const [name, want] of Object.entries(inputs.pass3Manifest?.files ?? {})) {
    const got = inputs.pass3FileHashes?.[name];
    if (got !== want) err('PASS3_HASH', `Pass 3 확정본 ${name}의 해시가 manifest.json과 다르다`);
  }
  // 5. 수
  const tableN = (t) => db.get(`SELECT count(*) AS n FROM ${t}`).n;
  const excN = (k) => excluded.filter((x) => x.kind === k).length;
  for (const [k, t] of [['D', 'relations'], ['C', 'hooks'], ['B', 'identities']]) {
    const total = inputs.verified[k].length + (k === 'C' ? hookAns.length : 0); // C는 손 규칙(hook_answers)으로 더한 연결도 센다
    const got = tableN(t);
    if (total !== got + excN(k)) err('COUNT', `${k}: 확정본 ${total} ≠ 표 ${got} + 제외 ${excN(k)}`);
  }
  // 6. 없는 대상·항목
  const dangling = (sql, code, label) => { for (const r of db.all(sql)) err(code, `${label}: ${Object.values(r).join(' → ')}`); };
  dangling('SELECT link_id, subject_key AS k FROM relations WHERE subject_key IS NOT NULL AND subject_key NOT IN (SELECT node_key FROM nodes)', 'REL_NODE', 'relations.subject_key가 없는 대상');
  dangling('SELECT link_id, target_key AS k FROM relations WHERE target_key IS NOT NULL AND target_key NOT IN (SELECT node_key FROM nodes)', 'REL_NODE', 'relations.target_key가 없는 대상');
  dangling('SELECT link_id, node_key AS k FROM relation_claimants WHERE node_key IS NOT NULL AND node_key NOT IN (SELECT node_key FROM nodes)', 'REL_NODE', 'relation_claimants가 없는 대상');
  dangling('SELECT link_id, target_key AS k FROM identities WHERE target_key IS NOT NULL AND target_key NOT IN (SELECT node_key FROM nodes)', 'ID_NODE', 'identities.target_key가 없는 대상');
  dangling('SELECT name, node_key FROM names WHERE node_key NOT IN (SELECT node_key FROM nodes)', 'NAME_NODE', 'names가 없는 대상');
  dangling('SELECT link_id, item_id FROM identity_subjects WHERE item_id NOT IN (SELECT item_id FROM p1_items)', 'ITEM_REF', 'identity_subjects.item_id가 p1_items에 없음');
  dangling('SELECT end_key, item_id FROM hook_ends WHERE item_id IS NOT NULL AND item_id NOT IN (SELECT item_id FROM p1_items)', 'ITEM_REF', 'hook_ends.item_id가 p1_items에 없음');
  dangling("SELECT node_key FROM appearances WHERE node_key IS NOT NULL AND node_key NOT IN (SELECT node_key FROM nodes) GROUP BY node_key", 'APP_NODE', 'appearances가 없는 대상');
  for (const c of ['actor_key', 'subject_key', 'target_key', 'keyword_key']) dangling(`SELECT ${c} FROM p1_items WHERE ${c} IS NOT NULL AND ${c} NOT IN (SELECT node_key FROM nodes) GROUP BY ${c}`, 'P1_NODE', `p1_items.${c}가 없는 대상`);
  // 손 대상(new_nodes): 규칙이 쓰고, 구운 뒤 등장·관계·항목 어디엔가 있어야 한다
  for (const x of newNodes) {
    const k = x.node_key;
    x.stats.used_by_rules = [
      ...(ov.scene_entity_rules ?? []).filter((r) => r.from === k || r.to === k).map((r) => r.id),
      ...hand.filter((h) => h.to === k).map((h) => h.id),
      ...unkLinks.filter((h) => h.to === k).map((h) => h.id),
    ];
    const rows = {
      appearances: db.get('SELECT count(*) AS n FROM appearances WHERE node_key = ?', k).n,
      relations: db.get('SELECT count(*) AS n FROM relations WHERE subject_key = ? OR target_key = ?', k, k).n + db.get('SELECT count(*) AS n FROM relation_claimants WHERE node_key = ?', k).n,
      p1_items: db.get('SELECT count(*) AS n FROM p1_items WHERE actor_key = ? OR subject_key = ? OR target_key = ? OR keyword_key = ?', k, k, k, k).n + unkLinks.filter((h) => h.to === k).reduce((a, h) => a + h.stats.items, 0),
    };
    x.stats.rows = rows;
    if (!x.stats.used_by_rules.length) err('OVERRIDES', `new_nodes ${x.id}: 이 대상(${k})을 쓰는 규칙이 없다`);
    else if (!rows.appearances && !rows.relations && !rows.p1_items) err('OVERRIDES', `new_nodes ${x.id}: 구운 뒤 등장·관계·항목 어디에서도 안 쓰인다(${k})`);
  }
  for (const h of unkLinks) if (!h.stats.items) err('OVERRIDES', `unknown_links ${h.id}: 맞는 자리가 하나도 없다`);

  // --- meta ---
  const counts = {};
  for (const t of COUNT_TABLES) counts[t] = tableN(t);
  counts.fts_items = tableN('fts_items');
  const insMeta = db.inserter('meta', ['key', 'value']);
  const metaRows = {
    schema_version: KG_SCHEMA_VERSION,
    inputs: sortedJson(inputs.inputHashes ?? {}),
    pass3_manifest_sha256: inputs.pass3ManifestSha256 ?? null,
    pass3_base_increment: String(inputs.pass3BaseIncrement),
    hook_cluster_mode: hookMode,
    counts: sortedJson(counts),
    check_warnings: sortedJson(inputs.checkWarnings ?? {}),
  };
  for (const k of Object.keys(metaRows).sort(cmpStr)) insMeta([k, metaRows[k]]);
  const contentHash = contentHashOf(db);
  db.close();

  // --- 보고서 재료(7.2) ---
  const inputCounts = {
    scenes: corpus.scenes.size, titles: corpus.titles.length, scene_lines: lineTotal, D: inputs.verified.D.length, C: inputs.verified.C.length, hook_answers: hookAns.length, B: inputs.verified.B.length,
    registry: inputs.registry.size, official: (official.entities ?? []).length, terms: terms.length, a2: (inputs.a2 ?? []).length, open_hooks: (inputs.unresolvedHooks ?? []).length,
  };
  // 지난 굽기(지금 쓰는 그래프의 manifest.json counts)와 행 수가 다른 표
  const prev = inputs.prevCounts ?? null;
  const prevDiffs = prev ? [...new Set([...Object.keys(prev), ...Object.keys(counts)])].sort(cmpStr)
    .map((t) => ({ table: t, prev: prev[t] ?? null, now: counts[t] ?? null }))
    .filter((x) => x.prev !== x.now)
    .map((x) => ({ ...x, diff: x.prev != null && x.now != null ? x.now - x.prev : null })) : null;
  const levelCounts = {};
  for (const v of levelOf.values()) levelCounts[v] = (levelCounts[v] ?? 0) + 1;
  // 확정본이 다룬 증분까지의 이야기는 모두 pass3, 그 뒤 증분의 새 이야기만 예외
  const levelExpect = [...levelOf].filter(([t]) => !pendingTitles.has(t)).every(([, v]) => v === 'pass3');
  // 4번: 여러 이야기에 걸친 이름만 있는 끝점(이름 열쇠별). 손 연결로 대상에 이은 것은 뺀다
  const byVk = new Map();
  for (const o of freeOcc) { if (!byVk.has(o.vk)) byVk.set(o.vk, []); byVk.get(o.vk).push(o); }
  const nodeName = (k) => nodes.get(k)?.name ?? k;
  const dById = liveD;
  const multiTitle = [];
  for (const [vk, occ] of byVk) {
    const titles = [...new Set(occ.flatMap((o) => (nodes.get(o.key)?.scope === 'global' ? o.titles : nodes.get(o.key)?.scope_titles ?? o.titles)))].sort(byTitleOrder);
    if (titles.length < 2) continue;
    const links = [...new Set(occ.map((o) => o.link_id))].sort(cmpStr);
    const reps = links.slice(0, 2).map((id) => {
      const r = dById.get(id);
      const o = occ.find((x) => x.link_id === id);
      const other = o.side === 'subject' ? r.target?.[0]?.name : o.side === 'target' ? r.subject?.[0]?.name : `${r.subject?.[0]?.name} → ${r.target?.[0]?.name}`;
      return { link_id: id, side: o.side, other: other ?? null, relation_type: r.relation_type };
    });
    const freq = new Map();
    for (const o of occ) freq.set(o.name, (freq.get(o.name) ?? 0) + 1);
    multiTitle.push({ name: [...freq].sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0]))[0][0], vk, forms: [...new Set(occ.map((o) => o.form))].sort(cmpStr), node_keys: [...new Set(occ.map((o) => o.key))].sort(cmpStr), title_count: titles.length, record_count: links.length, titles, examples: reps, global: globalSurfaces.has(vk) });
  }
  multiTitle.sort((a, b) => b.title_count - a.title_count || b.record_count - a.record_count || cmpStr(a.vk, b.vk));
  const unions = [...unionedBy].sort(([a], [b]) => cmpStr(a, b)).map(([key, ids]) => ({ node_key: key, name: nodeName(key), titles: nodes.get(key)?.scope_titles ?? [], link_ids: [...ids].sort(cmpStr) }));
  const surfForms = {};
  for (const o of surfOcc) if (o.side !== 'claimant') surfForms[o.form] = (surfForms[o.form] ?? 0) + 1;
  // 6번: 이름 하나가 여러 대상
  const vkNodes = new Map();
  for (const x of names.values()) { if (!vkNodes.has(x.name_vk)) vkNodes.set(x.name_vk, { names: new Set(), nodes: new Set() }); vkNodes.get(x.name_vk).names.add(x.name); vkNodes.get(x.name_vk).nodes.add(x.node_key); }
  const ambiguous = [...vkNodes].filter(([, v]) => v.nodes.size > 1).map(([vk, v]) => ({ vk, names: [...v.names].sort(cmpStr), node_count: v.nodes.size, nodes: [...v.nodes].sort(cmpStr) })).sort((a, b) => b.node_count - a.node_count || cmpStr(a.vk, b.vk));
  // 7번: 이름으로 닿을 수 없는 대상
  const named = new Set([...names.values()].map((x) => x.node_key));
  const unnamed = [...nodes.keys()].filter((k) => !named.has(k)).sort(cmpStr);
  const report = {
    schema_version: KG_SCHEMA_VERSION,
    content_hash: contentHash,
    counts,
    input_counts: inputCounts,
    prev_count_diffs: prevDiffs,
    excluded: excluded.map((x) => ({ ...x })).sort((a, b) => cmpStr(`${a.kind}|${a.link_id}`, `${b.kind}|${b.link_id}`)),
    quote_check: quoteStats,
    graph_levels: { counts: levelCounts, not_pass3: corpus.titles.filter((t) => levelOf.get(t.title_id) !== 'pass3').map((t) => ({ title_id: t.title_id, level: levelOf.get(t.title_id), why: levelWhy.get(t.title_id) ?? null })), matches_expectation: levelExpect, base_increment: inputs.pass3BaseIncrement, pending_titles: [...pendingTitles].sort(byTitleOrder) },
    surfaces: { endpoint_forms: surfForms, endpoints: surfOcc.filter((o) => o.side !== 'claimant').length, claimants: surfOcc.filter((o) => o.side === 'claimant').length, linked: linkedOcc.length, nodes: surfByKey.size, multi_title: multiTitle, unions, global_surfaces: [...globalSurfaces].sort(cmpStr) },
    provisional: [...provByKey].sort(([a], [b]) => cmpStr(a, b)).map(([key, occ]) => ({ node_key: key, name: occ[0].name, title_id: occ[0].title_id, link_ids: occ.map((o) => o.link_id).sort(cmpStr) })),
    ambiguous_names: { count: ambiguous.length, top: ambiguous.slice(0, 30) },
    unnamed_nodes: unnamed,
    merged_labels: mergedLabels,
    scene_rules: { rules: rules.map((r) => ({ id: r.id, from: r.from, to: r.to, titles: r.titles, scenes: r.scope.size })), stats: ruleStats },
    hand_links: {
      rules: hand.map((h) => ({ id: h.id, kind: h.kind, surface: h.surface, to: h.to, scenes: h.scenes, titles: h.titles, appearances: h.stats.appearances, p1_fields: h.stats.p1_fields, a2_dropped: h.stats.a2_dropped,
        records: h.stats.records.size, link_ids: [...h.stats.records].sort(cmpStr), names: h.stats.names, names_existing: h.stats.names_existing, vanished_keys: [...h.stats.vanished].sort(cmpStr) })).concat(
        newNodes.map((x) => ({ id: x.id, kind: 'new_nodes', surface: x.name, to: x.node_key, scenes: [], titles: x.titles, names: x.stats.names, used_by_rules: x.stats.used_by_rules, rows: x.stats.rows, vanished_keys: [] })),
        unkLinks.map((h) => ({ id: h.id, kind: 'unknown_links', surface: '???', to: h.to, scenes: [], titles: [], items: h.items, p1_items: h.stats.items, vanished_keys: [] })),
        claimDrops.map((x) => ({ id: x.id, kind: 'claimant_drops', surface: '주장자', to: x.drop.join(', '), scenes: [], titles: [], link_id: x.link_id, drop: x.drop, kept: x.kept, why: x.why, vanished_keys: [] })),
        hookAns.map((x) => ({ id: x.id, kind: 'hook_answers', surface: x.item_id, to: x.end_key, scenes: [], titles: [], link_id: x.link_id, confidence: x.confidence, remaining: x.remaining !== null, vanished_keys: [] })),
      ),
      self_loops: linkSelfLoops.sort((a, b) => cmpStr(a.link_id, b.link_id)),
    },
    hook_clusters: { mode: hookMode, modes: Object.fromEntries(HOOK_MODES.map((m) => [m, clusterModes[m].summary])) },
    p1_resolution: resolveStats,
    same_scene_reveal_conflicts: revealConflicts,
    alternatives: { by_kind: altCount, unknown: altUnknown },
    public_diff: inputs.publicDiff ?? { status: '미구현', note: '입력에 없음', scenes: [] },
    check_warnings: inputs.checkWarnings ?? {},
    p1_unregistered_scenes: p1Unregistered,
    scoped_aliases: scopedAliasStats,
    notes,
  };
  return { errors, warnings, counts, contentHash, report };
};

/** 표별 크기(바이트). dbstat이 없으면 null */
export const tableSizesOf = (dbPath) => {
  const db = openDb(dbPath, { readOnly: true });
  try {
    const out = {};
    for (const r of db.all("SELECT d.name AS name, sum(d.pgsize) AS bytes, m.tbl_name AS tbl FROM dbstat d LEFT JOIN sqlite_master m ON m.name = d.name GROUP BY d.name")) {
      const t = /^(fts_lines|fts_items)_/.test(r.name) ? r.name.replace(/_(data|idx|content|docsize|config)$/, '') : r.tbl ?? r.name;
      out[t] = (out[t] ?? 0) + r.bytes;
    }
    return out;
  } catch {
    return null;
  } finally {
    db.close();
  }
};

// ---------------------------------------------------------------------------
// write: 검사를 통과한 build 파일로 갈아 끼우기

export const writeGraph = ({ kgDir = KG_DIR, now = new Date() } = {}) => {
  const buildDir = path.join(kgDir, 'build');
  const reportPath = path.join(buildDir, 'report.json');
  const built = path.join(buildDir, DB_NAME);
  if (!fs.existsSync(reportPath) || !fs.existsSync(built)) throw new Error('build 결과가 없다(build를 먼저 한다)');
  const report = readJson(reportPath);
  if ((report.errors ?? []).length) throw new Error(`build 보고서에 오류 ${report.errors.length}건이 있어 갈아 끼우지 않는다`);
  const hash = contentHashOf(built);
  if (hash !== report.content_hash) throw new Error('build 파일의 내용 해시가 보고서와 다르다(build를 다시 한다)');
  const counts = tableCountsOf(built);
  const target = path.join(kgDir, DB_NAME);
  fs.renameSync(built, target);
  const manifest = {
    schema_version: KG_SCHEMA_VERSION,
    generated_at: now.toISOString(),
    inputs: report.inputs ?? {},
    content_hash: hash,
    counts,
    gates: report.gates ?? [],
  };
  fs.writeFileSync(path.join(kgDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);
  return manifest;
};

const INTERNAL_ID_RE = /^(char2?|squad|org)_/;
/** 이름 칸(관계 두 끝·주장자·정체 대상)에 남은 내부 ID 꼴(PASS4_VERIFY3 7.2) */
export const internalIdNames = (db) => [
  ...db.all('SELECT link_id AS id, subject_name AS name FROM relations ORDER BY link_id').map((r) => ({ col: 'relations.subject_name', ...r })),
  ...db.all('SELECT link_id AS id, target_name AS name FROM relations ORDER BY link_id').map((r) => ({ col: 'relations.target_name', ...r })),
  ...db.all("SELECT link_id || '#' || seq AS id, name FROM relation_claimants ORDER BY link_id, seq").map((r) => ({ col: 'relation_claimants.name', ...r })),
  ...db.all('SELECT link_id AS id, target_name AS name FROM identities ORDER BY link_id').map((r) => ({ col: 'identities.target_name', ...r })),
].filter((x) => typeof x.name === 'string' && INTERNAL_ID_RE.test(x.name));

/** check: 지금 쓰는 파일이 manifest.json과 맞는지, 입력이 그 뒤 바뀌었는지 */
export const checkGraph = ({ kgDir = KG_DIR, currentInputs = null } = {}) => {
  const errors = [];
  const warnings = [];
  const dbPath = path.join(kgDir, DB_NAME);
  const manPath = path.join(kgDir, 'manifest.json');
  if (!fs.existsSync(dbPath)) return { errors: [{ code: 'MISSING', msg: `${DB_NAME}이 없다(write를 먼저 한다)` }], warnings };
  if (!fs.existsSync(manPath)) return { errors: [{ code: 'MISSING', msg: 'manifest.json이 없다' }], warnings };
  const man = readJson(manPath);
  const hash = contentHashOf(dbPath);
  if (hash !== man.content_hash) errors.push({ code: 'HASH', msg: '내용 해시가 manifest.json과 다르다' });
  const counts = tableCountsOf(dbPath);
  for (const [t, nRows] of Object.entries(man.counts ?? {})) if (counts[t] !== nRows) errors.push({ code: 'COUNT', msg: `${t}: 행 수 ${counts[t]} ≠ manifest ${nRows}` });
  const db = openDb(dbPath, { readOnly: true });
  const metaInputs = JSON.parse(db.get("SELECT value FROM meta WHERE key = 'inputs'")?.value ?? '{}');
  for (const x of internalIdNames(db)) errors.push({ code: 'ID_NAME', msg: `${x.col} ${x.id}: 이름 칸에 내부 ID가 남았다(${x.name})` });
  db.close();
  if (currentInputs) {
    const changed = Object.keys({ ...metaInputs, ...currentInputs }).filter((k) => metaInputs[k] !== currentInputs[k]).sort(cmpStr);
    if (changed.length) warnings.push({ code: 'STALE', msg: `입력이 구운 뒤 바뀌었다(다시 구워야 함): ${changed.join(', ')}` });
  }
  return { errors, warnings, hash, counts };
};
