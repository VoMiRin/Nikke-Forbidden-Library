// Pass 3 두 판정을 합친 뒤의 단계(2026-12-07 사용자 승인: 합치는 규칙·근거 보강 반영 방식)
// - 회차군(group): 두 GPT 판정이 모두 통과한 묶음 몇십 개를 한 단위로 묶고, 그때의 비교 결과를 고정한다
// - 재판정(review, 회차군 1·2는 Gemini Carbon, 3부터 Opus — 2026-12-08 사용자, Carbon quota): 판정이 갈린 기록과 같은 구조 수정(B)은 기록 전체를 다시 판정하고,
//   같은 기계 수정(A) 중 rationale을 다시 써야 하는 기록은 rationale 한 칸만 새로 쓴다
// - 감사(audit, Gemini Neon): GPT·Carbon 판정과 Pass 2 rationale·확신도를 가린 블라인드 카드로 원문만 보고 판정한다
//   재판정 기록은 전수, 같은 수정(A)·같은 철회는 25%, 확정은 위험 가중 5%(설계 2.4절)
// - audit-check: 최종 판정과 Neon 판정을 비교해 갈린 기록을 사용자 결정 표로 모은다
// 근거 보강은 rationale이 장면·줄 번호로 직접 인용한 줄만 기계로 반영하고 나머지는 후보로 둔다
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeWhitespaceOnly, writeJsonAtomic } from './lib.mjs';
import { checkQuote, isNonEmptyString, loadByTitle, readJsonIfExists, relPath } from './pass2-lib.mjs';
import {
  EVIDENCE_TIERS,
  ISSUE_CODES,
  ISSUE_FIELDS,
  PASS3_SHARD_SCHEMA_VERSION,
  RUN_RE,
  VERDICTS,
  compareRuns,
  excerptText,
  itemIndexOf,
  makeCtx,
  pathsOf,
  refKey,
  validateShard,
  viewRecord,
} from './pass3.mjs';

const __filename = fileURLToPath(import.meta.url);
const sha256 = (text) => createHash('sha256').update(text).digest('hex');
const pad = (n, w = 3) => String(n).padStart(w, '0');
const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const appendJsonl = (p, obj) => { fs.mkdirSync(path.dirname(p), { recursive: true }); fs.appendFileSync(p, `${JSON.stringify(obj)}\n`); };
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

export const GROUP_SCHEMA_VERSION = 'pass3-group-0.1.0';
export const REVIEW_BUNDLE_SCHEMA_VERSION = 'pass3-review-bundle-0.1.0';
export const REVIEW_SHARD_SCHEMA_VERSION = 'pass3-review-shard-0.1.0';
export const AUDIT_BUNDLE_SCHEMA_VERSION = 'pass3-audit-bundle-0.2.0';
export const AUDIT_SHARD_SCHEMA_VERSION = 'pass3-audit-shard-0.1.0';
export const REVIEW_MAX_WEIGHT = 16; // 재판정 1, rationale 재작성 0.5
export const AUDIT_MAX_CARDS = 20;
export const AUDIT_RADIUS = 6;
export const AUDIT_MAX_SIBLINGS = 8;
export const REVIEW_RADIUS = 5;
// 표본 비율(설계 2.4절). 확정은 전환 3종·비정사·established·가능성이면 8%, 나머지 3%
export const AUDIT_RATES = { rejudge: 1, doubtful: 1, fix_A: 0.25, retract: 0.25, confirmed_high: 0.08, confirmed_low: 0.03 };
/** 감사 전수(audit-input --all, 증분 결정 3: 새로 판정한 기록 전수): 모든 층 비율 1 */
export const AUDIT_RATES_ALL = Object.fromEntries(Object.keys(AUDIT_RATES).map((k) => [k, 1]));
export const auditRatesOf = ({ all = false } = {}) => (all ? AUDIT_RATES_ALL : AUDIT_RATES);
export const EXPAND_THRESHOLD = 0.2;
const CONF_RANK = { '유력한 해석': 0, '가능성': 1, '판단 보류': 2 };
const CONFIDENCES = Object.keys(CONF_RANK);
const CHANGE_PROGRESSIONS = new Set(['changes_from', 'contradicts', 'reinterprets']);

export const gpaths = (run) => {
  const root = pathsOf(run).root;
  const g2 = (g) => pad(g, 2);
  return {
    root,
    groupFile: (g) => path.join(root, 'groups', `group_${g2(g)}.json`),
    groupsDir: path.join(root, 'groups'),
    reviewPlan: (g) => path.join(root, 'review', `plan_g${g2(g)}.json`),
    rewritePlan: (g) => path.join(root, 'review', `plan_g${g2(g)}_rewrite.json`),
    recheckPlan: (g) => path.join(root, 'review', `plan_g${pad(g, 2)}_recheck.json`),
    recheckCandidates: (g) => path.join(root, 'review', `recheck_g${g2(g)}.json`),
    reviewBundles: path.join(root, 'review', 'bundles'),
    reviewShards: path.join(root, 'review', 'shards'),
    reviewStamps: path.join(root, 'review', 'stamps'),
    reviewLog: path.join(root, 'review', 'validation_log.jsonl'),
    auditKey: (g) => path.join(root, 'audit', `key_g${g2(g)}.json`),
    auditBundles: path.join(root, 'audit', 'bundles'),
    auditShards: path.join(root, 'audit', 'shards'),
    auditStamps: path.join(root, 'audit', 'stamps'),
    auditLog: path.join(root, 'audit', 'validation_log.jsonl'),
    adjudication: (g) => path.join(root, 'adjudication', `group_${g2(g)}`),
    adjPlan: (g) => path.join(root, 'adjudication', `plan_g${g2(g)}.json`),
    adjBundles: path.join(root, 'adjudication', 'bundles'),
    adjShards: path.join(root, 'adjudication', 'shards'),
    adjStamps: path.join(root, 'adjudication', 'stamps'),
    adjLog: path.join(root, 'adjudication', 'validation_log.jsonl'),
  };
};

// ---------------------------------------------------------------------------
// 공용: 근거 보강·수정 반영

// rationale의 줄 인용: "main_34_03 L28-L36"처럼 장면과 함께, 또는 "L67-L73"처럼 줄만
const SCENE_CITE_RE = /(?<![A-Za-z0-9_.-])([A-Za-z][A-Za-z0-9.-]*(?:_[A-Za-z0-9.-]+)+)\s*L(\d+)(?:\s*[-~–]\s*L?(\d+))?/g;
const BARE_CITE_RE = /(?<![A-Za-z0-9_.-])L(\d+)(?:\s*[-~–]\s*L?(\d+))?/g;
// 한글·공백이 든 장면 ID("LIE CAUSE RECOL_14", "제니퍼f_00")는 위 정규식이 못 읽는다 → 등록 장면 목록에서 그런 ID만 골라 먼저 찾는다(2026-12-08)
const specialCiteRe = new WeakMap();
const specialCiteReOf = (sceneIds) => {
  if (!sceneIds) return null;
  if (specialCiteRe.has(sceneIds)) return specialCiteRe.get(sceneIds);
  const ids = [...(sceneIds instanceof Map ? sceneIds.keys() : sceneIds)].filter((sid) => !/^[A-Za-z][A-Za-z0-9.-]*(?:_[A-Za-z0-9.-]+)+$/.test(sid)).sort((a, b) => b.length - a.length);
  const re = ids.length ? new RegExp(`(${ids.map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\s*L(\\d+)(?:\\s*[-~–]\\s*L?(\\d+))?`, 'gu') : null;
  specialCiteRe.set(sceneIds, re);
  return re;
};
/** sceneIds(선택): 등록 장면 ID 모음(같은 객체를 되풀이해 넘기면 정규식을 다시 만들지 않는다). 주면 한글·공백 장면 ID 인용도 읽는다 */
export const citesOf = (text, defaultScene = null, sceneIds = null) => {
  const t = String(text ?? '');
  const out = [];
  const used = [];
  const overlaps = (a, b) => used.some(([x, y]) => a < y && b > x);
  const special = specialCiteReOf(sceneIds);
  if (special) for (const m of t.matchAll(special)) {
    out.push([m[1], Number(m[2]), Number(m[3] ?? m[2])]);
    used.push([m.index, m.index + m[0].length]);
  }
  for (const m of t.matchAll(SCENE_CITE_RE)) {
    if (overlaps(m.index, m.index + m[0].length)) continue;
    out.push([m[1], Number(m[2]), Number(m[3] ?? m[2])]);
    used.push([m.index, m.index + m[0].length]);
  }
  // 장면 없이 줄만 적은 인용은 근거 장면이 하나뿐인 기록에서만 그 장면으로 본다
  if (defaultScene) for (const m of t.matchAll(BARE_CITE_RE)) {
    if (used.some(([a, b]) => m.index >= a && m.index < b)) continue;
    out.push([defaultScene, Number(m[1]), Number(m[2] ?? m[1])]);
  }
  return out;
};

/** rationale이 장면·줄 번호로 직접 인용한 줄과 겹치는 보강만 */
export const citedAdditions = (rationale, adds, defaultScene = null) => {
  const cites = citesOf(rationale, defaultScene);
  return (adds ?? []).filter((e) => cites.some(([s, a, b]) => s === e.scene_id && a <= e.line_end && b >= e.line_start));
};
const soleScene = (orig) => {
  const s = new Set([...(orig.evidence_scenes ?? []), ...(orig.supporting_evidence ?? []).map((e) => e.scene_id)]);
  return s.size === 1 ? [...s][0] : null;
};

export const refOfKey = (key, names) => {
  const i = key.indexOf(':');
  const t = key.slice(0, i);
  const v = key.slice(i + 1);
  const name = names?.get(key) ?? null;
  if (t === 'entity') return { ref: 'entity', entity_id: v, name: name ?? v };
  if (t === 'term') return { ref: 'term', term_key: v, name: name ?? v };
  if (t === 'surface') return { ref: 'surface', name: v };
  if (t === 'item') return { ref: 'item', item_id: v };
  if (t === 'lines') {
    const m = v.match(/^(.*):(\d+)-(\d+)$/);
    if (m) return { ref: 'lines', scene_id: m[1], line_start: Number(m[2]), line_end: Number(m[3]) };
  }
  throw new Error(`참조 키를 읽을 수 없다: ${key}`);
};

const lineQuote = (store, sid, a, b) => store.lines(sid).slice(a, b + 1).join('\n');

/** 제안값(proposed)과 근거 보강을 Pass 2 기록 모양에 입힌 사본. 인용은 원문 줄에서 다시 만든다 */
export const applyFix = (kind, orig, prop, { store, names, additions = [] } = {}) => {
  const r = structuredClone(orig);
  const known = new Map([...(orig.subject ?? []), ...(orig.target ?? []), ...(orig.claimants ?? [])].map((x) => [refKey(x), x]));
  const toRef = (k) => structuredClone(known.get(k) ?? refOfKey(k, names));
  const ev = (e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end, quote: lineQuote(store, e.scene_id, e.line_start, e.line_end) });
  r.supporting_evidence = [...(orig.supporting_evidence ?? [])];
  if (prop) {
    if (prop.subject_ref) r.subject = [toRef(prop.subject_ref)];
    if (prop.target_ref) r.target = [toRef(prop.target_ref)];
    if (kind === 'D') {
      for (const k of ['bidirectional', 'relation_type', 'epistemic_status', 'context_scope', 'temporal_anchor', 'progression', 'order_basis']) if (prop[k] !== null && prop[k] !== undefined) r[k] = prop[k];
      if (prop.claimants_refs) r.claimants = prop.claimants_refs.map(toRef);
      if (prop.prev_link_ids) r.prev_link_ids = [...prop.prev_link_ids];
      if (prop.clear_anchor) r.anchor = null;
      if (prop.anchor) r.anchor = { kind: prop.anchor.kind, ...(prop.anchor.kind === 'timeline' ? { scene_id: prop.anchor.scene_id } : {}), evidence: prop.anchor.evidence.map(ev) };
    }
    if (prop.roles) r.roles = { ...prop.roles };
    if (prop.link_verdict) r.verdict = prop.link_verdict;
    if (prop.confidence) r.confidence = prop.confidence;
    const drop = new Set(prop.drop_supporting_indices ?? []);
    const dropReveal = new Set(prop.drop_reveal_indices ?? []);
    r.supporting_evidence = (orig.supporting_evidence ?? []).map((e, i) => (dropReveal.has(i) ? { ...e, reveals_identity: false } : e)).filter((_, i) => !drop.has(i));
    for (const e of prop.add_supporting_evidence ?? []) r.supporting_evidence.push(ev(e));
  }
  for (const e of additions) r.supporting_evidence.push(ev(e));
  return r;
};

// C·B 기록 보기에는 참조 항목 색인이 필요하다(D만 있으면 읽지 않는다)
let itemsCache = null;
const viewInputs = (kind) => {
  if (kind === 'D') return {};
  itemsCache ??= itemIndexOf(loadByTitle());
  return { items: itemsCache };
};

const stripVerdict = (v) => ({
  verdict: v.verdict,
  evidence_tier: v.evidence_tier,
  issues: v.issues,
  proposed: v.proposed,
  evidence_additions: v.evidence_additions ?? [],
  added_contradicting_evidence: v.added_contradicting_evidence ?? [],
  alternative_candidates: v.alternative_candidates ?? [],
  upgrade_flags: v.upgrade_flags ?? [],
});

const rangesOfView = (v) => {
  const out = [];
  const ev = (e) => { if (e?.scene_id && Number.isInteger(e.line_start)) out.push([e.scene_id, e.line_start, e.line_end ?? e.line_start]); };
  (v.supporting_evidence ?? []).forEach(ev);
  (v.contradicting_evidence ?? []).forEach(ev);
  (v.anchor?.evidence ?? []).forEach(ev);
  for (const s of [...(Array.isArray(v.subject) ? v.subject : []), ...(Array.isArray(v.target) ? v.target : [])]) if (s?.scene_id && Number.isInteger(s.line_start)) out.push([s.scene_id, s.line_start, s.line_end ?? s.line_start]);
  return out;
};
const rangesOfVerdict = (v) => {
  const out = [];
  const ev = (e) => { if (e?.scene_id && Number.isInteger(e.line_start)) out.push([e.scene_id, e.line_start, e.line_end ?? e.line_start]); };
  for (const is of v.issues ?? []) (is.line_refs ?? []).forEach(ev);
  (v.proposed?.add_supporting_evidence ?? []).forEach(ev);
  (v.proposed?.anchor?.evidence ?? []).forEach(ev);
  (v.evidence_additions ?? []).forEach(ev);
  (v.added_contradicting_evidence ?? []).forEach(ev);
  for (const a of v.alternative_candidates ?? []) (a.line_refs ?? []).forEach(ev);
  for (const f of v.upgrade_flags ?? []) (f.line_refs ?? []).forEach(ev);
  return out;
};
export const byScene = (ranges, store) => {
  const m = new Map();
  for (const [sid, a, b] of ranges) {
    if (!store.has(sid)) continue;
    if (!m.has(sid)) m.set(sid, []);
    m.get(sid).push([a, b]);
  }
  return m;
};
export const timelineMap = (obj) => new Map(Object.entries(obj ?? {}).map(([sid, n]) => [sid, { history_order: n }]));

// ---------------------------------------------------------------------------
// 회차군

export const listGroups = (G) => (fs.existsSync(G.groupsDir) ? fs.readdirSync(G.groupsDir).filter((f) => /^group_\d+\.json$/.test(f)).map((f) => readJson(path.join(G.groupsDir, f))) : []);

/** 규칙 3.4 사용자 결정(2026-12-08, 맞장구·화자가 다른 되풀이) 전의 규칙 해시. 이 규칙으로 낸 판정의 같은 SAME_STATE_SPLIT 철회는 재판정으로 보낸다 */
export const PRE_1208_RULES_SHA256 = new Set(['2fc6c7d8418c781654ee9a592e7d43fbffb9c5e1c83dd9ea91826373e3026e08']);
export const OLD_RULES_SPLIT = 'old_rules_same_state_split';
/** 규칙 3.4 밤 결정(38c84317, 2026-12-08 21:42) 전의 규칙 해시. 두 판정이 모두 이 뒤 규칙으로 났으면 3.4 재검토 후보에서 뺀다 */
export const PRE_3_4_RULES_SHA256 = new Set([...PRE_1208_RULES_SHA256, '5ab84dfff26d5457a1efc4b9a2ead3b5ee11ff7ef07d11315b5fba11905d9b21']);

/** 비교 기록 하나의 처리(합치는 규칙). oldRules: 두 판정 중 하나라도 12-08 결정 전 규칙으로 냈다 */
// 두 판정이 모두 같은 상태 분할을 들었는지: 칸이 달라도(progression / record_whole) 같이 센다.
const isSplit = (i) => i.endsWith(':SAME_STATE_SPLIT');
const citesSplitBoth = (r) => (r.issues_both ?? []).some(isSplit)
  || ((r.issues_p1_only ?? []).some(isSplit) && (r.issues_p2_only ?? []).some(isSplit));
