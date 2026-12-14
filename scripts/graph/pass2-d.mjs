// Pass 2 D(여러 장면 관계 정리) 도구 (설계: docs/graphrag/GRAPH_RAG_PASS2_D_DESIGN.md, 2026-11-25 승인)
// - D-0: 관계 메모(relationship_and_lore_notes) 양 끝 표기를 장면 정보로 엔티티·표기 묶음에 붙인다(2.3절, 6단계)
// - 단위 = 무방향 쌍 {A, B}. 한 쌍은 한 묶음에만 들어간다(1쌍 = 1묶음, 2.5·2.10절). 회차 간 전파가 없다
// - 판정은 Gemini 판정자, 감사는 다른 계열(GPT). 이 파일은 묶음·검증·병합·감사 입력만 만든다
// - 8절 구현 조건: 묶음 base_increment(철회 기준), 장면 간 배타는 경로 도달성(재시작 간선 제외), 같은 연표 단위 anchor는
//   장면 순서, evidence_scenes에 반박 근거·anchor 포함
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { GRAPH_DATA_DIR, writeJsonAtomic } from './lib.mjs';
import { selectWave } from './pass2-b-plan.mjs';
import { checkAudit, computeStamp, staleReason } from './pass2-b.mjs';
import { A2_ENTITY_TYPES, nfkc, officialResolutions, variantKey } from './pass2-a2.mjs';
import { withUserAliases } from './pass2-c.mjs';
import { loadScopes, makeRetraction } from './increment-scope.mjs';
import {
  PASS2_BUNDLE_SCHEMA_VERSION,
  PASS2_SCHEMA_VERSION,
  SceneStore,
  checkQuote,
  isNonEmptyString,
  isPositiveInt,
  loadByTitle,
  loadPass2Entities,
  loadRegistry,
  loadReleaseDates,
  readJsonIfExists,
  relPath,
} from './pass2-lib.mjs';

const __filename = fileURLToPath(import.meta.url);
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const pad = (n, w = 3) => String(n).padStart(w, '0');
const lineTag = (n) => `L${pad(n, 4)}`;

// ---------------------------------------------------------------------------
// 상수·열거형(설계 2.7절 표)

export const MAX_UNITS = 25;
export const MAX_UNITS_SINGLE = 35; // 메모 1건 쌍만 담는 묶음
export const MAX_MEMOS = 70;
export const MAX_CHARS = 30000;
export const WAVE_SIZE = 20;
export const EXCERPT_RADIUS = 2;
export const MAX_EVIDENCE_LINES = 15;
export const PAIR_TERM_BUDGET = 3;
export const BUNDLE_TERM_BUDGET = 40;
export const SEARCH_BUDGET_TAG = '[검색 예산 소진]';
export const ADDRESS_TOP = 5;
export const PRIOR_CONTEXT_MAX = 5;
export const AUDIT_RATE_FACTOR = { all_excluded: 3, has_change: 2, multi_steady: 1.5, single_memo: 1 };
/** 메모가 이만큼 이상인 큰 쌍 단위는 표본 비율과 상관없이 늘 감사한다(파일럿 2회차 뒤 사용자 결정, 11-26) */
export const AUDIT_LARGE_UNIT_MEMOS = 80;
/** claimed 기록 하나의 메모가 이만큼 이상이면 수락·실행·전환이 묻혔는지 경고한다(본 실행 1회차 감사 뒤, 11-27) */
export const CLAIM_MANY_MEMOS = 8;

export const RELATION_TYPES = new Set(['affiliation', 'command_or_hierarchy', 'status_or_rank', 'kinship_or_creation', 'origin_or_transformation', 'identity_or_naming', 'affinity_or_trust', 'conflict_or_hostility', 'lore_or_management']);
export const EPISTEMIC = new Set(['established', 'claimed']);
export const CONTEXT_SCOPES = new Set(['canon', 'branch', 'roleplay_or_sim', 'dream_or_hypothetical']);
export const TEMPORAL_ANCHORS = new Set(['scene_present', 'past_before_scene']);
export const ANCHOR_KINDS = new Set(['timeline', 'script']);
export const PROGRESSIONS = new Set(['initial', 'continues', 'changes_from', 'contradicts', 'reinterprets', 'standalone']);
export const CHAINED = new Set(['continues', 'changes_from', 'contradicts', 'reinterprets']);
export const ORDER_BASES = new Set(['script', 'official_timeline', 'unknown', 'not_applicable']);
export const D_CONFIDENCE = new Set(['유력한 해석', '가능성', '판단 보류']);
export const EXCLUDE_REASONS = new Set(['일회성 행동', '관계 아님', '같은 쌍 다른 메모와 중복', '끝점 오추출']);
export const SIDES = new Set(['subject', 'target']);
export const MERGER_ONLY_FIELDS = ['evidence_scenes', 'timeline_info', 'release_dates', 'verdict'];
export const D_REVIEW_PROBLEMS = new Set([
  'wrong_entity', 'wrong_relation_type', 'direction_wrong', 'claim_as_established', 'declaration_as_established', 'wrong_claimant',
  'missed_change', 'false_change', 'order_basis_wrong', 'timeline_conflict_ignored', 'context_scope_wrong', 'should_be_relation',
  'should_exclude_memo', 'evidence_not_support', 'confidence_too_high', 'prior_knowledge_as_evidence', 'merge_suggestion_wrong', 'other',
]);
/** 감사 출력의 비차단 메모(minor_notes)를 모은다. 문자열 배열이 아니면 형식 오류 */
export const collectMinorNotes = (reviews) => {
  const notes = [];
  const errors = [];
  for (const r of reviews ?? []) {
    if (r?.minor_notes === undefined) continue;
    if (!Array.isArray(r.minor_notes) || r.minor_notes.some((x) => typeof x !== 'string' || !x.trim())) { errors.push(`${r?.audit_id}: minor_notes는 비어 있지 않은 문자열 배열이다`); continue; }
    for (const note of r.minor_notes) notes.push({ audit_id: r.audit_id, note });
  }
  return { notes, errors };
};
/** 끝 버튼이 이것이면 그 장면의 다음 경로는 재시작·기록 메뉴로 돌아가는 간선이다(8.3절). 한 번의 진행 경로에서 뺀다 */
export const RESTART_BUTTONS = new Set(['다시 기록하기', '다시 탐색하기', '메모리 목록으로']);
const SURE_RESOLVERS = new Set(['participants', 'a2', 'scoped_alias', 'same_scene_reveal']);
const NODE_TYPES = new Set([...A2_ENTITY_TYPES, 'faction_or_species']);
const COMMANDER_VK = variantKey('지휘관'); // 직책 다의어: 전역 대응(4단계)에서 뺀다

const RUNS = new Set(['pilot', 'retest', 'main']);
const RUN_DIRS = { pilot: 'd-pilot', retest: 'd-retest', main: 'd' };
const runRoot = (run) => path.join(GRAPH_DATA_DIR, 'pass2', RUN_DIRS[run]);
const RULES_PATH = path.resolve(GRAPH_DATA_DIR, '..', '..', 'docs', 'graphrag', 'GRAPH_RAG_PASS2_D_RULES.md');
const OFFICIAL_ENTITIES_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'entities.json');
const OFFICIAL_TERMS_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'terms.json');
const USER_MERGES_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json');
const A2_RESOLUTIONS_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'a2', 'merged', 'A2_resolutions.json');
const B_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'merged', 'B_candidates_a2.json');
const C_CANDIDATES_PATH = path.join(GRAPH_DATA_DIR, 'pass2', 'c', 'merged', 'C_candidates.json');
const WORLD_HISTORY_PATH = path.join(GRAPH_DATA_DIR, 'world_history_order.csv');

const pathsOf = (run) => {
  const root = runRoot(run);
  return {
    root,
    bundles: path.join(root, 'bundles'),
    plan: path.join(root, 'bundles', 'plan.json'),
    shards: path.join(root, 'shards'),
    stamps: path.join(root, 'stamps'),
    merged: path.join(root, 'merged'),
    progress: path.join(root, 'progress.json'),
    log: path.join(root, 'validation_log.jsonl'),
    searchLog: path.join(root, 'search_log.jsonl'),
    appendLog: path.join(root, 'append_log.jsonl'),
    audit: path.join(root, 'audit'),
  };
};

// ---------------------------------------------------------------------------
// 연표(world_history_order.csv): 장면 → history_order

export const parseCsv = (text) => {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const rows = [];
  let row = [];
  let field = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; } else field += c;
    } else if (c === '"') q = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(field); field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const [header, ...body] = rows;
  return body.map((r) => Object.fromEntries(header.map((h, j) => [h, r[j] ?? ''])));
};

/** scene_id → { history_order, unit } (연표 단위 = 타이틀 또는 파트). 장면 범위가 있으면 그 범위만 */
export const timelineOfScenes = (rows, store) => {
  const out = new Map();
  for (const r of rows) {
    const ho = Number(r.history_order);
    if (!Number.isFinite(ho) || !store.titleIndex.has(r.title_id)) continue;
    const ids = store.titles[store.titleIndex.get(r.title_id)].scene_ids;
    const a = r.scene_start ? ids.indexOf(r.scene_start) : 0;
    const b = r.scene_end ? ids.indexOf(r.scene_end) : ids.length - 1;
    if (a < 0 || b < 0) continue;
    for (let i = a; i <= b; i++) out.set(ids[i], { history_order: ho, unit: `${r.title_id}#${r.part || ''}`, snapshot: r.source_snapshot });
  }
  return out;
};

// ---------------------------------------------------------------------------
// 선택 경로(8.2-3·8.3절): 경로 그래프가 있는 이야기만, 재시작 간선 제외, 도달성으로 배타 판정

export const routeGraphOf = (store) => {
  const titles = new Map(); // title_id → Map(scene → [targets])
  for (const sid of store.allSceneIds()) {
    const m = store.meta(sid);
    const routes = m.mgt?.route?.next_routes ?? [];
    if (!routes.length) continue;
    if (!titles.has(m.title_id)) titles.set(m.title_id, new Map());
    titles.get(m.title_id).set(sid, routes);
  }
  const graph = new Map();
  for (const [tid, scenes] of titles) {
    const adj = new Map();
    for (const [sid, routes] of scenes) {
      const lines = store.lines(sid) ?? [];
      const button = [...lines].reverse().find((l) => /NEXT_SUBCHAPTER_BUTTON/.test(l ?? ''));
      const text = /TEXT="([^"]*)"/.exec(button ?? '')?.[1];
      adj.set(sid, RESTART_BUTTONS.has(text) ? [] : routes.map((r) => r.target));
    }
    graph.set(tid, adj);
  }
  const reach = new Map();
  const reachable = (tid, from) => {
    const k = `${tid}|${from}`;
    if (reach.has(k)) return reach.get(k);
    const adj = graph.get(tid);
    const seen = new Set();
    const stack = [...(adj.get(from) ?? [])];
    while (stack.length) {
      const x = stack.pop();
      if (seen.has(x)) continue;
      seen.add(x);
      stack.push(...(adj.get(x) ?? []));
    }
    reach.set(k, seen);
    return seen;
  };
  /** 두 장면이 한 번의 진행 경로에서 함께 나올 수 없는가(경로 그래프 있는 이야기 안에서만) */
  const scenesExclusive = (a, b) => {
    if (a === b) return false;
    const ta = store.meta(a)?.title_id;
    if (!ta || ta !== store.meta(b)?.title_id || !graph.has(ta)) return false;
    const adj = graph.get(ta);
    if (!adj.has(a) && !adj.has(b) && !isInGraph(adj, a) && !isInGraph(adj, b)) return false;
    return !reachable(ta, a).has(b) && !reachable(ta, b).has(a);
  };
  const isInGraph = (adj, sid) => [...adj.values()].some((t) => t.includes(sid));
  /** a가 한 진행 경로에서 b보다 앞인가: true | false | null(같은 경로 그래프 이야기가 아니거나 서로 배타) */
  const precedes = (a, b) => {
    const ta = store.meta(a)?.title_id;
    if (!ta || ta !== store.meta(b)?.title_id || !graph.has(ta)) return null;
    const adj = graph.get(ta);
    if (!(adj.has(a) || isInGraph(adj, a)) || !(adj.has(b) || isInGraph(adj, b))) return null;
    if (reachable(ta, a).has(b)) return true;
    if (reachable(ta, b).has(a)) return false;
    return null;
  };
  return { graph, scenesExclusive, precedes };
};

/** 두 메모가 서로 배타적인가: 같은 장면 같은 선택지의 다른 옵션, 또는 한 진행 경로에서 함께 나올 수 없는 장면 */
export const memosExclusive = (m1, m2, routes) => {
  if (m1.scene_id === m2.scene_id) {
    const a = m1.in_branch_option;
    const b = m2.in_branch_option;
    return Boolean(a && b && a.choice_line === b.choice_line && a.option_text !== b.option_text);
  }
  return routes.scenesExclusive(m1.scene_id, m2.scene_id);
};

// ---------------------------------------------------------------------------
// 공식 ID 정규화(4.0절 user_entity_merges: id_merges·kind_redirects 전역, scoped_aliases는 이야기 안에서만)

export const makeCanon = ({ registry, official, terms, userMerges }) => {
  const officialEntities = new Map((official?.entities ?? []).map((e) => [e.entity_id, e]));
  const termByKey = new Map((terms ?? []).map((t) => [t.term_key, t]));
  const groupMap = official?.group_map ?? {};
  const idMap = official?.id_map ?? {};
  const idMerges = new Map((userMerges?.id_merges ?? []).map((m) => [m.from, m.to]));
  const kind = new Map((userMerges?.kind_redirects ?? []).map((m) => [m.from, m.to]));
  const termNode = (key) => {
    const tk = groupMap[key]?.term_key ?? key;
    const t = termByKey.get(tk);
    return t ? { key: `term:${tk}`, ref: { ref: 'term', term_key: tk, name: t.canonical_name, entity_type: t.entity_type } } : null;
  };
  const entityNode = (id0) => {
    let id = idMap[id0] ?? id0;
    for (let i = 0; i < 5 && idMerges.has(id); i++) id = idMap[idMerges.get(id)] ?? idMerges.get(id);
    if (kind.has(id)) {
      const to = kind.get(id);
      return to.ref === 'term' ? termNode(to.term_key) : entityNode(to.entity_id);
    }
    const e = registry.get(id) ?? officialEntities.get(id);
    if (!e) return null;
    return { key: `entity:${id}`, ref: { ref: 'entity', entity_id: id, name: e.canonical_name, entity_type: e.entity_type ?? 'character' } };
  };
  /** 판정자가 적은 참조 → 노드 열쇠(없는 ID면 null) */
  const keyOfRef = (r) => {
    if (!r || typeof r !== 'object') return null;
    if (r.ref === 'entity') return entityNode(r.entity_id)?.key ?? null;
    if (r.ref === 'term') return termNode(r.term_key)?.key ?? null;
    if (r.ref === 'surface') return isNonEmptyString(r.name) ? `surface:${variantKey(r.name)}` : null;
    return null;
  };
  return { entityNode, termNode, keyOfRef };
};

// ---------------------------------------------------------------------------
// D-0: 관계 메모 끝 표기 → 노드(2.3절 6단계). 쌍 열쇠는 노드 열쇠 둘의 정렬

const surfaceNode = (prefix, name, vk) => ({ key: `${prefix}:${vk}`, ref: { ref: 'surface', name, entity_type: null } });

/**
 * inputs: { store, scenesByTitle: Map(title_id → [scene 객체]), canon, a2BySceneSurface, generics, bByScene, scopedAliases, globalDict }
 * 반환: { memos: [...], titleNodes }
 */
export const resolveMemos = (inputs) => {
  const { scenesByTitle, canon, a2BySceneSurface, genericBySceneSurface, bItems, scopedByTitle, globalDict, aliasVks } = inputs;
  const memos = [];
  for (const [titleId, scenes] of scenesByTitle) {
    // 장면마다 1~3단계 사전, 이야기 전체로 1~3단계에 나온 노드
    const local = new Map(); // scene_id → Map(vk → { node, by })
    const titleNodes = new Set();
    const scoped = scopedByTitle.get(titleId) ?? new Map();
    for (const s of scenes) {
      const m = new Map();
      const put = (name, node, by) => {
        if (!name || !node) return;
        const vk = variantKey(name);
        if (!vk || m.has(vk)) return;
        m.set(vk, { node, by });
        titleNodes.add(node.key);
      };
      const p = s.participants ?? {};
      for (const x of p.present_in_scene ?? []) if (x.entity_id) put(x.speaker_label, canon.entityNode(x.entity_id), 'participants');
      for (const x of p.remote_or_voice_only ?? []) if (x.entity_id) put(x.speaker_label, canon.entityNode(x.entity_id), 'participants');
      for (const x of p.present_silent ?? []) if (x.entity_id) put(x.name, canon.entityNode(x.entity_id), 'participants');
      for (const x of p.mentioned_only ?? []) if (x.entity_id) put(x.surface_text, canon.entityNode(x.entity_id), 'participants');
      if (p.document_author?.entity_id) put(p.document_author.name, canon.entityNode(p.document_author.entity_id), 'participants');
      for (const u of [...(s.unknown_speakers ?? []), ...(s.descriptor_speakers ?? [])]) {
        const r = u.resolved_in_same_scene_to;
        if (r?.entity_id) put(r.surface_text, canon.entityNode(r.entity_id), 'same_scene_reveal');
      }
      for (const [vk, node] of a2BySceneSurface.get(s.scene_id) ?? []) if (!m.has(vk)) { m.set(vk, { node, by: 'a2' }); titleNodes.add(node.key); }
      for (const [vk, node] of scoped) if (!m.has(vk)) { m.set(vk, { node, by: 'scoped_alias' }); titleNodes.add(node.key); }
      local.set(s.scene_id, m);
    }
    for (const s of scenes) {
      const m = local.get(s.scene_id);
      const gen = genericBySceneSurface.get(s.scene_id) ?? new Set();
      const resolveSurface = (name, memo, side) => {
        const vk = variantKey(name);
        const hit = m.get(vk);
        if (hit) return { ...hit, ambiguous: [] };
        // 3단계: B 정체 후보(작성자·목소리·묘사형 화자·???)
        const b = bItems(s, name, memo, side);
        if (b) return { node: b.node, by: 'b_candidate', b_confidence: b.confidence, ambiguous: [] };
        const globalKeys = vk === COMMANDER_VK || aliasVks.has(vk) ? [] : [...(globalDict.get(vk) ?? [])];
        const unique = globalKeys.length === 1 ? globalKeys[0] : null;
        if (gen.has(vk)) return { node: surfaceNode('gen', name, vk), by: 'generic_term', ambiguous: unique ? [unique] : [] };
        if (unique && titleNodes.has(unique)) return { node: inputs.nodeOfKey(unique), by: 'title_unique', ambiguous: [] };
        return { node: surfaceNode(`unres:${titleId}`, name, vk), by: 'unresolved', ambiguous: globalKeys.slice(0, 3) };
      };
      for (const r of s.relationship_and_lore_notes ?? []) {
        const a = resolveSurface(r.subject, r, 'subject');
        const b = resolveSurface(r.target, r, 'target');
        memos.push({
          item_id: r.item_id,
          scene_id: s.scene_id,
          title_id: titleId,
          subject: r.subject,
          target: r.target,
          subject_node: a.node.key,
          target_node: b.node.key,
          subject_ref: a.node.ref,
          target_ref: b.node.ref,
          subject_resolved_by: a.by,
          target_resolved_by: b.by,
          ...(a.b_confidence || b.b_confidence ? { b_confidence: { subject: a.b_confidence ?? null, target: b.b_confidence ?? null } } : {}),
          ambiguous_candidates: { subject: a.ambiguous, target: b.ambiguous },
          relation_or_change: r.relation_or_change,
          epistemic_type: r.epistemic_type,
          claimant: r.claimant ?? null,
          claim_line: r.claim_line ?? null,
          line_start: r.line_start,
          line_end: r.line_end,
          refers_to_past: Boolean(r.refers_to_past),
          chronology_type: r.chronology_type ?? 'present',
          in_branch_option: r.in_branch_option ?? null,
        });
      }
    }
  }
  return memos;
};

export const pairKeyOf = (a, b) => [a, b].sort(cmpStr).join(' || ');

/** 입력 파일을 모두 읽어 D-0 재료를 만든다 */
export const loadDInputs = () => {
  const store = new SceneStore();
  const byTitle = loadByTitle();
  const official = readJsonIfExists(OFFICIAL_ENTITIES_PATH) ?? {};
  const terms = readJsonIfExists(OFFICIAL_TERMS_PATH)?.terms ?? [];
  const userMerges = readJsonIfExists(USER_MERGES_PATH) ?? {};
  const a2 = readJsonIfExists(A2_RESOLUTIONS_PATH)?.resolutions ?? [];
  const registry = withUserAliases(loadRegistry(), a2);
  const canon = makeCanon({ registry, official, terms, userMerges });
  const nodeOfKey = (key) => {
    if (key.startsWith('entity:')) return canon.entityNode(key.slice(7));
    if (key.startsWith('term:')) return canon.termNode(key.slice(5));
    return null;
  };
  // 같은 장면 A-2 판정
  const a2BySceneSurface = new Map();
  const genericBySceneSurface = new Map();
  for (const r of officialResolutions(a2, official)) {
    const vk = variantKey(r.surface);
    if (!vk) continue;
    if (r.link_type === 'generic_term') {
      if (!genericBySceneSurface.has(r.scene_id)) genericBySceneSurface.set(r.scene_id, new Set());
      genericBySceneSurface.get(r.scene_id).add(vk);
      continue;
    }
    let node = null;
    const gm = r.group_key ? official.group_map?.[r.group_key] : null;
    if (gm?.entity_id) node = canon.entityNode(gm.entity_id);
    else if (gm?.term_key) node = canon.termNode(gm.term_key);
    else if (r.assigned_entity_id) node = canon.entityNode(r.assigned_entity_id);
    else if (r.target?.ref === 'entity' && r.target.entity_id) node = canon.entityNode(r.target.entity_id);
    if (!node) continue;
    if (!a2BySceneSurface.has(r.scene_id)) a2BySceneSurface.set(r.scene_id, new Map());
    const m = a2BySceneSurface.get(r.scene_id);
    if (!m.has(vk)) m.set(vk, node);
  }
  // 이야기별 표기 별칭
  const scopedByTitle = new Map();
  const aliasVks = new Set();
  for (const a of userMerges.scoped_aliases ?? []) {
    const node = a.to.ref === 'term' ? canon.termNode(a.to.term_key) : canon.entityNode(a.to.entity_id);
    if (!node) throw new Error(`user_entity_merges: 별칭 대상이 없다 ${a.surface}`);
    aliasVks.add(variantKey(a.surface));
    for (const t of a.title_ids) {
      if (!scopedByTitle.has(t)) scopedByTitle.set(t, new Map());
      scopedByTitle.get(t).set(variantKey(a.surface), node);
    }
  }
  // 전역 사전(4단계): 레지스트리·공식 엔티티·표기 묶음의 이름. 이야기별 별칭은 넣지 않는다
  const globalDict = new Map();
  const addG = (name, key) => {
    const vk = variantKey(name);
    if (!vk || !key) return;
    if (!globalDict.has(vk)) globalDict.set(vk, new Set());
    globalDict.get(vk).add(key);
  };
  for (const e of registry.values()) for (const n of [e.canonical_name, ...(e.surface_labels ?? [])]) addG(n, canon.entityNode(e.entity_id)?.key);
  for (const e of official.entities ?? []) for (const n of [e.canonical_name, ...(e.surface_labels ?? [])]) addG(n, canon.entityNode(e.entity_id)?.key);
  for (const t of terms) for (const n of [t.canonical_name, ...(t.surfaces ?? [])]) addG(n, canon.termNode(t.term_key)?.key);
  // B 정체 후보: item_id(+voice_index) → 1순위 대상
  const bLinks = readJsonIfExists(B_PATH)?.links ?? [];
  const bTarget = new Map();
  for (const l of bLinks) {
    if (l.verdict !== '정체 후보 있음') continue;
    const t = l.target?.[0];
    const node = t?.entity_id ? canon.entityNode(t.entity_id) : null;
    if (!node) continue;
    for (const s of l.subject ?? []) bTarget.set(`${s.item_id}#${s.voice_index ?? ''}#${s.unknown_id ?? ''}`, { node, confidence: l.confidence });
  }
  const bItems = (scene, name, memo, side) => {
    const vk = variantKey(name);
    const p = scene.participants ?? {};
    const da = p.document_author;
    if (da && vk === variantKey(da.name)) return bTarget.get(`${scene.scene_id}__dca_001##`) ?? null;
    const vi = (da?.voices ?? []).findIndex((v) => variantKey(v) === vk);
    if (vi >= 0) return bTarget.get(`${scene.scene_id}__dca_001#${vi}#`) ?? null;
    const di = (scene.descriptor_speakers ?? []).findIndex((d) => variantKey(d.speaker_label) === vk);
    if (di >= 0) return bTarget.get(`${scene.scene_id}__dsp_${pad(di + 1)}##`) ?? null;
    if (name === '???') {
      const want = side === 'subject' && memo.claimant_unknown_id ? [memo.claimant_unknown_id] : null;
      const unk = (scene.unknown_speakers ?? []).map((u, i) => ({ u, i })).filter(({ u }) => {
        if (want) return want.includes(u.unknown_id);
        const L = Number(/_L(\d+)$/.exec(u.unknown_id)?.[1]);
        return L >= memo.line_start && L <= memo.line_end;
      });
      const hits = [...new Set(unk.map(({ u, i }) => bTarget.get(`${scene.scene_id}__unk_${pad(i + 1)}##${u.unknown_id}`)).filter(Boolean))];
      const keys = new Set(hits.map((h) => h.node.key));
      return keys.size === 1 ? hits[0] : null;
    }
    return null;
  };
  const scenesByTitle = new Map();
  for (const [tid, doc] of byTitle) scenesByTitle.set(tid, (doc.scenes ?? []).filter((s) => store.has(s.scene_id)));
  const timeline = timelineOfScenes(parseCsv(fs.readFileSync(WORLD_HISTORY_PATH, 'utf8')), store);
  return { store, byTitle, official, terms, userMerges, registry, canon, nodeOfKey, a2BySceneSurface, genericBySceneSurface, scopedByTitle, aliasVks, globalDict, bLinks, bItems, scenesByTitle, timeline };
};

