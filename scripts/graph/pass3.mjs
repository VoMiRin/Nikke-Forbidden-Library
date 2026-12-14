// Pass 3(원문 1:1 의미 검증) 도구 (설계: docs/graphrag/GRAPH_RAG_PASS3_DESIGN.md, 2026-12-07 승인)
// - 대상: D 관계 기록 전수, C 긍정·보류 연결, B 정체·보류 연결(설계 2.1절 U1)
// - 판정 단위 = 기록 1개. 묶음은 D는 쌍 우선 + prev_link_ids 사슬 컴포넌트를 자르지 않는다(2.2절 U4)
// - 우선순위 1 → 2 → 3(2.1절 U3). 묶음마다 순위가 하나다
// - GPT 출력은 산문 칸이 없다. 모든 문자열 칸은 열거형·참조 키·원문 인용·rationale 부분 문자열이고 이 파일이 기계로 본다
// - 이 파일은 묶음·검증·현황만 한다. codex exec 실행은 pass3-codex-runner.mjs
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GRAPH_DATA_DIR, ROOT_DIR, normalizeWhitespaceOnly, writeJsonAtomic } from './lib.mjs';
import { SceneStore, checkQuote, isNonEmptyString, loadByTitle, readJsonIfExists, relPath } from './pass2-lib.mjs';
import {
  CONTEXT_SCOPES,
  ORDER_BASES,
  PROGRESSIONS,
  RELATION_TYPES,
  TEMPORAL_ANCHORS,
  mergeRanges,
  parseCsv,
  timelineOfScenes,
} from './pass2-d.mjs';

const __filename = fileURLToPath(import.meta.url);
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const pad = (n, w = 3) => String(n).padStart(w, '0');
const lineTag = (n) => `L${pad(n, 4)}`;

export const PASS3_BUNDLE_SCHEMA_VERSION = 'pass3-bundle-0.1.0';
export const PASS3_SHARD_SCHEMA_VERSION = 'pass3-shard-0.3.0';
export const MAX_EVIDENCE_ADDITIONS = 3;
export const MAX_RECORDS = 30;
export const MAX_CHARS = 30000;
export const DEFAULT_RADIUS = 5;
export const DEFAULT_SHORT_FULL = 0; // 0이면 짧은 장면 전체 수록을 하지 않는다(설정 ②에서 60)

export const PASS3_DIR = path.join(GRAPH_DATA_DIR, 'pass3');
export const RULES_PATH = path.join(ROOT_DIR, 'docs', 'graphrag', 'GRAPH_RAG_PASS3_RULES.md');
export const SCHEMA_PATH = path.join(ROOT_DIR, 'scripts', 'graph', 'pass3-shard.schema.json');
const D_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'd', 'merged', 'D_relations.json');
const C_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'c', 'merged', 'C_candidates.json');
const B_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'merged', 'B_candidates_a2.json');
const WORLD_HISTORY_PATH = path.join(GRAPH_DATA_DIR, 'world_history_order.csv');
const AUDIT_DIRS = { D: path.join(GRAPH_DATA_DIR, 'pass2', 'd', 'audit'), C: path.join(GRAPH_DATA_DIR, 'pass2', 'c', 'audit'), B: path.join(GRAPH_DATA_DIR, 'pass2', 'audit') };

export const RUN_RE = /^[a-z0-9][a-z0-9-]*$/;
// pass: 같은 묶음의 독립 판정 회차(1 또는 2). 묶음·계획은 함께 쓰고 판정 결과만 따로 둔다.
export const PASSES = [1, 2];
export const pathsOf = (run, pass = 1) => {
  if (!PASSES.includes(pass)) throw new Error(`--pass는 ${PASSES.join('·')} 중 하나다`);
  const root = path.join(PASS3_DIR, run);
  const sfx = pass === 1 ? '' : `_p${pass}`;
  return {
    root,
    pass,
    plan: path.join(root, 'plan.json'),
    bundles: path.join(root, 'bundles'),
    shards: path.join(root, `shards${sfx}`),
    stamps: path.join(root, `stamps${sfx}`),
    raw: path.join(root, `raw${sfx}`),
    runLog: path.join(root, `run_log${sfx}.jsonl`),
    validationLog: path.join(root, `validation_log${sfx}.jsonl`),
    compare: path.join(root, 'compare.json'),
  };
};

// ---------------------------------------------------------------------------
// 열거형(설계 5.2절)

export const VERDICTS = ['CONFIRMED', 'NEEDS_FIX', 'RETRACT', 'UNDECIDED'];
export const EVIDENCE_TIERS = ['EXTRACTED', 'INFERRED', 'AMBIGUOUS'];
export const ISSUE_FIELDS = [
  'supporting_evidence', 'rationale', 'subject', 'target', 'bidirectional', 'roles', 'relation_type', 'epistemic_status',
  'claimants', 'context_scope', 'temporal_anchor', 'anchor', 'progression', 'prev_link_ids', 'order_basis', 'confidence',
  'reveals_identity', 'link_verdict', 'record_whole',
];
export const RATIONALE_ACTIONS = ['NONE', 'KEEP', 'REWRITE_REQUIRED'];
export const ISSUE_CODES = [
  'EVIDENCE_NOT_SUPPORT', 'RATIONALE_OVERREACH', 'QUOTE_CONTEXT_DISTORTED', 'PRIOR_KNOWLEDGE_AS_EVIDENCE',
  'WRONG_SUBJECT', 'WRONG_TARGET', 'DIRECTION_REVERSED', 'BIDIRECTIONAL_WRONG', 'ROLES_REVERSED',
  'WRONG_RELATION_TYPE', 'NOT_A_REVEAL', 'CLUE_TO_CLUE_ONLY', 'FALSE_IDENTITY_REVEAL', 'NON_RELATION_ONE_OFF_EVENT',
  'CLAIM_AS_ESTABLISHED', 'DECLARATION_AS_ESTABLISHED', 'WRONG_CLAIMANT',
  'WRONG_CONTEXT_SCOPE', 'EXCLUSIVE_BRANCH_MIXED', 'ROLEPLAY_LINKED_TO_CANON', 'PAST_AS_PRESENT', 'PRESENT_AS_PAST', 'ANCHOR_INVALID',
  'FALSE_CHANGE', 'SAME_STATE_SPLIT', 'ORDER_BASIS_UNSUPPORTED', 'RELEASE_DATE_USED_AS_ORDER', 'TIMELINE_CONFLICT_UNRECORDED',
  'PREV_LINK_RETRACTED', 'CHAIN_MISLINKED',
  'CONFIDENCE_TOO_HIGH',
];
// rationale_quote가 필수인 코드(설계 R3)
export const RATIONALE_CODES = new Set(['RATIONALE_OVERREACH', 'QUOTE_CONTEXT_DISTORTED', 'PRIOR_KNOWLEDGE_AS_EVIDENCE']);
export const UPGRADE_FLAG_CODES = ['ESTABLISHED_DOWNGRADED', 'CONFIDENCE_TOO_LOW'];
const CONF_RANK = { '유력한 해석': 0, '가능성': 1, '판단 보류': 2 };
const CHANGE_PROGRESSIONS = new Set(['changes_from', 'contradicts', 'reinterprets']);

// ---------------------------------------------------------------------------
// 출력 스키마(Strict JSON Schema: 모든 속성 required, additionalProperties false, 빈 값은 null)

const nullable = (schema) => ({ anyOf: [schema, { type: 'null' }] });
const str = { type: 'string' };
const int = { type: 'integer' };
const strictObj = (properties) => ({ type: 'object', additionalProperties: false, required: Object.keys(properties), properties });
const enumOf = (values) => ({ type: 'string', enum: values });
const LINE_REF = strictObj({ scene_id: str, line_start: int, line_end: int, quote: str });
const lineRefs = { type: 'array', items: LINE_REF };

export const shardSchema = () => strictObj({
  schema_version: enumOf([PASS3_SHARD_SCHEMA_VERSION]),
  bundle_id: str,
  kind: enumOf(['D', 'C', 'B']),
  verdicts: {
    type: 'array',
    items: strictObj({
      link_id: str,
      verdict: enumOf(VERDICTS),
      evidence_tier: enumOf(EVIDENCE_TIERS),
      issues: {
        type: 'array',
        items: strictObj({
          field: enumOf(ISSUE_FIELDS),
          code: enumOf(ISSUE_CODES),
          rationale_action: enumOf(RATIONALE_ACTIONS),
          rationale_quote: nullable(str),
          line_refs: lineRefs,
        }),
      },
      proposed: nullable(strictObj({
        subject_ref: nullable(str),
        target_ref: nullable(str),
        bidirectional: nullable({ type: 'boolean' }),
        roles: nullable(strictObj({ clue: enumOf(['subject', 'target']), reveal: enumOf(['subject', 'target']) })),
        relation_type: nullable(enumOf([...RELATION_TYPES])),
        epistemic_status: nullable(enumOf(['claimed'])),
        claimants_refs: nullable({ type: 'array', items: str }),
        context_scope: nullable(enumOf([...CONTEXT_SCOPES])),
        temporal_anchor: nullable(enumOf([...TEMPORAL_ANCHORS])),
        clear_anchor: { type: 'boolean' },
        anchor: nullable(strictObj({ kind: enumOf(['timeline', 'script']), scene_id: nullable(str), evidence: lineRefs })),
        progression: nullable(enumOf([...PROGRESSIONS])),
        prev_link_ids: nullable({ type: 'array', items: str }),
        order_basis: nullable(enumOf([...ORDER_BASES])),
        confidence: nullable(enumOf(['가능성', '판단 보류'])),
        link_verdict: nullable(enumOf(['판단 보류'])),
        drop_supporting_indices: { type: 'array', items: int },
        add_supporting_evidence: lineRefs,
        drop_reveal_indices: { type: 'array', items: int },
      })),
      evidence_additions: lineRefs,
      added_contradicting_evidence: lineRefs,
      alternative_candidates: { type: 'array', items: strictObj({ candidate_ref: str, line_refs: lineRefs }) },
      upgrade_flags: { type: 'array', items: strictObj({ code: enumOf(UPGRADE_FLAG_CODES), line_refs: lineRefs }) },
    }),
  },
});

