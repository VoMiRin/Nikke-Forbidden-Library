// Pass 3 증분 도구 2: 증분 반영(지시서 docs/graphrag/GRAPH_RAG_PASS3_INC_TOOL2.md, 설계 GRAPH_RAG_PASS3_INCREMENT_DESIGN.md 5절)
// 증분 실행(inc<N>)의 판정 결과를 바닥 확정본에 얹어 새 확정본을 쓴다.
// - 상태는 세 갈래다: 바닥(BASE, 바닥 확정본 기록 그대로) · 이어받기(INHERIT, 내용 = 바닥 옛 기록, 주소 = 지금 Pass 2 새 기록) · 새로 판정(JUDGE, 본 실행 ①과 같은 길)
// - 본 실행 함수(selectState·replaceMergedKeys·mechanicalRound·applyOverrides·applyFollowups·checkStates·buildFollowupInput)를 불러 쓰고 고치지 않는다
// - 바닥은 바닥 폴더(data/graph/pass3/base/inc_<n>/)에서만 읽는다. main/·merged/·base/·Pass 2 파일·carry.json·plan.json·base.json은 읽기만 한다
// - 모델을 부르지 않는다
//
//   node scripts/graph/pass3-inc-reflect.mjs roundtrip --run=inc3
//   node scripts/graph/pass3-inc-reflect.mjs build --run=inc3 [--without-judged] [--dry]
//   node scripts/graph/pass3-inc-reflect.mjs followups --run=inc3 [--round=N]
//   node scripts/graph/pass3-inc-reflect.mjs followup-input --run=inc3 --round=N [--keep=K]
//   node scripts/graph/pass3-inc-reflect.mjs followup-validate <ID>… --run=inc3
//   node scripts/graph/pass3-inc-reflect.mjs followup-status --run=inc3 --round=N
//   node scripts/graph/pass3-inc-reflect.mjs revive-audit-input|revive-audit-status|revive-audit-check --run=inc3
//   node scripts/graph/pass3-inc-reflect.mjs check --run=inc3
//   node scripts/graph/pass3-inc-reflect.mjs write --run=inc3 [--dry]
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeJsonAtomic } from './lib.mjs';
import { readJsonIfExists, relPath } from './pass2-lib.mjs';
import { RUN_RE, loadInputs, makeCtx } from './pass3.mjs';
import { AUDIT_RATES, gpaths, listGroups, stampValid } from './pass3-review.mjs';
import {
  P3F_LAST_ROUND,
  REFLECT_STATE_SCHEMA_VERSION,
  applyOverrides,
  loadLayers,
  mechanicalRound,
  mergedKeyQueue,
  namesOf,
  queueKey,
  recomputePairKey,
  replaceMergedKeys,
  rpaths,
  selectState,
  stateSha,
} from './pass3-reflect.mjs';
import { applyFollowups, buildFollowupInput, followupResults, followupStatus, fuPaths, runValidateFollowup } from './pass3-reflect-p3f.mjs';
import { mergeTasks, scanDecisions, scanFlashback } from './pass3-reflect-followups.mjs';
import * as W from './pass3-reflect-write.mjs';
import { MERGES_FILES, baseCheck, baseConflictSide, baseIncrementOf, currentMerges, incPaths, mapRecord, staleInputs, summaryLines } from './pass3-inc.mjs';

const __filename = fileURLToPath(import.meta.url);
const sha256 = (s) => createHash('sha256').update(s).digest('hex');
const J = (x) => JSON.stringify(x);
const cmpStr = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
const KINDS = ['D', 'C', 'B'];
const live = (st) => st && st.verdict !== 'RETRACT' && st.verdict !== 'UNDECIDED';
const tally = (list, f) => list.reduce((m, x) => { const k = f(x); m[k] = (m[k] ?? 0) + 1; return m; }, {});

export const INC_REFLECT_SCHEMA_VERSION = 'pass3-inc-reflect-0.1.0';
/** 바닥 폴더의 Pass 2 병합본 파일 이름(pass3-inc.mjs base-save와 같다) */
const PASS2_NAME = { D: 'D_relations.json', C: 'C_candidates.json', B: 'B_candidates_a2.json' };
/** 확정본 기록에서 Pass 3이 붙인 칸(상태로 올릴 때 떼고, 쓸 때 다시 단다) */
export const PASS3_KEYS = ['pass3_status', 'pass3_source', 'evidence_tier', 'semantic_validated', 'pass3_split_from', 'pass3_inherited_from', 'pass3_branch_only_reveal'];
/** 이어받기 상태에서 지금 Pass 2 새 기록 것을 쓰는 주소 칸(지시서 3.2절) */
export const ADDRESS_KEYS = ['link_id', 'bundle_id', 'wave', 'unit_id', 'memo_ids'];
/** 왕복 확인에서 바이트까지 견주는 확정본 파일 */
export const ROUNDTRIP_FILES = ['verified_D_relations.json', 'verified_C_links.json', 'verified_B_identities.json', 'retracted_links.json', 'upgrade_candidates.json', 'alternative_candidates.json'];

const splitParentOf = (id) => /^(.*)__s\d+$/.exec(String(id))?.[1] ?? null;
const fuFile = (root, n) => path.join(root, `followups_r${n}.json`);
const manualFile = (root, n) => path.join(root, `followups_manual_r${n}.json`);

// ---------------------------------------------------------------------------
// 바닥 읽기

/** 바닥 폴더 전부: manifest, 확정본 셋, 철회, 상향 후보, 대안 후보, (있으면) 대체됨, 바닥 때 Pass 2 셋(머리 칸 포함) */
export const loadBaseAll = (dir) => {
  const m = (f) => readJsonIfExists(path.join(dir, 'merged', f));
  const pass2Docs = {};
  for (const k of KINDS) {
    const text = fs.readFileSync(path.join(dir, 'pass2', PASS2_NAME[k]), 'utf8');
    const doc = JSON.parse(text);
    pass2Docs[k] = { kind: doc.kind, generated_at: doc.generated_at, sha256: sha256(text), records: doc[W.PASS2_FILES[k].list] };
  }
  return {
    dir,
    manifest: m('manifest.json'),
    verified: { D: m('verified_D_relations.json').relations, C: m('verified_C_links.json').links, B: m('verified_B_identities.json').links },
    retracted: m('retracted_links.json').links,
    upgrades: m('upgrade_candidates.json')?.links ?? [],
    alternatives: m('alternative_candidates.json')?.links ?? [],
    supersededLinks: m('superseded_links.json')?.links ?? null,
    pass2Docs,
    pass2: Object.fromEntries(KINDS.map((k) => [k, pass2Docs[k].records])),
  };
};

/** 바닥 항목 색인: link_id → 항목 */
export const baseIndexOf = (base) => {
  const verified = new Map();
  for (const k of KINDS) for (const item of base.verified[k]) {
    if (verified.has(item.link_id)) throw new Error(`바닥 확정본에 ${item.link_id}가 두 번 있다`);
    verified.set(item.link_id, { kind: k, item });
  }
  const retracted = new Map();
  for (const x of base.retracted) {
    if (retracted.has(x.link_id) || verified.has(x.link_id)) throw new Error(`바닥에 ${x.link_id}가 두 번 있다(철회)`);
    retracted.set(x.link_id, x);
  }
  return {
    verified,
    retracted,
    upgrades: new Map(base.upgrades.map((x) => [x.link_id, x])),
    alternatives: new Map(base.alternatives.map((x) => [x.link_id, x])),
  };
};

// ---------------------------------------------------------------------------
// 상태 올리기(지시서 3절)

/** 확정본 기록 → Pass 2 꼴 기록(Pass 3이 붙인 칸을 뗀다) */
export const stripPass3 = (item) => structuredClone(Object.fromEntries(Object.entries(item).filter(([k]) => !PASS3_KEYS.includes(k))));

/** 처음 해시와 바뀐 칸 찾기에 쓰는 상태 모양(확정본에 실리는 것 전부) */
export const originView = (st) => ({
  verdict: st.verdict,
  status: st.status ?? null,
  source: st.source ?? null,
  layer: st.layer ?? null,
  evidence_tier: st.evidence_tier ?? null,
  semantic_validated: st.semantic_validated ?? null,
  split_from: st.split_from ?? null,
  inherited_from: st.inherited_from ?? null,
  branch_only_reveal: st.branch_only_reveal === true,
  upgrade_flags: st.upgrade_flags ?? [],
  alternative_candidates: st.alternative_candidates ?? [],
  issues: st.issues ?? [],
  history: st.history ?? [],
  record: st.record,
});
/** 처음 해시(origin_sha). stateSha(판정·기록)보다 넓게 본다: 상태·출처·tier·상향 후보만 바뀌어도 건드린 기록이다 */
export const originSha = (st) => sha256(J(originView(st)));

/** 바닥 확정본 기록 → 상태(층 BASE). 상향 후보·대안 후보는 바닥 파일에서 */
export const liftVerified = (item, kind, idx) => {
  const up = idx.upgrades.get(item.link_id);
  const alt = idx.alternatives.get(item.link_id);
  const splitFrom = item.pass3_split_from ?? null;
  return {
    link_id: item.link_id,
    kind,
    origin: 'BASE',
    verdict: 'CONFIRMED',
    status: item.pass3_status,
    source: item.pass3_source,
    // 확정본에는 맨 위 층이 남지 않는다. 상향 후보·대안 후보 항목에 있으면 그 값, 없으면 BASE
    layer: up?.layer ?? alt?.layer ?? 'BASE',
    rationale_from: null,
    evidence_tier: item.evidence_tier ?? null,
    issues: [],
    proposed: null,
    upgrade_flags: structuredClone(up?.flags ?? []),
    alternative_candidates: structuredClone(alt?.candidates ?? []),
    candidates: [],
    history: [],
    revived: false,
    semantic_validated: item.semantic_validated,
    ...(splitFrom ? { split_from: splitFrom } : {}),
    ...(item.pass3_inherited_from ? { inherited_from: item.pass3_inherited_from } : {}),
    ...(item.pass3_branch_only_reveal === true ? { branch_only_reveal: true } : {}),
    record: stripPass3(item),
    actions: [],
  };
};

/** 바닥 철회 항목 → 상태(층 BASE). record·issues·history·layer·source는 그대로 */
export const liftRetracted = (entry) => {
  const parent = splitParentOf(entry.link_id);
  return {
    link_id: entry.link_id,
    kind: entry.kind,
    origin: 'BASE',
    verdict: 'RETRACT',
    status: 'retracted',
    source: entry.source,
    layer: entry.layer,
    rationale_from: null,
    evidence_tier: null,
    issues: structuredClone(entry.issues ?? []),
    proposed: null,
    upgrade_flags: [],
    alternative_candidates: [],
    candidates: [],
    history: structuredClone(entry.history ?? []),
    revived: false,
    ...(parent ? { split_from: parent } : {}),
    record: structuredClone(entry.record),
    actions: [],
  };
};

/** 바닥 기록 전부(대체될 것까지)를 상태로(왕복 확인용). 미검증 기록은 상태가 아니다 */
export const liftAllBase = (base, idx, { exclude = new Set() } = {}) => {
  const states = new Map();
  for (const k of KINDS) for (const item of base.verified[k]) {
    if (item.pass3_status === 'unvalidated' || exclude.has(item.link_id)) continue;
    states.set(item.link_id, liftVerified(item, k, idx));
  }
  for (const x of base.retracted) if (!exclude.has(x.link_id)) states.set(x.link_id, liftRetracted(x));
  return states;
};

/** 이어받기 상태: 내용은 바닥 옛 기록 O, 주소는 지금 Pass 2 새 기록 n(지시서 3.2절) */
export const liftInherit = ({ pair, idx, cur, supById, merges }) => {
  const { link_id: nid, from } = pair;
  const hit = idx.verified.get(from);
  if (!hit || hit.kind !== 'D') throw new Error(`이어받기 ${nid} ← ${from}: 바닥 D 확정본에 ${from}가 없다`);
  const n = cur.get(nid);
  if (!n) throw new Error(`이어받기 ${nid} ← ${from}: 지금 Pass 2에 ${nid}가 없다`);
  const o = hit.item;
  const st = liftVerified(o, 'D', idx);
  st.origin = 'INHERIT';
  st.link_id = nid;
  st.inherited_from = o.link_id;
  delete st.split_from; // 나눈 기록이었어도 이제 n이 제 번호를 가진 기록이다
  const om = [...new Set(o.memo_ids ?? [])].sort(cmpStr);
  const nm = [...new Set(n.memo_ids ?? [])].sort(cmpStr);
  if (J(om) !== J(nm)) throw new Error(`이어받기 ${nid} ← ${from}: 메모 집합이 다르다`);
  for (const k of ADDRESS_KEYS) {
    if (k in n) st.record[k] = structuredClone(n[k]);
    else delete st.record[k];
  }
  const prev = [];
  for (const p of o.prev_link_ids ?? []) {
    const s = supById.get(p);
    if (s) {
      if (!s.inherited_by) throw new Error(`이어받기 ${nid} ← ${from}: 앞 기록 ${p}가 대체됐는데 이어받은 짝이 없다`);
      prev.push(s.inherited_by);
    } else prev.push(p);
  }
  st.record.prev_link_ids = prev;
  const pk = (rec) => mapRecord(rec, merges).rec.pair_key ?? null;
  if (pk(o) !== pk(n)) throw new Error(`이어받기 ${nid} ← ${from}: 키 치환 뒤 pair_key가 다르다(${pk(o)} ≠ ${pk(n)})`);
  return st;
};

