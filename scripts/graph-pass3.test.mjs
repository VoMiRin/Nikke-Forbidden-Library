// Pass 3 도구 시험. 설계 4.2절 검사(산문 금지·상향 금지·수정 경로·사슬 정리)를 통과·실패 짝으로 고정한다
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ISSUE_CODES,
  ISSUE_FIELDS,
  PASS3_SHARD_SCHEMA_VERSION,
  chainComponents,
  fixRouteOf,
  shardSchema,
  stringifyBundle,
  validateShard,
} from './graph/pass3.mjs';

// 가짜 장면 원문: s1은 L1~L4
const LINES = { s1: ['', '가: 오늘부터 내가 지휘한다.', '나: 웃기지 마.', '가: 그래도 따라와.', '나: ···알겠어.'] };
const store = { lines: (sid) => LINES[sid] ?? null, has: (sid) => sid in LINES };

const ref = (id) => ({ ref: 'entity', entity_id: id, name: id, entity_type: 'character' });
const orig = (over = {}) => ({
  link_id: 'X__001', pair_key: 'entity:가 || entity:나', subject: [ref('가')], target: [ref('나')], bidirectional: false,
  relation_type: 'command_or_hierarchy', epistemic_status: 'established', claimants: null, context_scope: 'canon',
  temporal_anchor: 'scene_present', anchor: null, progression: 'initial', prev_link_ids: [], order_basis: 'not_applicable',
  confidence: '유력한 해석', rationale: '상태: 가가 지휘를 선언하고 나가 따른다 / 선후·근거: s1 L1에서 처음 나온다',
  supporting_evidence: [{ scene_id: 's1', line_start: 1, line_end: 1, quote: '가: 오늘부터 내가 지휘한다.' }], contradicting_evidence: [], ...over,
});
const bundle = (records) => ({ bundle_id: 'P3_D__001', kind: 'D', records: records.map((r) => ({ link_id: r.link_id })), allowed_refs: [{ key: 'entity:가' }, { key: 'entity:나' }] });
const lr = (a, b, quote) => ({ scene_id: 's1', line_start: a, line_end: b, quote });
const emptyProp = () => ({
  subject_ref: null, target_ref: null, bidirectional: null, roles: null, relation_type: null, epistemic_status: null, claimants_refs: null,
  context_scope: null, temporal_anchor: null, clear_anchor: false, anchor: null, progression: null, prev_link_ids: null, order_basis: null,
  confidence: null, link_verdict: null, drop_supporting_indices: [], add_supporting_evidence: [], drop_reveal_indices: [],
});
const verdict = (over = {}) => ({ link_id: 'X__001', verdict: 'CONFIRMED', evidence_tier: 'EXTRACTED', issues: [], proposed: null, evidence_additions: [], added_contradicting_evidence: [], alternative_candidates: [], upgrade_flags: [], ...over });
const shard = (verdicts) => ({ schema_version: PASS3_SHARD_SCHEMA_VERSION, bundle_id: 'P3_D__001', kind: 'D', verdicts });
const run = (records, verdicts) => validateShard({ bundle: bundle(records), shard: shard(verdicts), origById: new Map(records.map((r) => [r.link_id, r])), store });
const codes = (r) => r.errors.map((e) => e.code);

test('스키마: 모든 객체가 strict(required = 모든 속성, additionalProperties false)', () => {
  const walk = (s, where) => {
    if (!s || typeof s !== 'object') return;
    if (s.type === 'object') {
      assert.equal(s.additionalProperties, false, where);
      assert.deepEqual([...s.required].sort(), Object.keys(s.properties).sort(), where);
    }
    for (const [k, v] of Object.entries(s)) if (v && typeof v === 'object') walk(v, `${where}.${k}`);
  };
  walk(shardSchema(), '$');
  assert.ok(ISSUE_FIELDS.includes('link_verdict'));
  assert.ok(!ISSUE_CODES.includes('CONFIDENCE_TOO_LOW_UPGRADE_NEEDED'));
});

test('CONFIRMED 통과, 누락·중복·묶음 밖 기록은 실패', () => {
  assert.deepEqual(codes(run([orig()], [verdict()])), []);
  assert.ok(codes(run([orig()], [])).includes('RECORD_MISSING'));
  assert.ok(codes(run([orig()], [verdict(), verdict()])).includes('EXTRA_RECORD'));
  assert.ok(codes(run([orig()], [verdict(), verdict({ link_id: 'Y__009' })])).includes('EXTRA_RECORD'));
});