// ---------------------------------------------------------------------------
// 입력

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

export const refKey = (r) => {
  if (!r) return null;
  if (r.ref === 'entity') return `entity:${r.entity_id}`;
  if (r.ref === 'term') return `term:${r.term_key}`;
  if (r.ref === 'surface') return `surface:${r.name}`;
  if (r.ref === 'item') return `item:${r.item_id}`;
  if (r.ref === 'lines') return `lines:${r.scene_id}:${r.line_start}-${r.line_end}`;
  return null;
};
const refName = (r) => r.name ?? r.item_id ?? (r.ref === 'lines' ? `${r.scene_id} L${r.line_start}-${r.line_end}` : null);

/** Pass 2 감사 입력에 한 번이라도 들어간 link_id(설계 2.1절 근거 수치) */
export const auditedLinkIds = (dir) => {
  const out = new Set();
  const walk = (d) => {
    if (!fs.existsSync(d)) return;
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) walk(p);
      else if (/_input.*\.json$/.test(f.name)) {
        let doc;
        try { doc = readJson(p); } catch { continue; }
        for (const it of doc.items ?? []) for (const l of it.links ?? []) if (l?.link_id) out.add(l.link_id);
      }
    }
  };
  walk(dir);
  return out;
};

/** item_id → { item, scene_id, field } (C·B 참조 항목) */
export const itemIndexOf = (byTitle) => {
  const out = new Map();
  const visit = (v, sceneId, field, depth) => {
    if (!v || typeof v !== 'object' || depth > 3) return;
    if (Array.isArray(v)) { for (const x of v) visit(x, sceneId, field, depth + 1); return; }
    if (typeof v.item_id === 'string' && !out.has(v.item_id)) out.set(v.item_id, { item: v, scene_id: sceneId, field });
    for (const [k, x] of Object.entries(v)) if (x && typeof x === 'object') visit(x, sceneId, field ?? k, depth + 1);
  };
  for (const doc of byTitle.values()) for (const s of doc.scenes) for (const [k, v] of Object.entries(s)) if (v && typeof v === 'object') visit(v, s.scene_id, k, 0);
  return out;
};

/** 장면 등장 엔티티(참여자 목록의 entity_id). 끝점·화자 교정 후보 */
const sceneEntitiesOf = (byTitle) => {
  const out = new Map();
  for (const doc of byTitle.values()) for (const s of doc.scenes) {
    const keys = new Map();
    const visit = (v, depth) => {
      if (!v || typeof v !== 'object' || depth > 3) return;
      if (Array.isArray(v)) { for (const x of v) visit(x, depth + 1); return; }
      if (typeof v.entity_id === 'string' && v.entity_id) keys.set(`entity:${v.entity_id}`, v.speaker_label ?? v.name ?? v.entity_id);
      for (const x of Object.values(v)) if (x && typeof x === 'object') visit(x, depth + 1);
    };
    visit(s.participants, 0);
    out.set(s.scene_id, keys);
  }
  return out;
};

export const loadInputs = () => {
  const store = new SceneStore();
  const byTitle = loadByTitle();
  const timeline = timelineOfScenes(parseCsv(fs.readFileSync(WORLD_HISTORY_PATH, 'utf8')), store);
  return {
    store,
    byTitle,
    timeline,
    items: itemIndexOf(byTitle),
    sceneEntities: sceneEntitiesOf(byTitle),
    D: readJson(D_PATH).relations,
    C: readJson(C_PATH).links,
    B: readJson(B_PATH).links,
    audited: { D: auditedLinkIds(AUDIT_DIRS.D), C: auditedLinkIds(AUDIT_DIRS.C), B: auditedLinkIds(AUDIT_DIRS.B) },
    sources: {
      D: sha256(fs.readFileSync(D_PATH, 'utf8')),
      C: sha256(fs.readFileSync(C_PATH, 'utf8')),
      B: sha256(fs.readFileSync(B_PATH, 'utf8')),
    },
  };
};

// ---------------------------------------------------------------------------
// 대상과 우선순위(설계 2.1절 U1·U3)

export const populationOf = (inputs) => ({
  D: inputs.D,
  C: inputs.C.filter((l) => l.verdict === '같은 대상' || l.verdict === '판단 보류'),
  B: inputs.B.filter((l) => l.verdict === '정체 후보 있음' || l.verdict === '판단 보류'),
});

const titleOfScene = (store, sid) => store.meta(sid)?.title_id ?? null;

export const tierOf = (kind, r, inputs) => {
  if (kind === 'D') {
    if (r.confidence !== '유력한 해석' || CHANGE_PROGRESSIONS.has(r.progression) || r.anchor || r.context_scope !== 'canon') return 1;
    if (r.epistemic_status === 'established' || (r.timeline_info ?? []).length) return 2;
    return 3;
  }
  if (kind === 'C') {
    if (r.confidence !== '유력한 해석') return 1;
    const titles = new Set((r.evidence_scenes ?? []).map((s) => titleOfScene(inputs.store, s)));
    if (titles.size > 1 && !inputs.audited.C.has(r.link_id)) return 2;
    return 3;
  }
  if (r.confidence !== '유력한 해석' || !inputs.audited.B.has(r.link_id)) return 1;
  return 3;
};

/** 근거 줄 범위: [scene_id, a, b]. 지지·반박·anchor 근거와 C·B 참조 항목의 줄 */
export const rangesOf = (kind, r, inputs) => {
  const out = [];
  const ev = (e) => { if (e?.scene_id && Number.isInteger(e.line_start)) out.push([e.scene_id, e.line_start, e.line_end ?? e.line_start]); };
  (r.supporting_evidence ?? []).forEach(ev);
  (r.contradicting_evidence ?? []).forEach(ev);
  (r.anchor?.evidence ?? []).forEach(ev);
  if (kind !== 'D') {
    for (const ref of [...(r.subject ?? []), ...(r.target ?? [])]) {
      if (ref.ref === 'lines') out.push([ref.scene_id, ref.line_start, ref.line_end]);
      if (ref.ref === 'item') {
        const hit = inputs.items.get(ref.item_id);
        if (!hit) continue;
        const it = hit.item;
        if (Number.isInteger(it.line_start)) out.push([hit.scene_id, it.line_start, it.line_end ?? it.line_start]);
        else if (Number.isInteger(it.line)) out.push([hit.scene_id, it.line, it.line]);
      }
    }
  }
  return out.filter(([sid]) => inputs.store.has(sid));
};

// 장면별 줄 글자 수 누적(발췌 글자 수를 빠르게 센다)
const prefixCache = new Map();
const prefixOf = (store, sid) => {
  let p = prefixCache.get(sid);
  if (!p) {
    const lines = store.lines(sid);
    p = [0];
    for (let i = 1; i < lines.length; i++) p.push(p[i - 1] + lines[i].length + 9); // "[L0001] " + 줄바꿈
    prefixCache.set(sid, p);
  }
  return p;
};
const sceneSpans = (store, sid, ranges, radius, shortFull) => {
  const total = prefixOf(store, sid).length - 1;
  if (shortFull && total <= shortFull) return [[1, total]];
  return mergeRanges(ranges, radius, total);
};
const charsOfScenes = (store, byScene, radius, shortFull) => {
  let n = 0;
  for (const [sid, ranges] of byScene) {
    const p = prefixOf(store, sid);
    n += 80; // 머리줄
    for (const [a, b] of sceneSpans(store, sid, ranges, radius, shortFull)) n += p[b] - p[a - 1] + 4;
  }
  return n;
};

/** D 사슬 컴포넌트(prev_link_ids 무방향 연결 요소). 쌍을 넘지 않는다(설계 2.2절) */
export const chainComponents = (records) => {
  const parent = new Map(records.map((r) => [r.link_id, r.link_id]));
  const find = (x) => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
  for (const r of records) for (const p of r.prev_link_ids ?? []) if (parent.has(p)) parent.set(find(r.link_id), find(p));
  const groups = new Map();
  for (const r of records) {
    const k = find(r.link_id);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(r);
  }
  return [...groups.values()];
};

/** 묶음 채우기. units: [{ records, tier, sortKey, ranges }] → [{ tier, records, ranges }] */
export const packUnits = (units, store, { maxRecords = MAX_RECORDS, maxChars = MAX_CHARS, radius = DEFAULT_RADIUS, shortFull = DEFAULT_SHORT_FULL } = {}) => {
  const sorted = [...units].sort((a, b) => a.tier - b.tier || cmpStr(a.sortKey, b.sortKey));
  const bundles = [];
  let cur = null;
  for (const u of sorted) {
    const merged = cur ? new Map([...cur.byScene].map(([k, v]) => [k, [...v]])) : new Map();
    for (const [sid, a, b] of u.ranges) { if (!merged.has(sid)) merged.set(sid, []); merged.get(sid).push([a, b]); }
    const chars = charsOfScenes(store, merged, radius, shortFull);
    if (!cur || cur.tier !== u.tier || cur.records.length + u.records.length > maxRecords || (chars > maxChars && cur.records.length)) {
      const own = new Map();
      for (const [sid, a, b] of u.ranges) { if (!own.has(sid)) own.set(sid, []); own.get(sid).push([a, b]); }
      cur = { tier: u.tier, records: [...u.records], byScene: own, chars: charsOfScenes(store, own, radius, shortFull) };
      bundles.push(cur);
    } else {
      cur.records.push(...u.records);
      cur.byScene = merged;
      cur.chars = chars;
    }
  }
  return bundles;
};