export const taskOf = (r, { oldRules = false } = {}) => {
  if (r.outcome === 'confirmed') return { final_verdict: 'CONFIRMED', task: null };
  if (oldRules && r.outcome === 'agreed' && r.final_verdict === 'RETRACT' && citesSplitBoth(r)) {
    return { final_verdict: null, task: 'rejudge', rejudge_reason: OLD_RULES_SPLIT };
  }
  if (r.outcome === 'agreed' && r.final_verdict === 'RETRACT') return { final_verdict: 'RETRACT', task: null };
  if (r.outcome === 'agreed' && r.route === 'A') return { final_verdict: 'NEEDS_FIX', task: r.rationale_rewrite ? 'rewrite' : null };
  return { final_verdict: null, task: 'rejudge' };
};

/** 새 회차군 번호. 증분 실행(계획에 increment가 있는 실행)의 첫 회차군은 본 실행 마지막 회차군 + 1(회차군 3부터의 동작을 잇고 묶음 ID가 겹치지 않게).
 *  그 밖(본 실행·파일럿)은 지금처럼 그 실행 안에서 1부터 */
export const nextGroupNo = ({ groups, increment = null, mainGroups = [] }) => {
  if (groups.length) return Math.max(...groups.map((x) => x.group)) + 1;
  if (increment) return Math.max(0, ...mainGroups.map((x) => x.group)) + 1;
  return 1;
};

const makeGroup = async (run, { limit, tiers, bundles: only }) => {
  const G = gpaths(run);
  const P1 = pathsOf(run, 1);
  const P2 = pathsOf(run, 2);
  const plan = readJson(P1.plan);
  const groups = listGroups(G);
  const incremental = run !== 'main' && !!plan.increment;
  const taken = new Set(groups.flatMap((g) => g.bundles));
  const chosen = [];
  for (const b of plan.bundles) {
    if (taken.has(b.bundle_id)) continue;
    if (only && !only.has(b.bundle_id)) continue;
    if (tiers && !tiers.has(b.tier)) continue;
    if (!fs.existsSync(path.join(P1.stamps, `${b.bundle_id}.json`)) || !fs.existsSync(path.join(P2.stamps, `${b.bundle_id}.json`))) continue;
    chosen.push(b);
    if (chosen.length >= limit) break;
  }
  if (!chosen.length) throw new Error('두 판정이 모두 끝났고 아직 회차군에 들지 않은 묶음이 없다');
  const ctx = makeCtx();
  const res = compareRuns({ plan: { ...plan, bundles: chosen }, P1, P2, ctx });
  if (res.summary.bundles !== chosen.length) throw new Error(`두 판정 중 검증을 통과하지 못한 묶음이 있다: ${chosen.length - res.summary.bundles}개`);
  const g = nextGroupNo({ groups, increment: incremental ? plan.increment : null, mainGroups: incremental ? listGroups(gpaths('main')) : [] });
  const shards = {};
  for (const b of chosen) shards[b.bundle_id] = [1, 2].map((p) => sha256(fs.readFileSync(path.join(pathsOf(run, p).shards, `${b.bundle_id}.json`), 'utf8')));
  const oldRulesBundles = new Set(chosen.filter((b) => [P1, P2].some((P) => PRE_1208_RULES_SHA256.has(readJson(path.join(P.stamps, `${b.bundle_id}.json`)).rules_sha256))).map((b) => b.bundle_id));
  const records = res.records.map((r) => {
    const orig = ctx.origByKind[r.kind].get(r.link_id);
    const t = taskOf(r, { oldRules: oldRulesBundles.has(r.bundle_id) });
    const holds = t.final_verdict === 'CONFIRMED' || t.final_verdict === 'NEEDS_FIX';
    const cited = holds ? citedAdditions(orig.rationale, r.evidence_additions, soleScene(orig)) : [];
    const citedKeys = new Set(cited.map((e) => `${e.scene_id}:${e.line_start}-${e.line_end}`));
    return {
      ...r,
      pair_key: orig.pair_key ?? null,
      ...t,
      additions_applied: cited.map(({ scene_id, line_start, line_end }) => ({ scene_id, line_start, line_end })),
      additions_candidate: r.evidence_additions.filter((e) => !citedKeys.has(`${e.scene_id}:${e.line_start}-${e.line_end}`)).map(({ scene_id, line_start, line_end }) => ({ scene_id, line_start, line_end })),
    };
  });
  const count = (f) => records.filter(f).length;
  const doc = {
    schema_version: GROUP_SCHEMA_VERSION,
    run,
    group: g,
    created_at: new Date().toISOString(),
    bundles: chosen.map((b) => b.bundle_id),
    shards_sha256: shards,
    summary: {
      ...res.summary,
      tasks: { rejudge: count((r) => r.task === 'rejudge'), rewrite: count((r) => r.task === 'rewrite'), rejudge_old_rules_split: count((r) => r.rejudge_reason === OLD_RULES_SPLIT) },
      additions: { applied: records.reduce((n, r) => n + r.additions_applied.length, 0), candidate: records.reduce((n, r) => n + r.additions_candidate.length, 0) },
    },
    records,
  };
  await writeJsonAtomic(G.groupFile(g), doc);
  return doc;
};

const loadGroup = (run, g) => {
  const G = gpaths(run);
  const p = G.groupFile(g);
  if (!fs.existsSync(p)) throw new Error(`회차군 ${g}이 없다(group --make)`);
  const doc = readJson(p);
  for (const [bid, [s1, s2]] of Object.entries(doc.shards_sha256)) {
    for (const [pass, s] of [[1, s1], [2, s2]]) {
      const now = sha256(fs.readFileSync(path.join(pathsOf(run, pass).shards, `${bid}.json`), 'utf8'));
      if (now !== s) throw new Error(`${bid} ${pass}회차 판정이 회차군을 만든 뒤 바뀌었다`);
    }
  }
  return doc;
};

const shardVerdicts = (run, pass, bid) => new Map(readJson(path.join(pathsOf(run, pass).shards, `${bid}.json`)).verdicts.map((v) => [v.link_id, v]));
const sourceBundle = (run, bid) => readJson(path.join(pathsOf(run).bundles, `${bid}.json`));

// ---------------------------------------------------------------------------
// 재판정 입력(Carbon)

/** 같은 쌍의 다른 기록 중 맡은 기록과 사슬로 세 걸음 안이거나(앞 기록이 철회돼도 그 앞 상태가 보이게, 12-08) 근거 장면이 겹치는 기록(원 묶음의 기록 보기) */
const NEAR_CHAIN_STEPS = 3;
const nearContext = ({ sb, unit, inItems, ctx, kind }) => {
  const viewOf = (id) => sb.records.find((x) => x.link_id === id);
  const samePair = sb.records.filter((x) => !inItems.has(x.link_id) && (ctx.origByKind[kind].get(x.link_id).pair_key ?? x.link_id) === unit.pk);
  const near = new Set(inItems);
  for (let step = 0; step < NEAR_CHAIN_STEPS; step++) {
    for (const x of [...samePair, ...unit.records.map((r) => viewOf(r.link_id))]) {
      const prev = x.prev_link_ids ?? [];
      if (near.has(x.link_id)) prev.forEach((p) => near.add(p));
      if (prev.some((p) => near.has(p))) near.add(x.link_id);
    }
  }
  const itemScenes = new Set(unit.records.flatMap((r) => rangesOfView(viewOf(r.link_id)).map(([sid]) => sid)));
  const picked = new Set(samePair.filter((x) => near.has(x.link_id) || rangesOfView(x).some(([sid]) => itemScenes.has(sid))).map((x) => x.link_id));
  // 같은 상태 되풀이 판단용: 맡은 기록마다 관계 종류·맥락이 같은 같은 쌍 기록을 연표로 가까운 순 최대 AUDIT_MAX_SIBLINGS
  const when = (x) => Math.min(...(x.supporting_evidence ?? []).map((e) => sb.timeline?.[e.scene_id] ?? Infinity), Infinity);
  for (const r of unit.records) {
    const v = viewOf(r.link_id);
    const t = when(v);
    const dist = (x) => { const w = when(x); return Number.isFinite(w) && Number.isFinite(t) ? Math.abs(w - t) : Infinity; };
    samePair
      .filter((x) => x.relation_type === v.relation_type && x.context_scope === v.context_scope)
      .sort((x, y) => dist(x) - dist(y) || cmpStr(x.link_id, y.link_id))
      .slice(0, AUDIT_MAX_SIBLINGS)
      .forEach((x) => picked.add(x.link_id));
  }
  return samePair.filter((x) => picked.has(x.link_id));
};

/** 재판정자 이름(의견 이름표). 계획에 없으면 회차군 1·2의 Carbon */
export const DEFAULT_REVIEWER = 'Opus';
export const DEFAULT_REWRITER = 'Opus'; // 회차군 3부터 rationale 재작성도 Opus(사용자 결정 2026-12-08 밤, Max 플랜)
/** 기록 → 재판정자 이름. 계획의 묶음에 reviewer가 있으면 그 묶음 기록은 그 이름(시험 묶음, 2026-12-08), 없으면 계획의 reviewer */
const reviewerOf = (run, g) => {
  const plan = readJsonIfExists(gpaths(run).reviewPlan(g));
  const base = plan?.reviewer ?? 'Carbon';
  const byLink = new Map();
  for (const b of plan?.bundles ?? []) if (b.reviewer) for (const id of b.link_ids ?? []) byLink.set(id, b.reviewer);
  return (linkId) => byLink.get(linkId) ?? base;
};
/** 회차군 3부터 최종 판정 입력의 재판정 의견 이름표는 모델 이름 대신 '재판정자' */
export const HIDE_REVIEWER_FROM_GROUP = 3;
/** 회차군 3부터: rationale 재작성은 재판정에서 떼어 최종 판정 뒤 마지막 단계(P3W)로 미룬다(사용자 결정 2026-12-08) */
export const DEFER_REWRITE_FROM_GROUP = 3;
const rewriteDeferred = (run, g) => readJsonIfExists(gpaths(run).reviewPlan(g))?.deferred_rewrite === true;

/** mode: all(회차군 1·2) | rejudge(재판정만, 재작성은 미룸) | rewrite(최종 판정 뒤 재작성만, 최종 판정에 든 기록은 뺌) */
const buildReview = async (run, g, { maxWeight = REVIEW_MAX_WEIGHT, reviewer = DEFAULT_REVIEWER, mode = g >= DEFER_REWRITE_FROM_GROUP ? 'rejudge' : 'all' } = {}) => {
  const G = gpaths(run);
  const grp = loadGroup(run, g);
  let recheck = new Map();
  let recheckCurrent = new Map();
  if (mode === 'recheck') {
    const cand = readJsonIfExists(G.recheckCandidates(g));
    if (!cand) throw new Error(`재검토 후보가 없다: recheck-candidates --group=${g}부터`);
    recheck = new Map(cand.candidates.map((c) => [c.link_id, `${RECHECK_REASON}:${c.patterns.join(',')}`]));
    recheckCurrent = new Map(cand.candidates.map((c) => [c.link_id, c.current]));
  }
  let adjudicated = new Set();
  if (mode === 'rewrite') {
    if (!rewriteDeferred(run, g)) throw new Error(`회차군 ${g}은 재작성을 재판정과 함께 했다(rewrite-input 대상 아님)`);
    const adj = readJsonIfExists(G.adjPlan(g));
    if (!adj) throw new Error('최종 판정 계획이 없다: 감사·최종 판정 뒤에 rewrite-input을 돌린다');
    const pending = statusOf(run, g, 'adjudicate').filter((b) => b.tag !== 'done');
    if (pending.length) throw new Error(`최종 판정이 끝나지 않았다: ${pending.map((b) => b.bundle_id).join(', ')}`);
    adjudicated = new Set(adj.bundles.flatMap((b) => b.link_ids));
  }
  const wanted = (r) => (mode === 'recheck' ? recheck.has(r.link_id) : mode === 'all' ? !!r.task : mode === 'rejudge' ? r.task === 'rejudge' : r.task === 'rewrite' && !adjudicated.has(r.link_id));
  const judged = (r) => r.task === 'rejudge' || mode === 'recheck';
  const ctx = makeCtx();
  const src = new Map(grp.bundles.map((bid) => [bid, sourceBundle(run, bid)]));
  const p1 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 1, bid)]));
  const p2 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 2, bid)]));
  const recById = new Map(grp.records.map((r) => [r.link_id, r]));
  const viewOf = (bid, id) => src.get(bid).records.find((x) => x.link_id === id);

  // 단위 = (원 묶음, 쌍). 같은 쌍의 사슬이 한 재판정 묶음에 들어가게 한다
  const units = [];
  for (const bid of grp.bundles) {
    const byPair = new Map();
    for (const r of grp.records.filter((x) => x.bundle_id === bid && wanted(x))) {
      const k = r.pair_key ?? r.link_id;
      if (!byPair.has(k)) byPair.set(k, []);
      byPair.get(k).push(r);
    }
    for (const [pk, rs] of byPair) units.push({ bid, pk, kind: rs[0].kind, records: rs, weight: rs.reduce((n, r) => n + (judged(r) ? 1 : 0.5), 0) });
  }
  const packs = [];
  let cur = null;
  for (const u of units) {
    if (!cur || cur.kind !== u.kind || (cur.weight + u.weight > maxWeight && cur.units.length)) { cur = { kind: u.kind, units: [], weight: 0 }; packs.push(cur); }
    cur.units.push(u);
    cur.weight += u.weight;
  }

  fs.mkdirSync(G.reviewBundles, { recursive: true });
  const planBundles = [];
  packs.forEach((pk, i) => {
    const bundleId = `${mode === 'rewrite' ? 'P3W' : mode === 'recheck' ? 'P3RX' : 'P3R'}${g}__${pad(i + 1)}`;
    const kind = pk.kind;
    const items = [];
    const context = [];
    const ranges = [];
    const allowed = new Map();
    const timeline = {};
    const retractedOutside = new Set();
    for (const u of pk.units) {
      const sb = src.get(u.bid);
      for (const a of sb.allowed_refs) if (!allowed.has(a.key)) allowed.set(a.key, a.name);
      Object.assign(timeline, sb.timeline);
      const inItems = new Set(u.records.map((r) => r.link_id));
      for (const r of u.records) {
        const view = viewOf(u.bid, r.link_id);
        ranges.push(...rangesOfView(view));
        const a = p1.get(u.bid).get(r.link_id);
        const b = p2.get(u.bid).get(r.link_id);
        if (judged(r)) {
          const reason = mode === 'recheck' ? recheck.get(r.link_id) : r.rejudge_reason;
          items.push({ link_id: r.link_id, task: 'rejudge', ...(reason ? { reason } : {}), record: view, judgments: [stripVerdict(a), stripVerdict(b)], ...(mode === 'recheck' ? { current: recheckCurrent.get(r.link_id) } : {}) });
          ranges.push(...rangesOfVerdict(a), ...rangesOfVerdict(b));
        } else {
          const orig = ctx.origByKind[kind].get(r.link_id);
          const names = new Map(sb.allowed_refs.map((x) => [x.key, x.name]));
          const applied = applyFix(kind, orig, a.proposed, { store: ctx.store, names, additions: r.additions_applied });
          const { rationale, ...appliedView } = viewRecord(kind, applied, viewInputs(kind));
          items.push({ link_id: r.link_id, task: 'rewrite', record: view, judgment: stripVerdict(a), applied: appliedView });
          ranges.push(...rangesOfVerdict(a), ...rangesOfView(appliedView));
        }
      }
      // 같은 쌍의 다른 기록 중 사슬로 세 걸음 안이거나 근거 장면이 겹치는 것. 두 GPT 판정이 정한 처리만 붙인다
      for (const x of nearContext({ sb, unit: u, inItems, ctx, kind })) {
        const gr = recById.get(x.link_id);
        const pass3 = gr.task === 'rejudge' ? 'REJUDGE' : gr.final_verdict;
        if (gr.final_verdict === 'RETRACT') retractedOutside.add(x.link_id);
        context.push({ ...x, pass3 });
        ranges.push(...rangesOfView(x));
      }
    }
    const bundle = {
      schema_version: REVIEW_BUNDLE_SCHEMA_VERSION,
      bundle_id: bundleId,
      run,
      group: g,
      kind,
      items,
      context_records: context,
      retracted_outside: [...retractedOutside].sort(),
      allowed_refs: [...allowed].map(([key, name]) => ({ key, name })).sort((x, y) => cmpStr(x.key, y.key)),
      timeline,
    };
    const excerpt = excerptText(ctx.store, timelineMap(timeline), byScene(ranges, ctx.store), REVIEW_RADIUS, 0);
    const jsonPath = path.join(G.reviewBundles, `${bundleId}.json`);
    const txtPath = path.join(G.reviewBundles, `${bundleId}.excerpts.txt`);
    fs.writeFileSync(jsonPath, stringifyReviewBundle(bundle));
    fs.writeFileSync(txtPath, excerpt);
    planBundles.push({
      bundle_id: bundleId,
      kind,
      link_ids: items.map((x) => x.link_id),
      rejudge: items.filter((x) => x.task === 'rejudge').length,
      rewrite: items.filter((x) => x.task === 'rewrite').length,
      context: context.length,
      input: relPath(jsonPath),
      excerpts: relPath(txtPath),
      output: relPath(path.join(G.reviewShards, `${bundleId}.json`)),
      input_chars: fs.statSync(jsonPath).size,
      excerpt_chars: excerpt.length,
    });
  });
  const plan = { schema_version: 'pass3-review-plan-0.1.0', run, group: g, reviewer, ...(mode === 'all' ? {} : mode === 'rejudge' ? { deferred_rewrite: true } : { stage: mode }), generated_at: new Date().toISOString(), bundles: planBundles };
  await writeJsonAtomic(mode === 'rewrite' ? G.rewritePlan(g) : mode === 'recheck' ? G.recheckPlan(g) : G.reviewPlan(g), plan);
  return plan;
};