test('인용은 원문 그대로, rationale_quote는 원 rationale의 부분 문자열', () => {
  const bad = verdict({ verdict: 'RETRACT', evidence_tier: 'AMBIGUOUS', confidence: null, issues: [{ field: 'record_whole', code: 'EVIDENCE_NOT_SUPPORT', rationale_action: 'NONE', rationale_quote: null, line_refs: [lr(2, 2, '나: 웃기지 않아.')] }] });
  assert.ok(codes(run([orig()], [bad])).includes('QUOTE_LOCATION'));
  const rq = (q) => verdict({ verdict: 'NEEDS_FIX', evidence_tier: 'EXTRACTED', issues: [{ field: 'rationale', code: 'RATIONALE_OVERREACH', rationale_action: 'REWRITE_REQUIRED', rationale_quote: q, line_refs: [lr(2, 2, '나: 웃기지 마.')] }], proposed: emptyProp() });
  assert.deepEqual(codes(run([orig()], [rq('나가 따른다')])), []);
  assert.ok(codes(run([orig()], [rq('나가 기꺼이 따른다')])).includes('RATIONALE_QUOTE_SUBSTRING'));
  assert.ok(codes(run([orig()], [rq(null)])).includes('RATIONALE_QUOTE_SUBSTRING'));
});

test('상향 금지: 확신도는 낮추기만, claimed 제안은 established에만', () => {
  const fix = (o, prop, field) => run([o], [verdict({ verdict: 'NEEDS_FIX', evidence_tier: 'INFERRED', issues: [{ field, code: 'CONFIDENCE_TOO_HIGH', rationale_action: 'KEEP', rationale_quote: null, line_refs: [lr(1, 1, '가: 오늘부터 내가 지휘한다.')] }], proposed: { ...emptyProp(), ...prop } })]);
  assert.deepEqual(codes(fix(orig(), { confidence: '가능성' }, 'confidence')), []);
  assert.ok(codes(fix(orig({ confidence: '판단 보류' }), { confidence: '가능성' }, 'confidence')).includes('UPGRADE_FORBIDDEN'));
  assert.ok(codes(fix(orig({ epistemic_status: 'claimed', claimants: [ref('가')] }), { epistemic_status: 'claimed' }, 'epistemic_status')).includes('UPGRADE_FORBIDDEN'));
});

test('established → claimed는 화자가 있어야 한다(Pass 2 형식)', () => {
  const v = (prop, fields) => verdict({ verdict: 'NEEDS_FIX', evidence_tier: 'EXTRACTED', issues: fields.map((field) => ({ field, code: 'DECLARATION_AS_ESTABLISHED', rationale_action: 'REWRITE_REQUIRED', rationale_quote: null, line_refs: [lr(2, 2, '나: 웃기지 마.')] })), proposed: { ...emptyProp(), ...prop } });
  assert.ok(codes(run([orig()], [v({ epistemic_status: 'claimed' }, ['epistemic_status'])])).includes('FIX_RESULT_INVALID_PASS2'));
  assert.deepEqual(codes(run([orig()], [v({ epistemic_status: 'claimed', claimants_refs: ['entity:가'] }, ['epistemic_status', 'claimants'])])), []);
  assert.ok(codes(run([orig()], [v({ epistemic_status: 'claimed', claimants_refs: ['entity:다'] }, ['epistemic_status', 'claimants'])])).includes('FIX_REF_NOT_ALLOWED'));
  // 고친 칸마다 같은 칸 지적이 있어야 한다
  assert.ok(codes(run([orig()], [v({ epistemic_status: 'claimed', claimants_refs: ['entity:가'] }, ['epistemic_status'])])).includes('ISSUE_PROPOSED_MISMATCH'));
});

test('판정 ↔ issues ↔ proposed 짝, evidence_tier × 확신도', () => {
  assert.ok(codes(run([orig()], [verdict({ verdict: 'NEEDS_FIX' })])).includes('VERDICT_ISSUE_MISMATCH'));
  assert.ok(codes(run([orig()], [verdict({ evidence_tier: 'AMBIGUOUS' })])).includes('TIER_CONFIDENCE_CONFLICT'));
  assert.ok(codes(run([orig({ confidence: '가능성' })], [verdict()])).includes('TIER_CONFIDENCE_CONFLICT'));
  const flagged = verdict({ upgrade_flags: [{ code: 'CONFIDENCE_TOO_LOW', line_refs: [lr(4, 4, '나: ···알겠어.')] }] });
  assert.deepEqual(codes(run([orig({ confidence: '가능성' })], [flagged])), []);
});