export const unitsOf = (kind, records, inputs) => {
  const order = (r) => {
    const sids = (r.evidence_scenes ?? []).filter((s) => inputs.store.has(s));
    return sids.length ? Math.min(...sids.map((s) => inputs.store.sceneOrder.get(s))) : 1e9;
  };
  if (kind === 'D') {
    const byPair = new Map();
    for (const r of records) { if (!byPair.has(r.pair_key)) byPair.set(r.pair_key, []); byPair.get(r.pair_key).push(r); }
    const units = [];
    for (const [pk, rs] of byPair) {
      const pairOrder = Math.min(...rs.map(order));
      for (const comp of chainComponents(rs)) {
        const tier = Math.min(...comp.map((r) => tierOf('D', r, inputs)));
        comp.sort((a, b) => cmpStr(a.link_id, b.link_id));
        units.push({ records: comp, tier, sortKey: `${pad(pairOrder, 7)}|${pk}|${comp[0].link_id}`, ranges: comp.flatMap((r) => rangesOf('D', r, inputs)) });
      }
    }
    return units;
  }
  return records.map((r) => ({ records: [r], tier: tierOf(kind, r, inputs), sortKey: `${pad(order(r), 7)}|${r.link_id}`, ranges: rangesOf(kind, r, inputs) }));
};

// ---------------------------------------------------------------------------
// 묶음 파일(GPT 입력)

const viewEvidence = (list) => (list ?? []).map((e, i) => ({ i, scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end, ...(typeof e.reveals_identity === 'boolean' ? { reveals_identity: e.reveals_identity } : {}) }));
const viewRef = (r) => ({ key: refKey(r), name: refName(r) });

export const viewRecord = (kind, r, inputs) => {
  if (kind === 'D') {
    return {
      link_id: r.link_id,
      subject: viewRef(r.subject[0]),
      target: viewRef(r.target[0]),
      bidirectional: r.bidirectional,
      relation_type: r.relation_type,
      epistemic_status: r.epistemic_status,
      claimants: (r.claimants ?? []).map(refKey),
      context_scope: r.context_scope,
      temporal_anchor: r.temporal_anchor,
      anchor: r.anchor ? { kind: r.anchor.kind, scene_id: r.anchor.scene_id ?? null, evidence: viewEvidence(r.anchor.evidence) } : null,
      progression: r.progression,
      prev_link_ids: r.prev_link_ids ?? [],
      order_basis: r.order_basis,
      confidence: r.confidence,
      rationale: r.rationale,
      supporting_evidence: viewEvidence(r.supporting_evidence),
      contradicting_evidence: viewEvidence(r.contradicting_evidence),
    };
  }
  const itemView = (ref) => {
    if (ref.ref !== 'item') return viewRef(ref);
    const hit = inputs.items.get(ref.item_id);
    const it = hit?.item ?? {};
    return {
      key: refKey(ref),
      scene_id: hit?.scene_id ?? null,
      ...(it.keyword ? { keyword: it.keyword } : {}),
      ...(it.speaker_label ? { speaker_label: it.speaker_label } : {}),
      ...(ref.unknown_id ? { unknown_id: ref.unknown_id } : {}),
      line_start: it.line_start ?? it.line ?? null,
      line_end: it.line_end ?? it.line ?? null,
    };
  };
  const base = {
    link_id: r.link_id,
    subject: (r.subject ?? []).map(itemView),
    target: (r.target ?? []).map(itemView),
    link_verdict: r.verdict,
    confidence: r.confidence,
    rationale: r.rationale,
    supporting_evidence: viewEvidence(r.supporting_evidence),
    contradicting_evidence: viewEvidence(r.contradicting_evidence),
  };
  if (kind === 'C') return { ...base, roles: r.roles ?? null };
  return { ...base, alternatives: (r.alternatives ?? []).map((a) => ({ ...(a.entity_id ? { key: `entity:${a.entity_id}` } : {}), ...(a.name ? { name: a.name } : {}), ...(a.confidence ? { confidence: a.confidence } : {}) })) };
};

export const excerptText = (store, timeline, byScene, radius, shortFull) => {
  const scenes = [...byScene.keys()].sort((a, b) => store.sceneOrder.get(a) - store.sceneOrder.get(b));
  const parts = [];
  for (const sid of scenes) {
    const lines = store.lines(sid);
    const meta = store.meta(sid);
    const tl = timeline.get(sid);
    parts.push(`@@@ ${sid} | ${meta.title_id} | ${meta.sub_title ?? ''} | ${lines.length - 1}줄 | 이야기 안 ${meta.index_in_title + 1}번째${tl ? ` | 연표 ${tl.history_order}` : ''}`);
    for (const [a, b] of sceneSpans(store, sid, byScene.get(sid), radius, shortFull)) {
      for (let i = a; i <= b; i++) parts.push(`[${lineTag(i)}] ${lines[i]}`);
      parts.push('...');
    }
  }
  return `${parts.join('\n')}\n`;
};

export const makeBundle = ({ kind, bundleId, run, tier, records, inputs, radius, shortFull }) => {
  const byScene = new Map();
  for (const r of records) for (const [sid, a, b] of rangesOf(kind, r, inputs)) { if (!byScene.has(sid)) byScene.set(sid, []); byScene.get(sid).push([a, b]); }
  const allowed = new Map();
  const add = (k, name) => { if (k && !allowed.has(k)) allowed.set(k, name ?? null); };
  for (const r of records) {
    for (const ref of [...(r.subject ?? []), ...(r.target ?? []), ...(r.claimants ?? [])]) add(refKey(ref), refName(ref));
    for (const a of r.alternatives ?? []) if (a.entity_id) add(`entity:${a.entity_id}`, a.name);
  }
  for (const sid of byScene.keys()) for (const [k, name] of inputs.sceneEntities.get(sid) ?? []) add(k, name);
  const timeline = {};
  for (const sid of byScene.keys()) { const t = inputs.timeline.get(sid); if (t) timeline[sid] = t.history_order; }
  const excerpt = excerptText(inputs.store, inputs.timeline, byScene, radius, shortFull);
  const bundle = {
    schema_version: PASS3_BUNDLE_SCHEMA_VERSION,
    bundle_id: bundleId,
    kind,
    run,
    tier,
    radius,
    short_full: shortFull,
    records: records.map((r) => viewRecord(kind, r, inputs)),
    allowed_refs: [...allowed].map(([key, name]) => ({ key, name })).sort((a, b) => cmpStr(a.key, b.key)),
    timeline,
  };
  return { bundle, excerpt };
};

/** 묶음 JSON: 칸마다 한 줄, records·allowed_refs는 항목마다 한 줄(읽는 토큰을 줄인다) */
export const stringifyBundle = (bundle) => {
  const lines = ['{'];
  const entries = Object.entries(bundle).filter(([, v]) => v !== undefined);
  entries.forEach(([k, v], i) => {
    const comma = i < entries.length - 1 ? ',' : '';
    if (Array.isArray(v) && (k === 'records' || k === 'allowed_refs')) {
      lines.push(`"${k}": [`);
      v.forEach((x, j) => lines.push(`${JSON.stringify(x)}${j < v.length - 1 ? ',' : ''}`));
      lines.push(`]${comma}`);
    } else lines.push(`"${k}": ${JSON.stringify(v)}${comma}`);
  });
  lines.push('}');
  return `${lines.join('\n')}\n`;
};

const writeBundleFiles = (P, { bundle, excerpt }) => {
  fs.mkdirSync(P.bundles, { recursive: true });
  const jsonPath = path.join(P.bundles, `${bundle.bundle_id}.json`);
  const txtPath = path.join(P.bundles, `${bundle.bundle_id}.excerpts.txt`);
  fs.writeFileSync(jsonPath, stringifyBundle(bundle));
  fs.writeFileSync(txtPath, excerpt);
  return { input: relPath(jsonPath), excerpts: relPath(txtPath), input_chars: fs.statSync(jsonPath).size, excerpt_chars: excerpt.length };
};

export const buildAll = ({ inputs, run, limits }) => {
  const pop = populationOf(inputs);
  const bundles = [];
  for (const kind of ['D', 'C', 'B']) {
    const packed = packUnits(unitsOf(kind, pop[kind], inputs), inputs.store, limits);
    packed.forEach((b, i) => bundles.push({ bundle_id: `P3_${kind}__${pad(i + 1)}`, kind, tier: b.tier, link_ids: b.records.map((r) => r.link_id), est_chars: b.chars }));
  }
  return {
    schema_version: 'pass3-plan-0.1.0',
    run,
    generated_at: new Date().toISOString(),
    limits,
    sources_sha256: inputs.sources,
    population: Object.fromEntries(Object.entries(pop).map(([k, v]) => [k, v.length])),
    tiers: Object.fromEntries(['D', 'C', 'B'].map((k) => [k, [1, 2, 3].map((t) => bundles.filter((b) => b.kind === k && b.tier === t).reduce((n, b) => n + b.link_ids.length, 0))])),
    bundles,
  };
};

// ---------------------------------------------------------------------------
// 증분 묶음(증분 도구 1 지시서 5절): 가르기(carry.json)의 새로 판정 목록만 본 실행과 같은 법으로 묶는다

export const incrementBundleId = (incNo, kind, i) => `P3I${incNo}_${kind}__${pad(i)}`;

