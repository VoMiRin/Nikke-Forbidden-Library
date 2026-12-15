import assert from 'node:assert/strict';
import test from 'node:test';
import { choiceMaskOf, mergeTasks } from './graph/pass3-reflect-followups.mjs';
import { applyFollowups, packTasks, validateFollowupShard } from './graph/pass3-reflect-p3f.mjs';
import {
  applyOverrides,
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
  stateSha,
  uncoveredRanges,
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

test('반영: 분할 철회 근거는 줄 단위로 보고, 쌍 키가 옛 키여도 끝점이 같으면 형제로 본다', () => {
  const store = fakeStore();
  assert.deepEqual(uncoveredRanges(ev('s1', 3, 8), [ev('s1', 1, 4), ev('s1', 6, 6)]).map((e) => `${e.line_start}-${e.line_end}`), ['5-5', '7-8']);
  // 범위는 겹치지만 L9가 없다 → 대기열(앞 기록이 established라 옮기지 않음)
  const P = st(D('P', { epistemic_status: 'established', claimants: [], supporting_evidence: [ev('s1', 1, 8)] }));
  const X = st(D('X', { progression: 'continues', prev_link_ids: ['P'], supporting_evidence: [ev('s1', 5, 9)] }), { verdict: 'RETRACT', issues: [{ code: 'SAME_STATE_SPLIT' }] });
  const q = [];
  const c = splitEvidence(new Map([['P', P], ['X', X]]), (s) => s.record, new Map([[P.record.pair_key, [P, X]]]), store, q, []);
  assert.equal(c.queued, 1);
  assert.match(q[0].note, /s1:9-9/);
  // 쌍 키가 달라도 끝점 키가 같으면 이미 있음
  const P2 = st(D('P', { pair_key: 'entity:char_a || unres:t:b', supporting_evidence: [ev('s1', 5, 9)] }));
  const byPair = new Map([[X.record.pair_key, [X]], [P2.record.pair_key, [P2]]]);
  const byEnds = new Map([['entity:char_a || entity:char_b', [P2, X]]]);
  assert.equal(splitEvidence(new Map([['P', P2], ['X', X]]), (s) => s.record, byPair, store, [], [], byEnds).covered, 1);
});

test('반영: 용어 병합 키 치환(group_map)', () => {
  const m = st(D('M', { target: [{ ref: 'term', term_key: 'A2__008#E2', name: 'Coin Rush', entity_type: 'location' }], pair_key: 'entity:char_a || term:A2__008#E2' }));
  assert.ok(replaceMergedKeys(m, { id: new Map(), kind: new Map(), term: new Map([['A2__008#E2', 'A2__136#E2']]), termName: new Map([['A2__136#E2', '코인 러시']]) }));
  assert.equal(m.record.target[0].term_key, 'A2__136#E2');
  assert.equal(m.record.target[0].name, '코인 러시');
  assert.equal(m.record.pair_key, 'entity:char_a || term:A2__136#E2');
});

test('반영: 덮어쓰기 — op별 적용, base_sha 어긋남·철회 기록 손질은 오류', () => {
  const store = fakeStore();
  const mk = (rec, extra) => { const s = st(rec, extra); s.layer_sha = stateSha(s); return s; };
  const R = mk(D('R1', { supporting_evidence: [ev('s1', 1)] }), { verdict: 'RETRACT' });
  const S = mk(D('S1', { supporting_evidence: [ev('s1', 2)] }));
  const U = mk(D('U1'), { verdict: 'UNDECIDED' });
  const states = new Map([R, S, U].map((s) => [s.link_id, s]));
  const merges = { id: new Map(), kind: new Map(), term: new Map() };
  const entries = [
    { stage: 1, link_id: 'R1', op: 'revive', decision: '1', base_sha: R.layer_sha },
    { stage: 1, link_id: 'S1', op: 'set', set: { target: [ent('char_c')], relation_type: 'affiliation' }, decision: '40', base_sha: S.layer_sha },
    { stage: 1, link_id: 'S1', op: 'add_evidence', evidence: [{ scene_id: 's2', line_start: 3, line_end: 4 }], decision: 'x', base_sha: S.layer_sha, rationale_new: '상태: 새 글 s2 L3-L4 / 선후·근거: 같음' },
    { stage: 1, link_id: 'S1', op: 'drop_evidence', evidence: [{ scene_id: 's1', line_start: 2, line_end: 2 }], decision: 'x', base_sha: S.layer_sha },
    { stage: 2, link_id: 'U1', op: 'decide', verdict: 'CONFIRMED', decision: '49', base_sha: U.layer_sha },
  ];
  const r1 = applyOverrides(states, entries, 1, { store, merges });
  assert.deepEqual(r1.errors, []);
  assert.equal(r1.applied, 4);
  assert.equal(R.verdict, 'CONFIRMED');
  assert.equal(R.revived, true);
  assert.equal(S.verdict, 'NEEDS_FIX');
  assert.equal(S.status, 'overridden');
  assert.equal(S.record.pair_key, 'entity:char_a || entity:char_c');
  assert.deepEqual(S.record.supporting_evidence.map((e) => `${e.scene_id}:${e.line_start}-${e.line_end}`), ['s2:3-4']);
  assert.equal(S.record.supporting_evidence[0].quote, 's2:3\ns2:4');
  assert.equal(S.rationale_from, '결정 x');
  assert.equal(U.verdict, 'UNDECIDED'); // stage 2는 아직
  assert.equal(applyOverrides(states, entries, 2, { store, merges }).applied, 1);
  assert.equal(U.verdict, 'CONFIRMED');
  // base_sha 어긋남, 철회 기록에 set
  const R2 = mk(D('R2'), { verdict: 'RETRACT' });
  const s2 = new Map([[R2.link_id, R2]]);
  const bad = applyOverrides(s2, [
    { stage: 1, link_id: 'R2', op: 'set', set: { confidence: '가능성' }, decision: 'a', base_sha: R2.layer_sha },
    { stage: 1, link_id: 'R2', op: 'revive', decision: 'b', base_sha: 'deadbeef' },
  ], 1, { store, merges });
  assert.equal(bad.errors.length, 2);
  assert.match(bad.errors[0], /철회 기록에 set/);
  assert.match(bad.errors[1], /base_sha/);
});

test('반영: 덮어쓰기 swap_ref — 참조 하나만 바꾸고 쌍 키도, 판정·상태는 그대로(머스탱 분리)', () => {
  const store = fakeStore();
  const mk = (rec, extra) => { const s = st(rec, extra); s.layer_sha = stateSha(s); return s; };
  const old = ent('char2_old');
  const A = mk(D('A1', { claimants: [ent('char_a'), ent('char_c')] }), { status: 'confirmed', source: 'P3_D__001' });
  const B = mk(D('B1', { subject: [{ ref: 'surface', name: '전대 a', entity_type: null }] }), { status: 'fixed', source: 'P3R1__001' });
  const C = mk(D('C1'));
  const states = new Map([A, B, C].map((s) => [s.link_id, s]));
  const merges = { id: new Map(), kind: new Map(), term: new Map() };
  const r = applyOverrides(states, [
    { stage: 5, link_id: 'A1', op: 'swap_ref', swaps: [{ field: 'subject', from: 'entity:char_a', to: old }, { field: 'claimants', from: 'entity:char_a', to: old }], decision: '머스탱 분리', base_sha: A.layer_sha },
    { stage: 5, link_id: 'B1', op: 'swap_ref', swaps: [{ field: 'subject', from: 'surface:전대 a', to: old, pair_from: 'entity:char_a' }], decision: '머스탱 분리', base_sha: B.layer_sha },
    { stage: 5, link_id: 'C1', op: 'swap_ref', swaps: [{ field: 'target', from: 'entity:char_zz', to: old }], decision: '머스탱 분리', base_sha: C.layer_sha },
  ], 5, { store, merges });
  assert.equal(r.applied, 2);
  assert.equal(r.errors.length, 1);
  assert.match(r.errors[0], /char_zz가 없다/);
  assert.deepEqual(A.record.subject, [old]);
  assert.deepEqual(A.record.claimants.map((x) => x.entity_id), ['char2_old', 'char_c']);
  assert.equal(A.record.pair_key, 'entity:char2_old || entity:char_b');
  assert.equal(A.verdict, 'CONFIRMED');
  assert.equal(A.status, 'confirmed');
  assert.equal(A.source, 'P3_D__001');
  assert.deepEqual(A.overrides, [{ stage: 5, op: 'swap_ref', decision: '머스탱 분리' }]);
  assert.equal(B.record.pair_key, 'entity:char2_old || entity:char_b');
  assert.equal(B.status, 'fixed');
  // 늦은 합침: 분리 뒤 키를 바꾸면 옛 쌍(old→a)은 자기 고리가 되지 않는다
  const late = { id: new Map([['char_b', 'char_a']]), kind: new Map(), term: new Map() };
  assert.equal(replaceMergedKeys(A, late, 'merged_key_late'), true);
  assert.equal(A.record.pair_key, 'entity:char2_old || entity:char_a');
  assert.equal(A.actions.at(-1).step, 'merged_key_late');
});

test('반영: 덮어쓰기 — B subject 항목 옮기기와 대안 빼기', () => {
  const store = fakeStore();
  const it = (n) => ({ ref: 'item', item_id: `s1__unk_${n}` });
  const B = (id, items) => ({ link_id: id, subject: items.map(it), target: [ent('char_q')], confidence: '가능성', rationale: '글', supporting_evidence: [{ ...ev('s1', 1), reveals_identity: false }], alternatives: [{ entity_id: 'char_m', name: 'm' }] });
  const mk = (rec) => { const s = st(rec, { kind: 'B', alternative_candidates: [{ candidate_ref: 'entity:char_m' }] }); s.layer_sha = stateSha(s); return s; };
  const A = mk(B('B1', ['1', '2', '3']));
  const Z = mk(B('B4', ['9']));
  const states = new Map([[A.link_id, A], [Z.link_id, Z]]);
  const r = applyOverrides(states, [
    { stage: 2, link_id: 'B1', op: 'move_subject_lines', to: 'B4', items: [it('2'), it('3')], decision: '38', base_sha: A.layer_sha, to_base_sha: Z.layer_sha },
    { stage: 2, link_id: 'B1', op: 'set', set: { confidence: '유력한 해석' }, drop_alternatives: ['entity:char_m'], decision: '38', base_sha: A.layer_sha },
    { stage: 2, link_id: 'B4', op: 'add_evidence', evidence: [{ scene_id: 's2', line_start: 5, line_end: 5, reveals_identity: false }], decision: '38', base_sha: Z.layer_sha },
  ], 2, { store, merges: { id: new Map(), kind: new Map() } });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(A.record.subject.map((x) => x.item_id), ['s1__unk_1']);
  assert.deepEqual(Z.record.subject.map((x) => x.item_id), ['s1__unk_9', 's1__unk_2', 's1__unk_3']);
  assert.equal(Z.verdict, 'NEEDS_FIX');
  assert.deepEqual(A.alternative_candidates, []);
  assert.deepEqual(A.record.alternatives, []);
  assert.equal(Z.record.supporting_evidence[1].reveals_identity, false);
});

test('반영 뒤처리: 선택지 블록 표시와 같은 기록을 건드리는 항목 묶기', () => {
  // 선택지가 하나뿐인 블록은 갈래가 아니다(12-10)
  const one = ['', 'a', '[CHOICE_START]', '  [OPTION TEXT="x"]', '  b', '  [OPTION_END]', '[CHOICE_END]', 'c'];
  assert.deepEqual(choiceMaskOf(one).slice(1), [false, false, false, false, false, false, false]);
  const two = ['', 'a', '[CHOICE_START]', '  [OPTION TEXT="x"]', '  b', '  [OPTION_END]', '  [OPTION TEXT="y"]', '  [OPTION_END]', '[CHOICE_END]', 'c'];
  assert.deepEqual(choiceMaskOf(two).slice(1), [false, true, true, true, true, true, true, true, false]);
  // 바깥이 갈래면 안쪽 한 선택지 블록도 갈래 안, 바깥이 한 선택지면 안쪽 두 선택지 블록만 갈래
  const nest = ['', '[CHOICE_START]', '[OPTION TEXT="p"]', '  [CHOICE_START]', '  [OPTION TEXT="q"]', '  [OPTION_END]', '  [OPTION TEXT="r"]', '  [OPTION_END]', '  [CHOICE_END]', '[OPTION_END]', '[CHOICE_END]'];
  assert.deepEqual(choiceMaskOf(nest).slice(1), [false, false, true, true, true, true, true, true, false, false]);
  const t = mergeTasks([
    { id: 'a', kind: 'k', link_ids: ['X', 'Y'], note: '', source: '' },
    { id: 'b', kind: 'k', link_ids: ['Y', 'Z'], note: '', source: '' },
    { id: 'c', kind: 'k', link_ids: ['W'], note: '', source: '' },
  ]);
  assert.equal(t.length, 2);
  assert.deepEqual(t[0].link_ids, ['X', 'Y', 'Z']);
});

// P3F: 지금 상태를 원 기록 자리에, 상향 기준선은 Pass 2 원 값
const lref = (s, a, b = a) => ({ scene_id: s, line_start: a, line_end: b, quote: Array.from({ length: b - a + 1 }, (_, i) => `${s}:${a + i}`).join(' ') });
const fuItem = (id, extra = {}) => ({ link_id: id, task: 'followup', verdict: 'CONFIRMED', evidence_tier: 'EXTRACTED', issues: [], proposed: null, evidence_additions: [], added_contradicting_evidence: [], alternative_candidates: [], upgrade_flags: [], rationale_new: null, split_parts: [], branch_only_reveal: false, ...extra });
const fuSetup = () => {
  const cur = D('D1__001__001', { confidence: '가능성', rationale: '상태: 가능성 / 선후·근거: s1 L1' });
  const dead = D('D1__001__002', { supporting_evidence: [ev('s1', 5)], rationale: '상태: z / 선후·근거: s1 L5' });
  const bundle = {
    bundle_id: 'P3F1__001',
    items: [
      { link_id: cur.link_id, kind: 'D', base_sha: 'a', current: { verdict: 'NEEDS_FIX', record: {} }, pass2: { confidence: '유력한 해석', epistemic_status: 'claimed', bidirectional: false, dropped_evidence: [] } },
      { link_id: dead.link_id, kind: 'D', base_sha: 'b', current: { verdict: 'RETRACT', record: {} }, pass2: { confidence: '가능성', epistemic_status: 'claimed', bidirectional: false, dropped_evidence: [] } },
    ],
    retracted_outside: [],
  };
  const basis = { items: { [cur.link_id]: { kind: 'D', verdict: 'NEEDS_FIX', record: cur }, [dead.link_id]: { kind: 'D', verdict: 'RETRACT', record: dead } }, pairs: { [cur.link_id]: { pair_key: cur.pair_key, verdict: 'NEEDS_FIX' }, [dead.link_id]: { pair_key: dead.pair_key, verdict: 'RETRACT' } } };
  const ctx = { store: fakeStore(), origByKind: { D: new Map([[cur.link_id, cur], [dead.link_id, dead]]), C: new Map(), B: new Map() } };
  const known = { 'entity:char_a': 'a', 'entity:char_b': 'b', 'entity:char_c': 'c' };
  return { cur, dead, bundle, basis, ctx, known };
};
const confFix = (conf) => fuItem('D1__001__001', {
  verdict: 'NEEDS_FIX',
  issues: [{ field: 'confidence', code: 'CONFIDENCE_TOO_HIGH', rationale_action: 'NONE', rationale_quote: null, line_refs: [lref('s1', 1)] }],
  proposed: { ...NULL_PROP, confidence: conf },
  evidence_tier: 'INFERRED',
});

test('P3F 검사: Pass 2 값까지 되돌리기는 되고 넘으면 안 된다, 나눔은 남는 근거와 겹치면 안 된다', () => {
  const { bundle, basis, ctx, known } = fuSetup();
  const shard = (items) => ({ schema_version: 'pass3-followup-shard-0.1.0', bundle_id: 'P3F1__001', items });
  // 가능성 → 유력한 해석(Pass 2 값) 되돌리기 + 철회 기록 그대로 되살림 + 나눔 하나
  const ok = validateFollowupShard({ bundle, basis, ctx, known, shard: shard([confFix('유력한 해석'), fuItem('D1__001__002', { evidence_tier: 'INFERRED', split_parts: [{ line_refs: [lref('s2', 3, 4)], subject_ref: null, target_ref: 'entity:char_c' }] })]) });
  assert.deepEqual(ok.errors, []);
  assert.equal(ok.counts.revive, 1);
  assert.equal(ok.counts.split_parts, 1);
  // Pass 2 값(가능성)보다 올림 → 오류
  const b2 = structuredClone(bundle);
  b2.items[0].pass2.confidence = '가능성';
  basis.items['D1__001__001'].record.confidence = '판단 보류';
  const up = validateFollowupShard({ bundle: b2, basis, ctx, known, shard: shard([confFix('유력한 해석'), fuItem('D1__001__002', { evidence_tier: 'INFERRED' })]) });
  assert.ok(up.errors.some((e) => e.code === 'UPGRADE_FORBIDDEN'));
  basis.items['D1__001__001'].record.confidence = '가능성';
  // 나눔이 남는 근거와 겹침, 모르는 키, C 아닌데 branch_only_reveal → 오류
  const bad = validateFollowupShard({ bundle, basis, ctx, known, shard: shard([fuItem('D1__001__001', { evidence_tier: 'INFERRED', branch_only_reveal: true, split_parts: [{ line_refs: [lref('s1', 1)], subject_ref: null, target_ref: 'entity:char_zz' }] }), fuItem('D1__001__002', { evidence_tier: 'INFERRED' })]) });
  const codes = new Set(bad.errors.map((e) => e.code));
  assert.ok(codes.has('SPLIT_OVERLAP') && codes.has('FIX_REF_NOT_ALLOWED') && codes.has('SCHEMA'));
});

test('P3F 입히기: base_sha 검사, 되살림·고침·나눈 새 기록, 바뀐 칸 기록', () => {
  const { cur, dead } = fuSetup();
  const store = fakeStore();
  const a = st(cur, { verdict: 'NEEDS_FIX', p3f1_sha: 'a' });
  const b = st(dead, { verdict: 'RETRACT', p3f1_sha: 'b' });
  const states = new Map([[a.link_id, a], [b.link_id, b]]);
  const results = new Map([
    [a.link_id, { bundle_id: 'P3F1__001', base_sha: 'a', item: confFix('유력한 해석') }],
    [b.link_id, { bundle_id: 'P3F1__001', base_sha: 'b', item: fuItem(b.link_id, { split_parts: [{ line_refs: [lref('s2', 3, 4)], subject_ref: null, target_ref: 'entity:char_c' }] }) }],
  ]);
  const args = { store, names: new Map([['entity:char_c', 'c']]), recomputePairKey, replaceMergedKeys: () => false, merges: null };
  const r = applyFollowups(states, results, 1, args);
  assert.deepEqual(r.errors, []);
  assert.equal(a.record.confidence, '유력한 해석');
  assert.ok(r.fields.get(a.link_id).has('confidence'));
  assert.equal(b.verdict, 'CONFIRMED');
  assert.equal(b.revived, true);
  const s = states.get('D1__001__002__s1');
  assert.equal(s.status, 'split_pending');
  assert.equal(s.record.target[0].entity_id, 'char_c');
  assert.equal(s.record.pair_key, 'entity:char_a || entity:char_c');
  assert.deepEqual(s.record.supporting_evidence.map((e) => [e.scene_id, e.line_start, e.line_end]), [['s2', 3, 4]]);
  assert.equal(s.record.rationale, null);
  assert.equal(s.semantic_validated, false);
  // 다음 회차에 1:1 판정을 받으면 칸이 바뀌어도(status → followup) 검증 표시가 켜진다
  s.p3f2_sha = 's';
  const rs = applyFollowups(states, new Map([[s.link_id, { bundle_id: 'P3F2__001', base_sha: 's', item: fuItem(s.link_id, { rationale_new: '상태: c와의 관계 / 선후·근거: s2 L3-4' }) }]]), 2, args);
  assert.deepEqual(rs.errors, []);
  assert.equal(s.status, 'followup');
  assert.equal(s.semantic_validated, true);
  // 나눈 기록을 또 나누면 맨 처음 원 기록 아래의 빈 번호를 쓰고 부모도 원 기록이다(__s1__s1을 만들지 않는다)
  const again = new Map([...states].map(([k, v]) => [k, structuredClone(v)]));
  again.get(s.link_id).p3f3_sha = 'x';
  const ra = applyFollowups(again, new Map([[s.link_id, { bundle_id: 'P3F3__001', base_sha: 'x', item: fuItem(s.link_id, { split_parts: [{ line_refs: [lref('s2', 3)], subject_ref: null, target_ref: null }] }) }]]), 3, args);
  assert.deepEqual(ra.errors, []);
  assert.deepEqual(ra.added, ['D1__001__002__s2']);
  assert.equal(again.get('D1__001__002__s2').split_from, 'D1__001__002');
  assert.equal(again.get('D1__001__002__s2').status, 'split_pending');
  // 주변 기록 근거 보강: 겹치지 않는 줄만 더하고 바뀐 칸으로 적는다
  const c = st(D('D1__001__003', { supporting_evidence: [ev('s3', 1, 3)] }), { p3f1_sha: 'c' });
  states.set(c.link_id, c);
  const r3 = applyFollowups(states, new Map([[a.link_id, { bundle_id: 'P3F1__002', base_sha: stateSha(a), item: fuItem(a.link_id, { context_additions: [{ link_id: c.link_id, line_refs: [lref('s3', 2), lref('s3', 9)] }] }) }]]), 1, { ...args, store });
  assert.deepEqual(r3.errors.length, 1); // a의 p3f1_sha는 그대로 'a'라 base_sha 어긋남
  a.p3f1_sha = 'a';
  const r4 = applyFollowups(states, new Map([[a.link_id, { bundle_id: 'P3F1__002', base_sha: 'a', item: fuItem(a.link_id, { context_additions: [{ link_id: c.link_id, line_refs: [lref('s3', 2), lref('s3', 9)] }] }) }]]), 1, args);
  assert.deepEqual(r4.errors, []);
  assert.deepEqual(c.record.supporting_evidence.map((e) => e.line_start), [1, 9]);
  assert.ok(r4.fields.get(c.link_id).has('supporting_evidence'));
  // base_sha가 다르면 오류
  const a2 = st(cur, { verdict: 'NEEDS_FIX', p3f1_sha: 'x' });
  const r2 = applyFollowups(new Map([[a2.link_id, a2]]), new Map([[a2.link_id, results.get(a.link_id)]]), 1, args);
  assert.equal(r2.errors.length, 1);
});

test('P3F 묶음: 과제는 나누지 않고 같은 종류끼리 12건 안팎으로', () => {
  const t = (id, n, kind) => ({ task_id: id, link_ids: Array.from({ length: n }, (_, i) => `${id}_${i}`), items: [{ kind }] });
  const packs = packTasks([t('T1', 5, 'b'), t('T2', 8, 'a'), t('T3', 4, 'a'), t('T4', 3, 'b')], 12);
  assert.deepEqual(packs.map((p) => p.map((x) => x.task_id)), [['T2', 'T3'], ['T1', 'T4']]);
});

test('확정본: Pass 2 순서, 나눈 기록은 원 기록 뒤, 철회는 따로, Pass 3 밖은 unvalidated, 입력이 바뀐 기록만 파생 칸 다시 계산', async () => {
  const { buildMerged, makeDerivers, verifyDerivers } = await import('./graph/pass3-reflect-write.mjs');
  const o1 = { ...D('D1__001__001'), memo_ids: ['s1__rln_001'], evidence_scenes: ['s1'], timeline_info: [], release_dates: {} };
  const o2 = { ...D('D1__001__002'), memo_ids: ['s1__rln_002'], evidence_scenes: ['s1'], timeline_info: [], release_dates: {} };
  const c1 = { link_id: 'C1__001__001', verdict: '다른 대상' };
  const a = st(o1, { status: 'confirmed', source: 'P3_D__001', evidence_tier: 'EXTRACTED' });
  const b = st({ ...o2, supporting_evidence: [ev('s2', 3)] }, { status: 'fixed', source: 'P3R1__001', evidence_tier: 'INFERRED', upgrade_flags: [{ code: 'X', by: 'P3_D__001' }] });
  const bs = st({ ...o2, link_id: 'D1__001__002__s1', supporting_evidence: [ev('s3', 4)] }, { status: 'followup', source: 'P3F2__001', split_from: 'D1__001__002', semantic_validated: true });
  const r = st(D('D1__001__003'), { verdict: 'RETRACT', layer: 'GPT', issues: [{ code: 'NO_SUPPORT' }, { code: 'NO_SUPPORT' }] });
  const states = new Map([a, b, bs, r].map((x) => [x.link_id, x]));
  const o3 = { ...D('D1__001__003'), memo_ids: [], evidence_scenes: [], timeline_info: [], release_dates: {} };
  const store = { meta: (sid) => ({ title_id: `t_${sid}` }) };
  const timeline = new Map([['s1', { history_order: 5 }]]);
  const derive = makeDerivers({ store, timeline, releaseDates: new Map([['t_s1', { release_date: '2024-01-01' }]]), bundleOf: () => { throw new Error('B 없음'); } });
  const pass2 = { D: [o1, o2, o3], C: [c1], B: [] };
  // 원 기록에서 다시 계산하면 원 값이 나와야 한다(여기선 원 값을 계산값으로 맞춰 둔다)
  for (const o of [o1, o2, o3]) Object.assign(o, derive.D(o));
  assert.deepEqual(verifyDerivers({ D: [o1, o2, o3], C: [], B: [] }, derive), []);
  assert.deepEqual(o1.timeline_info, [{ scene_id: 's1', history_order: 5 }]);
  assert.deepEqual(o1.release_dates, { t_s1: '2024-01-01' });
  a.record = structuredClone(o1);
  b.record = { ...structuredClone(o2), supporting_evidence: [ev('s2', 3)] };
  bs.record = { ...structuredClone(o2), link_id: 'D1__001__002__s1', supporting_evidence: [ev('s3', 4)] };
  const m = buildMerged({ states, pass2, derive });
  assert.deepEqual(m.out.D.map((x) => x.link_id), ['D1__001__001', 'D1__001__002', 'D1__001__002__s1']);
  assert.deepEqual(m.out.D.map((x) => x.pass3_status), ['confirmed', 'fixed', 'followup']);
  assert.deepEqual(m.out.D[1].evidence_scenes, ['s1', 's2']);
  assert.deepEqual(m.out.D[2].evidence_scenes, ['s1', 's3']);
  assert.equal(m.out.D[2].pass3_split_from, 'D1__001__002');
  assert.equal(m.out.D[2].semantic_validated, true);
  assert.equal(m.rederived, 2);
  assert.deepEqual(m.retracted.map((x) => [x.link_id, x.codes]), [['D1__001__003', ['NO_SUPPORT']]]);
  assert.deepEqual(m.out.C, [{ ...c1, pass3_status: 'unvalidated', pass3_source: 'U1', evidence_tier: null, semantic_validated: false }]);
  assert.deepEqual(m.upgrades.map((x) => x.link_id), ['D1__001__002']);
  // Pass 3 뒤 증분 기록(BI·CI·DI 3 이상)은 unvalidated(increment_pending), 2까지는 Pass 3 안이라 멈춘다
  const inc = buildMerged({ states, pass2: { ...pass2, B: [{ link_id: 'BI3__t__001', verdict: '같은 대상' }] }, derive });
  assert.deepEqual(inc.out.B.map((x) => [x.pass3_status, x.pass3_source]), [['unvalidated', 'increment_pending']]);
  assert.equal(inc.counts.B.unvalidated_increment, 1);
  assert.throws(() => buildMerged({ states, pass2: { ...pass2, D: [...pass2.D, { ...o3, link_id: 'DI2__001__001' }] }, derive }), /Pass 3 밖/);
  // 반영 상태에 없는데 Pass 3 밖도 아니면 멈춘다
  assert.throws(() => buildMerged({ states, pass2: { ...pass2, C: [{ link_id: 'C1__001__002', verdict: '같은 대상' }] }, derive }), /Pass 3 밖/);
  // 판단 불가가 남으면 멈춘다
  r.verdict = 'UNDECIDED';
  assert.throws(() => buildMerged({ states, pass2, derive }), /판단 불가/);
});

test('확정본: 되살림 감사 관문과 폴더 통째로 바꿔 끼우기', async () => {
  const fs = await import('node:fs');
  const os = await import('node:os');
  const path = await import('node:path');
  const { reviveAuditGate, writeMergedDir } = await import('./graph/pass3-reflect-write.mjs');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'p3w-'));
  try {
    assert.equal(reviveAuditGate({ run: 'x', reflectRoot: root, reviveAuditCheck: () => assert.fail() }).ok, false);
    fs.writeFileSync(path.join(root, 'audit_key_revive.json'), '{}');
    assert.match(reviveAuditGate({ run: 'x', reflectRoot: root, reviveAuditCheck: () => ({ status: 'incomplete', notDone: ['P3AF__001'] }) }).msg, /끝나지 않았다/);
    const dis = { status: 'done', audited: 3, disagreements: [{ link_id: 'D1' }, { link_id: 'D2' }] };
    const g1 = reviveAuditGate({ run: 'x', reflectRoot: root, reviveAuditCheck: () => dis });
    assert.equal(g1.ok, false);
    assert.match(g1.msg, /D1, D2/);
    fs.writeFileSync(path.join(root, 'audit_revive_resolved.json'), JSON.stringify({ resolved: [{ link_id: 'D1' }, { link_id: 'D2' }] }));
    assert.equal(reviveAuditGate({ run: 'x', reflectRoot: root, reviveAuditCheck: () => dis }).ok, true);
    const dir = path.join(root, 'merged');
    writeMergedDir({ dir, files: { 'a.json': '1\n', 'b.json': '2\n' } });
    writeMergedDir({ dir, files: { 'a.json': '3\n' } });
    assert.deepEqual(fs.readdirSync(dir), ['a.json']);
    assert.equal(fs.readFileSync(path.join(dir, 'a.json'), 'utf8'), '3\n');
    assert.deepEqual(fs.readdirSync(root).sort(), ['audit_key_revive.json', 'audit_revive_resolved.json', 'merged']);
  } finally {
    fs.rmSync(root, { recursive: true });
  }
});
