// Pass 3 합친 뒤 단계 시험: 근거 보강 인용 판별, 수정 반영, rationale 기계 검사, 감사 출력 검증·비교
import test from 'node:test';
import assert from 'node:assert/strict';
import { applyFix, checkRationale, citedAdditions, citesOf, claimOf, compareAudit, neonOnlyRetract, taskOf, validateAuditShard } from './graph/pass3-review.mjs';

const LINES = { main_01_02: ['', '가: 오늘부터 내가 지휘한다.', '나: 웃기지 마.', '가: 그래도 따라와.', '나: ···알겠어.'] };
const store = { lines: (sid) => LINES[sid] ?? null, has: (sid) => sid in LINES };
const ref = (id) => ({ ref: 'entity', entity_id: id, name: id, entity_type: 'character' });
const orig = (over = {}) => ({
  link_id: 'D1__001__001', pair_key: 'entity:가 || entity:나', subject: [ref('가')], target: [ref('나')], bidirectional: false,
  relation_type: 'command_or_hierarchy', epistemic_status: 'established', claimants: [], context_scope: 'canon',
  temporal_anchor: 'scene_present', anchor: null, progression: 'initial', prev_link_ids: [], order_basis: 'not_applicable',
  confidence: '유력한 해석', rationale: '상태: 가가 지휘를 선언하고 나가 받아들인다 / 선후·근거: main_01_02 L1-L4에서 처음 나온다',
  supporting_evidence: [{ scene_id: 'main_01_02', line_start: 1, line_end: 1, quote: '가: 오늘부터 내가 지휘한다.' }], contradicting_evidence: [], evidence_scenes: ['main_01_02'], ...over,
});
const emptyProp = () => ({
  subject_ref: null, target_ref: null, bidirectional: null, roles: null, relation_type: null, epistemic_status: null, claimants_refs: null,
  context_scope: null, temporal_anchor: null, clear_anchor: false, anchor: null, progression: null, prev_link_ids: null, order_basis: null,
  confidence: null, link_verdict: null, drop_supporting_indices: [], add_supporting_evidence: [], drop_reveal_indices: [],
});

test('rationale 줄 인용: 장면과 함께 쓴 인용, 줄만 쓴 인용은 근거 장면이 하나일 때만', () => {
  assert.deepEqual(citesOf('선후·근거: main_01_02 L1-L4에서'), [['main_01_02', 1, 4]]);
  assert.deepEqual(citesOf('원문 L67-L73에서'), []);
  assert.deepEqual(citesOf('원문 L67-L73에서', 'main_01_02'), [['main_01_02', 67, 73]]);
  assert.deepEqual(citesOf('maria-n_13 L289에서 처음'), [['maria-n_13', 289, 289]]);
  const ids = new Map([['LIE CAUSE RECOL_14', 0], ['제니퍼f_00', 1], ['main_01_02', 2]]);
  assert.deepEqual(citesOf('LIE CAUSE RECOL_14 L98-103, 제니퍼f_00 L7, main_01_02 L1', null, ids), [['LIE CAUSE RECOL_14', 98, 103], ['제니퍼f_00', 7, 7], ['main_01_02', 1, 1]]);
  const adds = [{ scene_id: 'main_01_02', line_start: 4, line_end: 4 }, { scene_id: 'main_01_02', line_start: 9, line_end: 9 }];
  assert.deepEqual(citedAdditions('main_01_02 L1-L4에서', adds), [adds[0]]);
  assert.deepEqual(citedAdditions('L9에서', adds, 'main_01_02'), [adds[1]]);
  assert.deepEqual(citedAdditions('L9에서', adds, null), []);
});

test('합치는 규칙: 확정 / 같은 철회 / 같은 기계 수정(재작성 여부) / 그 밖은 재판정', () => {
  assert.deepEqual(taskOf({ outcome: 'confirmed' }), { final_verdict: 'CONFIRMED', task: null });
  assert.deepEqual(taskOf({ outcome: 'agreed', final_verdict: 'RETRACT' }), { final_verdict: 'RETRACT', task: null });
  assert.deepEqual(taskOf({ outcome: 'agreed', final_verdict: 'NEEDS_FIX', route: 'A', rationale_rewrite: true }), { final_verdict: 'NEEDS_FIX', task: 'rewrite' });
  assert.deepEqual(taskOf({ outcome: 'agreed', final_verdict: 'NEEDS_FIX', route: 'B' }), { final_verdict: null, task: 'rejudge' });
  assert.deepEqual(taskOf({ outcome: 'disputed' }), { final_verdict: null, task: 'rejudge' });
  const split = { outcome: 'agreed', final_verdict: 'RETRACT', issues_both: ['record_whole:SAME_STATE_SPLIT'] };
  assert.deepEqual(taskOf(split), { final_verdict: 'RETRACT', task: null });
  assert.deepEqual(taskOf(split, { oldRules: true }), { final_verdict: null, task: 'rejudge', rejudge_reason: 'old_rules_same_state_split' });
  assert.deepEqual(taskOf({ ...split, issues_both: ['record_whole:EVIDENCE_NOT_SUPPORT'] }, { oldRules: true }), { final_verdict: 'RETRACT', task: null });
  const cross = { outcome: 'agreed', final_verdict: 'RETRACT', issues_both: ['anchor:ANCHOR_INVALID'], issues_p1_only: ['progression:SAME_STATE_SPLIT'], issues_p2_only: ['record_whole:SAME_STATE_SPLIT'] };
  assert.equal(taskOf(cross, { oldRules: true }).rejudge_reason, 'old_rules_same_state_split');
  assert.equal(taskOf({ ...cross, issues_p2_only: [] }, { oldRules: true }).task, null);
});