const stringifyReviewBundle = (b) => {
  const lines = ['{'];
  const entries = Object.entries(b);
  entries.forEach(([k, v], i) => {
    const comma = i < entries.length - 1 ? ',' : '';
    if (Array.isArray(v) && ['items', 'context_records', 'allowed_refs'].includes(k)) {
      lines.push(`"${k}": [`);
      v.forEach((x, j) => lines.push(`${JSON.stringify(x)}${j < v.length - 1 ? ',' : ''}`));
      lines.push(`]${comma}`);
    } else lines.push(`"${k}": ${JSON.stringify(v)}${comma}`);
  });
  lines.push('}');
  return `${lines.join('\n')}\n`;
};

// ---------------------------------------------------------------------------
// 재판정 출력 검증

// 기록 전체를 다시 판정하는 일: Carbon 재판정(rejudge)과 감사 뒤 갈린 기록의 최종 판정(adjudicate). 출력 형식과 검사가 같다
const JUDGE_TASKS = new Set(['rejudge', 'adjudicate']);
const RATIONALE_MIN = 20;
const RATIONALE_MAX = 700;
const STRUCTURAL_FIELDS = new Set(['subject', 'target', 'relation_type', 'roles']);

/** 새 rationale 기계 검사: D 형식, 인용한 장면·줄이 있는지, 언급한 기록 ID가 있는지 */
export const checkRationale = (text, { kind, store, origById, evidenceRanges = [] }) => {
  const errors = [];
  const warnings = [];
  if (!isNonEmptyString(text)) return { errors: ['비어 있다'], warnings };
  const t = normalizeWhitespaceOnly(text);
  if (t.length < RATIONALE_MIN || t.length > RATIONALE_MAX) errors.push(`길이가 ${RATIONALE_MIN}~${RATIONALE_MAX}자 밖이다(${t.length}자)`);
  if (kind === 'D' && !/^상태: .+ \/ 선후·근거: .+/.test(t)) errors.push('D rationale은 "상태: … / 선후·근거: …" 형식이다');
  for (const [sid, a, b] of citesOf(t, null, store.sceneOrder ?? null)) {
    if (!store.has(sid)) { errors.push(`등록 장면이 아니다: ${sid}`); continue; }
    const total = store.lines(sid).length - 1;
    if (a < 1 || b > total || a > b) errors.push(`${sid} L${a}~L${b}가 장면(${total}줄) 밖이다`);
    else if (!evidenceRanges.some(([s, x, y]) => s === sid && x <= b && y >= a)) warnings.push(`${sid} L${a}~L${b}는 이 기록의 근거 줄 범위 밖이다`);
  }
  for (const m of t.matchAll(/\b[A-Z][A-Z0-9]*__\d{3}__\d{3}\b/g)) if (!origById.has(m[0])) errors.push(`없는 기록 ID ${m[0]}`);
  return { errors, warnings };
};

const evidenceRangesOf = (rec) => [...(rec.supporting_evidence ?? []), ...(rec.anchor?.evidence ?? [])].map((e) => [e.scene_id, e.line_start, e.line_end]);

export const validateReviewShard = ({ bundle, shard, ctx }) => {
  const errors = [];
  const warnings = [];
  const err = (code, where, msg) => errors.push({ code, where, msg });
  const warn = (code, where, msg) => warnings.push({ code, where, msg });
  if (!shard || typeof shard !== 'object') { err('SCHEMA', '$', 'JSON 객체가 아니다'); return { errors, warnings }; }
  if (shard.schema_version !== REVIEW_SHARD_SCHEMA_VERSION) err('SCHEMA', 'schema_version', `${REVIEW_SHARD_SCHEMA_VERSION}이어야 한다`);
  if (shard.bundle_id !== bundle.bundle_id) err('SCHEMA', 'bundle_id', `${bundle.bundle_id}이어야 한다`);
  const kind = bundle.kind;
  const origById = ctx.origByKind[kind];
  const want = new Map(bundle.items.map((x) => [x.link_id, x]));
  const items = Array.isArray(shard.items) ? shard.items : [];
  if (!Array.isArray(shard.items)) err('SCHEMA', 'items', '배열이어야 한다');
  const seen = new Map();
  items.forEach((it, i) => {
    if (!want.has(it?.link_id)) err('EXTRA_RECORD', `items[${i}].link_id`, `묶음에 없는 기록 ${it?.link_id}`);
    else if (seen.has(it.link_id)) err('EXTRA_RECORD', `items[${i}].link_id`, `${it.link_id}가 두 번 나온다`);
    else seen.set(it.link_id, it);
  });
  for (const id of want.keys()) if (!seen.has(id)) err('RECORD_MISSING', id, '출력이 없다');
  const quoteOk = (ref, where) => {
    const lines = ctx.store.lines(ref?.scene_id);
    if (!lines) return err('QUOTE_LOCATION', where, `등록 장면이 아니다: ${ref?.scene_id}`);
    const bad = checkQuote(lines, ref.line_start, ref.line_end, ref.quote);
    if (bad) err('QUOTE_LOCATION', where, bad);
  };

  // 재판정: GPT 판정과 같은 형식·검사(validateShard)를 쓰고 rationale_new만 더 본다
  const rejudge = [...seen.values()].filter((it) => JUDGE_TASKS.has(want.get(it.link_id).task));
  const VERDICT_KEYS = ['link_id', 'verdict', 'evidence_tier', 'issues', 'proposed', 'evidence_additions', 'added_contradicting_evidence', 'alternative_candidates', 'upgrade_flags'];
  for (const it of seen.values()) {
    const task = want.get(it.link_id).task;
    if (it.task !== task) err('SCHEMA', `${it.link_id}.task`, `${task}이어야 한다`);
    const keys = JUDGE_TASKS.has(task) ? [...VERDICT_KEYS, 'task', 'rationale_new'] : ['link_id', 'task', 'rationale_new', 'fix_doubtful', 'doubt_line_refs'];
    for (const k of Object.keys(it)) if (!keys.includes(k)) err('SCHEMA', `${it.link_id}.${k}`, '정해진 칸이 아니다');
    for (const k of keys) if (!(k in it)) err('SCHEMA', `${it.link_id}.${k}`, '칸이 없다');
  }
  if (rejudge.length) {
    const pseudoBundle = { bundle_id: bundle.bundle_id, kind, allowed_refs: bundle.allowed_refs, records: bundle.items.filter((x) => JUDGE_TASKS.has(x.task)).map((x) => ({ link_id: x.link_id })) };
    const pseudoShard = { schema_version: PASS3_SHARD_SCHEMA_VERSION, bundle_id: bundle.bundle_id, kind, verdicts: rejudge.map((it) => Object.fromEntries(VERDICT_KEYS.map((k) => [k, it[k]]))) };
    const r = validateShard({ bundle: pseudoBundle, shard: pseudoShard, origById, store: ctx.store, retractedOutside: new Set(bundle.retracted_outside ?? []) });
    errors.push(...r.errors.filter((e) => e.code !== 'RECORD_MISSING'));
    warnings.push(...r.warnings.filter((w) => w.code !== 'RATIONALE_REWRITE_NEEDED'));
  }
  for (const it of rejudge) {
    const w = it.link_id;
    const issues = Array.isArray(it.issues) ? it.issues : [];
    const rewrite = it.verdict === 'NEEDS_FIX' && issues.some((is) => is.rationale_action === 'REWRITE_REQUIRED');
    if (it.verdict === 'NEEDS_FIX' && issues.some((is) => STRUCTURAL_FIELDS.has(is.field)) && !rewrite) err('RATIONALE_REWRITE_REQUIRED', w, '끝점·관계 종류·roles를 고치면 rationale_action REWRITE_REQUIRED와 rationale_new를 적는다');
    if (rewrite) {
      const orig = origById.get(w);
      const applied = applyFix(kind, orig, it.proposed, { store: ctx.store, names: new Map(bundle.allowed_refs.map((x) => [x.key, x.name])), additions: (it.evidence_additions ?? []).filter((e) => e?.scene_id && ctx.store.has(e.scene_id)) });
      const c = checkRationale(it.rationale_new, { kind, store: ctx.store, origById, evidenceRanges: evidenceRangesOf(applied) });
      for (const m of c.errors) err('RATIONALE_NEW', `${w}.rationale_new`, m);
      for (const m of c.warnings) warn('RATIONALE_NEW', `${w}.rationale_new`, m);
    } else if (it.rationale_new !== null) err('RATIONALE_NEW', `${w}.rationale_new`, 'NEEDS_FIX이고 REWRITE_REQUIRED 지적이 있을 때만 쓴다. 아니면 null');
  }
  // rationale 재작성: 기계 수정이 반영된 기록(applied)에 맞춰 한 칸만 새로 쓴다
  for (const it of seen.values()) {
    if (want.get(it.link_id).task !== 'rewrite') continue;
    const w = it.link_id;
    const src = want.get(w);
    const c = checkRationale(it.rationale_new, { kind, store: ctx.store, origById, evidenceRanges: evidenceRangesOf(src.applied) });
    for (const m of c.errors) err('RATIONALE_NEW', `${w}.rationale_new`, m);
    for (const m of c.warnings) warn('RATIONALE_NEW', `${w}.rationale_new`, m);
    if (typeof it.fix_doubtful !== 'boolean') err('SCHEMA', `${w}.fix_doubtful`, 'true | false');
    if (!Array.isArray(it.doubt_line_refs)) err('SCHEMA', `${w}.doubt_line_refs`, '배열이어야 한다');
    else {
      if (it.fix_doubtful === true && !it.doubt_line_refs.length) err('QUOTE_LOCATION', `${w}.doubt_line_refs`, 'fix_doubtful이면 근거 줄을 하나 이상 적는다');
      if (it.fix_doubtful === false && it.doubt_line_refs.length) err('SCHEMA', `${w}.doubt_line_refs`, 'fix_doubtful이 false면 비운다');
      it.doubt_line_refs.forEach((r, k) => quoteOk(r, `${w}.doubt_line_refs[${k}]`));
    }
  }
  return { errors, warnings, counts: countReview(seen, want) };
};

const countReview = (seen, want) => {
  const c = { rejudge: Object.fromEntries(VERDICTS.map((v) => [v, 0])), rewrite: 0, fix_doubtful: 0 };
  for (const it of seen.values()) {
    if (JUDGE_TASKS.has(want.get(it.link_id)?.task)) { if (c.rejudge[it.verdict] !== undefined) c.rejudge[it.verdict] += 1; }
    else { c.rewrite += 1; if (it.fix_doubtful === true) c.fix_doubtful += 1; }
  }
  return c;
};

// 재판정(P3R)과 최종 판정(P3J) 묶음은 같은 검사를 받고 폴더만 다르다
const stageDirs = (G, id) => (id.startsWith('P3J')
  ? { bundles: G.adjBundles, shards: G.adjShards, stamps: G.adjStamps, log: G.adjLog }
  : { bundles: G.reviewBundles, shards: G.reviewShards, stamps: G.reviewStamps, log: G.reviewLog });

const runValidateReview = (run, id, ctx, { write = true } = {}) => {
  const G = gpaths(run);
  const D = stageDirs(G, id);
  const bp = path.join(D.bundles, `${id}.json`);
  if (!fs.existsSync(bp)) throw new Error(`판정 묶음이 없다: ${id}`);
  const bundle = readJson(bp);
  const sp = path.join(D.shards, `${id}.json`);
  if (!fs.existsSync(sp)) return { status: 'missing' };
  const text = fs.readFileSync(sp, 'utf8');
  let shard;
  let r;
  try { shard = JSON.parse(text); r = validateReviewShard({ bundle, shard, ctx }); } catch (e) { r = { errors: [{ code: 'SCHEMA', where: '$', msg: `JSON이 아니다: ${e.message}` }], warnings: [] }; }
  const status = r.errors.length ? 'fail' : 'pass';
  if (write) {
    appendJsonl(D.log, { at: new Date().toISOString(), bundle_id: id, status, errors: r.errors.length, warnings: r.warnings.length, codes: [...new Set(r.errors.map((e) => e.code))] });
    const stp = path.join(D.stamps, `${id}.json`);
    if (status === 'pass') { fs.mkdirSync(D.stamps, { recursive: true }); fs.writeFileSync(stp, `${JSON.stringify({ bundle_id: id, validated_at: new Date().toISOString(), shard_sha256: sha256(text), bundle_sha256: sha256(fs.readFileSync(bp, 'utf8')), counts: r.counts, warnings: r.warnings.length }, null, 1)}\n`); }
    else if (fs.existsSync(stp)) fs.rmSync(stp);
  }
  return { status, shard, text, ...r };
};

export const stampValid = (stampDir, bundleDir, shardDir, id) => {
  const st = readJsonIfExists(path.join(stampDir, `${id}.json`));
  if (!st) return false;
  const sp = path.join(shardDir, `${id}.json`);
  if (!fs.existsSync(sp)) return false;
  return st.shard_sha256 === sha256(fs.readFileSync(sp, 'utf8')) && st.bundle_sha256 === sha256(fs.readFileSync(path.join(bundleDir, `${id}.json`), 'utf8'));
};

/** 재판정 결과(도장이 맞는 묶음만): link_id → 출력 항목 */
const reviewResults = (run, g) => {
  const G = gpaths(run);
  const out = new Map();
  const bundles = [G.reviewPlan(g), G.rewritePlan(g)].flatMap((p) => readJsonIfExists(p)?.bundles ?? []);
  for (const b of bundles) {
    if (!stampValid(G.reviewStamps, G.reviewBundles, G.reviewShards, b.bundle_id)) continue;
    for (const it of readJson(path.join(G.reviewShards, `${b.bundle_id}.json`)).items) out.set(it.link_id, { ...it, review_bundle: b.bundle_id });
  }
  return out;
};

/** 3.4 재검토(P3RX) 결과: link_id → 출력 항목. 반영할 때 이 결과가 그 기록의 지금 상태보다 앞선다 */
export const recheckResults = (run, g) => {
  const G = gpaths(run);
  const out = new Map();
  for (const b of readJsonIfExists(G.recheckPlan(g))?.bundles ?? []) {
    if (!stampValid(G.reviewStamps, G.reviewBundles, G.reviewShards, b.bundle_id)) continue;
    for (const it of readJson(path.join(G.reviewShards, `${b.bundle_id}.json`)).items) out.set(it.link_id, { ...it, review_bundle: b.bundle_id });
  }
  return out;
};

// ---------------------------------------------------------------------------
// 규칙 3.4(2026-12-08 밤, 38c84317) 전에 판정된 D 기록 재검토 후보

export const RECHECK_REASON = 'rule_3_4_recheck';
/** 3.4 새 내용별 기계 신호. 지금 상태(st.record)로 본다. 후보일 뿐이고 판정은 재판정자가 원문으로 한다 */
export const recheckPatterns = (x) => {
  const ids = (es) => (es ?? []).map((e) => e.entity_id ?? e.term_key ?? e.item_id ?? e.name);
  const S = ids(x.subject);
  const T = ids(x.target);
  const C = ids(x.claimants);
  const rt = x.rationale ?? '';
  const out = [];
  // 한 사람만의 쌍방 진술 → false
  if (x.bidirectional === true && x.epistemic_status === 'claimed' && C.length === 1 && (S.includes(C[0]) || T.includes(C[0]))) out.push('one_sided_mutual');
  // 회상을 장면으로 보여 주는 구간은 scene_present
  if (x.temporal_anchor === 'past_before_scene' && /회상 장면|회상에서|회상으로 보여|플래시백|과거 장면/.test(rt)) out.push('shown_flashback');
  // 도움 거절·협력 종료·거리 두기 = affinity_or_trust
  if (x.relation_type !== 'affinity_or_trust' && /도움을? 거절|협력(을)? (끝|종료|그만)|거리를? 두|손을 떼|결별/.test(rt)) out.push('coop_end_type');
  // 이탈·오사·자책·경기만으로 적대를 만들지 않음
  if (x.relation_type === 'conflict_or_hostility' && /이탈|오사|사고|자책|자기를 탓|경기|승패|전적|시합/.test(rt)) out.push('weak_hostility');
  return out;
};

/** 최종 판정 결과(도장이 맞는 묶음만): link_id → 출력 항목 */
const adjudicationResults = (run, g) => {
  const G = gpaths(run);
  const out = new Map();
  for (const b of readJsonIfExists(G.adjPlan(g))?.bundles ?? []) {
    if (!stampValid(G.adjStamps, G.adjBundles, G.adjShards, b.bundle_id)) continue;
    for (const it of readJson(path.join(G.adjShards, `${b.bundle_id}.json`)).items) out.set(it.link_id, { ...it, adj_bundle: b.bundle_id });
  }
  return out;
};

/** 회차군 1 최종 판정 중 12-08 규칙 결정(f9b3d5db)과 어긋난다고 본 기록(사용자 결정 기록 pass3-rule-decisions-1208) */
export const RECHECK_MANUAL = { 1: ['D1__016__005', 'D1__168__023'] };