/** judge: { D: Set, C: Set, B: Set }(새로 판정할 link_id). 순위는 모두 1. D 사슬 무리가 통째가 아니면 멈춘다 */
export const buildIncrementPlan = ({ inputs, run, limits, judge, increment, incNo, carrySha = null }) => {
  const pop = populationOf(inputs);
  const chosen = {};
  for (const kind of ['D', 'C', 'B']) {
    const want = judge[kind] ?? new Set();
    chosen[kind] = pop[kind].filter((r) => want.has(r.link_id));
    if (chosen[kind].length !== want.size) {
      const have = new Set(chosen[kind].map((r) => r.link_id));
      const miss = [...want].filter((id) => !have.has(id));
      throw new Error(`${kind} 새로 판정 기록 ${miss.length}건이 지금 Pass 2 범위에 없다(carry를 다시 한다): ${miss.slice(0, 5).join(', ')}`);
    }
  }
  const broken = [];
  for (const comp of chainComponents(inputs.D)) {
    const inJ = comp.filter((r) => judge.D?.has(r.link_id)).length;
    if (inJ && inJ !== comp.length) broken.push(comp.map((r) => r.link_id).sort(cmpStr).join(','));
  }
  if (broken.length) throw new Error(`D 사슬 무리가 통째로 들지 않았다 ${broken.length}건: ${broken.slice(0, 3).join(' | ')}`);
  const bundles = [];
  for (const kind of ['D', 'C', 'B']) {
    const units = unitsOf(kind, chosen[kind], inputs).map((u) => ({ ...u, tier: 1 }));
    const packed = packUnits(units, inputs.store, limits);
    packed.forEach((b, i) => bundles.push({ bundle_id: incrementBundleId(incNo, kind, i + 1), kind, tier: 1, link_ids: b.records.map((r) => r.link_id), est_chars: b.chars }));
  }
  return {
    schema_version: 'pass3-plan-0.1.0',
    run,
    increment,
    generated_at: new Date().toISOString(),
    limits,
    carry_sha256: carrySha,
    sources_sha256: inputs.sources,
    population: Object.fromEntries(Object.entries(chosen).map(([k, v]) => [k, v.length])),
    tiers: Object.fromEntries(['D', 'C', 'B'].map((k) => [k, [1, 2, 3].map((t) => bundles.filter((b) => b.kind === k && b.tier === t).reduce((n, b) => n + b.link_ids.length, 0))])),
    bundles,
  };
};

const recordsByKind = (inputs) => {
  const pop = populationOf(inputs);
  return { D: new Map(pop.D.map((r) => [r.link_id, r])), C: new Map(pop.C.map((r) => [r.link_id, r])), B: new Map(pop.B.map((r) => [r.link_id, r])) };
};

export const materialize = ({ P, plan, ids, inputs, run, radius, shortFull }) => {
  const byKind = recordsByKind(inputs);
  const out = [];
  for (const id of ids) {
    const pb = plan.bundles.find((b) => b.bundle_id === id);
    if (!pb) throw new Error(`계획에 없는 묶음 ${id}`);
    const records = pb.link_ids.map((l) => byKind[pb.kind].get(l));
    if (records.some((r) => !r)) throw new Error(`${id}: Pass 2 병합본에 없는 기록이 있다(입력이 바뀌었으면 build --all을 다시 한다)`);
    const files = writeBundleFiles(P, makeBundle({ kind: pb.kind, bundleId: id, run, tier: pb.tier, records, inputs, radius, shortFull }));
    out.push({ ...pb, ...files, radius, short_full: shortFull, output: relPath(path.join(P.shards, `${id}.json`)) });
  }
  return out;
};

// ---------------------------------------------------------------------------
// 검증(설계 4.2절)

const loadBundle = (P, id) => readJson(path.join(P.bundles, `${id}.json`));
export const shardPath = (P, id) => path.join(P.shards, `${id}.json`);
export const stampPath = (P, id) => path.join(P.stamps, `${id}.json`);

/** NEEDS_FIX 제안 칸 ↔ issues[].field */
const SLOT_OF_FIELD = {
  subject: ['subject_ref'],
  target: ['target_ref'],
  bidirectional: ['bidirectional'],
  roles: ['roles'],
  relation_type: ['relation_type'],
  epistemic_status: ['epistemic_status'],
  claimants: ['claimants_refs'],
  context_scope: ['context_scope'],
  temporal_anchor: ['temporal_anchor'],
  anchor: ['anchor', 'clear_anchor'],
  progression: ['progression'],
  prev_link_ids: ['prev_link_ids'],
  order_basis: ['order_basis'],
  confidence: ['confidence'],
  link_verdict: ['link_verdict'],
  supporting_evidence: ['drop_supporting_indices', 'add_supporting_evidence'],
  reveals_identity: ['drop_reveal_indices'],
};
const slotSet = (prop, slot) => {
  const v = prop?.[slot];
  if (slot === 'clear_anchor') return v === true;
  if (Array.isArray(v) && ['drop_supporting_indices', 'add_supporting_evidence', 'drop_reveal_indices'].includes(slot)) return v.length > 0;
  return v !== null && v !== undefined;
};
const FIELDS_BY_KIND = {
  D: new Set(['supporting_evidence', 'rationale', 'subject', 'target', 'bidirectional', 'relation_type', 'epistemic_status', 'claimants', 'context_scope', 'temporal_anchor', 'anchor', 'progression', 'prev_link_ids', 'order_basis', 'confidence', 'record_whole']),
  C: new Set(['supporting_evidence', 'rationale', 'subject', 'target', 'roles', 'confidence', 'link_verdict', 'record_whole']),
  B: new Set(['supporting_evidence', 'rationale', 'subject', 'target', 'confidence', 'link_verdict', 'reveals_identity', 'record_whole']),
};

/**
 * 판정 하나의 수정 경로(설계 2.3절 R2). A: 낮추는·좁히는 수정(기계 반영), B: 구조 변경(Carbon 재판정 + Neon 전수)
 * chainClear: 같은 묶음 앞 기록 철회에 따른 사슬 정리면 A
 */
export const fixRouteOf = (orig, prop, { chainClear = false } = {}) => {
  if (!prop) return null;
  if (prop.subject_ref || prop.target_ref || prop.roles || prop.relation_type) return 'B';
  if (prop.bidirectional === true && orig.bidirectional === false) return 'B';
  if ((prop.progression || prop.prev_link_ids) && !chainClear) return 'B';
  if (prop.order_basis && ['script', 'official_timeline'].includes(prop.order_basis)) return 'B';
  return 'A';
};

const applyD = (orig, prop) => {
  const r = {
    epistemic_status: prop.epistemic_status ?? orig.epistemic_status,
    claimants: prop.claimants_refs ?? (orig.claimants ?? []).map(refKey),
    progression: prop.progression ?? orig.progression,
    prev_link_ids: prop.prev_link_ids ?? orig.prev_link_ids ?? [],
    order_basis: prop.order_basis ?? orig.order_basis,
    anchor: prop.clear_anchor ? null : (prop.anchor ?? orig.anchor),
    temporal_anchor: prop.temporal_anchor ?? orig.temporal_anchor,
  };
  return r;
};