test('수정 경로: 낮추는 수정은 A, 끝점·관계 종류·사슬은 B', () => {
  const o = orig();
  assert.equal(fixRouteOf(o, { ...emptyProp(), confidence: '가능성' }), 'A');
  assert.equal(fixRouteOf(o, { ...emptyProp(), relation_type: 'affinity_or_trust' }), 'B');
  assert.equal(fixRouteOf(o, { ...emptyProp(), target_ref: 'entity:다' }), 'B');
  assert.equal(fixRouteOf(o, { ...emptyProp(), bidirectional: true }), 'B');
  assert.equal(fixRouteOf({ ...o, bidirectional: true }, { ...emptyProp(), bidirectional: false }), 'A');
  assert.equal(fixRouteOf(o, { ...emptyProp(), order_basis: 'unknown' }), 'A');
  assert.equal(fixRouteOf(o, { ...emptyProp(), order_basis: 'script' }), 'B');
  assert.equal(fixRouteOf(o, { ...emptyProp(), prev_link_ids: [] , progression: 'initial' }), 'B');
  assert.equal(fixRouteOf(o, { ...emptyProp(), prev_link_ids: [], progression: 'initial' }, { chainClear: true }), 'A');
});

test('같은 묶음 앞 기록을 철회하면 뒤 기록 사슬을 함께 정리한다', () => {
  const a = orig({ link_id: 'X__001' });
  const b = orig({ link_id: 'X__002', progression: 'continues', prev_link_ids: ['X__001'], order_basis: 'script', supporting_evidence: [{ scene_id: 's1', line_start: 4, line_end: 4, quote: '나: ···알겠어.' }] });
  const retract = verdict({ link_id: 'X__001', verdict: 'RETRACT', evidence_tier: 'AMBIGUOUS', issues: [{ field: 'record_whole', code: 'EVIDENCE_NOT_SUPPORT', rationale_action: 'NONE', rationale_quote: null, line_refs: [lr(2, 2, '나: 웃기지 마.')] }] });
  const keep = verdict({ link_id: 'X__002' });
  assert.ok(codes(run([a, b], [retract, keep])).includes('BROKEN_CHAIN_AFTER_VERDICT'));
  const cleared = verdict({ link_id: 'X__002', verdict: 'NEEDS_FIX', issues: [
    { field: 'prev_link_ids', code: 'PREV_LINK_RETRACTED', rationale_action: 'KEEP', rationale_quote: null, line_refs: [lr(4, 4, '나: ···알겠어.')] },
    { field: 'progression', code: 'PREV_LINK_RETRACTED', rationale_action: 'KEEP', rationale_quote: null, line_refs: [lr(4, 4, '나: ···알겠어.')] },
    { field: 'order_basis', code: 'PREV_LINK_RETRACTED', rationale_action: 'KEEP', rationale_quote: null, line_refs: [lr(4, 4, '나: ···알겠어.')] },
  ], proposed: { ...emptyProp(), prev_link_ids: [], progression: 'initial', order_basis: 'not_applicable' } });
  const r = run([a, b], [retract, cleared]);
  assert.deepEqual(codes(r), []);
  assert.equal(r.routes.X__002, 'A');
});

test('사슬 컴포넌트는 prev_link_ids 무방향 연결 요소다', () => {
  const comps = chainComponents([
    { link_id: 'a' }, { link_id: 'b', prev_link_ids: ['a'] }, { link_id: 'c', prev_link_ids: ['b'] }, { link_id: 'd' }, { link_id: 'e', prev_link_ids: ['zzz'] },
  ]);
  assert.deepEqual(comps.map((c) => c.map((r) => r.link_id).sort()).sort(), [['a', 'b', 'c'], ['d'], ['e']]);
});

test('묶음 JSON은 기록마다 한 줄이고 다시 읽힌다', () => {
  const b = { bundle_id: 'P3_D__001', kind: 'D', records: [{ link_id: 'a' }, { link_id: 'b' }], allowed_refs: [{ key: 'entity:가' }], timeline: {} };
  const text = stringifyBundle(b);
  assert.deepEqual(JSON.parse(text), b);
  assert.ok(text.includes('\n{"link_id":"a"},\n'));
});

test('근거 보강: 인용 검사, 이미 있는 근거와 겹치면 오류, 철회에는 못 씀', () => {
  const o = orig();
  assert.deepEqual(codes(run([o], [verdict({ evidence_additions: [lr(4, 4, '나: ···알겠어.')] })])), []);
  assert.ok(codes(run([o], [verdict({ evidence_additions: [lr(1, 1, '가: 오늘부터 내가 지휘한다.')] })])).includes('EVIDENCE_ADDITION_INVALID'));
  assert.ok(codes(run([o], [verdict({ evidence_additions: [lr(4, 4, '다른 말')] })])).includes('QUOTE_LOCATION'));
  const retract = verdict({ verdict: 'RETRACT', evidence_tier: 'AMBIGUOUS', issues: [{ field: 'record_whole', code: 'EVIDENCE_NOT_SUPPORT', rationale_action: 'NONE', rationale_quote: null, line_refs: [lr(2, 2, '나: 웃기지 마.')] }], evidence_additions: [lr(4, 4, '나: ···알겠어.')] });
  assert.ok(codes(run([o], [retract])).includes('EVIDENCE_ADDITION_INVALID'));
});