// ---------------------------------------------------------------------------
// 쌍·발췌·패킹(2.5절)

/** 같은 장면 메모 범위를 ±반경으로 넓혀 겹치면 합친다 */
export const mergeRanges = (ranges, radius, maxLine) => {
  const xs = ranges.map(([a, b]) => [Math.max(1, a - radius), Math.min(maxLine, b + radius)]).sort((p, q) => p[0] - q[0]);
  const out = [];
  for (const r of xs) {
    const last = out.at(-1);
    if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
    else out.push([...r]);
  }
  return out;
};

export const excerptOfUnit = (unit, memos, store) => {
  const byScene = new Map();
  for (const m of memos) {
    if (!byScene.has(m.scene_id)) byScene.set(m.scene_id, []);
    byScene.get(m.scene_id).push(m);
  }
  const scenes = [...byScene.keys()].sort((a, b) => store.sceneOrder.get(a) - store.sceneOrder.get(b));
  const parts = [`## ${unit.unit_id} ${unit.node_a.ref.name} ↔ ${unit.node_b.ref.name} (메모 ${memos.length})`];
  for (const sid of scenes) {
    const lines = store.lines(sid);
    const meta = store.meta(sid);
    parts.push(`@@@ ${sid} | ${meta.title_id} | ${meta.sub_title ?? ''}`);
    const ms = byScene.get(sid);
    for (const [a, b] of mergeRanges(ms.map((m) => [m.line_start, m.line_end]), EXCERPT_RADIUS, lines.length - 1)) {
      for (let i = a; i <= b; i++) parts.push(`[${lineTag(i)}] ${lines[i]}`);
      parts.push('...');
    }
  }
  return parts.join('\n');
};

/**
 * 쌍 → 묶음. 큰 쌍은 단독, 메모 1건 쌍은 따로 모은다. 주 등장 이야기 순(첫 메모 장면 순서)으로 채운다.
 * units: [{ pair_key, memo_count, chars, order }]
 */
export const packUnits = (units, { maxUnits = MAX_UNITS, maxUnitsSingle = MAX_UNITS_SINGLE, maxMemos = MAX_MEMOS, maxChars = MAX_CHARS } = {}) => {
  const sorted = [...units].sort((a, b) => a.order - b.order || cmpStr(a.pair_key, b.pair_key));
  const bundles = [];
  const fill = (list, cap) => {
    let cur = null;
    for (const u of list) {
      const big = u.memo_count > maxMemos || u.chars > maxChars;
      if (big) { bundles.push({ units: [u], solo: true }); continue; }
      if (!cur || cur.units.length >= cap || cur.memos + u.memo_count > maxMemos || cur.chars + u.chars > maxChars) {
        cur = { units: [], memos: 0, chars: 0, solo: false };
        bundles.push(cur);
      }
      cur.units.push(u);
      cur.memos += u.memo_count;
      cur.chars += u.chars;
    }
  };
  fill(sorted.filter((u) => u.memo_count > 1), maxUnits);
  fill(sorted.filter((u) => u.memo_count === 1), maxUnitsSingle);
  return bundles;
};

// ---------------------------------------------------------------------------
// 검증기(4.2절 + 8절)

const refShapeError = (r) => {
  if (!r || typeof r !== 'object') return '참조는 객체다';
  if (r.ref === 'entity') return isNonEmptyString(r.entity_id) && isNonEmptyString(r.name) ? null : 'entity 참조는 entity_id·name을 적는다';
  if (r.ref === 'term') return isNonEmptyString(r.term_key) && isNonEmptyString(r.name) ? null : 'term 참조는 term_key·name을 적는다';
  if (r.ref === 'surface') return isNonEmptyString(r.name) ? null : 'surface 참조는 name을 적는다';
  return 'ref는 entity | term | surface다';
};

/**
 * shard: 판정자 출력, bundle: 묶음, ctx: { store, canon, timeline, routes, termCounts?: Map(unit_id → 고유 검색어 수) }
 * 반환 { errors, warnings }
 */
export const validateDShard = (shard, bundle, ctx) => {
  const errors = [];
  const warnings = [];
  const err = (code, p, message) => errors.push({ code, path: p, message });
  const warn = (code, p, message) => warnings.push({ code, path: p, message });
  if (!shard || typeof shard !== 'object') return { errors: [{ code: 'SCHEMA', path: '$', message: '출력은 객체다' }], warnings };
  for (const k of Object.keys(shard)) if (!['schema_version', 'bundle_id', 'endpoint_overrides', 'candidate_links', 'excluded_memos', 'merge_suggestions'].includes(k)) err('SCHEMA', k, `알 수 없는 필드 ${k}`);
  if (shard.schema_version !== PASS2_SCHEMA_VERSION) err('SCHEMA', 'schema_version', `schema_version은 ${PASS2_SCHEMA_VERSION}이다`);
  if (shard.bundle_id !== bundle.bundle_id) err('SCHEMA', 'bundle_id', `bundle_id는 ${bundle.bundle_id}다`);
  for (const k of ['endpoint_overrides', 'candidate_links', 'excluded_memos', 'merge_suggestions']) if (!Array.isArray(shard[k] ?? [])) err('SCHEMA', k, `${k}는 배열이다`);
  const links = Array.isArray(shard.candidate_links) ? shard.candidate_links : [];
  const excluded = Array.isArray(shard.excluded_memos) ? shard.excluded_memos : [];
  const overrides = Array.isArray(shard.endpoint_overrides) ? shard.endpoint_overrides : [];
  const units = new Map(bundle.units.map((u) => [u.unit_id, u]));
  const memoById = new Map(bundle.memos.map((m) => [m.item_id, m]));
  const { store, canon } = ctx;
  // 증분에서 바뀌거나 지운 장면(묶음 base_increment보다 뒤 증분)의 옛 판을 인용한 근거는 철회 대상이다. 지금 원문과 대조하지 않고 기록만 한다.
  // 병합(effectiveDEntries)은 그 장면 메모를 빼고, 남은 메모가 있는 쌍은 증분 회차(DI<k>__)가 새 주인이 되어 다시 판정한다(설계 2.11)
  const retracted = [];
  const isRetractedScene = (sid) => isNonEmptyString(sid) && Boolean(ctx.retraction?.isRetracted(bundle.base_increment ?? null, sid));

  const checkEvidence = (ev, p) => {
    if (!ev || typeof ev !== 'object') return err('SCHEMA', p, '근거는 객체다');
    if (isRetractedScene(ev.scene_id)) return void retracted.push({ path: p, scene_id: ev.scene_id });
    if (!store.has(ev.scene_id)) return err('QUOTE_LOCATION', p, `등록 장면이 아니다: ${ev.scene_id}`);
    if (!isPositiveInt(ev.line_start) || !isPositiveInt(ev.line_end) || ev.line_end < ev.line_start) return err('QUOTE_LOCATION', p, '줄 범위가 잘못됐다');
    if (ev.line_end - ev.line_start + 1 > MAX_EVIDENCE_LINES) err('EVIDENCE_TOO_WIDE', p, `인용 하나는 ${MAX_EVIDENCE_LINES}줄까지다`);
    const bad = checkQuote(store.lines(ev.scene_id), ev.line_start, ev.line_end, ev.quote);
    if (bad) err('QUOTE_LOCATION', p, bad);
  };
  const checkConfidence = (v, p) => {
    if (v === '확인된 사실') err('FORBIDDEN_CONFIDENCE', p, '확인된 사실은 쓰지 않는다');
    else if (!D_CONFIDENCE.has(v)) err('ENUM', p, 'confidence는 유력한 해석 | 가능성 | 판단 보류다');
  };
  const checkRef = (r, p) => {
    const e = refShapeError(r);
    if (e) return err('REFERENCE', p, e);
    if (r.ref !== 'surface' && !canon.keyOfRef(r)) err('REFERENCE', p, `레지스트리·공식 표에 없는 ${r.ref === 'entity' ? `ID ${r.entity_id}` : `term_key ${r.term_key}`}`);
    if (r.entity_type != null && !NODE_TYPES.has(r.entity_type)) err('ENUM', `${p}.entity_type`, 'entity_type이 허용 값이 아니다');
  };

  // 끝점 보정(메모 단위, G1)
  // 묶음에 저장된 entity·term 끝은 지금 공식 표로 정규화한다(사용자 ID 병합·흡수된 키 뒤에도 옛 판정이 그대로 맞게). 표기 끝은 그대로
  const canonMemoKey = (k) => (typeof k === 'string' && /^(entity|term):/.test(k) ? canonStoredKey(k, null, { canon, scoped: null }) : k);
  const effective = new Map(bundle.memos.map((m) => [m.item_id, { subject: canonMemoKey(m.subject_node), target: canonMemoKey(m.target_node) }]));
  const seenSide = new Set();
  overrides.forEach((o, i) => {
    const p = `endpoint_overrides[${i}]`;
    if (!units.has(o?.unit_id)) return err('UNKNOWN_UNIT', `${p}.unit_id`, `묶음에 없는 단위 ${o?.unit_id}`);
    if (!SIDES.has(o.side)) err('ENUM', `${p}.side`, 'side는 subject | target이다(메모 원래 칸 기준)');
    if (!Array.isArray(o.memo_ids) || !o.memo_ids.length) return err('ENDPOINT_OVERRIDE_INVALID', `${p}.memo_ids`, 'memo_ids를 하나 이상 적는다');
    checkRef(o.from, `${p}.from`);
    checkRef(o.to, `${p}.to`);
    checkConfidence(o.confidence, `${p}.confidence`);
    if (!isNonEmptyString(o.rationale)) err('SCHEMA', `${p}.rationale`, 'rationale을 적는다');
    if (!Array.isArray(o.supporting_evidence) || !o.supporting_evidence.length) err('QUOTE_LOCATION', `${p}.supporting_evidence`, '원문 근거를 하나 이상 적는다');
    else o.supporting_evidence.forEach((ev, j) => checkEvidence(ev, `${p}.supporting_evidence[${j}]`));
    const toKey = canon.keyOfRef(o.to);
    for (const id of o.memo_ids) {
      const m = memoById.get(id);
      if (!m || m.unit_id !== o.unit_id) { err('ENDPOINT_OVERRIDE_INVALID', `${p}.memo_ids`, `${id}는 단위 ${o.unit_id}의 메모가 아니다`); continue; }
      if (!SIDES.has(o.side)) continue;
      const orig = canonMemoKey(o.side === 'subject' ? m.subject_node : m.target_node);
      const fromKey = o.from?.ref === 'surface' ? (o.from.name && orig.endsWith(`:${variantKey(o.from.name)}`) ? orig : null) : canon.keyOfRef(o.from);
      if (fromKey !== orig) err('ENDPOINT_OVERRIDE_INVALID', `${p}.from`, `${id}의 ${o.side} 원래 끝점(${orig})과 다르다`);
      const k = `${id}#${o.side}`;
      if (seenSide.has(k)) err('ENDPOINT_OVERRIDE_INVALID', `${p}.memo_ids`, `${id} ${o.side}를 두 번 보정했다`);
      seenSide.add(k);
      if (toKey) effective.get(id)[o.side] = toKey;
    }
  });
  const effPair = (id) => {
    const e = effective.get(id);
    return pairKeyOf(e.subject, e.target);
  };
  // 같은 묶음 안에서 (보정 뒤) 같은 쌍이 두 단위 이상에 걸림(경고). 두 보정이 새 쌍으로 모인 경우도 잡는다
  const unitsOfPair = new Map();
  for (const [id] of effective) {
    const pk = effPair(id);
    if (!unitsOfPair.has(pk)) unitsOfPair.set(pk, new Set());
    unitsOfPair.get(pk).add(memoById.get(id).unit_id);
  }
  for (const [pk, us] of unitsOfPair) if (us.size > 1) warn('SAME_BUNDLE_PAIR_OVERLAP', [...us].sort().join(','), `(보정 뒤) 같은 쌍 ${pk}이 단위 ${[...us].sort().join(', ')}에 걸린다. 두 단위 기록을 맞춘다`);

  // 관계 기록
  const linkIds = new Set();
  const linkById = new Map();
  const idRe = new RegExp(`^${bundle.bundle_id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}__(\\d{3})$`);
  const covered = new Map(); // memo → 'link' | 'excluded'
  links.forEach((l, i) => {
    const p = `candidate_links[${i}]`;
    if (!l || typeof l !== 'object') return err('SCHEMA', p, '객체여야 한다');
    for (const f of MERGER_ONLY_FIELDS) if (f in l) err('FORBIDDEN_FIELD', `${p}.${f}`, `${f}는 쓰지 않는다(병합기 전용 또는 미사용)`);
    if (!isNonEmptyString(l.link_id) || !idRe.test(l.link_id) || l.link_id.endsWith('__000')) err('SCHEMA', `${p}.link_id`, `link_id는 "${bundle.bundle_id}__001" 형식이다`);
    else if (linkIds.has(l.link_id)) err('SCHEMA', `${p}.link_id`, `link_id 중복: ${l.link_id}`);
    linkIds.add(l.link_id);
    linkById.set(l.link_id, { ...l, _i: i });
    if (!units.has(l.unit_id)) err('UNKNOWN_UNIT', `${p}.unit_id`, `묶음에 없는 단위 ${l.unit_id}`);
    if (l.link_type !== 'relation') err('SCHEMA', `${p}.link_type`, 'link_type은 relation이다');
    if (!Array.isArray(l.subject) || l.subject.length !== 1 || !Array.isArray(l.target) || l.target.length !== 1) err('SCHEMA', p, 'subject·target은 참조 하나짜리 배열이다');
    else { checkRef(l.subject[0], `${p}.subject[0]`); checkRef(l.target[0], `${p}.target[0]`); }
    if (typeof l.bidirectional !== 'boolean') err('SCHEMA', `${p}.bidirectional`, 'bidirectional은 true | false다');
    if (!RELATION_TYPES.has(l.relation_type)) err('ENUM', `${p}.relation_type`, `relation_type은 ${[...RELATION_TYPES].join(' | ')}다`);
    if (!EPISTEMIC.has(l.epistemic_status)) err('ENUM', `${p}.epistemic_status`, 'epistemic_status는 established | claimed다');
    if (!CONTEXT_SCOPES.has(l.context_scope)) err('ENUM', `${p}.context_scope`, `context_scope는 ${[...CONTEXT_SCOPES].join(' | ')}다`);
    if (!TEMPORAL_ANCHORS.has(l.temporal_anchor)) err('ENUM', `${p}.temporal_anchor`, 'temporal_anchor는 scene_present | past_before_scene이다');
    if (!PROGRESSIONS.has(l.progression)) err('ENUM', `${p}.progression`, `progression은 ${[...PROGRESSIONS].join(' | ')}다`);
    if (!ORDER_BASES.has(l.order_basis)) err('ENUM', `${p}.order_basis`, `order_basis는 ${[...ORDER_BASES].join(' | ')}다`);
    checkConfidence(l.confidence, `${p}.confidence`);
    const claimants = Array.isArray(l.claimants) ? l.claimants : null;
    if (!claimants) err('SCHEMA', `${p}.claimants`, 'claimants는 배열이다');
    else {
      claimants.forEach((c, j) => checkRef(c, `${p}.claimants[${j}]`));
      if (l.epistemic_status === 'claimed' && !claimants.length) err('CLAIMANT_REQUIRED', `${p}.claimants`, 'claimed는 말한 화자를 claimants에 적는다');
      if (l.epistemic_status === 'established' && claimants.length) err('CLAIMANT_REQUIRED', `${p}.claimants`, 'established는 claimants를 비운다');
    }
    if (!isNonEmptyString(l.rationale) || !l.rationale.includes('상태:') || !l.rationale.includes('선후·근거:')) err('RATIONALE_FORM', `${p}.rationale`, 'rationale은 "상태: … / 선후·근거: …" 형식이다');
    if (!Array.isArray(l.prev_link_ids)) err('SCHEMA', `${p}.prev_link_ids`, 'prev_link_ids는 배열이다');
    if (!Array.isArray(l.memo_ids) || !l.memo_ids.length) err('MEMO_NOT_COVERED', `${p}.memo_ids`, 'memo_ids를 하나 이상 적는다');
    for (const id of l.memo_ids ?? []) {
      const m = memoById.get(id);
      if (!m) { err('FOREIGN_MEMO', `${p}.memo_ids`, `묶음에 없는 메모 ${id}`); continue; }
      if (m.unit_id !== l.unit_id) err('FOREIGN_MEMO', `${p}.memo_ids`, `${id}는 단위 ${m.unit_id}의 메모다`);
      if (covered.get(id) === 'excluded') err('MEMO_CONFLICT', `${p}.memo_ids`, `${id}가 excluded_memos에도 있다`);
      covered.set(id, 'link');
    }
    for (const k of ['supporting_evidence', 'contradicting_evidence', 'search_hints']) if (!Array.isArray(l[k])) err('SCHEMA', `${p}.${k}`, `${k}는 배열이다`);
    const sup = Array.isArray(l.supporting_evidence) ? l.supporting_evidence : [];
    if (!sup.length) err('QUOTE_LOCATION', `${p}.supporting_evidence`, '원문 근거를 하나 이상 적는다');
    sup.forEach((ev, j) => checkEvidence(ev, `${p}.supporting_evidence[${j}]`));
    (Array.isArray(l.contradicting_evidence) ? l.contradicting_evidence : []).forEach((ev, j) => checkEvidence(ev, `${p}.contradicting_evidence[${j}]`));
    const memoScenes = new Set((l.memo_ids ?? []).map((id) => memoById.get(id)?.scene_id).filter(Boolean));
    if (sup.length && memoScenes.size && !sup.some((ev) => memoScenes.has(ev.scene_id))) err('MEMO_SCENE_EVIDENCE', `${p}.supporting_evidence`, '귀속 메모 장면의 원문 인용이 하나도 없다');
    // 끝점 = 귀속 메모의 유효 쌍(G1 ④)
    const pairs = new Set((l.memo_ids ?? []).filter((id) => memoById.get(id)).map(effPair));
    if (pairs.size > 1) err('ENDPOINT_MISMATCH', `${p}.memo_ids`, '귀속 메모들의 (보정 뒤) 쌍이 서로 다르다');
    const sk = l.subject?.[0] ? canon.keyOfRef(l.subject[0]) : null;
    const tk = l.target?.[0] ? canon.keyOfRef(l.target[0]) : null;
    if (pairs.size === 1 && sk && tk) {
      const want = [...pairs][0];
      const surf = (k, side) => (k?.startsWith('surface:') ? [...new Set((l.memo_ids ?? []).map((id) => effective.get(id)?.[side]).filter(Boolean))].concat([...new Set((l.memo_ids ?? []).map((id) => effective.get(id)?.[side === 'subject' ? 'target' : 'subject']).filter(Boolean))]).find((x) => x.endsWith(k.slice(7))) ?? k : k);
      if (pairKeyOf(surf(sk, 'subject'), surf(tk, 'target')) !== want) err('ENDPOINT_MISMATCH', p, `subject·target이 귀속 메모의 (보정 뒤) 쌍(${want})과 다르다`);
    }
    // 배타 메모 섞기(G2 ①)
    const ms = (l.memo_ids ?? []).map((id) => memoById.get(id)).filter(Boolean);
    for (let a = 0; a < ms.length; a++) for (let b = a + 1; b < ms.length; b++) if (memosExclusive(ms[a], ms[b], ctx.routes)) err('EXCLUSIVE_BRANCH_CHAINED', `${p}.memo_ids`, `서로 배타적인 갈래의 메모 ${ms[a].item_id}·${ms[b].item_id}를 한 기록에 섞었다`);
    // anchor 형식
    if (l.anchor != null) {
      if (typeof l.anchor !== 'object' || !ANCHOR_KINDS.has(l.anchor.kind)) err('ENUM', `${p}.anchor.kind`, 'anchor.kind는 timeline | script다');
      else {
        if (!Array.isArray(l.anchor.evidence) || !l.anchor.evidence.length) err('ANCHOR_REQUIRED', `${p}.anchor.evidence`, 'anchor는 원문 인용을 하나 이상 적는다');
        else l.anchor.evidence.forEach((ev, j) => checkEvidence(ev, `${p}.anchor.evidence[${j}]`));
        if (l.anchor.kind === 'timeline' && !store.has(l.anchor.scene_id)) err('ANCHOR_REQUIRED', `${p}.anchor.scene_id`, 'timeline anchor는 등록 장면 scene_id를 적는다');
      }
    }
  });
  excluded.forEach((x, i) => {
    const p = `excluded_memos[${i}]`;
    if (!units.has(x?.unit_id)) return err('UNKNOWN_UNIT', `${p}.unit_id`, `묶음에 없는 단위 ${x?.unit_id}`);
    const m = memoById.get(x.item_id);
    if (!m) return err('FOREIGN_MEMO', `${p}.item_id`, `묶음에 없는 메모 ${x.item_id}`);
    if (m.unit_id !== x.unit_id) err('FOREIGN_MEMO', `${p}.item_id`, `${x.item_id}는 단위 ${m.unit_id}의 메모다`);
    if (covered.get(x.item_id)) err('MEMO_CONFLICT', `${p}.item_id`, `${x.item_id}가 이미 ${covered.get(x.item_id) === 'link' ? 'candidate_links' : 'excluded_memos'}에 있다`);
    covered.set(x.item_id, 'excluded');
    if (!EXCLUDE_REASONS.has(x.reason)) err('ENUM', `${p}.reason`, `reason은 ${[...EXCLUDE_REASONS].join(' | ')}다`);
    if (!isNonEmptyString(x.note)) err('SCHEMA', `${p}.note`, 'note를 적는다');
    (Array.isArray(x.supporting_evidence) ? x.supporting_evidence : []).forEach((ev, j) => checkEvidence(ev, `${p}.supporting_evidence[${j}]`));
  });
  for (const u of bundle.units) {
    const missing = u.memo_ids.filter((id) => !covered.has(id));
    if (missing.length === u.memo_ids.length) err('UNIT_NOT_COVERED', u.unit_id, '이 단위를 candidate_links·excluded_memos 어디에도 적지 않았다');
    else if (missing.length) err('MEMO_NOT_COVERED', u.unit_id, `빠진 메모: ${missing.join(', ')}`);
  }

  // 사슬: prev_link_ids, 순환, 배타, 순서 근거, anchor
  // 회고 메모(refers_to_past)가 있어도 판정자가 관계를 발화 장면 현재의 것(scene_present)으로 적었으면 과거 기록으로 보지 않는다(경고만).
  // 회상 장면(flashback) 메모만으로 된 기록은 과거다. 앞선 성립을 되풀이한 회상 메모가 그 성립 기록에 합쳐진 경우(규칙 3.2)는
  // 현재 메모가 기록의 위치를 정하므로 과거로 보지 않는다(본 실행 1회차 감사 뒤).
  const isFlashback = (id) => memoById.get(id)?.chronology_type === 'flashback';
  const isPastish = (l) => l.temporal_anchor === 'past_before_scene' || ((l.memo_ids ?? []).filter((id) => memoById.get(id)).length > 0 && (l.memo_ids ?? []).filter((id) => memoById.get(id)).every(isFlashback));
  // 연표 위치 범위: 과거 기록은 timeline anchor 장면, 현재 기록은 귀속 메모 장면들의 최소~최대
  const posOf = (l) => {
    if (isPastish(l)) {
      const t = l.anchor?.kind === 'timeline' ? ctx.timeline.get(l.anchor.scene_id) : null;
      return t ? { min: t.history_order, max: t.history_order } : null;
    }
    const hs = (l.memo_ids ?? []).filter((id) => !isFlashback(id)).map((id) => ctx.timeline.get(memoById.get(id)?.scene_id)?.history_order).filter((x) => x !== undefined);
    return hs.length ? { min: Math.min(...hs), max: Math.max(...hs) } : null;
  };
  const isBranchOnly = (l) => l.context_scope === 'branch' || ((l.memo_ids ?? []).length && (l.memo_ids ?? []).every((id) => memoById.get(id)?.in_branch_option));
  /** anchor 장면이 발화 장면보다 앞인가: true | false | null(장면 번호로 정할 수 없음) */
  const anchorBefore = (a, sp) => {
    if (a === sp) return false;
    const ta = ctx.timeline.get(a);
    const ts = ctx.timeline.get(sp);
    if (ta && ts && ta.history_order !== ts.history_order) return ta.history_order < ts.history_order;
    const ma = store.meta(a);
    const ms = store.meta(sp);
    if (ma?.title_id !== ms?.title_id) return ta && ts ? null : true; // 다른 이야기: 연표가 같으면 정할 수 없고, 연표 밖이면 원문 인용을 믿는다
    const r = ctx.routes.precedes?.(a, sp);
    if (r !== null && r !== undefined) return r;
    if (['lost_relics', 'event_lost_relics'].includes(ma.category)) return null; // 수집형 기록은 슬롯 번호로 앞뒤를 정하지 않는다
    return ma.index_in_title < ms.index_in_title;
  };
  const referencedBy = new Map();
  for (const l of links) for (const pid of Array.isArray(l?.prev_link_ids) ? l.prev_link_ids : []) {
    if (!referencedBy.has(pid)) referencedBy.set(pid, []);
    referencedBy.get(pid).push(l);
  }
  links.forEach((l, i) => {
    if (!l || typeof l !== 'object' || !Array.isArray(l.prev_link_ids)) return;
    const p = `candidate_links[${i}]`;
    if (CHAINED.has(l.progression) && !l.prev_link_ids.length) err('PROGRESSION_AND_PREV', `${p}.prev_link_ids`, `${l.progression}는 앞선 기록을 prev_link_ids에 적는다`);
    if (['initial', 'standalone'].includes(l.progression) && l.prev_link_ids.length) err('PROGRESSION_AND_PREV', `${p}.prev_link_ids`, `${l.progression}에는 prev_link_ids를 적지 않는다`);
    if (l.progression === 'changes_from' && !['script', 'official_timeline'].includes(l.order_basis)) err('ORDER_BASIS_INVALID', `${p}.order_basis`, 'changes_from은 script | official_timeline 근거로만 잇는다');
    if (!l.prev_link_ids.length && l.order_basis !== 'not_applicable' && ORDER_BASES.has(l.order_basis)) err('ORDER_BASIS_INVALID', `${p}.order_basis`, '앞 기록이 없으면 order_basis는 not_applicable이다');
    if (l.prev_link_ids.length && l.order_basis === 'not_applicable') err('ORDER_BASIS_INVALID', `${p}.order_basis`, '앞 기록이 있으면 script | official_timeline | unknown 중 하나다');
    for (const pid of l.prev_link_ids) {
      const prev = linkById.get(pid);
      if (!prev) { err('PROGRESSION_AND_PREV', `${p}.prev_link_ids`, `없는 기록 ${pid}`); continue; }
      if (prev.unit_id !== l.unit_id) err('PROGRESSION_AND_PREV', `${p}.prev_link_ids`, `${pid}는 다른 단위의 기록이다`);
      const pa = (prev.memo_ids ?? []).filter((id) => memoById.get(id)).map(effPair);
      const pb = (l.memo_ids ?? []).filter((id) => memoById.get(id)).map(effPair);
      if (pa.length && pb.length && pa[0] !== pb[0]) err('ENDPOINT_MISMATCH', `${p}.prev_link_ids`, `${pid}와 (보정 뒤) 쌍이 다르다`);
      const ma = (prev.memo_ids ?? []).map((id) => memoById.get(id)).filter(Boolean);
      const mb = (l.memo_ids ?? []).map((id) => memoById.get(id)).filter(Boolean);
      if (ma.some((x) => mb.some((y) => memosExclusive(x, y, ctx.routes)))) err('EXCLUSIVE_BRANCH_CHAINED', `${p}.prev_link_ids`, `${pid}와 서로 배타적인 갈래의 기록을 이었다`);
      if (isBranchOnly(prev) && !isBranchOnly(l)) err('EXCLUSIVE_BRANCH_CHAINED', `${p}.prev_link_ids`, `${pid}는 한 갈래 안 기록이다. 합류 뒤 공통 기록은 갈래 밖(분기 전) 기록에 잇는다`);
      if (l.order_basis === 'official_timeline') {
        // 연표 번호 없는 장면의 현재 메모는 연표 비교에서 빠진다(본 실행 1회차 6·7차 감사: crown_03)
        for (const x of [prev, l]) if (!isPastish(x)) {
          const noTl = (x.memo_ids ?? []).filter((id) => memoById.get(id) && !isFlashback(id) && ctx.timeline.get(memoById.get(id).scene_id)?.history_order === undefined);
          if (noTl.length) warn('TIMELINE_UNKNOWN_MEMO', `${p}.order_basis`, `official_timeline인데 ${x.link_id}에 연표 번호 없는 장면 메모(${noTl.join(', ')})가 있다. 그 메모가 앞 성립의 회고가 아니면 연표 순서를 보장할 수 없다(rationale에 밝히거나 연표 있는 기록에서 잇는다)`);
        }
        const a = posOf(prev);
        const b = posOf(l);
        if (!a || !b) err('ORDER_BASIS_INVALID', `${p}.order_basis`, `official_timeline인데 ${!a ? pid : l.link_id}의 연표 위치가 없다(회고는 timeline anchor)`);
        else if (a.max >= b.min) err('ORDER_BASIS_INVALID', `${p}.order_basis`, `연표 순서가 앞서지 않는다(${a.min}~${a.max} → ${b.min}~${b.max}). 같은 연표 단위면 script 근거를 쓰고, 여러 장면을 묶었으면 변화 시점에서 나눈다`);
      }
      // 같은 장면 안 줄 순서(과거 기록·공유 메모는 빼고 본다)
      if (!isPastish(prev) && !isPastish(l)) {
        const shared = new Set((prev.memo_ids ?? []).filter((id) => (l.memo_ids ?? []).includes(id)));
        const span = (x) => (x.memo_ids ?? []).filter((id) => !shared.has(id)).map((id) => memoById.get(id)).filter(Boolean);
        const rev = span(prev).flatMap((pm) => span(l).filter((cm) => pm.scene_id === cm.scene_id && pm.line_start > cm.line_end).map((cm) => [pm, cm]))[0];
        if (rev) warn('SAME_SCENE_LINE_REVERSED', `${p}.prev_link_ids`, `${pid}의 ${rev[0].item_id}(L${rev[0].line_start})가 같은 장면 ${rev[0].scene_id}에서 이 기록의 ${rev[1].item_id}(L${rev[1].line_end})보다 뒤다`);
      }
      if (l.order_basis === 'script') {
        const a = posOf(prev);
        const b = posOf(l);
        if (a && b && a.min > b.max && !(l.contradicting_evidence ?? []).length) warn('TIMELINE_CONFLICTS_WITH_SCRIPT', `${p}.order_basis`, `script로 이었는데 연표는 반대(${a.min} → ${b.max})이고 contradicting_evidence가 비었다`);
      }
    }
    // anchor 필수(G3, 8.2-4)
    if (isPastish(l)) {
      const usesOrder = ['official_timeline', 'script'].includes(l.order_basis) || (referencedBy.get(l.link_id) ?? []).some((n) => ['official_timeline', 'script'].includes(n.order_basis) || n.progression === 'changes_from');
      if (usesOrder && !l.anchor) err('ANCHOR_REQUIRED', `${p}.anchor`, '회고·회상 기록을 순서에 쓰려면 성립 시점 anchor를 적는다(없으면 발화 이전까지만, 순서 unknown)');
      if (l.anchor?.kind === 'timeline' && store.has(l.anchor.scene_id)) {
        // 귀속 메모의 모든 발화 장면보다 앞이어야 한다
        for (const sp of [...new Set((l.memo_ids ?? []).map((id) => memoById.get(id)?.scene_id).filter(Boolean))]) {
          const r = anchorBefore(l.anchor.scene_id, sp);
          if (r === false) err('ANCHOR_REQUIRED', `${p}.anchor.scene_id`, `anchor ${l.anchor.scene_id}가 발화 장면 ${sp}보다 앞이 아니다`);
          else if (r === null) err('ANCHOR_REQUIRED', `${p}.anchor.scene_id`, `anchor ${l.anchor.scene_id}와 발화 장면 ${sp}의 앞뒤를 장면 번호·연표로 정할 수 없다(병렬 루트·수집형 기록·같은 연표 번호). kind: script로 원문 인용을 적는다`);
        }
      }
    }
    if (!isPastish(l) && !l.anchor && (l.memo_ids ?? []).some((id) => memoById.get(id)?.refers_to_past)) warn('PAST_MEMO_IN_PRESENT', p, '회고 메모가 있는데 scene_present다. 관계가 발화 장면 현재에 성립·유지되는지 본다(과거 관계면 past_before_scene과 anchor)');
    // 주장 기록에 메모가 많으면 그 사이 수락·실행·전환이 묻혔는지 본다(본 실행 1회차 감사)
    if (l.epistemic_status === 'claimed' && (l.memo_ids ?? []).length >= CLAIM_MANY_MEMOS) warn('CLAIM_MANY_MEMOS', p, `claimed 기록 하나에 메모 ${(l.memo_ids ?? []).length}건이다. 그 사이 현장 수락·실행(established)이나 상태 변화가 끼었는지 본다(3.2·3.4절)`);
    // 확립 경고
    if (l.epistemic_status === 'established' && (l.memo_ids ?? []).length && (l.memo_ids ?? []).every((id) => memoById.get(id)?.epistemic_type === 'character_claim')) warn('ESTABLISHED_FROM_CLAIM_ONLY', p, '귀속 메모가 모두 주장인데 established다. 지문·연출로 확인했는지 본다');
  });
  // 순환
  const visiting = new Set();
  const done = new Set();
  const dfs = (id) => {
    if (done.has(id)) return false;
    if (visiting.has(id)) return true;
    visiting.add(id);
    const cyc = (linkById.get(id)?.prev_link_ids ?? []).some((p) => linkById.has(p) && dfs(p));
    visiting.delete(id);
    done.add(id);
    return cyc;
  };
  for (const id of linkById.keys()) if (dfs(id)) { err('PROGRESSION_AND_PREV', id, 'prev_link_ids에 순환이 있다'); break; }

  // 병합 제안
  const sids = new Set();
  (Array.isArray(shard.merge_suggestions) ? shard.merge_suggestions : []).forEach((m, i) => {
    const p = `merge_suggestions[${i}]`;
    if (!m || typeof m !== 'object') return err('MERGE_SUGGESTION', p, '객체여야 한다');
    if (!isNonEmptyString(m.suggestion_id) || !new RegExp(`^${bundle.bundle_id}__M\\d{2}$`).test(m.suggestion_id) || sids.has(m.suggestion_id)) err('MERGE_SUGGESTION', `${p}.suggestion_id`, `suggestion_id는 "${bundle.bundle_id}__M01" 형식이고 겹치지 않는다`);
    sids.add(m.suggestion_id);
    if (!Array.isArray(m.unit_ids) || !m.unit_ids.length || m.unit_ids.some((u) => !units.has(u))) err('MERGE_SUGGESTION', `${p}.unit_ids`, 'unit_ids는 이 묶음 단위 하나 이상이다');
    if (!Array.isArray(m.targets) || m.targets.length < 2) err('MERGE_SUGGESTION', `${p}.targets`, 'targets는 둘 이상이다');
    else {
      m.targets.forEach((t, j) => checkRef(t, `${p}.targets[${j}]`));
      const keys = m.targets.map((t) => canon.keyOfRef(t)).filter(Boolean);
      if (keys.length >= 2 && new Set(keys).size === 1) warn('MERGE_SAME_ID', p, '이미 같은 공식 대상(병합·전환 포함)이다');
    }
    if (!['유력한 해석', '가능성'].includes(m.confidence)) err('MERGE_SUGGESTION', `${p}.confidence`, 'confidence는 유력한 해석 | 가능성이다');
    if (!isNonEmptyString(m.rationale)) err('MERGE_SUGGESTION', `${p}.rationale`, 'rationale을 적는다');
    if (!Array.isArray(m.supporting_evidence) || !m.supporting_evidence.length) err('MERGE_SUGGESTION', `${p}.supporting_evidence`, '원문 근거를 하나 이상 적는다');
    else m.supporting_evidence.forEach((ev, j) => checkEvidence(ev, `${p}.supporting_evidence[${j}]`));
  });
  // 검색 예산
  let total = 0;
  for (const [uid, n] of ctx.termCounts ?? []) {
    total += n;
    if (n > PAIR_TERM_BUDGET) warn('BUDGET_EXCEEDED', uid, `쌍 고유 검색어가 ${n}개다(한도 ${PAIR_TERM_BUDGET})`);
    if (n < PAIR_TERM_BUDGET) continue;
    for (const l of links.filter((x) => x?.unit_id === uid && x.confidence === '판단 보류')) if (!String(l.rationale ?? '').includes(SEARCH_BUDGET_TAG)) warn('BUDGET_TAG_MISSING', l.link_id, `쌍 고유 검색어 ${n}개를 다 썼다. 예산 때문에 판단 보류했으면 rationale에 ${SEARCH_BUDGET_TAG}를 적는다`);
  }
  if (total > BUNDLE_TERM_BUDGET) warn('BUDGET_EXCEEDED', bundle.bundle_id, `묶음 고유 검색어가 ${total}개다(한도 ${BUNDLE_TERM_BUDGET})`);
  return { errors, warnings, retracted };
};