/** 3.4(2026-12-08 밤, 38c84317) 전 규칙으로 판정된 D 기록에서 다시 볼 후보를 고른다(사용자 2026-12-09: 가장 품질 높은 쪽으로).
 *  - 지금 상태(최종 판정 > 재판정 > 두 GPT 합침)에 3.4 신호가 걸리는 기록
 *  - 회차군 1·2: 옛 규칙의 같은 상태 분할 철회(두 판정이 SAME_STATE_SPLIT로 같이 철회), 최종 판정을 받았어도 넣는다
 *  - RECHECK_MANUAL
 *  빼는 것: 회차군 3부터 감사·재판정을 받은 기록(새 규칙으로 봄) */
const buildRecheckCandidates = async (run, g) => {
  const G = gpaths(run);
  const grp = loadGroup(run, g);
  const ctx = makeCtx();
  const reviews = reviewResults(run, g);
  const adjs = adjudicationResults(run, g);
  const p1 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 1, bid)]));
  const names = new Map();
  for (const bid of grp.bundles) for (const a of sourceBundle(run, bid).allowed_refs) if (!names.has(a.key)) names.set(a.key, a.name);
  const audited = g >= DEFER_REWRITE_FROM_GROUP ? new Set((readJsonIfExists(G.auditKey(g))?.entries ?? []).map((e) => e.link_id)) : new Set();
  const manual = new Set(RECHECK_MANUAL[g] ?? []);
  const oldBundles = new Set(grp.bundles.filter((bid) => [1, 2].some((p) => PRE_3_4_RULES_SHA256.has(readJson(path.join(pathsOf(run, p).stamps, `${bid}.json`)).rules_sha256))));
  const candidates = [];
  const skipped = { not_D: 0, judged_after_3_4: 0, new_rules: 0, pending: 0, retracted_no_signal: 0 };
  for (const r of grp.records) {
    if (r.kind !== 'D') { skipped.not_D += 1; continue; }
    if (!oldBundles.has(r.bundle_id) && !manual.has(r.link_id)) { skipped.judged_after_3_4 += 1; continue; }
    if (g >= DEFER_REWRITE_FROM_GROUP && (r.task === 'rejudge' || audited.has(r.link_id))) { skipped.new_rules += 1; continue; }
    const orig = ctx.origByKind.D.get(r.link_id);
    let st;
    const adj = adjs.get(r.link_id);
    if (adj && adj.verdict !== 'UNDECIDED') {
      const rec = adj.verdict === 'RETRACT' ? orig : applyFix('D', orig, adj.verdict === 'NEEDS_FIX' ? adj.proposed : null, { store: ctx.store, names, additions: adj.evidence_additions ?? [] });
      st = { verdict: adj.verdict, record: rec, by: 'adjudication' };
    } else {
      st = finalStateOf({ r, orig, p1v: p1.get(r.bundle_id).get(r.link_id), review: reviews.get(r.link_id), store: ctx.store, names, deferRewrite: true });
    }
    if (!st) { skipped.pending += 1; continue; }
    const patterns = [];
    if (g < DEFER_REWRITE_FROM_GROUP && r.outcome === 'agreed' && r.final_verdict === 'RETRACT' && citesSplitBoth(r) && !r.rejudge_reason) patterns.push(OLD_RULES_SPLIT);
    if (manual.has(r.link_id)) patterns.push('adjudicated_before_rules');
    if (st.verdict !== 'RETRACT') patterns.push(...recheckPatterns(st.record));
    else if (!patterns.length) { skipped.retracted_no_signal += 1; continue; }
    if (!patterns.length) continue;
    const { rationale, ...view } = viewRecord('D', st.record, viewInputs('D'));
    const decidedBy = st.by === 'adjudication' ? '최종 판정' : st.by === 'carbon' ? '재판정자' : 'GPT 1·2';
    candidates.push({ link_id: r.link_id, bundle_id: r.bundle_id, patterns, current: { verdict: st.verdict, decided_by: decidedBy, record: view } });
  }
  const doc = { schema_version: 'pass3-recheck-candidates-0.2.0', run, group: g, rules_commit: '38c84317', generated_at: new Date().toISOString(), skipped, candidates };
  await writeJsonAtomic(G.recheckCandidates(g), doc);
  return doc;
};

// ---------------------------------------------------------------------------
// 감사 입력(Neon 블라인드 카드)

const hashUnit = (s) => parseInt(sha256(s).slice(0, 8), 16) / 0x100000000;

/** 기록 하나의 최종 상태: 판정·확신도·카드에 보일 기록(철회·판단 불가면 원 기록) */
export const finalStateOf = ({ r, orig, p1v, review, store, names, deferRewrite = false }) => {
  if (r.task === 'rewrite' && !review && !deferRewrite) return null; // Carbon이 기계 수정을 의심(fix_doubtful)하면 전수 감사로 가므로 재작성 결과를 기다린다
  if (r.task === 'rejudge') {
    if (!review) return null;
    const v = review.verdict;
    const rec = v === 'NEEDS_FIX' || v === 'CONFIRMED' ? applyFix(r.kind, orig, v === 'NEEDS_FIX' ? review.proposed : null, { store, names, additions: review.evidence_additions ?? [] }) : orig;
    return { verdict: v, evidence_tier: review.evidence_tier, record: rec, by: 'carbon' };
  }
  if (r.final_verdict === 'RETRACT') return { verdict: 'RETRACT', evidence_tier: p1v.evidence_tier, record: orig, by: 'gpt' };
  const rec = applyFix(r.kind, orig, r.final_verdict === 'NEEDS_FIX' ? p1v.proposed : null, { store, names, additions: r.additions_applied });
  return { verdict: r.final_verdict, evidence_tier: p1v.evidence_tier, record: rec, by: 'gpt' };
};

const stratumOf = (r, st, review) => {
  if (r.task === 'rejudge') return 'rejudge';
  if (r.task === 'rewrite' && review?.fix_doubtful === true) return 'doubtful';
  if (r.final_verdict === 'RETRACT') return 'retract';
  if (r.final_verdict === 'NEEDS_FIX') return 'fix_A';
  const x = st.record;
  const high = r.kind === 'D'
    ? CHANGE_PROGRESSIONS.has(x.progression) || x.context_scope !== 'canon' || x.epistemic_status === 'established' || x.confidence === '가능성'
    : x.confidence === '가능성';
  return high ? 'confirmed_high' : 'confirmed_low';
};

const rangeOf = (e) => ({ scene_id: e.scene_id, line_start: e.line_start, line_end: e.line_end });
const refView = (x) => ({ key: refKey(x), name: x.name ?? x.item_id ?? null });

/** 블라인드 카드의 주장 명제. rationale·확신도·기록 ID·묶음 번호는 넣지 않는다 */
const stateView = (p) => ({
  subject: refView(p.subject[0]),
  target: refView(p.target[0]),
  relation_type: p.relation_type,
  epistemic_status: p.epistemic_status,
  context_scope: p.context_scope,
  temporal_anchor: p.temporal_anchor,
  cited: (p.supporting_evidence ?? []).map(rangeOf),
});

/** 블라인드 카드의 주장 명제. rationale·확신도·기록 ID·묶음 번호는 넣지 않는다.
 *  D의 same_pair_states: 같은 쌍의 다른 기록 중 관계 종류·맥락이 같고 철회되지 않은 것(같은 상태 되풀이 판단용) */
export const claimOf = (kind, rec, prevRecs = [], siblingRecs = []) => {
  if (kind === 'D') {
    return {
      subject: refView(rec.subject[0]),
      target: refView(rec.target[0]),
      bidirectional: rec.bidirectional,
      relation_type: rec.relation_type,
      epistemic_status: rec.epistemic_status,
      claimants: (rec.claimants ?? []).map(refKey),
      context_scope: rec.context_scope,
      temporal_anchor: rec.temporal_anchor,
      anchor: rec.anchor ? { kind: rec.anchor.kind, scene_id: rec.anchor.scene_id ?? null, evidence: (rec.anchor.evidence ?? []).map(rangeOf) } : null,
      progression: rec.progression,
      order_basis: rec.order_basis,
      previous_states: prevRecs.map(stateView),
      same_pair_states: siblingRecs.map((p) => ({ ...stateView(p), bidirectional: p.bidirectional, progression: p.progression })),
      cited: (rec.supporting_evidence ?? []).map(rangeOf),
      contradicting: (rec.contradicting_evidence ?? []).map(rangeOf),
    };
  }
  const v = viewRecord(kind, rec, viewInputs(kind));
  const { link_id, rationale, confidence, supporting_evidence, contradicting_evidence, alternatives, ...rest } = v;
  return { ...rest, cited: (rec.supporting_evidence ?? []).map((e) => ({ ...rangeOf(e), ...(typeof e.reveals_identity === 'boolean' ? { reveals_identity: e.reveals_identity } : {}) })), contradicting: (rec.contradicting_evidence ?? []).map(rangeOf) };
};

export const EXPAND_STRATA = ['fix_A', 'retract'];
/** 확대할 층 목록. true면 둘 다(옛 동작), 배열이면 그 층만 */
const expandList = (x) => (x === true ? EXPAND_STRATA : Array.isArray(x) ? x : []);

const buildAudit = async (run, g, { expandFixes = false, all = false, rates = auditRatesOf({ all }) } = {}) => {
  if (all && expandList(expandFixes).length) throw new Error('--all(전수)과 --expand-fixes는 함께 쓰지 않는다');
  const expandSet = new Set(expandList(expandFixes));
  for (const s of expandSet) if (!EXPAND_STRATA.includes(s)) throw new Error(`확대할 수 없는 층 ${s}(${EXPAND_STRATA.join('·')})`);
  const expanding = expandSet.size > 0;
  const G = gpaths(run);
  const grp = loadGroup(run, g);
  const ctx = makeCtx();
  const reviews = reviewResults(run, g);
  const key = readJsonIfExists(G.auditKey(g)) ?? { schema_version: 'pass3-audit-key-0.1.0', run, group: g, entries: [], batches: [] };
  const done = new Set(key.entries.map((e) => e.link_id));
  const p1 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 1, bid)]));
  const names = new Map();
  for (const bid of grp.bundles) for (const a of sourceBundle(run, bid).allowed_refs) if (!names.has(a.key)) names.set(a.key, a.name);
  const recById = new Map(grp.records.map((r) => [r.link_id, r]));

  const states = new Map();
  const pending = [];
  for (const r of grp.records) {
    const orig = ctx.origByKind[r.kind].get(r.link_id);
    const st = finalStateOf({ r, orig, p1v: p1.get(r.bundle_id).get(r.link_id), review: reviews.get(r.link_id), store: ctx.store, names, deferRewrite: rewriteDeferred(run, g) });
    if (!st) { pending.push(r.link_id); continue; }
    states.set(r.link_id, { ...st, stratum: stratumOf(r, st, reviews.get(r.link_id)) });
  }
  // 층별 표본: 고정 해시. 층마다 최소 1개. 확대면 같은 수정(A)·같은 철회 중 아직 안 본 것 전부
  const byStratum = new Map();
  for (const [id, st] of states) { if (!byStratum.has(st.stratum)) byStratum.set(st.stratum, []); byStratum.get(st.stratum).push(id); }
  const chosen = [];
  for (const [s, ids] of byStratum) {
    const rate = rates[s] ?? 0;
    const sorted = [...ids].sort((a, b) => hashUnit(`pass3-audit|${a}`) - hashUnit(`pass3-audit|${b}`));
    let pick = expanding ? (expandSet.has(s) ? sorted : []) : sorted.filter((id) => hashUnit(`pass3-audit|${id}`) < rate);
    if (!expanding && !pick.length && sorted.length && rate > 0) pick = [sorted[0]];
    for (const id of pick) if (!done.has(id)) chosen.push(id);
  }
  // 카드 순서는 층이 드러나지 않게 해시로 섞는다
  chosen.sort((a, b) => hashUnit(`pass3-card|${a}`) - hashUnit(`pass3-card|${b}`));
  if (!chosen.length) return { key, added: [], pending };

  const prevOf = (rec) => (rec.prev_link_ids ?? []).map((pid) => {
    const s = states.get(pid);
    if (s) return s.record;
    const rr = recById.get(pid);
    return ctx.origByKind[rr?.kind ?? 'D'].get(pid);
  }).filter(Boolean);
  // 같은 쌍의 다른 기록(최종 상태): 관계 종류·맥락이 같고 철회되지 않았으며 앞 상태가 아닌 것, 연표로 가까운 순 최대 AUDIT_MAX_SIBLINGS
  const tl = new Map();
  for (const bid of grp.bundles) for (const [sid, n] of Object.entries(sourceBundle(run, bid).timeline ?? {})) tl.set(sid, n);
  const whenOf = (rec) => Math.min(...(rec.supporting_evidence ?? []).map((e) => tl.get(e.scene_id) ?? Infinity), Infinity);
  const siblingsOf = (id, rec) => {
    const pk = recById.get(id).pair_key;
    const prev = new Set(rec.prev_link_ids ?? []);
    const t = whenOf(rec);
    const dist = (x) => { const w = whenOf(x); return Number.isFinite(w) && Number.isFinite(t) ? Math.abs(w - t) : Infinity; };
    return grp.records
      .filter((x) => x.link_id !== id && !prev.has(x.link_id) && x.pair_key === pk && states.has(x.link_id) && states.get(x.link_id).verdict !== 'RETRACT')
      .map((x) => ({ id: x.link_id, rec: states.get(x.link_id).record }))
      .filter((x) => x.rec.relation_type === rec.relation_type && x.rec.context_scope === rec.context_scope)
      .sort((x, y) => dist(x.rec) - dist(y.rec) || cmpStr(x.id, y.id))
      .slice(0, AUDIT_MAX_SIBLINGS)
      .sort((x, y) => whenOf(x.rec) - whenOf(y.rec) || cmpStr(x.id, y.id))
      .map((x) => x.rec);
  };
  const startN = key.entries.length;
  const startB = new Set(key.entries.map((e) => e.audit_bundle)).size;
  const cards = chosen.map((id, i) => {
    const st = states.get(id);
    const r = recById.get(id);
    return { audit_id: `A${g}_${pad(startN + i + 1, 4)}`, link_id: id, kind: r.kind, st, card: { audit_id: `A${g}_${pad(startN + i + 1, 4)}`, kind: r.kind, claim: claimOf(r.kind, st.record, r.kind === 'D' ? prevOf(st.record) : [], r.kind === 'D' ? siblingsOf(id, st.record) : []) } };
  });
  fs.mkdirSync(G.auditBundles, { recursive: true });
  const newBundles = [];
  for (let i = 0; i < cards.length; i += AUDIT_MAX_CARDS) {
    const part = cards.slice(i, i + AUDIT_MAX_CARDS);
    const bundleId = `P3A${g}__${pad(startB + newBundles.length + 1)}`;
    const ranges = [];
    const allowed = new Map();
    const timeline = {};
    for (const c of part) {
      const cl = c.card.claim;
      for (const e of [...(cl.cited ?? []), ...(cl.contradicting ?? []), ...(cl.anchor?.evidence ?? []), ...(cl.previous_states ?? []).flatMap((p) => p.cited), ...(cl.same_pair_states ?? []).flatMap((p) => p.cited)]) ranges.push([e.scene_id, e.line_start, e.line_end]);
      const r = recById.get(c.link_id);
      const sb = sourceBundle(run, r.bundle_id);
      for (const a of sb.allowed_refs) if (!allowed.has(a.key)) allowed.set(a.key, a.name);
      Object.assign(timeline, sb.timeline);
    }
    const bundle = {
      schema_version: AUDIT_BUNDLE_SCHEMA_VERSION,
      bundle_id: bundleId,
      run,
      group: g,
      cards: part.map((c) => c.card),
      allowed_refs: [...allowed].map(([k, name]) => ({ key: k, name })).sort((x, y) => cmpStr(x.key, y.key)),
      timeline,
    };
    const excerpt = excerptText(ctx.store, timelineMap(timeline), byScene(ranges, ctx.store), AUDIT_RADIUS, 0);
    const jsonPath = path.join(G.auditBundles, `${bundleId}.json`);
    const txtPath = path.join(G.auditBundles, `${bundleId}.excerpts.txt`);
    fs.writeFileSync(jsonPath, stringifyAuditBundle(bundle));
    fs.writeFileSync(txtPath, excerpt);
    newBundles.push({ bundle_id: bundleId, cards: part.length, input: relPath(jsonPath), excerpts: relPath(txtPath), output: relPath(path.join(G.auditShards, `${bundleId}.json`)), input_chars: fs.statSync(jsonPath).size, excerpt_chars: excerpt.length });
    for (const c of part) {
      key.entries.push({
        audit_id: c.audit_id,
        link_id: c.link_id,
        kind: c.kind,
        audit_bundle: bundleId,
        stratum: c.st.stratum,
        expected: { verdict: c.st.verdict, evidence_tier: c.st.evidence_tier, confidence: c.st.record.confidence ?? null, by: c.st.by },
      });
    }
  }
  key.batches.push({ at: new Date().toISOString(), expand_fixes: expanding ? [...expandSet] : false, ...(all ? { all: true } : {}), rates, bundles: newBundles, pending_rejudge: pending.length });
  await writeJsonAtomic(G.auditKey(g), key);
  return { key, added: newBundles, pending, population: Object.fromEntries([...byStratum].map(([s, ids]) => [s, ids.length])) };
};

