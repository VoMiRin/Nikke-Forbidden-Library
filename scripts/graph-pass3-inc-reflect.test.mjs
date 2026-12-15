// Pass 3 증분 도구 2 시험(지시서 GRAPH_RAG_PASS3_INC_TOOL2.md 8절): 작은 가짜 자료로 왕복 확인·상태 올리기·차례·P3F·증분 검사·쓰기
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  baseIndexOf,
  buildIncMerged,
  collectIncRound,
  commitWrite,
  emitItems,
  filterTouched,
  firstRoundOf,
  incChecks,
  incFiles,
  incPipelineCore,
  isTouched,
  judgeLayerGate,
  liftAllBase,
  liftVerified,
  originSha,
  remapExceptions,
  remapRationale,
  supersededIdRe,
  reviveGate,
  roundtripCheck,
  supersededLinksDoc,
} from './graph/pass3-inc-reflect.mjs';
import * as W from './graph/pass3-reflect-write.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const J = (x) => JSON.stringify(x);

// ---------------------------------------------------------------------------
// 가짜 자료: 장면 s1·s2·s3(줄 n = "s:n"), 엔티티 a·b·c

const SCENES = ['s1', 's2', 's3'];
const store = {
  scenes: new Map(SCENES.map((s) => [s, {}])),
  sceneOrder: new Map(SCENES.map((s, i) => [s, i])),
  has: (s) => SCENES.includes(s),
  lines: (s) => (SCENES.includes(s) ? ['', ...Array.from({ length: 60 }, (_, i) => `${s}:${i + 1}`)] : null),
  meta: (s) => ({ title_id: `t_${s}`, sub_title: null, index_in_title: 0 }),
};
const ent = (id) => ({ ref: 'entity', entity_id: id, name: id, entity_type: 'character' });
const ev = (s, n) => ({ scene_id: s, line_start: n, line_end: n, quote: `${s}:${n}` });
const NO_MERGES = { id: new Map(), kind: new Map(), term: new Map(), termName: new Map(), lateId: new Map() };

/** Pass 2 D 원 기록(주소 칸 포함) */
const D = (id, { s = 'a', t = 'b', prev = [], line = 1, memo = [`${id}_m`], bundle = 'D1__001', ...over } = {}) => ({
  link_id: id,
  bundle_id: bundle,
  wave: 1,
  unit_id: `${bundle}_u`,
  subject: [ent(s)],
  target: [ent(t)],
  pair_key: [`entity:${s}`, `entity:${t}`].sort().join(' || '),
  bidirectional: false,
  relation_type: 'affinity_or_trust',
  epistemic_status: 'established',
  claimants: [],
  context_scope: 'canon',
  temporal_anchor: 'scene_present',
  anchor: null,
  progression: prev.length ? 'continues' : 'initial',
  prev_link_ids: prev,
  order_basis: prev.length ? 'script' : 'not_applicable',
  memo_ids: memo,
  confidence: '유력한 해석',
  rationale: `상태: ${id} / 선후·근거: s1 L${line}`,
  supporting_evidence: [ev('s1', line)],
  contradicting_evidence: [],
  evidence_scenes: ['s1'],
  ...over,
});
const C = (id, over = {}) => ({ link_id: id, subject: [{ ref: 'lines', scene_id: 's2', line_start: 1, line_end: 1 }], target: [{ ref: 'lines', scene_id: 's2', line_start: 3, line_end: 3 }], roles: { clue: 'subject', reveal: 'target' }, verdict: '같은 대상', confidence: '유력한 해석', rationale: '질문: q / 답: a / 근거: r', supporting_evidence: [ev('s2', 1)], contradicting_evidence: [], evidence_scenes: ['s2'], release_order: [], overlapping_items: [], ...over });
const B = (id, over = {}) => ({ link_id: id, subject: [{ ref: 'lines', scene_id: 's3', line_start: 1, line_end: 1 }], target: [ent('a')], verdict: '정체 후보 있음', confidence: '유력한 해석', rationale: 'r', supporting_evidence: [ev('s3', 1)], contradicting_evidence: [], evidence_scenes: ['s3'], release_order: [], alternatives: [], ...over });
/** 바닥 확정본 기록 */
const V = (rec, over = {}) => ({ ...structuredClone(rec), pass3_status: 'confirmed', pass3_source: 'P3_D__001', evidence_tier: 'EXTRACTED', semantic_validated: true, ...over });
/** 바닥 철회 항목 */
const R = (rec, kind = 'D', over = {}) => ({ link_id: rec.link_id, kind, layer: 'GPT', source: 'P3_D__009', codes: ['WRONG_TARGET'], issues: [{ field: 'target', code: 'WRONG_TARGET' }], history: [], record: structuredClone(rec), ...over });
const doc = (kind, records) => ({ kind, generated_at: 'g', sha256: `sha_${kind}`, records });

/**
 * 바닥과 지금. baseD 등은 바닥 확정본 항목, basePass2는 바닥 때 Pass 2(없으면 확정본·철회에서 만든다), now는 지금 Pass 2
 */
const mkBase = ({ D: bd = [], C: bc = [], B: bb = [], retracted = [], upgrades = [], alternatives = [], pass2 = null, manifest = { run: 'main' } } = {}) => {
  const strip = (x) => Object.fromEntries(Object.entries(x).filter(([k]) => !['pass3_status', 'pass3_source', 'evidence_tier', 'semantic_validated', 'pass3_split_from', 'pass3_inherited_from'].includes(k)));
  const p2 = pass2 ?? {
    D: [...bd.filter((x) => !x.pass3_split_from).map(strip), ...retracted.filter((x) => x.kind === 'D' && !/__s\d+$/.test(x.link_id)).map((x) => x.record)],
    C: [...bc.map(strip), ...retracted.filter((x) => x.kind === 'C').map((x) => x.record)],
    B: [...bb.map(strip), ...retracted.filter((x) => x.kind === 'B').map((x) => x.record)],
  };
  return {
    manifest,
    verified: { D: bd, C: bc, B: bb },
    retracted,
    upgrades,
    alternatives,
    supersededLinks: null,
    pass2Docs: { D: doc('D', p2.D), C: doc('C', p2.C), B: doc('B', p2.B) },
    pass2: p2,
  };
};
const ctxOf = ({ D: d = [], C: c = [], B: b = [] }) => ({ store, origByKind: { D: new Map(d.map((r) => [r.link_id, r])), C: new Map(c.map((r) => [r.link_id, r])), B: new Map(b.map((r) => [r.link_id, r])) } });
const carryOf = (over = {}) => ({ run: 'inc3', increment: 'inc_003', superseded: [], inherit: [], judge: [], rejudge_base: [], key_changed: [], counts: {}, ...over });
/** 새로 판정 층 하나(GPT 합침만, 판정 CONFIRMED) */
const entryOf = (id, kind = 'D', { verdict = 'CONFIRMED', tier = 'EXTRACTED' } = {}) => ({
  r: { link_id: id, kind, bundle_id: `P3I3_${kind}__001`, final_verdict: verdict, additions_applied: [], additions_candidate: [], evidence_additions: [] },
  p1: { evidence_tier: tier, issues: [], proposed: null, upgrade_flags: [] },
  p2: { evidence_tier: tier, issues: [], upgrade_flags: [] },
  layers: [],
});
const run = (w, over = {}) => incPipelineCore({ base: w.base, idx: baseIndexOf(w.base), carry: w.carry, ctx: ctxOf(w.now), entries: 'entries' in w ? w.entries : new Map(), merges: NO_MERGES, ...over });
const fuItem = (id, extra = {}) => ({ link_id: id, task: 'followup', verdict: 'CONFIRMED', evidence_tier: 'EXTRACTED', issues: [], proposed: null, evidence_additions: [], added_contradicting_evidence: [], alternative_candidates: [], upgrade_flags: [], rationale_new: null, split_parts: [], branch_only_reveal: false, ...extra });