// ---------------------------------------------------------------------------
// 병합(finish): 철회(묶음 base_increment, 8.1-1)·새 주인(회차 순서), evidence_scenes(반박·anchor 포함, 8.2-5)

/**
 * entries: [{ bundle, shard, wave }], retraction: makeRetraction 결과(없으면 철회 없음)
 * 반환: 단위(쌍)마다 마지막 주인의 판정만 남기고, 철회된 장면 메모를 뺀다
 */
export const effectiveDEntries = (entries, retraction = null) => {
  const ordered = [...entries].sort((a, b) => a.wave - b.wave || cmpStr(a.bundle.bundle_id, b.bundle.bundle_id));
  // 새 주인은 메모 단위다(정리 회차 2.10절): 뒤 회차 묶음이 같은 메모를 담으면 그 메모는 뒤 묶음 것이다.
  // 쌍 전체를 옮기면 쌍 단위와 같고, 보정으로 메모 일부만 옮겨 간 단위는 남은 메모의 판정을 그대로 둔다
  const memoOwner = new Map(); // item_id → bundle_id
  for (const e of ordered) for (const m of e.bundle.memos) memoOwner.set(m.item_id, e.bundle.bundle_id);
  const retracted = (e, m) => Boolean(retraction?.isRetracted(e.bundle.base_increment ?? null, m.scene_id));
  const withdrawnPairs = new Set();
  const out = ordered.map((e) => {
    const keepUnits = new Set();
    const removed = [];
    const moved = [];
    const mine = (m) => memoOwner.get(m.item_id) === e.bundle.bundle_id;
    for (const u of e.bundle.units) {
      const unitMemos = e.bundle.memos.filter((m) => m.unit_id === u.unit_id);
      // 철회를 먼저 본다: 바뀐 장면을 다시 추출해 같은 item_id가 증분 묶음에 들어가도(다른 쌍일 수 있다, 설계 2.11 toy_shop_04) 옛 메모는 철회일 뿐 이관이 아니다
      const unretracted = unitMemos.filter((m) => !retracted(e, m));
      if (unitMemos.length && !unretracted.length) { withdrawnPairs.add(u.pair_key); removed.push({ unit_id: u.unit_id, reason: 'withdrawn_pair' }); continue; }
      const live = unretracted.filter(mine);
      if (!live.length) { removed.push({ unit_id: u.unit_id, reason: 'new_owner' }); continue; }
      const movedIds = unretracted.filter((m) => !mine(m)).map((m) => m.item_id);
      if (movedIds.length) moved.push({ unit_id: u.unit_id, memo_ids: movedIds });
      keepUnits.add(u.unit_id);
    }
    const liveMemo = new Set(e.bundle.memos.filter((m) => keepUnits.has(m.unit_id) && mine(m) && !retracted(e, m)).map((m) => m.item_id));
    const shard = {
      ...e.shard,
      candidate_links: (e.shard.candidate_links ?? []).filter((l) => keepUnits.has(l.unit_id)).map((l) => ({ ...l, memo_ids: l.memo_ids.filter((id) => liveMemo.has(id)) })).filter((l) => l.memo_ids.length),
      excluded_memos: (e.shard.excluded_memos ?? []).filter((x) => keepUnits.has(x.unit_id) && liveMemo.has(x.item_id)),
      endpoint_overrides: (e.shard.endpoint_overrides ?? []).filter((o) => keepUnits.has(o.unit_id)).map((o) => ({ ...o, memo_ids: o.memo_ids.filter((id) => liveMemo.has(id)) })).filter((o) => o.memo_ids.length),
    };
    return { ...e, shard, removed, moved, liveMemo };
  });
  // 옛 쌍이 철회됐어도 같은 쌍을 뒤 묶음(증분 회차)이 새 메모로 다시 가지면 철회된 쌍이 아니다
  for (const e of out) for (const u of e.bundle.units) if (!e.removed.some((r) => r.unit_id === u.unit_id)) withdrawnPairs.delete(u.pair_key);
  return { entries: out, withdrawnPairs };
};

export const evidenceScenesOf = (l) => [...new Set([
  ...(l.supporting_evidence ?? []).map((e) => e.scene_id),
  ...(l.contradicting_evidence ?? []).map((e) => e.scene_id),
  ...(l.anchor?.scene_id ? [l.anchor.scene_id] : []),
  ...(l.anchor?.evidence ?? []).map((e) => e.scene_id),
].filter(Boolean))].sort(cmpStr);

/** 단위 상태 층(감사 2.10절) */
export const unitStratum = (unit, links) => {
  if (!links.length) return 'all_excluded';
  if (links.some((l) => ['changes_from', 'contradicts', 'reinterprets'].includes(l.progression))) return 'has_change';
  return unit.memo_ids.length >= 2 ? 'multi_steady' : 'single_memo';
};

export const mergeD = ({ entries, canon, timeline, releaseDates, store, effPairs = null }) => {
  const relations = [];
  const pairStatus = [];
  const excluded = [];
  const merges = [];
  const pairOwners = new Map(); // 보정 뒤 쌍 → [{ bundle_id, unit_id }]
  for (const e of entries) {
    const memoById = new Map(e.bundle.memos.map((m) => [m.item_id, m]));
    const eff = new Map(e.bundle.memos.map((m) => [m.item_id, { subject: m.subject_node, target: m.target_node }]));
    for (const o of e.shard.endpoint_overrides ?? []) for (const id of o.memo_ids) if (eff.has(id)) eff.get(id)[o.side] = canon.keyOfRef(o.to) ?? eff.get(id)[o.side];
    for (const u of e.bundle.units) {
      if (e.removed.some((r) => r.unit_id === u.unit_id)) continue;
      const links = e.shard.candidate_links.filter((l) => l.unit_id === u.unit_id);
      const live = u.memo_ids.filter((id) => e.liveMemo.has(id));
      // effPairs(effectiveMemoPairs)가 있으면 사용자 병합·흡수 ID·이야기별 별칭까지 반영한 쌍으로 겹침을 본다
      const pairs = new Set(live.map((id) => effPairs?.get(id)?.pair ?? pairKeyOf(eff.get(id).subject, eff.get(id).target)));
      for (const pk of pairs) {
        if (!pairOwners.has(pk)) pairOwners.set(pk, []);
        pairOwners.get(pk).push({ bundle_id: e.bundle.bundle_id, unit_id: u.unit_id });
      }
      pairStatus.push({ pair_key: u.pair_key, bundle_id: e.bundle.bundle_id, unit_id: u.unit_id, wave: e.wave, memos: live.length, links: links.length, excluded: e.shard.excluded_memos.filter((x) => x.unit_id === u.unit_id).length, stratum: unitStratum({ memo_ids: live }, links), effective_pairs: [...pairs].sort(cmpStr) });
      for (const l of links) {
        const scenes = evidenceScenesOf(l);
        const memoScenes = [...new Set(l.memo_ids.map((id) => memoById.get(id)?.scene_id).filter(Boolean))];
        const timelineInfo = [...new Set([...memoScenes, ...(l.anchor?.scene_id ? [l.anchor.scene_id] : [])])].map((sid) => ({ scene_id: sid, ...(timeline.get(sid) ?? {}) })).filter((x) => x.history_order !== undefined);
        const titles = [...new Set(memoScenes.map((sid) => store.meta(sid)?.title_id).filter(Boolean))];
        relations.push({ ...l, bundle_id: e.bundle.bundle_id, wave: e.wave, pair_key: u.pair_key, evidence_scenes: [...new Set([...scenes, ...memoScenes])].sort(cmpStr), timeline_info: timelineInfo, release_dates: Object.fromEntries(titles.map((t) => [t, releaseDates?.get?.(t)?.release_date ?? null])) });
      }
    }
    for (const x of e.shard.excluded_memos) excluded.push({ ...x, bundle_id: e.bundle.bundle_id });
    for (const m of e.shard.merge_suggestions ?? []) merges.push({ ...m, bundle_id: e.bundle.bundle_id, wave: e.wave });
  }
  const overlaps = [...pairOwners].filter(([, xs]) => xs.length > 1).map(([pair_key, owners]) => ({ pair_key, owners, kind: new Set(owners.map((o) => o.bundle_id)).size > 1 ? 'cross_bundle' : 'same_bundle' }));
  return { relations, pairStatus, excluded, merges, pairMergeNeeded: overlaps };
};