export const stringifyAuditBundle = (b) => {
  const lines = ['{'];
  const entries = Object.entries(b);
  entries.forEach(([k, v], i) => {
    const comma = i < entries.length - 1 ? ',' : '';
    if (Array.isArray(v) && ['cards', 'allowed_refs'].includes(k)) {
      lines.push(`"${k}": [`);
      v.forEach((x, j) => lines.push(`${JSON.stringify(x)}${j < v.length - 1 ? ',' : ''}`));
      lines.push(`]${comma}`);
    } else lines.push(`"${k}": ${JSON.stringify(v)}${comma}`);
  });
  lines.push('}');
  return `${lines.join('\n')}\n`;
};

// ---------------------------------------------------------------------------
// 감사 출력 검증

// 카드에 있는 칸만 지적할 수 있다. rationale·확신도는 카드에 없다(확신도는 independent_confidence로 따로 매긴다)
export const AUDIT_FIELDS = {
  D: new Set(['supporting_evidence', 'subject', 'target', 'bidirectional', 'relation_type', 'epistemic_status', 'claimants', 'context_scope', 'temporal_anchor', 'anchor', 'progression', 'prev_link_ids', 'order_basis', 'record_whole']),
  C: new Set(['supporting_evidence', 'subject', 'target', 'roles', 'link_verdict', 'record_whole']),
  B: new Set(['supporting_evidence', 'subject', 'target', 'link_verdict', 'reveals_identity', 'record_whole']),
};
const AUDIT_FORBIDDEN_CODES = new Set(['RATIONALE_OVERREACH', 'PRIOR_KNOWLEDGE_AS_EVIDENCE', 'CONFIDENCE_TOO_HIGH']);

export const validateAuditShard = ({ bundle, shard, store }) => {
  const errors = [];
  const err = (code, where, msg) => errors.push({ code, where, msg });
  if (!shard || typeof shard !== 'object') { err('SCHEMA', '$', 'JSON 객체가 아니다'); return { errors, warnings: [] }; }
  if (shard.schema_version !== AUDIT_SHARD_SCHEMA_VERSION) err('SCHEMA', 'schema_version', `${AUDIT_SHARD_SCHEMA_VERSION}이어야 한다`);
  if (shard.bundle_id !== bundle.bundle_id) err('SCHEMA', 'bundle_id', `${bundle.bundle_id}이어야 한다`);
  if (!isNonEmptyString(shard.auditor_model)) err('SCHEMA', 'auditor_model', '감사자 실제 모델명을 적는다');
  for (const k of Object.keys(shard)) if (!['schema_version', 'bundle_id', 'auditor_model', 'items'].includes(k)) err('SCHEMA', k, '정해진 칸이 아니다');
  const want = new Map(bundle.cards.map((c) => [c.audit_id, c]));
  const items = Array.isArray(shard.items) ? shard.items : [];
  if (!Array.isArray(shard.items)) err('SCHEMA', 'items', '배열이어야 한다');
  const seen = new Set();
  items.forEach((it, i) => {
    const w = it?.audit_id ?? `items[${i}]`;
    if (!want.has(it?.audit_id)) return err('EXTRA_RECORD', `items[${i}].audit_id`, `묶음에 없는 카드 ${it?.audit_id}`);
    if (seen.has(it.audit_id)) return err('EXTRA_RECORD', `items[${i}].audit_id`, `${it.audit_id}가 두 번 나온다`);
    seen.add(it.audit_id);
    const kind = want.get(it.audit_id).kind;
    for (const k of Object.keys(it)) if (!['audit_id', 'verdict', 'evidence_tier', 'independent_confidence', 'issues'].includes(k)) err('SCHEMA', `${w}.${k}`, '정해진 칸이 아니다');
    if (!VERDICTS.includes(it.verdict)) err('PROSE_FORBIDDEN', `${w}.verdict`, `열거형 밖 값 ${JSON.stringify(it.verdict)}`);
    if (!EVIDENCE_TIERS.includes(it.evidence_tier)) err('PROSE_FORBIDDEN', `${w}.evidence_tier`, `열거형 밖 값 ${JSON.stringify(it.evidence_tier)}`);
    const holds = it.verdict === 'CONFIRMED' || it.verdict === 'NEEDS_FIX';
    if (holds && !CONFIDENCES.includes(it.independent_confidence)) err('SCHEMA', `${w}.independent_confidence`, `성립 판정이면 ${CONFIDENCES.join(' | ')} 중 하나다`);
    if (!holds && it.independent_confidence !== null) err('SCHEMA', `${w}.independent_confidence`, 'RETRACT·UNDECIDED면 null이다');
    if (it.evidence_tier === 'AMBIGUOUS' && it.independent_confidence === '유력한 해석') err('TIER_CONFIDENCE_CONFLICT', w, 'AMBIGUOUS인데 유력한 해석이다');
    const issues = Array.isArray(it.issues) ? it.issues : [];
    if (!Array.isArray(it.issues)) err('SCHEMA', `${w}.issues`, '배열이어야 한다');
    if (it.verdict === 'CONFIRMED' && issues.length) err('VERDICT_ISSUE_MISMATCH', w, 'CONFIRMED는 issues가 빈다');
    if (it.verdict !== 'CONFIRMED' && !issues.length) err('VERDICT_ISSUE_MISMATCH', w, `${it.verdict}는 issues를 하나 이상 적는다`);
    issues.forEach((is, j) => {
      const iw = `${w}.issues[${j}]`;
      for (const k of Object.keys(is ?? {})) if (!['field', 'code', 'line_refs'].includes(k)) err('SCHEMA', `${iw}.${k}`, '정해진 칸이 아니다');
      if (!ISSUE_FIELDS.includes(is?.field) || !AUDIT_FIELDS[kind].has(is.field)) err('SCHEMA', `${iw}.field`, `${kind} 카드에서 지적할 수 있는 칸이 아니다: ${is?.field}`);
      if (!ISSUE_CODES.includes(is?.code) || AUDIT_FORBIDDEN_CODES.has(is.code)) err('SCHEMA', `${iw}.code`, `감사에서 쓸 수 있는 코드가 아니다: ${is?.code}`);
      if (!Array.isArray(is?.line_refs) || !is.line_refs.length) err('QUOTE_LOCATION', `${iw}.line_refs`, '근거 줄을 하나 이상 적는다');
      (is?.line_refs ?? []).forEach((ref, k) => {
        const lines = store.lines(ref?.scene_id);
        if (!lines) return err('QUOTE_LOCATION', `${iw}.line_refs[${k}]`, `등록 장면이 아니다: ${ref?.scene_id}`);
        const bad = checkQuote(lines, ref.line_start, ref.line_end, ref.quote);
        if (bad) err('QUOTE_LOCATION', `${iw}.line_refs[${k}]`, bad);
      });
    });
  });
  for (const id of want.keys()) if (!seen.has(id)) err('RECORD_MISSING', id, '감사 출력이 없다');
  const counts = Object.fromEntries(VERDICTS.map((v) => [v, items.filter((x) => x?.verdict === v).length]));
  return { errors, warnings: [], counts };
};

const runValidateAudit = (run, id, ctx, { write = true } = {}) => {
  const G = gpaths(run);
  const bp = path.join(G.auditBundles, `${id}.json`);
  if (!fs.existsSync(bp)) throw new Error(`감사 묶음이 없다: ${id}`);
  const bundle = readJson(bp);
  const sp = path.join(G.auditShards, `${id}.json`);
  if (!fs.existsSync(sp)) return { status: 'missing' };
  const text = fs.readFileSync(sp, 'utf8');
  let r;
  try { r = validateAuditShard({ bundle, shard: JSON.parse(text), store: ctx.store }); } catch (e) { r = { errors: [{ code: 'SCHEMA', where: '$', msg: `JSON이 아니다: ${e.message}` }], warnings: [] }; }
  const status = r.errors.length ? 'fail' : 'pass';
  if (write) {
    appendJsonl(G.auditLog, { at: new Date().toISOString(), bundle_id: id, status, errors: r.errors.length, codes: [...new Set(r.errors.map((e) => e.code))] });
    const stp = path.join(G.auditStamps, `${id}.json`);
    if (status === 'pass') { fs.mkdirSync(G.auditStamps, { recursive: true }); fs.writeFileSync(stp, `${JSON.stringify({ bundle_id: id, validated_at: new Date().toISOString(), shard_sha256: sha256(text), bundle_sha256: sha256(fs.readFileSync(bp, 'utf8')), counts: r.counts }, null, 1)}\n`); }
    else if (fs.existsSync(stp)) fs.rmSync(stp);
  }
  return { status, text, ...r };
};

// ---------------------------------------------------------------------------
// 감사 비교(최종 판정 ↔ Neon)

export const compareAudit = (expected, neon) => {
  const exp = expected.verdict === 'CONFIRMED' || expected.verdict === 'NEEDS_FIX' ? 'holds' : expected.verdict === 'RETRACT' ? 'retract' : 'undecided';
  const got = neon.verdict === 'CONFIRMED' ? 'holds' : neon.verdict === 'NEEDS_FIX' ? 'holds_fix' : neon.verdict === 'RETRACT' ? 'retract' : 'undecided';
  let kind = null;
  if (exp === 'holds' && got !== 'holds') kind = got === 'holds_fix' ? 'neon_fix' : got === 'retract' ? 'neon_retract' : 'neon_undecided';
  if (exp === 'retract' && got !== 'retract') kind = got === 'undecided' ? 'neon_undecided' : 'neon_holds';
  if (exp === 'undecided' && got !== 'undecided') kind = got === 'retract' ? 'neon_retract' : 'neon_holds';
  let confGap = null;
  if (exp === 'holds' && (got === 'holds' || got === 'holds_fix') && expected.confidence in CONF_RANK && neon.independent_confidence in CONF_RANK) confGap = CONF_RANK[neon.independent_confidence] - CONF_RANK[expected.confidence];
  if (!kind && confGap !== null && Math.abs(confGap) >= 2) kind = 'confidence_gap';
  return { disagree: kind, conf_gap: confGap, tier_differs: expected.evidence_tier !== neon.evidence_tier };
};

const auditCheck = async (run, g) => {
  const G = gpaths(run);
  const grp = loadGroup(run, g);
  const key = readJsonIfExists(G.auditKey(g));
  if (!key) throw new Error(`회차군 ${g}의 감사 입력이 없다(audit-input)`);
  const bundles = [...new Set(key.entries.map((e) => e.audit_bundle))];
  const notDone = bundles.filter((b) => !stampValid(G.auditStamps, G.auditBundles, G.auditShards, b));
  if (notDone.length) return { status: 'incomplete', notDone };
  const neon = new Map();
  for (const b of bundles) for (const it of readJson(path.join(G.auditShards, `${b}.json`)).items) neon.set(it.audit_id, it);
  const recById = new Map(grp.records.map((r) => [r.link_id, r]));
  const reviews = reviewResults(run, g);
  const p1 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 1, bid)]));
  const p2 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 2, bid)]));
  const strata = {};
  const rows = [];
  const confStats = { same: 0, one: 0, two: 0 };
  let tierDiff = 0;
  for (const e of key.entries) {
    const n = neon.get(e.audit_id);
    const c = compareAudit(e.expected, n);
    const s = (strata[e.stratum] ??= { audited: 0, disagree: 0 });
    s.audited += 1;
    if (c.disagree) s.disagree += 1;
    if (c.conf_gap !== null) confStats[Math.abs(c.conf_gap) === 0 ? 'same' : Math.abs(c.conf_gap) === 1 ? 'one' : 'two'] += 1;
    if (c.tier_differs) tierDiff += 1;
    if (!c.disagree) continue;
    const r = recById.get(e.link_id);
    const brief = (v) => v && ({ verdict: v.verdict, evidence_tier: v.evidence_tier, issues: (v.issues ?? []).map((is) => `${is.field}:${is.code}`) });
    rows.push({
      audit_id: e.audit_id,
      link_id: e.link_id,
      kind: e.kind,
      bundle_id: r.bundle_id,
      stratum: e.stratum,
      disagreement: c.disagree,
      expected: e.expected,
      neon: { verdict: n.verdict, evidence_tier: n.evidence_tier, independent_confidence: n.independent_confidence, issues: n.issues },
      gpt: [brief(p1.get(r.bundle_id).get(e.link_id)), brief(p2.get(r.bundle_id).get(e.link_id))],
      carbon: brief(reviews.get(e.link_id)) ?? null,
    });
  }
  const fixAudited = (strata.fix_A?.audited ?? 0) + (strata.retract?.audited ?? 0);
  const fixDisagree = (strata.fix_A?.disagree ?? 0) + (strata.retract?.disagree ?? 0);
  // 문턱은 층마다 따로 본다(2026-12-08 사용자: 회차군 2에서 같은 철회 47%·같은 수정 16%). 한 층은 한 번만 확대한다
  // 전수 감사(--all) 묶음이 있으면 확대할 층이 남지 않는다
  const expandedSet = new Set(key.batches.flatMap((b) => (b.all ? EXPAND_STRATA : expandList(b.expand_fixes))));
  const over = (s) => { const v = strata[s]; if (!v?.audited) return false; return v.audited < 5 ? v.disagree >= 2 : v.disagree / v.audited > EXPAND_THRESHOLD; };
  const expandStrata = EXPAND_STRATA.filter((s) => !expandedSet.has(s) && over(s));
  const expanded = expandedSet.size > 0;
  const expand = expandStrata.length > 0;
  const res = {
    schema_version: 'pass3-adjudication-0.1.0',
    run,
    group: g,
    generated_at: new Date().toISOString(),
    audited: key.entries.length,
    strata,
    fix_sample: { audited: fixAudited, disagree: fixDisagree, rate: fixAudited ? fixDisagree / fixAudited : 0, threshold: EXPAND_THRESHOLD, expanded, expanded_strata: [...expandedSet], expand_needed: expand, expand_strata: expandStrata },
    confidence: confStats,
    evidence_tier_differs: tierDiff,
    disagreements: rows,
  };
  const out = G.adjudication(g);
  await writeJsonAtomic(`${out}_disagreements.json`, res);
  fs.writeFileSync(`${out}_review.md`, reviewMarkdown(res, grp, makeCtx()));
  return { status: 'done', res, out };
};

const reviewMarkdown = (res, grp, ctx) => {
  const lines = [`# Pass 3 회차군 ${res.group} 감사 비교 (${res.generated_at.slice(0, 10)})`, ''];
  lines.push(`- 감사 카드 ${res.audited}장, 갈림 ${res.disagreements.length}건`);
  for (const [s, v] of Object.entries(res.strata)) lines.push(`- ${s}: ${v.audited}장 중 갈림 ${v.disagree}`);
  lines.push(`- 같은 수정(A)·같은 철회 표본 불일치율 ${(100 * res.fix_sample.rate).toFixed(1)}% (층마다 문턱 ${100 * res.fix_sample.threshold}%)${res.fix_sample.expand_needed ? ` → **${res.fix_sample.expand_strata.join('·')} 나머지 전부 감사로 확대**(audit-input --expand-fixes=${res.fix_sample.expand_strata.join(',')})` : ''}`);
  lines.push(`- 확신도: 같음 ${res.confidence.same}, 한 단계 차이 ${res.confidence.one}(최종 값 유지), 두 단계 ${res.confidence.two} | evidence_tier 다름 ${res.evidence_tier_differs}`, '');
  lines.push('| 카드 | 기록 | 층 | 갈림 | 최종 | Neon | GPT 1 / 2 | 재판정 |', '|---|---|---|---|---|---|---|---|');
  const fmt = (v) => (v ? `${v.verdict}${v.issues?.length ? ` ${v.issues.join(' ')}` : ''}` : '-');
  for (const r of res.disagreements) {
    const n = r.neon;
    const neonTxt = `${n.verdict}${n.independent_confidence ? `(${n.independent_confidence})` : ''}${n.issues.length ? ` ${n.issues.map((is) => `${is.field}:${is.code}`).join(' ')}` : ''}`;
    lines.push(`| ${r.audit_id} | ${r.link_id} | ${r.stratum} | ${r.disagreement} | ${r.expected.verdict}(${r.expected.confidence ?? '-'}, ${r.expected.by}) | ${neonTxt} | ${fmt(r.gpt[0])} / ${fmt(r.gpt[1])} | ${fmt(r.carbon)} |`);
  }
  lines.push('', '## 갈린 기록의 원문 근거', '');
  for (const r of res.disagreements) {
    const orig = ctx.origByKind[r.kind].get(r.link_id);
    lines.push(`### ${r.link_id} (${r.audit_id})`, '', `- 원 rationale: ${orig.rationale}`);
    for (const is of r.neon.issues) for (const ref of is.line_refs) lines.push(`- Neon ${is.field}:${is.code} — ${ref.scene_id} L${ref.line_start}~${ref.line_end}: ${ref.quote.replace(/\n/g, ' / ')}`);
    lines.push('');
  }
  return `${lines.join('\n')}\n`;
};

// ---------------------------------------------------------------------------
// 최종 판정 입력(감사에서 갈린 기록): 원 기록, 지금 최종 상태, 두 GPT·Carbon·Neon 의견을 함께 준다

