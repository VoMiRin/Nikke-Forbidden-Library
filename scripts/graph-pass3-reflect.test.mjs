import assert from 'node:assert/strict';
import test from 'node:test';
import {
  chainCleanup,
  claimSig,
  dedupeEvidence,
  normalizeTier,
  promoteCitedCandidates,
  recomputePairKey,
  replaceMergedKeys,
  reviveAftermath,
  selectState,
  splitEvidence,
  weakerTier,
} from './graph/pass3-reflect.mjs';

// 줄 n의 원문은 "s:n"
const fakeStore = (sceneIds = ['s1', 's2', 's3']) => ({
  scenes: new Map(sceneIds.map((s) => [s, {}])),
  sceneOrder: new Map(sceneIds.map((s, i) => [s, i])),
  has: (s) => sceneIds.includes(s),
  lines: (s) => ['', ...Array.from({ length: 200 }, (_, i) => `${s}:${i + 1}`)],
});
const ent = (id) => ({ ref: 'entity', entity_id: id, name: id, entity_type: 'character' });
const ev = (scene_id, a, b = a) => ({ scene_id, line_start: a, line_end: b, quote: 'q' });
const D = (id, extra = {}) => ({
  link_id: id,
  subject: [ent('char_a')],
  target: [ent('char_b')],
  pair_key: 'entity:char_a || entity:char_b',
  bidirectional: false,
  relation_type: 'affinity_or_trust',
  epistemic_status: 'claimed',
  claimants: [ent('char_a')],
  context_scope: 'canon',
  temporal_anchor: 'scene_present',
  anchor: null,
  progression: 'initial',
  prev_link_ids: [],
  order_basis: 'not_applicable',
  confidence: '유력한 해석',
  rationale: '상태: x / 선후·근거: y',
  supporting_evidence: [ev('s1', 1)],
  ...extra,
});
const st = (rec, extra = {}) => ({ link_id: rec.link_id, kind: 'D', verdict: 'CONFIRMED', record: structuredClone(rec), issues: [], actions: [], upgrade_flags: [], candidates: [], ...extra });
const NULL_PROP = { subject_ref: null, target_ref: null, bidirectional: null, roles: null, relation_type: null, epistemic_status: null, claimants_refs: null, context_scope: null, temporal_anchor: null, clear_anchor: false, anchor: null, progression: null, prev_link_ids: null, order_basis: null, confidence: null, link_verdict: null, drop_supporting_indices: [], add_supporting_evidence: [], drop_reveal_indices: [] };

test('반영: 맨 위 층 하나를 원 기록에 입히고, 같은 수정을 다시 낸 위 층은 아래 재작성 글을 이어 쓴다', () => {
  const env = { store: fakeStore(), names: new Map() };
  const orig = D('D1__001__001', { bidirectional: true });
  const fix = { ...NULL_PROP, bidirectional: false };
  const entry = {
    r: { link_id: orig.link_id, kind: 'D', bundle_id: 'P3_D__001', final_verdict: 'NEEDS_FIX', additions_applied: [], additions_candidate: [], evidence_additions: [] },
    p1: { evidence_tier: 'EXTRACTED', issues: [{ field: 'bidirectional', code: 'BIDIRECTIONAL_WRONG', rationale_action: 'REWRITE_REQUIRED' }], proposed: fix, upgrade_flags: [] },
    p2: { evidence_tier: 'INFERRED', issues: [], upgrade_flags: [{ code: 'CONFIDENCE_TOO_LOW', line_refs: [] }] },
    layers: [
      { label: 'W', item: { task: 'rewrite', rationale_new: '재작성 글' }, bundle_id: 'P3W1__001' },
      { label: 'J', item: { verdict: 'NEEDS_FIX', evidence_tier: 'EXTRACTED', issues: [{ field: 'bidirectional', code: 'BIDIRECTIONAL_WRONG', rationale_action: 'KEEP' }], proposed: fix, rationale_new: null, evidence_additions: [], added_contradicting_evidence: [], upgrade_flags: [] }, bundle_id: 'P3J1__001' },
    ],
  };
  const s = selectState({ kind: 'D', orig, entry, env });
  assert.equal(s.verdict, 'NEEDS_FIX');
  assert.equal(s.layer, 'J');
  assert.equal(s.status, 'adjudicated');
  assert.equal(s.record.bidirectional, false);
  assert.equal(s.record.rationale, '재작성 글');
  assert.equal(s.rationale_from, 'P3W1__001');
  assert.deepEqual(s.upgrade_flags.map((f) => f.by), ['GPT 2']); // 아래 층 깃발도 남는다
  // GPT 합침만이면 두 판정 중 낮은 tier
  const g = selectState({ kind: 'D', orig, entry: { ...entry, layers: [entry.layers[0]] }, env });
  assert.equal(g.evidence_tier, 'INFERRED');
  assert.equal(g.status, 'fixed');
  // 위 층이 원 기록을 확정하면 원 rationale
  const c = selectState({ kind: 'D', orig, entry: { ...entry, layers: [entry.layers[0], { ...entry.layers[1], item: { ...entry.layers[1].item, verdict: 'CONFIRMED', proposed: null } }] }, env });
  assert.equal(c.record.rationale, orig.rationale);
  assert.equal(c.record.bidirectional, true);
  // 철회 뒤 되살림 표시
  const rv = selectState({ kind: 'D', orig, entry: { ...entry, r: { ...entry.r, final_verdict: 'RETRACT' }, layers: [{ label: 'RX', item: { verdict: 'CONFIRMED', evidence_tier: 'EXTRACTED', issues: [], proposed: null, rationale_new: null, evidence_additions: [], added_contradicting_evidence: [], upgrade_flags: [] }, bundle_id: 'P3RX1__001' }] }, env });
  assert.equal(rv.revived, true);
  assert.equal(rv.status, 'rechecked');
  assert.equal(weakerTier('EXTRACTED', 'AMBIGUOUS'), 'AMBIGUOUS');
  assert.notEqual(claimSig(orig), claimSig({ ...orig, bidirectional: false }));
});