/** 기본 세계: 바닥 D 둘(그대로 넘김 하나, 대체되어 이어받는 하나), 바닥 철회 하나, 지금 새 D 둘(이어받기·새로 판정) */
const basicWorld = () => {
  const keep = D('D1__001__001');
  const old = D('D1__001__002', { prev: ['D1__001__001'], line: 2, memo: ['m2'] });
  const dead = D('D1__001__003', { s: 'a', t: 'c', line: 3 });
  const inh = D('DI3__001__001', { prev: ['D1__001__001'], line: 2, memo: ['m2'], bundle: 'DI3__001', rationale: 'Pass 2 새 글' });
  const neu = D('DI3__001__002', { s: 'b', t: 'c', line: 5, bundle: 'DI3__001' });
  const base = mkBase({ D: [V(keep), V(old, { evidence_tier: 'INFERRED', pass3_status: 'fixed', pass3_source: 'P3J1__002' })], retracted: [R(dead)], upgrades: [{ link_id: old.link_id, kind: 'D', layer: 'J', flags: [{ code: 'CONFIDENCE_TOO_LOW', by: 'J' }] }] });
  const carry = carryOf({
    superseded: [{ link_id: old.link_id, kind: 'D', was: 'verified', to: [inh.link_id], inherited_by: inh.link_id }],
    inherit: [{ link_id: inh.link_id, from: old.link_id }],
    judge: [{ link_id: neu.link_id, kind: 'D', reasons: ['new_pair'] }],
  });
  return { keep, old, dead, inh, neu, base, carry, now: { D: [keep, inh, dead, neu] }, entries: new Map([[neu.link_id, entryOf(neu.link_id)]]) };
};

// ---------------------------------------------------------------------------
// 왕복 확인

test('왕복 확인: 바닥 그대로면 통과(기록·칸 순서까지), 상태 올리기에서 칸 하나를 잃으면 실패하고 파일·기록·칸을 댄다', () => {
  const a = D('D1__001__001');
  const b = D('D1__001__002', { line: 2 });
  const split = V(D('D1__001__002__s1', { line: 4, t: 'c' }), { pass3_split_from: 'D1__001__002', pass3_status: 'followup', pass3_source: 'P3F2__001' });
  const dead = D('D1__001__003', { line: 3 });
  const deadSplit = R(D('D1__001__003__s1', { line: 5 }), 'D', { layer: 'P3F', source: 'P3F1__001', history: ['P3F1:split'] });
  const c = C('C1__001__001');
  const bOut = B('B1__001__001', { verdict: '군중·엑스트라' });
  const pending = D('DI3__001__001', { line: 6 });
  const base = mkBase({
    D: [V(a), V(b, { evidence_tier: 'AMBIGUOUS', pass3_status: 'overridden', pass3_source: '결정 9' }), split, { ...pending, pass3_status: 'unvalidated', pass3_source: 'increment_pending', evidence_tier: null, semantic_validated: false }],
    C: [V(c, { pass3_source: 'P3_C__001' })],
    B: [{ ...bOut, pass3_status: 'unvalidated', pass3_source: 'U1', evidence_tier: null, semantic_validated: false }],
    retracted: [R(dead), deadSplit],
    upgrades: [{ link_id: b.link_id, kind: 'D', layer: 'R', flags: [{ code: 'CONFIDENCE_TOO_LOW', by: 'R' }] }],
    alternatives: [{ link_id: c.link_id, kind: 'C', layer: 'GPT', source: 'P3_C__001', candidates: [{ ref: 'x' }] }],
    pass2: { D: [a, b, dead, pending], C: [c], B: [bOut] },
  });
  const idx = baseIndexOf(base);
  // 바닥 글은 바닥 항목에서 직접 만든다(쓰기 함수가 같은 꼴을 내는지 본다)
  const ok = roundtripCheck({ base, idx, baseFiles: {} });
  const files = W.mergedFiles({ run: 'main', merged: buildIncMerged({ states: liftAllBase(base, idx), pass2: base.pass2, pendingOf: (r) => /^DI3__/.test(r.link_id) }), pass2Docs: base.pass2Docs, report: '' });
  const verified = JSON.parse(files['verified_D_relations.json']).relations;
  // 바닥 항목과 칸 순서까지 같다(철회 기록 자리는 빠진다)
  assert.equal(J(verified.filter((x) => x.link_id !== pending.link_id)), J([base.verified.D[0], base.verified.D[1], base.verified.D[2]]));
  assert.equal(J(verified.find((x) => x.link_id === pending.link_id)), J(base.verified.D[3]));
  assert.equal(J(JSON.parse(files['retracted_links.json']).links), J([base.retracted[0], base.retracted[1]]));
  assert.equal(J(JSON.parse(files['upgrade_candidates.json']).links), J(base.upgrades));
  assert.equal(J(JSON.parse(files['alternative_candidates.json']).links), J(base.alternatives));
  assert.equal(J(JSON.parse(files['verified_B_identities.json']).links), J(base.verified.B));
  assert.ok(!ok.ok); // 바닥 글을 안 주면 실패
  const baseFiles = Object.fromEntries(Object.entries(files).filter(([k]) => k !== 'reflect_report.md'));
  const pass = roundtripCheck({ base, idx, baseFiles });
  assert.deepEqual(pass.diffs, []);
  assert.ok(pass.ok);
  // 칸 하나(evidence_tier)를 잃는 상태 올리기
  const lossy = (bs, ix) => { const m = liftAllBase(bs, ix); m.get(b.link_id).evidence_tier = null; return m; };
  const bad = roundtripCheck({ base, idx, baseFiles, lift: lossy });
  assert.equal(bad.ok, false);
  assert.deepEqual(bad.diffs, [{ file: 'verified_D_relations.json', link_id: b.link_id, field: 'evidence_tier' }]);
});

// ---------------------------------------------------------------------------
// 상태 올리기

