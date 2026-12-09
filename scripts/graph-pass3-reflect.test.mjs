import assert from 'node:assert/strict';
import test from 'node:test';
import { choiceMaskOf, mergeTasks } from './graph/pass3-reflect-followups.mjs';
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
  const lines = ['', 'a', '[CHOICE_START]', '  [OPTION TEXT="x"]', '  b', '  [OPTION_END]', '[CHOICE_END]', 'c'];
  assert.deepEqual(choiceMaskOf(lines).slice(1), [false, true, true, true, true, true, false]);
  const t = mergeTasks([
    { id: 'a', kind: 'k', link_ids: ['X', 'Y'], note: '', source: '' },
    { id: 'b', kind: 'k', link_ids: ['Y', 'Z'], note: '', source: '' },
    { id: 'c', kind: 'k', link_ids: ['W'], note: '', source: '' },
  ]);
  assert.equal(t.length, 2);
  assert.deepEqual(t[0].link_ids, ['X', 'Y', 'Z']);
});