// ---------------------------------------------------------------------------
// 정리 회차(DR<k>__, 설계 2.10절): 다른 묶음과 겹친 쌍의 메모 전체를 새 주인 묶음 하나가 다시 판정한다

/** 이야기별 표기 별칭(user_entity_merges.scoped_aliases): title_id → Map(variantKey → 노드) */
export const scopedAliasesOf = (userMerges, canon) => {
  const byTitle = new Map();
  for (const a of userMerges?.scoped_aliases ?? []) {
    const node = a.to?.ref === 'term' ? canon.termNode(a.to.term_key) : canon.entityNode(a.to?.entity_id);
    if (!node) throw new Error(`user_entity_merges: 별칭 대상이 없다 ${a.surface}`);
    for (const t of a.title_ids ?? []) {
      if (!byTitle.has(t)) byTitle.set(t, new Map());
      byTitle.get(t).set(variantKey(a.surface), node);
    }
  }
  return byTitle;
};

/**
 * 묶음에 저장된 노드 열쇠를 지금 공식 표·사용자 병합으로 정규화한다.
 * entity·term은 흡수된 ID·키와 id_merges·kind_redirects를 따라가고, unres:<이야기>:·gen: 표기는 그 이야기의 별칭이 있으면 그 대상이다
 * (D-0에서 이야기별 별칭은 A-2·참여자 다음, 일반 명사 판정 앞이므로 미해소·일반 명사 끝에만 걸린다)
 */
export const canonStoredKey = (key, titleId, { canon, scoped }) => {
  if (typeof key !== 'string') return key;
  if (key.startsWith('entity:')) return canon.entityNode(key.slice(7))?.key ?? key;
  if (key.startsWith('term:')) return canon.termNode(key.slice(5))?.key ?? key;
  if (key.startsWith('unres:')) {
    const rest = key.slice(6);
    const i = rest.lastIndexOf(':');
    return scoped?.get(rest.slice(0, i))?.get(rest.slice(i + 1))?.key ?? key;
  }
  if (key.startsWith('gen:')) return scoped?.get(titleId)?.get(key.slice(4))?.key ?? key;
  return key;
};

/** 노드 열쇠 → 참조(쌍 머리글용). entity·term은 공식 표에서, 표기는 알려진 참조에서 */
const refOfKey = (key, canon, known) => {
  if (key.startsWith('entity:')) return canon.entityNode(key.slice(7))?.ref ?? known.get(key) ?? null;
  if (key.startsWith('term:')) return canon.termNode(key.slice(5))?.ref ?? known.get(key) ?? null;
  return known.get(key) ?? null;
};

/**
 * effectiveDEntries 결과의 살아 있는 메모마다 보정·정규화 뒤 끝과 쌍.
 * 반환: Map(item_id → { subject, target, pair, bundle_id, unit_id, wave, overridden: { subject?: override, target?: override } })
 */
export const effectiveMemoPairs = (entries, { canon, scoped, titleOf }) => {
  const out = new Map();
  for (const e of entries) {
    const ov = new Map();
    for (const o of e.shard.endpoint_overrides ?? []) for (const id of o.memo_ids) ov.set(`${id}|${o.side}`, o);
    for (const m of e.bundle.memos) {
      if (!e.liveMemo.has(m.item_id)) continue;
      const t = titleOf(m.scene_id);
      const side = (s) => {
        const o = ov.get(`${m.item_id}|${s}`);
        if (o) return { key: canon.keyOfRef(o.to) ?? canonStoredKey(m[`${s}_node`], t, { canon, scoped }), o };
        return { key: canonStoredKey(m[`${s}_node`], t, { canon, scoped }), o: null };
      };
      const a = side('subject');
      const b = side('target');
      out.set(m.item_id, { subject: a.key, target: b.key, pair: pairKeyOf(a.key, b.key), bundle_id: e.bundle.bundle_id, unit_id: m.unit_id, wave: e.wave, overridden: { ...(a.o ? { subject: a.o } : {}), ...(b.o ? { target: b.o } : {}) } });
    }
  }
  return out;
};

/**
 * 정리 회차 대상: 보정·정규화 뒤 쌍의 메모가 둘 이상의 묶음에 흩어진 쌍(cross_bundle).
 * 같은 묶음 안 겹침은 한 판정자가 함께 보고 감사받았으므로 넣지 않는다.
 * 반환: [{ pair_key, owners: [{ bundle_id, unit_id }], memos: [{ entry, memo, eff }] }] (쌍 열쇠 순)
 */
export const planCleanup = (entries, effPairs) => {
  const byPair = new Map();
  const entryOf = new Map(entries.map((e) => [e.bundle.bundle_id, e]));
  for (const [id, eff] of effPairs) {
    if (!byPair.has(eff.pair)) byPair.set(eff.pair, []);
    byPair.get(eff.pair).push({ id, eff });
  }
  const out = [];
  for (const [pk, xs] of [...byPair].sort((a, b) => cmpStr(a[0], b[0]))) {
    if (new Set(xs.map((x) => x.eff.bundle_id)).size < 2) continue;
    const owners = [...new Map(xs.map((x) => [`${x.eff.bundle_id}|${x.eff.unit_id}`, { bundle_id: x.eff.bundle_id, unit_id: x.eff.unit_id }])).values()].sort((a, b) => cmpStr(`${a.bundle_id}|${a.unit_id}`, `${b.bundle_id}|${b.unit_id}`));
    const memos = xs.map((x) => {
      const entry = entryOf.get(x.eff.bundle_id);
      return { entry, memo: entry.bundle.memos.find((m) => m.item_id === x.id), eff: x.eff };
    });
    out.push({ pair_key: pk, owners, memos });
  }
  return out;
};

/** 옛 묶음의 살아 있는 메모를 새 주인 묶음(정리·증분 회차)에 넣을 모양으로: 끝은 보정·정규화 뒤 노드, 옛 판정 위치·옛 보정을 붙인다 */
const priorOwnedMemo = (memo, eff) => {
  const m = { ...memo, subject_node: eff.subject, target_node: eff.target, prior_owner: { bundle_id: eff.bundle_id, unit_id: eff.unit_id } };
  for (const side of ['subject', 'target']) {
    // 옛 보정으로 옮겨 온 끝은 다시 확인할 끝(prior_override). 별칭으로 풀린 표기는 D-0과 같이 scoped_alias, ID 병합은 원래 해소 그대로
    if (eff.overridden[side]) m[`${side}_resolved_by`] = 'prior_override';
    else if (memo[`${side}_node`] !== eff[side] && /^(unres|gen):/.test(memo[`${side}_node`])) m[`${side}_resolved_by`] = 'scoped_alias';
  }
  const po = Object.entries(eff.overridden).map(([side, o]) => ({ side, from: o.from, bundle_id: eff.bundle_id, confidence: o.confidence, rationale: o.rationale }));
  if (po.length) m.prior_override = po;
  return m;
};

/**
 * 정리 회차 묶음을 만든다. 메모의 끝은 보정·정규화 뒤 노드로 적고, 옛 판정 위치(prior_owner)와 옛 끝점 보정(prior_override)을 붙인다.
 * 옛 묶음·샤드·도장·감사 파일은 고치지 않는다. finish가 메모 단위 새 주인으로 옛 판정을 뺀다
 * prior(makePass3Prior 결과)가 있으면 증분 묶음과 같은 지난 판정 요약 칸을 넣는다(DR_PRIOR_TOOL 3절). 없으면 예전 모양 그대로
 */
export const buildCleanup = ({ run, plan, targets, canon, inputs, round, limits = {}, waveSize = WAVE_SIZE, write = true, prior = null }) => {
  const P = pathsOf(run);
  const { store } = inputs;
  const known = new Map();
  for (const t of targets) for (const o of t.owners) {
    const u = t.memos.find((x) => x.eff.bundle_id === o.bundle_id && x.eff.unit_id === o.unit_id)?.entry.bundle.units.find((y) => y.unit_id === o.unit_id);
    for (const n of [u?.node_a, u?.node_b]) if (n?.ref && !known.has(n.key)) known.set(n.key, n.ref);
  }
  for (const t of targets) for (const x of t.memos) for (const o of Object.values(x.eff.overridden)) { const k = canon.keyOfRef(o.to); if (k && !known.has(k)) known.set(k, o.to); }
  const byPair = new Map();
  const pairChanged = [];
  const unitsRaw = targets.map((t) => {
    const [a, b] = t.pair_key.split(' || ');
    const ms = t.memos.map(({ memo, eff }) => priorOwnedMemo(memo, eff));
    ms.sort((x, y) => store.sceneOrder.get(x.scene_id) - store.sceneOrder.get(y.scene_id) || x.line_start - y.line_start || cmpStr(x.item_id, y.item_id));
    byPair.set(t.pair_key, ms);
    let pj = {};
    if (prior) {
      const { notes, ...rest } = priorJudgmentsOf(t, prior);
      pairChanged.push(...notes.pair_changed);
      pj = rest;
    }
    const u = { pair_key: t.pair_key, node_a: { key: a, ref: refOfKey(a, canon, known) }, node_b: { key: b, ref: refOfKey(b, canon, known) }, memo_count: ms.length, order: store.sceneOrder.get(ms[0].scene_id), prior_owners: t.owners, ...pj };
    if (!u.node_a.ref || !u.node_b.ref) throw new Error(`정리 회차: 노드 참조를 찾지 못했다 ${t.pair_key}`);
    u.excerpt = excerptOfUnit({ ...u, unit_id: 'U000' }, ms, store);
    u.chars = u.excerpt.length;
    return u;
  });
  const packed = packUnits(unitsRaw, limits);
  const firstWave = Math.max(0, ...plan.bundles.map((b) => b.wave)) + 1;
  const prefix = `DR${round}`;
  const bundles = [];
  const planBundles = [];
  packed.forEach((pb, bi) => {
    const bundleId = `${prefix}__${pad(bi + 1)}`;
    const wave = firstWave + Math.floor(bi / waveSize);
    const units = pb.units.map((u, ui) => ({ unit_id: `U${pad(ui + 1)}`, pair_key: u.pair_key, node_a: u.node_a, node_b: u.node_b, memo_ids: byPair.get(u.pair_key).map((m) => m.item_id), prior_owners: u.prior_owners, ...(prior ? { prior_links: u.prior_links, prior_excluded: u.prior_excluded, prior_retracted: u.prior_retracted } : {}) }));
    const bundleMemos = units.flatMap((u) => byPair.get(u.pair_key).map((m) => ({ ...m, unit_id: u.unit_id })));
    for (const u of units) {
      const ms = bundleMemos.filter((m) => m.unit_id === u.unit_id);
      u.address_summary = addressSummary(u, ms, inputs);
      u.prior_pass2_context = priorContext(u, ms, inputs);
      u.ambiguous_endpoints = ms.filter((m) => !SURE_RESOLVERS.has(m.subject_resolved_by ?? 'participants') || !SURE_RESOLVERS.has(m.target_resolved_by ?? 'participants')).map((m) => ({ item_id: m.item_id, subject: { surface: m.subject, resolved_by: m.subject_resolved_by ?? 'participants', candidates: [] }, target: { surface: m.target, resolved_by: m.target_resolved_by ?? 'participants', candidates: [] } }));
    }
    const scriptText = units.map((u) => excerptOfUnit(u, bundleMemos.filter((m) => m.unit_id === u.unit_id), store)).join('\n\n');
    const scriptFile = path.join(P.bundles, `${bundleId}.excerpts.txt`);
    const bundle = { schema_version: PASS2_BUNDLE_SCHEMA_VERSION, kind: 'D', bundle_id: bundleId, run, wave, base_increment: plan.base_increment ?? null, cleanup_round: round, ...(prior ? { prior_source: 'pass3' } : {}), solo: pb.solo, script_file: relPath(scriptFile), units, memos: bundleMemos };
    const bundleText = stringifyBundle(bundle);
    if (write) {
      fs.mkdirSync(P.bundles, { recursive: true });
      fs.writeFileSync(scriptFile, `${scriptText}\n`);
      fs.writeFileSync(path.join(P.bundles, `${bundleId}.json`), bundleText);
    }
    bundles.push(bundle);
    planBundles.push({ bundle_id: bundleId, wave, units: units.length, memos: bundleMemos.length, solo: pb.solo, cleanup_round: round, ...(prior ? { prior_source: 'pass3', prior_json_chars: priorJsonCharsOf(units) } : {}), excerpt_chars: scriptText.length, bundle_json_chars: bundleText.length, total_input_chars: scriptText.length + bundleText.length, input: relPath(path.join(P.bundles, `${bundleId}.json`)), script: relPath(scriptFile), output: relPath(path.join(P.shards, `${bundleId}.json`)), validate: `node scripts/graph/pass2-d.mjs validate ${bundleId} --run=${run}` });
  });
  return { bundles, planBundles, firstWave, pairChanged };
};

// ---------------------------------------------------------------------------
// 증분 회차(DI<k>__, 설계 2.11): 증분에서 바뀐·지운·새 장면이 걸린 쌍 전체(남은 옛 메모 + 새 메모)를 새 주인 묶음이 다시 판정한다

export const incNoOf = (id) => {
  const m = /^inc_(\d{3})$/.exec(id ?? '');
  return m ? Number(m[1]) : 0;
};

/**
 * 증분 대상 쌍 = 옛 판 ∪ 새 판(설계 2.11-1).
 * entries: effectiveDEntries 결과(이 증분의 철회 반영), effPairs: effectiveMemoPairs 결과,
 * scope: inc_NNN.json, newMemos: 새 판 D-0 메모 중 새·바뀐 장면 것(pair_key는 정규화 뒤 쌍)
 * - 옛 판: 바뀐·지운 장면의 메모를 (지금 주인으로서) 가졌거나 그 장면을 근거·anchor로 인용한 옛 단위 → 그 단위 살아 있는 메모의 (보정·정규화 뒤) 쌍
 * - 새 판: 새 메모의 쌍
 * 철회 뒤 살아 있는 메모가 0건인 옛 단위(withdrawn_pair)는 맡지 않는다. effectiveDEntries가 옛 판정을 뺀다(2.11-3)
 * 반환: { targets: [{ pair_key, kind: 'new_pair' | 'revisit_pair', owners, old: [{ entry, memo, eff }], fresh: [memo] }], withdrawn: [{ bundle_id, unit_id, pair_key }] }
 */
export const planIncrement = ({ entries, effPairs, scope, newMemos }) => {
  const changed = new Set([...(scope.changed_scenes ?? []), ...(scope.deleted_scenes ?? [])].map((x) => x.scene_id));
  // 메모의 지금 주인(뒤 회차 묶음). 철회된 메모도 마지막으로 담은 묶음을 주인으로 본다(그 묶음 단위가 옛 판정을 가졌다)
  const owner = new Map();
  for (const e of entries) for (const m of e.bundle.memos) owner.set(m.item_id, e.bundle.bundle_id);
  const affected = new Set();
  const withdrawn = [];
  for (const e of entries) {
    for (const u of e.bundle.units) {
      const r = e.removed.find((x) => x.unit_id === u.unit_id);
      if (r?.reason === 'new_owner') continue;
      const mine = e.bundle.memos.filter((m) => m.unit_id === u.unit_id && owner.get(m.item_id) === e.bundle.bundle_id);
      const hit = mine.some((m) => changed.has(m.scene_id)) || (e.shard.candidate_links ?? []).some((l) => l.unit_id === u.unit_id && evidenceScenesOf(l).some((sid) => changed.has(sid)));
      if (!hit) continue;
      if (r?.reason === 'withdrawn_pair') { withdrawn.push({ bundle_id: e.bundle.bundle_id, unit_id: u.unit_id, pair_key: u.pair_key }); continue; }
      for (const m of mine) if (e.liveMemo.has(m.item_id) && effPairs.has(m.item_id)) affected.add(effPairs.get(m.item_id).pair);
    }
  }
  const fresh = new Map();
  for (const m of newMemos) {
    if (!fresh.has(m.pair_key)) fresh.set(m.pair_key, []);
    fresh.get(m.pair_key).push(m);
    affected.add(m.pair_key);
  }
  const entryOf = new Map(entries.map((e) => [e.bundle.bundle_id, e]));
  const old = new Map();
  for (const [id, eff] of effPairs) {
    if (!affected.has(eff.pair)) continue;
    const entry = entryOf.get(eff.bundle_id);
    if (!old.has(eff.pair)) old.set(eff.pair, []);
    old.get(eff.pair).push({ entry, memo: entry.bundle.memos.find((m) => m.item_id === id), eff });
  }
  const targets = [...affected].sort(cmpStr).map((pk) => {
    const xs = old.get(pk) ?? [];
    const owners = [...new Map(xs.map((x) => [`${x.eff.bundle_id}|${x.eff.unit_id}`, { bundle_id: x.eff.bundle_id, unit_id: x.eff.unit_id }])).values()].sort((a, b) => cmpStr(`${a.bundle_id}|${a.unit_id}`, `${b.bundle_id}|${b.unit_id}`));
    return { pair_key: pk, kind: xs.length ? 'revisit_pair' : 'new_pair', owners, old: xs, fresh: fresh.get(pk) ?? [] };
  });
  return { targets, withdrawn: withdrawn.sort((a, b) => cmpStr(`${a.bundle_id}|${a.unit_id}`, `${b.bundle_id}|${b.unit_id}`)) };
};

// 지난 판정 요약의 출처(DI_RULES 2절·6절): pass3 = Pass 3 확정본(검증을 거친 상태), pass2 = 옛 D 샤드 그대로
export const PASS3_VERIFIED_D_PATH = path.join(GRAPH_DATA_DIR, 'pass3', 'merged', 'verified_D_relations.json');
export const PASS3_RETRACTED_PATH = path.join(GRAPH_DATA_DIR, 'pass3', 'merged', 'retracted_links.json');
/** 확정본 기록을 옛 D 기록과 견줄 칸(이 순서로 pass3_changed에 적는다) */
export const PASS3_COMPARE_FIELDS = ['subject', 'target', 'bidirectional', 'relation_type', 'epistemic_status', 'claimants', 'context_scope', 'temporal_anchor', 'anchor', 'progression', 'prev_link_ids', 'order_basis', 'memo_ids', 'confidence'];
const PASS3_SET_FIELDS = new Set(['prev_link_ids', 'memo_ids', 'claimants']);

/**
 * Pass 3 확정본 색인. verified: verified_D_relations.json, retracted: retracted_links.json,
 * pass2Relations: 확정본이 출발한 D_relations.json의 relations(같은 link_id의 옛 기록, 3.2절 비교 기준),
 * ctx: { canon, scoped, titleOf } (끝의 대상 키: 공식 ID 정규화·사용자 병합·이야기별 별칭)
 */
export const makePass3Prior = ({ verified, retracted, pass2Relations, ctx }) => {
  const unitKey = (r) => `${r?.bundle_id}|${r?.unit_id}`;
  const relByUnit = new Map();
  for (const r of verified?.relations ?? []) {
    if (!relByUnit.has(unitKey(r))) relByUnit.set(unitKey(r), []);
    relByUnit.get(unitKey(r)).push(r);
  }
  const retByUnit = new Map();
  for (const x of retracted?.links ?? []) {
    if (x.kind !== 'D') continue;
    if (!retByUnit.has(unitKey(x.record))) retByUnit.set(unitKey(x.record), []);
    retByUnit.get(unitKey(x.record)).push(x);
  }
  return {
    ctx,
    relations: verified?.relations ?? [],
    relByUnit,
    retByUnit,
    verifiedIds: new Set((verified?.relations ?? []).map((r) => r.link_id)),
    retractedIds: new Set((retracted?.links ?? []).filter((x) => x.kind === 'D').map((x) => x.link_id)),
    pass2ById: new Map((pass2Relations ?? []).map((r) => [r.link_id, r])),
  };
};

/** 메모 ID에서 장면 ID(`<scene>__rln_NNN`) */
const sceneOfMemoId = (id) => String(id).replace(/__rln_\d+$/, '');

/** 끝(참조)의 대상 키: entity·term은 공식 표·사용자 병합으로 정규화, 표기는 기록 메모 이야기의 별칭이 있으면 그 대상 */
const endKeyOf = (ref, titles, ctx) => {
  if (!ref || typeof ref !== 'object') return null;
  const k = ctx.canon.keyOfRef(ref);
  if (ref.ref === 'surface' && k) {
    for (const t of titles) {
      const hit = ctx.scoped?.get(t)?.get(k.slice('surface:'.length));
      if (hit) return hit.key;
    }
  }
  return k ?? `${ref.ref}:${ref.entity_id ?? ref.term_key ?? variantKey(ref.name ?? '')}`;
};

/** 쌍 열쇠를 지금 공식 표·사용자 병합으로 정규화(쌍이 달라졌는지·옮겨 왔는지 볼 때) */
const canonPairKey = (pk, ctx) => (typeof pk === 'string' ? pairKeyOf(...pk.split(' || ').map((k) => canonStoredKey(k, null, ctx))) : pk);

/** 확정본 기록 → pass3 상태와 달라진 칸(3.2절). base: 같은 link_id의 옛 기록(없으면 new_record) */
export const pass3StatusOf = (rec, base, ctx) => {
  if (!base) return { pass3: 'new_record', pass3_changed: [] };
  const titlesOf = (r) => [...new Set((r.memo_ids ?? []).map((id) => ctx.titleOf?.(sceneOfMemoId(id))).filter(Boolean))];
  const titles = [...new Set([...titlesOf(rec), ...titlesOf(base)])];
  const norm = (r, k) => {
    if (k === 'subject' || k === 'target') return (r[k] ?? []).map((x) => endKeyOf(x, titles, ctx));
    if (k === 'claimants') return [...new Set((r[k] ?? []).map((x) => endKeyOf(x, titles, ctx)))].sort(cmpStr);
    if (PASS3_SET_FIELDS.has(k)) return [...new Set(r[k] ?? [])].sort(cmpStr);
    return r[k] ?? null;
  };
  const changed = PASS3_COMPARE_FIELDS.filter((k) => canonJson(norm(rec, k)) !== canonJson(norm(base, k)));
  return { pass3: changed.length ? 'changed' : 'confirmed', pass3_changed: changed };
};

/** 요약에 넣는 anchor: 종류·장면·줄 위치만(인용문 없음). 없으면 null */
export const priorAnchorOf = (a) => (a && typeof a === 'object'
  ? { kind: a.kind, ...(a.scene_id !== undefined ? { scene_id: a.scene_id } : {}), evidence: (a.evidence ?? []).map((e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end })) }
  : null);