test('바닥 상태: unvalidated는 상태가 아니다, 대체됨·다시 판정 대상은 빠진다, 대체된 앞 기록은 이어받은 번호로 옮기고 없으면 대기열', () => {
  const w = basicWorld();
  const unv = D('D1__002__001', { line: 7 });
  const rej = C('C1__001__001');
  const gone = D('D1__003__001', { line: 8, memo: ['m8'] });
  const pointGone = D('D1__003__002', { prev: [gone.link_id], line: 9 });
  const pointOld = D('D1__003__003', { prev: [w.old.link_id], line: 10 });
  const base = mkBase({
    D: [...w.base.verified.D, { ...unv, pass3_status: 'unvalidated', pass3_source: 'U1', evidence_tier: null, semantic_validated: false }, V(gone), V(pointGone), V(pointOld)],
    C: [V(rej)],
    retracted: w.base.retracted,
    upgrades: w.base.upgrades,
  });
  const carry = carryOf({
    ...w.carry,
    superseded: [...w.carry.superseded, { link_id: gone.link_id, kind: 'D', was: 'verified', to: [], inherited_by: null }],
    judge: [...w.carry.judge, { link_id: rej.link_id, kind: 'C', reasons: ['changed_orig'] }],
    rejudge_base: [{ link_id: rej.link_id, kind: 'C' }],
  });
  const entries = new Map([...w.entries, [rej.link_id, entryOf(rej.link_id, 'C', { verdict: 'RETRACT' })]]);
  const res = run({ base, carry, now: { D: [...w.now.D, unv, pointGone, pointOld], C: [rej] }, entries });
  assert.equal(res.states.has(unv.link_id), false);
  assert.equal(res.lift.BASE.unvalidated_skipped, 1);
  assert.equal(res.states.has(w.old.link_id), false);
  assert.equal(res.states.has(gone.link_id), false);
  // 다시 판정: 바닥 상태 대신 새로 판정 상태
  assert.equal(res.states.get(rej.link_id).origin, 'JUDGE');
  assert.equal(res.states.get(rej.link_id).verdict, 'RETRACT');
  // 옮김
  const po = res.states.get(pointOld.link_id);
  assert.deepEqual(po.record.prev_link_ids, [w.inh.link_id]);
  assert.deepEqual(po.actions.filter((a) => a.step === 'prev_remap'), [{ step: 'prev_remap', from: w.old.link_id, to: w.inh.link_id }]);
  assert.deepEqual(res.prevRemap.map((x) => x.link_id), [pointOld.link_id]);
  // 이어받은 기록이 없으면 대기열(바닥 전용이어도 버리지 않는다)
  assert.ok(res.queues[9].some((q) => q.kind === 'superseded_prev' && q.link_ids[0] === pointGone.link_id));
  // 철회 상태는 바닥 항목 그대로
  const d = res.states.get(w.dead.link_id);
  assert.equal(d.verdict, 'RETRACT');
  assert.equal(d.layer, 'GPT');
  assert.equal(d.origin, 'BASE');
  // 상향 후보의 층
  const keepSt = res.states.get(w.keep.link_id);
  assert.equal(keepSt.layer, 'BASE');
  assert.equal(keepSt.status, 'confirmed');
});

test('이어받기 상태: 내용은 O, 주소는 n, prev 옮김, 나눈 기록이면 split_from 없음, 쓰기에서 pass3_inherited_from', () => {
  const w = basicWorld();
  // O를 나눈 기록으로 바꾼 세계(무리로 이어받는다)
  const oSplit = D('D1__001__001__s1', { line: 2, memo: ['m2'], prev: ['D1__001__001'] });
  const base = mkBase({ D: [V(w.keep), V(oSplit, { pass3_split_from: 'D1__001__001', pass3_status: 'followup', pass3_source: 'P3F2__003' })], retracted: w.base.retracted, pass2: { D: [w.keep, w.dead].map((x) => structuredClone(x)), C: [], B: [] } });
  const carry = carryOf({ superseded: [{ link_id: oSplit.link_id, kind: 'D', was: 'verified', to: [w.inh.link_id], inherited_by: w.inh.link_id }], inherit: [{ link_id: w.inh.link_id, from: oSplit.link_id }], judge: w.carry.judge });
  const res = run({ ...w, base, carry });
  const st = res.states.get(w.inh.link_id);
  assert.equal(st.origin, 'INHERIT');
  assert.equal(st.inherited_from, oSplit.link_id);
  assert.equal(st.split_from, undefined);
  assert.equal(st.status, 'followup');
  assert.equal(st.source, 'P3F2__003');
  assert.equal(st.record.rationale, oSplit.rationale.replace(oSplit.link_id, w.inh.link_id)); // O의 글(n의 Pass 2 글이 아니다), 글 안의 옛 번호는 새 번호로
  assert.equal(st.record.link_id, w.inh.link_id);
  assert.equal(st.record.bundle_id, 'DI3__001');
  assert.equal(st.record.unit_id, 'DI3__001_u');
  assert.deepEqual(st.record.prev_link_ids, ['D1__001__001']);
  const e = emitItems('D', st);
  assert.equal(e.verified.pass3_inherited_from, oSplit.link_id);
  assert.equal(e.verified.pass3_split_from, undefined);
  // 앞 기록이 대체되어 이어받은 짝이 있으면 그 번호로
  const w2 = basicWorld();
  const o2 = D('D1__001__004', { prev: [w2.old.link_id], line: 11, memo: ['m11'] });
  const n2 = D('DI3__001__004', { prev: [w2.inh.link_id], line: 11, memo: ['m11'], bundle: 'DI3__001' });
  const base2 = mkBase({ D: [...w2.base.verified.D, V(o2)], retracted: w2.base.retracted, upgrades: w2.base.upgrades });
  const carry2 = carryOf({ ...w2.carry, superseded: [...w2.carry.superseded, { link_id: o2.link_id, kind: 'D', was: 'verified', to: [n2.link_id], inherited_by: n2.link_id }], inherit: [...w2.carry.inherit, { link_id: n2.link_id, from: o2.link_id }] });
  const res2 = run({ ...w2, base: base2, carry: carry2, now: { D: [...w2.now.D, n2] } });
  assert.deepEqual(res2.states.get(n2.link_id).record.prev_link_ids, [w2.inh.link_id]);
  // 이어받은 짝이 없는 앞 기록 → 멈춘다
  const carry3 = carryOf({ ...carry2, superseded: carry2.superseded.map((x) => (x.link_id === w2.old.link_id ? { ...x, inherited_by: null } : x)), inherit: carry2.inherit.filter((x) => x.from !== w2.old.link_id) });
  assert.throws(() => run({ ...w2, base: base2, carry: carry3, now: { D: [...w2.now.D, n2] } }), /이어받은 짝이 없다/);
  // 메모 집합이 다르면 멈춘다
  const w4 = basicWorld();
  const nowBad = { D: w4.now.D.map((r) => (r.link_id === w4.inh.link_id ? { ...r, memo_ids: ['m2', 'm99'] } : r)) };
  assert.throws(() => run({ ...w4, now: nowBad }), /메모 집합이 다르다/);
  // 키 치환 뒤 pair_key가 다르면 멈춘다
  const nowPk = { D: w4.now.D.map((r) => (r.link_id === w4.inh.link_id ? { ...r, target: [ent('c')], pair_key: 'entity:a || entity:c' } : r)) };
  assert.throws(() => run({ ...w4, now: nowPk }), /pair_key가 다르다/);
});