export const ADJ_MAX_ITEMS = 12;

/** 회차군 3부터: Neon만 철회를 낸 갈림(지금 상태·GPT 1·2·재판정 누구도 철회하지 않음)은 최종 판정에서 빼고 지금 상태를 둔다.
 *  회차군 2에서 이 갈림 93건 중 Neon 쪽으로 간 것은 6건(사용자 결정 2026-12-08) */
export const SKIP_NEON_ONLY_RETRACT_FROM_GROUP = 3;
export const neonOnlyRetract = (x) => x.disagreement === 'neon_retract' && x.expected?.verdict !== 'RETRACT'
  && !(x.gpt ?? []).some((v) => v?.verdict === 'RETRACT') && x.carbon?.verdict !== 'RETRACT';

const buildAdjudicate = async (run, g, { maxItems = ADJ_MAX_ITEMS, all = false, extra = [] } = {}) => {
  const G = gpaths(run);
  const grp = loadGroup(run, g);
  const dis = readJson(`${G.adjudication(g)}_disagreements.json`);
  // 회차군 3부터 최종 판정 입력에는 재판정자 모델 이름을 숨긴다(같은 모델 Opus가 자기 판정에 기울지 않게, 사용자 결정 2026-12-08 밤)
  const reviewerFor = g >= HIDE_REVIEWER_FROM_GROUP ? () => '재판정자' : reviewerOf(run, g);
  const key = readJson(G.auditKey(g));
  const ctx = makeCtx();
  const cards = new Map();
  const neon = new Map();
  for (const b of new Set(key.entries.map((e) => e.audit_bundle))) {
    for (const c of readJson(path.join(G.auditBundles, `${b}.json`)).cards) cards.set(c.audit_id, c);
    for (const it of readJson(path.join(G.auditShards, `${b}.json`)).items) neon.set(it.audit_id, it);
  }
  const reviews = reviewResults(run, g);
  const src = new Map(grp.bundles.map((bid) => [bid, sourceBundle(run, bid)]));
  const p1 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 1, bid)]));
  const p2 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 2, bid)]));
  const recById = new Map(grp.records.map((r) => [r.link_id, r]));
  const names = new Map();
  for (const sb of src.values()) for (const a of sb.allowed_refs) if (!names.has(a.key)) names.set(a.key, a.name);
  const finalOf = (r) => (r.task === 'rejudge' ? reviews.get(r.link_id)?.verdict ?? 'REJUDGE' : r.final_verdict);
  const skipNeonOnly = !all && g >= SKIP_NEON_ONLY_RETRACT_FROM_GROUP;
  const skipped = skipNeonOnly ? dis.disagreements.filter(neonOnlyRetract).map((x) => x.link_id) : [];
  const skippedSet = new Set(skipped);
  // 이미 출력이 있는 묶음은 그대로 두고, 그 묶음이 맡지 않은 갈림만 새 묶음으로 뒤에 붙인다(감사 카드가 더해져 갈림이 늘어난 경우)
  const oldPlan = new Map((readJsonIfExists(G.adjPlan(g))?.bundles ?? []).map((b) => [b.bundle_id, b]));
  const kept = [...oldPlan.values()].filter((b) => fs.existsSync(path.join(G.adjShards, `${b.bundle_id}.json`)));
  const keptIds = new Set(kept.flatMap((b) => b.link_ids));
  const offset = Math.max(0, ...kept.map((b) => Number(b.bundle_id.split('__')[1])));
  const rows = new Map(dis.disagreements.filter((x) => !skippedSet.has(x.link_id) && !keptIds.has(x.link_id)).map((x) => [x.link_id, x]));
  // --extra: 감사에서 갈리지 않았지만 재작성자가 기계 수정을 의심(fix_doubtful)하고 Neon도 원래 기록을 지지한 기록을 사용자 결정으로 최종 판정에 더한다(2026-12-09 밤)
  for (const id of extra) {
    if (rows.has(id) || keptIds.has(id)) continue;
    const entry = key.entries.find((e) => e.link_id === id);
    if (!entry) throw new Error(`--extra ${id}: 회차군 ${g}의 감사 카드에 없다`);
    const r = recById.get(id);
    rows.set(id, { audit_id: entry.audit_id, link_id: id, kind: entry.kind, bundle_id: r.bundle_id, stratum: entry.stratum, disagreement: 'rewrite_doubt', expected: entry.expected, neon: neon.get(entry.audit_id) });
  }
  // 증분 실행: 바닥과 부딪힌 기록(carry.json의 base_conflict). 최종 판정 직전 상태가 바닥과 다른 쪽이면 최종 판정에 넣고 '지난 검증' 의견을 더한다(증분 도구 1 지시서 6절 3)
  const pastOpinion = new Map();
  let baseConflict = null;
  const runPlan = readJsonIfExists(pathsOf(run).plan);
  if (run !== 'main' && runPlan?.increment) {
    const I = await import('./pass3-inc.mjs');
    const carry = readJsonIfExists(I.incPaths(run).carry);
    if (!carry) throw new Error(`증분 실행 ${run}의 carry.json이 없다`);
    const merges = I.currentMerges();
    baseConflict = { same: [], other: [], added: [], pending: [] };
    for (const j of carry.judge) {
      if (!j.base_conflict?.length || !recById.has(j.link_id)) continue;
      const r = recById.get(j.link_id);
      const st = finalStateOf({ r, orig: ctx.origByKind[r.kind].get(r.link_id), p1v: p1.get(r.bundle_id).get(r.link_id), review: reviews.get(r.link_id), store: ctx.store, names, deferRewrite: rewriteDeferred(run, g) });
      if (!st) { baseConflict.pending.push(j.link_id); continue; }
      if (I.baseConflictSide(j.base_conflict, st, merges) === 'same') { baseConflict.same.push(j.link_id); continue; }
      baseConflict.other.push(j.link_id);
      pastOpinion.set(j.link_id, I.pastVerificationOpinion(j.base_conflict));
      if (rows.has(j.link_id) || keptIds.has(j.link_id)) continue;
      const entry = key.entries.find((e) => e.link_id === j.link_id);
      const disRow = dis.disagreements.find((x) => x.link_id === j.link_id);
      if (disRow) { skippedSet.delete(j.link_id); skipped.splice(skipped.indexOf(j.link_id), 1); rows.set(j.link_id, disRow); }
      else rows.set(j.link_id, { audit_id: entry?.audit_id ?? null, link_id: j.link_id, kind: r.kind, bundle_id: r.bundle_id, stratum: entry?.stratum ?? null, disagreement: 'base_conflict', expected: entry?.expected ?? { verdict: st.verdict, evidence_tier: st.evidence_tier, confidence: st.record.confidence ?? null, by: st.by }, neon: entry ? neon.get(entry.audit_id) : null });
      baseConflict.added.push(j.link_id);
    }
  }

  const units = [];
  for (const bid of grp.bundles) {
    const byPair = new Map();
    for (const r of grp.records.filter((x) => x.bundle_id === bid && rows.has(x.link_id))) {
      const k = r.pair_key ?? r.link_id;
      if (!byPair.has(k)) byPair.set(k, []);
      byPair.get(k).push(r);
    }
    for (const [pk, rs] of byPair) units.push({ bid, pk, kind: rs[0].kind, records: rs });
  }
  const packs = [];
  let cur = null;
  for (const u of units) {
    const n = cur ? cur.units.reduce((m, x) => m + x.records.length, 0) : 0;
    if (!cur || cur.kind !== u.kind || (n + u.records.length > maxItems && n)) { cur = { kind: u.kind, units: [] }; packs.push(cur); }
    cur.units.push(u);
  }

  fs.mkdirSync(G.adjBundles, { recursive: true });
  const planBundles = [...kept];
  packs.forEach((pk, i) => {
    const bundleId = `P3J${g}__${pad(offset + i + 1)}`;
    const kind = pk.kind;
    const items = [];
    const context = [];
    const ranges = [];
    const allowed = new Map();
    const timeline = {};
    const retractedOutside = new Set();
    for (const u of pk.units) {
      const sb = src.get(u.bid);
      for (const a of sb.allowed_refs) if (!allowed.has(a.key)) allowed.set(a.key, a.name);
      Object.assign(timeline, sb.timeline);
      const inItems = new Set(u.records.map((r) => r.link_id));
      for (const r of u.records) {
        const row = rows.get(r.link_id);
        const view = sb.records.find((x) => x.link_id === r.link_id);
        const orig = ctx.origByKind[kind].get(r.link_id);
        const a = p1.get(u.bid).get(r.link_id);
        const b = p2.get(u.bid).get(r.link_id);
        const rv = reviews.get(r.link_id);
        const st = finalStateOf({ r, orig, p1v: a, review: rv, store: ctx.store, names, deferRewrite: rewriteDeferred(run, g) });
        const { rationale, ...stView } = viewRecord(kind, st.record, viewInputs(kind));
        const entry = key.entries.find((e) => e.link_id === r.link_id);
        // 감사 카드가 없는 기록은 증분 실행의 바닥과 부딪힌 기록뿐이다(그때는 Neon 의견 없이 넣는다)
        const n = entry ? neon.get(entry.audit_id) : null;
        const opinions = [{ by: 'GPT 1', ...stripVerdict(a) }, { by: 'GPT 2', ...stripVerdict(b) }];
        if (rv?.task === 'rejudge') opinions.push({ by: reviewerFor(r.link_id), ...stripVerdict(rv), rationale_new: rv.rationale_new });
        if (rv?.task === 'rewrite') opinions.push({ by: reviewerFor(r.link_id), rationale_new: rv.rationale_new, fix_doubtful: rv.fix_doubtful, doubt_line_refs: rv.doubt_line_refs });
        if (n) opinions.push({ by: 'Neon', saw: cards.get(entry.audit_id).claim, verdict: n.verdict, evidence_tier: n.evidence_tier, independent_confidence: n.independent_confidence, issues: n.issues });
        else if (!pastOpinion.has(r.link_id)) throw new Error(`${r.link_id}: 감사 카드가 없다`);
        if (pastOpinion.has(r.link_id)) opinions.push(pastOpinion.get(r.link_id));
        items.push({
          link_id: r.link_id,
          task: 'adjudicate',
          disagreement: row.disagreement,
          record: view,
          current: { verdict: st.verdict, decided_by: st.by === 'carbon' ? reviewerFor(r.link_id) : 'GPT 1·2', record: stView },
          opinions,
        });
        ranges.push(...rangesOfView(view), ...rangesOfView(stView), ...rangesOfVerdict(a), ...rangesOfVerdict(b));
        if (rv?.task === 'rejudge') ranges.push(...rangesOfVerdict(rv));
        for (const is of n?.issues ?? []) for (const e of is.line_refs) ranges.push([e.scene_id, e.line_start, e.line_end]);
      }
      for (const x of nearContext({ sb, unit: u, inItems, ctx, kind })) {
        const pass3 = finalOf(recById.get(x.link_id));
        if (pass3 === 'RETRACT') retractedOutside.add(x.link_id);
        context.push({ ...x, pass3 });
        ranges.push(...rangesOfView(x));
      }
    }
    const bundle = {
      schema_version: 'pass3-adjudicate-bundle-0.1.0',
      bundle_id: bundleId,
      run,
      group: g,
      kind,
      items,
      context_records: context,
      retracted_outside: [...retractedOutside].sort(),
      allowed_refs: [...allowed].map(([k2, name]) => ({ key: k2, name })).sort((x, y) => cmpStr(x.key, y.key)),
      timeline,
    };
    const excerpt = excerptText(ctx.store, timelineMap(timeline), byScene(ranges, ctx.store), REVIEW_RADIUS, 0);
    const jsonPath = path.join(G.adjBundles, `${bundleId}.json`);
    const txtPath = path.join(G.adjBundles, `${bundleId}.excerpts.txt`);
    fs.writeFileSync(jsonPath, stringifyReviewBundle(bundle));
    fs.writeFileSync(txtPath, excerpt);
    planBundles.push({
      bundle_id: bundleId,
      kind,
      link_ids: items.map((x) => x.link_id),
      items: items.length,
      context: context.length,
      input: relPath(jsonPath),
      excerpts: relPath(txtPath),
      output: relPath(path.join(G.adjShards, `${bundleId}.json`)),
      input_chars: fs.statSync(jsonPath).size,
      excerpt_chars: excerpt.length,
    });
  });
  const plan = { schema_version: 'pass3-adjudicate-plan-0.1.0', run, group: g, generated_at: new Date().toISOString(), ...(skipNeonOnly ? { skipped_neon_only_retract: skipped.sort() } : {}), ...(baseConflict ? { base_conflict: Object.fromEntries(Object.entries(baseConflict).map(([k, v]) => [k, [...v].sort()])) } : {}), bundles: planBundles };
  await writeJsonAtomic(G.adjPlan(g), plan);
  return plan;
};

// ---------------------------------------------------------------------------
// 3.4 재검토(P3RX) 층: 재검토로 지금 상태가 바뀐 기록만 Neon 블라인드 감사(P3AX) → 갈리면 최종 판정(P3JX)
// (사용자 2026-12-09 안건 23: 추천안대로. 지금 상태 = 최종 판정 > 재판정 > 두 GPT, 재검토 결과가 그보다 앞선다)

const rxPaths = (G, g) => ({
  key: path.join(path.dirname(G.auditKey(g)), `key_g${pad(g, 2)}_recheck.json`),
  dis: `${G.adjudication(g)}_recheck_disagreements.json`,
  review: `${G.adjudication(g)}_recheck_review.md`,
  plan: path.join(path.dirname(G.adjPlan(g)), `plan_g${pad(g, 2)}_recheck.json`),
});

const holdsClass = (v) => (v === 'CONFIRMED' || v === 'NEEDS_FIX' ? 'holds' : v);

/** 회차군 g 기록마다 재검토 전 상태(prior)와 재검토 뒤 상태(now). 재검토하지 않은 기록은 prior = now */
const rxStates = (run, g) => {
  const grp = loadGroup(run, g);
  const ctx = makeCtx();
  const reviews = reviewResults(run, g);
  const adjs = adjudicationResults(run, g);
  const rx = recheckResults(run, g);
  const p1 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 1, bid)]));
  const names = new Map();
  for (const bid of grp.bundles) for (const a of sourceBundle(run, bid).allowed_refs) if (!names.has(a.key)) names.set(a.key, a.name);
  const prior = new Map();
  const now = new Map();
  for (const r of grp.records) {
    const orig = ctx.origByKind[r.kind].get(r.link_id);
    let st;
    const adj = adjs.get(r.link_id);
    if (adj && adj.verdict !== 'UNDECIDED') {
      const rec = adj.verdict === 'RETRACT' ? orig : applyFix(r.kind, orig, adj.verdict === 'NEEDS_FIX' ? adj.proposed : null, { store: ctx.store, names, additions: adj.evidence_additions ?? [] });
      st = { verdict: adj.verdict, evidence_tier: adj.evidence_tier, record: rec, by: 'adjudication' };
    } else {
      st = finalStateOf({ r, orig, p1v: p1.get(r.bundle_id).get(r.link_id), review: reviews.get(r.link_id), store: ctx.store, names, deferRewrite: true });
    }
    if (!st) continue;
    prior.set(r.link_id, st);
    const it = rx.get(r.link_id);
    if (!it) { now.set(r.link_id, st); continue; }
    const rec = it.verdict === 'NEEDS_FIX' || it.verdict === 'CONFIRMED' ? applyFix(r.kind, orig, it.verdict === 'NEEDS_FIX' ? it.proposed : null, { store: ctx.store, names, additions: it.evidence_additions ?? [] }) : orig;
    now.set(r.link_id, { verdict: it.verdict, evidence_tier: it.evidence_tier, record: rec, by: 'recheck' });
  }
  return { grp, ctx, reviews, adjs, rx, p1, names, prior, now };
};

/** 재검토로 바뀌었나: 판정 갈래(성립·철회·판단 불가)가 다르거나, 둘 다 성립인데 카드에 보이는 칸이 다르다(rationale만 바뀐 것은 감사하지 않는다) */
const rxChanged = (kind, a, b) => {
  if (holdsClass(a.verdict) !== holdsClass(b.verdict)) return true;
  if (holdsClass(a.verdict) !== 'holds') return false;
  return JSON.stringify(claimOf(kind, a.record)) !== JSON.stringify(claimOf(kind, b.record));
};