test('수정 반영: 낮추는 수정·화자·근거 빼기/더하기, 인용은 원문에서 다시 만든다', () => {
  const prop = { ...emptyProp(), epistemic_status: 'claimed', claimants_refs: ['entity:가'], confidence: '가능성', add_supporting_evidence: [{ scene_id: 'main_01_02', line_start: 3, line_end: 3, quote: '그래도' }] };
  const r = applyFix('D', orig(), prop, { store, additions: [{ scene_id: 'main_01_02', line_start: 4, line_end: 4 }] });
  assert.equal(r.epistemic_status, 'claimed');
  assert.deepEqual(r.claimants, [ref('가')]);
  assert.equal(r.confidence, '가능성');
  assert.deepEqual(r.supporting_evidence.map((e) => [e.line_start, e.quote]), [[1, '가: 오늘부터 내가 지휘한다.'], [3, '가: 그래도 따라와.'], [4, '나: ···알겠어.']]);
  assert.equal(orig().epistemic_status, 'established', '원 기록은 바뀌지 않는다');
  const cleared = applyFix('D', orig({ prev_link_ids: ['X'], progression: 'continues', order_basis: 'script' }), { ...emptyProp(), prev_link_ids: [], progression: 'initial', order_basis: 'not_applicable' }, { store });
  assert.deepEqual([cleared.prev_link_ids, cleared.progression, cleared.order_basis], [[], 'initial', 'not_applicable']);
});

test('새 rationale 기계 검사: 형식·장면·줄 범위·기록 ID', () => {
  const ctx = { kind: 'D', store, origById: new Map([['D1__001__001', {}]]), evidenceRanges: [['main_01_02', 1, 4]] };
  assert.deepEqual(checkRationale('상태: 가가 지휘를 선언하고 나가 받아들인다 / 선후·근거: main_01_02 L1-L4, 앞 기록 D1__001__001', ctx), { errors: [], warnings: [] });
  assert.ok(checkRationale('가가 지휘를 선언하고 나가 받아들인다는 기록이다', ctx).errors.some((e) => e.includes('형식')));
  assert.ok(checkRationale('상태: 가가 지휘를 선언한다 / 선후·근거: main_01_02 L9에서 나온다', ctx).errors.some((e) => e.includes('밖')));
  assert.ok(checkRationale('상태: 가가 지휘를 선언한다 / 선후·근거: main_99_99 L1에서 나온다', ctx).errors.some((e) => e.includes('등록 장면')));
  assert.ok(checkRationale('상태: 가가 지휘를 선언한다 / 선후·근거: 앞 기록 D1__009__009에 이어진다', ctx).errors.some((e) => e.includes('없는 기록')));
});

test('블라인드 카드에는 rationale·확신도·기록 ID가 없다', () => {
  const c = claimOf('D', orig(), [orig()], [orig()]);
  const text = JSON.stringify(c);
  assert.ok(!text.includes('rationale') && !text.includes('유력한 해석') && !text.includes('D1__001__001'));
  assert.equal(c.same_pair_states.length, 1);
  assert.deepEqual(c.same_pair_states[0].cited, [{ scene_id: 'main_01_02', line_start: 1, line_end: 1 }]);
  assert.deepEqual(c.cited, [{ scene_id: 'main_01_02', line_start: 1, line_end: 1 }]);
});