const priorLinkOf = (l, memoIds, extra = null) => ({
  link_id: l.link_id,
  subject: l.subject?.[0]?.name ?? null,
  target: l.target?.[0]?.name ?? null,
  bidirectional: l.bidirectional,
  relation_type: l.relation_type,
  epistemic_status: l.epistemic_status,
  context_scope: l.context_scope,
  temporal_anchor: l.temporal_anchor,
  progression: l.progression,
  prev_link_ids: l.prev_link_ids,
  order_basis: l.order_basis,
  confidence: l.confidence,
  memo_ids: memoIds,
  ...(extra ? { claimants: (l.claimants ?? []).map((c) => c?.name ?? null), anchor: priorAnchorOf(l.anchor), ...extra } : {}),
  rationale: l.rationale,
});

/**
 * 옛 주인 단위들의 지난 판정(참고, 근거 아님): 이 쌍의 옛 메모를 담은 기록과 제외.
 * prior(makePass3Prior 결과)가 있으면 기록 요약은 Pass 3 확정본에서 만들고(3.2절) 철회 기록을 prior_retracted에 넣는다(3.3절).
 * 반환의 notes는 묶음에 넣지 않는다(build 출력용): 끝이 고쳐져 쌍이 달라진 기록
 * target: 증분 대상({ old }) 또는 정리 회차 대상({ memos }, 원소 모양은 old와 같다)
 * pass3 비교 기준은 같은 link_id의 pass2Relations 기록, 없으면 그 옛 주인 묶음 샤드의 같은 link_id 기록(DR_PRIOR_TOOL 3.1절), 둘 다 없으면 new_record
 */
export const priorJudgmentsOf = (target, prior = null) => {
  const old = target.old ?? target.memos;
  const ids = new Set(old.map((x) => x.memo.item_id));
  const links = [];
  const excluded = [];
  const retracted = [];
  const pairChanged = [];
  const seen = new Set();
  for (const x of old) {
    const e = x.entry;
    const key = `${e.bundle.bundle_id}|${x.eff.unit_id}`;
    if (seen.has(key)) continue;
    seen.add(key);
    if (!prior) {
      for (const l of e.shard.candidate_links ?? []) {
        if (l.unit_id !== x.eff.unit_id) continue;
        const memoIds = l.memo_ids.filter((id) => ids.has(id));
        if (!memoIds.length) continue;
        links.push(priorLinkOf(l, memoIds));
      }
    } else {
      const unitPair = e.bundle.units.find((u) => u.unit_id === x.eff.unit_id)?.pair_key ?? null;
      for (const r of prior.relByUnit.get(key) ?? []) {
        const memoIds = (r.memo_ids ?? []).filter((id) => ids.has(id));
        if (!memoIds.length) continue;
        const base = prior.pass2ById.get(r.link_id) ?? (e.shard.candidate_links ?? []).find((l) => l.link_id === r.link_id) ?? null;
        links.push(priorLinkOf(r, memoIds, pass3StatusOf(r, base, prior.ctx)));
        if (unitPair && r.pair_key && canonPairKey(r.pair_key, prior.ctx) !== canonPairKey(unitPair, prior.ctx)) pairChanged.push({ link_id: r.link_id, unit_pair_key: unitPair, pair_key: r.pair_key });
      }
      // 확정본에도 철회 목록에도 없는 옛 기록(Pass 3 범위 밖)은 샤드 그대로
      for (const l of e.shard.candidate_links ?? []) {
        if (l.unit_id !== x.eff.unit_id || prior.verifiedIds.has(l.link_id) || prior.retractedIds.has(l.link_id)) continue;
        const memoIds = l.memo_ids.filter((id) => ids.has(id));
        if (!memoIds.length) continue;
        links.push(priorLinkOf(l, memoIds, { pass3: 'unvalidated', pass3_changed: [] }));
      }
      for (const t of prior.retByUnit.get(key) ?? []) {
        const r = t.record;
        const memoIds = (r.memo_ids ?? []).filter((id) => ids.has(id));
        if (!memoIds.length) continue;
        retracted.push({ link_id: t.link_id, subject: r.subject?.[0]?.name ?? null, target: r.target?.[0]?.name ?? null, bidirectional: r.bidirectional, relation_type: r.relation_type, epistemic_status: r.epistemic_status, context_scope: r.context_scope, progression: r.progression, memo_ids: memoIds, codes: [...new Set(t.codes ?? [])], rationale: r.rationale });
      }
    }
    for (const ex of e.shard.excluded_memos ?? []) if (ex.unit_id === x.eff.unit_id && ids.has(ex.item_id)) excluded.push({ bundle_id: e.bundle.bundle_id, item_id: ex.item_id, reason: ex.reason, note: ex.note });
  }
  if (!prior) return { prior_links: links, prior_excluded: excluded };
  return { prior_links: links, prior_excluded: excluded, prior_retracted: retracted, notes: { pair_changed: pairChanged } };
};

/** 확정본 기록 가운데 쌍이 이 대상 쌍과 같은데 옛 주인 단위의 것이 아닌 기록(다른 단위에서 옮겨 온 기록, 묶음에 넣지 않는다) */
export const movedInPass3Records = (targets, prior) => {
  const byPair = new Map(targets.map((t) => [t.pair_key, new Set(t.owners.map((o) => `${o.bundle_id}|${o.unit_id}`))]));
  const out = [];
  for (const r of prior.relations) {
    const owners = byPair.get(canonPairKey(r.pair_key, prior.ctx));
    if (owners && !owners.has(`${r.bundle_id}|${r.unit_id}`)) out.push({ link_id: r.link_id, pair_key: r.pair_key, bundle_id: r.bundle_id, unit_id: r.unit_id });
  }
  return out;
};

/** 묶음들의 지난 판정 요약 합계(plan.increments의 prior_counts) */
export const priorCountsOf = (bundles) => {
  const units = bundles.flatMap((b) => b.units);
  const links = units.flatMap((u) => u.prior_links ?? []);
  const n = (v) => links.filter((l) => l.pass3 === v).length;
  return { links: links.length, confirmed: n('confirmed'), changed: n('changed'), new_record: n('new_record'), unvalidated: n('unvalidated'), retracted: units.reduce((s, u) => s + (u.prior_retracted?.length ?? 0), 0) };
};

/** plan.increments 항목에 더할 지난 판정 출처 칸(pass3일 때만. pass2는 지금 계획 모양 그대로) */
export const incrementPriorFields = ({ source, verifiedSha = null, retractedSha = null, bundles = [] }) => (source === 'pass3' ? { prior_source: 'pass3', pass3_verified_sha256: verifiedSha, pass3_retracted_sha256: retractedSha, prior_counts: priorCountsOf(bundles) } : {});

/**
 * --prior 옵션을 풀고 pass3이면 가드를 본다(2절). 반환: { source, verifiedText, retractedText, verifiedSha, retractedSha }
 * paths: { verified, retracted, pass2 }(시험에서 바꿔 넣는다)
 */
export const resolvePriorSource = (opt, paths = { verified: PASS3_VERIFIED_D_PATH, retracted: PASS3_RETRACTED_PATH, pass2: path.join(pathsOf('main').merged, 'D_relations.json') }) => {
  if (opt != null && opt !== 'pass3' && opt !== 'pass2') throw new Error(`--prior는 pass3 또는 pass2다(받은 값 ${opt})`);
  const have = fs.existsSync(paths.verified) && fs.existsSync(paths.retracted);
  const source = opt ?? (have ? 'pass3' : 'pass2');
  if (source === 'pass2') return { source };
  if (!have) throw new Error(`--prior=pass3인데 Pass 3 확정본 파일이 없다(${[paths.verified, paths.retracted].filter((f) => !fs.existsSync(f)).map(relPath).join(', ')})`);
  const verifiedText = fs.readFileSync(paths.verified, 'utf8');
  const retractedText = fs.readFileSync(paths.retracted, 'utf8');
  const want = JSON.parse(verifiedText).source?.pass2_sha256 ?? null;
  const got = sha256(fs.readFileSync(paths.pass2));
  if (want !== got) throw new Error(`확정본이 지금 D 병합과 맞지 않는다. Pass 3 반영(write)을 다시 하거나 --prior=pass2를 명시한다(D_relations.json SHA-256 ${got}, 확정본 source.pass2_sha256 ${want})`);
  return { source, verifiedText, retractedText, verifiedSha: sha256(verifiedText), retractedSha: sha256(retractedText) };
};

/** 정리 회차 --prior 값 확인(파일은 읽지 않는다). pass3 | none, 주지 않으면 null */
export const checkCleanupPriorOpt = (opt) => {
  if (opt != null && opt !== 'pass3' && opt !== 'none') throw new Error(`정리 회차의 --prior는 pass3 또는 none이다(받은 값 ${opt}. 정리 회차에는 샤드만으로 만든 요약을 다루는 규칙이 없다)`);
  return opt ?? null;
};

/**
 * 정리 회차(build --cleanup)의 --prior를 풀고 pass3이면 가드를 본다(DR_PRIOR_TOOL 2절). 대상 쌍이 1개 이상일 때만 부른다.
 * 가드: (가) 지금 D_relations.json 해시 = 확정본 source.pass2_sha256, 또는
 *       (나) plan.base_increment의 plan.increments 항목이 prior_source pass3이고 그 두 해시가 지금 확정본 두 파일 해시와 같다
 * 반환: { source: 'pass3' | 'none', verifiedText, retractedText, verifiedSha, retractedSha, via: 'merge' | 'increment', increment_id }
 * paths: { verified, retracted, pass2 }(시험에서 바꿔 넣는다)
 */
export const resolveCleanupPriorSource = (opt, plan, paths = { verified: PASS3_VERIFIED_D_PATH, retracted: PASS3_RETRACTED_PATH, pass2: path.join(pathsOf('main').merged, 'D_relations.json') }) => {
  checkCleanupPriorOpt(opt);
  const have = fs.existsSync(paths.verified) && fs.existsSync(paths.retracted);
  const source = opt ?? (have ? 'pass3' : 'none');
  if (source === 'none') return { source };
  if (!have) throw new Error(`--prior=pass3인데 Pass 3 확정본 파일이 없다(${[paths.verified, paths.retracted].filter((f) => !fs.existsSync(f)).map(relPath).join(', ')})`);
  const verifiedText = fs.readFileSync(paths.verified, 'utf8');
  const retractedText = fs.readFileSync(paths.retracted, 'utf8');
  const verifiedSha = sha256(verifiedText);
  const retractedSha = sha256(retractedText);
  const out = { source, verifiedText, retractedText, verifiedSha, retractedSha };
  const want = JSON.parse(verifiedText).source?.pass2_sha256 ?? null;
  const got = sha256(fs.readFileSync(paths.pass2));
  if (want === got) return { ...out, via: 'merge', increment_id: null };
  const inc = (plan?.increments ?? []).find((x) => x.increment_id === plan?.base_increment) ?? null;
  if (inc && inc.prior_source === 'pass3' && inc.pass3_verified_sha256 === verifiedSha && inc.pass3_retracted_sha256 === retractedSha) return { ...out, via: 'increment', increment_id: inc.increment_id };
  const planned = inc
    ? `계획의 ${inc.increment_id} 항목 prior_source ${inc.prior_source ?? '없음'}, pass3_verified_sha256 ${inc.pass3_verified_sha256 ?? '없음'}, pass3_retracted_sha256 ${inc.pass3_retracted_sha256 ?? '없음'}`
    : `계획에 base_increment ${plan?.base_increment ?? '없음'}의 증분 항목이 없다(적힌 두 해시 없음)`;
  throw new Error(`확정본이 지금 D 병합과도 직전 증분 빌드 때 쓴 판과도 맞지 않는다. Pass 3 반영을 다시 하거나 --prior=none을 명시한다(D_relations.json SHA-256 ${got}, 확정본 source.pass2_sha256 ${want}, 지금 verified_D_relations.json SHA-256 ${verifiedSha}, 지금 retracted_links.json SHA-256 ${retractedSha}, ${planned})`);
};

/** 계획 묶음 항목의 prior_json_chars: 지난 판정 요약(기록·제외·철회)의 JSON 글자 수 */
export const priorJsonCharsOf = (units) => units.reduce((n, u) => n + JSON.stringify(u.prior_links).length + JSON.stringify(u.prior_excluded).length + (u.prior_retracted ? JSON.stringify(u.prior_retracted).length : 0), 0);

/**
 * 증분 회차 묶음을 만든다. 옛 메모는 정리 회차와 같이 보정·정규화 뒤 끝과 옛 판정 위치를, 새 메모는 새 판 D-0 해소 그대로 적는다.
 * 묶음 base_increment = 이 증분(이 증분에서 바뀐 장면의 새 판은 철회되지 않는다). 옛 묶음·샤드·도장·감사 파일은 고치지 않는다
 */
export const buildIncrementBundles = ({ run, plan, incId, targets, canon, inputs, limits = {}, waveSize = WAVE_SIZE, write = true, prior = null }) => {
  const P = pathsOf(run);
  const { store } = inputs;
  const known = new Map();
  const remember = (k, ref) => { if (k && ref && !known.has(k)) known.set(k, ref); };
  for (const t of targets) {
    for (const m of t.fresh) { remember(m.subject_node, m.subject_ref); remember(m.target_node, m.target_ref); }
    for (const o of t.owners) {
      const u = t.old.find((x) => x.eff.bundle_id === o.bundle_id && x.eff.unit_id === o.unit_id)?.entry.bundle.units.find((y) => y.unit_id === o.unit_id);
      for (const n of [u?.node_a, u?.node_b]) remember(n?.key, n?.ref);
    }
    for (const x of t.old) for (const o of Object.values(x.eff.overridden)) remember(canon.keyOfRef(o.to), o.to);
  }
  const hist = (sid) => inputs.timeline.get(sid)?.history_order ?? null;
  const byPair = new Map();
  const ambiguousOf = new Map();
  const pairChanged = [];
  const unitsRaw = targets.map((t) => {
    const [a, b] = t.pair_key.split(' || ');
    const ms = [
      ...t.old.map(({ memo, eff }) => ({ ...priorOwnedMemo(memo, eff), history_order: hist(memo.scene_id) })),
      ...t.fresh.map(({ ambiguous_candidates: amb, subject_ref: _s, target_ref: _t, pair_key: _p, ...m }) => {
        ambiguousOf.set(m.item_id, amb);
        return { ...m, history_order: hist(m.scene_id) };
      }),
    ];
    ms.sort((x, y) => store.sceneOrder.get(x.scene_id) - store.sceneOrder.get(y.scene_id) || x.line_start - y.line_start || cmpStr(x.item_id, y.item_id));
    byPair.set(t.pair_key, ms);
    const { notes, ...pj } = priorJudgmentsOf(t, prior);
    if (notes) pairChanged.push(...notes.pair_changed);
    const u = { pair_key: t.pair_key, node_a: { key: a, ref: refOfKey(a, canon, known) }, node_b: { key: b, ref: refOfKey(b, canon, known) }, memo_count: ms.length, order: store.sceneOrder.get(ms[0].scene_id), kind: t.kind, prior_owners: t.owners, ...pj };
    if (!u.node_a.ref || !u.node_b.ref) throw new Error(`증분 회차: 노드 참조를 찾지 못했다 ${t.pair_key}`);
    u.excerpt = excerptOfUnit({ ...u, unit_id: 'U000' }, ms, store);
    u.chars = u.excerpt.length;
    return u;
  });
  const packed = packUnits(unitsRaw, limits);
  const firstWave = Math.max(0, ...plan.bundles.map((b) => b.wave)) + 1;
  const prefix = `DI${incNoOf(incId)}`;
  const bundles = [];
  const planBundles = [];
  packed.forEach((pb, bi) => {
    const bundleId = `${prefix}__${pad(bi + 1)}`;
    const wave = firstWave + Math.floor(bi / waveSize);
    const units = pb.units.map((u, ui) => ({ unit_id: `U${pad(ui + 1)}`, pair_key: u.pair_key, node_a: u.node_a, node_b: u.node_b, memo_ids: byPair.get(u.pair_key).map((m) => m.item_id), increment_kind: u.kind, prior_owners: u.prior_owners, prior_links: u.prior_links, prior_excluded: u.prior_excluded, ...(prior ? { prior_retracted: u.prior_retracted } : {}) }));
    const bundleMemos = units.flatMap((u) => byPair.get(u.pair_key).map((m) => ({ ...m, unit_id: u.unit_id })));
    for (const u of units) {
      const ms = bundleMemos.filter((m) => m.unit_id === u.unit_id);
      u.address_summary = addressSummary(u, ms, inputs);
      u.prior_pass2_context = priorContext(u, ms, inputs);
      u.ambiguous_endpoints = ms.filter((m) => {
        const amb = ambiguousOf.get(m.item_id);
        return amb?.subject?.length || amb?.target?.length || !SURE_RESOLVERS.has(m.subject_resolved_by ?? 'participants') || !SURE_RESOLVERS.has(m.target_resolved_by ?? 'participants');
      }).map((m) => ({ item_id: m.item_id, subject: { surface: m.subject, resolved_by: m.subject_resolved_by ?? 'participants', candidates: ambiguousOf.get(m.item_id)?.subject ?? [] }, target: { surface: m.target, resolved_by: m.target_resolved_by ?? 'participants', candidates: ambiguousOf.get(m.item_id)?.target ?? [] } }));
    }
    const scriptText = units.map((u) => excerptOfUnit(u, bundleMemos.filter((m) => m.unit_id === u.unit_id), store)).join('\n\n');
    const scriptFile = path.join(P.bundles, `${bundleId}.excerpts.txt`);
    const bundle = { schema_version: PASS2_BUNDLE_SCHEMA_VERSION, kind: 'D', bundle_id: bundleId, run, wave, base_increment: incId, increment: incId, ...(prior ? { prior_source: 'pass3' } : {}), solo: pb.solo, script_file: relPath(scriptFile), units, memos: bundleMemos };
    const bundleText = stringifyBundle(bundle);
    if (write) {
      fs.mkdirSync(P.bundles, { recursive: true });
      fs.writeFileSync(scriptFile, `${scriptText}\n`);
      fs.writeFileSync(path.join(P.bundles, `${bundleId}.json`), bundleText);
    }
    bundles.push(bundle);
    planBundles.push({ bundle_id: bundleId, wave, units: units.length, memos: bundleMemos.length, solo: pb.solo, increment: incId, prior_json_chars: priorJsonCharsOf(units), excerpt_chars: scriptText.length, bundle_json_chars: bundleText.length, total_input_chars: scriptText.length + bundleText.length, input: relPath(path.join(P.bundles, `${bundleId}.json`)), script: relPath(scriptFile), output: relPath(path.join(P.shards, `${bundleId}.json`)), validate: `node scripts/graph/pass2-d.mjs validate ${bundleId} --run=${run}` });
  });
  return { bundles, planBundles, firstWave, pairChanged };
};

// ---------------------------------------------------------------------------
// 점검 패스 전후 비교(2026-11-27 실험, D_CHECK). 기록은 link_id로, 제외는 memo_id로 맞춘다

const canonJson = (x) => JSON.stringify(x, (_k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => cmpStr(a, b))) : v));
export const diffDShards = (before, after) => {
  const byId = (list, key) => new Map((list ?? []).map((x) => [x[key], x]));
  const lb = byId(before.candidate_links, 'link_id');
  const la = byId(after.candidate_links, 'link_id');
  const added = [...la.keys()].filter((id) => !lb.has(id));
  const removed = [...lb.keys()].filter((id) => !la.has(id));
  const changed = [];
  for (const [id, a] of la) {
    const b = lb.get(id);
    if (!b || canonJson(a) === canonJson(b)) continue;
    changed.push({ link_id: id, fields: [...new Set([...Object.keys(a), ...Object.keys(b)])].filter((k) => canonJson(a[k]) !== canonJson(b[k])).sort(cmpStr) });
  }
  const exMemo = (list) => new Map((list ?? []).map((x) => [x.item_id, x]));
  const eb = exMemo(before.excluded_memos);
  const ea = exMemo(after.excluded_memos);
  const units = new Set();
  for (const id of added) units.add(la.get(id).unit_id);
  for (const id of removed) units.add(lb.get(id).unit_id);
  for (const c of changed) units.add(la.get(c.link_id).unit_id);
  const exAdded = [...ea.keys()].filter((m) => !eb.has(m));
  const exRemoved = [...eb.keys()].filter((m) => !ea.has(m));
  for (const m of exAdded) units.add(ea.get(m).unit_id);
  for (const m of exRemoved) units.add(eb.get(m).unit_id);
  const count = (s) => ({ links: (s.candidate_links ?? []).length, excluded: (s.excluded_memos ?? []).length, overrides: (s.endpoint_overrides ?? []).length, merges: (s.merge_suggestions ?? []).length });
  return {
    before: count(before),
    after: count(after),
    added,
    removed,
    changed,
    excluded_added: exAdded,
    excluded_removed: exRemoved,
    overrides_changed: canonJson(before.endpoint_overrides ?? []) !== canonJson(after.endpoint_overrides ?? []),
    merges_changed: canonJson(before.merge_suggestions ?? []) !== canonJson(after.merge_suggestions ?? []),
    units_touched: [...units].filter(Boolean).sort(cmpStr),
  };
};

// ---------------------------------------------------------------------------
// 감사 표본(2.10절)

/** 정리 회차(DR<k>__)·증분 회차(DI<k>__)는 단위·병합 제안·끝점 변경을 모두 감사한다(설계 2.10절, rate=1 고정) */
export const FULL_AUDIT_BUNDLE_RE = /^D[RI]\d+__/;
export const resolveDAuditRate = (selected, rateArg) => {
  const full = selected.filter((b) => FULL_AUDIT_BUNDLE_RE.test(b.bundle_id) || b.cleanup_round != null);
  const rate = rateArg == null ? (full.length ? 1 : 0.1) : Number(rateArg);
  if (!(rate > 0 && rate <= 1)) throw new Error(`--rate는 0보다 크고 1 이하여야 한다(받은 값 ${rateArg})`);
  if (full.length && full.length !== selected.length) throw new Error(`정리·증분 묶음과 본 실행 묶음이 한 회차에 섞여 있다(${full.map((b) => b.bundle_id).join(', ')})`);
  if (full.length && rate !== 1) throw new Error(`정리·증분 회차(${full[0].bundle_id} 등)는 --rate=1로 고정이다(설계 2.10절, 받은 값 ${rate})`);
  return rate;
};

/**
 * 정리 회차 전후 쌍 상태 비교(읽기 전용, DR 지시서 검수 5번, 12-02).
 * before·after: D_pair_status.json 내용. merges: D_merge_suggestions.json의 suggestions
 */
export const diffPairStatus = (before, after, merges = []) => {
  const cross = (s) => new Map((s.pair_merge_needed ?? []).filter((x) => x.kind === 'cross_bundle').map((x) => [x.pair_key, x.owners.map((o) => `${o.bundle_id}:${o.unit_id}`).join(',')]));
  const B = cross(before);
  const A = cross(after);
  const same = (s) => (s.pair_merge_needed ?? []).filter((x) => x.kind === 'same_bundle').length;
  const memoSum = (s) => (s.pairs ?? []).reduce((n, x) => n + (x.memos ?? 0), 0);
  const bySource = {};
  for (const m of merges) { const k = /^D[RI]\d+__/.test(m.bundle_id) ? m.bundle_id.split('__')[0] : '본 실행'; bySource[k] = (bySource[k] ?? 0) + 1; }
  return {
    cross_before: B.size,
    cross_after: A.size,
    same_before: same(before),
    same_after: same(after),
    memos_before: memoSum(before),
    memos_after: memoSum(after),
    added: [...A].filter(([k]) => !B.has(k)).map(([pair_key, owners]) => ({ pair_key, owners })),
    owner_changed: [...A].filter(([k, v]) => B.has(k) && B.get(k) !== v).map(([pair_key, owners]) => ({ pair_key, before: B.get(pair_key), after: owners })),
    resolved: [...B.keys()].filter((k) => !A.has(k)),
    merges_total: merges.length,
    merges_by_source: bySource,
  };
};