const buildRxAudit = async (run, g) => {
  const G = gpaths(run);
  const RX = rxPaths(G, g);
  const S = rxStates(run, g);
  const { grp, ctx, rx, prior, now } = S;
  if (!rx.size) throw new Error(`회차군 ${g}: 끝난 3.4 재검토 결과가 없다`);
  const key = readJsonIfExists(RX.key) ?? { schema_version: 'pass3-audit-key-0.1.0', layer: 'recheck', run, group: g, entries: [], batches: [] };
  const done = new Set(key.entries.map((e) => e.link_id));
  const recById = new Map(grp.records.map((r) => [r.link_id, r]));
  const changed = [...rx.keys()].filter((id) => prior.has(id) && rxChanged(recById.get(id).kind, prior.get(id), now.get(id)));
  const chosen = changed.filter((id) => !done.has(id)).sort((a, b) => hashUnit(`pass3-card|${a}`) - hashUnit(`pass3-card|${b}`));
  const unchanged = rx.size - changed.length;
  if (!chosen.length) return { key, added: [], changed: changed.length, unchanged };

  const tl = new Map();
  for (const bid of grp.bundles) for (const [sid, n] of Object.entries(sourceBundle(run, bid).timeline ?? {})) tl.set(sid, n);
  const whenOf = (rec) => Math.min(...(rec.supporting_evidence ?? []).map((e) => tl.get(e.scene_id) ?? Infinity), Infinity);
  const prevOf = (rec) => (rec.prev_link_ids ?? []).map((pid) => now.get(pid)?.record ?? ctx.origByKind[recById.get(pid)?.kind ?? 'D'].get(pid)).filter(Boolean);
  const siblingsOf = (id, rec) => {
    const pk = recById.get(id).pair_key;
    const prev = new Set(rec.prev_link_ids ?? []);
    const t = whenOf(rec);
    const dist = (x) => { const w = whenOf(x); return Number.isFinite(w) && Number.isFinite(t) ? Math.abs(w - t) : Infinity; };
    return grp.records
      .filter((x) => x.link_id !== id && !prev.has(x.link_id) && x.pair_key === pk && now.has(x.link_id) && now.get(x.link_id).verdict !== 'RETRACT')
      .map((x) => ({ id: x.link_id, rec: now.get(x.link_id).record }))
      .filter((x) => x.rec.relation_type === rec.relation_type && x.rec.context_scope === rec.context_scope)
      .sort((x, y) => dist(x.rec) - dist(y.rec) || cmpStr(x.id, y.id))
      .slice(0, AUDIT_MAX_SIBLINGS)
      .sort((x, y) => whenOf(x.rec) - whenOf(y.rec) || cmpStr(x.id, y.id))
      .map((x) => x.rec);
  };
  const startN = key.entries.length;
  const startB = new Set(key.entries.map((e) => e.audit_bundle)).size;
  const cards = chosen.map((id, i) => {
    const st = now.get(id);
    const r = recById.get(id);
    const audit_id = `AX${g}_${pad(startN + i + 1, 4)}`;
    return { audit_id, link_id: id, kind: r.kind, st, card: { audit_id, kind: r.kind, claim: claimOf(r.kind, st.record, r.kind === 'D' ? prevOf(st.record) : [], r.kind === 'D' ? siblingsOf(id, st.record) : []) } };
  });
  fs.mkdirSync(G.auditBundles, { recursive: true });
  const newBundles = [];
  for (let i = 0; i < cards.length; i += AUDIT_MAX_CARDS) {
    const part = cards.slice(i, i + AUDIT_MAX_CARDS);
    const bundleId = `P3AX${g}__${pad(startB + newBundles.length + 1)}`;
    const ranges = [];
    const allowed = new Map();
    const timeline = {};
    for (const c of part) {
      const cl = c.card.claim;
      for (const e of [...(cl.cited ?? []), ...(cl.contradicting ?? []), ...(cl.anchor?.evidence ?? []), ...(cl.previous_states ?? []).flatMap((p) => p.cited), ...(cl.same_pair_states ?? []).flatMap((p) => p.cited)]) ranges.push([e.scene_id, e.line_start, e.line_end]);
      const sb = sourceBundle(run, recById.get(c.link_id).bundle_id);
      for (const a of sb.allowed_refs) if (!allowed.has(a.key)) allowed.set(a.key, a.name);
      Object.assign(timeline, sb.timeline);
    }
    const bundle = { schema_version: AUDIT_BUNDLE_SCHEMA_VERSION, bundle_id: bundleId, run, group: g, cards: part.map((c) => c.card), allowed_refs: [...allowed].map(([k, name]) => ({ key: k, name })).sort((x, y) => cmpStr(x.key, y.key)), timeline };
    const excerpt = excerptText(ctx.store, timelineMap(timeline), byScene(ranges, ctx.store), AUDIT_RADIUS, 0);
    const jsonPath = path.join(G.auditBundles, `${bundleId}.json`);
    const txtPath = path.join(G.auditBundles, `${bundleId}.excerpts.txt`);
    fs.writeFileSync(jsonPath, stringifyAuditBundle(bundle));
    fs.writeFileSync(txtPath, excerpt);
    newBundles.push({ bundle_id: bundleId, cards: part.length, input: relPath(jsonPath), excerpts: relPath(txtPath), output: relPath(path.join(G.auditShards, `${bundleId}.json`)), input_chars: fs.statSync(jsonPath).size, excerpt_chars: excerpt.length });
    for (const c of part) key.entries.push({ audit_id: c.audit_id, link_id: c.link_id, kind: c.kind, audit_bundle: bundleId, stratum: 'recheck', expected: { verdict: c.st.verdict, evidence_tier: c.st.evidence_tier, confidence: c.st.record.confidence ?? null, by: 'recheck' } });
  }
  key.batches.push({ at: new Date().toISOString(), bundles: newBundles, changed: changed.length, unchanged });
  await writeJsonAtomic(RX.key, key);
  return { key, added: newBundles, changed: changed.length, unchanged };
};

const rxAuditCheck = async (run, g) => {
  const G = gpaths(run);
  const RX = rxPaths(G, g);
  const key = readJsonIfExists(RX.key);
  if (!key) throw new Error(`회차군 ${g}의 재검토층 감사 입력이 없다(rx-audit-input)`);
  const bundles = [...new Set(key.entries.map((e) => e.audit_bundle))];
  const notDone = bundles.filter((b) => !stampValid(G.auditStamps, G.auditBundles, G.auditShards, b));
  if (notDone.length) return { status: 'incomplete', notDone };
  const neon = new Map();
  for (const b of bundles) for (const it of readJson(path.join(G.auditShards, `${b}.json`)).items) neon.set(it.audit_id, it);
  const S = rxStates(run, g);
  const recById = new Map(S.grp.records.map((r) => [r.link_id, r]));
  const p2 = new Map(S.grp.bundles.map((bid) => [bid, shardVerdicts(run, 2, bid)]));
  const brief = (v) => v && ({ verdict: v.verdict, evidence_tier: v.evidence_tier, issues: (v.issues ?? []).map((is) => `${is.field}:${is.code}`) });
  const rows = [];
  const confStats = { same: 0, one: 0, two: 0 };
  let tierDiff = 0;
  for (const e of key.entries) {
    const n = neon.get(e.audit_id);
    const c = compareAudit(e.expected, n);
    if (c.conf_gap !== null) confStats[Math.abs(c.conf_gap) === 0 ? 'same' : Math.abs(c.conf_gap) === 1 ? 'one' : 'two'] += 1;
    if (c.tier_differs) tierDiff += 1;
    if (!c.disagree) continue;
    const r = recById.get(e.link_id);
    const pr = S.prior.get(e.link_id);
    rows.push({
      audit_id: e.audit_id,
      link_id: e.link_id,
      kind: e.kind,
      bundle_id: r.bundle_id,
      stratum: 'recheck',
      disagreement: c.disagree,
      expected: e.expected,
      neon: { verdict: n.verdict, evidence_tier: n.evidence_tier, independent_confidence: n.independent_confidence, issues: n.issues },
      gpt: [brief(S.p1.get(r.bundle_id).get(e.link_id)), brief(p2.get(r.bundle_id).get(e.link_id))],
      prior: { verdict: pr.verdict, by: pr.by },
      recheck: brief(S.rx.get(e.link_id)),
      carbon: S.reviews.get(e.link_id)?.task === 'rejudge' ? brief(S.reviews.get(e.link_id)) : null,
      adjudication: brief(S.adjs.get(e.link_id)) ?? null,
    });
  }
  const res = { schema_version: 'pass3-adjudication-0.1.0', layer: 'recheck', run, group: g, generated_at: new Date().toISOString(), audited: key.entries.length, strata: { recheck: { audited: key.entries.length, disagree: rows.length } }, confidence: confStats, evidence_tier_differs: tierDiff, disagreements: rows };
  await writeJsonAtomic(RX.dis, res);
  const lines = [`# Pass 3 회차군 ${g} 3.4 재검토층 감사 비교 (${res.generated_at.slice(0, 10)})`, '', `- 감사 카드 ${res.audited}장, 갈림 ${rows.length}건`, `- 확신도: 같음 ${confStats.same}, 한 단계 ${confStats.one}, 두 단계 ${confStats.two} | evidence_tier 다름 ${tierDiff}`, ''];
  lines.push('| 카드 | 기록 | 갈림 | 재검토 | 재검토 전 | Neon | GPT 1 / 2 |', '|---|---|---|---|---|---|---|');
  const fmt = (v) => (v ? `${v.verdict}${v.issues?.length ? ` ${v.issues.join(' ')}` : ''}` : '-');
  for (const r of rows) {
    const n = r.neon;
    lines.push(`| ${r.audit_id} | ${r.link_id} | ${r.disagreement} | ${fmt(r.recheck)} | ${r.prior.verdict}(${r.prior.by}) | ${n.verdict}${n.independent_confidence ? `(${n.independent_confidence})` : ''}${n.issues.length ? ` ${n.issues.map((is) => `${is.field}:${is.code}`).join(' ')}` : ''} | ${fmt(r.gpt[0])} / ${fmt(r.gpt[1])} |`);
  }
  fs.writeFileSync(RX.review, `${lines.join('\n')}\n`);
  return { status: 'done', res, out: RX };
};

/** 재검토층 갈림의 최종 판정 입력. 묶음 P3JX{g}__NN, 형식·검사는 최종 판정(adjudicate)과 같다.
 *  current = 재검토 뒤 상태. 의견: GPT 1·2, 재검토 전 판정(재판정자 또는 최종 판정, 옛 규칙), 3.4 재검토 판정자, Neon */
const buildRxAdjudicate = async (run, g, { maxItems = ADJ_MAX_ITEMS, all = false } = {}) => {
  const G = gpaths(run);
  const RX = rxPaths(G, g);
  const dis = readJson(RX.dis);
  const key = readJson(RX.key);
  const S = rxStates(run, g);
  const { grp, ctx, reviews, adjs, rx, p1, prior, now } = S;
  const cards = new Map();
  const neon = new Map();
  for (const b of new Set(key.entries.map((e) => e.audit_bundle))) {
    for (const c of readJson(path.join(G.auditBundles, `${b}.json`)).cards) cards.set(c.audit_id, c);
    for (const it of readJson(path.join(G.auditShards, `${b}.json`)).items) neon.set(it.audit_id, it);
  }
  const src = new Map(grp.bundles.map((bid) => [bid, sourceBundle(run, bid)]));
  const p2 = new Map(grp.bundles.map((bid) => [bid, shardVerdicts(run, 2, bid)]));
  const recById = new Map(grp.records.map((r) => [r.link_id, r]));
  // Neon만 철회(재검토·재검토 전·GPT 1·2 누구도 철회하지 않음)는 빼고 재검토 상태를 둔다(회차군 3부터 쓰는 규칙을 이 층에도)
  const onlyNeon = (x) => x.disagreement === 'neon_retract' && x.expected?.verdict !== 'RETRACT' && x.prior?.verdict !== 'RETRACT' && !(x.gpt ?? []).some((v) => v?.verdict === 'RETRACT');
  const skipped = all ? [] : dis.disagreements.filter(onlyNeon).map((x) => x.link_id);
  const skippedSet = new Set(skipped);
  const rows = new Map(dis.disagreements.filter((x) => !skippedSet.has(x.link_id)).map((x) => [x.link_id, x]));
  const units = [];
  for (const bid of grp.bundles) {
    const byPair = new Map();
    for (const r of grp.records.filter((x) => x.bundle_id === bid && rows.has(x.link_id))) {
      const k = r.pair_key ?? r.link_id;
      if (!byPair.has(k)) byPair.set(k, []);
      byPair.get(k).push(r);
    }
    for (const [pk, rs] of byPair) units.push({ bid, pk, kind: rs[0].kind, records: rs });
  }
  const packs = [];
  let cur = null;
  for (const u of units) {
    const n = cur ? cur.units.reduce((m, x) => m + x.records.length, 0) : 0;
    if (!cur || cur.kind !== u.kind || (n + u.records.length > maxItems && n)) { cur = { kind: u.kind, units: [] }; packs.push(cur); }
    cur.units.push(u);
  }
  fs.mkdirSync(G.adjBundles, { recursive: true });
  const oldPlan = new Map((readJsonIfExists(RX.plan)?.bundles ?? []).map((b) => [b.bundle_id, b]));
  const priorLabel = (st) => (st.by === 'adjudication' ? '앞선 최종 판정(옛 규칙)' : st.by === 'carbon' ? '앞선 재판정자(옛 규칙)' : 'GPT 1·2 합침(옛 규칙)');
  const planBundles = [];
  packs.forEach((pk, i) => {
    const bundleId = `P3JX${g}__${pad(i + 1)}`;
    const kind = pk.kind;
    const ids = pk.units.flatMap((u) => u.records.map((r) => r.link_id));
    const old = oldPlan.get(bundleId);
    if (old && fs.existsSync(path.join(G.adjShards, `${bundleId}.json`))) {
      if (JSON.stringify(old.link_ids) !== JSON.stringify(ids)) throw new Error(`${bundleId}: 출력이 있는데 맡은 기록이 바뀌었다`);
      planBundles.push(old);
      return;
    }
    const items = [];
    const context = [];
    const ranges = [];
    const allowed = new Map();
    const timeline = {};
    const retractedOutside = new Set();
    for (const u of pk.units) {
      const sb = src.get(u.bid);
      for (const a of sb.allowed_refs) if (!allowed.has(a.key)) allowed.set(a.key, a.name);
      Object.assign(timeline, sb.timeline);
      const inItems = new Set(u.records.map((r) => r.link_id));
      for (const r of u.records) {
        const row = rows.get(r.link_id);
        const view = sb.records.find((x) => x.link_id === r.link_id);
        const a = p1.get(u.bid).get(r.link_id);
        const b = p2.get(u.bid).get(r.link_id);
        const st = now.get(r.link_id);
        const pr = prior.get(r.link_id);
        const { rationale, ...stView } = viewRecord(kind, st.record, viewInputs(kind));
        const { rationale: _r2, ...prView } = viewRecord(kind, pr.record, viewInputs(kind));
        const entry = key.entries.find((e) => e.link_id === r.link_id);
        const n = neon.get(entry.audit_id);
        const it = rx.get(r.link_id);
        const opinions = [{ by: 'GPT 1', ...stripVerdict(a) }, { by: 'GPT 2', ...stripVerdict(b) }];
        const prSrc = pr.by === 'adjudication' ? adjs.get(r.link_id) : pr.by === 'carbon' ? reviews.get(r.link_id) : null;
        opinions.push({ by: priorLabel(pr), verdict: pr.verdict, record_after: prView, ...(prSrc ? { issues: prSrc.issues ?? [], rationale_new: prSrc.rationale_new ?? null } : {}) });
        opinions.push({ by: '3.4 재검토 판정자', ...stripVerdict(it), rationale_new: it.rationale_new ?? null });
        opinions.push({ by: 'Neon', saw: cards.get(entry.audit_id).claim, verdict: n.verdict, evidence_tier: n.evidence_tier, independent_confidence: n.independent_confidence, issues: n.issues });
        items.push({ link_id: r.link_id, task: 'adjudicate', disagreement: row.disagreement, record: view, current: { verdict: st.verdict, decided_by: '3.4 재검토 판정자', record: stView }, opinions });
        ranges.push(...rangesOfView(view), ...rangesOfView(stView), ...rangesOfView(prView), ...rangesOfVerdict(a), ...rangesOfVerdict(b), ...rangesOfVerdict(it));
        for (const is of n.issues) for (const e of is.line_refs) ranges.push([e.scene_id, e.line_start, e.line_end]);
      }
      for (const x of nearContext({ sb, unit: u, inItems, ctx, kind })) {
        const pass3 = now.get(x.link_id)?.verdict ?? (recById.get(x.link_id)?.task === 'rejudge' ? 'REJUDGE' : recById.get(x.link_id)?.final_verdict);
        if (pass3 === 'RETRACT') retractedOutside.add(x.link_id);
        context.push({ ...x, pass3 });
        ranges.push(...rangesOfView(x));
      }
    }
    const bundle = { schema_version: 'pass3-adjudicate-bundle-0.1.0', bundle_id: bundleId, run, group: g, kind, items, context_records: context, retracted_outside: [...retractedOutside].sort(), allowed_refs: [...allowed].map(([k2, name]) => ({ key: k2, name })).sort((x, y) => cmpStr(x.key, y.key)), timeline };
    const excerpt = excerptText(ctx.store, timelineMap(timeline), byScene(ranges, ctx.store), REVIEW_RADIUS, 0);
    const jsonPath = path.join(G.adjBundles, `${bundleId}.json`);
    const txtPath = path.join(G.adjBundles, `${bundleId}.excerpts.txt`);
    fs.writeFileSync(jsonPath, stringifyReviewBundle(bundle));
    fs.writeFileSync(txtPath, excerpt);
    planBundles.push({ bundle_id: bundleId, kind, link_ids: items.map((x) => x.link_id), items: items.length, context: context.length, input: relPath(jsonPath), excerpts: relPath(txtPath), output: relPath(path.join(G.adjShards, `${bundleId}.json`)), input_chars: fs.statSync(jsonPath).size, excerpt_chars: excerpt.length });
  });
  const plan = { schema_version: 'pass3-adjudicate-plan-0.1.0', layer: 'recheck', run, group: g, generated_at: new Date().toISOString(), skipped_neon_only_retract: skipped.sort(), bundles: planBundles };
  await writeJsonAtomic(RX.plan, plan);
  return plan;
};