test('감사 출력 검증: 카드 칸만, 금지 코드, 확신도 짝, 인용', () => {
  const bundle = { bundle_id: 'P3A1__001', cards: [{ audit_id: 'A1_0001', kind: 'D', claim: {} }] };
  const sh = (item) => ({ schema_version: 'pass3-audit-shard-0.1.0', bundle_id: 'P3A1__001', auditor_model: 'm', items: [item] });
  const codes = (item) => validateAuditShard({ bundle, shard: sh(item), store }).errors.map((e) => e.code);
  const ok = { audit_id: 'A1_0001', verdict: 'CONFIRMED', evidence_tier: 'EXTRACTED', independent_confidence: '유력한 해석', issues: [] };
  assert.deepEqual(codes(ok), []);
  const lr = [{ scene_id: 'main_01_02', line_start: 2, line_end: 2, quote: '나: 웃기지 마.' }];
  assert.deepEqual(codes({ ...ok, verdict: 'NEEDS_FIX', issues: [{ field: 'epistemic_status', code: 'CLAIM_AS_ESTABLISHED', line_refs: lr }] }), []);
  assert.ok(codes({ ...ok, verdict: 'NEEDS_FIX', issues: [{ field: 'rationale', code: 'RATIONALE_OVERREACH', line_refs: lr }] }).includes('SCHEMA'));
  assert.ok(codes({ ...ok, verdict: 'NEEDS_FIX', issues: [{ field: 'confidence', code: 'CONFIDENCE_TOO_HIGH', line_refs: lr }] }).includes('SCHEMA'));
  assert.ok(codes({ ...ok, verdict: 'RETRACT', independent_confidence: '가능성', issues: [{ field: 'record_whole', code: 'EVIDENCE_NOT_SUPPORT', line_refs: lr }] }).includes('SCHEMA'));
  assert.ok(codes({ ...ok, evidence_tier: 'AMBIGUOUS' }).includes('TIER_CONFIDENCE_CONFLICT'));
  assert.ok(codes({ ...ok, verdict: 'NEEDS_FIX', issues: [{ field: 'subject', code: 'WRONG_SUBJECT', line_refs: [{ ...lr[0], quote: '나: 웃기지 않아.' }] }] }).includes('QUOTE_LOCATION'));
  assert.ok(validateAuditShard({ bundle, shard: { ...sh(ok), items: [] }, store }).errors.some((e) => e.code === 'RECORD_MISSING'));
});

test('감사 비교: 성립↔철회는 갈림, 확신도 한 단계는 통계만, 두 단계는 갈림', () => {
  const exp = (verdict, confidence = '유력한 해석') => ({ verdict, confidence, evidence_tier: 'EXTRACTED' });
  const neon = (verdict, c = '유력한 해석') => ({ verdict, independent_confidence: c, evidence_tier: 'EXTRACTED' });
  assert.equal(compareAudit(exp('CONFIRMED'), neon('CONFIRMED')).disagree, null);
  assert.equal(compareAudit(exp('NEEDS_FIX'), neon('RETRACT', null)).disagree, 'neon_retract');
  assert.equal(compareAudit(exp('CONFIRMED'), neon('NEEDS_FIX')).disagree, 'neon_fix');
  assert.equal(compareAudit(exp('RETRACT', null), neon('CONFIRMED')).disagree, 'neon_holds');
  assert.equal(compareAudit(exp('RETRACT', null), neon('RETRACT', null)).disagree, null);
  assert.deepEqual([compareAudit(exp('CONFIRMED'), neon('CONFIRMED', '가능성')).disagree, compareAudit(exp('CONFIRMED'), neon('CONFIRMED', '가능성')).conf_gap], [null, 1]);
  assert.equal(compareAudit(exp('CONFIRMED'), neon('CONFIRMED', '판단 보류')).disagree, 'confidence_gap');
});

test('neonOnlyRetract: Neon만 철회를 낸 갈림만 고른다', () => {
  const base = { disagreement: 'neon_retract', expected: { verdict: 'CONFIRMED' }, gpt: [{ verdict: 'CONFIRMED' }, { verdict: 'NEEDS_FIX' }], carbon: { verdict: 'CONFIRMED' } };
  assert.equal(neonOnlyRetract(base), true);
  assert.equal(neonOnlyRetract({ ...base, carbon: null }), true);
  assert.equal(neonOnlyRetract({ ...base, gpt: [{ verdict: 'RETRACT' }, { verdict: 'CONFIRMED' }] }), false);
  assert.equal(neonOnlyRetract({ ...base, carbon: { verdict: 'RETRACT' } }), false);
  assert.equal(neonOnlyRetract({ ...base, disagreement: 'neon_holds' }), false);
});

test('3.4 재검토 신호: 한 사람만의 쌍방 진술·보여 주는 회상', async () => {
  const { recheckPatterns } = await import('./graph/pass3-review.mjs');
  const e = (id) => ({ ref: 'entity', entity_id: id });
  const base = { subject: [e('a')], target: [e('b')], claimants: [e('a')], bidirectional: true, epistemic_status: 'claimed', relation_type: 'affinity_or_trust', temporal_anchor: 'scene_present', rationale: '상태: … / 선후·근거: …' };
  assert.deepEqual(recheckPatterns(base), ['one_sided_mutual']);
  assert.deepEqual(recheckPatterns({ ...base, claimants: [e('c')] }), [], '제3자의 말은 쌍방이 맞다');
  assert.deepEqual(recheckPatterns({ ...base, bidirectional: false, temporal_anchor: 'past_before_scene', rationale: '상태: 회상 장면에서 … / 선후·근거: …' }), ['shown_flashback']);
});