test('새로 판정 상태: judge 목록과 층 기록이 다르면 양쪽을 대고 멈춘다, --without-judged는 건너뛴 수를 남긴다', () => {
  const w = basicWorld();
  assert.throws(() => run({ ...w, entries: new Map() }), /층에 없는 새로 판정 기록 1건\(DI3__001__002\), 새로 판정 목록에 없는 층 기록 0건/);
  assert.throws(() => run({ ...w, entries: new Map([...w.entries, ['DI3__001__009', entryOf('DI3__001__009')]]) }), /새로 판정 목록에 없는 층 기록 1건\(DI3__001__009\)/);
  const skip = run({ ...w, entries: null });
  assert.equal(skip.judgeSkipped, 1);
  assert.equal(skip.states.has(w.neu.link_id), false);
  const res = run(w);
  const st = res.states.get(w.neu.link_id);
  assert.equal(st.origin, 'JUDGE');
  assert.equal(st.layer, 'GPT');
  assert.equal(st.p3_bundle, 'P3I3_D__001');
  assert.ok(st.layer_sha);
});

// ---------------------------------------------------------------------------
// 키 치환·대기열

test('키 치환: 쌍이 겹치면 대기열에 들고, 건드리지 않은 바닥 기록만 든 대기열 항목은 버려져 종류별로 남는다, 늦은 합침에 걸리면 멈춘다', () => {
  const w = basicWorld();
  // 새로 판정 기록 b→c의 b2를 합침으로 b로: 바닥 b→c 기록과 겹친다
  const baseBC = D('D1__004__001', { s: 'b', t: 'c', line: 12 });
  const neu = { ...w.neu, subject: [ent('b2')], pair_key: 'entity:b2 || entity:c' };
  const base = mkBase({ D: [...w.base.verified.D, V(baseBC)], retracted: w.base.retracted, upgrades: w.base.upgrades });
  const merges = { ...NO_MERGES, id: new Map([['b2', 'b']]) };
  const res = run({ ...w, base, now: { D: [...w.now.D.filter((r) => r.link_id !== neu.link_id), neu, baseBC] } }, { merges });
  assert.deepEqual(res.keyChanged.map((x) => [x.link_id, x.origin]), [[neu.link_id, 'JUDGE']]);
  assert.deepEqual(res.keyQueue.map((q) => [q.kind, q.link_ids]), [['merged_pair_overlap', [neu.link_id, baseBC.link_id]]]);
  assert.ok(res.queues[9].some((q) => q.kind === 'merged_pair_overlap'));
  // 바닥 전용 대기열 거름
  const states = res.states;
  const dropped = [];
  const kept = filterTouched([{ kind: 'split_evidence', link_ids: [w.keep.link_id], note: 'x' }, { kind: 'dedupe', link_ids: [w.keep.link_id, w.neu.link_id], note: 'y' }, { kind: 'superseded_prev', link_ids: [w.keep.link_id], note: 'z' }], states, dropped);
  assert.deepEqual(kept.map((q) => q.kind), ['dedupe', 'superseded_prev']);
  assert.deepEqual(dropped.map((q) => q.kind), ['split_evidence']);
  // 바닥 상태가 바뀌면 건드린 기록
  const k = states.get(w.keep.link_id);
  assert.equal(isTouched(k), false);
  k.record.confidence = '가능성';
  assert.equal(isTouched(k), true);
  // 늦은 합침
  const late = { ...NO_MERGES, lateId: new Map([['b2', 'b']]), id: new Map([['b2', 'b']]) };
  assert.throws(() => run({ ...w, base, now: { D: [...w.now.D.filter((r) => r.link_id !== neu.link_id), neu, baseBC] } }, { merges: late }), /늦은 합침/);
});

// ---------------------------------------------------------------------------
// P3F

test('P3F: 첫 회차는 바닥에서 이어 매기고, 입힌 뒤 고정점, 덮어쓰기는 1단계·회차 단계 자리에 들어간다', () => {
  assert.equal(firstRoundOf({}), 9);
  assert.equal(firstRoundOf({ p3f_last_round: 12 }), 13);
  const w = basicWorld();
  // 입력 상태(p3f9_sha)
  const at9 = run(w, { until: 'p3f9', hasPlan: () => true });
  assert.equal(at9.round, 9);
  const sha9 = at9.states.get(w.neu.link_id).p3f9_sha;
  const layerSha = at9.states.get(w.neu.link_id).layer_sha;
  const overrides = [
    { link_id: w.neu.link_id, stage: 1, op: 'set', set: { confidence: '가능성' }, decision: 'i1', base_sha: layerSha },
    { link_id: w.neu.link_id, stage: 9, op: 'set', set: { temporal_anchor: 'flashback' }, decision: 'i2', base_sha: layerSha },
  ];
  const at9o = run(w, { until: 'p3f9', hasPlan: () => true, overrides });
  const sha9o = at9o.states.get(w.neu.link_id).p3f9_sha;
  assert.notEqual(sha9o, sha9); // 1단계가 P3F 입력 상태 앞에 들어갔다
  assert.equal(at9o.states.get(w.neu.link_id).record.temporal_anchor, 'scene_present'); // 9단계는 아직
  const results = new Map([[w.neu.link_id, { bundle_id: 'P3F9__001', base_sha: sha9o, item: fuItem(w.neu.link_id, { rationale_new: '상태: 고침 / 선후·근거: s1 L5' }) }]]);
  const res = run(w, { overrides, hasPlan: (n) => n === 9, followupResultsOf: (n) => (n === 9 ? results : new Map()) });
  const st = res.states.get(w.neu.link_id);
  assert.deepEqual(res.rounds, [9]);
  assert.equal(res.lastRound, 9);
  assert.equal(res.nextRound, 10);
  assert.equal(st.record.rationale, '상태: 고침 / 선후·근거: s1 L5');
  assert.equal(st.record.confidence, '가능성');
  assert.equal(st.record.temporal_anchor, 'flashback');
  assert.equal(res.stages.override1.applied, 1);
  assert.equal(res.stages.override9.applied, 1);
  assert.equal(res.stages.p3f9.applied, 1);
  assert.deepEqual(res.queueNext, []);
  assert.ok(st.state_sha);
  // 9회차 출력이 맞지 않는 입력 상태를 가리키면 오류
  const stale = new Map([[w.neu.link_id, { ...results.get(w.neu.link_id), base_sha: sha9 }]]);
  assert.throws(() => run(w, { overrides, hasPlan: (n) => n === 9, followupResultsOf: () => stale }), /base_sha가 다르다/);
  // 계획이 없는 회차를 until로 부르면 멈춘다
  assert.equal(run(w, { until: 'p3f10', hasPlan: (n) => n === 9, followupResultsOf: (n) => (n === 9 ? results : new Map()), overrides }).round, 10);
  assert.throws(() => run(w, { until: 'p3f11', hasPlan: (n) => n === 9, followupResultsOf: (n) => (n === 9 ? results : new Map()), overrides }), /P3F 10회차 계획/);
});