const rankOf = (seed, id) => sha256(`${seed}|${id}`);
export const sampleDAudit = ({ units, linksByUnit, memosByUnit, overrides, merges, rate, seed, includeIds = [], bundlePaths }) => {
  const strata = new Map();
  for (const u of units) {
    const links = linksByUnit.get(`${u.bundle_id}|${u.unit_id}`) ?? [];
    const st = unitStratum(u, links);
    const rank = { '판단 보류': 0, 가능성: 1, '유력한 해석': 2 };
    const conf = links.length ? links.map((l) => l.confidence).sort((a, b) => (rank[b] ?? -1) - (rank[a] ?? -1))[0] : '해당 없음';
    const k = `${st}/${conf}`;
    if (!strata.has(k)) strata.set(k, []);
    strata.get(k).push(u);
  }
  const include = new Set(includeIds);
  const items = [];
  const report = [];
  for (const [k, list] of [...strata].sort((a, b) => cmpStr(a[0], b[0]))) {
    const st = k.split('/')[0];
    const r = Math.round(Math.min(1, rate * (AUDIT_RATE_FACTOR[st] ?? 1)) * 1000) / 1000;
    const n = Math.max(1, Math.ceil(list.length * r));
    const ranked = [...list].sort((a, b) => cmpStr(rankOf(seed, `${a.bundle_id}:${a.unit_id}`), rankOf(seed, `${b.bundle_id}:${b.unit_id}`)));
    const picked = new Set(ranked.slice(0, n).map((u) => `${u.bundle_id}:${u.unit_id}`));
    for (const u of list) if (include.has(`${u.bundle_id}:${u.unit_id}`)) picked.add(`${u.bundle_id}:${u.unit_id}`);
    const large = list.filter((u) => (memosByUnit.get(`${u.bundle_id}|${u.unit_id}`)?.length ?? 0) >= AUDIT_LARGE_UNIT_MEMOS);
    for (const u of large) picked.add(`${u.bundle_id}:${u.unit_id}`);
    report.push({ stratum: k, population: list.length, sampled: picked.size, rate: r, large_units: large.length });
    for (const u of list.filter((x) => picked.has(`${x.bundle_id}:${x.unit_id}`))) {
      items.push({ audit_id: `${u.bundle_id}:${u.unit_id}`, kind: 'unit', bundle_id: u.bundle_id, unit_id: u.unit_id, stratum: st, nodes: [u.node_a.ref, u.node_b.ref], memos: memosByUnit.get(`${u.bundle_id}|${u.unit_id}`) ?? [], links: linksByUnit.get(`${u.bundle_id}|${u.unit_id}`) ?? [], excluded: u.excluded ?? [], files: bundlePaths.get(u.bundle_id) });
    }
  }
  for (const o of overrides) items.push({ audit_id: `override:${o.bundle_id}:${o.unit_id}:${o.memo_ids.join(',')}:${o.side}`, kind: 'endpoint_override', ...o, files: bundlePaths.get(o.bundle_id) });
  for (const m of merges) items.push({ audit_id: `merge:${m.suggestion_id}`, kind: 'merge_suggestion', ...m, files: bundlePaths.get(m.bundle_id) });
  const ids = items.map((x) => x.audit_id);
  if (new Set(ids).size !== ids.length) throw new Error('감사 항목 ID가 겹친다');
  return { population_units: units.length, sampled_units: items.filter((x) => x.kind === 'unit').length, rate, seed, strata: report, items };
};

// ---------------------------------------------------------------------------
// 묶음 만들기

const BUNDLE_PREFIX = 'D1';
export const buildD = ({ run, inputs, baseIncrement, limits = {}, waveSize = WAVE_SIZE }) => {
  const P = pathsOf(run);
  const { store } = inputs;
  const memos = resolveMemos(inputs);
  const byPair = new Map();
  for (const m of memos) {
    const pk = pairKeyOf(m.subject_node, m.target_node);
    m.pair_key = pk;
    if (!byPair.has(pk)) byPair.set(pk, []);
    byPair.get(pk).push(m);
  }
  const nodeRef = new Map();
  for (const m of memos) { nodeRef.set(m.subject_node, m.subject_ref); nodeRef.set(m.target_node, m.target_ref); }
  const unitsRaw = [...byPair].map(([pk, ms]) => {
    const [a, b] = pk.split(' || ');
    ms.sort((x, y) => store.sceneOrder.get(x.scene_id) - store.sceneOrder.get(y.scene_id) || x.line_start - y.line_start);
    const u = { pair_key: pk, node_a: { key: a, ref: nodeRef.get(a) }, node_b: { key: b, ref: nodeRef.get(b) }, memo_count: ms.length, order: store.sceneOrder.get(ms[0].scene_id) };
    u.excerpt = excerptOfUnit({ ...u, unit_id: 'U000' }, ms, store);
    u.chars = u.excerpt.length;
    return u;
  });
  const packed = packUnits(unitsRaw, limits);
  fs.mkdirSync(P.bundles, { recursive: true });
  const planBundles = [];
  packed.forEach((pb, bi) => {
    const bundleId = `${BUNDLE_PREFIX}__${pad(bi + 1)}`;
    const wave = Math.floor(bi / waveSize) + 1;
    const units = pb.units.map((u, ui) => ({ unit_id: `U${pad(ui + 1)}`, pair_key: u.pair_key, node_a: u.node_a, node_b: u.node_b, memo_ids: byPair.get(u.pair_key).map((m) => m.item_id) }));
    const bundleMemos = units.flatMap((u) => byPair.get(u.pair_key).map((m) => ({ ...m, unit_id: u.unit_id, history_order: inputs.timeline.get(m.scene_id)?.history_order ?? null })));
    for (const u of units) {
      const ms = bundleMemos.filter((m) => m.unit_id === u.unit_id);
      u.address_summary = addressSummary(u, ms, inputs);
      u.prior_pass2_context = priorContext(u, ms, inputs);
      u.ambiguous_endpoints = ms.filter((m) => m.ambiguous_candidates.subject.length || m.ambiguous_candidates.target.length || !SURE_RESOLVERS.has(m.subject_resolved_by) || !SURE_RESOLVERS.has(m.target_resolved_by)).map((m) => ({ item_id: m.item_id, subject: { surface: m.subject, resolved_by: m.subject_resolved_by, candidates: m.ambiguous_candidates.subject }, target: { surface: m.target, resolved_by: m.target_resolved_by, candidates: m.ambiguous_candidates.target } }));
    }
    const scriptText = units.map((u) => excerptOfUnit(u, bundleMemos.filter((m) => m.unit_id === u.unit_id), store)).join('\n\n');
    const scriptFile = path.join(P.bundles, `${bundleId}.excerpts.txt`);
    fs.writeFileSync(scriptFile, `${scriptText}\n`);
    const bundle = {
      schema_version: PASS2_BUNDLE_SCHEMA_VERSION,
      kind: 'D',
      bundle_id: bundleId,
      run,
      wave,
      base_increment: baseIncrement ?? null,
      solo: pb.solo,
      script_file: relPath(scriptFile),
      units,
      memos: bundleMemos.map(({ ambiguous_candidates: _a, subject_ref: _s, target_ref: _t, pair_key: _p, ...m }) => m),
    };
    const bundleText = stringifyBundle(bundle);
    fs.writeFileSync(path.join(P.bundles, `${bundleId}.json`), bundleText);
    planBundles.push({
      bundle_id: bundleId,
      wave,
      units: units.length,
      memos: bundleMemos.length,
      solo: pb.solo,
      excerpt_chars: scriptText.length,
      bundle_json_chars: bundleText.length,
      total_input_chars: scriptText.length + bundleText.length,
      input: relPath(path.join(P.bundles, `${bundleId}.json`)),
      script: relPath(scriptFile),
      output: relPath(path.join(P.shards, `${bundleId}.json`)),
      validate: `node scripts/graph/pass2-d.mjs validate ${bundleId} --run=${run}`,
    });
  });
  const resolvedBy = {};
  for (const m of memos) for (const k of [m.subject_resolved_by, m.target_resolved_by]) resolvedBy[k] = (resolvedBy[k] ?? 0) + 1;
  const plan = {
    schema_version: 'pass2-d-plan-0.1.0',
    run,
    base_increment: baseIncrement ?? null,
    generated_at: new Date().toISOString(),
    limits: { MAX_UNITS, MAX_UNITS_SINGLE, MAX_MEMOS, MAX_CHARS, ...limits, wave_size: waveSize },
    population: { memos: memos.length, pairs: byPair.size, single_memo_pairs: unitsRaw.filter((u) => u.memo_count === 1).length, resolved_by: resolvedBy, solo_bundles: packed.filter((b) => b.solo).length },
    bundles: planBundles,
  };
  writeJsonAtomic(P.plan, plan);
  return plan;
};

/** 묶음 JSON: 메모는 한 줄에 하나(판정자 입력 글자 수를 줄인다) */
// 기본값 칸(false·null·present·participants/a2 해소)은 적지 않고, 단위의 memo_ids는 메모의 unit_id로 되살린다(loadBundleDoc)
const MEMO_DEFAULTS = { refers_to_past: false, chronology_type: 'present', in_branch_option: null, claimant: null, claim_line: null, history_order: null };
const compactMemo = (m) => {
  const out = {};
  for (const [k, v] of Object.entries(m)) {
    if (k === 'title_id' || k === 'unit_id_hint') continue;
    if (k in MEMO_DEFAULTS && v === MEMO_DEFAULTS[k]) continue;
    if ((k === 'subject_resolved_by' || k === 'target_resolved_by') && (v === 'participants' || v === 'a2')) continue;
    out[k] = v;
  }
  return out;
};
export const expandBundle = (b) => {
  const memos = b.memos.map((m) => ({ ...MEMO_DEFAULTS, subject_resolved_by: 'participants', target_resolved_by: 'participants', ...m }));
  const ids = new Map();
  for (const m of memos) { if (!ids.has(m.unit_id)) ids.set(m.unit_id, []); ids.get(m.unit_id).push(m.item_id); }
  return { ...b, memos, units: b.units.map((u) => ({ ...u, memo_ids: u.memo_ids ?? ids.get(u.unit_id) ?? [] })) };
};
export const stringifyBundle = (bundle) => {
  const { memos, ...rest } = bundle;
  rest.units = rest.units.map(({ memo_ids: _m, ...u }) => u);
  const head = JSON.stringify(rest, null, 2).replace(/\n}$/, '');
  return `${head},\n  "memos": [\n${memos.map((m) => `    ${JSON.stringify(compactMemo(m))}`).join(',\n')}\n  ]\n}\n`;
};

/** 쌍 사이 자주 쓴 호칭(근거 아님, 2.8절) */
const addressSummary = (unit, memos, inputs) => {
  const counts = new Map();
  const scenes = new Set(memos.map((m) => m.scene_id));
  const nameKeys = (node) => new Set([variantKey(node.ref?.name ?? ''), ...memos.flatMap((m) => [m.subject_node === node.key ? variantKey(m.subject) : null, m.target_node === node.key ? variantKey(m.target) : null]).filter(Boolean)]);
  const ka = nameKeys(unit.node_a);
  const kb = nameKeys(unit.node_b);
  for (const sid of scenes) {
    const s = inputs.sceneById?.get(sid);
    for (const f of s?.forms_of_address ?? []) {
      const from = variantKey(f.from_speaker);
      const to = variantKey(f.to_target);
      const dir = ka.has(from) && kb.has(to) ? 'a→b' : kb.has(from) && ka.has(to) ? 'b→a' : null;
      if (!dir) continue;
      const k = `${dir}|${f.address_term}`;
      counts.set(k, (counts.get(k) ?? 0) + 1);
    }
  }
  return [...counts].sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0])).slice(0, ADDRESS_TOP).map(([k, n]) => ({ direction: k.split('|')[0], address_term: k.split('|')[1], count: n }));
};

/** 쌍 메모 장면의 B 정체 판정·C 같은 대상 연결 중 걸리는 것(근거 아님, 2.8절) */
const priorContext = (unit, memos, inputs) => {
  const scenes = new Set(memos.map((m) => m.scene_id));
  const out = [];
  for (const l of inputs.bLinks ?? []) {
    if (!(l.subject ?? []).some((s) => scenes.has(String(s.item_id).replace(/__(unk|dca|dsp)_\d+$/, '')))) continue;
    out.push({ kind: 'B', link_id: l.link_id, verdict: l.verdict, target: l.target?.[0]?.name ?? null, confidence: l.confidence });
    if (out.length >= PRIOR_CONTEXT_MAX) return out;
  }
  const near = (ev) => memos.some((m) => m.scene_id === ev.scene_id && ev.line_end >= m.line_start - EXCERPT_RADIUS && ev.line_start <= m.line_end + EXCERPT_RADIUS);
  for (const l of inputs.cLinks ?? []) {
    if (l.verdict !== '같은 대상' || !(l.supporting_evidence ?? []).some(near)) continue;
    out.push({ kind: 'C', link_id: l.link_id, confidence: l.confidence, rationale: String(l.rationale ?? '').slice(0, 100) });
    if (out.length >= PRIOR_CONTEXT_MAX) break;
  }
  return out;
};