const escRe = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
/** 대체된 번호 찾개: 긴 번호부터, 앞뒤가 번호 글자(영문·숫자·_)가 아닌 자리만(나눈 기록 번호 …__s<n>도 번호 하나) */
export const supersededIdRe = (ids) => (ids.length ? new RegExp(`(?<![A-Za-z0-9_])(?:${[...ids].sort((a, b) => b.length - a.length || cmpStr(a, b)).map(escRe).join('|')})(?![A-Za-z0-9_])`, 'g') : null);

/**
 * 설명 글(rationale) 안의 대체된 옛 번호를 이어받은 새 번호로 옮긴다(지시서 10절 1). 글의 다른 부분은 건드리지 않는다.
 * → { mentions(옮긴 언급 수), stale([{ id, to }] 짝 없는 대체된 번호) }. 옮긴 것이 있으면 행동 기록 rationale_remap
 */
export const remapRationale = (st, supById, re) => {
  const text = st.record.rationale;
  if (!re || typeof text !== 'string') return { mentions: 0, stale: [] };
  let mentions = 0;
  const pairs = new Map();
  const stale = new Map();
  const out = text.replace(re, (m) => {
    const s = supById.get(m);
    if (!s?.inherited_by) { if (!stale.has(m)) stale.set(m, s?.to ?? []); return m; }
    mentions += 1;
    if (!pairs.has(m)) pairs.set(m, s.inherited_by);
    return s.inherited_by;
  });
  if (mentions) {
    st.record.rationale = out;
    st.actions.push({ step: 'rationale_remap', from: [...pairs.keys()], to: [...pairs.values()] });
  }
  return { mentions, stale: [...stale].map(([id, to]) => ({ id, to })) };
};

/**
 * 세 갈래 상태 올리기. entries: loadLayers 결과(null이면 새로 판정 갈래를 건너뛴다 = --without-judged)
 * → { states, snapshots(BASE·INHERIT 처음 모양 JSON), queue(superseded_prev), lift(수), judgeSkipped }
 */
export const liftStates = ({ base, idx, carry, ctx, entries, env }) => {
  const states = new Map();
  const snapshots = new Map();
  const queue = [];
  const supById = new Map(carry.superseded.map((x) => [x.link_id, x]));
  const rejudge = new Set(carry.rejudge_base.map((x) => x.link_id));
  const put = (st) => {
    if (states.has(st.link_id)) throw new Error(`${st.link_id}: 상태가 둘이다(${states.get(st.link_id).origin} · ${st.origin})`);
    states.set(st.link_id, st);
  };
  const lift = { BASE: { verified: 0, retracted: 0, unvalidated_skipped: 0 }, INHERIT: 0, JUDGE: 0, by_kind: {} };
  const bump = (origin, kind) => { const k = `${origin}:${kind}`; lift.by_kind[k] = (lift.by_kind[k] ?? 0) + 1; };
  // 3.1 바닥 상태
  for (const k of KINDS) for (const item of base.verified[k]) {
    if (supById.has(item.link_id) || rejudge.has(item.link_id)) continue;
    if (item.pass3_status === 'unvalidated') { lift.BASE.unvalidated_skipped += 1; continue; }
    const st = liftVerified(item, k, idx);
    st.origin_sha = originSha(st);
    snapshots.set(st.link_id, J(originView(st)));
    put(st);
    lift.BASE.verified += 1;
    bump('BASE', k);
  }
  for (const x of base.retracted) {
    if (supById.has(x.link_id) || rejudge.has(x.link_id)) continue;
    const st = liftRetracted(x);
    st.origin_sha = originSha(st);
    snapshots.set(st.link_id, J(originView(st)));
    put(st);
    lift.BASE.retracted += 1;
    bump('BASE', `${x.kind}(철회)`);
  }
  // 바닥 prev_link_ids가 대체된 기록을 가리키면 이어받은 번호로(없으면 대기열)
  const prevRemap = [];
  for (const st of states.values()) {
    const prev = st.record.prev_link_ids;
    if (!Array.isArray(prev) || !prev.some((p) => supById.has(p))) continue;
    const next = [];
    for (const p of prev) {
      const s = supById.get(p);
      if (!s) { next.push(p); continue; }
      if (s.inherited_by) { next.push(s.inherited_by); st.actions.push({ step: 'prev_remap', from: p, to: s.inherited_by }); prevRemap.push({ link_id: st.link_id, from: p, to: s.inherited_by }); continue; }
      next.push(p);
      queue.push({ kind: 'superseded_prev', link_ids: [st.link_id], note: `앞 기록 ${p}가 대체됐고 이어받은 기록이 없다` });
    }
    st.record.prev_link_ids = next;
  }
  // 설명 글 안의 대체된 번호(10절 1): 바닥 상태는 처음 해시를 적은 뒤에 옮긴다(변화 목록에 나오게)
  const idRe = supersededIdRe([...supById.keys()]);
  const textRemap = { BASE: { records: 0, mentions: 0, stale_records: 0 }, INHERIT: { records: 0, mentions: 0, stale_records: 0, remap_only: 0 } };
  const staleNote = (stale) => stale.map((x) => `${x.id}가 대체됐고 이어받은 기록이 없다(to: ${x.to.length ? x.to.join(', ') : '없음'})`).join('; ');
  for (const st of states.values()) {
    const r = remapRationale(st, supById, idRe);
    if (r.mentions) { textRemap.BASE.records += 1; textRemap.BASE.mentions += r.mentions; }
    if (r.stale.length) { textRemap.BASE.stale_records += 1; queue.push({ kind: 'superseded_ref', link_ids: [st.link_id], note: `설명 글이 ${staleNote(r.stale)}` }); }
  }
  // 3.2 이어받기 상태(설명 글의 번호는 처음 해시를 적기 전에 옮긴다)
  const curD = ctx.origByKind.D;
  for (const pair of carry.inherit) {
    const st = liftInherit({ pair, idx, cur: curD, supById, merges: env.merges });
    const r = remapRationale(st, supById, idRe);
    if (r.mentions) { textRemap.INHERIT.records += 1; textRemap.INHERIT.mentions += r.mentions; if (!r.stale.length) textRemap.INHERIT.remap_only += 1; }
    if (r.stale.length) { textRemap.INHERIT.stale_records += 1; queue.push({ kind: 'inherit_stale_ref', link_ids: [st.link_id], note: `설명 글이 ${staleNote(r.stale)}` }); }
    st.origin_sha = originSha(st);
    snapshots.set(st.link_id, J(originView(st)));
    put(st);
    lift.INHERIT += 1;
    bump('INHERIT', 'D');
  }
  // 3.3 새로 판정 상태
  let judgeSkipped = 0;
  const warnings = [];
  if (!entries) judgeSkipped = carry.judge.length;
  else {
    const want = new Set(carry.judge.map((x) => x.link_id));
    const got = new Set(entries.keys());
    const noLayer = [...want].filter((id) => !got.has(id)).sort(cmpStr);
    const notJudge = [...got].filter((id) => !want.has(id)).sort(cmpStr);
    if (noLayer.length || notJudge.length) {
      const show = (a) => `${a.length}건${a.length ? `(${a.slice(0, 8).join(', ')}${a.length > 8 ? ' …' : ''})` : ''}`;
      throw new Error(`carry.json의 새로 판정 목록과 판정 층 기록이 다르다: 층에 없는 새로 판정 기록 ${show(noLayer)}, 새로 판정 목록에 없는 층 기록 ${show(notJudge)}`);
    }
    for (const [id, entry] of entries) {
      const kind = entry.r.kind;
      const orig = ctx.origByKind[kind].get(id);
      if (!orig) throw new Error(`${id}: Pass 2 원 기록이 없다`);
      const st = selectState({ kind, orig, entry, env });
      st.origin = 'JUDGE';
      st.p3_bundle = entry.r.bundle_id;
      if (kind === 'D') {
        const pk = recomputePairKey(orig, st.record);
        if (pk.pair_key !== st.record.pair_key) { st.actions.push({ step: 'pair_key', from: st.record.pair_key, to: pk.pair_key }); st.record.pair_key = pk.pair_key; }
        if (!pk.ok) warnings.push({ link_id: id, code: 'PAIR_KEY_UNMAPPED', note: '바뀐 끝점의 원 쌍 조각을 찾지 못함' });
      }
      put(st);
      lift.JUDGE += 1;
      bump('JUDGE', kind);
    }
  }
  for (const st of states.values()) st.layer_sha = stateSha(st);
  return { states, snapshots, queue, lift, judgeSkipped, prevRemap, warnings, textRemap };
};

// ---------------------------------------------------------------------------
// 건드린 기록·바뀐 칸

/** 건드린 기록: 새로 판정·이어받기·나눈 새 기록, 그리고 처음 해시와 달라진 바닥 상태 */
export const isTouched = (st) => !st || st.origin !== 'BASE' || originSha(st) !== st.origin_sha;
/** 새로 판정한 기록(나눈 새 기록은 부모를 따른다) */
export const isJudged = (states, id) => {
  const st = states.get(id);
  if (!st) return false;
  if (st.origin === 'JUDGE') return true;
  return Boolean(st.split_from) && !st.origin && states.get(st.split_from)?.origin === 'JUDGE';
};

/** 바닥 기록이 그대로여도 다뤄야 하는 대기열 종류(대체된 앞 기록·설명 글의 대체된 번호) */
const KEEP_KINDS = new Set(['superseded_prev', 'superseded_ref']);

/** 이번 증분에서 철회된 기록: 철회된 새로 판정·이어받기·나눈 기록, 철회로 바뀐 바닥 상태(10절 3) */
export const newlyRetractedIds = (states, snapshots) => {
  const out = new Set();
  for (const st of states.values()) {
    if (st.verdict !== 'RETRACT') continue;
    if (st.origin !== 'BASE') { out.add(st.link_id); continue; }
    const snap = snapshots?.get(st.link_id);
    if (snap && JSON.parse(snap).verdict !== 'RETRACT') out.add(st.link_id);
  }
  return out;
};

/** rationale_stale 항목의 기록 설명 글이 이번 증분에서 철회된 기록 번호를 언급하는지 */
const mentionsRetracted = (q, states, retracted) => {
  if (!retracted.size) return false;
  const re = supersededIdRe([...retracted]);
  return q.link_ids.some((id) => { const t = states.get(id)?.record?.rationale; re.lastIndex = 0; return typeof t === 'string' && re.test(t); });
};

/**
 * 대기열 항목은 건드린 기록이 하나라도 들었을 때만 남긴다. 버린 것은 dropped에(queueKey가 같으면 한 번만, 10절 4).
 * 건드리지 않은 바닥 기록만 든 rationale_stale이라도 이번 증분에서 철회된 기록 번호를 언급하면 남긴다(10절 3)
 */
export const filterTouched = (queue, states, dropped, { snapshots = null } = {}) => {
  const out = [];
  let retracted = null;
  const seen = new Set(dropped.map(queueKey));
  for (const q of queue) {
    if (KEEP_KINDS.has(q.kind) || q.link_ids.some((id) => isTouched(states.get(id)))) { out.push(q); continue; }
    if (q.kind === 'rationale_stale') {
      retracted ??= newlyRetractedIds(states, snapshots);
      if (mentionsRetracted(q, states, retracted)) { out.push(q); continue; }
    }
    if (!seen.has(queueKey(q))) { seen.add(queueKey(q)); dropped.push(q); }
  }
  return out;
};