// retractedOutside: 이 묶음 밖에서 철회가 정해진 기록(재판정 때 두 GPT 판정이 함께 철회한 앞 기록 등). 사슬 정리 검사에 함께 쓴다
export const validateShard = ({ bundle, shard, origById, store, retractedOutside = new Set() }) => {
  const errors = [];
  const warnings = [];
  const err = (code, where, msg) => errors.push({ code, where, msg });
  const warn = (code, where, msg) => warnings.push({ code, where, msg });
  if (!shard || typeof shard !== 'object') { err('SCHEMA', '$', '샤드가 JSON 객체가 아니다'); return { errors, warnings, routes: {} }; }
  if (shard.schema_version !== PASS3_SHARD_SCHEMA_VERSION) err('SCHEMA', 'schema_version', `${PASS3_SHARD_SCHEMA_VERSION}이어야 한다`);
  if (shard.bundle_id !== bundle.bundle_id) err('SCHEMA', 'bundle_id', `묶음 ID가 ${bundle.bundle_id}가 아니다`);
  if (shard.kind !== bundle.kind) err('SCHEMA', 'kind', `kind가 ${bundle.kind}가 아니다`);
  const kind = bundle.kind;
  const allowed = new Set(bundle.allowed_refs.map((a) => a.key));
  const inBundle = new Set(bundle.records.map((r) => r.link_id));
  const verdicts = Array.isArray(shard.verdicts) ? shard.verdicts : [];
  if (!Array.isArray(shard.verdicts)) err('SCHEMA', 'verdicts', '배열이어야 한다');

  const seen = new Map();
  verdicts.forEach((v, i) => {
    if (!inBundle.has(v?.link_id)) err('EXTRA_RECORD', `verdicts[${i}].link_id`, `묶음에 없는 기록 ${v?.link_id}`);
    else if (seen.has(v.link_id)) err('EXTRA_RECORD', `verdicts[${i}].link_id`, `${v.link_id}를 두 번 판정했다`);
    else seen.set(v.link_id, v);
  });
  for (const id of inBundle) if (!seen.has(id)) err('RECORD_MISSING', id, '판정이 없다');

  const quoteOk = (ref, where) => {
    if (!ref || typeof ref !== 'object') return err('SCHEMA', where, '줄 참조가 객체가 아니다');
    const lines = store.lines(ref.scene_id);
    if (!lines) return err('QUOTE_LOCATION', where, `등록 장면이 아니다: ${ref.scene_id}`);
    const bad = checkQuote(lines, ref.line_start, ref.line_end, ref.quote);
    if (bad) err('QUOTE_LOCATION', where, bad);
  };
  const refOk = (k, where) => { if (!allowed.has(k)) err('FIX_REF_NOT_ALLOWED', where, `allowed_refs에 없는 참조 ${k}`); };
  const isEnum = (val, list, where) => { if (!list.includes(val)) err('PROSE_FORBIDDEN', where, `열거형 밖 값 ${JSON.stringify(val)}`); };

  const routes = {};
  const retracted = new Set([...[...seen.values()].filter((v) => v.verdict === 'RETRACT').map((v) => v.link_id), ...retractedOutside]);

  for (const [id, v] of seen) {
    const p = id;
    const orig = origById.get(id);
    isEnum(v.verdict, VERDICTS, `${p}.verdict`);
    isEnum(v.evidence_tier, EVIDENCE_TIERS, `${p}.evidence_tier`);
    const issues = Array.isArray(v.issues) ? v.issues : [];
    const prop = v.proposed ?? null;
    for (const k of ['evidence_additions', 'added_contradicting_evidence', 'alternative_candidates', 'upgrade_flags']) if (!Array.isArray(v[k])) err('SCHEMA', `${p}.${k}`, '배열이어야 한다');

    issues.forEach((is, j) => {
      const w = `${p}.issues[${j}]`;
      isEnum(is.field, ISSUE_FIELDS, `${w}.field`);
      isEnum(is.code, ISSUE_CODES, `${w}.code`);
      isEnum(is.rationale_action, RATIONALE_ACTIONS, `${w}.rationale_action`);
      if (ISSUE_FIELDS.includes(is.field) && !FIELDS_BY_KIND[kind].has(is.field)) err('SCHEMA', `${w}.field`, `${kind} 기록에는 ${is.field} 칸이 없다`);
      const needsQuote = is.field === 'rationale' || RATIONALE_CODES.has(is.code);
      if (needsQuote && !isNonEmptyString(is.rationale_quote)) err('RATIONALE_QUOTE_SUBSTRING', `${w}.rationale_quote`, 'rationale 지적에는 rationale_quote가 필수다');
      if (is.rationale_quote !== null && is.rationale_quote !== undefined) {
        const q = normalizeWhitespaceOnly(String(is.rationale_quote));
        if (q.length < 4) err('RATIONALE_QUOTE_SUBSTRING', `${w}.rationale_quote`, '4글자 이상이어야 한다');
        else if (!normalizeWhitespaceOnly(orig.rationale ?? '').includes(q)) err('RATIONALE_QUOTE_SUBSTRING', `${w}.rationale_quote`, `원 기록 rationale에 없는 구절 "${q.slice(0, 40)}"`);
      }
      if (!Array.isArray(is.line_refs) || !is.line_refs.length) err('QUOTE_LOCATION', `${w}.line_refs`, '근거 줄을 하나 이상 적는다');
      (is.line_refs ?? []).forEach((r, k) => quoteOk(r, `${w}.line_refs[${k}]`));
    });
    (v.added_contradicting_evidence ?? []).forEach((r, k) => quoteOk(r, `${p}.added_contradicting_evidence[${k}]`));
    // 근거 보강: 기록은 맞고 근거 목록만 빠진 줄(잘못이 아니다). 철회면 비우고, 이미 있는 근거와 겹치면 안 된다
    const adds = Array.isArray(v.evidence_additions) ? v.evidence_additions : [];
    if (adds.length > MAX_EVIDENCE_ADDITIONS) err('EVIDENCE_ADDITION_INVALID', `${p}.evidence_additions`, `근거 보강은 ${MAX_EVIDENCE_ADDITIONS}개까지다`);
    if (adds.length && v.verdict === 'RETRACT') err('EVIDENCE_ADDITION_INVALID', `${p}.evidence_additions`, 'RETRACT 기록에는 근거 보강을 적지 않는다');
    const have = [...(orig.supporting_evidence ?? []), ...(prop?.add_supporting_evidence ?? [])];
    adds.forEach((r, k) => {
      quoteOk(r, `${p}.evidence_additions[${k}]`);
      if (have.some((e) => e.scene_id === r?.scene_id && e.line_start <= r?.line_start && r?.line_end <= e.line_end)) err('EVIDENCE_ADDITION_INVALID', `${p}.evidence_additions[${k}]`, `이미 지지 근거에 있는 줄이다(${r.scene_id} L${r.line_start}~${r.line_end})`);
    });
    (v.alternative_candidates ?? []).forEach((a, k) => {
      refOk(a.candidate_ref, `${p}.alternative_candidates[${k}].candidate_ref`);
      if (!Array.isArray(a.line_refs) || !a.line_refs.length) err('QUOTE_LOCATION', `${p}.alternative_candidates[${k}].line_refs`, '근거 줄을 하나 이상 적는다');
      (a.line_refs ?? []).forEach((r, m) => quoteOk(r, `${p}.alternative_candidates[${k}].line_refs[${m}]`));
    });
    (v.upgrade_flags ?? []).forEach((f, k) => {
      isEnum(f.code, UPGRADE_FLAG_CODES, `${p}.upgrade_flags[${k}].code`);
      if (f.code === 'ESTABLISHED_DOWNGRADED' && orig.epistemic_status !== 'claimed') err('UPGRADE_FORBIDDEN', `${p}.upgrade_flags[${k}]`, 'ESTABLISHED_DOWNGRADED는 claimed 기록에만 쓴다');
      if (f.code === 'CONFIDENCE_TOO_LOW' && orig.confidence === '유력한 해석') err('UPGRADE_FORBIDDEN', `${p}.upgrade_flags[${k}]`, '유력한 해석은 더 올릴 수 없다');
      if (!Array.isArray(f.line_refs) || !f.line_refs.length) err('QUOTE_LOCATION', `${p}.upgrade_flags[${k}].line_refs`, '근거 줄을 하나 이상 적는다');
      (f.line_refs ?? []).forEach((r, m) => quoteOk(r, `${p}.upgrade_flags[${k}].line_refs[${m}]`));
    });

    // 판정 ↔ issues ↔ proposed
    if (v.verdict === 'CONFIRMED' && (issues.length || prop)) err('VERDICT_ISSUE_MISMATCH', p, 'CONFIRMED는 issues가 비고 proposed가 null이다');
    if (v.verdict !== 'CONFIRMED' && !issues.length) err('VERDICT_ISSUE_MISMATCH', p, `${v.verdict}는 issues를 하나 이상 적는다`);
    if (v.verdict === 'NEEDS_FIX' && !prop) err('VERDICT_ISSUE_MISMATCH', p, 'NEEDS_FIX는 proposed 객체를 적는다');
    if (v.verdict !== 'NEEDS_FIX' && prop) err('VERDICT_ISSUE_MISMATCH', p, `${v.verdict}에는 proposed를 적지 않는다(null)`);

    if (v.verdict === 'NEEDS_FIX' && prop) {
      const issueFields = new Set(issues.map((is) => is.field));
      for (const [field, slots] of Object.entries(SLOT_OF_FIELD)) {
        const any = slots.some((s) => slotSet(prop, s));
        if (any && !issueFields.has(field)) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed`, `${slots.join('·')}를 고쳤는데 ${field} 지적이 없다`);
        if (!any && issueFields.has(field)) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed`, `${field} 지적에 제안값이 없다`);
        if (any && !FIELDS_BY_KIND[kind].has(field)) err('SCHEMA', `${p}.proposed`, `${kind} 기록에는 ${field} 칸이 없다`);
      }
      const anySlot = Object.values(SLOT_OF_FIELD).flat().some((s) => slotSet(prop, s));
      const rewrite = issues.some((is) => is.rationale_action === 'REWRITE_REQUIRED');
      if (!anySlot && !rewrite) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed`, '고친 칸도 rationale 재작성도 없다');

      if (prop.subject_ref) refOk(prop.subject_ref, `${p}.proposed.subject_ref`);
      if (prop.target_ref) refOk(prop.target_ref, `${p}.proposed.target_ref`);
      for (const [k, c] of (prop.claimants_refs ?? []).entries()) refOk(c, `${p}.proposed.claimants_refs[${k}]`);
      // 상향 금지(설계 R4)
      if (prop.confidence && !(CONF_RANK[prop.confidence] > CONF_RANK[orig.confidence])) err('UPGRADE_FORBIDDEN', `${p}.proposed.confidence`, `확신도는 낮추기만 한다(${orig.confidence} → ${prop.confidence})`);
      if (prop.epistemic_status && orig.epistemic_status !== 'established') err('UPGRADE_FORBIDDEN', `${p}.proposed.epistemic_status`, 'claimed로 바꾸는 것은 established 기록에만 한다');
      if (prop.link_verdict && orig.verdict !== '같은 대상' && orig.verdict !== '정체 후보 있음') err('UPGRADE_FORBIDDEN', `${p}.proposed.link_verdict`, '판단 보류로 내리는 것은 긍정 연결에만 한다');
      if (prop.bidirectional === false && orig.bidirectional !== true) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed.bidirectional`, '이미 단방향이다');
      const nSup = (orig.supporting_evidence ?? []).length;
      for (const i of prop.drop_supporting_indices ?? []) if (!Number.isInteger(i) || i < 0 || i >= nSup) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed.drop_supporting_indices`, `지지 근거 순번 ${i}가 범위(0~${nSup - 1}) 밖이다`);
      if (new Set(prop.drop_supporting_indices ?? []).size >= nSup + (prop.add_supporting_evidence ?? []).length) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed.drop_supporting_indices`, '지지 근거가 하나도 남지 않는다(그러면 RETRACT)');
      (prop.add_supporting_evidence ?? []).forEach((r, k) => quoteOk(r, `${p}.proposed.add_supporting_evidence[${k}]`));
      for (const i of prop.drop_reveal_indices ?? []) if (orig.supporting_evidence?.[i]?.reveals_identity !== true) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed.drop_reveal_indices`, `근거 ${i}는 reveals_identity: true가 아니다`);
      if (prop.anchor) {
        if (!prop.anchor.evidence?.length) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.anchor.evidence`, 'anchor는 원문 인용을 하나 이상 적는다');
        prop.anchor.evidence?.forEach((r, k) => quoteOk(r, `${p}.proposed.anchor.evidence[${k}]`));
        if (prop.anchor.kind === 'timeline' && !store.has(prop.anchor.scene_id)) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.anchor.scene_id`, 'timeline anchor는 등록 장면 scene_id를 적는다');
      }
      if (prop.anchor && prop.clear_anchor) err('ISSUE_PROPOSED_MISMATCH', `${p}.proposed`, 'anchor를 적으면서 지울 수 없다');
      for (const pid of prop.prev_link_ids ?? []) {
        if (pid === id) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.prev_link_ids`, '자기 자신을 가리킨다');
        else if (origById.get(pid)?.pair_key !== orig.pair_key) err('FIX_REF_NOT_ALLOWED', `${p}.proposed.prev_link_ids`, `같은 쌍의 기록이 아니다: ${pid}`);
        else if (retracted.has(pid)) err('BROKEN_CHAIN_AFTER_VERDICT', `${p}.proposed.prev_link_ids`, `철회한 기록 ${pid}를 가리킨다`);
      }
      if (kind === 'D') {
        const a = applyD(orig, prop);
        if (a.epistemic_status === 'claimed' && !a.claimants.length) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.claimants_refs`, 'claimed는 말한 화자를 claimants에 적는다(CLAIMANT_REQUIRED)');
        if (a.epistemic_status === 'established' && a.claimants.length && prop.claimants_refs) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.claimants_refs`, 'established는 claimants를 비운다(CLAIMANT_REQUIRED)');
        if (a.progression === 'changes_from' && !['script', 'official_timeline'].includes(a.order_basis)) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.order_basis`, 'changes_from은 script | official_timeline 근거로만 잇는다(ORDER_BASIS_INVALID)');
        if (!a.prev_link_ids.length && a.order_basis !== 'not_applicable') err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.order_basis`, '앞 기록이 없으면 order_basis는 not_applicable이다(ORDER_BASIS_INVALID)');
        if (a.prev_link_ids.length && a.order_basis === 'not_applicable') err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.order_basis`, '앞 기록이 있으면 script | official_timeline | unknown 중 하나다(ORDER_BASIS_INVALID)');
        if (a.prev_link_ids.length && !['continues', 'changes_from', 'contradicts', 'reinterprets'].includes(a.progression)) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.progression`, '앞 기록이 있으면 continues | changes_from | contradicts | reinterprets다');
        if (!a.prev_link_ids.length && !['initial', 'standalone'].includes(a.progression)) err('FIX_RESULT_INVALID_PASS2', `${p}.proposed.progression`, '앞 기록이 없으면 initial | standalone이다');
      }
    }

    // evidence_tier × 확신도(설계 2.2절 표). 철회·판단 불가 기록은 확신도가 남지 않으므로 보지 않는다
    if (v.verdict === 'CONFIRMED' || v.verdict === 'NEEDS_FIX') {
    const finalConf = (v.verdict === 'NEEDS_FIX' && prop?.confidence) || orig.confidence;
    const lowFlag = (v.upgrade_flags ?? []).some((f) => f.code === 'CONFIDENCE_TOO_LOW');
    if (v.evidence_tier === 'AMBIGUOUS' && finalConf === '유력한 해석') err('TIER_CONFIDENCE_CONFLICT', `${p}.evidence_tier`, 'AMBIGUOUS인데 확신도가 유력한 해석이다');
    if (v.evidence_tier === 'EXTRACTED' && finalConf !== '유력한 해석' && !lowFlag) err('TIER_CONFIDENCE_CONFLICT', `${p}.evidence_tier`, `EXTRACTED인데 확신도가 ${finalConf}다(올려야 하면 upgrade_flags CONFIDENCE_TOO_LOW)`);
    }

    // 같은 묶음 사슬(설계 2.3절 R6)
    const chainClear = kind === 'D' && prop && (orig.prev_link_ids ?? []).some((x) => retracted.has(x)) && issues.some((is) => is.code === 'PREV_LINK_RETRACTED');
    if (kind === 'D' && v.verdict !== 'RETRACT') {
      const finalPrev = (v.verdict === 'NEEDS_FIX' && prop?.prev_link_ids) || orig.prev_link_ids || [];
      for (const pid of finalPrev) if (retracted.has(pid)) err('BROKEN_CHAIN_AFTER_VERDICT', p, `앞 기록 ${pid}를 철회했는데 이 기록의 prev_link_ids를 정리하지 않았다(PREV_LINK_RETRACTED)`);
    }
    if (v.verdict === 'NEEDS_FIX') routes[id] = fixRouteOf(orig, prop, { chainClear });
    if (v.verdict === 'NEEDS_FIX' && issues.some((is) => ['subject', 'target', 'relation_type', 'roles'].includes(is.field)) && !issues.some((is) => is.rationale_action === 'REWRITE_REQUIRED')) warn('RATIONALE_REWRITE_NEEDED', p, '끝점·관계 종류를 바꿨으니 rationale을 다시 쓴다');
  }
  return { errors, warnings, routes };
};