// ---------------------------------------------------------------------------

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};

const statusOf = (run, g, which) => {
  const G = gpaths(run);
  const list = which === 'review' ? (readJsonIfExists(G.reviewPlan(g))?.bundles ?? [])
    : which === 'recheck' ? (readJsonIfExists(G.recheckPlan(g))?.bundles ?? [])
    : which === 'rewrite' ? (readJsonIfExists(G.rewritePlan(g))?.bundles ?? [])
    : which === 'adjudicate' ? (readJsonIfExists(G.adjPlan(g))?.bundles ?? [])
    : which === 'rx-adjudicate' ? (readJsonIfExists(rxPaths(G, g).plan)?.bundles ?? [])
    : which === 'rx-audit' ? [...new Set((readJsonIfExists(rxPaths(G, g).key)?.entries ?? []).map((e) => e.audit_bundle))].map((bundle_id) => ({ bundle_id }))
    : [...new Set([...(readJsonIfExists(G.auditKey(g))?.entries ?? []), ...(readJsonIfExists(rxPaths(G, g).key)?.entries ?? [])].map((e) => e.audit_bundle))].map((bundle_id) => ({ bundle_id }));
  const dirs = which === 'review' || which === 'rewrite' || which === 'recheck' ? [G.reviewStamps, G.reviewBundles, G.reviewShards]
    : which === 'adjudicate' || which === 'rx-adjudicate' ? [G.adjStamps, G.adjBundles, G.adjShards]
    : [G.auditStamps, G.auditBundles, G.auditShards];
  return list.map((b) => {
    const has = fs.existsSync(path.join(dirs[2], `${b.bundle_id}.json`));
    return { ...b, tag: stampValid(...dirs, b.bundle_id) ? 'done' : has ? 'fail' : 'new' };
  });
};

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const run = argValue(args, 'run') ?? 'main';
  if (!RUN_RE.test(run)) throw new Error('--run은 소문자·숫자·하이픈이다');
  const g = argValue(args, 'group') ? Number(argValue(args, 'group')) : null;
  const needGroup = () => { if (!Number.isInteger(g) || g < 1) throw new Error('--group=N이 필요하다'); return g; };

  if (cmd === 'group') {
    if (args.includes('--make')) {
      const limit = Number(argValue(args, 'limit') ?? 40);
      const tiers = argValue(args, 'tier') ? new Set(argValue(args, 'tier').split(',').map(Number)) : null;
      const only = argValue(args, 'bundles') ? new Set(argValue(args, 'bundles').split(',')) : null;
      const doc = await makeGroup(run, { limit, tiers, bundles: only });
      const o = doc.summary.outcomes;
      console.log(`[group] ${run} 회차군 ${doc.group}: 묶음 ${doc.bundles.length}개(${doc.bundles[0]} ~ ${doc.bundles.at(-1)}), 기록 ${doc.records.length}`);
      console.log(`[group] 확정 ${o.confirmed} | 같은 수정 A ${o.agreed_fix_A}·B ${o.agreed_fix_B} | 같은 철회 ${o.agreed_retract} | 갈림 ${o.disputed}`);
      console.log(`[group] 재판정 ${doc.summary.tasks.rejudge}(그중 옛 규칙 같은 상태 철회 ${doc.summary.tasks.rejudge_old_rules_split ?? 0}), rationale 재작성 ${doc.summary.tasks.rewrite} | 근거 보강 반영 ${doc.summary.additions.applied}, 후보 ${doc.summary.additions.candidate}`);
      console.log(`[group] → ${relPath(gpaths(run).groupFile(doc.group))}`);
      return;
    }
    for (const doc of listGroups(gpaths(run))) console.log(`[group] ${doc.group}: 묶음 ${doc.bundles.length}(${doc.bundles[0]} ~ ${doc.bundles.at(-1)}), 기록 ${doc.records.length}, 재판정 ${doc.summary.tasks.rejudge}, 재작성 ${doc.summary.tasks.rewrite}`);
    return;
  }

  if (cmd === 'rewrite-input') {
    const plan = await buildReview(run, needGroup(), { reviewer: argValue(args, 'reviewer') ?? DEFAULT_REWRITER, mode: 'rewrite' });
    for (const b of plan.bundles) console.log(`[rewrite-input] ${b.bundle_id}: 재작성 ${b.rewrite}, 같은 쌍 다른 기록 ${b.context} | 입력 ${b.input_chars.toLocaleString()}자, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
    console.log(`[rewrite-input] 회차군 ${plan.group}(재작성 ${plan.reviewer}): ${plan.bundles.length}묶음, 재작성 ${plan.bundles.reduce((n, b) => n + b.rewrite, 0)} → ${relPath(gpaths(run).rewritePlan(plan.group))}`);
    return;
  }

  if (cmd === 'recheck-candidates') {
    const doc = await buildRecheckCandidates(run, needGroup());
    const by = {};
    for (const c of doc.candidates) for (const p of c.patterns) by[p] = (by[p] ?? 0) + 1;
    console.log(`[recheck-candidates] 회차군 ${g}: 후보 ${doc.candidates.length}건(${Object.entries(by).map(([k, v]) => `${k} ${v}`).join(', ')}) | 뺀 것 ${JSON.stringify(doc.skipped)} → ${relPath(gpaths(run).recheckCandidates(g))}`);
    return;
  }

  if (cmd === 'recheck-input') {
    const plan = await buildReview(run, needGroup(), { reviewer: argValue(args, 'reviewer') ?? DEFAULT_REVIEWER, mode: 'recheck' });
    for (const b of plan.bundles) console.log(`[recheck-input] ${b.bundle_id}: 재검토 ${b.rejudge}, 같은 쌍 다른 기록 ${b.context} | 입력 ${b.input_chars.toLocaleString()}자, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
    console.log(`[recheck-input] 회차군 ${plan.group}(재판정자 ${plan.reviewer}): ${plan.bundles.length}묶음, 재검토 ${plan.bundles.reduce((n, b) => n + b.rejudge, 0)} → ${relPath(gpaths(run).recheckPlan(plan.group))}`);
    return;
  }

  if (cmd === 'review-input') {
    const plan = await buildReview(run, needGroup(), { reviewer: argValue(args, 'reviewer') ?? DEFAULT_REVIEWER });
    for (const b of plan.bundles) console.log(`[review-input] ${b.bundle_id}: 재판정 ${b.rejudge}, 재작성 ${b.rewrite}, 같은 쌍 다른 기록 ${b.context} | 입력 ${b.input_chars.toLocaleString()}자, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
    console.log(`[review-input] 회차군 ${plan.group}(재판정자 ${plan.reviewer}): ${plan.bundles.length}묶음, 재판정 ${plan.bundles.reduce((n, b) => n + b.rejudge, 0)}, 재작성 ${plan.bundles.reduce((n, b) => n + b.rewrite, 0)}${plan.deferred_rewrite ? '(재작성은 최종 판정 뒤 rewrite-input)' : ''} → ${relPath(gpaths(run).reviewPlan(plan.group))}`);
    return;
  }

  if (cmd === 'adjudicate-input') {
    const plan = await buildAdjudicate(run, needGroup(), { maxItems: Number(argValue(args, 'max-items') ?? ADJ_MAX_ITEMS), all: args.includes('--all'), extra: (argValue(args, 'extra') ?? '').split(',').filter(Boolean) });
    for (const b of plan.bundles) console.log(`[adjudicate-input] ${b.bundle_id}: 판정 ${b.items}, 같은 쌍 다른 기록 ${b.context} | 입력 ${b.input_chars.toLocaleString()}바이트, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
    console.log(`[adjudicate-input] 회차군 ${plan.group}: ${plan.bundles.length}묶음, 갈린 기록 ${plan.bundles.reduce((n, b) => n + b.items, 0)}${plan.skipped_neon_only_retract ? `(Neon만 철회 ${plan.skipped_neon_only_retract.length}건은 빼고 지금 상태 유지)` : ''} → ${relPath(gpaths(run).adjPlan(plan.group))}`);
    if (plan.base_conflict) {
      const bc = plan.base_conflict;
      console.log(`[adjudicate-input] 바닥과 부딪힌 기록 ${bc.same.length + bc.other.length + bc.pending.length}: 같은 쪽 ${bc.same.length}(그대로), 다른 쪽 ${bc.other.length}(지난 검증 의견, 그중 최종 판정에 새로 넣음 ${bc.added.length})${bc.pending.length ? `, 상태 없음(재판정 전) ${bc.pending.length}` : ''}`);
    }
    return;
  }

  if (cmd === 'review-validate' || cmd === 'rewrite-validate' || cmd === 'audit-validate' || cmd === 'adjudicate-validate') {
    const ids = args.filter((a) => !a.startsWith('--'));
    if (!ids.length) throw new Error(`${cmd} <bundle_id>… --run=<run>`);
    const ctx = makeCtx();
    let failed = 0;
    for (const id of ids) {
      const want = { 'adjudicate-validate': 'P3J', 'rewrite-validate': 'P3W', 'review-validate': 'P3R', 'audit-validate': 'P3A' }[cmd];
      if (!id.startsWith(want)) throw new Error(`${cmd}에 맞지 않는 묶음 ${id}`);
      const r = cmd === 'audit-validate' ? runValidateAudit(run, id, ctx) : runValidateReview(run, id, ctx);
      if (r.status === 'missing') { console.log(`[new] ${id}: 출력 없음`); failed += 1; continue; }
      console.log(`[${r.status}] ${id}: 오류 ${r.errors.length}, 경고 ${r.warnings.length}${r.counts ? ` | ${JSON.stringify(r.counts)}` : ''}`);
      for (const e of r.errors.slice(0, 60)) console.log(`  ERROR ${e.code} ${e.where}: ${e.msg}`);
      if (r.errors.length > 60) console.log(`  … 오류 ${r.errors.length - 60}개 더`);
      for (const w of r.warnings.slice(0, 20)) console.log(`  WARN ${w.code} ${w.where}: ${w.msg}`);
      if (r.status !== 'pass') failed += 1;
    }
    if (failed) process.exitCode = 1;
    return;
  }

  if (cmd === 'review-status' || cmd === 'rewrite-status' || cmd === 'recheck-status' || cmd === 'audit-status' || cmd === 'adjudicate-status') {
    const rows = statusOf(run, needGroup(), cmd.split('-')[0]);
    for (const b of rows) console.log(`[${b.tag}] ${b.bundle_id}`);
    const n = (t) => rows.filter((b) => b.tag === t).length;
    console.log(`[${cmd}] 회차군 ${g}: done ${n('done')}, fail ${n('fail')}, new ${n('new')}`);
    return;
  }

  if (cmd === 'rx-audit-status' || cmd === 'rx-adjudicate-status') {
    const rows = statusOf(run, needGroup(), cmd.replace(/-status$/, ''));
    for (const b of rows) console.log(`[${b.tag}] ${b.bundle_id}`);
    const n = (t) => rows.filter((b) => b.tag === t).length;
    console.log(`[${cmd}] 회차군 ${g}: done ${n('done')}, fail ${n('fail')}, new ${n('new')}`);
    return;
  }

  if (cmd === 'rx-audit-input') {
    const r = await buildRxAudit(run, needGroup());
    for (const b of r.added) console.log(`[rx-audit-input] ${b.bundle_id}: 카드 ${b.cards} | 입력 ${b.input_chars.toLocaleString()}자, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
    console.log(`[rx-audit-input] 회차군 ${g}: 재검토로 바뀐 기록 ${r.changed}(안 바뀜 ${r.unchanged}), 이번에 ${r.added.reduce((n, b) => n + b.cards, 0)}장 추가, 누계 ${r.key.entries.length}장 → ${relPath(rxPaths(gpaths(run), g).key)}`);
    return;
  }

  if (cmd === 'rx-audit-check') {
    const r = await rxAuditCheck(run, needGroup());
    if (r.status === 'incomplete') { console.log(`[rx-audit-check] 회차군 ${g}: 감사가 끝나지 않은 묶음 ${r.notDone.join(', ')}`); process.exitCode = 1; return; }
    const by = {};
    for (const x of r.res.disagreements) by[x.disagreement] = (by[x.disagreement] ?? 0) + 1;
    console.log(`[rx-audit-check] 회차군 ${g}: 카드 ${r.res.audited}장, 갈림 ${r.res.disagreements.length}건 ${JSON.stringify(by)} → ${relPath(r.out.dis)}, ${relPath(r.out.review)}`);
    return;
  }

  if (cmd === 'rx-adjudicate-input') {
    const plan = await buildRxAdjudicate(run, needGroup(), { maxItems: Number(argValue(args, 'max-items') ?? ADJ_MAX_ITEMS), all: args.includes('--all') });
    for (const b of plan.bundles) console.log(`[rx-adjudicate-input] ${b.bundle_id}: 판정 ${b.items}, 같은 쌍 다른 기록 ${b.context} | 입력 ${b.input_chars.toLocaleString()}바이트, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
    console.log(`[rx-adjudicate-input] 회차군 ${plan.group}: ${plan.bundles.length}묶음, 갈린 기록 ${plan.bundles.reduce((n, b) => n + b.items, 0)}(Neon만 철회 ${plan.skipped_neon_only_retract.length}건은 빼고 재검토 상태 유지) → ${relPath(rxPaths(gpaths(run), plan.group).plan)}`);
    return;
  }

  if (cmd === 'audit-input') {
    const ef = argValue(args, 'expand-fixes');
    const r = await buildAudit(run, needGroup(), { expandFixes: ef ? ef.split(',').map((x) => x.trim()).filter(Boolean) : args.includes('--expand-fixes'), all: args.includes('--all') });
    if (args.includes('--all')) console.log('[audit-input] 전수: 모든 층 비율 1(감사 키 batches[].rates에 적음)');
    if (r.population) console.log(`[audit-input] 층별 모집단 ${Object.entries(r.population).map(([s, n]) => `${s} ${n}`).join(', ')}`);
    for (const b of r.added) console.log(`[audit-input] ${b.bundle_id}: 카드 ${b.cards} | 입력 ${b.input_chars.toLocaleString()}자, 발췌 ${b.excerpt_chars.toLocaleString()}자`);
    const by = {};
    for (const e of r.key.entries) by[e.stratum] = (by[e.stratum] ?? 0) + 1;
    console.log(`[audit-input] 회차군 ${g}: 이번에 ${r.added.reduce((n, b) => n + b.cards, 0)}장 추가, 누계 ${r.key.entries.length}장(${Object.entries(by).map(([s, n]) => `${s} ${n}`).join(', ')})`);
    if (r.pending.length) console.log(`[audit-input] 재판정이 아직 안 끝난 기록 ${r.pending.length}건은 빠졌다(재판정 뒤 audit-input을 다시 하면 더해진다)`);
    return;
  }

  if (cmd === 'audit-check') {
    const r = await auditCheck(run, needGroup());
    if (r.status === 'incomplete') { console.log(`[audit-check] 회차군 ${g}: 감사가 끝나지 않은 묶음 ${r.notDone.join(', ')}`); process.exitCode = 1; return; }
    const s = r.res;
    console.log(`[audit-check] 회차군 ${g}: 카드 ${s.audited}장, 갈림 ${s.disagreements.length}건`);
    for (const [k, v] of Object.entries(s.strata)) console.log(`[audit-check]   ${k}: ${v.audited}장 중 갈림 ${v.disagree}`);
    console.log(`[audit-check] 같은 수정(A)·같은 철회 표본 불일치 ${s.fix_sample.disagree}/${s.fix_sample.audited}(${(100 * s.fix_sample.rate).toFixed(1)}%), 층마다 문턱 ${100 * s.fix_sample.threshold}%${s.fix_sample.expand_needed ? ` → 문턱 초과: audit-input --expand-fixes=${s.fix_sample.expand_strata.join(',')}로 그 층 나머지 전부 감사` : ''}`);
    console.log(`[audit-check] 확신도 같음 ${s.confidence.same}·한 단계 ${s.confidence.one}·두 단계 ${s.confidence.two} | evidence_tier 다름 ${s.evidence_tier_differs}`);
    console.log(`[audit-check] → ${relPath(r.out)}_disagreements.json, ${relPath(r.out)}_review.md`);
    return;
  }

  throw new Error('명령: group [--make --limit=40 --tier=1 --bundles=a,b] | review-input --group=N | recheck-candidates --group=N | recheck-input --group=N | recheck-status --group=N | review-validate <id>… | review-status --group=N | rewrite-input --group=N(최종 판정 뒤) | rewrite-validate <id>… | rewrite-status --group=N | audit-input --group=N [--expand-fixes] | audit-validate <id>… | audit-status --group=N | audit-check --group=N | adjudicate-input --group=N [--max-items] [--all] [--extra=id,…] | adjudicate-validate <id>… | adjudicate-status --group=N | rx-audit-input·rx-audit-status·rx-audit-check·rx-adjudicate-input·rx-adjudicate-status --group=N(3.4 재검토층) (모두 --run=main 기본)');
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((e) => {
    console.error(`[pass3-review] ${e.message}`);
    process.exitCode = 1;
  });
}