/** 처음 모양과 지금 모양의 다른 칸(상태 칸 + 기록 칸) */
export const changedFieldsOf = (snapJson, st) => {
  const a = JSON.parse(snapJson);
  const b = JSON.parse(J(originView(st)));
  const out = [];
  for (const k of Object.keys(b)) if (k !== 'record' && J(a[k]) !== J(b[k])) out.push(k);
  const keys = [...new Set([...Object.keys(a.record ?? {}), ...Object.keys(b.record ?? {})])];
  for (const k of keys) if (J(a.record?.[k]) !== J(b.record?.[k])) out.push(k);
  return out;
};

/** 바닥·이어받기 상태의 변화 목록 */
export const baseChangesOf = (res) => {
  const out = [];
  for (const st of res.states.values()) {
    if (st.origin !== 'BASE' && st.origin !== 'INHERIT') continue;
    if (originSha(st) === st.origin_sha) continue;
    out.push({ link_id: st.link_id, origin: st.origin, kind: st.kind, steps: [...new Set(st.actions.map((a) => a.step))], fields: changedFieldsOf(res.snapshots.get(st.link_id), st) });
  }
  return out.sort((x, y) => cmpStr(x.link_id, y.link_id));
};

// ---------------------------------------------------------------------------
// 차례(지시서 4절)

const dedupe = (queue) => { const seen = new Set(); return queue.filter((q) => (seen.has(queueKey(q)) ? false : seen.add(queueKey(q)))); };
const refsOf = (rec) => [...(rec.subject ?? []), ...(rec.target ?? []), ...(rec.claimants ?? [])];

/** P3F 첫 회차: 바닥 manifest의 p3f_last_round(없으면 본 실행 P3F_LAST_ROUND) + 1 */
export const firstRoundOf = (manifest) => Number(manifest?.p3f_last_round ?? P3F_LAST_ROUND) + 1;

/**
 * 차례 본체(파일을 읽지 않는다. 시험은 이것을 부른다)
 * - base·idx: loadBaseAll·baseIndexOf, carry: carry.json, ctx: { store, origByKind }(지금 Pass 2)
 * - entries: loadLayers 결과 | null(새로 판정 갈래 건너뜀), names: 참조 이름, merges: 지금 합침 표(늦은 합침까지)
 * - overrides: 증분 덮어쓰기 항목, followupResultsOf(n)·hasPlan(n): P3F n회차 출력·계획 유무
 * - until: 'p3f<n>'이면 n회차 입력 상태(p3f<n>_sha를 적은 뒤)에서 돌려준다
 */
export const incPipelineCore = ({ base, idx, carry, ctx, entries, names = new Map(), merges, overrides = [], firstRound = firstRoundOf(base.manifest), until = null, followupResultsOf = () => new Map(), hasPlan = () => false }) => {
  const env = { store: ctx.store, names, merges };
  const lifted = liftStates({ base, idx, carry, ctx, entries, env });
  const { states } = lifted;
  const origOf = (st) => ctx.origByKind[st.kind].get(st.link_id) ?? (st.split_from ? ctx.origByKind[st.kind].get(st.split_from) : undefined);
  const warnings = [...lifted.warnings];
  const stages = {};
  const mech = {};
  const baseOnly = [];
  // ② 키 치환. 새로 판정·이어받기 상태가 늦은 합침 키에 걸리면 멈춘다(본 실행은 등록부 분리 덮어쓰기 뒤에 이 키를 바꿨다)
  const lateHits = [...states.values()].filter((st) => st.origin !== 'BASE' && refsOf(st.record).some((r) => r?.ref === 'entity' && merges.lateId?.has(r.entity_id)));
  if (lateHits.length) throw new Error(`새로 판정·이어받기 상태가 늦은 합침(late_id_merges) 키에 걸렸다 ${lateHits.length}건: ${lateHits.slice(0, 10).map((s) => s.link_id).join(', ')}. 등록부 분리 덮어쓰기와의 순서를 정한 뒤 다시 돌린다`);
  const keyChanged = [];
  for (const st of states.values()) {
    if (!replaceMergedKeys(st, merges)) continue;
    const a = st.actions.at(-1);
    keyChanged.push({ link_id: st.link_id, kind: st.kind, origin: st.origin, pair_key_from: a.pair_key_from ?? null, pair_key_to: a.pair_key_to ?? null });
  }
  const keyQueue = mergedKeyQueue(states, 'merged_key');
  // ③ 증분 덮어쓰기 1단계
  stages.override1 = applyOverrides(states, overrides, 1, { store: ctx.store, origOf, merges });
  if (stages.override1.errors.length) throw new Error(`증분 덮어쓰기 1단계 오류 ${stages.override1.errors.length}건:\n${stages.override1.errors.join('\n')}`);
  warnings.push(...stages.override1.warnings);
  // ④ 기계 정리 1회
  const m1 = mechanicalRound(states, ctx, origOf, merges, { final: true, last: true });
  mech.round1 = m1.mech;
  warnings.push(...m1.warnings);
  const queues = {};
  queues[firstRound] = filterTouched(dedupe([...lifted.queue, ...keyQueue, ...m1.queue]), states, baseOnly, { snapshots: lifted.snapshots });
  const result = {
    ctx, states, origOf, overrides, merges, warnings, stages, mech, queues, firstRound,
    snapshots: lifted.snapshots, lift: lifted.lift, judgeSkipped: lifted.judgeSkipped, prevRemap: lifted.prevRemap, textRemap: lifted.textRemap,
    keyChanged, keyQueue, baseOnly, carry,
  };
  // ⑤ P3F 되풀이
  const p3fArgs = { store: ctx.store, names, recomputePairKey, replaceMergedKeys, merges };
  let n = firstRound;
  result.rounds = [];
  for (;;) {
    for (const st of states.values()) st[`p3f${n}_sha`] = stateSha(st);
    if (until === `p3f${n}`) { result.round = n; return result; }
    if (!hasPlan(n)) break;
    const fn = applyFollowups(states, followupResultsOf(n), n, p3fArgs);
    if (fn.errors.length) throw new Error(`P3F ${n}회차 입히기 오류 ${fn.errors.length}건:\n${fn.errors.join('\n')}`);
    for (const st of states.values()) if (st.status === 'split_pending' && st.followups?.some((x) => x.round === n)) { st.semantic_validated = true; st.status = 'followup'; }
    // 나눈 새 기록의 덮어쓰기 확인 값(layer_sha)은 나눈 직후 상태로 매긴다
    for (const id of fn.added) { const s = states.get(id); s.layer_sha = stateSha(s); }
    stages[`p3f${n}`] = { applied: fn.applied, split: fn.added.length };
    const ov = applyOverrides(states, overrides, n, { store: ctx.store, origOf, merges, p3fFields: fn.fields });
    if (ov.errors.length) throw new Error(`증분 덮어쓰기 ${n}단계 오류 ${ov.errors.length}건:\n${ov.errors.join('\n')}`);
    stages[`override${n}`] = ov;
    warnings.push(...ov.warnings);
    const rn = mechanicalRound(states, ctx, origOf, merges, { final: true, last: true });
    mech[`p3f${n}`] = rn.mech;
    warnings.push(...rn.warnings);
    const sent = new Set(Object.values(queues).flat().map(queueKey));
    const q = rn.queue.filter((x) => !sent.has(queueKey(x)));
    for (const st of states.values()) if (st.status === 'split_pending' && !st.semantic_validated) q.push({ kind: 'split_pending', link_ids: [st.link_id], note: '나눈 새 기록이 아직 1:1 판정을 받지 않음' });
    queues[n + 1] = filterTouched(q, states, baseOnly, { snapshots: lifted.snapshots });
    result.rounds.push(n);
    n += 1;
  }
  if (until) throw new Error(`${until} 상태를 만들 수 없다: P3F ${n}회차 계획(followup/plan_r${String(n).padStart(2, '0')}.json)이 없다(첫 회차 ${firstRound})`);
  result.nextRound = n;
  result.lastRound = result.rounds.length ? result.rounds.at(-1) : null;
  result.queueNext = queues[n];
  for (const st of states.values()) st.state_sha = stateSha(st);
  return result;
};

// ---------------------------------------------------------------------------
// 뒤처리 판정 P3F 모으기(지시서 5절)

/**
 * 회차 n의 과제: 기계 정리·키 치환 대기열(건드린 기록 거름 뒤, 앞 회차에 보낸 항목 뺌) + 손 과제 +
 * 결정 훑기(새로 판정한 기록이 하나라도 든 항목만, 덮어쓰기·앞 회차에 보낸 기록 뺌). base_sha = p3f<n>_sha
 */
export const collectIncRound = ({ res, round, manual = null, sent = [] }) => {
  const { states, origOf, overrides, ctx } = res;
  const queue = res.queues[round] ?? [];
  const shaKey = `p3f${round}_sha`;
  const sentBefore = new Set(sent.flatMap((f) => (f?.tasks ?? []).flatMap((t) => t.link_ids)));
  const items = [];
  let qn = 0;
  const src = round === res.firstRound ? '키 치환·기계 정리 대기열' : `기계 정리(P3F ${round - 1}회차 뒤) 대기열`;
  for (const q of queue) items.push({ id: `Q${String(++qn).padStart(3, '0')}`, kind: `queue_${q.kind}`, link_ids: q.link_ids, note: q.note, source: src });
  for (const m of manual?.items ?? []) {
    const missing = m.link_ids.filter((id) => !states.has(id));
    if (missing.length) throw new Error(`${round}회차 손 과제 ${m.id}: 없는 기록 ${missing.join(', ')}`);
    items.push({ id: m.id, kind: `note_${m.kind}`, link_ids: m.link_ids, note: m.note, source: m.source });
  }
  const exclude = new Set([...overrides.map((e) => e.link_id), ...sentBefore]);
  let sn = 0;
  let scanDropped = 0;
  for (const x of [...scanDecisions({ states, origOf, store: ctx.store, exclude }), ...scanFlashback({ states, exclude })]) {
    if (!x.link_ids.some((id) => isJudged(states, id))) { scanDropped += 1; continue; }
    items.push({ id: `S${String(++sn).padStart(3, '0')}`, ...x });
  }
  const withIds = items.filter((x) => x.link_ids.length);
  const lineOnly = items.filter((x) => !x.link_ids.length);
  const tasks = mergeTasks(withIds);
  for (const t of tasks) t.base_sha = Object.fromEntries(t.link_ids.map((id) => [id, states.get(id)[shaKey]]));
  return { items, tasks, line_only: lineOnly, scan_dropped: scanDropped };
};

// ---------------------------------------------------------------------------
// 확정본(지시서 7.1절)

/** 상태 하나가 확정본에 싣는 항목(파생 칸은 derived로 받는다). buildMerged의 emit과 같은 꼴 */
export const emitItems = (kind, st, derived = {}) => {
  if (st.verdict === 'UNDECIDED') throw new Error(`${st.link_id}: 판단 불가가 남아 있다`);
  if (st.verdict === 'RETRACT') {
    return { retracted: { link_id: st.link_id, kind, layer: st.layer, source: st.source, codes: [...new Set((st.issues ?? []).map((i) => i.code))].sort(cmpStr), issues: st.issues ?? [], history: st.history ?? [], record: st.record } };
  }
  const rec = st.record;
  if (rec.link_id !== st.link_id) throw new Error(`${st.link_id}: 기록 안 link_id가 다르다(${rec.link_id})`);
  const semantic = st.semantic_validated ?? st.status !== 'split_pending';
  return {
    verified: { ...rec, ...derived, pass3_status: st.status, pass3_source: st.source, evidence_tier: st.evidence_tier ?? null, semantic_validated: semantic, ...(st.split_from ? { pass3_split_from: st.split_from } : {}), ...(st.inherited_from ? { pass3_inherited_from: st.inherited_from } : {}), ...(st.branch_only_reveal === true ? { pass3_branch_only_reveal: true } : {}) },
    upgrade: st.upgrade_flags?.length ? { link_id: st.link_id, kind, layer: st.layer, flags: st.upgrade_flags } : null,
    alternative: st.alternative_candidates?.length ? { link_id: st.link_id, kind, layer: st.layer, source: st.source, candidates: st.alternative_candidates } : null,
  };
};

/** 증분 번호가 baseNo보다 큰 증분 묶음 기록(왕복 확인에서 바닥 때의 increment_pending을 다시 만들 때만 쓴다) */
export const pendingAfter = (baseNo) => (r) => { const m = /^(?:BI|CI|DI)(\d+)__/.exec(r.link_id ?? ''); return Boolean(m) && Number(m[1]) > baseNo; };