// ---------------------------------------------------------------------------
// CLI

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};
const loadBundle = (P, id) => expandBundle(JSON.parse(fs.readFileSync(path.join(P.bundles, `${id}.json`), 'utf8')));
const loadShard = (P, id) => {
  const f = path.join(P.shards, `${id}.json`);
  if (!fs.existsSync(f)) return { missing: true };
  try { return { shard: JSON.parse(fs.readFileSync(f, 'utf8')) }; } catch (e) { return { parseError: e.message }; }
};
const stampPath = (P, id) => path.join(P.stamps, `${id}.json`);
const currentStamp = (P, id, bundle) => computeStamp({ rulesText: fs.readFileSync(RULES_PATH, 'utf8'), bundle, scriptText: fs.readFileSync(path.resolve(bundle.script_file), 'utf8'), shardText: fs.readFileSync(path.join(P.shards, `${id}.json`), 'utf8') });
const staleReasonOf = (P, id, bundle) => staleReason(readJsonIfExists(stampPath(P, id)), currentStamp(P, id, bundle));
export const pairTermCountsOf = (P, bundleId) => {
  const terms = new Map();
  if (!fs.existsSync(P.searchLog)) return terms;
  for (const line of fs.readFileSync(P.searchLog, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const r = JSON.parse(line);
    if (r.bundle_id !== bundleId || !r.unit_id) continue;
    if (!terms.has(r.unit_id)) terms.set(r.unit_id, new Set());
    terms.get(r.unit_id).add(r.term);
  }
  return new Map([...terms].map(([k, v]) => [k, v.size]));
};
let ctxCache = null;
const makeCtx = () => {
  if (ctxCache) return ctxCache;
  const store = new SceneStore();
  const official = readJsonIfExists(OFFICIAL_ENTITIES_PATH) ?? {};
  const terms = readJsonIfExists(OFFICIAL_TERMS_PATH)?.terms ?? [];
  const a2 = readJsonIfExists(A2_RESOLUTIONS_PATH)?.resolutions ?? [];
  const registry = withUserAliases(loadRegistry(), a2);
  // 흡수된 지난 공식 ID도 조회(loadPass2Entities가 id_map을 함께 싣는다)
  for (const [id, e] of loadPass2Entities()) if (!registry.has(id) && !official.entities?.some((x) => x.entity_id === id)) registry.set(id, e);
  const canon = makeCanon({ registry, official, terms, userMerges: readJsonIfExists(USER_MERGES_PATH) ?? {} });
  ctxCache = { store, canon, scoped: scopedAliasesOf(readJsonIfExists(USER_MERGES_PATH) ?? {}, canon), titleOf: (sid) => store.meta(sid)?.title_id ?? null, timeline: timelineOfScenes(parseCsv(fs.readFileSync(WORLD_HISTORY_PATH, 'utf8')), store), routes: routeGraphOf(store), releaseDates: loadReleaseDates(), retraction: makeRetraction(loadScopes()) };
  return ctxCache;
};
const validateOne = (P, id, ctx) => {
  const bundle = loadBundle(P, id);
  const s = loadShard(P, id);
  if (s.missing) return { bundle, status: 'missing', errors: [{ code: 'NO_OUTPUT', path: '$', message: '출력 파일이 없다' }], warnings: [] };
  if (s.parseError) return { bundle, status: 'fail', errors: [{ code: 'JSON_PARSE', path: '$', message: s.parseError }], warnings: [] };
  const r = validateDShard(s.shard, bundle, { ...ctx, termCounts: pairTermCountsOf(P, id) });
  return { bundle, shard: s.shard, status: r.errors.length ? 'fail' : 'pass', ...r };
};
const printResult = (id, r) => {
  const tag = r.status === 'pass' ? (r.warnings.length ? '[WARN]' : '[PASS]') : '[FAIL]';
  console.log(`${tag} ${id}: 오류 ${r.errors.length}건, 경고 ${r.warnings.length}건`);
  for (const e of r.errors) console.log(`  ERROR ${e.code} ${e.path}: ${e.message}`);
  for (const w of r.warnings) console.log(`  WARN  ${w.code} ${w.path}: ${w.message}`);
  if (r.retracted?.length) console.log(`  철회 근거 ${r.retracted.length}건(증분에서 바뀐 장면의 옛 판, 원문 대조 안 함): ${[...new Set(r.retracted.map((x) => x.scene_id))].join(', ')}`);
};
const doneEntries = (P, plan, ctx, maxWave = Infinity) => plan.bundles.filter((b) => b.wave <= maxWave).flatMap((b) => {
  const r = validateOne(P, b.bundle_id, ctx);
  if (r.status !== 'pass' || staleReasonOf(P, b.bundle_id, r.bundle)) return [];
  return [{ plan: b, bundle: r.bundle, shard: { endpoint_overrides: [], candidate_links: [], excluded_memos: [], merge_suggestions: [], ...r.shard }, wave: b.wave }];
});

/** 부분 결과를 샤드에 덧붙인다(2.5절 차선책 (가)). 임시 link_id(P1 등)는 이어지는 번호로 바꾸고 prev_link_ids도 고친다 */
export const appendPart = (shard, part, bundle) => {
  if (!part || typeof part !== 'object' || Array.isArray(part)) throw new Error('부분 파일은 {"candidate_links": [...], "excluded_memos": [...], …} 같은 객체다(배열만 넣지 않는다)');
  const out = { schema_version: PASS2_SCHEMA_VERSION, bundle_id: bundle.bundle_id, endpoint_overrides: [], candidate_links: [], excluded_memos: [], merge_suggestions: [], ...(shard ?? {}) };
  let next = Math.max(0, ...out.candidate_links.map((l) => Number(/__(\d{3})$/.exec(l.link_id ?? '')?.[1] ?? 0))) + 1;
  const rename = new Map();
  const realRe = new RegExp(`^${bundle.bundle_id}__\\d{3}$`);
  for (const l of part.candidate_links ?? []) {
    if (realRe.test(l.link_id ?? '') && !out.candidate_links.some((x) => x.link_id === l.link_id)) continue;
    rename.set(l.link_id, `${bundle.bundle_id}__${pad(next++)}`);
  }
  // 같은 내용(link_id·prev_link_ids 빼고)이 이미 있으면 다시 넣지 않는다: 같은 부분 파일을 재시도해도 복제되지 않게
  const sig = (x) => JSON.stringify({ ...x, link_id: undefined, prev_link_ids: undefined });
  const have = new Set([...out.candidate_links, ...out.endpoint_overrides, ...out.excluded_memos, ...out.merge_suggestions].map(sig));
  const skipped = [];
  for (const l of part.candidate_links ?? []) {
    if (have.has(sig(l))) { skipped.push(l.link_id); continue; }
    out.candidate_links.push({ ...l, link_id: rename.get(l.link_id) ?? l.link_id, prev_link_ids: (l.prev_link_ids ?? []).map((p) => rename.get(p) ?? p) });
  }
  for (const k of ['endpoint_overrides', 'excluded_memos', 'merge_suggestions']) for (const x of part[k] ?? []) { if (have.has(sig(x))) { skipped.push(`${k}:${x.item_id ?? x.suggestion_id ?? (x.memo_ids ?? []).join(',')}`); continue; } out[k].push(x); }
  const covered = new Set([...out.candidate_links.flatMap((l) => l.memo_ids ?? []), ...out.excluded_memos.map((x) => x.item_id)]);
  return { shard: out, remaining: bundle.memos.filter((m) => !covered.has(m.item_id)).map((m) => m.item_id), renamed: [...rename].filter(([a]) => !skipped.includes(a)), skipped };
};

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const run = argValue(args, 'run') ?? 'pilot';
  if (!RUNS.has(run)) throw new Error(`--run은 ${[...RUNS].join(' | ')} 중 하나다`);
  const P = pathsOf(run);

  if (cmd === 'build' && args.includes('--all')) {
    if (run !== 'main') throw new Error('전수 패킹은 --run=main에서만 한다. 파일럿은 build --select로 골라 복사한다');
    const inputs = loadDInputs();
    inputs.sceneById = new Map([...inputs.scenesByTitle.values()].flat().map((s) => [s.scene_id, s]));
    inputs.cLinks = (readJsonIfExists(C_CANDIDATES_PATH)?.links ?? []);
    const scopes = loadScopes();
    const base = scopes.map((s) => s.increment_id).sort().at(-1) ?? null;
    const plan = buildD({ run, inputs, baseIncrement: base, limits: { ...(argValue(args, 'max-units') ? { maxUnits: Number(argValue(args, 'max-units')) } : {}), ...(argValue(args, 'max-chars') ? { maxChars: Number(argValue(args, 'max-chars')) } : {}) } });
    const p = plan.population;
    console.log(`[build] 메모 ${p.memos}, 쌍 ${p.pairs}(메모 1건 ${p.single_memo_pairs}) → 묶음 ${plan.bundles.length}개(단독 ${p.solo_bundles}), 회차 ${Math.max(...plan.bundles.map((b) => b.wave))}, base_increment ${plan.base_increment}`);
    console.log(`[build] 끝점 해소 ${JSON.stringify(p.resolved_by)}`);
    const tot = plan.bundles.reduce((n, b) => n + b.total_input_chars, 0);
    console.log(`[build] 입력 합계 ${tot.toLocaleString()}자, 묶음 최대 ${Math.max(...plan.bundles.map((b) => b.total_input_chars)).toLocaleString()}자 → ${relPath(P.plan)}`);
    return;
  }

  if (cmd === 'build' && args.includes('--cleanup')) {
    // 정리 회차(2.10절): 다른 묶음과 겹친 쌍의 메모 전체 → 새 주인 묶음 DR<k>__NNN. --dry면 세기만 한다
    if (run !== 'main') throw new Error('정리 회차는 --run=main에서만 만든다');
    const dry = args.includes('--dry');
    // 지난 판정 요약 출처(DR_PRIOR_TOOL 2절): 값만 먼저 본다. 파일·가드는 대상 쌍이 있을 때만
    const priorOpt = checkCleanupPriorOpt(argValue(args, 'prior'));
    const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
    const ctx = makeCtx();
    const all = doneEntries(P, plan, ctx);
    const missing = plan.bundles.filter((b) => !all.some((e) => e.bundle.bundle_id === b.bundle_id)).map((b) => b.bundle_id);
    if (missing.length) throw new Error(`판정·검증이 끝나지 않은 묶음이 있다(${missing.length}개: ${missing.slice(0, 10).join(', ')}). 앞 회차를 끝내고 정리 회차를 만든다`);
    const eff = effectiveDEntries(all, makeRetraction(loadScopes()));
    const effPairs = effectiveMemoPairs(eff.entries, ctx);
    const targets = planCleanup(eff.entries, effPairs);
    const round = Math.max(0, ...(plan.cleanup_rounds ?? []).map((r) => r.round)) + 1;
    const fromMerge = targets.filter((t) => !t.memos.some((x) => Object.keys(x.eff.overridden).length));
    console.log(`[build] 정리 회차 ${round}: 다른 묶음과 겹친 쌍 ${targets.length}개(끝점 보정 없이 사용자 병합·별칭만으로 합쳐진 쌍 ${fromMerge.length}), 메모 ${targets.reduce((n, t) => n + t.memos.length, 0)}, 옛 단위 ${new Set(targets.flatMap((t) => t.owners.map((o) => `${o.bundle_id}|${o.unit_id}`))).size}`);
    if (!targets.length) { console.log('[build] 정리할 쌍이 없다'); return; }
    // 주지 않으면 Pass 3 확정본 두 파일이 있을 때 pass3. pass3이면 가드 (가) D 병합 해시 또는 (나) 직전 증분 빌드 때 쓴 확정본 판
    const ps = resolveCleanupPriorSource(priorOpt, plan, { verified: PASS3_VERIFIED_D_PATH, retracted: PASS3_RETRACTED_PATH, pass2: path.join(P.merged, 'D_relations.json') });
    const inputs = loadDInputs();
    inputs.sceneById = new Map([...inputs.scenesByTitle.values()].flat().map((s) => [s.scene_id, s]));
    inputs.cLinks = (readJsonIfExists(C_CANDIDATES_PATH)?.links ?? []);
    const prior = ps.source === 'pass3' ? makePass3Prior({ verified: JSON.parse(ps.verifiedText), retracted: JSON.parse(ps.retractedText), pass2Relations: JSON.parse(fs.readFileSync(path.join(P.merged, 'D_relations.json'), 'utf8')).relations, ctx }) : null;
    const r = buildCleanup({ run, plan, targets, canon: ctx.canon, inputs, round, write: !dry, prior });
    const tot = r.planBundles.reduce((n, b) => n + b.total_input_chars, 0);
    console.log(`[build] → 묶음 ${r.planBundles.length}개(${r.planBundles.map((b) => b.bundle_id).join(', ')}), 회차 ${r.firstWave}~${Math.max(...r.planBundles.map((b) => b.wave))}, 입력 합계 ${tot.toLocaleString()}자, 묶음 최대 ${Math.max(...r.planBundles.map((b) => b.total_input_chars)).toLocaleString()}자`);
    if (prior) {
      const c = priorCountsOf(r.bundles);
      console.log(`[build] 지난 판정 요약: pass3 확정본(기록 ${c.links}: 그대로 ${c.confirmed} · 고쳐짐 ${c.changed} · 새로 생김 ${c.new_record} · 검증 밖 ${c.unvalidated}, 철회 ${c.retracted})`);
      if (ps.via === 'increment') console.log(`[build] 확정본은 직전 증분 ${ps.increment_id} 빌드 때 쓴 판이다(지금 D 병합은 그 뒤 묶음만큼 달라졌다)`);
      const moved = movedInPass3Records(targets, prior);
      console.log(`[build] 다른 단위에서 옮겨 온 확정본 기록 ${moved.length}건(묶음에 넣지 않음)${moved.length ? `: ${moved.map((x) => `${x.link_id} ${x.pair_key}`).join(', ')}` : ''}`);
      console.log(`[build] 끝이 고쳐져 쌍이 달라진 확정본 기록 ${r.pairChanged.length}건${r.pairChanged.length ? `: ${r.pairChanged.map((x) => `${x.link_id} ${x.unit_pair_key} → ${x.pair_key}`).join('; ')}` : ''}`);
      for (const b of r.planBundles) console.log(`  ${b.bundle_id} 회차 ${b.wave}: 단위 ${b.units}, 메모 ${b.memos}${b.solo ? ', 단독' : ''}, 발췌 ${b.excerpt_chars.toLocaleString()}자 + 묶음 JSON ${b.bundle_json_chars.toLocaleString()}자(그중 지난 판정 ${b.prior_json_chars.toLocaleString()}자)`);
    } else console.log('[build] 지난 판정 요약: 없음');
    for (const t of targets.slice(0, dry ? targets.length : 0)) console.log(`  ${t.pair_key} ← ${t.owners.map((o) => `${o.bundle_id}:${o.unit_id}`).join(', ')} (메모 ${t.memos.length})`);
    if (dry) { console.log('[build] --dry: 파일을 쓰지 않았다'); return; }
    const userMergesText = fs.readFileSync(USER_MERGES_PATH, 'utf8');
    plan.bundles.push(...r.planBundles);
    plan.cleanup_rounds = [...(plan.cleanup_rounds ?? []), { round, generated_at: new Date().toISOString(), pairs: targets.length, pairs_from_merges_only: fromMerge.length, memos: targets.reduce((n, t) => n + t.memos.length, 0), bundles: r.planBundles.map((b) => b.bundle_id), waves: [...new Set(r.planBundles.map((b) => b.wave))], user_entity_merges_sha256: sha256(userMergesText), official_entities_sha256: sha256(fs.readFileSync(OFFICIAL_ENTITIES_PATH, 'utf8')), official_terms_sha256: sha256(fs.readFileSync(OFFICIAL_TERMS_PATH, 'utf8')), ...incrementPriorFields({ source: ps.source, verifiedSha: ps.verifiedSha, retractedSha: ps.retractedSha, bundles: r.bundles }) }];
    writeJsonAtomic(P.plan, plan);
    console.log(`[build] → ${relPath(P.plan)} (정리 회차 ${round} 추가)`);
    return;
  }

  if (cmd === 'build' && argValue(args, 'increment')) {
    // 증분 회차(2.11절): 증분에서 바뀐·지운·새 장면이 걸린 쌍 전체 → 새 주인 묶음 DI<k>__NNN. --dry면 세기만 한다
    if (run !== 'main') throw new Error('증분 회차는 --run=main에서만 만든다');
    const incId = argValue(args, 'increment');
    const dry = args.includes('--dry');
    // 지난 판정 요약 출처(2절): 주지 않으면 Pass 3 확정본 두 파일이 있을 때 pass3. pass3이면 D 병합 해시 가드
    const ps = resolvePriorSource(argValue(args, 'prior'), { verified: PASS3_VERIFIED_D_PATH, retracted: PASS3_RETRACTED_PATH, pass2: path.join(P.merged, 'D_relations.json') });
    const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
    const scopes = loadScopes();
    const scope = scopes.find((x) => x.increment_id === incId);
    if (!scope) throw new Error(`증분 범위 파일이 없다: ${incId}`);
    if (!scope.pass1?.merged) throw new Error(`${incId}: Pass 1 병합 전이다(increment-scope refresh)`);
    if ((plan.increments ?? []).some((x) => x.increment_id === incId) || plan.bundles.some((b) => b.increment === incId)) throw new Error(`${incId} 묶음이 이미 계획에 있다`);
    if (incNoOf(incId) <= incNoOf(plan.base_increment)) throw new Error(`${incId}는 계획 기준 ${plan.base_increment}보다 뒤 증분이어야 한다(본 실행이 이미 반영)`);
    const later = scopes.filter((x) => incNoOf(x.increment_id) > incNoOf(incId)).map((x) => x.increment_id);
    if (later.length) throw new Error(`${incId}보다 뒤 증분(${later.join(', ')})이 이미 있다. 증분은 번호 순서대로 만든다`);
    const ctx = makeCtx();
    const all = doneEntries(P, plan, ctx);
    const missing = plan.bundles.filter((b) => !all.some((e) => e.bundle.bundle_id === b.bundle_id)).map((b) => b.bundle_id);
    if (missing.length) throw new Error(`판정·검증이 끝나지 않은 묶음이 있다(${missing.length}개: ${missing.slice(0, 10).join(', ')}). 앞 회차를 끝내고 증분 회차를 만든다`);
    const eff = effectiveDEntries(all, ctx.retraction);
    const effPairs = effectiveMemoPairs(eff.entries, ctx);
    const inputs = loadDInputs();
    inputs.sceneById = new Map([...inputs.scenesByTitle.values()].flat().map((s) => [s.scene_id, s]));
    inputs.cLinks = (readJsonIfExists(C_CANDIDATES_PATH)?.links ?? []);
    const touched = new Set([...(scope.added_scenes ?? []), ...(scope.changed_scenes ?? [])].map((x) => x.scene_id));
    const newMemos = resolveMemos(inputs).filter((m) => touched.has(m.scene_id)).map((m) => {
      const t = ctx.titleOf(m.scene_id);
      const subject_node = canonStoredKey(m.subject_node, t, ctx);
      const target_node = canonStoredKey(m.target_node, t, ctx);
      return { ...m, subject_node, target_node, pair_key: pairKeyOf(subject_node, target_node) };
    });
    const { targets, withdrawn } = planIncrement({ entries: eff.entries, effPairs, scope, newMemos });
    const count = (k) => targets.filter((t) => t.kind === k).length;
    const oldMemos = targets.reduce((n, t) => n + t.old.length, 0);
    const freshMemos = targets.reduce((n, t) => n + t.fresh.length, 0);
    const oldRln = [...(scope.changed_scenes ?? []), ...(scope.deleted_scenes ?? [])].flatMap((x) => x.old_item_ids ?? []).filter((id) => id.includes('__rln_')).length;
    console.log(`[build] 증분 ${incId}: 새·바뀐 장면 새 판 관계 메모 ${newMemos.length}(바뀐·지운 장면 옛 판 ${oldRln}건 철회)`);
    console.log(`[build] 대상 쌍 ${targets.length}개(새 쌍 ${count('new_pair')}, 다시 보는 옛 쌍 ${count('revisit_pair')}), 메모 ${oldMemos + freshMemos}(남은 옛 메모 ${oldMemos} + 새 메모 ${freshMemos}), 옛 단위 ${new Set(targets.flatMap((t) => t.owners.map((o) => `${o.bundle_id}|${o.unit_id}`))).size}, 유효 메모 0건이 되어 철회되는 옛 쌍 ${withdrawn.length}`);
    for (const w of withdrawn) console.log(`  철회 ${w.bundle_id}:${w.unit_id} ${w.pair_key}`);
    if (dry) for (const t of targets) console.log(`  ${t.kind === 'new_pair' ? '새' : '옛'} ${t.pair_key} (옛 ${t.old.length} + 새 ${t.fresh.length})${t.owners.length ? ` ← ${t.owners.map((o) => `${o.bundle_id}:${o.unit_id}`).join(', ')}` : ''}`);
    if (!targets.length) { console.log('[build] 다시 판정할 쌍이 없다'); return; }
    const prior = ps.source === 'pass3' ? makePass3Prior({ verified: JSON.parse(ps.verifiedText), retracted: JSON.parse(ps.retractedText), pass2Relations: JSON.parse(fs.readFileSync(path.join(P.merged, 'D_relations.json'), 'utf8')).relations, ctx }) : null;
    const r = buildIncrementBundles({ run, plan, incId, targets, canon: ctx.canon, inputs, write: !dry, prior });
    const tot = r.planBundles.reduce((n, b) => n + b.total_input_chars, 0);
    console.log(`[build] → 묶음 ${r.planBundles.length}개(${r.planBundles.map((b) => b.bundle_id).join(', ')}), 회차 ${r.firstWave}~${Math.max(...r.planBundles.map((b) => b.wave))}, 입력 합계 ${tot.toLocaleString()}자, 묶음 최대 ${Math.max(...r.planBundles.map((b) => b.total_input_chars)).toLocaleString()}자`);
    for (const b of r.planBundles) console.log(`  ${b.bundle_id} 회차 ${b.wave}: 단위 ${b.units}, 메모 ${b.memos}${b.solo ? ', 단독' : ''}, 발췌 ${b.excerpt_chars.toLocaleString()}자 + 묶음 JSON ${b.bundle_json_chars.toLocaleString()}자(그중 지난 판정 ${b.prior_json_chars.toLocaleString()}자)`);
    if (prior) {
      const c = priorCountsOf(r.bundles);
      console.log(`[build] 지난 판정 요약: pass3 확정본(기록 ${c.links}: 그대로 ${c.confirmed} · 고쳐짐 ${c.changed} · 새로 생김 ${c.new_record} · 검증 밖 ${c.unvalidated}, 철회 ${c.retracted})`);
      const moved = movedInPass3Records(targets, prior);
      console.log(`[build] 다른 단위에서 옮겨 온 확정본 기록 ${moved.length}건(묶음에 넣지 않음)${moved.length ? `: ${moved.map((x) => `${x.link_id} ${x.pair_key}`).join(', ')}` : ''}`);
      console.log(`[build] 끝이 고쳐져 쌍이 달라진 확정본 기록 ${r.pairChanged.length}건${r.pairChanged.length ? `: ${r.pairChanged.map((x) => `${x.link_id} ${x.unit_pair_key} → ${x.pair_key}`).join('; ')}` : ''}`);
    } else console.log('[build] 지난 판정 요약: pass2 샤드');
    if (dry) { console.log('[build] --dry: 파일을 쓰지 않았다'); return; }
    plan.bundles.push(...r.planBundles);
    plan.increments = [...(plan.increments ?? []), { increment_id: incId, previous_base_increment: plan.base_increment ?? null, generated_at: new Date().toISOString(), pairs: targets.length, new_pairs: count('new_pair'), revisit_pairs: count('revisit_pair'), withdrawn_units: withdrawn, memos_old: oldMemos, memos_new: freshMemos, retracted_old_rln: oldRln, bundles: r.planBundles.map((b) => b.bundle_id), waves: [...new Set(r.planBundles.map((b) => b.wave))], user_entity_merges_sha256: sha256(fs.readFileSync(USER_MERGES_PATH, 'utf8')), official_entities_sha256: sha256(fs.readFileSync(OFFICIAL_ENTITIES_PATH, 'utf8')), official_terms_sha256: sha256(fs.readFileSync(OFFICIAL_TERMS_PATH, 'utf8')), ...incrementPriorFields({ source: ps.source, verifiedSha: ps.verifiedSha, retractedSha: ps.retractedSha, bundles: r.bundles }) }];
    // 이후 정리 회차 묶음은 지금 장면(이 증분 반영) 기준으로 만든다
    plan.base_increment = incId;
    writeJsonAtomic(P.plan, plan);
    console.log(`[build] → ${relPath(P.plan)} (증분 ${incId} 추가, base_increment ${incId})`);
    return;
  }

  if (cmd === 'build' && argValue(args, 'select')) {
    if (run === 'main') throw new Error('--select는 파일럿·재시험 실행에 쓴다');
    const main = JSON.parse(fs.readFileSync(pathsOf('main').plan, 'utf8'));
    const waves = argValue(args, 'select').split(';').map((w) => w.split(',').map((x) => x.trim()).filter(Boolean));
    fs.mkdirSync(P.bundles, { recursive: true });
    const bundles = [];
    waves.forEach((ids, wi) => {
      for (const id of ids) {
        const pb = main.bundles.find((b) => b.bundle_id === id);
        if (!pb) throw new Error(`전수 계획에 없는 묶음 ${id}`);
        const b = loadBundle(pathsOf('main'), id);
        const script = path.join(P.bundles, `${id}.excerpts.txt`);
        fs.copyFileSync(path.resolve(b.script_file), script);
        const nb = { ...b, run, wave: wi + 1, script_file: relPath(script) };
        fs.writeFileSync(path.join(P.bundles, `${id}.json`), stringifyBundle(nb));
        bundles.push({ ...pb, wave: wi + 1, input: relPath(path.join(P.bundles, `${id}.json`)), script: relPath(script), output: relPath(path.join(P.shards, `${id}.json`)), validate: `node scripts/graph/pass2-d.mjs validate ${id} --run=${run}` });
      }
    });
    writeJsonAtomic(P.plan, { ...main, run, generated_at: new Date().toISOString(), copied_from: relPath(pathsOf('main').plan), bundles });
    console.log(`[build] ${run}: ${bundles.length}묶음(${waves.map((w, i) => `회차 ${i + 1}: ${w.length}`).join(', ')}) → ${relPath(P.plan)}`);
    return;
  }

  if (cmd === 'status') {
    const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
    const ctx = makeCtx();
    const wave = argValue(args, 'wave') ? Number(argValue(args, 'wave')) : null;
    for (const b of selectWave(plan, wave)) {
      const r = validateOne(P, b.bundle_id, ctx);
      let tag = r.status === 'missing' ? 'new' : r.status === 'pass' ? 'done' : 'fail';
      let why = '';
      if (tag === 'done') { const s = staleReasonOf(P, b.bundle_id, r.bundle); if (s) { tag = 'rerun'; why = ` — ${s}`; } }
      console.log(`[${tag}] ${b.bundle_id} 회차 ${b.wave} (단위 ${b.units}, 메모 ${b.memos})${why}`);
    }
    return;
  }

  if (cmd === 'validate') {
    const id = args.find((a) => !a.startsWith('--'));
    if (!id) throw new Error('validate <bundle_id>');
    const ctx = makeCtx();
    const r = validateOne(P, id, ctx);
    printResult(id, r);
    await fsp.mkdir(P.root, { recursive: true });
    await fsp.appendFile(P.log, `${JSON.stringify({ at: new Date().toISOString(), bundle_id: id, status: r.status, errors: r.errors.length, warnings: r.warnings.length })}\n`);
    if (r.status === 'pass') {
      fs.mkdirSync(P.stamps, { recursive: true });
      writeJsonAtomic(stampPath(P, id), { bundle_id: id, validated_at: new Date().toISOString(), ...currentStamp(P, id, r.bundle) });
    } else process.exitCode = 1;
    return;
  }

  if (cmd === 'append-shard') {
    const id = args.find((a) => !a.startsWith('--'));
    const from = argValue(args, 'from');
    if (!id || !from) throw new Error('append-shard <bundle_id> --from=<part.json>');
    const bundle = loadBundle(P, id);
    const cur = loadShard(P, id);
    if (cur.parseError) throw new Error(`샤드를 읽을 수 없다: ${cur.parseError}`);
    const r = appendPart(cur.shard ?? null, JSON.parse(fs.readFileSync(path.resolve(from), 'utf8')), bundle);
    fs.mkdirSync(P.shards, { recursive: true });
    fs.writeFileSync(path.join(P.shards, `${id}.json`), `${JSON.stringify(r.shard, null, 2)}\n`);
    await fsp.appendFile(P.appendLog, `${JSON.stringify({ at: new Date().toISOString(), bundle_id: id, from: path.basename(from), added_links: r.renamed.length, skipped: r.skipped.length, links: r.shard.candidate_links.length, excluded: r.shard.excluded_memos.length, remaining_memos: r.remaining.length })}\n`);
    if (r.renamed.length) console.log(`[append-shard] 임시 ID → 실제 ID: ${r.renamed.map(([a, b]) => `${a}→${b}`).join(', ')}`);
    if (r.skipped.length) console.log(`[append-shard] 이미 있는 같은 내용이라 넣지 않음: ${r.skipped.join(', ')}`);
    console.log(`[append-shard] ${id}: 기록 ${r.shard.candidate_links.length}, 제외 ${r.shard.excluded_memos.length}, 남은 메모 ${r.remaining.length}${r.remaining.length ? ` (${r.remaining.slice(0, 10).join(', ')}${r.remaining.length > 10 ? ' …' : ''})` : ' → validate 하라'}`);
    return;
  }

  if (cmd === 'cand') {
    const [id, unitId] = args.filter((a) => !a.startsWith('--'));
    if (!id) throw new Error('cand <bundle_id> [<unit_id>]');
    const b = loadBundle(P, id);
    for (const u of b.units.filter((x) => !unitId || x.unit_id === unitId)) {
      console.log(`# ${u.unit_id} ${u.node_a.key} (${u.node_a.ref.name}) ↔ ${u.node_b.key} (${u.node_b.ref.name}), 메모 ${u.memo_ids.length}`);
      for (const m of b.memos.filter((x) => x.unit_id === u.unit_id)) console.log(`  ${m.item_id} ${m.scene_id} L${m.line_start}-L${m.line_end} | ${m.subject}→${m.target} | ${m.epistemic_type}${m.claimant ? `(${m.claimant})` : ''} | ${m.chronology_type}${m.refers_to_past ? '·회고' : ''}${m.in_branch_option ? ` | 선택 L${m.in_branch_option.choice_line} "${m.in_branch_option.option_text}"` : ''}${m.history_order != null ? ` | 연표 ${m.history_order}` : ''} | ${m.relation_or_change}`);
      if (u.address_summary?.length) console.log(`  호칭(근거 아님): ${u.address_summary.map((a) => `${a.direction} ${a.address_term}×${a.count}`).join(', ')}`);
      for (const c of u.prior_pass2_context ?? []) console.log(`  앞 단계(근거 아님): ${c.kind} ${c.link_id} ${c.target ?? c.rationale ?? ''} (${c.confidence})`);
      if (u.increment_kind) console.log(`  증분: ${u.increment_kind === 'new_pair' ? '새 쌍' : '다시 보는 옛 쌍'}${u.prior_owners?.length ? `, 옛 주인 ${u.prior_owners.map((o) => `${o.bundle_id}:${o.unit_id}`).join(', ')}` : ''}`);
      // prior_source: pass3 묶음(DI_RULES 6절)은 검증 상태를 붙이고 철회 기록을 보인다. 칸이 없는 묶음(DI2)은 예전 출력 그대로
      const p3 = b.prior_source === 'pass3';
      // 지난 판정 요약이 붙은 정리 회차 묶음(DI_RULES 8절)은 옛 주인 단위들을 한 줄로 보인다
      if (p3 && b.cleanup_round != null) console.log(`  정리 회차: 옛 주인 ${(u.prior_owners ?? []).map((o) => `${o.bundle_id}:${o.unit_id}`).join(', ')}`);
      for (const l of u.prior_links ?? []) console.log(`  ${!p3 ? '지난 판정(참고, 근거 아님)' : l.pass3 === 'unvalidated' ? '지난 판정(검증 밖, 참고·근거 아님)' : '지난 판정(검증 거침, 참고·근거 아님)'}: ${l.link_id} ${l.subject}→${l.target} ${l.relation_type}/${l.epistemic_status}/${l.context_scope}/${l.progression}${l.prev_link_ids?.length ? `←${l.prev_link_ids.join(',')}` : ''} (${l.confidence}) 메모 ${l.memo_ids.join(', ')}${p3 && l.anchor ? ` 시점 ${l.anchor.kind} ${(l.anchor.evidence ?? []).map((e) => `${e.scene_id} L${e.line_start}-L${e.line_end}`).join(', ')}` : ''}${p3 ? ` [pass3: ${l.pass3}${l.pass3_changed?.length ? ` — ${l.pass3_changed.join(', ')}` : ''}]` : ''}`);
      for (const x of u.prior_excluded ?? []) console.log(`  지난 제외(참고): ${x.item_id} ${x.reason} — ${x.note}`);
      if (p3) for (const x of u.prior_retracted ?? []) console.log(`  검증에서 철회(참고): ${x.link_id} ${x.subject}→${x.target} ${x.relation_type}/${x.epistemic_status}/${x.context_scope} — ${x.codes.join(', ')} — 메모 ${x.memo_ids.join(', ')}`);
      for (const a of u.ambiguous_endpoints ?? []) console.log(`  끝점 확인: ${a.item_id} subject "${a.subject.surface}" ${a.subject.resolved_by}${a.subject.candidates.length ? ` 후보 ${a.subject.candidates.join(', ')}` : ''} / target "${a.target.surface}" ${a.target.resolved_by}${a.target.candidates.length ? ` 후보 ${a.target.candidates.join(', ')}` : ''}`);
    }
    return;
  }

  if (cmd === 'show') {
    const [sid, from, to] = args.filter((a) => !a.startsWith('--'));
    const ctx = makeCtx();
    const lines = ctx.store.lines(sid);
    if (!lines) throw new Error(`등록 장면이 아니다: ${sid}`);
    const a = Math.max(1, Number(from) || 1);
    const b = Math.min(lines.length - 1, Number(to) || lines.length - 1);
    const meta = ctx.store.meta(sid);
    const tl = ctx.timeline.get(sid);
    const route = meta.mgt?.route;
    console.log(`@@@ ${sid} | ${meta.title_id} | ${meta.sub_title ?? ''} | ${lines.length - 1}줄 | 이야기 안 ${meta.index_in_title + 1}번째${tl ? ` | 연표 ${tl.history_order}` : ''}`);
    if (route?.parallel_scene_ids?.length) console.log(`# 병렬 루트 장면: ${route.parallel_scene_ids.join(', ')}`);
    const adj = ctx.routes.graph.get(meta.title_id);
    if (adj) {
      const eff = adj.get(sid) ?? [];
      console.log(`# 선택 경로 그래프가 있는 이야기다. 한 번의 진행 경로의 다음 장면(재시작·기록 메뉴 복귀 제외): ${eff.join(', ') || '없음(끝 또는 복귀)'}`);
      if ((route?.next_routes?.length ?? 0) > eff.length) console.log('# 이 장면의 원래 다음 경로는 재시작·기록 메뉴 복귀라 앞뒤 판단에서 뺀다');
    } else if (route?.parallel_scene_ids?.length) console.log('# 경로 그래프가 없는 이야기다. 병렬 표시가 있어도 장면 순서는 2.4·3.6절대로 본다');
    for (let i = a; i <= b; i++) console.log(`[${lineTag(i)}] ${lines[i]}`);
    return;
  }

  if (cmd === 'grep') {
    const term = args.filter((a) => !a.startsWith('--')).join(' ').trim();
    const title = argValue(args, 'title');
    const titles = title ? [...new Set(title.split(',').map((t) => t.trim()).filter(Boolean))] : [];
    if (term.length < 2 && !titles.length) throw new Error('검색어는 2글자 이상이다. 한 글자 검색어는 --title을 정할 때만 쓴다');
    const bundle = argValue(args, 'bundle');
    const unit = argValue(args, 'unit');
    if (!bundle || !unit) throw new Error('grep <낱말> --bundle=<bundle_id> --unit=<unit_id> [--title=a,b] [--offset=0]');
    const limit = Math.min(100, Math.max(1, Number(argValue(args, 'limit')) || 30));
    const offset = Math.max(0, Number(argValue(args, 'offset')) || 0);
    const store = makeCtx().store;
    for (const t of titles) if (!store.titleIndex.has(t)) throw new Error(`등록 이야기가 아니다: ${t}`);
    const sceneIds = titles.length ? titles.flatMap((t) => store.titles[store.titleIndex.get(t)].scene_ids.filter((x) => store.has(x))) : [...store.allSceneIds()];
    const hits = [];
    const scenes = new Set();
    for (const sid of sceneIds) {
      const lines = store.lines(sid);
      for (let i = 1; i < lines.length; i++) if (lines[i]?.includes(term)) { hits.push({ scene_id: sid, line: i }); scenes.add(sid); }
    }
    const shown = hits.slice(offset, offset + limit);
    console.log(`"${term}": 장면 ${scenes.size}개, ${hits.length}줄${offset + shown.length < hits.length ? ` (이어 보기: --offset=${offset + shown.length})` : ''}`);
    for (const h of shown) console.log(`${h.scene_id} [${lineTag(h.line)}] (${store.meta(h.scene_id).title_id}) ${store.lines(h.scene_id)[h.line]}`);
    await fsp.mkdir(P.root, { recursive: true });
    await fsp.appendFile(P.searchLog, `${JSON.stringify({ at: new Date().toISOString(), bundle_id: bundle, unit_id: unit, term, titles, scenes: scenes.size, lines: hits.length, limit, offset, shown: shown.length })}\n`);
    return;
  }

  if (cmd === 'entity') {
    const q = args.filter((a) => !a.startsWith('--')).join(' ').trim();
    if (!q) throw new Error('entity <이름>');
    const nq = nfkc(q);
    const has = (names) => names.some((n) => nfkc(n ?? '').includes(nq));
    const a2 = readJsonIfExists(A2_RESOLUTIONS_PATH)?.resolutions ?? [];
    const reg = [...withUserAliases(loadRegistry(), a2).values()].filter((e) => has([e.canonical_name, ...(e.surface_labels ?? [])]));
    const off = (readJsonIfExists(OFFICIAL_ENTITIES_PATH)?.entities ?? []).filter((e) => has([e.canonical_name, ...(e.surface_labels ?? [])]));
    const terms = (readJsonIfExists(OFFICIAL_TERMS_PATH)?.terms ?? []).filter((t) => has([t.canonical_name, ...(t.surfaces ?? [])]));
    const um = readJsonIfExists(USER_MERGES_PATH) ?? {};
    if (!reg.length && !off.length && !terms.length) console.log(`"${q}": 레지스트리·공식 표·표기 묶음에 없다`);
    for (const e of reg.slice(0, 15)) {
      const m = (um.id_merges ?? []).find((x) => x.from === e.entity_id);
      const k = (um.kind_redirects ?? []).find((x) => x.from === e.entity_id);
      console.log(`entity\t${e.entity_id}\t${e.canonical_name}\t별칭: ${(e.surface_labels ?? []).join(', ')}${m ? `\t(→ ${m.to}로 합쳐짐)` : ''}${k ? `\t(→ ${k.to.ref} ${k.to.term_key ?? k.to.entity_id}로 전환)` : ''}`);
    }
    for (const e of off.slice(0, 15)) console.log(`entity\t${e.entity_id}\t${e.canonical_name}\t${e.entity_type}${e.qualifier ? ` (${e.qualifier})` : ''}\t표기: ${(e.surface_labels ?? []).join(', ')}`);
    for (const t of terms.slice(0, 15)) console.log(`term\t${t.term_key}\t${t.canonical_name}\t${t.entity_type}${t.qualifier ? ` (${t.qualifier})` : ''}\t표기: ${(t.surfaces ?? []).join(', ')}`);
    return;
  }

  if (cmd === 'finish') {
    const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
    const ctx = makeCtx();
    const all = doneEntries(P, plan, ctx);
    const missing = plan.bundles.filter((b) => !all.some((e) => e.bundle.bundle_id === b.bundle_id)).map((b) => b.bundle_id);
    const eff = effectiveDEntries(all, makeRetraction(loadScopes()));
    const effPairs = effectiveMemoPairs(eff.entries, ctx);
    const m = mergeD({ entries: eff.entries, canon: ctx.canon, timeline: ctx.timeline, releaseDates: ctx.releaseDates, store: ctx.store, effPairs });
    fs.mkdirSync(P.merged, { recursive: true });
    const head = (kind) => ({ schema_version: 'pass2-d-merged-0.1.0', kind, run, generated_at: new Date().toISOString() });
    writeJsonAtomic(path.join(P.merged, 'D_relations.json'), { ...head('relations'), relations: m.relations });
    writeJsonAtomic(path.join(P.merged, 'D_pair_status.json'), { ...head('pair_status'), pairs: m.pairStatus, pair_merge_needed: m.pairMergeNeeded, withdrawn_pairs: [...eff.withdrawnPairs].sort(cmpStr) });
    writeJsonAtomic(path.join(P.merged, 'D_excluded_memos.json'), { ...head('excluded'), excluded: m.excluded });
    writeJsonAtomic(path.join(P.merged, 'D_merge_suggestions.json'), { ...head('merge_suggestions'), suggestions: m.merges });
    writeJsonAtomic(P.progress, { run, at: new Date().toISOString(), bundles: plan.bundles.length, merged: all.length, missing });
    const strata = m.pairStatus.reduce((acc, x) => ((acc[x.stratum] = (acc[x.stratum] ?? 0) + 1), acc), {});
    console.log(`[finish] 병합 ${all.length}/${plan.bundles.length}묶음(누락 ${missing.length}${missing.length ? `: ${missing.slice(0, 10).join(', ')}` : ''}), 관계 기록 ${m.relations.length}, 제외 메모 ${m.excluded.length}, 병합 제안 ${m.merges.length}`);
    console.log(`[finish] 쌍 상태 ${JSON.stringify(strata)}, 쌍 겹침 ${m.pairMergeNeeded.length}건(다른 묶음 ${m.pairMergeNeeded.filter((x) => x.kind === 'cross_bundle').length}), 철회된 쌍 ${eff.withdrawnPairs.size}`);
    console.log(`[finish] → ${relPath(P.merged)}/`);
    return;
  }

  if (cmd === 'check-diff') {
    // 점검 패스 전후 비교: <run root>/check/before/shards/ ↔ shards/. 감사 입력이 있으면 표본 단위 중 바뀐 것을 센다
    const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
    const wave = argValue(args, 'wave') ? Number(argValue(args, 'wave')) : null;
    const beforeDir = path.join(P.root, 'check', 'before', 'shards');
    const rows = [];
    for (const b of selectWave(plan, wave)) {
      const before = readJsonIfExists(path.join(beforeDir, `${b.bundle_id}.json`));
      const after = readJsonIfExists(path.join(P.shards, `${b.bundle_id}.json`));
      if (!before || !after) { console.log(`[check-diff] ${b.bundle_id}: 점검 전 사본 또는 shard 없음`); continue; }
      const d = diffDShards(before, after);
      rows.push({ bundle_id: b.bundle_id, ...d });
      console.log(`[check-diff] ${b.bundle_id}: 기록 ${d.before.links}→${d.after.links}(추가 ${d.added.length}, 지움 ${d.removed.length}, 고침 ${d.changed.length}), 제외 ${d.before.excluded}→${d.after.excluded}, 끝점 보정 ${d.before.overrides}→${d.after.overrides}${d.overrides_changed ? '*' : ''}, 병합 제안 ${d.before.merges}→${d.after.merges}${d.merges_changed ? '*' : ''}, 바뀐 단위 ${d.units_touched.length}/${b.units}`);
    }
    const sum = (f) => rows.reduce((n, r) => n + f(r), 0);
    const fieldCount = rows.flatMap((r) => r.changed.flatMap((c) => c.fields)).reduce((acc, k) => ((acc[k] = (acc[k] ?? 0) + 1), acc), {});
    console.log(`[check-diff] 합계 ${rows.length}묶음: 기록 ${sum((r) => r.before.links)}→${sum((r) => r.after.links)}(추가 ${sum((r) => r.added.length)}, 지움 ${sum((r) => r.removed.length)}, 고침 ${sum((r) => r.changed.length)}), 제외 ${sum((r) => r.before.excluded)}→${sum((r) => r.after.excluded)}, 바뀐 단위 ${sum((r) => r.units_touched.length)}/${selectWave(plan, wave).reduce((n, b) => n + b.units, 0)}`);
    console.log(`[check-diff] 고친 칸 ${JSON.stringify(fieldCount)}`);
    const input = wave ? readJsonIfExists(path.join(P.audit, `wave_${pad(wave)}_input.json`)) : null;
    if (input) {
      const touched = new Set(rows.flatMap((r) => r.units_touched.map((u) => `${r.bundle_id}:${u}`)));
      const sampled = input.items.filter((x) => x.kind === 'unit').map((x) => x.audit_id);
      console.log(`[check-diff] 감사 입력 표본 단위 ${sampled.length}개 중 바뀐 것 ${sampled.filter((id) => touched.has(id)).length}개`);
    }
    if (wave) {
      const outPath = path.join(P.root, 'check', `diff_wave_${pad(wave)}.json`);
      writeJsonAtomic(outPath, { run, wave, at: new Date().toISOString(), bundles: rows });
      console.log(`[check-diff] → ${relPath(outPath)}`);
    }
    return;
  }

  if (cmd === 'audit-input') {
    const wave = Number(argValue(args, 'wave'));
    const judgeFamily = argValue(args, 'judge-family') ?? 'gemini';
    const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
    const ctx = makeCtx();
    const selected = selectWave(plan, wave);
    const rate = resolveDAuditRate(selected, argValue(args, 'rate'));
    const entries = doneEntries(P, plan, ctx, wave).filter((e) => e.wave === wave);
    if (entries.length !== selected.length) throw new Error(`회차 ${wave} 묶음 중 미완료·검증 실패가 있다(${selected.length - entries.length}개)`);
    const inputPath = path.join(P.audit, `wave_${pad(wave)}_input.json`);
    const previous = readJsonIfExists(inputPath);
    const units = [];
    const linksByUnit = new Map();
    const memosByUnit = new Map();
    const overrides = [];
    const merges = [];
    const bundlePaths = new Map();
    for (const e of entries) {
      bundlePaths.set(e.bundle.bundle_id, { input_file: e.plan.input, script_file: e.bundle.script_file, output_file: e.plan.output });
      for (const u of e.bundle.units) {
        units.push({ ...u, bundle_id: e.bundle.bundle_id, excluded: e.shard.excluded_memos.filter((x) => x.unit_id === u.unit_id) });
        linksByUnit.set(`${e.bundle.bundle_id}|${u.unit_id}`, e.shard.candidate_links.filter((l) => l.unit_id === u.unit_id));
        memosByUnit.set(`${e.bundle.bundle_id}|${u.unit_id}`, e.bundle.memos.filter((m) => m.unit_id === u.unit_id).map(({ subject_ref: _s, target_ref: _t, ...m }) => m));
      }
      for (const o of e.shard.endpoint_overrides) overrides.push({ ...o, bundle_id: e.bundle.bundle_id });
      for (const m of e.shard.merge_suggestions ?? []) merges.push({ ...m, bundle_id: e.bundle.bundle_id });
    }
    const sample = sampleDAudit({ units, linksByUnit, memosByUnit, overrides, merges, rate, seed: `D/${run}/${wave}`, includeIds: previous?.items.filter((x) => x.kind === 'unit').map((x) => x.audit_id) ?? [], bundlePaths });
    const stamps = selected.map((b) => ({ bundle_id: b.bundle_id, ...currentStamp(P, b.bundle_id, loadBundle(P, b.bundle_id)) }));
    const input = { schema_version: 'pass2-audit-input-0.1.0', kind: 'D', run, wave, judge_family: judgeFamily, bundle_stamps: stamps, ...sample };
    input.source_sha256 = sha256(JSON.stringify(input));
    fs.mkdirSync(P.audit, { recursive: true });
    writeJsonAtomic(inputPath, input);
    const kinds = sample.items.reduce((acc, x) => ((acc[x.kind] = (acc[x.kind] ?? 0) + 1), acc), {});
    console.log(`[audit-input] 회차 ${wave}: 단위 표본 ${sample.sampled_units}/${sample.population_units}, 항목 ${JSON.stringify(kinds)} → ${relPath(inputPath)}`);
    for (const s of sample.strata) console.log(`  층 ${s.stratum}: 모집단 ${s.population}, 표본 ${s.sampled} (비율 ${s.rate}${s.large_units ? `, 메모 ${AUDIT_LARGE_UNIT_MEMOS}건 이상 큰 쌍 ${s.large_units} 늘 포함` : ''})`);
    console.log(`[audit-input] 다른 모델의 감사 출력 → ${relPath(path.join(P.audit, `wave_${pad(wave)}_output.json`))}`);
    return;
  }

  if (cmd === 'pair-diff') {
    // 읽기 전용: git 기준(기본 HEAD)의 D_pair_status.json과 지금 것을 비교한다. 정리 회차 보고서 5번용
    const base = argValue(args, 'base') ?? 'HEAD';
    const rel = relPath(path.join(P.merged, 'D_pair_status.json'));
    const before = JSON.parse(execFileSync('git', ['show', `${base}:${rel}`], { encoding: 'utf8', maxBuffer: 1 << 28 }));
    const after = JSON.parse(fs.readFileSync(path.join(P.merged, 'D_pair_status.json'), 'utf8'));
    const merges = readJsonIfExists(path.join(P.merged, 'D_merge_suggestions.json'))?.suggestions ?? [];
    const d = diffPairStatus(before, after, merges);
    console.log(`[pair-diff] 기준 ${base}: 다른 묶음 겹침 ${d.cross_before} → ${d.cross_after}(해소 ${d.resolved.length}, 새로 ${d.added.length}, 주인 바뀜 ${d.owner_changed.length}), 같은 묶음 겹침 ${d.same_before} → ${d.same_after}, 쌍 메모 합 ${d.memos_before} → ${d.memos_after}`);
    for (const x of d.added) console.log(`  새 겹침 ${x.pair_key} ← ${x.owners}`);
    for (const x of d.owner_changed) console.log(`  주인 바뀜 ${x.pair_key}: ${x.before} → ${x.after}`);
    console.log(`[pair-diff] 병합 제안 누계 ${d.merges_total} ${JSON.stringify(d.merges_by_source)}`);
    return;
  }

  if (cmd === 'audit-check') {
    const wave = Number(argValue(args, 'wave'));
    const plan = JSON.parse(fs.readFileSync(P.plan, 'utf8'));
    const ctx = makeCtx();
    if (!readJsonIfExists(path.join(P.audit, `wave_${pad(wave)}_input.json`)) || !readJsonIfExists(path.join(P.audit, `wave_${pad(wave)}_output.json`))) throw new Error('감사 입력 또는 출력이 없다');
    // D는 회차 간 전파가 없어 이어 인정을 두지 않는다. 회차 shard를 고치면 그 회차를 다시 감사한다(2.10절).
    // 단, 감사 뒤 증분에서 바뀐 장면을 인용한 감사 근거는 지금 원문과 대조하지 않고, 그 장면 쌍을 다시 판정한 증분 회차 감사가 PASS일 때만 인정한다(2.11-3)
    const cache = new Map();
    const checkWaveD = (w) => {
      if (cache.has(w)) return cache.get(w);
      cache.set(w, { errors: [`회차 ${w} 검사 순환`], reviewed: 0, judgments: {} });
      const input = readJsonIfExists(path.join(P.audit, `wave_${pad(w)}_input.json`));
      const out = readJsonIfExists(path.join(P.audit, `wave_${pad(w)}_output.json`));
      if (!input || !out) { const r = { errors: [`회차 ${w} 감사 입력 또는 출력이 없다`], reviewed: 0, judgments: {} }; cache.set(w, r); return r; }
      const bundles = selectWave(plan, w).map((b) => loadBundle(P, b.bundle_id));
      const stamps = bundles.map((b) => ({ bundle_id: b.bundle_id, ...currentStamp(P, b.bundle_id, b) }));
      const base = bundles.map((b) => b.base_increment ?? null).sort((a, b) => incNoOf(a) - incNoOf(b))[0] ?? null;
      const skipScene = (sid) => isNonEmptyString(sid) && Boolean(ctx.retraction?.isRetracted(base, sid));
      const r = checkAudit(input, out, { store: ctx.store, bundleStamps: stamps, problems: D_REVIEW_PROBLEMS, skipScene });
      if (r.skipped_citations) {
        const incWaves = [...new Set(plan.bundles.filter((b) => b.increment && incNoOf(b.increment) > incNoOf(base)).map((b) => b.wave))].sort((a, b) => a - b);
        if (!incWaves.length) r.errors.push(`감사 근거 중 증분에서 바뀐 장면 인용 ${r.skipped_citations}건: 그 장면을 다시 판정할 증분 회차가 아직 없다(build --increment)`);
        for (const iw of incWaves) if (checkWaveD(iw).errors.length) r.errors.push(`감사 근거 중 증분에서 바뀐 장면 인용 ${r.skipped_citations}건: 증분 회차 ${iw} 감사 PASS 전까지 대기`);
        r.covered_by = incWaves;
      }
      const res = { ...r, input, out };
      cache.set(w, res);
      return res;
    };
    const r = checkWaveD(wave);
    const { input, out } = r;
    for (const e of r.errors) console.log(`  ERROR ${e}`);
    console.log(`${r.errors.length ? '[FAIL]' : '[PASS]'} 감사 ${r.reviewed}/${input.items.length}항목, 판정 ${JSON.stringify(r.judgments)}`);
    if (r.skipped_citations) console.log(`  감사 근거 중 감사 뒤 증분에서 바뀐 장면 인용 ${r.skipped_citations}건은 원문 대조 안 함(${r.covered_by.length ? `증분 회차 ${r.covered_by.join(', ')} 감사가 덮음` : '덮을 증분 회차 없음'})`);
    const reviews = Array.isArray(out.reviews) ? out.reviews : [];
    // 비차단 메모(D_AUDIT, 11-27 사용자 결정): FAIL 사유가 아니고 정리 회차(DR)·Pass 3용으로 모아 둔다
    const minor = collectMinorNotes(reviews);
    for (const e of minor.errors) { r.errors.push(e); console.log(`  ERROR ${e}`); }
    if (minor.notes.length) {
      fs.writeFileSync(path.join(P.audit, `wave_${pad(wave)}_minor.json`), JSON.stringify({ run, wave, input_sha256: out.input_sha256 ?? null, auditor_session: out.auditor_session ?? null, notes: minor.notes }, null, 2) + '\n');
      console.log(`[audit-check] 비차단 메모 ${minor.notes.length}건 → ${path.join(P.audit, `wave_${pad(wave)}_minor.json`)}`);
    }
    if (minor.errors.length) console.log(`[FAIL] minor_notes 형식 오류 ${minor.errors.length}건`);
    const pc = reviews.flatMap((x) => x.problems ?? []).reduce((acc, c) => ((acc[c] = (acc[c] ?? 0) + 1), acc), {});
    console.log(`[audit-check] 감사자 ${out.auditor_family ?? '?'} / ${out.auditor_model ?? '?'} / 세션 ${out.auditor_session ?? '?'}, 문제 코드 ${JSON.stringify(pc)}`);
    for (const x of reviews.filter((y) => y.judgment !== '맞음' || (y.problems ?? []).length)) {
      console.log(`  ${x.audit_id} [${x.judgment}] ${(x.problems ?? []).join(', ') || '-'}`);
      console.log(`    이유: ${x.reason ?? ''}`);
      if (x.evidence) console.log(`    근거: ${typeof x.evidence === 'string' ? x.evidence : JSON.stringify(x.evidence)}`);
    }
    if (r.errors.length) process.exitCode = 1;
    return;
  }

  console.log('사용법: build --all --run=main | build --cleanup [--dry] [--prior=pass3|none] --run=main | build --increment=inc_NNN [--dry] [--prior=pass3|pass2] --run=main | build --select="D1__001,…;D1__010,…" --run=pilot | status [--wave=N] | validate <bundle_id> | append-shard <bundle_id> --from=<part.json> | cand <bundle_id> [<unit_id>] | show <scene_id> [시작 끝] | grep <낱말> --bundle= --unit= [--title=a,b] | entity <이름> | finish | check-diff [--wave=N] | audit-input --wave=N [--rate=0.1, 정리·증분 회차는 1 고정] | audit-check --wave=N | pair-diff [--base=HEAD]  [--run=pilot|retest|main]');
  process.exitCode = 1;
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((e) => {
    console.error(`[pass2-d] ${e.message}`);
    process.exitCode = 1;
  });
}