const tally = (shard) => {
  const t = Object.fromEntries(VERDICTS.map((v) => [v, 0]));
  for (const v of shard?.verdicts ?? []) if (t[v.verdict] !== undefined) t[v.verdict] += 1;
  return t;
};

export const validateOne = (P, id, ctx) => {
  const bundle = loadBundle(P, id);
  const sp = shardPath(P, id);
  if (!fs.existsSync(sp)) return { status: 'missing', bundle };
  const text = fs.readFileSync(sp, 'utf8');
  let shard;
  try { shard = JSON.parse(text); } catch (e) { return { status: 'fail', bundle, errors: [{ code: 'SCHEMA', where: '$', msg: `JSON이 아니다: ${e.message}` }], warnings: [] }; }
  const origById = ctx.origByKind[bundle.kind];
  const r = validateShard({ bundle, shard, origById, store: ctx.store });
  const counts = tally(shard);
  const routeCounts = { A: Object.values(r.routes).filter((x) => x === 'A').length, B: Object.values(r.routes).filter((x) => x === 'B').length };
  return { status: r.errors.length ? 'fail' : 'pass', bundle, shard, text, ...r, counts, routeCounts };
};

export const makeCtx = () => {
  const store = new SceneStore();
  const D = readJson(D_PATH).relations;
  const C = readJson(C_PATH).links;
  const B = readJson(B_PATH).links;
  return { store, origByKind: { D: new Map(D.map((r) => [r.link_id, r])), C: new Map(C.map((r) => [r.link_id, r])), B: new Map(B.map((r) => [r.link_id, r])) } };
};

const appendJsonl = (p, obj) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.appendFileSync(p, `${JSON.stringify(obj)}\n`); };

export const stampOf = (P, id, r) => ({
  bundle_id: id,
  validated_at: new Date().toISOString(),
  shard_sha256: sha256(r.text),
  bundle_sha256: sha256(fs.readFileSync(path.join(P.bundles, `${id}.json`), 'utf8')),
  excerpts_sha256: sha256(fs.readFileSync(path.join(P.bundles, `${id}.excerpts.txt`), 'utf8')),
  rules_sha256: fs.existsSync(RULES_PATH) ? sha256(fs.readFileSync(RULES_PATH, 'utf8')) : null,
  counts: r.counts,
  fix_routes: r.routes,
  route_counts: r.routeCounts,
  warnings: r.warnings.length,
});

export const runValidate = (P, id, ctx, { write = true } = {}) => {
  const r = validateOne(P, id, ctx);
  if (write && r.status !== 'missing') {
    appendJsonl(P.validationLog, { at: new Date().toISOString(), bundle_id: id, status: r.status, errors: r.errors?.length ?? 0, warnings: r.warnings?.length ?? 0, codes: [...new Set((r.errors ?? []).map((e) => e.code))] });
    if (r.status === 'pass') { fs.mkdirSync(P.stamps, { recursive: true }); fs.writeFileSync(stampPath(P, id), `${JSON.stringify(stampOf(P, id, r), null, 1)}\n`); }
    else if (fs.existsSync(stampPath(P, id))) fs.rmSync(stampPath(P, id));
  }
  return r;
};