/**
 * 확정본 만들기(본 실행 buildMerged는 고치지 않고 따로 둔다)
 * - derive: null이면 파생 칸을 다시 계산하지 않는다(왕복 확인), 있으면 늘 다시 계산
 * - baseItems: 바닥 색인. 주면 건드리지 않은 바닥 상태는 바닥 항목을 그대로 싣고 파생 칸만 다시 계산(다르면 derivedDiffs)
 * - pendingOf: 상태가 없는 Pass 2 기록 가운데 increment_pending으로 둘 것(왕복 확인만). 없으면 범위 밖이 아닌 기록은 멈춘다
 */
export const buildIncMerged = ({ states, pass2, derive = null, baseItems = null, pendingOf = null }) => {
  const out = { D: [], C: [], B: [] };
  const counts = { D: {}, C: {}, B: {} };
  const inc = (kind, k) => { counts[kind][k] = (counts[kind][k] ?? 0) + 1; };
  const splitsOf = new Map();
  for (const st of states.values()) if (st.split_from) { if (!splitsOf.has(st.split_from)) splitsOf.set(st.split_from, []); splitsOf.get(st.split_from).push(st); }
  for (const v of splitsOf.values()) v.sort((a, b) => cmpStr(a.link_id, b.link_id));
  const retracted = [];
  const upgrades = [];
  const alternatives = [];
  const derivedDiffs = [];
  const copied = { verified: 0, retracted: 0 };
  let rederived = 0;
  const seen = new Set();
  const emit = (kind, st, orig) => {
    seen.add(st.link_id);
    if (baseItems && st.origin === 'BASE' && !isTouched(st)) {
      if (st.verdict === 'RETRACT') {
        const e = baseItems.retracted.get(st.link_id);
        if (!e) throw new Error(`${st.link_id}: 바닥 철회 항목이 없다`);
        retracted.push(structuredClone(e));
        inc(kind, 'retracted');
        copied.retracted += 1;
        return;
      }
      const hit = baseItems.verified.get(st.link_id);
      if (!hit) throw new Error(`${st.link_id}: 바닥 확정본 항목이 없다`);
      const item = structuredClone(hit.item);
      if (derive) {
        const d = derive[kind](stripPass3(item), orig);
        for (const k of W.DERIVED_KEYS[kind]) if (J(d[k]) !== J(item[k])) { derivedDiffs.push({ link_id: st.link_id, kind, key: k }); item[k] = d[k]; }
      }
      out[kind].push(item);
      inc(kind, item.pass3_status);
      copied.verified += 1;
      const up = baseItems.upgrades.get(st.link_id);
      if (up) upgrades.push(structuredClone(up));
      const alt = baseItems.alternatives.get(st.link_id);
      if (alt) alternatives.push(structuredClone(alt));
      return;
    }
    if (st.verdict === 'RETRACT' || st.verdict === 'UNDECIDED') {
      retracted.push(emitItems(kind, st).retracted);
      inc(kind, 'retracted');
      return;
    }
    let derived = {};
    if (derive) { derived = derive[kind](st.record, orig); rederived += 1; }
    const e = emitItems(kind, st, derived);
    out[kind].push(e.verified);
    inc(kind, st.status);
    if (e.upgrade) upgrades.push(e.upgrade);
    if (e.alternative) alternatives.push(e.alternative);
  };
  for (const kind of KINDS) for (const orig of pass2[kind]) {
    const st = states.get(orig.link_id);
    if (!st) {
      const pending = pendingOf ? pendingOf(orig) : false;
      if (!W.outOfScope(kind, orig) && !pending) throw new Error(`${orig.link_id}: 반영 상태에 없는데 Pass 3 밖 기록이 아니다(증분 반영은 미검증 증분 기록을 남기지 않는다)`);
      out[kind].push({ ...orig, pass3_status: 'unvalidated', pass3_source: pending ? 'increment_pending' : 'U1', evidence_tier: null, semantic_validated: false });
      inc(kind, pending ? 'unvalidated_increment' : 'unvalidated');
      continue;
    }
    if (st.kind !== kind) throw new Error(`${orig.link_id}: 종류가 다르다(${st.kind})`);
    emit(kind, st, orig);
    for (const sp of splitsOf.get(orig.link_id) ?? []) emit(kind, sp, orig);
  }
  const missing = [...states.keys()].filter((id) => !seen.has(id));
  if (missing.length) throw new Error(`Pass 2 원 기록 자리를 찾지 못한 기록 ${missing.length}: ${missing.slice(0, 5).join(', ')}`);
  return { out, counts, retracted, upgrades, alternatives, rederived, derivedDiffs, copied };
};

/** 건드리지 않은 바닥 상태의 파생 칸을 지금 자료로 다시 계산해 바닥 값과 다른 것(build에서 미리 본다) */
export const baseDerivedDiffs = ({ states, idx, origOf, derive }) => {
  const out = [];
  for (const st of states.values()) {
    if (st.origin !== 'BASE' || !live(st) || isTouched(st)) continue;
    const item = idx.verified.get(st.link_id)?.item;
    if (!item) continue;
    const d = derive[st.kind](stripPass3(item), origOf(st));
    for (const k of W.DERIVED_KEYS[st.kind]) if (J(d[k]) !== J(item[k])) out.push({ link_id: st.link_id, kind: st.kind, key: k });
  }
  return out;
};

// ---------------------------------------------------------------------------
// 왕복 확인(지시서 3.4절)

/** 두 확정본 파일 글을 견줘 다른 곳(파일·기록 번호·칸) */
export const diffMergedText = (name, want, got, limit = 20) => {
  if (want === got) return [];
  const a = JSON.parse(want);
  const b = JSON.parse(got);
  const out = [];
  const listKey = ['relations', 'links'].find((k) => Array.isArray(a[k]) || Array.isArray(b[k]));
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (k !== listKey && J(a[k]) !== J(b[k])) out.push({ file: name, link_id: null, field: k });
  if (J(Object.keys(a)) !== J(Object.keys(b))) out.push({ file: name, link_id: null, field: '(머리 칸 순서)' });
  const la = a[listKey] ?? [];
  const lb = b[listKey] ?? [];
  if (la.length !== lb.length) out.push({ file: name, link_id: null, field: `(항목 수 ${la.length} ≠ ${lb.length})` });
  for (let i = 0; i < Math.max(la.length, lb.length) && out.length < limit; i++) {
    const x = la[i];
    const y = lb[i];
    if (J(x) === J(y)) continue;
    if (x?.link_id !== y?.link_id) { out.push({ file: name, link_id: `${x?.link_id ?? '(없음)'} ≠ ${y?.link_id ?? '(없음)'}`, field: `(자리 ${i})` }); continue; }
    const keys = [...new Set([...Object.keys(x ?? {}), ...Object.keys(y ?? {})])];
    const fs2 = keys.filter((k) => J(x?.[k]) !== J(y?.[k]));
    if (!fs2.length) fs2.push('(칸 순서)');
    for (const f of fs2) out.push({ file: name, link_id: x.link_id, field: f });
  }
  if (!out.length) out.push({ file: name, link_id: null, field: '(글자 모양)' });
  return out.slice(0, limit);
};

/**
 * 바닥의 모든 기록(대체될 것까지)을 상태로 올리고 바닥 Pass 2 셋으로 쓰기 함수를 돌려(키 치환·기계 정리·파생 칸 다시 계산 없이)
 * 확정본 셋·철회·상향 후보·대안 후보가 바닥 파일과 바이트까지 같은지 본다
 * baseFiles: { 파일 이름 → 바닥 글 }, lift: 상태 올리기를 바꿔 끼울 때(시험)
 */
export const roundtripCheck = ({ base, idx, baseFiles, lift = liftAllBase }) => {
  const states = lift(base, idx);
  const baseNo = baseIncrementOf(base.manifest);
  const merged = buildIncMerged({ states, pass2: base.pass2, derive: null, baseItems: null, pendingOf: pendingAfter(baseNo) });
  const files = W.mergedFiles({ run: base.manifest?.run ?? 'main', merged, pass2Docs: base.pass2Docs, report: '' });
  const diffs = [];
  for (const name of ROUNDTRIP_FILES) {
    if (baseFiles[name] === undefined) { diffs.push({ file: name, link_id: null, field: '(바닥에 파일이 없다)' }); continue; }
    diffs.push(...diffMergedText(name, baseFiles[name], files[name]));
  }
  return { ok: diffs.length === 0, diffs, states: states.size, counts: merged.counts };
};

const readBaseFiles = (dir) => Object.fromEntries(ROUNDTRIP_FILES.map((f) => { const p = path.join(dir, 'merged', f); return [f, fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : undefined]; }));

// ---------------------------------------------------------------------------
// 검사(지시서 6절)

/** 이어받기 상태의 칸이 바뀐 까닭이 될 수 있는 행동(step). override·p3f는 따로 본다 */
const REASON_STEPS = {
  subject: ['merged_key'],
  target: ['merged_key'],
  claimants: ['merged_key'],
  pair_key: ['merged_key', 'pair_key'],
  prev_link_ids: ['chain_prune', 'chain_no_ancestor', 'chain_bridge', 'revive_chain_revert', 'prev_remap'],
  progression: ['chain_no_ancestor', 'pointed_standalone', 'revive_chain_revert'],
  order_basis: ['chain_no_ancestor', 'revive_chain_revert'],
  supporting_evidence: ['split_evidence_in', 'dedupe', 'cited_candidates', 'reapply_p3f_drop', 'revive_evidence_revert', 'p3f_context_addition'],
  contradicting_evidence: ['dedupe'],
  anchor: ['dedupe'],
  evidence_tier: ['tier'],
  rationale: ['rationale_remap'],
};
const STATE_FIELDS = new Set(['verdict', 'status', 'source', 'layer', 'evidence_tier', 'semantic_validated', 'split_from', 'inherited_from', 'upgrade_flags', 'alternative_candidates', 'issues', 'history']);
const reasonFor = (st, field) => st.actions.some((a) => a.step === 'override'
  || (a.step === 'p3f' && (STATE_FIELDS.has(field) || (a.touched ?? []).includes(field)))
  || (REASON_STEPS[field] ?? []).includes(a.step));

/**
 * 증분 검사 1~7. pass2: { D,C,B: Map(link_id → 지금 Pass 2 기록) }, idx: 바닥 색인
 * → { errors, warnings, info }(꼴은 checkStates와 같다: { code, link_ids, msg })
 */