test('P3F 모으기: 결정 훑기는 새로 판정 기록이 든 항목만, base_sha는 그 회차 입력 상태, 앞 회차에 보낸 기록은 뺀다', () => {
  const w = basicWorld();
  // 장면 제목 훑기(결정 34)에 걸리게: 지지 근거가 표지 줄뿐인 기록을 바닥·새로 판정에 하나씩
  const markerStore = { ...store, lines: (s) => ['', ...Array.from({ length: 60 }, () => '[SCENE_BREAK]')] };
  const res = run(w, { until: 'p3f9', hasPlan: () => true });
  res.ctx = { ...res.ctx, store: markerStore };
  const out = collectIncRound({ res, round: 9 });
  const ids = out.items.map((x) => x.link_ids).flat();
  assert.ok(ids.includes(w.neu.link_id));
  assert.equal(ids.includes(w.keep.link_id), false); // 바닥 기록만 든 훑기 항목은 뺀다
  assert.ok(out.scan_dropped >= 2); // 바닥 keep·이어받기 inh
  const t = out.tasks.find((x) => x.link_ids.includes(w.neu.link_id));
  assert.equal(t.base_sha[w.neu.link_id], res.states.get(w.neu.link_id).p3f9_sha);
  // 앞 회차(9)에 보낸 기록은 10회차 훑기에서 뺀다
  res.queues[10] = [];
  for (const st of res.states.values()) st.p3f10_sha = st.p3f9_sha;
  const out10 = collectIncRound({ res, round: 10, sent: [{ tasks: out.tasks }] });
  assert.equal(out10.items.some((x) => x.link_ids.includes(w.neu.link_id)), false);
});

// ---------------------------------------------------------------------------
// 증분 검사

const checkOf = (res, w) => incChecks({ res, idx: baseIndexOf(w.base), pass2: ctxOf(w.now).origByKind, carry: w.carry });
const codes = (c) => c.errors.map((e) => e.code);

test('증분 검사: 그대로면 오류 없음, 1~7을 하나씩 어기면 그 코드', () => {
  const w = basicWorld();
  const ok = checkOf(run(w), w);
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.info.untouched_base, 2);
  assert.equal(ok.info.live_base_quote_checked, 1); // 6: 근거 인용은 checkStates가 바닥까지 본다(수만)
  // 1. 바닥 기록의 갈 곳이 없다
  const r1 = run(w);
  r1.states.delete(w.dead.link_id);
  assert.ok(codes(checkOf(r1, w)).includes('INC_BASE_PLACE'));
  // 2. 지금 Pass 2 기록에 상태가 없다
  const r2 = run(w);
  const w2 = { ...w, now: { D: [...w.now.D, D('DI3__009__001', { line: 20 })] } };
  assert.deepEqual(codes(checkOf(r2, w2)), ['INC_PASS2_PLACE']);
  // 3. 이어받기 상태가 까닭 없이 바뀜(덮어쓰기 행동이 있으면 경고만)
  const r3 = run(w);
  r3.states.get(w.inh.link_id).record.confidence = '가능성';
  assert.deepEqual(codes(checkOf(r3, w)), ['INC_INHERIT_DIFF']);
  r3.states.get(w.inh.link_id).actions.push({ step: 'override', stage: 1, op: 'set', decision: 'x' });
  const c3 = checkOf(r3, w);
  assert.deepEqual(c3.errors, []);
  assert.deepEqual(c3.warnings.map((x) => x.code), ['INC_INHERIT_CHANGED']);
  // 4. 건드리지 않은 바닥 상태를 쓰면 바닥 항목과 다르다(바닥 색인 쪽을 바꿔 어긋나게)
  const r4 = run(w);
  const idx4 = baseIndexOf(w.base);
  idx4.verified.get(w.keep.link_id).item = { ...idx4.verified.get(w.keep.link_id).item, rationale: '다른 글' };
  assert.deepEqual(incChecks({ res: r4, idx: idx4, pass2: ctxOf(w.now).origByKind, carry: w.carry }).errors.map((e) => e.code), ['INC_BASE_EMIT']);
  // 5. 대체된 번호·없는 번호를 가리킴
  const r5 = run(w);
  r5.states.get(w.neu.link_id).record.prev_link_ids = [w.old.link_id, 'D1__777__001'];
  assert.deepEqual(codes(checkOf(r5, w)), ['INC_PREV_SUPERSEDED', 'INC_PREV_MISSING']);
  // 7. 나눈 기록의 부모가 대체됨·없음
  const r7 = run(w);
  r7.states.set(`${w.old.link_id}__s1`, { ...structuredClone(r7.states.get(w.keep.link_id)), link_id: `${w.old.link_id}__s1`, origin: undefined, split_from: w.old.link_id });
  r7.states.set('D1__888__001__s1', { ...structuredClone(r7.states.get(w.keep.link_id)), link_id: 'D1__888__001__s1', origin: undefined, split_from: 'D1__888__001' });
  const c7 = codes(checkOf(r7, w));
  assert.ok(c7.includes('INC_SPLIT_PARENT_SUPERSEDED') && c7.includes('INC_SPLIT_PARENT_MISSING'));
});

test('본 실행 예외 옮기기: 대체된 번호는 이어받은 번호로, 옮길 수 없으면 버리고 까닭을 남긴다', () => {
  const sup = [{ link_id: 'D1__001__002', inherited_by: 'DI3__001__001' }, { link_id: 'D1__003__001', inherited_by: null }];
  const r = remapExceptions([{ code: 'QUOTE', link_ids: ['D1__001__002'] }, { code: 'CHAIN', link_ids: ['D1__003__001', 'D1__001__001'] }, { code: 'X', link_ids: ['D1__005__001'] }], sup);
  assert.deepEqual(r.entries, [{ code: 'QUOTE', link_ids: ['DI3__001__001'] }, { code: 'X', link_ids: ['D1__005__001'] }]);
  assert.deepEqual(r.moved, [{ code: 'QUOTE', from: ['D1__001__002'], to: ['DI3__001__001'] }]);
  assert.equal(r.dropped.length, 1);
  assert.match(r.dropped[0].why, /D1__003__001 대체됨/);
});

// ---------------------------------------------------------------------------
// 쓰기