// 두 독립 판정 비교: 둘 다 CONFIRMED이고 지적이 없을 때만 확정, 나머지는 다시 볼 기록(지적은 합쳐 넘김)
const issueKey = (is) => `${is.field}:${is.code}`;
// 제안값 비교용 정규화: 빈 칸은 빼고, 줄 참조는 장면·줄 범위만, 배열은 정렬해 본다(인용 글자 차이는 무시)
const normProposed = (p) => {
  if (!p) return '';
  const o = [];
  for (const [k, x] of Object.entries(p).sort(([a], [b]) => (a < b ? -1 : 1))) {
    if (x === null || x === false || (Array.isArray(x) && !x.length)) continue;
    let val;
    if (k === 'add_supporting_evidence') val = x.map((e) => `${e.scene_id}:${e.line_start}-${e.line_end}`).sort();
    else if (k === 'anchor') val = { kind: x.kind, scene_id: x.scene_id };
    else val = Array.isArray(x) ? [...x].sort() : x;
    o.push([k, val]);
  }
  return JSON.stringify(o);
};
// 같은 장면에서 겹치거나 맞닿은 줄 참조는 하나로 합친다(인용은 앞 참조 것을 쓰고 범위가 넓어지면 인용을 버리고 범위만 둔다)
const mergeRefs = (refs) => {
  const out = [];
  for (const r of [...refs].sort((x, y) => (x.scene_id < y.scene_id ? -1 : x.scene_id > y.scene_id ? 1 : x.line_start - y.line_start))) {
    const l = out.at(-1);
    if (l && l.scene_id === r.scene_id && r.line_start <= l.line_end + 1) {
      if (r.line_end > l.line_end) { l.line_end = r.line_end; l.quote = null; }
    } else out.push({ ...r });
  }
  return out;
};
export const compareRuns = ({ plan, P1, P2, ctx }) => {
  const records = [];
  const missing = [];
  let bundles = 0;
  for (const b of plan.bundles) {
    const r1 = validateOne(P1, b.bundle_id, ctx);
    const r2 = validateOne(P2, b.bundle_id, ctx);
    if (r1.status !== 'pass' || r2.status !== 'pass') {
      if ((r1.status === 'pass') !== (r2.status === 'pass')) missing.push(b.bundle_id);
      continue;
    }
    bundles += 1;
    const v2 = new Map(r2.shard.verdicts.map((v) => [v.link_id, v]));
    for (const a of r1.shard.verdicts) {
      const c = v2.get(a.link_id);
      const clean = (v) => v.verdict === 'CONFIRMED' && !v.issues.length;
      const k1 = new Set(a.issues.map(issueKey));
      const k2 = new Set(c.issues.map(issueKey));
      // 합치기: 둘 다 문제없음 → confirmed / 같은 판정·같은 제안값 → agreed / 그 밖 → disputed(재판정)
      let outcome = 'disputed';
      if (clean(a) && clean(c)) outcome = 'confirmed';
      else if (a.verdict === c.verdict && a.verdict === 'RETRACT') outcome = 'agreed';
      else if (a.verdict === c.verdict && a.verdict === 'NEEDS_FIX' && normProposed(a.proposed) === normProposed(c.proposed)) outcome = 'agreed';
      const route = outcome === 'agreed' && a.verdict === 'NEEDS_FIX' ? (r1.routes?.[a.link_id] === r2.routes?.[a.link_id] ? r1.routes?.[a.link_id] : 'B') : null;
      records.push({
        link_id: a.link_id,
        kind: b.kind,
        bundle_id: b.bundle_id,
        tier: b.tier,
        verdicts: [a.verdict, c.verdict],
        evidence_tiers: [a.evidence_tier, c.evidence_tier],
        status: clean(a) && clean(c) ? 'confirmed' : 'review',
        outcome,
        final_verdict: outcome === 'disputed' ? null : a.verdict,
        route,
        rationale_rewrite: [...a.issues, ...c.issues].some((is) => is.rationale_action === 'REWRITE_REQUIRED'),
        issues_both: [...k1].filter((k) => k2.has(k)),
        issues_p1_only: [...k1].filter((k) => !k2.has(k)),
        issues_p2_only: [...k2].filter((k) => !k1.has(k)),
        upgrade_flags: [...new Set([...a.upgrade_flags, ...c.upgrade_flags].map((f) => f.code))],
        evidence_additions: mergeRefs([...(a.evidence_additions ?? []), ...(c.evidence_additions ?? [])]),
        evidence_additions_by: [(a.evidence_additions ?? []).length > 0, (c.evidence_additions ?? []).length > 0],
      });
    }
  }
  const review = records.filter((r) => r.status === 'review');
  const by_kind = {};
  for (const r of records) {
    const k = (by_kind[r.kind] ??= { records: 0, same_verdict: 0, both_clean: 0, review: 0 });
    k.records += 1;
    if (r.verdicts[0] === r.verdicts[1]) k.same_verdict += 1;
    if (r.status === 'confirmed') k.both_clean += 1; else k.review += 1;
  }
  const oneSide = (r) => r.verdicts.includes('CONFIRMED') && r.verdicts[0] !== r.verdicts[1];
  return {
    generated_at: new Date().toISOString(),
    run: plan.run,
    summary: {
      bundles,
      records: records.length,
      same_verdict: records.filter((r) => r.verdicts[0] === r.verdicts[1]).length,
      both_clean: records.length - review.length,
      review: review.length,
      one_side_only: review.filter(oneSide).length,
      verdict_differs: review.filter((r) => r.verdicts[0] !== r.verdicts[1] && !oneSide(r)).length,
      both_flagged_same: review.filter((r) => r.verdicts[0] === r.verdicts[1]).length,
      outcomes: {
        confirmed: records.filter((r) => r.outcome === 'confirmed').length,
        agreed_fix_A: records.filter((r) => r.outcome === 'agreed' && r.route === 'A').length,
        agreed_fix_B: records.filter((r) => r.outcome === 'agreed' && r.route === 'B').length,
        agreed_retract: records.filter((r) => r.outcome === 'agreed' && r.final_verdict === 'RETRACT').length,
        disputed: records.filter((r) => r.outcome === 'disputed').length,
        rationale_rewrite: records.filter((r) => r.outcome === 'agreed' && r.rationale_rewrite).length,
      },
      with_evidence_additions: records.filter((r) => r.evidence_additions.length).length,
      evidence_additions_both: records.filter((r) => r.evidence_additions_by.every(Boolean)).length,
      by_kind,
      missing,
    },
    records,
  };
};

const printResult = (id, r) => {
  if (r.status === 'missing') { console.log(`[new] ${id}: 샤드 없음`); return; }
  console.log(`[${r.status}] ${id}: 오류 ${r.errors.length}, 경고 ${r.warnings.length}${r.counts ? ` | ${VERDICTS.map((v) => `${v} ${r.counts[v]}`).join(', ')} | 수정 경로 A ${r.routeCounts.A}·B ${r.routeCounts.B}` : ''}`);
  for (const e of r.errors.slice(0, 50)) console.log(`  ERROR ${e.code} ${e.where}: ${e.msg}`);
  if (r.errors.length > 50) console.log(`  … 오류 ${r.errors.length - 50}개 더`);
  for (const w of r.warnings.slice(0, 20)) console.log(`  WARN ${w.code} ${w.where}: ${w.msg}`);
};