export const incChecks = ({ res, idx, pass2, carry }) => {
  const { states } = res;
  const errors = [];
  const warnings = [];
  const add = (code, ids, msg, warn = false) => (warn ? warnings : errors).push({ code, link_ids: ids, msg });
  const sup = new Set(carry.superseded.map((x) => x.link_id));
  const rej = new Set(carry.rejudge_base.map((x) => x.link_id));
  // 1. 바닥 기록마다 갈 곳이 정확히 하나: 그대로 넘김(상태 또는 범위 밖 미검증) · 대체됨 · 다시 판정
  const baseEntries = [...[...idx.verified].map(([id, { kind, item }]) => ({ id, kind, unvalidated: item.pass3_status === 'unvalidated' })), ...[...idx.retracted].map(([id, x]) => ({ id, kind: x.kind, unvalidated: false }))];
  for (const { id, kind, unvalidated } of baseEntries) {
    const places = [];
    if (sup.has(id)) places.push('대체됨');
    if (rej.has(id)) places.push('다시 판정');
    const st = states.get(id);
    if (st?.origin === 'BASE') places.push('상태');
    if (unvalidated && !st && !rej.has(id)) { const cur = pass2[kind].get(id); if (cur && W.outOfScope(kind, cur)) places.push('범위 밖 미검증'); }
    if (places.length !== 1) add('INC_BASE_PLACE', [id], `바닥 기록의 갈 곳이 ${places.length ? places.join('·') : '없다'}`);
  }
  // 2. 지금 Pass 2 기록마다 자리가 정확히 하나: 살아 있는 상태 · 철회 상태 · 범위 밖 미검증(증분 대기 없음)
  for (const kind of KINDS) for (const [id, orig] of pass2[kind]) {
    const st = states.get(id);
    if (st) { if (st.kind !== kind) add('INC_PASS2_PLACE', [id], `상태의 종류가 ${st.kind}다(Pass 2 ${kind})`); continue; }
    if (!W.outOfScope(kind, orig)) add('INC_PASS2_PLACE', [id], `지금 Pass 2 ${kind} 기록에 상태가 없고 범위 밖도 아니다(증분 대기로 남는다)`);
  }
  for (const st of states.values()) if (!splitParentOf(st.link_id) && !pass2[st.kind]?.has(st.link_id)) add('INC_PASS2_PLACE', [st.link_id], '상태가 있는데 지금 Pass 2에 그 기록이 없다');
  // 3. 이어받기 상태가 O의 내용과 다르면 다른 칸마다 그 까닭이 행동 기록에 있어야 한다
  for (const st of states.values()) {
    if (st.origin !== 'INHERIT' || originSha(st) === st.origin_sha) continue;
    for (const f of changedFieldsOf(res.snapshots.get(st.link_id), st)) {
      const ok = reasonFor(st, f);
      add(ok ? 'INC_INHERIT_CHANGED' : 'INC_INHERIT_DIFF', [st.link_id], `이어받은 내용(${st.inherited_from})과 ${f}가 다르다${ok ? `(행동 ${[...new Set(st.actions.map((a) => a.step))].join('·')})` : '. 까닭이 행동 기록에 없다'}`, ok);
    }
  }
  // 4. 건드리지 않은 바닥 상태는 쓰기 결과가 바닥 항목과 같다
  let untouched = 0;
  for (const st of states.values()) {
    if (st.origin !== 'BASE' || isTouched(st)) continue;
    untouched += 1;
    const e = emitItems(st.kind, st);
    if (st.verdict === 'RETRACT') {
      if (J(e.retracted) !== J(idx.retracted.get(st.link_id))) add('INC_BASE_EMIT', [st.link_id], '건드리지 않은 바닥 철회 상태를 쓰면 바닥 철회 항목과 다르다');
      continue;
    }
    if (J(e.verified) !== J(idx.verified.get(st.link_id)?.item)) add('INC_BASE_EMIT', [st.link_id], '건드리지 않은 바닥 상태를 쓰면 바닥 확정본 항목과 다르다');
    if (J(e.upgrade) !== J(idx.upgrades.get(st.link_id) ?? null)) add('INC_BASE_EMIT', [st.link_id], '상향 후보 항목이 바닥과 다르다');
    if (J(e.alternative) !== J(idx.alternatives.get(st.link_id) ?? null)) add('INC_BASE_EMIT', [st.link_id], '대안 후보 항목이 바닥과 다르다');
  }
  // 5. prev_link_ids가 모두 살아 있는 상태를 가리킨다(대체된 번호·없는 번호는 오류. 철회 기록은 checkStates의 CHAIN_RETRACTED가 본다)
  for (const st of states.values()) {
    if (!live(st) || st.kind !== 'D') continue;
    for (const p of st.record.prev_link_ids ?? []) {
      if (sup.has(p)) add('INC_PREV_SUPERSEDED', [st.link_id, p], `대체된 기록 ${p}를 가리킨다`);
      else if (!states.has(p)) add('INC_PREV_MISSING', [st.link_id, p], `상태에 없는 기록 ${p}를 가리킨다`);
    }
  }
  // 6. 근거 인용(QUOTE)은 checkStates가 살아 있는 모든 상태(바닥 포함)에 돈다. 여기서는 수만 센다
  const liveBase = [...states.values()].filter((st) => live(st) && st.origin === 'BASE').length;
  // 7. 나눈 기록의 부모가 상태에 있다(대체된 부모의 나눈 기록이 남아 있으면 오류)
  for (const st of states.values()) {
    const parent = splitParentOf(st.link_id);
    if (!parent) continue;
    if (sup.has(parent)) add('INC_SPLIT_PARENT_SUPERSEDED', [st.link_id, parent], `부모 ${parent}가 대체됐는데 나눈 기록이 남아 있다`);
    else if (!states.has(parent)) add('INC_SPLIT_PARENT_MISSING', [st.link_id, parent], `부모 ${parent}가 상태에 없다`);
  }
  return { errors, warnings, info: { untouched_base: untouched, live_base_quote_checked: liveBase } };
};

/** 본 실행 예외 목록을 대체됨에 맞춰 옮긴다: 대체된 번호는 inherited_by로, 옮길 수 없으면 항목을 버린다 */
export const remapExceptions = (entries, superseded) => {
  const sup = new Map(superseded.map((x) => [x.link_id, x.inherited_by ?? null]));
  const out = [];
  const moved = [];
  const dropped = [];
  for (const e of entries ?? []) {
    const hit = e.link_ids.filter((id) => sup.has(id));
    if (!hit.length) { out.push(e); continue; }
    if (hit.some((id) => !sup.get(id))) { dropped.push({ code: e.code, link_ids: e.link_ids, why: hit.filter((id) => !sup.get(id)).map((id) => `${id} 대체됨(이어받은 기록 없음)`).join(', ') }); continue; }
    const ids = e.link_ids.map((id) => (sup.has(id) ? sup.get(id) : id));
    out.push({ ...e, link_ids: ids });
    moved.push({ code: e.code, from: e.link_ids, to: ids });
  }
  return { entries: out, moved, dropped };
};

// ---------------------------------------------------------------------------
// 쓰기 관문(지시서 7절)

/** P3F 관문: 계획의 모든 묶음에 도장, 고정점(다음 대기열 없음·split_pending 없음) */
export const p3fGate = ({ res, statusOf }) => {
  const notDone = [];
  for (const r of res.rounds ?? []) for (const b of statusOf(r) ?? []) if (b.state !== 'done') notDone.push(b.bundle_id);
  const pending = [...res.states.values()].filter((st) => st.status === 'split_pending').map((st) => st.link_id);
  const qn = res.queueNext?.length ?? 0;
  const ok = !notDone.length && !pending.length && qn === 0;
  const parts = [`P3F ${res.rounds?.length ? `${res.rounds[0]}~${res.rounds.at(-1)}회차` : '회차 없음'}`];
  if (notDone.length) parts.push(`도장 없는 묶음 ${notDone.length}(${notDone.slice(0, 5).join(', ')})`);
  parts.push(qn ? `고정점 아님(다음 대기열 ${qn})` : '고정점 도달');
  if (pending.length) parts.push(`split_pending ${pending.length}`);
  return { ok, msg: parts.join(', ') };
};

/** 재판정·재작성 결과가 있는 기록(도장이 맞는 묶음만). pass3-review의 reviewResults와 같은 범위 */
const reviewedIdsOf = (G, g, stampOk) => {
  const out = new Set();
  for (const b of [G.reviewPlan(g), G.rewritePlan(g)].flatMap((p) => readJsonIfExists(p)?.bundles ?? [])) {
    if (!stampOk(G.reviewStamps, G.reviewBundles, G.reviewShards, b.bundle_id)) continue;
    for (const it of readJsonIfExists(path.join(G.reviewShards, `${b.bundle_id}.json`))?.items ?? []) out.add(it.link_id);
  }
  return out;
};
/** 감사 대상인지: pass3-review buildAudit에서 finalStateOf가 null이 아닌 기록(재판정 결과를 기다리는 재판정·재작성 기록은 아니다) */
const auditTargetOf = (r, reviewed, deferRewrite) => {
  if (r.task === 'rewrite' && !reviewed.has(r.link_id) && !deferRewrite) return false;
  if (r.task === 'rejudge' && !reviewed.has(r.link_id)) return false;
  return true;
};

/**
 * 관문 2: 판정 층이 다 찼다(10절 2). 회차군마다 감사 키·도장, 전수 감사, 갈린 기록마다 최종 판정 계획 또는 skipped_neon_only_retract,
 * 최종 판정 계획의 base_conflict.pending이 비었는지. 어긋나면 멈추지 않고 막힘으로 낸다
 * G: gpaths(run), groups: 회차군 파일들, carry: carry.json, stampOk: 도장 확인(시험에서 바꿔 끼움)
 */
export const judgeLayerGate = ({ G, groups, carry, judged = null, stampOk = stampValid }) => {
  const problems = [];
  const lines = [];
  const bc = new Set(carry.judge.filter((j) => j.base_conflict?.length).map((j) => j.link_id));
  const show = (a) => `${a.length}건(${a.slice(0, 5).join(', ')}${a.length > 5 ? ' …' : ''})`;
  for (const grp of [...groups].sort((a, b) => a.group - b.group)) {
    const g = grp.group;
    const bad = (m) => problems.push(`회차군 ${g}: ${m}`);
    const key = readJsonIfExists(G.auditKey(g));
    const recs = grp.records ?? [];
    if (!key) bad('감사 키가 없다');
    else {
      const bundles = [...new Set(key.entries.map((e) => e.audit_bundle))].sort(cmpStr);
      const unstamped = bundles.filter((b) => !stampOk(G.auditStamps, G.auditBundles, G.auditShards, b));
      if (unstamped.length) bad(`감사 묶음 도장이 맞지 않다 ${show(unstamped)}`);
      const batches = key.batches ?? [];
      const partial = batches.filter((b) => b.expand_fixes || !b.rates || Object.keys(AUDIT_RATES).some((k) => b.rates[k] !== 1));
      if (!batches.length) bad('감사 키에 batches가 없다');
      else if (partial.length) bad(`감사 비율이 1이 아닌 batch ${partial.length}개(전수가 아니다)`);
      const reviewed = reviewedIdsOf(G, g, stampOk);
      const deferRewrite = readJsonIfExists(G.reviewPlan(g))?.deferred_rewrite === true;
      const inKey = new Set(key.entries.map((e) => e.link_id));
      const missing = recs.filter((r) => auditTargetOf(r, reviewed, deferRewrite) && !inKey.has(r.link_id)).map((r) => r.link_id).sort(cmpStr);
      const waiting = recs.filter((r) => !auditTargetOf(r, reviewed, deferRewrite)).map((r) => r.link_id).sort(cmpStr);
      if (missing.length) bad(`감사 키에 없는 감사 대상 ${show(missing)}`);
      lines.push(`회차군 ${g}: 기록 ${recs.length}, 감사 카드 ${key.entries.length}(묶음 ${bundles.length}), batch ${batches.length}${waiting.length ? `, 재판정·재작성 결과가 없어 감사 대상이 아닌 기록 ${show(waiting)}` : ''}`);
    }
    const dis = readJsonIfExists(`${G.adjudication(g)}_disagreements.json`);
    const plan = readJsonIfExists(G.adjPlan(g));
    if (!dis) bad('감사 갈림 파일이 없다(audit-check)');
    else {
      const planned = new Set((plan?.bundles ?? []).flatMap((b) => b.link_ids ?? []));
      const skipped = new Set(plan?.skipped_neon_only_retract ?? []);
      const open = dis.disagreements.map((x) => x.link_id).filter((id) => !planned.has(id) && !skipped.has(id)).sort(cmpStr);
      if (open.length) bad(`최종 판정 계획에도 skipped_neon_only_retract에도 없는 갈린 기록 ${show(open)}`);
      lines.push(`회차군 ${g}: 갈림 ${dis.disagreements.length}, 최종 판정 계획 ${planned.size}, Neon만 철회로 뺀 것 ${skipped.size}`);
    }
    const bcHere = recs.filter((r) => bc.has(r.link_id)).map((r) => r.link_id);
    if (!plan) { if (bcHere.length) bad(`최종 판정 계획이 없어 바닥과 부딪힌 기록 ${bcHere.length}건을 확인할 수 없다`); }
    else if (!plan.base_conflict) { if (bcHere.length) bad('최종 판정 계획에 base_conflict가 없다(증분 실행 계획이 아니다)'); }
    else if (plan.base_conflict.pending?.length) bad(`최종 판정 계획의 base_conflict.pending ${show(plan.base_conflict.pending)}`);
    // 미룬 재작성: 재작성 대상(task가 rewrite이고 최종 판정 계획에 없는 기록, rewrite-input이 고르는 것과 같다)은 모두 재작성 계획에 들어 있어야 한다.
    // 계획의 도장은 loadLayers가 본다. 계획이 아예 없으면 기계 수정 기록이 Pass 2 설명 글을 단 채 실리므로 여기서 막는다
    if (readJsonIfExists(G.reviewPlan(g))?.deferred_rewrite === true) {
      const adjudicated = new Set((plan?.bundles ?? []).flatMap((b) => b.link_ids ?? []));
      const rw = readJsonIfExists(G.rewritePlan(g));
      const inPlan = new Set((rw?.bundles ?? []).flatMap((b) => b.link_ids ?? []));
      const open = recs.filter((r) => r.task === 'rewrite' && !adjudicated.has(r.link_id) && !inPlan.has(r.link_id)).map((r) => r.link_id).sort(cmpStr);
      if (open.length) bad(rw ? `재작성 계획에 없는 재작성 대상 ${show(open)}` : `재작성 계획이 없다(rewrite-input). 재작성 대상 ${show(open)}`);
    }
  }
  const ok = problems.length === 0;
  const head = `판정 층: 회차군 ${groups.map((x) => x.group).sort((a, b) => a - b).join(',') || '없음'}${judged == null ? '' : `, 새로 판정 ${judged}건이 모두 층에 있다`}`;
  return { ok, msg: ok ? `${head}, 감사 전수·도장·갈림 처리·바닥과 부딪힌 기록 확인 통과` : `${head}, 막힘: ${problems.join(' / ')}`, problems, lines };
};