test('쓰기: 건드리지 않은 바닥 항목은 바닥 그대로, 파생 칸이 달라지면 잡힌다, 건드린·이어받기·새로 판정은 늘 다시 계산', () => {
  const w = basicWorld();
  const res = run(w);
  const pass2 = { D: w.now.D, C: [], B: [] };
  const same = { D: (rec) => ({ evidence_scenes: rec.evidence_scenes, timeline_info: rec.timeline_info, release_dates: rec.release_dates }), C: (r) => r, B: (r) => r };
  const m = buildIncMerged({ states: res.states, pass2, derive: same, baseItems: baseIndexOf(w.base) });
  assert.equal(J(m.out.D.find((x) => x.link_id === w.keep.link_id)), J(w.base.verified.D[0]));
  assert.equal(J(m.retracted[0]), J(w.base.retracted[0]));
  assert.deepEqual(m.copied, { verified: 1, retracted: 1 });
  assert.equal(m.rederived, 2); // 이어받기·새로 판정
  assert.deepEqual(m.derivedDiffs, []);
  assert.equal(m.out.D.find((x) => x.link_id === w.inh.link_id).pass3_inherited_from, w.old.link_id);
  assert.deepEqual(m.upgrades.map((u) => [u.link_id, u.layer]), [[w.inh.link_id, 'J']]); // 이어받은 상향 후보
  // 파생 칸이 달라지는 바닥 기록
  const moved = { ...same, D: (rec) => ({ evidence_scenes: rec.link_id === w.keep.link_id ? ['s1', 's2'] : rec.evidence_scenes, timeline_info: rec.timeline_info, release_dates: rec.release_dates }) };
  const m2 = buildIncMerged({ states: res.states, pass2, derive: moved, baseItems: baseIndexOf(w.base) });
  assert.deepEqual(m2.derivedDiffs, [{ link_id: w.keep.link_id, kind: 'D', key: 'evidence_scenes' }]);
  assert.deepEqual(m2.out.D.find((x) => x.link_id === w.keep.link_id).evidence_scenes, ['s1', 's2']);
  // 상태가 없고 범위 밖도 아닌 지금 Pass 2 기록 → 멈춘다(증분 대기를 남기지 않는다)
  assert.throws(() => buildIncMerged({ states: res.states, pass2: { ...pass2, D: [...pass2.D, D('DI3__009__001')] }, derive: same, baseItems: baseIndexOf(w.base) }), /Pass 3 밖 기록이 아니다/);
});

test('쓰기: superseded_links·manifest 칸, 같은 입력 두 번이면 같은 바이트, 관문이 막히면 쓰지 않는다', () => {
  const w = basicWorld();
  const idx = baseIndexOf(w.base);
  const carry = { ...w.carry, superseded: [...w.carry.superseded, { link_id: w.dead.link_id, kind: 'D', was: 'retracted', to: [], inherited_by: null }] };
  const sl = supersededLinksDoc({ run: 'inc3', increment: 'inc_003', carry, idx, baseLinks: [{ link_id: 'D0__x', increment: 'inc_002' }] });
  assert.equal(sl.kind, 'superseded');
  assert.equal(sl.count, 3);
  assert.equal(sl.links[0].link_id, 'D0__x');
  assert.deepEqual(sl.links[1], { ...carry.superseded[0], increment: 'inc_003', pass3_status: 'fixed', pass3_source: 'P3J1__002', evidence_tier: 'INFERRED' });
  assert.deepEqual(sl.links[2], { ...carry.superseded[1], increment: 'inc_003', layer: 'GPT', source: 'P3_D__009', codes: ['WRONG_TARGET'] });
  const res = run(w);
  const same = { D: (rec) => ({ evidence_scenes: rec.evidence_scenes, timeline_info: rec.timeline_info, release_dates: rec.release_dates }), C: (r) => r, B: (r) => r };
  const filesOf = () => {
    const merged = buildIncMerged({ states: res.states, pass2: { D: w.now.D, C: [], B: [] }, derive: same, baseItems: idx });
    return incFiles({ run: 'main', merged, pass2Docs: { D: doc('D', w.now.D), C: doc('C', []), B: doc('B', []) }, report: '보고', carry, idx, baseJson: { base_increment: 2, base_commit: 'abc', manifest_sha256: 'm' }, groups: [1], p3fLastRound: 9, checkReport: 'data/graph/pass3/inc3/reflect/check_report.md', inputs: { a: 'b' }, gates: [{ ok: true, msg: '통과' }], generatedAt: 't' });
  };
  const f1 = filesOf();
  const f2 = filesOf();
  assert.deepEqual(f1, f2);
  assert.deepEqual(Object.keys(f1), ['verified_D_relations.json', 'verified_C_links.json', 'verified_B_identities.json', 'retracted_links.json', 'upgrade_candidates.json', 'alternative_candidates.json', 'reflect_report.md', 'superseded_links.json', 'manifest.json']);
  const man = JSON.parse(f1['manifest.json']);
  assert.equal(man.increment, 'inc_003');
  assert.equal(man.increment_no, 3);
  assert.deepEqual(man.base, { increment_no: 2, commit: 'abc', manifest_sha256: 'm' });
  assert.equal(man.p3f_last_round, 9);
  assert.equal(man.check_report, 'data/graph/pass3/inc3/reflect/check_report.md');
  assert.deepEqual(man.groups, [1]);
  assert.ok(man.files['superseded_links.json']);
  // 관문
  let wrote = 0;
  const writeDir = () => { wrote += 1; };
  assert.deepEqual(commitWrite({ gates: [{ ok: true }, { ok: false }], files: f1, dir: 'x', writeDir }), { written: false, why: 'gate' });
  assert.deepEqual(commitWrite({ gates: [{ ok: true }], files: f1, dir: 'x', dry: true, writeDir }), { written: false, why: 'dry' });
  assert.equal(wrote, 0);
  assert.deepEqual(commitWrite({ gates: [{ ok: true }], files: f1, dir: 'x', writeDir }), { written: true });
  assert.equal(wrote, 1);
  // 되살림 감사: 증분 P3F가 되살린 기록이 없으면 통과, 있으면 본 관문
  assert.equal(reviveGate({ states: res.states, revivedByP3f: () => [], gate: () => ({ ok: false }) }).ok, true);
  assert.equal(reviveGate({ states: res.states, revivedByP3f: () => ['x'], gate: () => ({ ok: false, msg: '막힘' }) }).ok, false);
});

test('바닥 상태의 처음 해시: 상태·출처·tier·상향 후보만 바뀌어도 건드린 기록이다', () => {
  const w = basicWorld();
  const idx = baseIndexOf(w.base);
  const st = liftVerified(w.base.verified.D[1], 'D', idx);
  st.origin_sha = originSha(st);
  assert.equal(isTouched(st), false);
  for (const change of [(s) => { s.status = 'overridden'; }, (s) => { s.evidence_tier = 'EXTRACTED'; }, (s) => { s.upgrade_flags = []; }, (s) => { s.source = 'x'; }]) {
    const c = structuredClone(st);
    change(c);
    assert.equal(isTouched(c), true);
  }
});

// ---------------------------------------------------------------------------
// 검토에서 더한 규칙(10절)