// ---------------------------------------------------------------------------

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};
const numArg = (args, name, dflt) => (argValue(args, name) !== null ? Number(argValue(args, name)) : dflt);

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const run = argValue(args, 'run') ?? 'main';
  if (!RUN_RE.test(run)) throw new Error('--run은 소문자·숫자·하이픈이다');
  const P = pathsOf(run, numArg(args, 'pass', 1));

  if (cmd === 'schema') {
    fs.writeFileSync(SCHEMA_PATH, `${JSON.stringify(shardSchema(), null, 1)}\n`);
    console.log(`[schema] → ${relPath(SCHEMA_PATH)}`);
    return;
  }

  if (cmd === 'build' && argValue(args, 'increment')) {
    if (run === 'main') throw new Error('증분 묶음은 --run=inc<N>에서 만든다(본 실행은 닫혔다)');
    if (args.includes('--all') || argValue(args, 'select')) throw new Error('--increment는 --all·--select와 함께 쓰지 않는다');
    const I = await import('./pass3-inc.mjs');
    const increment = argValue(args, 'increment');
    const incNo = I.incrementNoOf(increment);
    I.baseCheck(run);
    const carryPath = I.incPaths(run).carry;
    if (!fs.existsSync(carryPath)) throw new Error(`${relPath(carryPath)}이 없다(pass3-inc.mjs carry --increment=${increment} --run=${run} 먼저)`);
    const carryText = fs.readFileSync(carryPath, 'utf8');
    const carry = JSON.parse(carryText);
    if (carry.increment !== increment || carry.run !== run) throw new Error(`carry.json은 ${carry.run}·${carry.increment}의 것이다`);
    const stale = I.staleInputs(carry.inputs);
    if (stale.length) throw new Error(`carry.json을 만든 뒤 입력이 바뀌었다: ${stale.join(', ')}. pass3-inc.mjs carry --increment=${increment} --run=${run}을 다시 한다`);
    const limits = readJson(pathsOf('main').plan).limits;
    const inputs = loadInputs();
    const judge = Object.fromEntries(['D', 'C', 'B'].map((k) => [k, new Set(carry.judge.filter((x) => x.kind === k).map((x) => x.link_id))]));
    const plan = buildIncrementPlan({ inputs, run, limits, judge, increment, incNo, carrySha: sha256(carryText) });
    const write = !args.includes('--dry');
    if (write) {
      plan.bundles = materialize({ P, plan, ids: plan.bundles.map((b) => b.bundle_id), inputs, run, radius: limits.radius, shortFull: limits.shortFull });
      await writeJsonAtomic(P.plan, plan);
    }
    const kinds = ['D', 'C', 'B'];
    for (const k of kinds) {
      const bs = plan.bundles.filter((b) => b.kind === k);
      if (!bs.length) continue;
      const est = bs.map((b) => b.excerpt_chars ?? b.est_chars);
      console.log(`[build] ${k}: 기록 ${plan.population[k]} → 묶음 ${bs.length}개(${bs[0].bundle_id} ~ ${bs.at(-1).bundle_id}), 발췌 합계 ${est.reduce((a, b) => a + b, 0).toLocaleString()}자·최대 ${Math.max(...est).toLocaleString()}자, 기록 최대 ${Math.max(...bs.map((b) => b.link_ids.length))}`);
    }
    console.log(`[build] ${run} ${increment}: 묶음 ${plan.bundles.length}개${write ? ` → ${relPath(P.plan)}` : ' (--dry: 파일을 쓰지 않았다. 글자 수는 어림)'}`);
    return;
  }

  if (cmd === 'build' && args.includes('--all')) {
    if (run !== 'main') throw new Error('전수 계획은 --run=main에서만 만든다. 파일럿은 build --select');
    const limits = { maxRecords: numArg(args, 'max-records', MAX_RECORDS), maxChars: numArg(args, 'max-chars', MAX_CHARS), radius: numArg(args, 'radius', DEFAULT_RADIUS), shortFull: numArg(args, 'short-full', DEFAULT_SHORT_FULL) };
    const inputs = loadInputs();
    const plan = buildAll({ inputs, run, limits });
    const write = !args.includes('--dry');
    if (write) {
      plan.bundles = materialize({ P, plan, ids: plan.bundles.map((b) => b.bundle_id), inputs, run, radius: limits.radius, shortFull: limits.shortFull });
      await writeJsonAtomic(P.plan, plan);
    }
    const kinds = ['D', 'C', 'B'];
    console.log(`[build] 대상 ${kinds.map((k) => `${k} ${plan.population[k]}`).join(', ')} → 묶음 ${plan.bundles.length}개(${kinds.map((k) => `${k} ${plan.bundles.filter((b) => b.kind === k).length}`).join(', ')})`);
    for (const t of [1, 2, 3]) console.log(`[build] ${t}순위: 기록 ${kinds.reduce((n, k) => n + plan.tiers[k][t - 1], 0)}(${kinds.map((k) => `${k} ${plan.tiers[k][t - 1]}`).join(', ')}), 묶음 ${plan.bundles.filter((b) => b.tier === t).length}`);
    const est = plan.bundles.map((b) => b.excerpt_chars ?? b.est_chars);
    console.log(`[build] 발췌 합계 ${est.reduce((a, b) => a + b, 0).toLocaleString()}자, 묶음 최대 ${Math.max(...est).toLocaleString()}자, 기록 최대 ${Math.max(...plan.bundles.map((b) => b.link_ids.length))}${write ? ` → ${relPath(P.plan)}` : ' (--dry: 파일을 쓰지 않았다)'}`);
    return;
  }

  if (cmd === 'build' && argValue(args, 'select')) {
    if (run === 'main') throw new Error('--select는 파일럿 실행(--run=pilot-…)에 쓴다');
    const main = readJson(pathsOf('main').plan);
    const ids = argValue(args, 'select').split(',').map((x) => x.trim()).filter(Boolean);
    const radius = numArg(args, 'radius', main.limits.radius);
    const shortFull = numArg(args, 'short-full', main.limits.shortFull);
    const inputs = loadInputs();
    for (const k of ['D', 'C', 'B']) if (inputs.sources[k] !== main.sources_sha256[k]) throw new Error(`Pass 2 ${k} 병합본이 전수 계획 뒤에 바뀌었다. build --all을 다시 한다`);
    const bundles = materialize({ P, plan: main, ids, inputs, run, radius, shortFull });
    await writeJsonAtomic(P.plan, { ...main, run, generated_at: new Date().toISOString(), copied_from: relPath(pathsOf('main').plan), limits: { ...main.limits, radius, shortFull }, bundles });
    for (const b of bundles) console.log(`[build] ${b.bundle_id} ${b.kind} ${b.tier}순위: 기록 ${b.link_ids.length}, 발췌 ${b.excerpt_chars.toLocaleString()}자, 묶음 JSON ${b.input_chars.toLocaleString()}자`);
    console.log(`[build] ${run}: ${bundles.length}묶음(반경 ±${radius}${shortFull ? `, ${shortFull}줄 이하 장면 전체` : ''}) → ${relPath(P.plan)}`);
    return;
  }

  if (cmd === 'validate') {
    const ids = args.filter((a) => !a.startsWith('--'));
    if (!ids.length) throw new Error('validate <bundle_id>… --run=<run>');
    const ctx = makeCtx();
    let failed = 0;
    for (const id of ids) {
      const r = runValidate(P, id, ctx);
      printResult(id, r);
      if (r.status !== 'pass') failed += 1;
    }
    if (failed) process.exitCode = 1;
    return;
  }

  if (cmd === 'status') {
    const plan = readJson(P.plan);
    const ctx = makeCtx();
    const tierFilter = argValue(args, 'tier') ? new Set(argValue(args, 'tier').split(',').map(Number)) : null;
    const total = Object.fromEntries(VERDICTS.map((v) => [v, 0]));
    const routes = { A: 0, B: 0 };
    const tags = { done: 0, rerun: 0, fail: 0, new: 0 };
    for (const b of plan.bundles) {
      if (tierFilter && !tierFilter.has(b.tier)) continue;
      const r = validateOne(P, b.bundle_id, ctx);
      let tag = r.status === 'missing' ? 'new' : r.status === 'pass' ? 'done' : 'fail';
      if (tag === 'done') {
        const st = readJsonIfExists(stampPath(P, b.bundle_id));
        if (!st || st.shard_sha256 !== sha256(r.text)) tag = 'rerun';
        for (const v of VERDICTS) total[v] += r.counts[v];
        routes.A += r.routeCounts.A; routes.B += r.routeCounts.B;
      }
      tags[tag] += 1;
      if (!args.includes('--quiet')) console.log(`[${tag}] ${b.bundle_id} ${b.tier}순위 (기록 ${b.link_ids.length})${r.status === 'fail' ? ` — 오류 ${r.errors.length}` : ''}`);
    }
    console.log(`[status] done ${tags.done}, rerun ${tags.rerun}, fail ${tags.fail}, new ${tags.new} | ${VERDICTS.map((v) => `${v} ${total[v]}`).join(', ')} | 수정 경로 A ${routes.A}·B ${routes.B}`);
    if (fs.existsSync(P.runLog)) {
      const rows = fs.readFileSync(P.runLog, 'utf8').trim().split('\n').filter(Boolean).map((l) => JSON.parse(l));
      const sum = (k) => rows.reduce((n, r) => n + (r.usage?.[k] ?? 0), 0);
      console.log(`[status] codex 호출 ${rows.length}회: 입력 ${sum('input_tokens').toLocaleString()}(캐시 ${sum('cached_input_tokens').toLocaleString()}), 출력 ${sum('output_tokens').toLocaleString()}(추론 ${sum('reasoning_output_tokens').toLocaleString()}), 명령 실행 ${rows.reduce((n, r) => n + (r.commands ?? 0), 0)}회`);
      const diff = numArg(args, 'balance-diff', null);
      if (diff !== null) {
        const recs = new Set(rows.filter((r) => r.final_status === 'pass').map((r) => r.bundle_id));
        const n = plan.bundles.filter((b) => recs.has(b.bundle_id)).reduce((m, b) => m + b.link_ids.length, 0);
        console.log(`[status] 잔액 차이 ${diff} / 통과 기록 ${n} = 기록당 ${(diff / Math.max(1, n)).toFixed(2)}크레딧`);
      }
    }
    return;
  }

  if (cmd === 'compare') {
    const plan = readJson(P.plan);
    const ctx = makeCtx();
    const res = compareRuns({ plan, P1: pathsOf(run, 1), P2: pathsOf(run, 2), ctx });
    await writeJsonAtomic(P.compare, res);
    const s = res.summary;
    console.log(`[compare] ${run}: 두 판정 모두 통과한 묶음 ${s.bundles}개, 기록 ${s.records}`);
    console.log(`[compare] 판정 같음 ${s.same_verdict}(${(100 * s.same_verdict / Math.max(1, s.records)).toFixed(0)}%) | 둘 다 CONFIRMED·지적 없음 ${s.both_clean} → 확정 | 다시 볼 기록 ${s.review}`);
    for (const k of ['D', 'C', 'B']) if (s.by_kind[k]) console.log(`[compare]   ${k}: 기록 ${s.by_kind[k].records}, 같음 ${s.by_kind[k].same_verdict}, 확정 ${s.by_kind[k].both_clean}, 다시 볼 기록 ${s.by_kind[k].review}`);
    console.log(`[compare]   다시 볼 기록 중 한쪽만 지적 ${s.one_side_only}, 판정 종류가 다름 ${s.verdict_differs}, 둘 다 지적·판정 같음 ${s.both_flagged_same}`);
    const o = s.outcomes;
    console.log(`[compare] 합치기: 확정 ${o.confirmed} | 같은 수정 A(기계) ${o.agreed_fix_A}·B(Carbon) ${o.agreed_fix_B} | 같은 철회 ${o.agreed_retract} | 갈림 → Carbon 재판정 ${o.disputed} | rationale 재작성 ${o.rationale_rewrite}`);
    console.log(`[compare]   근거 보강이 있는 기록 ${s.with_evidence_additions}(두 판정 모두 보강 ${s.evidence_additions_both})`);
    if (s.missing.length) console.log(`[compare] 한쪽 판정이 없는 묶음: ${s.missing.join(', ')}`);
    console.log(`[compare] → ${relPath(P.compare)}`);
    return;
  }

  if (cmd === 'show' || cmd === 'entity') {
    // 원문·엔티티 조회는 Pass 2 D 도구와 같은 출력을 쓴다(읽기 전용)
    const r = spawnSync(process.execPath, [path.join(path.dirname(__filename), 'pass2-d.mjs'), cmd, ...args.filter((a) => !a.startsWith('--run=')), '--run=main'], { stdio: 'inherit' });
    process.exitCode = r.status ?? 1;
    return;
  }

  throw new Error('명령: schema | build --all [--dry] [--max-records] [--max-chars] [--radius] [--short-full] | build --select=a,b --run=<pilot…> [--radius] [--short-full] | build --increment=inc_NNN --run=inc<N> [--dry] | validate <id>… | status [--tier] [--balance-diff=N] | compare | (validate·status는 --pass=2로 두 번째 판정) | show <scene_id> [시작 끝] | entity <이름>');
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((e) => {
    console.error(`[pass3] ${e.message}`);
    process.exitCode = 1;
  });
}