/** 되살림 감사 관문(6.1절): 증분 P3F가 되살린 기록이 없으면 통과, 있으면 본 실행과 같은 관문 */
export const reviveGate = ({ states, revivedByP3f, gate }) => {
  const ids = revivedByP3f(states);
  if (!ids.length) return { ok: true, msg: '되살림 감사: 증분 P3F가 되살린 기록 0' };
  return gate();
};

/** 관문이 모두 열렸을 때만 쓴다. dry면 쓰지 않는다 */
export const commitWrite = ({ gates, files, dir, dry = false, writeDir = W.writeMergedDir }) => {
  if (dry) return { written: false, why: 'dry' };
  if (gates.some((g) => !g.ok)) return { written: false, why: 'gate' };
  writeDir({ dir, files });
  return { written: true };
};

/** 대체됨 파일: 바닥에 있으면 그 항목을 앞에 그대로, 이번 증분 항목에 옛 상태 요약을 더한다 */
export const supersededLinksDoc = ({ run, increment, carry, idx, baseLinks = null }) => {
  const links = [...(baseLinks ?? [])];
  for (const s of carry.superseded) {
    const v = idx.verified.get(s.link_id);
    const r = idx.retracted.get(s.link_id);
    const summary = s.was === 'verified'
      ? { pass3_status: v?.item.pass3_status ?? null, pass3_source: v?.item.pass3_source ?? null, evidence_tier: v?.item.evidence_tier ?? null }
      : { layer: r?.layer ?? null, source: r?.source ?? null, codes: r?.codes ?? [] };
    links.push({ ...s, increment, ...summary });
  }
  return { schema_version: W.MERGED_SCHEMA_VERSION, kind: 'superseded', run, count: links.length, links };
};

/**
 * 쓸 파일 전부(본 실행과 같은 이름·순서 + superseded_links.json, manifest는 맨 끝).
 * 시각은 manifest의 generated_at 하나뿐이다
 */
export const incFiles = ({ run, merged, pass2Docs, report, carry, idx, baseLinks = null, baseJson, groups = [], p3fLastRound, checkReport, inputs = {}, gates = [], generatedAt }) => {
  const files = W.mergedFiles({ run, merged, pass2Docs, report });
  files['superseded_links.json'] = W.jsonText(supersededLinksDoc({ run, increment: carry.increment, carry, idx, baseLinks }));
  const incNo = Number(/^inc_(\d+)$/.exec(carry.increment ?? '')?.[1]);
  if (!Number.isInteger(incNo)) throw new Error(`carry.json의 increment(${carry.increment})에서 증분 번호를 읽지 못했다`);
  files['manifest.json'] = W.jsonText({
    schema_version: W.MERGED_SCHEMA_VERSION, kind: 'manifest', run, generated_at: generatedAt,
    increment: carry.increment, increment_no: incNo,
    base: { increment_no: baseJson.base_increment, commit: baseJson.base_commit, manifest_sha256: baseJson.manifest_sha256 },
    carry_counts: carry.counts,
    groups,
    p3f_last_round: p3fLastRound,
    check_report: checkReport,
    inputs,
    gates: gates.map((g) => g.msg),
    files: Object.fromEntries(Object.entries(files).map(([n, t]) => [n, sha256(t)])),
  });
  return files;
};

// ---------------------------------------------------------------------------
// 보고서

const mechLine = (m) => (m ? [
  `되살림 뒤처리 근거 ${m.revive.evidence}·사슬 ${m.revive.chain}`,
  `철회 사슬 prev 뺌 ${m.chain.pruned}·initial ${m.chain.to_initial}·standalone ${m.chain.to_standalone}·이음 ${m.chain.bridged}·대기열 ${m.chain.queued}`,
  `분할 철회 근거 있음 ${m.split.covered}·옮김 ${m.split.moved}·대기열 ${m.split.queued}`,
  `같은 줄 ${m.dedupe}·인용 후보 ${m.cited}·tier ${m.tier}·P3F 뺀 줄 ${m.p3f_drop ?? 0}·standalone→initial ${m.pointed_standalone ?? 0}`,
].join(' / ') : '없음');

/** 집계(build·write 보고서와 화면이 같이 쓴다) */
export const incSummary = (res) => {
  const all = [...res.states.values()];
  const judged = all.filter((s) => s.origin === 'JUDGE');
  const baseChanges = baseChangesOf(res);
  const queueAll = Object.entries(res.queues).flatMap(([r, q]) => q.map((x) => ({ ...x, round: Number(r) })));
  const conflicts = [];
  for (const j of res.carry.judge) {
    if (!j.base_conflict?.length) continue;
    const st = res.states.get(j.link_id);
    if (!st) { conflicts.push({ link_id: j.link_id, types: j.base_conflict.map((c) => c.type), side: '판정 없음', layer: null, source: null }); continue; }
    conflicts.push({ link_id: j.link_id, types: j.base_conflict.map((c) => c.type), side: baseConflictSide(j.base_conflict, st, res.merges) === 'same' ? '바닥과 같은 쪽' : '바닥과 다른 쪽', layer: st.layer, source: st.source, verdict: st.verdict });
  }
  return {
    records: all.length,
    by_origin: tally(all, (s) => s.origin ?? 'P3F_SPLIT'),
    lift: res.lift,
    judge_skipped: res.judgeSkipped,
    judged_layer: tally(judged, (s) => s.layer),
    judged_verdict: tally(judged, (s) => s.verdict),
    verdict: tally(all, (s) => s.verdict),
    key_changed: res.keyChanged,
    key_queue: res.keyQueue,
    prev_remap: res.prevRemap,
    text_remap: res.textRemap,
    mechanical: res.mech,
    p3f: Object.fromEntries((res.rounds ?? []).map((r) => [r, res.stages[`p3f${r}`]])),
    overrides: Object.fromEntries(Object.entries(res.stages).filter(([k]) => k.startsWith('override')).map(([k, v]) => [k, v.applied])),
    queue: tally(queueAll, (q) => q.kind),
    queue_next: res.queueNext?.length ?? null,
    base_only_queue: tally(res.baseOnly, (q) => q.kind),
    baseOnlyItems: res.baseOnly,
    base_changes: baseChanges,
    base_conflicts: conflicts,
    warnings: tally(res.warnings, (w) => w.code),
    queueAll,
  };
};

export const incReportMarkdown = ({ s, carry, extra = {} }) => {
  const tbl = (obj) => Object.entries(obj ?? {}).sort((a, b) => b[1] - a[1] || cmpStr(a[0], b[0])).map(([k, v]) => `| ${k} | ${v} |`).join('\n') || '| (없음) | 0 |';
  const lines = [
    `# Pass 3 증분 반영 보고서 (${carry.run}, ${carry.increment})`, '',
    '## 가르기', '', ...summaryLines(carry).map((l) => `- ${l}`), '',
    '## 상태', '',
    `- 바닥 확정본 ${s.lift.BASE.verified} · 바닥 철회 ${s.lift.BASE.retracted} · 이어받기 ${s.lift.INHERIT} · 새로 판정 ${s.lift.JUDGE}${s.judge_skipped ? ` (새로 판정 건너뜀 ${s.judge_skipped}, --without-judged)` : ''} · 바닥 미검증(상태 아님) ${s.lift.BASE.unvalidated_skipped}`,
    `- 종류별: ${Object.entries(s.lift.by_kind).map(([k, v]) => `${k} ${v}`).join(' · ')}`,
    `- 지금 상태 ${s.records}: ${Object.entries(s.by_origin).map(([k, v]) => `${k} ${v}`).join(' · ')}`, '',
    '## 새로 판정 기록', '', '| 맨 위 층 | 수 |', '|---|---|', tbl(s.judged_layer), '', '| 판정 | 수 |', '|---|---|', tbl(s.judged_verdict), '',
    '## 키 치환', '',
    `- 바뀐 기록 ${s.key_changed.length}: ${Object.entries(tally(s.key_changed, (x) => x.origin)).map(([k, v]) => `${k} ${v}`).join(' · ') || '없음'}`,
    ...s.key_changed.map((x) => `  - ${x.link_id} (${x.origin}) ${x.pair_key_from} → ${x.pair_key_to}`),
    `- 키 치환 대기열 ${s.key_queue.length}`,
    ...s.key_queue.map((q) => `  - [${q.kind}] ${q.link_ids.join(', ')} — ${q.note}`),
    `- 대체된 앞 기록 옮김(prev_remap) ${s.prev_remap.length}`,
    `- 설명 글의 대체된 번호 옮김(rationale_remap): 이어받기 ${s.text_remap.INHERIT.records}건(언급 ${s.text_remap.INHERIT.mentions}, 옮김만 있는 기록 ${s.text_remap.INHERIT.remap_only}) · 짝 없는 번호가 남은 이어받기 ${s.text_remap.INHERIT.stale_records}건(대기열 inherit_stale_ref) · 바닥 ${s.text_remap.BASE.records}건(언급 ${s.text_remap.BASE.mentions}) · 짝 없는 번호가 남은 바닥 ${s.text_remap.BASE.stale_records}건(대기열 superseded_ref)`, '',
    '## 기계 정리', '',
    ...Object.entries(s.mechanical).map(([k, m]) => `- ${k === 'round1' ? '1회(키 치환·덮어쓰기 1단계 뒤)' : `P3F ${k.slice(3)}회차 뒤`}: ${mechLine(m)}`), '',
    '## P3F', '',
    ...(Object.keys(s.p3f).length ? Object.entries(s.p3f).map(([r, v]) => `- ${r}회차: 입힘 ${v.applied} · 나눔 ${v.split}`) : ['- 돌린 회차 없음']),
    `- 덮어쓰기: ${Object.entries(s.overrides).map(([k, v]) => `${k} ${v}`).join(' · ') || '없음'}`,
    `- 다음 대기열 ${s.queue_next ?? '(없음)'}`, '',
    '## 바닥·이어받기 상태의 변화', '',
    `- ${s.base_changes.length}건: ${Object.entries(tally(s.base_changes, (x) => `${x.origin}:${x.steps.join('+') || '(행동 없음)'}`)).map(([k, v]) => `${k} ${v}`).join(' · ') || '없음'}`,
    ...s.base_changes.map((x) => `  - ${x.link_id} (${x.origin}) 단계 ${x.steps.join('·') || '없음'} · 칸 ${x.fields.join('·')}`), '',
    '## 버린 바닥 전용 대기열', '', '| 종류 | 수 |', '|---|---|', tbl(s.base_only_queue), '',
    ...s.baseOnlyItems.map((q) => `- [${q.kind}] ${q.link_ids.join(', ')} — ${q.note}`), '',
    '## 대기열(남긴 것)', '', '| 종류 | 수 |', '|---|---|', tbl(s.queue), '',
    ...s.queueAll.map((q) => `- [${q.kind} · ${q.round}회차] ${q.link_ids.join(', ')} — ${q.note}`), '',
    '## 바닥과 부딪힌 기록', '',
    ...(s.base_conflicts.length ? s.base_conflicts.map((c) => `- ${c.link_id} (${c.types.join('·')}): ${c.side}${c.layer ? `, 정한 층 ${c.layer}(${c.source}), 판정 ${c.verdict}` : ''}`) : ['- 없음']), '',
    '## 파생 칸이 달라진 바닥 기록', '',
    ...(extra.derivedDiffs ? [`- ${extra.derivedDiffs.length}건`, ...extra.derivedDiffs.map((d) => `  - ${d.link_id} ${d.key}`)] : ['- (계산하지 않음)']), '',
    '## 옮기거나 버린 예외', '',
    ...(extra.exceptions ? [`- 옮김 ${extra.exceptions.moved.length} · 버림 ${extra.exceptions.dropped.length}`, ...extra.exceptions.moved.map((x) => `  - 옮김 [${x.code}] ${x.from.join(', ')} → ${x.to.join(', ')}`), ...extra.exceptions.dropped.map((x) => `  - 버림 [${x.code}] ${x.link_ids.join(', ')} — ${x.why}`)] : ['- (check·write에서 계산)']), '',
    '## 경고', '', '| 코드 | 수 |', '|---|---|', tbl(s.warnings), '',
    ...(extra.gates ? ['## 관문', '', ...extra.gates.map((g) => `- ${g.ok ? '통과' : '막힘'}: ${g.msg}`), ''] : []),
    ...(extra.mergedLines ? ['## 확정본', '', ...extra.mergedLines, ''] : []),
  ];
  return lines.join('\n');
};