test('10절 1: 설명 글 안의 대체된 번호 — 이어받기는 처음 해시 전에 옮기고, 짝 없는 번호는 대기열, 바닥은 옮겨서 변화로 잡힌다', () => {
  // 번호 경계: 긴 번호부터, 앞뒤가 번호 글자면 안 바꾼다
  const sup = new Map([['D1__001__002', { inherited_by: 'DI3__001__001' }], ['D1__001__002__s1', { inherited_by: 'DI3__001__005' }], ['D1__009__001', { inherited_by: null, to: ['DI3__009__001', 'DI3__009__002'] }]]);
  const re = supersededIdRe([...sup.keys()]);
  const st = { record: { rationale: 'D1__001__002와 D1__001__002__s1, xD1__001__002, D1__001__0021, D1__001__002. 그리고 D1__009__001' }, actions: [] };
  const r = remapRationale(st, sup, re);
  assert.equal(st.record.rationale, 'DI3__001__001와 DI3__001__005, xD1__001__002, D1__001__0021, DI3__001__001. 그리고 D1__009__001');
  assert.equal(r.mentions, 3);
  assert.deepEqual(r.stale, [{ id: 'D1__009__001', to: ['DI3__009__001', 'DI3__009__002'] }]);
  assert.deepEqual(st.actions, [{ step: 'rationale_remap', from: ['D1__001__002', 'D1__001__002__s1'], to: ['DI3__001__001', 'DI3__001__005'] }]);
  // 차례 안에서
  const w = basicWorld();
  const gone = D('D1__005__001', { line: 30, memo: ['m30'] });
  const o2 = D('D1__005__002', { line: 31, memo: ['m31'], rationale: '상태: D1__001__002 뒤, D1__005__001과 같은 때 / 선후·근거: s1 L31' });
  const n2 = D('DI3__005__002', { line: 31, memo: ['m31'], bundle: 'DI3__005' });
  const keepMention = V(D('D1__006__001', { line: 32, rationale: '상태: D1__001__002 다음 / 선후·근거: s1 L32' }));
  const keepStale = V(D('D1__006__002', { line: 33, rationale: '상태: D1__005__001 다음 / 선후·근거: s1 L33' }));
  const base = mkBase({ D: [...w.base.verified.D, V(gone), V(o2), keepMention, keepStale], retracted: w.base.retracted, upgrades: w.base.upgrades });
  const carry = carryOf({ ...w.carry, superseded: [...w.carry.superseded, { link_id: gone.link_id, kind: 'D', was: 'verified', to: ['DI3__005__009'], inherited_by: null }, { link_id: o2.link_id, kind: 'D', was: 'verified', to: [n2.link_id], inherited_by: n2.link_id }], inherit: [...w.carry.inherit, { link_id: n2.link_id, from: o2.link_id }] });
  const res = run({ ...w, base, carry, now: { D: [...w.now.D, n2, stripV(keepMention), stripV(keepStale)] } });
  const ist = res.states.get(n2.link_id);
  assert.equal(ist.record.rationale, '상태: DI3__001__001 뒤, D1__005__001과 같은 때 / 선후·근거: s1 L31');
  assert.ok(ist.actions.some((x) => x.step === 'rationale_remap'));
  assert.equal(originSha(ist), ist.origin_sha); // 처음 해시 전에 옮겼다
  // 기본 세계의 이어받기 기록도 제 옛 번호를 언급한다(옮김만 있음)
  assert.deepEqual(res.textRemap.INHERIT, { records: 2, mentions: 2, stale_records: 1, remap_only: 1 });
  assert.deepEqual(res.textRemap.BASE, { records: 1, mentions: 1, stale_records: 1 });
  const q = res.queues[9];
  assert.ok(q.some((x) => x.kind === 'inherit_stale_ref' && x.link_ids[0] === n2.link_id && /D1__005__001.*DI3__005__009/.test(x.note)));
  assert.ok(q.some((x) => x.kind === 'superseded_ref' && x.link_ids[0] === keepStale.link_id)); // 바닥 기록이 그대로여도 남는다
  const bst = res.states.get(keepMention.link_id);
  assert.equal(bst.record.rationale, '상태: DI3__001__001 다음 / 선후·근거: s1 L32');
  assert.equal(isTouched(bst), true);
  // 증분 검사 3: 이어받기 상태의 rationale 차이는 rationale_remap이 까닭
  const w3 = { ...w, base, carry, now: { D: [...w.now.D, n2, stripV(keepMention), stripV(keepStale)] } };
  const chk = incChecks({ res, idx: baseIndexOf(base), pass2: ctxOf(w3.now).origByKind, carry });
  assert.deepEqual(chk.errors, []);
});

const stripV = (x) => Object.fromEntries(Object.entries(x).filter(([k]) => !k.startsWith('pass3_') && !['evidence_tier', 'semantic_validated'].includes(k)));

test('10절 3·4: 이번에 철회된 기록 번호를 언급하는 바닥 rationale_stale은 남기고, 버린 바닥 전용 대기열은 queueKey로 한 번만 센다', () => {
  const w = basicWorld();
  const res = run({ ...w, entries: new Map([[w.neu.link_id, entryOf(w.neu.link_id, 'D', { verdict: 'RETRACT' })]]) });
  const keep = res.states.get(w.keep.link_id);
  keep.record.rationale = `상태: ${w.neu.link_id} 철회 전 / 선후·근거: s1 L1`;
  keep.origin_sha = originSha(keep); // 바닥 그대로로 둔다
  const dropped = [];
  const stale = { kind: 'rationale_stale', link_ids: [w.keep.link_id], note: '설명이 철회 기록을 가리킴' };
  const other = { kind: 'split_evidence', link_ids: [w.keep.link_id], note: 'x' };
  assert.deepEqual(filterTouched([stale, other], res.states, dropped, { snapshots: res.snapshots }).map((x) => x.kind), ['rationale_stale']);
  // 바닥 철회(처음부터 철회)만 언급하면 버린다
  keep.record.rationale = `상태: ${w.dead.link_id} 철회 / 선후·근거: s1 L1`;
  keep.origin_sha = originSha(keep);
  assert.deepEqual(filterTouched([stale, other], res.states, dropped, { snapshots: res.snapshots }), []);
  // 같은 항목이 다시 버려져도 한 번
  filterTouched([other, stale], res.states, dropped, { snapshots: res.snapshots });
  assert.deepEqual(dropped.map((x) => x.kind).sort(), ['rationale_stale', 'split_evidence']);
});

test('10절 5: branch_only_reveal은 참일 때만 pass3_branch_only_reveal로 남기고, 바닥에서 올리면 되살린다(왕복 그대로)', () => {
  const c = C('C1__001__001');
  const c2 = C('C1__001__002');
  const base = mkBase({ C: [VC2(c, { pass3_branch_only_reveal: true }), VC2(c2)] });
  const idx = baseIndexOf(base);
  const st = liftVerified(base.verified.C[0], 'C', idx);
  assert.equal(st.branch_only_reveal, true);
  assert.equal('pass3_branch_only_reveal' in st.record, false);
  assert.equal(emitItems('C', st).verified.pass3_branch_only_reveal, true);
  const st2 = liftVerified(base.verified.C[1], 'C', idx);
  assert.equal(st2.branch_only_reveal, undefined);
  assert.equal('pass3_branch_only_reveal' in emitItems('C', st2).verified, false);
  const files = W.mergedFiles({ run: 'main', merged: buildIncMerged({ states: liftAllBase(base, idx), pass2: base.pass2 }), pass2Docs: base.pass2Docs, report: '' });
  assert.equal(J(JSON.parse(files['verified_C_links.json']).links), J(base.verified.C));
  assert.ok(roundtripCheck({ base, idx, baseFiles: files }).ok);
});
const VC2 = (rec, over = {}) => ({ ...structuredClone(rec), pass3_status: 'confirmed', pass3_source: 'P3_C__001', evidence_tier: 'EXTRACTED', semantic_validated: true, ...over });