test('반영: 철회 사슬 정리 — 일부 prev만 빼기 / 조상 없음 / continues 다리 / 전환은 대기열', () => {
  const store = fakeStore();
  const A = st(D('A', { supporting_evidence: [ev('s1', 1)] }));
  const X = st(D('X', { progression: 'continues', prev_link_ids: ['A'], order_basis: 'script', supporting_evidence: [ev('s2', 1)] }), { verdict: 'RETRACT', issues: [] });
  const Y = st(D('Y', { progression: 'continues', prev_link_ids: ['X'], order_basis: 'script', supporting_evidence: [ev('s3', 1)] }));
  const Z = st(D('Z', { progression: 'changes_from', prev_link_ids: ['X'], order_basis: 'script', supporting_evidence: [ev('s3', 5)] }));
  const W = st(D('W', { progression: 'continues', prev_link_ids: ['A', 'X'], order_basis: 'script', supporting_evidence: [ev('s3', 9)] }));
  const states = new Map([A, X, Y, Z, W].map((s) => [s.link_id, s]));
  const origs = new Map([A, X, Y, Z, W].map((s) => [s.link_id, structuredClone(s.record)]));
  const queue = [];
  const stale = new Set();
  const c = chainCleanup(states, (s) => origs.get(s.link_id), store, queue, stale);
  assert.deepEqual(W.record.prev_link_ids, ['A']);
  assert.deepEqual(Y.record.prev_link_ids, ['A']); // X가 continues라 다리
  assert.equal(c.bridged, 1);
  assert.equal(c.pruned, 1);
  assert.equal(queue.length, 1); // Z(changes_from)
  assert.equal(queue[0].kind, 'chain_transition');
  assert.ok(stale.has('Y') && stale.has('W'));
  // X가 A에서 전환이었으면 다리 놓지 않는다
  const X2 = st(D('X', { progression: 'changes_from', prev_link_ids: ['A'], supporting_evidence: [ev('s2', 1)] }), { verdict: 'RETRACT' });
  const Y2 = st(D('Y', { progression: 'continues', prev_link_ids: ['X'], supporting_evidence: [ev('s3', 1)] }));
  const s2 = new Map([A, X2, Y2].map((s) => [s.link_id, s]));
  const o2 = new Map([A, X2, Y2].map((s) => [s.link_id, structuredClone(s.record)]));
  const q2 = [];
  chainCleanup(s2, (s) => o2.get(s.link_id), store, q2, new Set());
  assert.deepEqual(Y2.record.prev_link_ids, ['X']);
  assert.equal(q2.length, 1);
  // 조상이 없으면 initial, contradicts이고 가리키는 뒤 기록이 없으면 standalone
  const X3 = st(D('X', { supporting_evidence: [ev('s2', 1)] }), { verdict: 'RETRACT' });
  const Y3 = st(D('Y', { progression: 'contradicts', prev_link_ids: ['X'], order_basis: 'script' }));
  const s3 = new Map([X3, Y3].map((s) => [s.link_id, s]));
  chainCleanup(s3, (s) => s.record, store, [], new Set());
  assert.equal(Y3.record.progression, 'standalone');
  assert.equal(Y3.record.order_basis, 'not_applicable');
});