// ---------------------------------------------------------------------------
// 파일에서 읽어 돌리기

/** 모든 명령의 첫머리: 바닥 검사, 증분 실행인지, carry.json이 낡지 않았는지 */
export const openRun = (run) => {
  const { base: baseJson, dir } = baseCheck(run);
  const I = incPaths(run);
  const plan = readJsonIfExists(I.plan);
  if (!plan?.increment) throw new Error(`${relPath(I.plan)}에 increment가 없다: 증분 실행이 아니다`);
  const carry = readJsonIfExists(I.carry);
  if (!carry) throw new Error(`${relPath(I.carry)}이 없다`);
  const stale = staleInputs(carry.inputs);
  if (stale.length) throw new Error(`carry.json이 낡았다(입력 해시가 지금 파일과 다르다): ${stale.join(', ')}. 가르기를 다시 하면 묶음 해시가 바뀌어 돌고 있는 판정이 무효가 되므로 먼저 까닭을 확인한다`);
  return { run, baseJson, dir, plan, carry };
};

/** 판정 층(회차군이 없으면 빈 것) */
const loadLayersOf = (run) => (fs.existsSync(gpaths(run).groupsDir) ? loadLayers(run) : new Map());

/** 파일에서 읽어 차례를 돈다 */
export const incPipeline = (opened, { until = null, withoutJudged = false, base = loadBaseAll(opened.dir) } = {}) => {
  const { run, carry } = opened;
  const idx = baseIndexOf(base);
  const ctx = makeCtx();
  const R = rpaths(run);
  const overrides = readJsonIfExists(R.overrides)?.entries ?? [];
  const res = incPipelineCore({
    base, idx, carry, ctx,
    entries: withoutJudged ? null : loadLayersOf(run),
    names: namesOf(run),
    merges: currentMerges(),
    overrides,
    firstRound: firstRoundOf(base.manifest),
    until,
    followupResultsOf: (n) => followupResults(R.root, n),
    hasPlan: (n) => fs.existsSync(fuPaths(R.root).plan(n)),
  });
  res.base = base;
  res.idx = idx;
  return res;
};

const derivers = (ctx) => W.makeDerivers({ store: ctx.store, timeline: loadInputs().timeline, releaseDates: W.loadReleaseDates(), bundleOf: W.bundleLoader() });

/** 본 실행 파일(예외·덮어쓰기)을 읽고 바닥 manifest의 입력 해시와 견준다 */
const mainInputOf = (manifest, p) => {
  const rel = relPath(p);
  const want = manifest?.inputs?.[rel];
  if (!fs.existsSync(p)) { if (want) throw new Error(`${rel}이 없다(바닥 manifest에는 있다)`); return null; }
  const text = fs.readFileSync(p, 'utf8');
  if (want && sha256(text) !== want) throw new Error(`${rel}의 해시가 바닥 manifest의 입력과 다르다(본 실행 파일은 고치지 않는다)`);
  return JSON.parse(text);
};

/** 검사(지시서 6절): checkStates(본 실행 예외 옮김 + 증분 예외) + 증분 검사 */
export const runChecks = (res, run, { checkStates }) => {
  const R = rpaths(run);
  const Rm = rpaths('main');
  const mainEx = mainInputOf(res.base.manifest, Rm.checkExceptions)?.entries ?? [];
  const mainOv = mainInputOf(res.base.manifest, Rm.overrides)?.entries ?? [];
  const exceptions = remapExceptions(mainEx, res.carry.superseded);
  const incEx = readJsonIfExists(R.checkExceptions)?.entries ?? [];
  const pass2 = res.ctx.origByKind;
  const inc = incChecks({ res, idx: res.idx, pass2, carry: res.carry });
  // 본 실행 덮어쓰기가 손댄 바닥 기록은 본 실행 검사처럼 상향(UPGRADE) 검사에서 뺀다(대체된 번호는 이어받은 번호로)
  const supBy = new Map(res.carry.superseded.map((x) => [x.link_id, x.inherited_by ?? null]));
  const mainOvIds = mainOv.map((e) => (supBy.has(e.link_id) ? supBy.get(e.link_id) : e.link_id)).filter(Boolean).map((link_id) => ({ link_id }));
  const out = checkStates({ ...res, overrides: [...res.overrides, ...mainOvIds] }, {
    exceptionEntries: [...exceptions.entries, ...incEx],
    mechanicalRound: (states) => mechanicalRound(states, res.ctx, res.origOf, res.merges, { final: true, last: true }),
  });
  return { errors: [...inc.errors, ...out.errors], warnings: [...inc.warnings, ...out.warnings], unusedExceptions: out.unusedExceptions, exceptions, info: inc.info };
};

const checkReportOf = (chk, checkReportMarkdown) => `${checkReportMarkdown(chk, new Date().toISOString())}\n## 증분 검사 정보\n\n- 건드리지 않은 바닥 상태 ${chk.info.untouched_base} · 근거 인용 검사를 받은 살아 있는 바닥 상태 ${chk.info.live_base_quote_checked}\n- 본 실행 예외 옮김 ${chk.exceptions.moved.length} · 버림 ${chk.exceptions.dropped.length}\n${chk.exceptions.moved.map((x) => `  - 옮김 [${x.code}] ${x.from.join(', ')} → ${x.to.join(', ')}`).join('\n')}\n${chk.exceptions.dropped.map((x) => `  - 버림 [${x.code}] ${x.link_ids.join(', ')} — ${x.why}`).join('\n')}\n`;

// ---------------------------------------------------------------------------

const argValue = (args, name) => {
  const a = args.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : null;
};
const secs = (t0) => `${((Date.now() - t0) / 1000).toFixed(1)}초`;

const doRoundtrip = (opened, tag, base = loadBaseAll(opened.dir)) => {
  const idx = baseIndexOf(base);
  const r = roundtripCheck({ base, idx, baseFiles: readBaseFiles(opened.dir) });
  if (!r.ok) {
    for (const d of r.diffs) console.log(`[${tag}] 왕복 다름: ${d.file} ${d.link_id ?? '-'} ${d.field}`);
    throw new Error(`왕복 확인 실패: 바닥 상태 ${r.states}건을 다시 쓴 파일이 바닥과 다르다(${r.diffs.length}곳)`);
  }
  console.log(`[${tag}] 왕복 확인 통과: 바닥 상태 ${r.states}건 → ${ROUNDTRIP_FILES.length}개 파일이 바닥과 바이트까지 같다`);
  return r;
};

const printSummary = (tag, s) => {
  console.log(`[${tag}] 상태: 바닥 확정본 ${s.lift.BASE.verified} · 바닥 철회 ${s.lift.BASE.retracted} · 이어받기 ${s.lift.INHERIT} · 새로 판정 ${s.lift.JUDGE}${s.judge_skipped ? `(건너뜀 ${s.judge_skipped})` : ''} · 바닥 미검증(상태 아님) ${s.lift.BASE.unvalidated_skipped}`);
  console.log(`[${tag}]   종류별 ${JSON.stringify(s.lift.by_kind)}`);
  console.log(`[${tag}] 키 치환: 바뀐 기록 ${s.key_changed.length} ${JSON.stringify(tally(s.key_changed, (x) => x.origin))} ${s.key_changed.map((x) => x.link_id).join(', ')}`);
  for (const q of s.key_queue) console.log(`[${tag}]   키 치환 대기열 [${q.kind}] ${q.link_ids.join(', ')}`);
  console.log(`[${tag}] 대체된 앞 기록 옮김 ${s.prev_remap.length}`);
  console.log(`[${tag}] 설명 글 번호 옮김: 이어받기 ${s.text_remap.INHERIT.records}건(언급 ${s.text_remap.INHERIT.mentions}, 옮김만 ${s.text_remap.INHERIT.remap_only}), 짝 없는 번호 이어받기 ${s.text_remap.INHERIT.stale_records}건 · 바닥 ${s.text_remap.BASE.records}건(언급 ${s.text_remap.BASE.mentions}), 짝 없는 번호 바닥 ${s.text_remap.BASE.stale_records}건`);
  for (const q of s.queueAll.filter((x) => ['inherit_stale_ref', 'superseded_ref', 'superseded_prev'].includes(x.kind))) console.log(`[${tag}]   대기열 [${q.kind}] ${q.link_ids.join(', ')} — ${q.note}`);
  for (const [k, m] of Object.entries(s.mechanical)) console.log(`[${tag}] 기계 정리 ${k}: ${mechLine(m)}`);
  console.log(`[${tag}] P3F ${JSON.stringify(s.p3f)}, 덮어쓰기 ${JSON.stringify(s.overrides)}, 다음 대기열 ${s.queue_next}`);
  console.log(`[${tag}] 바닥·이어받기 상태 변화 ${s.base_changes.length}건`);
  for (const x of s.base_changes) console.log(`[${tag}]   ${x.link_id} (${x.origin}) 단계 ${x.steps.join('·') || '없음'} 칸 ${x.fields.join('·')}`);
  console.log(`[${tag}] 남긴 대기열 ${JSON.stringify(s.queue)}, 버린 바닥 전용 대기열 ${JSON.stringify(s.base_only_queue)}`);
  for (const q of s.baseOnlyItems.slice(0, 30)) console.log(`[${tag}]   버림 [${q.kind}] ${q.link_ids.join(', ')} — ${q.note}`);
  console.log(`[${tag}] 경고 ${JSON.stringify(s.warnings)}`);
};