test('10절 2: 관문 2 — 감사 키·도장, 전수, 갈린 기록마다 계획 또는 Neon만 철회, base_conflict.pending', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p3incref-g2-'));
  try {
    const G = {
      auditKey: (g) => path.join(tmp, 'audit', `key_g${g}.json`), auditStamps: path.join(tmp, 'audit', 'stamps'), auditBundles: path.join(tmp, 'audit', 'bundles'), auditShards: path.join(tmp, 'audit', 'shards'),
      adjudication: (g) => path.join(tmp, 'adjudication', `group_${g}`), adjPlan: (g) => path.join(tmp, 'adjudication', `plan_g${g}.json`),
      reviewPlan: (g) => path.join(tmp, 'review', `plan_g${g}.json`), rewritePlan: (g) => path.join(tmp, 'review', `plan_g${g}_rewrite.json`),
      reviewStamps: path.join(tmp, 'review', 'stamps'), reviewBundles: path.join(tmp, 'review', 'bundles'), reviewShards: path.join(tmp, 'review', 'shards'),
    };
    for (const d of ['audit', 'adjudication', 'review/shards']) fs.mkdirSync(path.join(tmp, d), { recursive: true });
    const put = (p, x) => fs.writeFileSync(p, JSON.stringify(x));
    const all1 = { rejudge: 1, doubtful: 1, fix_A: 1, retract: 1, confirmed_high: 1, confirmed_low: 1 };
    const groups = [{ group: 3, records: [{ link_id: 'X1', task: 'none' }, { link_id: 'X2', task: 'rejudge' }, { link_id: 'X3', task: 'none' }] }];
    const carry = carryOf({ judge: [{ link_id: 'X1' }, { link_id: 'X2' }, { link_id: 'X3', base_conflict: [{ type: 'revived_retract' }] }] });
    put(G.reviewPlan(3), { bundles: [{ bundle_id: 'R1' }] });
    put(path.join(G.reviewShards, 'R1.json'), { items: [{ link_id: 'X2' }] });
    put(G.auditKey(3), { entries: [{ link_id: 'X1', audit_bundle: 'A1' }, { link_id: 'X2', audit_bundle: 'A1' }, { link_id: 'X3', audit_bundle: 'A2' }], batches: [{ rates: all1 }] });
    put(`${G.adjudication(3)}_disagreements.json`, { disagreements: [{ link_id: 'X1' }, { link_id: 'X3' }] });
    put(G.adjPlan(3), { bundles: [{ bundle_id: 'J1', link_ids: ['X3'] }], skipped_neon_only_retract: ['X1'], base_conflict: { same: [], other: ['X3'], added: [], pending: [] } });
    const ok = judgeLayerGate({ G, groups, carry, judged: 3, stampOk: () => true });
    assert.deepEqual(ok.problems, []);
    assert.ok(ok.ok);
    // 도장이 안 맞는 감사 묶음
    assert.match(judgeLayerGate({ G, groups, carry, stampOk: (dir, b, s, id) => id !== 'A2' }).msg, /감사 묶음 도장.*A2/);
    // 비율 1이 아님, 키에 없는 감사 대상
    put(G.auditKey(3), { entries: [{ link_id: 'X1', audit_bundle: 'A1' }], batches: [{ rates: { ...all1, confirmed_low: 0.03 } }] });
    const p2 = judgeLayerGate({ G, groups, carry, stampOk: () => true }).problems.join(' / ');
    assert.match(p2, /비율이 1이 아닌 batch 1개/);
    assert.match(p2, /감사 키에 없는 감사 대상 2건\(X2, X3\)/);
    // 재판정 결과 도장이 없으면 X2는 감사 대상이 아니다(줄로만)
    const p3 = judgeLayerGate({ G, groups, carry, stampOk: (dir, b, s, id) => id !== 'R1' });
    assert.match(p3.problems.join(' / '), /감사 대상 1건\(X3\)/);
    assert.match(p3.lines.join(' / '), /감사 대상이 아닌 기록 1건\(X2\)/);
    // 갈린 기록이 계획에 없음, pending
    put(G.auditKey(3), { entries: [{ link_id: 'X1', audit_bundle: 'A1' }, { link_id: 'X2', audit_bundle: 'A1' }, { link_id: 'X3', audit_bundle: 'A2' }], batches: [{ rates: all1 }] });
    put(G.adjPlan(3), { bundles: [], skipped_neon_only_retract: ['X1'], base_conflict: { same: [], other: [], added: [], pending: ['X3'] } });
    const p4 = judgeLayerGate({ G, groups, carry, stampOk: () => true });
    assert.equal(p4.ok, false);
    assert.match(p4.msg, /skipped_neon_only_retract에도 없는 갈린 기록 1건\(X3\)/);
    assert.match(p4.msg, /base_conflict\.pending 1건\(X3\)/);
    // 미룬 재작성: 재작성 대상이 재작성 계획에 없으면 막힘, 최종 판정에 든 기록은 재작성 대상이 아니다
    const groupsRw = [{ group: 3, records: [{ link_id: 'X1', task: 'rewrite' }, { link_id: 'X2', task: 'rejudge' }, { link_id: 'X3', task: 'rewrite' }] }];
    put(G.reviewPlan(3), { deferred_rewrite: true, bundles: [{ bundle_id: 'R1' }] });
    put(G.adjPlan(3), { bundles: [{ bundle_id: 'J1', link_ids: ['X3'] }], skipped_neon_only_retract: ['X1'], base_conflict: { same: [], other: ['X3'], added: [], pending: [] } });
    const p6 = judgeLayerGate({ G, groups: groupsRw, carry, stampOk: () => true });
    assert.match(p6.msg, /재작성 계획이 없다\(rewrite-input\)\. 재작성 대상 1건\(X1\)/);
    put(G.rewritePlan(3), { bundles: [{ bundle_id: 'W1', link_ids: [] }] });
    assert.match(judgeLayerGate({ G, groups: groupsRw, carry, stampOk: () => true }).msg, /재작성 계획에 없는 재작성 대상 1건\(X1\)/);
    put(G.rewritePlan(3), { bundles: [{ bundle_id: 'W1', link_ids: ['X1'] }] });
    assert.deepEqual(judgeLayerGate({ G, groups: groupsRw, carry, stampOk: () => true }).problems, []);
    fs.rmSync(G.rewritePlan(3));
    put(G.reviewPlan(3), { bundles: [{ bundle_id: 'R1' }] });
    // 감사 키·갈림 파일이 없으면 막힘(멈추지 않는다)
    fs.rmSync(G.auditKey(3));
    fs.rmSync(`${G.adjudication(3)}_disagreements.json`);
    const p5 = judgeLayerGate({ G, groups, carry, stampOk: () => true });
    assert.match(p5.msg, /감사 키가 없다.*감사 갈림 파일이 없다/);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});