test('반영: 되살린 기록의 철회 전제 수정 되돌리기', () => {
  const X = st(D('X', { supporting_evidence: [ev('s1', 10, 12)] }), { revived: true });
  const yOrig = D('Y', { progression: 'continues', prev_link_ids: ['X'], order_basis: 'script', supporting_evidence: [ev('s1', 1)] });
  const Y = st({ ...yOrig, prev_link_ids: [], progression: 'initial', order_basis: 'not_applicable', supporting_evidence: [ev('s1', 1), ev('s1', 10, 12)] }, { issues: [{ field: 'prev_link_ids', code: 'PREV_LINK_RETRACTED' }] });
  const origs = new Map([['X', structuredClone(X.record)], ['Y', yOrig]]);
  const states = new Map([['X', X], ['Y', Y]]);
  const byPair = new Map([[X.record.pair_key, [X, Y]]]);
  const queue = [];
  const n = reviveAftermath(states, (s) => origs.get(s.link_id), byPair, queue);
  assert.deepEqual(n, { evidence: 1, chain: 1 });
  assert.deepEqual(Y.record.supporting_evidence.map((e) => e.line_start), [1]);
  assert.deepEqual(Y.record.prev_link_ids, ['X']);
  assert.equal(Y.record.progression, 'continues');
  assert.equal(queue.length, 0);
});

test('반영: 같은 상태 분할 철회 근거 — 이미 있으면 그대로, continues·같은 칸이면 앞 기록으로, 아니면 대기열', () => {
  const store = fakeStore();
  const P = st(D('P', { supporting_evidence: [ev('s1', 1)] }));
  const X = st(D('X', { progression: 'continues', prev_link_ids: ['P'], supporting_evidence: [ev('s2', 5)] }), { verdict: 'RETRACT', issues: [{ code: 'SAME_STATE_SPLIT' }] });
  const states = new Map([['P', P], ['X', X]]);
  const byPair = new Map([[P.record.pair_key, [P, X]]]);
  const warnings = [];
  const c = splitEvidence(states, (s) => s.record, byPair, store, [], warnings);
  assert.equal(c.moved, 1);
  assert.deepEqual(P.record.supporting_evidence.map((e) => `${e.scene_id}:${e.line_start}`), ['s1:1', 's2:5']);
  assert.equal(warnings[0].code, 'MOVED_EVIDENCE_NOT_IN_RATIONALE');
  const c2 = splitEvidence(states, (s) => s.record, byPair, store, [], []);
  assert.equal(c2.covered, 1);
  const Pc = st(D('P', { epistemic_status: 'established', claimants: [] }));
  const q = [];
  splitEvidence(new Map([['P', Pc], ['X', X]]), (s) => s.record, new Map([[Pc.record.pair_key, [Pc, X]]]), store, q, []);
  assert.equal(q[0].kind, 'split_evidence');
});

test('반영: 같은 줄 지우기·인용된 보강 후보·tier 정리·키 치환·쌍 키 다시 계산', () => {
  const s = st(D('S', { supporting_evidence: [ev('s1', 1), ev('s1', 1), ev('s1', 2)], rationale: '상태: s1 L7 근거' }));
  assert.equal(dedupeEvidence(s, []), 1);
  s.candidates = [{ scene_id: 's1', line_start: 7, line_end: 7 }, { scene_id: 's1', line_start: 9, line_end: 9 }];
  assert.equal(promoteCitedCandidates(s, (x) => x.record, fakeStore()), 1);
  assert.deepEqual(s.record.supporting_evidence.map((e) => e.line_start), [1, 2, 7]);
  const t1 = st(D('T', { confidence: '유력한 해석' }), { evidence_tier: 'AMBIGUOUS' });
  assert.ok(normalizeTier(t1));
  assert.equal(t1.evidence_tier, 'INFERRED');
  const t2 = st(D('T', { confidence: '가능성' }), { evidence_tier: 'EXTRACTED', upgrade_flags: [{ code: 'CONFIDENCE_TOO_LOW' }] });
  assert.ok(!normalizeTier(t2));
  const t3 = st(D('T', { confidence: '가능성' }), { evidence_tier: 'EXTRACTED' });
  assert.ok(normalizeTier(t3));
  const m = st(D('M', { target: [ent('squad_old')], pair_key: 'entity:char_a || entity:squad_old' }));
  assert.ok(replaceMergedKeys(m, { id: new Map([['squad_old', 'squad_new']]), kind: new Map() }));
  assert.equal(m.record.target[0].entity_id, 'squad_new');
  assert.equal(m.record.pair_key, 'entity:char_a || entity:squad_new');
  const o = D('O');
  assert.deepEqual(recomputePairKey(o, { ...o, subject: [ent('char_c')] }), { pair_key: 'entity:char_b || entity:char_c', ok: true });
});