const main = async () => {
  const [cmd, ...args] = process.argv.slice(2);
  const run = argValue(args, 'run');
  if (!run || !RUN_RE.test(run)) throw new Error('--run=<실행 이름>이 필요하다(예: --run=inc3)');
  if (run === 'main') throw new Error('증분 반영은 --run=main에 쓰지 않는다');
  const t0 = Date.now();
  const opened = openRun(run);
  const R = rpaths(run);
  const dry = args.includes('--dry');

  if (cmd === 'roundtrip') {
    doRoundtrip(opened, 'roundtrip');
    console.log(`[roundtrip] (${secs(t0)})`);
    return;
  }
  if (cmd === 'build') {
    const withoutJudged = args.includes('--without-judged');
    const base = loadBaseAll(opened.dir);
    doRoundtrip(opened, 'build', base);
    const res = incPipeline(opened, { withoutJudged, base });
    if (withoutJudged) console.log(`[build] --without-judged: 새로 판정 ${res.judgeSkipped}건을 건너뛰었다`);
    const s = incSummary(res);
    printSummary('build', s);
    const derive = derivers(res.ctx);
    const bad = W.verifyDerivers({ D: [...res.ctx.origByKind.D.values()], C: [...res.ctx.origByKind.C.values()], B: [...res.ctx.origByKind.B.values()] }, derive);
    if (bad.length) throw new Error(`파생 칸 다시 계산이 지금 Pass 2 원 값과 다르다 ${bad.length}건: ${JSON.stringify(bad.slice(0, 5))}`);
    const derivedDiffs = baseDerivedDiffs({ states: res.states, idx: res.idx, origOf: res.origOf, derive });
    console.log(`[build] 파생 칸이 달라진 바닥 기록 ${new Set(derivedDiffs.map((d) => d.link_id)).size}건(칸 ${derivedDiffs.length})${derivedDiffs.length ? `: ${derivedDiffs.slice(0, 10).map((d) => `${d.link_id}.${d.key}`).join(', ')}` : ''}`);
    if (dry) { console.log(`[build] --dry: 쓰지 않음 (${secs(t0)})`); return; }
    const generated_at = new Date().toISOString();
    const strip = ({ candidates, ...rest }) => rest;
    const { queueAll, baseOnlyItems, ...summary } = s;
    await writeJsonAtomic(R.state, { schema_version: REFLECT_STATE_SCHEMA_VERSION, kind: INC_REFLECT_SCHEMA_VERSION, run, generated_at, without_judged: withoutJudged, summary, records: [...res.states.values()].map(strip) });
    await writeJsonAtomic(R.queue, { schema_version: REFLECT_STATE_SCHEMA_VERSION, kind: INC_REFLECT_SCHEMA_VERSION, run, generated_at, first_round: res.firstRound, next_round: res.nextRound, queue: queueAll, queue_next: res.queueNext, base_only_queue: res.baseOnly, warnings: res.warnings });
    fs.writeFileSync(R.report, incReportMarkdown({ s, carry: res.carry, extra: { derivedDiffs } }));
    console.log(`[build] → ${relPath(R.state)}, ${relPath(R.queue)}, ${relPath(R.report)} (${secs(t0)})`);
    return;
  }
  if (cmd === 'followups') {
    const base = loadBaseAll(opened.dir);
    const first = firstRoundOf(base.manifest);
    const round = Number(argValue(args, 'round') ?? first);
    if (!Number.isInteger(round) || round < first) throw new Error(`증분 P3F 회차는 ${first}부터다(본 실행에서 이어 매긴다)`);
    const res = incPipeline(opened, { until: `p3f${round}` });
    const sent = Array.from({ length: round - first }, (_, i) => readJsonIfExists(fuFile(R.root, first + i)));
    const out = collectIncRound({ res, round, manual: readJsonIfExists(manualFile(R.root, round)), sent });
    const byKind = tally(out.items, (x) => x.kind);
    const outPath = fuFile(R.root, round);
    await writeJsonAtomic(outPath, {
      schema_version: 'pass3-reflect-followups-0.1.0', run, round, generated_at: new Date().toISOString(),
      note: round === first ? '증분 반영: 키 치환·덮어쓰기 1단계·기계 정리 1회 뒤 상태 기준. base_sha는 그 상태(p3f<n>_sha). 결정 훑기는 새로 판정한 기록이 든 항목만. 같은 기록을 건드리는 항목은 한 과제로 묶음' : `증분 반영: P3F ${round - 1}회차 입힘·기계 정리 뒤 상태 기준. base_sha는 그 상태(p3f${round}_sha). 결정 훑기는 새로 판정한 기록이 든 항목만`,
      counts: { items: out.items.length, tasks: out.tasks.length, records: new Set(out.tasks.flatMap((t) => t.link_ids)).size, by_kind: byKind, scan_dropped_no_judged: out.scan_dropped },
      tasks: out.tasks, line_only: out.line_only,
    });
    console.log(`[followups] ${round}회차 항목 ${out.items.length}, 과제 ${out.tasks.length} ${JSON.stringify(byKind)} (새로 판정 기록이 없어 뺀 훑기 항목 ${out.scan_dropped})`);
    console.log(`[followups] → ${relPath(outPath)} (${secs(t0)})`);
    return;
  }
  if (cmd === 'followup-input') {
    const round = Number(argValue(args, 'round'));
    if (!Number.isInteger(round)) throw new Error('--round=N이 필요하다');
    const fuPath = fuFile(R.root, round);
    const fu = readJsonIfExists(fuPath);
    if (!fu) throw new Error(`${path.basename(fuPath)}이 없다(followups --round=${round} 먼저)`);
    const res = incPipeline(opened, { until: `p3f${round}` });
    const plan = await buildFollowupInput({ root: R.root, run, round, res, tasks: fu.tasks, names: namesOf(run), keep: Number(argValue(args, 'keep') ?? 0) });
    const n = plan.bundles.reduce((m, b) => m + b.items, 0);
    console.log(`[followup-input] ${round}회차 묶음 ${plan.bundles.length}개, 기록 ${n} (${secs(t0)})`);
    return;
  }
  if (cmd === 'followup-validate') {
    const ids = args.filter((x) => !x.startsWith('--'));
    if (!ids.length) throw new Error('묶음 ID를 적는다');
    const ctx = makeCtx();
    let bad = 0;
    for (const id of ids) {
      const r = runValidateFollowup(R.root, id, ctx);
      if (r.status === 'missing') { console.log(`[${id}] 출력 없음`); bad += 1; continue; }
      console.log(`[${id}] ${r.status.toUpperCase()} 오류 ${r.errors.length}, 경고 ${r.warnings.length}${r.counts ? ` ${JSON.stringify(r.counts)}` : ''}`);
      for (const e of r.errors) console.log(`  오류 ${e.code} ${e.where}: ${e.msg}`);
      for (const w of r.warnings) console.log(`  경고 ${w.code} ${w.where}: ${w.msg}`);
      if (r.status !== 'pass') bad += 1;
    }
    if (bad) process.exitCode = 1;
    return;
  }
  if (cmd === 'followup-status') {
    const round = Number(argValue(args, 'round'));
    const rows = followupStatus(R.root, round);
    if (!rows) throw new Error(`${round}회차 계획이 없다`);
    for (const r of rows) console.log(`[${r.state}] ${r.bundle_id} ${r.items}건 ${r.kinds.join('+')}${r.counts ? ` ${JSON.stringify(r.counts)}` : ''}`);
    console.log(`[followup-status] ${round}회차 ${rows.length}묶음: ${JSON.stringify(tally(rows, (r) => r.state))}`);
    return;
  }
  if (cmd === 'revive-audit-input' || cmd === 'revive-audit-status' || cmd === 'revive-audit-check') {
    const A = await import('./pass3-reflect-audit.mjs');
    if (cmd === 'revive-audit-input') {
      const key = await A.buildReviveAudit({ run, res: incPipeline(opened), reflectRoot: R.root });
      for (const b of key.bundles) console.log(`[revive-audit-input] ${b.bundle_id}: 카드 ${b.cards}`);
      console.log(`[revive-audit-input] 되살린 기록 ${key.entries.length}장 → ${relPath(path.join(R.root, 'audit_key_revive.json'))}`);
      return;
    }
    if (cmd === 'revive-audit-status') {
      const rows = A.reviveAuditStatus({ run, reflectRoot: R.root });
      for (const b of rows) console.log(`[${b.tag}] ${b.bundle_id}`);
      console.log(`[revive-audit-status] done ${rows.filter((b) => b.tag === 'done').length}/${rows.length}`);
      return;
    }
    const r = A.reviveAuditCheck({ run, reflectRoot: R.root });
    if (r.status === 'incomplete') { console.log(`[revive-audit-check] 감사가 끝나지 않은 묶음 ${r.notDone.join(', ')}`); process.exitCode = 1; return; }
    console.log(`[revive-audit-check] 카드 ${r.audited}장, 갈림 ${r.disagreements.length}건 → ${relPath(r.out)}`);
    return;
  }
  if (cmd === 'check') {
    if (args.includes('--without-judged')) throw new Error('check는 --without-judged를 받지 않는다');
    const C = await import('./pass3-reflect-check.mjs');
    const res = incPipeline(opened);
    const chk = runChecks(res, run, C);
    fs.mkdirSync(R.root, { recursive: true });
    fs.writeFileSync(R.checkReport, checkReportOf(chk, C.checkReportMarkdown));
    console.log(`[check] ${chk.errors.length ? '실패' : '통과'}: 오류 ${chk.errors.length} ${JSON.stringify(tally(chk.errors, (x) => x.code))}, 경고 ${chk.warnings.length}, 쓰지 않은 예외 ${chk.unusedExceptions.length}, 본 실행 예외 옮김 ${chk.exceptions.moved.length}·버림 ${chk.exceptions.dropped.length}`);
    console.log(`[check] → ${relPath(R.checkReport)} (${secs(t0)})`);
    if (chk.errors.length) process.exitCode = 1;
    return;
  }
  if (cmd === 'write') {
    if (args.includes('--without-judged')) throw new Error('write는 --without-judged를 받지 않는다');
    const C = await import('./pass3-reflect-check.mjs');
    const A = await import('./pass3-reflect-audit.mjs');
    const gates = [];
    // 관문 1: 왕복 확인(실패하면 여기서 멈춘다)
    const base = loadBaseAll(opened.dir);
    const rt = doRoundtrip(opened, 'write', base);
    gates.push({ ok: rt.ok, msg: `왕복 확인 통과(바닥 상태 ${rt.states})` });
    // 관문 2: 판정 층이 다 찼다(새로 판정 목록 = 층 기록은 상태 올리기에서, 계획 도장은 loadLayers에서 본다. 둘 중 하나라도 어긋나면 멈춘다)
    const res = incPipeline(opened, { base });
    const groupDocs = listGroups(gpaths(run));
    const groups = groupDocs.map((g) => g.group).sort((a, b) => a - b);
    const g2 = judgeLayerGate({ G: gpaths(run), groups: groupDocs, carry: res.carry, judged: res.lift.JUDGE });
    for (const l of g2.lines) console.log(`[write]   ${l}`);
    gates.push(g2);
    // 관문 3: P3F
    gates.push(p3fGate({ res, statusOf: (r) => followupStatus(R.root, r) }));
    // 관문 4: check
    const chk = runChecks(res, run, C);
    gates.push({ ok: chk.errors.length === 0, msg: `check 오류 ${chk.errors.length}, 경고 ${chk.warnings.length}` });
    // 관문 5: 되살림 감사
    gates.push(reviveGate({ states: res.states, revivedByP3f: A.revivedByP3f, gate: () => W.reviveAuditGate({ run, reflectRoot: R.root, reviveAuditCheck: A.reviveAuditCheck }) }));
    for (const g of gates) console.log(`[write] ${g.ok ? '통과' : '막힘'}: ${g.msg}`);
    // 확정본(파생 칸 다시 계산은 먼저 지금 Pass 2 전수로 맞는지 본다)
    const docs = W.loadPass2();
    const pass2 = { D: docs.D.records, C: docs.C.records, B: docs.B.records };
    const derive = derivers(res.ctx);
    const bad = W.verifyDerivers(pass2, derive);
    if (bad.length) throw new Error(`파생 칸 다시 계산이 Pass 2 원 값과 다르다 ${bad.length}건: ${JSON.stringify(bad.slice(0, 5))}`);
    const merged = buildIncMerged({ states: res.states, pass2, derive, baseItems: res.idx });
    const mergedLines = [...W.writeSummaryLines(merged), `- 바닥 항목 그대로 ${merged.copied.verified}(철회 ${merged.copied.retracted}) · 파생 칸이 달라진 바닥 기록 ${new Set(merged.derivedDiffs.map((d) => d.link_id)).size}`];
    for (const l of mergedLines) console.log(`[write] ${l}`);
    const s = incSummary(res);
    const report = incReportMarkdown({ s, carry: res.carry, extra: { derivedDiffs: merged.derivedDiffs, exceptions: chk.exceptions, gates, mergedLines } });
    const shaOf = (p) => (fs.existsSync(p) ? sha256(fs.readFileSync(p)) : null);
    const I = incPaths(run);
    const Rm = rpaths('main');
    const inputFiles = [I.carry, I.base, I.plan, ...MERGES_FILES, R.overrides, Rm.checkExceptions, Rm.overrides, R.checkExceptions, path.join(R.root, 'audit_key_revive.json'), path.join(R.root, 'audit_revive_resolved.json')];
    const files = incFiles({
      run, merged, pass2Docs: docs, report, carry: res.carry, idx: res.idx, baseLinks: res.base.supersededLinks,
      baseJson: opened.baseJson, groups,
      p3fLastRound: res.lastRound ?? Number(res.base.manifest?.p3f_last_round ?? P3F_LAST_ROUND),
      checkReport: relPath(R.checkReport),
      inputs: { ...Object.fromEntries(Object.entries(W.PASS2_FILES).map(([k, P]) => [relPath(P.path), docs[k].sha256])), ...Object.fromEntries(inputFiles.map((p) => [relPath(p), shaOf(p)])) },
      gates, generatedAt: new Date().toISOString(),
    });
    if (dry) { console.log(`[write] --dry: 쓰지 않음 (${secs(t0)})`); return; }
    const dir = W.mergedDirOf('main');
    const r = commitWrite({ gates, files, dir });
    if (!r.written) { console.log('[write] 관문을 통과하지 못해 쓰지 않는다'); process.exitCode = 1; return; }
    fs.writeFileSync(R.checkReport, checkReportOf(chk, C.checkReportMarkdown));
    console.log(`[write] → ${relPath(dir)}/ (${Object.keys(files).length}개 파일), 검사 보고서 ${relPath(R.checkReport)} (${secs(t0)})`);
    return;
  }
  throw new Error('명령: roundtrip | build [--without-judged] [--dry] | followups [--round=N] | followup-input --round=N | followup-validate <ID>… | followup-status --round=N | revive-audit-input | revive-audit-status | revive-audit-check | check | write [--dry] (모두 --run=inc<N>)');
};

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((e) => {
    console.error(`[pass3-inc-reflect] ${e.message}`);
    process.exitCode = 1;
  });
}
