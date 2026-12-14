// Pass 3 증분 도구 1 시험(지시서 GRAPH_RAG_PASS3_INC_TOOL1.md 8절): 작은 가짜 자료로 바닥 고정·가르기·증분 묶음·회차군 번호·감사 전수·지난 검증·본 실행 가드
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import {
  auditTextFixOf,
  baseCheck,
  baseConflictSide,
  baseIncrementOf,
  carryInputsOf,
  carryOf,
  checkCarry,
  expectedBaseOf,
  pastVerificationOpinion,
  staleInputs,
  writeBaseDir,
} from './graph/pass3-inc.mjs';
import { PASS3_SHARD_SCHEMA_VERSION, buildIncrementPlan, incrementBundleId, makeBundle, validateShard } from './graph/pass3.mjs';
import { AUDIT_RATES, AUDIT_RATES_ALL, auditRatesOf, nextGroupNo } from './graph/pass3-review.mjs';
import { guardClosedRun } from './graph/pass3-reflect.mjs';

const sha = (s) => createHash('sha256').update(s).digest('hex');

// ---------------------------------------------------------------------------
// 가짜 자료: 장면 s1·s2·s3(줄 n = "화자: <장면> 줄 n 대사"), 엔티티 a·b

const SCENES = ['s1', 's2', 's3'];
const lineText = (s, n) => `화자: ${s} 줄 ${n} 대사`;
const store = {
  scenes: new Map(SCENES.map((s) => [s, {}])),
  sceneOrder: new Map(SCENES.map((s, i) => [s, i])),
  has: (s) => SCENES.includes(s),
  lines: (s) => (SCENES.includes(s) ? ['', ...Array.from({ length: 40 }, (_, i) => lineText(s, i + 1))] : null),
  meta: (s) => ({ title_id: `t_${s}`, sub_title: null, index_in_title: 0 }),
};
const ent = (id) => ({ ref: 'entity', entity_id: id, name: id, entity_type: 'character' });
const ev = (s, n, quote = lineText(s, n)) => ({ scene_id: s, line_start: n, line_end: n, quote });
const NO_MERGES = { id: new Map(), kind: new Map(), term: new Map(), termName: new Map() };

/** Pass 2 D 원 기록 */
const D = (id, { memo = [`${id}_m`], s = 'a', t = 'b', prev = [], line = 1, ...over } = {}) => ({
  link_id: id,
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
  rationale: '상태: x / 선후·근거: y',
  supporting_evidence: [ev('s1', line)],
  contradicting_evidence: [],
  evidence_scenes: ['s1'],
  ...over,
});
/** 바닥 확정본 기록(Pass 3 상태를 단 것) */
const V = (rec, over = {}) => ({ ...structuredClone(rec), pass3_status: 'confirmed', pass3_source: 'P3_D__001', evidence_tier: 'EXTRACTED', semantic_validated: true, ...over });
const C = (id, over = {}) => ({ link_id: id, subject: [{ ref: 'lines', scene_id: 's2', line_start: 1, line_end: 1 }], target: [{ ref: 'lines', scene_id: 's2', line_start: 3, line_end: 3 }], roles: { clue: 'subject', reveal: 'target' }, verdict: '같은 대상', confidence: '유력한 해석', rationale: '질문: q / 답: a / 근거: r', supporting_evidence: [ev('s2', 1)], contradicting_evidence: [], evidence_scenes: ['s2'], release_order: [], overlapping_items: [], ...over });
const B = (id, over = {}) => ({ link_id: id, subject: [{ ref: 'lines', scene_id: 's3', line_start: 1, line_end: 1 }], target: [ent('a')], verdict: '정체 후보 있음', confidence: '유력한 해석', rationale: 'r', supporting_evidence: [ev('s3', 1)], contradicting_evidence: [], evidence_scenes: ['s3'], release_order: [], alternatives: [], ...over });
const VC = (rec, over = {}) => ({ ...structuredClone(rec), pass3_status: 'confirmed', pass3_source: 'P3_C__001', evidence_tier: 'EXTRACTED', semantic_validated: true, ...over });

/**
 * 세계 하나. old: 바닥 D(사라질 옛 기록), stay: 바닥에도 지금에도 있는 D, neu: 지금 새 D
 * verified: 옛 기록마다 바닥 확정본(없으면 V(old)), retracted: 바닥 철회 [{ link_id, kind, codes, record }]
 */
const world = ({ old = [], stay = [], neu = [], verified = null, retracted = [], c = {}, b = {} } = {}) => {
  const base = {
    verified: { D: verified ?? [...old, ...stay].map((r) => V(r)), C: c.baseVerified ?? [], B: b.baseVerified ?? [] },
    retracted: [...retracted, ...(c.baseRetracted ?? []), ...(b.baseRetracted ?? [])],
    pass2: { D: [...old, ...stay, ...retracted.filter((x) => x.kind === 'D').map((x) => x.record)], C: c.basePass2 ?? [], B: b.basePass2 ?? [] },
  };
  const now = { D: [...stay, ...neu], C: c.now ?? [], B: b.now ?? [] };
  return { base, now };
};
const runCarry = (w, extra = {}) => carryOf({ ...w, merges: NO_MERGES, store, ...extra }).doc;
const judgeOf = (doc, id) => doc.judge.find((x) => x.link_id === id);

// ---------------------------------------------------------------------------
// 바닥 고정

test('바닥 고정: 저장 → 검사 통과, 파일 하나를 바꾸면 검사 실패', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p3inc-base-'));
  try {
    const dir = path.join(tmp, 'inc_002');
    const files = writeBaseDir({ dir, merged: { 'manifest.json': Buffer.from('{"inputs":{}}'), 'verified_D_relations.json': Buffer.from('{"relations":[]}') }, pass2: { 'D_relations.json': Buffer.from('{"relations":[]}') } });
    assert.deepEqual(Object.keys(files), ['merged/manifest.json', 'merged/verified_D_relations.json', 'pass2/D_relations.json']);
    const baseJsonPath = path.join(tmp, 'base.json');
    fs.writeFileSync(baseJsonPath, JSON.stringify({ base_dir: dir, base_increment: 2, base_commit: 'x', files }));
    assert.doesNotThrow(() => baseCheck('inc3', { baseJsonPath }));
    fs.writeFileSync(path.join(dir, 'pass2', 'D_relations.json'), '{"relations":[1]}');
    assert.throws(() => baseCheck('inc3', { baseJsonPath }), /해시가 다르다/);
    fs.writeFileSync(path.join(dir, 'pass2', 'D_relations.json'), '{"relations":[]}');
    fs.writeFileSync(path.join(dir, 'merged', 'extra.json'), '{}');
    assert.throws(() => baseCheck('inc3', { baseJsonPath }), /base\.json에 없는 파일/);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('바닥 증분 번호: increment 칸 없는 manifest = 본 실행(2), 실행 inc<N>의 바닥은 N-1', () => {
  assert.equal(baseIncrementOf({ inputs: {} }), 2);
  assert.equal(baseIncrementOf({ increment: 'inc_003' }), 3);
  assert.equal(expectedBaseOf('inc3'), 2);
  assert.equal(expectedBaseOf('pilot-x'), null);
});

// ---------------------------------------------------------------------------
// 이어받기

test('이어받기: 조건을 모두 채우면 inherit, 대체됨에 inherited_by', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const n = D('DI3__001__001', { memo: ['m1'] });
  const doc = runCarry(world({ old: [o], neu: [n] }));
  assert.deepEqual(doc.inherit, [{ link_id: 'DI3__001__001', from: 'D1__001__001' }]);
  assert.deepEqual(doc.superseded, [{ link_id: 'D1__001__001', kind: 'D', was: 'verified', to: ['DI3__001__001'], inherited_by: 'DI3__001__001' }]);
  assert.equal(doc.judge.length, 0);
  assert.equal(doc.counts.D.inherit, 1);
});

test('이어받기 (a) 바닥 미검증 → base_unvalidated', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const doc = runCarry(world({ old: [o], neu: [D('DI3__001__001', { memo: ['m1'] })], verified: [V(o, { semantic_validated: false })] }));
  assert.deepEqual(judgeOf(doc, 'DI3__001__001').reasons, ['base_unvalidated']);
  assert.equal(doc.superseded[0].inherited_by, null);
});

test('이어받기 (b) 메모: 새 메모 → new_memo, 같은 집합 없음 → no_counterpart, 새 쌍 → new_pair, 짝이 둘 → ambiguous_counterpart', () => {
  const o = D('D1__001__001', { memo: ['m1', 'm2'] });
  const doc = runCarry(world({ old: [o], neu: [D('DI3__001__001', { memo: ['m1', 'm9'] }), D('DI3__001__002', { memo: ['m1'] }), D('DI3__002__001', { memo: ['m7'], s: 'a', t: 'c' })] }));
  assert.deepEqual(judgeOf(doc, 'DI3__001__001').reasons, ['new_memo']);
  assert.deepEqual(judgeOf(doc, 'DI3__001__002').reasons, ['no_counterpart']);
  assert.deepEqual(judgeOf(doc, 'DI3__002__001').reasons, ['new_memo', 'new_pair']);
  // 같은 메모 집합·같은 칸인 새 기록 둘이 옛 기록 하나를 고른다
  const amb = runCarry(world({ old: [o], neu: [D('DI3__001__001', { memo: ['m1', 'm2'] }), D('DI3__001__002', { memo: ['m1', 'm2'], line: 2 })] }));
  assert.deepEqual(judgeOf(amb, 'DI3__001__001').reasons, ['ambiguous_counterpart']);
  assert.deepEqual(judgeOf(amb, 'DI3__001__002').reasons, ['ambiguous_counterpart']);
  assert.equal(amb.inherit.length, 0);
});

test('이어받기 (c) 칸이 다르면 changed_fields와 다른 칸 이름', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const doc = runCarry(world({ old: [o], neu: [D('DI3__001__001', { memo: ['m1'], relation_type: 'conflict_or_hostility', confidence: '가능성' })] }));
  const j = judgeOf(doc, 'DI3__001__001');
  assert.deepEqual(j.reasons, ['changed_fields']);
  assert.deepEqual(j.fields, ['relation_type', 'confidence']);
  assert.equal(j.base_conflict, undefined, 'Pass 3이 안 고친 칸만 달라지면 부딪힘이 아니다');
});

test('이어받기 (e) 인용이 지금 원문과 다르거나 근거 장면이 바뀌었으면 quote_changed', () => {
  const o = D('D1__001__001', { memo: ['m1'], supporting_evidence: [ev('s1', 1, '화자: 옛 대사')] });
  const doc = runCarry(world({ old: [o], neu: [D('DI3__001__001', { memo: ['m1'] })] }));
  assert.deepEqual(judgeOf(doc, 'DI3__001__001').reasons, ['quote_changed']);
  const o2 = D('D1__001__001', { memo: ['m1'] });
  const doc2 = runCarry(world({ old: [o2], neu: [D('DI3__001__001', { memo: ['m1'] })] }), { changedScenes: new Set(['s1']) });
  assert.deepEqual(judgeOf(doc2, 'DI3__001__001').reasons, ['quote_changed']);
});

test('이어받기 (d) 사슬 무리의 한 기록이 어기면 나머지는 chain_mate', () => {
  const o1 = D('D1__001__001', { memo: ['m1'] });
  const o2 = D('D1__001__002', { memo: ['m2'], prev: ['D1__001__001'], line: 2 });
  const o3 = D('D1__001__003', { memo: ['m3'], line: 3 });
  const n1 = D('DI3__001__001', { memo: ['m1'] });
  const n2 = D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2, confidence: '가능성' });
  const n3 = D('DI3__001__003', { memo: ['m3'], line: 3 });
  const doc = runCarry(world({ old: [o1, o2, o3], neu: [n1, n2, n3] }));
  assert.deepEqual(judgeOf(doc, 'DI3__001__002').reasons, ['changed_fields']);
  assert.deepEqual(judgeOf(doc, 'DI3__001__001').reasons, ['chain_mate']);
  assert.deepEqual(doc.inherit, [{ link_id: 'DI3__001__003', from: 'D1__001__003' }], '다른 사슬 무리는 그대로 이어받는다');
  assert.equal(doc.counts.D.chain_mate, 1);
  // 앞 기록이 (a)를 어겨도 짝은 남아 뒤 기록의 prev는 맞고, 뒤 기록은 chain_mate
  const doc2 = runCarry(world({ old: [o1, o2], neu: [D('DI3__001__001', { memo: ['m1'] }), D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2 })], verified: [V(o1, { semantic_validated: false }), V(o2)] }));
  assert.deepEqual(judgeOf(doc2, 'DI3__001__001').reasons, ['base_unvalidated']);
  assert.deepEqual(judgeOf(doc2, 'DI3__001__002').reasons, ['chain_mate']);
});

test('이어받기: prev_link_ids를 새 번호로 옮겨 같으면 같다, 짝 없는 앞 기록을 가리키면 다르다', () => {
  const o1 = D('D1__001__001', { memo: ['m1'] });
  const o2 = D('D1__001__002', { memo: ['m2'], prev: ['D1__001__001'], line: 2 });
  const doc = runCarry(world({ old: [o1, o2], neu: [D('DI3__001__001', { memo: ['m1'] }), D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2 })] }));
  assert.deepEqual(doc.inherit.map((x) => [x.link_id, x.from]), [['DI3__001__001', 'D1__001__001'], ['DI3__001__002', 'D1__001__002']]);
  // 새 앞 기록이 옛 짝이 없는 기록(새 메모)이면 짝이 없다 → 두 기록 모두 다시 판정
  const doc2 = runCarry(world({ old: [o1, o2], neu: [D('DI3__001__001', { memo: ['m1', 'm8'] }), D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2 })] }));
  assert.equal(doc2.inherit.length, 0);
  const j2 = judgeOf(doc2, 'DI3__001__002');
  assert.deepEqual(j2.reasons, ['changed_fields']);
  assert.deepEqual(j2.fields, ['prev_link_ids']);
});

test('이어받기: 나눈 기록(__s1)이 있는 쌍은 칸이 맞는 쪽과 짝짓는다', () => {
  const x = D('D1__001__001', { memo: ['m1'] });
  const vX = V(x);
  const vS = V(x, { link_id: 'D1__001__001__s1', relation_type: 'conflict_or_hostility', pass3_split_from: 'D1__001__001', pass3_status: 'followup' });
  const n1 = D('DI3__001__001', { memo: ['m1'] });
  const n2 = D('DI3__001__002', { memo: ['m1'], relation_type: 'conflict_or_hostility' });
  const doc = runCarry(world({ old: [x], neu: [n1, n2], verified: [vX, vS] }));
  assert.deepEqual(doc.inherit.map((y) => [y.link_id, y.from]), [['DI3__001__001', 'D1__001__001'], ['DI3__001__002', 'D1__001__001__s1']]);
  assert.equal(doc.superseded.length, 2);
  // 지금 Pass 2에 원 기록이 남아 있으면 나눈 기록도 그대로 넘긴다
  const doc2 = runCarry(world({ stay: [x], verified: [vX, vS] }));
  assert.equal(doc2.counts.D.passthrough.verified, 2);
});

test('나눈 기록 무리: 원 기록만 짝이 있고 나눈 기록은 짝이 없으면 무리의 짝을 모두 푼다(split_family), 같은 사슬은 chain_mate', () => {
  const o0 = D('D1__001__001', { memo: ['m0'] });
  const x = D('D1__001__002', { memo: ['m1'], prev: ['D1__001__001'], line: 2 });
  const vS = V(x, { link_id: 'D1__001__002__s1', relation_type: 'conflict_or_hostility', pass3_split_from: 'D1__001__002', pass3_status: 'followup' });
  const n0 = D('DI3__001__001', { memo: ['m0'] });
  const n1 = D('DI3__001__002', { memo: ['m1'], prev: ['DI3__001__001'], line: 2 });
  const doc = runCarry(world({ old: [o0, x], neu: [n0, n1], verified: [V(o0), V(x), vS] }));
  assert.equal(doc.inherit.length, 0);
  assert.deepEqual(judgeOf(doc, 'DI3__001__002').reasons, ['split_family']);
  assert.equal(judgeOf(doc, 'DI3__001__002').base_conflict, undefined);
  assert.deepEqual(judgeOf(doc, 'DI3__001__001').reasons, ['chain_mate']);
  assert.ok(doc.superseded.every((s) => s.inherited_by === null));
});

test('나눈 기록 무리: 원 기록이 철회이고 나눈 기록 둘이 확정본인데 하나만 짝이면 둘 다 안 이어받는다', () => {
  const x = D('D1__001__001', { memo: ['m1'] });
  const s1 = V(x, { link_id: 'D1__001__001__s1', relation_type: 'conflict_or_hostility', pass3_split_from: 'D1__001__001' });
  const s2 = V(x, { link_id: 'D1__001__001__s2', relation_type: 'affiliation', pass3_split_from: 'D1__001__001' });
  const doc = runCarry(world({ neu: [D('DI3__001__001', { memo: ['m1'], relation_type: 'conflict_or_hostility' })], verified: [s1, s2], retracted: [{ link_id: 'D1__001__001', kind: 'D', codes: ['X'], record: x }] }));
  assert.equal(doc.inherit.length, 0);
  assert.deepEqual(judgeOf(doc, 'DI3__001__001').reasons, ['split_family']);
  assert.equal(judgeOf(doc, 'DI3__001__001').base_conflict, undefined, '확정본 짝이 있던 새 기록에는 revived_retract도 붙이지 않는다');
  assert.deepEqual(doc.superseded.map((s) => [s.link_id, s.was, s.inherited_by]), [['D1__001__001', 'retracted', null], ['D1__001__001__s1', 'verified', null], ['D1__001__001__s2', 'verified', null]]);
});

test('claimants는 집합으로 견준다(순서만 다르면 같다)', () => {
  const o = D('D1__001__001', { memo: ['m1'], epistemic_status: 'claimed', claimants: [ent('a'), ent('b')] });
  const n = D('DI3__001__001', { memo: ['m1'], epistemic_status: 'claimed', claimants: [ent('b'), ent('a')] });
  assert.deepEqual(runCarry(world({ old: [o], neu: [n] })).inherit, [{ link_id: 'DI3__001__001', from: 'D1__001__001' }]);
});

test('revived_retract는 칸이 모두 같은 확정본 짝이 있는 새 기록에는 붙이지 않는다', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const o2 = D('D1__001__002', { memo: ['m2'], prev: ['D1__001__001'], line: 2 });
  const t = D('D1__001__009', { memo: ['m1'] });
  const doc = runCarry(world({ old: [o, o2], neu: [D('DI3__001__001', { memo: ['m1'] }), D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2, confidence: '가능성' })], retracted: [{ link_id: 'D1__001__009', kind: 'D', codes: ['SAME_STATE_SPLIT'], record: t }] }));
  const j = judgeOf(doc, 'DI3__001__001');
  assert.deepEqual(j.reasons, ['chain_mate']);
  assert.equal(j.base_conflict, undefined);
});

test('reverted_fix는 견줄 옛 기록이 하나로 정해질 때만(근거 겹침·다른 칸 수가 모두 같으면 붙이지 않는다)', () => {
  const x = D('D1__001__001', { memo: ['m1'] });
  const vX = V(x, { confidence: '가능성', pass3_status: 'fixed' });
  const vS = V(x, { link_id: 'D1__001__001__s1', relation_type: 'conflict_or_hostility', confidence: '가능성', pass3_split_from: 'D1__001__001' });
  const tie = runCarry(world({ old: [x], neu: [D('DI3__001__001', { memo: ['m1'], relation_type: 'affiliation' })], verified: [vX, vS] }));
  assert.deepEqual(judgeOf(tie, 'DI3__001__001').reasons, ['changed_fields']);
  assert.equal(judgeOf(tie, 'DI3__001__001').base_conflict, undefined);
  const uniq = runCarry(world({ old: [x], neu: [D('DI3__001__001', { memo: ['m1'] })], verified: [vX, vS] }));
  assert.deepEqual(judgeOf(uniq, 'DI3__001__001').base_conflict, [{ type: 'reverted_fix', from: 'D1__001__001', fields: [{ field: 'confidence', pass2_before: '유력한 해석', pass3: '가능성', now: '유력한 해석' }] }]);
});

test('칸이 모두 같은 후보가 여럿이면 근거 줄 겹침으로 짝을 정한다, 안 겹치면 모호', () => {
  const o1 = D('D1__001__001', { memo: ['m1'], supporting_evidence: [ev('s1', 1)] });
  const o2 = D('D1__001__002', { memo: ['m1'], supporting_evidence: [ev('s2', 1)] });
  const doc = runCarry(world({ old: [o1, o2], neu: [D('DI3__001__001', { memo: ['m1'], supporting_evidence: [ev('s2', 1)] }), D('DI3__001__002', { memo: ['m1'], supporting_evidence: [ev('s1', 1)] })] }));
  assert.deepEqual(doc.inherit, [{ link_id: 'DI3__001__001', from: 'D1__001__002' }, { link_id: 'DI3__001__002', from: 'D1__001__001' }]);
  const doc2 = runCarry(world({ old: [o1, o2], neu: [D('DI3__001__001', { memo: ['m1'], supporting_evidence: [ev('s3', 1)] }), D('DI3__001__002', { memo: ['m1'], supporting_evidence: [ev('s3', 2)] })] }));
  assert.equal(doc2.inherit.length, 0);
  assert.deepEqual(judgeOf(doc2, 'DI3__001__001').reasons, ['ambiguous_counterpart']);
  assert.deepEqual(judgeOf(doc2, 'DI3__001__002').reasons, ['ambiguous_counterpart']);
});

test('짝 없는 새 기록의 견줄 옛 기록은 확정본·철회 통틀어 근거 겹침 → 다른 칸 수로 하나를 정한다', () => {
  const x = D('D1__001__001', { memo: ['m1'], supporting_evidence: [ev('s1', 1)] });
  const vO = V(x, { confidence: '가능성', pass3_status: 'fixed' });
  const t = D('D1__001__002', { memo: ['m1'], supporting_evidence: [ev('s2', 1)] });
  const T = [{ link_id: 'D1__001__002', kind: 'D', codes: ['SAME_STATE_SPLIT'], record: t }];
  const rf = { type: 'reverted_fix', from: 'D1__001__001', fields: [{ field: 'confidence', pass2_before: '유력한 해석', pass3: '가능성', now: '유력한 해석' }] };
  // ① O의 원 기록 그대로(근거가 O와 겹침): 다른 칸 수는 T가 적어도 O와 견준다 → reverted_fix만
  const j1 = judgeOf(runCarry(world({ old: [x], neu: [D('DI3__001__001', { memo: ['m1'], supporting_evidence: [ev('s1', 1)] })], verified: [vO], retracted: T })), 'DI3__001__001');
  assert.deepEqual(j1.reasons, ['changed_fields']);
  assert.deepEqual(j1.base_conflict, [rf]);
  // ② T의 재현(근거가 T와 겹침) → revived_retract만, changed_fields의 fields는 확정본 후보 O와 견줌
  const j2 = judgeOf(runCarry(world({ old: [x], neu: [D('DI3__001__001', { memo: ['m1'], supporting_evidence: [ev('s2', 1)] })], verified: [vO], retracted: T })), 'DI3__001__001');
  assert.deepEqual(j2.fields, ['confidence']);
  assert.deepEqual(j2.base_conflict, [{ type: 'revived_retract', from: 'D1__001__002', codes: ['SAME_STATE_SPLIT'] }]);
  // ③ 근거 겹침·다른 칸 수가 모두 같으면 없다
  const j3 = judgeOf(runCarry(world({ old: [x], neu: [D('DI3__001__001', { memo: ['m1'], confidence: '낮음', supporting_evidence: [ev('s3', 1)] })], verified: [vO], retracted: T })), 'DI3__001__001');
  assert.deepEqual(j3.reasons, ['changed_fields']);
  assert.equal(j3.base_conflict, undefined);
  // ④ 다른 칸 수는 다른 확정본 기록(O2)이 적지만 근거는 제 옛 기록(O1)과 겹침 → O1과 견줌
  const x1 = D('D1__002__001', { memo: ['m2'], context_scope: 'roleplay', supporting_evidence: [ev('s1', 1)] });
  const x2 = D('D1__002__002', { memo: ['m2'], context_scope: 'flashback', supporting_evidence: [ev('s2', 1)] });
  const j4 = judgeOf(runCarry(world({ old: [x1, x2], neu: [D('DI3__002__001', { memo: ['m2'], supporting_evidence: [ev('s1', 1)] })], verified: [V(x1, { confidence: '가능성', pass3_status: 'fixed' }), V(x2)] })), 'DI3__002__001');
  assert.deepEqual(j4.fields, ['context_scope', 'confidence']);
  assert.deepEqual(j4.base_conflict, [{ ...rf, from: 'D1__002__001' }]);
});

test('이어받기: 합침 표로 키가 바뀐 끝점은 같다고 본다, 그대로 넘기는 기록은 key_changed', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const n = D('DI3__001__001', { memo: ['m1'], s: 'a_old' });
  const merges = { ...NO_MERGES, id: new Map([['a_old', 'a']]) };
  const w = world({ old: [o], neu: [n] });
  assert.equal(runCarry(w).inherit.length, 0, '합침 표 없이는 다르다');
  assert.equal(carryOf({ ...w, merges, store }).doc.inherit.length, 1);
  const st = D('D1__002__001', { memo: ['m5'], s: 'a_old' });
  const doc = carryOf({ ...world({ stay: [st] }), merges, store }).doc;
  assert.deepEqual(doc.key_changed, [{ link_id: 'D1__002__001', kind: 'D', pair_key_from: 'entity:a_old || entity:b', pair_key_to: 'entity:a || entity:b' }]);
});

// ---------------------------------------------------------------------------
// D 감사 뒤 글만 고친 기록(지시서 12절)

test('감사 뒤 글만 고친 기록: 조건을 모두 채워도 목록에 있으면 judge(audit_text_fix), inherited_by는 null', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const n = D('DI3__001__001', { memo: ['m1'] });
  const doc = runCarry(world({ old: [o], neu: [n] }), { textFixIds: new Set(['DI3__001__001']) });
  assert.equal(doc.inherit.length, 0);
  assert.deepEqual(judgeOf(doc, 'DI3__001__001'), { link_id: 'DI3__001__001', kind: 'D', reasons: ['audit_text_fix'] }, '짝은 남지만 칸이 같으므로 reverted_fix도 없다');
  assert.deepEqual(doc.superseded, [{ link_id: 'D1__001__001', kind: 'D', was: 'verified', to: ['DI3__001__001'], inherited_by: null }]);
  assert.deepEqual(doc.counts.D.audit_text_fix, { listed: 1, in_new: 1, sole: 1 });
  assert.deepEqual(doc.counts.C.audit_text_fix, { listed: 0, in_new: 0, sole: 0 });
  assert.deepEqual(doc.counts.B.audit_text_fix, { listed: 0, in_new: 0, sole: 0 });
  assert.deepEqual(doc.counts.D.judge_reasons, { audit_text_fix: 1 });
});

test('감사 뒤 글만 고친 기록: 사슬 무리의 한 기록이 목록에 있으면 나머지는 chain_mate(목록 기록에는 chain_mate를 덧붙이지 않는다)', () => {
  const o1 = D('D1__001__001', { memo: ['m1'] });
  const o2 = D('D1__001__002', { memo: ['m2'], prev: ['D1__001__001'], line: 2 });
  const o3 = D('D1__001__003', { memo: ['m3'], prev: ['D1__001__002'], line: 3 });
  const o9 = D('D1__001__009', { memo: ['m9'], line: 9 });
  const n1 = D('DI3__001__001', { memo: ['m1'] });
  const n2 = D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2 });
  const n3 = D('DI3__001__003', { memo: ['m3'], prev: ['DI3__001__002'], line: 3 });
  const n9 = D('DI3__001__009', { memo: ['m9'], line: 9 });
  const w = world({ old: [o1, o2, o3, o9], neu: [n1, n2, n3, n9] });
  const doc = runCarry(w, { textFixIds: new Set(['DI3__001__002']) });
  assert.deepEqual(judgeOf(doc, 'DI3__001__002').reasons, ['audit_text_fix']);
  assert.deepEqual(judgeOf(doc, 'DI3__001__001').reasons, ['chain_mate']);
  assert.deepEqual(judgeOf(doc, 'DI3__001__003').reasons, ['chain_mate'], '짝은 남으므로 뒤 기록의 prev는 맞고 chain_mate다');
  assert.deepEqual(doc.inherit, [{ link_id: 'DI3__001__009', from: 'D1__001__009' }], '다른 사슬 무리는 그대로 이어받는다');
  assert.equal(doc.counts.D.chain_mate, 2);
  // 목록 기록이 다른 사슬 기록 때문에도 딸려 올 처지여도 까닭은 audit_text_fix 하나
  const doc2 = runCarry(world({ old: [o1, o2, o3], neu: [n1, n2, { ...n3, confidence: '가능성' }] }), { textFixIds: new Set(['DI3__001__001']) });
  assert.deepEqual(judgeOf(doc2, 'DI3__001__001').reasons, ['audit_text_fix']);
  assert.deepEqual(judgeOf(doc2, 'DI3__001__002').reasons, ['chain_mate']);
  assert.deepEqual(judgeOf(doc2, 'DI3__001__003').reasons, ['changed_fields']);
  assert.deepEqual(doc2.counts.D.audit_text_fix, { listed: 1, in_new: 1, sole: 1 });
});

test('감사 뒤 글만 고친 기록: 나눈 기록 무리의 한 짝이 목록에 있으면 무리의 짝이 모두 풀린다(나머지는 split_family)', () => {
  const x = D('D1__001__001', { memo: ['m1'] });
  const vX = V(x);
  const vS = V(x, { link_id: 'D1__001__001__s1', relation_type: 'conflict_or_hostility', pass3_split_from: 'D1__001__001', pass3_status: 'followup' });
  const n1 = D('DI3__001__001', { memo: ['m1'] });
  const n2 = D('DI3__001__002', { memo: ['m1'], relation_type: 'conflict_or_hostility' });
  const w = world({ old: [x], neu: [n1, n2], verified: [vX, vS] });
  const doc = runCarry(w, { textFixIds: new Set(['DI3__001__002']) });
  assert.equal(doc.inherit.length, 0);
  assert.deepEqual(judgeOf(doc, 'DI3__001__001'), { link_id: 'DI3__001__001', kind: 'D', reasons: ['split_family'] });
  assert.deepEqual(judgeOf(doc, 'DI3__001__002'), { link_id: 'DI3__001__002', kind: 'D', reasons: ['audit_text_fix'] });
  assert.ok(doc.superseded.every((s) => s.inherited_by === null));
  assert.deepEqual(doc.counts.D.audit_text_fix, { listed: 1, in_new: 1, sole: 1 });
  // 무리가 목록과 상관없이도 풀릴 때(다른 짝이 (a)를 어김)는 목록 기록도 split_family와 audit_text_fix를 함께
  const doc2 = runCarry(world({ old: [x], neu: [n1, n2], verified: [vX, { ...vS, semantic_validated: false }] }), { textFixIds: new Set(['DI3__001__001']) });
  assert.deepEqual(judgeOf(doc2, 'DI3__001__001').reasons, ['audit_text_fix', 'split_family']);
  assert.deepEqual(judgeOf(doc2, 'DI3__001__002').reasons, ['base_unvalidated', 'split_family']);
  assert.deepEqual(doc2.counts.D.audit_text_fix, { listed: 1, in_new: 1, sole: 0 });
});

test('감사 뒤 글만 고친 기록: 다른 까닭으로 새로 판정에 가는 목록 기록에는 두 까닭을 함께 적는다', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const doc = runCarry(world({ old: [o], neu: [D('DI3__001__001', { memo: ['m1'], confidence: '가능성' }), D('DI3__002__001', { memo: ['m7'], s: 'a', t: 'c' })] }), { textFixIds: new Set(['DI3__001__001', 'DI3__002__001']) });
  const j = judgeOf(doc, 'DI3__001__001');
  assert.deepEqual(j.reasons, ['audit_text_fix', 'changed_fields']);
  assert.deepEqual(j.fields, ['confidence']);
  assert.deepEqual(judgeOf(doc, 'DI3__002__001').reasons, ['audit_text_fix', 'new_memo', 'new_pair']);
  assert.deepEqual(doc.counts.D.audit_text_fix, { listed: 2, in_new: 2, sole: 0 });
  assert.deepEqual(doc.counts.D.judge_reasons, { audit_text_fix: 2, changed_fields: 1, new_memo: 1, new_pair: 1 });
});

test('감사 뒤 글만 고친 기록: 새 기록이 아닌 번호·지금 없는 번호는 결과를 바꾸지 않고 listed에만 잡힌다, 목록이 없으면 출력이 전과 같다', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const st = D('D1__002__001', { memo: ['m5'] });
  const w = world({ old: [o], stay: [st], neu: [D('DI3__001__001', { memo: ['m1'] })] });
  const plain = runCarry(w);
  assert.equal(plain.counts.D.audit_text_fix, undefined, '목록을 안 주면 칸을 두지 않는다');
  assert.equal(JSON.stringify(runCarry(w, { textFixIds: new Set() })), JSON.stringify(plain), '빈 목록은 안 준 것과 바이트까지 같다');
  const doc = runCarry(w, { textFixIds: new Set(['D1__002__001', 'D1__001__001', 'DI3__009__009']) });
  assert.deepEqual(doc.counts.D.audit_text_fix, { listed: 3, in_new: 0, sole: 0 });
  const strip = (d) => JSON.stringify({ ...d, counts: Object.fromEntries(Object.entries(d.counts).map(([k, c]) => { const { audit_text_fix, ...rest } = c; return [k, rest]; })) });
  assert.equal(strip(doc), strip(plain));
});

test('감사 고침 목록 읽기: 파일 여럿·겹친 번호·text_only 없는 파일·이름이 안 맞는 파일은 안 읽음·꼴이 틀리면 멈춤', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p3inc-tfx-'));
  try {
    assert.deepEqual(auditTextFixOf(path.join(tmp, 'none')), { ids: new Set(), files: [] }, '폴더가 없으면 빈 집합');
    fs.writeFileSync(path.join(tmp, 'di3_fix_round2.json'), JSON.stringify({ text_only: ['DI3__001__002', 'DI3__001__003'] }));
    fs.writeFileSync(path.join(tmp, 'di3_fix_round1.json'), JSON.stringify({ text_only: ['DI3__001__001', 'DI3__001__002'] }));
    fs.writeFileSync(path.join(tmp, 'dr5_fix_round1.json'), JSON.stringify({ fields_changed: [] }));
    fs.writeFileSync(path.join(tmp, 'di3_fix_round1_note.json'), JSON.stringify({ text_only: ['X__1'] }));
    fs.writeFileSync(path.join(tmp, 'di3_round1.json'), JSON.stringify({ text_only: ['X__2'] }));
    fs.writeFileSync(path.join(tmp, 'di3_fix_roundA.json'), JSON.stringify({ text_only: ['X__3'] }));
    const r = auditTextFixOf(tmp);
    assert.deepEqual([...r.ids].sort(), ['DI3__001__001', 'DI3__001__002', 'DI3__001__003']);
    assert.deepEqual(r.files.map((p) => path.basename(p)), ['di3_fix_round1.json', 'di3_fix_round2.json', 'dr5_fix_round1.json'], '이름 순, text_only 없는 파일도 읽은 파일에 든다');
    fs.writeFileSync(path.join(tmp, 'dr5_fix_round2.json'), JSON.stringify({ text_only: 'DI3__001__004' }));
    assert.throws(() => auditTextFixOf(tmp), /dr5_fix_round2\.json: text_only가 글자열 배열이 아니다/);
    fs.writeFileSync(path.join(tmp, 'dr5_fix_round2.json'), JSON.stringify({ text_only: ['DI3__001__004', 5] }));
    assert.throws(() => auditTextFixOf(tmp), /dr5_fix_round2\.json/);
    fs.writeFileSync(path.join(tmp, 'dr5_fix_round2.json'), JSON.stringify({ text_only: null }));
    assert.throws(() => auditTextFixOf(tmp), /dr5_fix_round2\.json/);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

test('carry.json 입력 해시에 감사 고침 목록 파일이 들고, 목록 파일이 바뀌면 낡았다고 알아챈다', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p3inc-tfxin-'));
  try {
    const f = path.join(tmp, 'di3_fix_round1.json');
    fs.writeFileSync(f, JSON.stringify({ text_only: ['DI3__001__001'] }));
    const plain = carryInputsOf({ run: 'test-tfx-none', incFiles: [] });
    const inputs = carryInputsOf({ run: 'test-tfx-none', incFiles: [], textFixFiles: [f] });
    const added = Object.keys(inputs).filter((k) => !(k in plain));
    assert.equal(added.length, 1);
    assert.equal(inputs[added[0]], sha(fs.readFileSync(f, 'utf8')));
    assert.deepEqual(Object.keys(carryInputsOf({ run: 'test-tfx-none', incFiles: [], textFixFiles: [] })), Object.keys(plain), '목록 파일이 없으면 입력 해시가 전과 같다');
    assert.ok(!staleInputs(inputs).includes(added[0]));
    fs.writeFileSync(f, JSON.stringify({ text_only: ['DI3__001__001', 'DI3__001__002'] }));
    assert.ok(staleInputs(inputs).includes(added[0]));
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

// ---------------------------------------------------------------------------
// 바닥과 부딪힌 기록

test('바닥과 부딪힌 기록: reverted_fix(Pass 3이 고친 칸을 되돌림), revived_retract(철회 기록을 다시 세움)', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const n = D('DI3__001__001', { memo: ['m1'] });
  const doc = runCarry(world({ old: [o], neu: [n], verified: [V(o, { confidence: '가능성', pass3_status: 'fixed' })] }));
  const j = judgeOf(doc, 'DI3__001__001');
  assert.deepEqual(j.reasons, ['changed_fields']);
  assert.deepEqual(j.base_conflict, [{ type: 'reverted_fix', from: 'D1__001__001', fields: [{ field: 'confidence', pass2_before: '유력한 해석', pass3: '가능성', now: '유력한 해석' }] }]);
  assert.deepEqual(doc.counts.D.base_conflict, { reverted_fix: 1 });

  const t = D('D1__001__002', { memo: ['m2'], relation_type: 'conflict_or_hostility' });
  const doc2 = runCarry(world({ neu: [D('DI3__001__002', { memo: ['m2'], relation_type: 'conflict_or_hostility' })], retracted: [{ link_id: 'D1__001__002', kind: 'D', codes: ['SAME_STATE_SPLIT'], record: t }] }));
  const j2 = judgeOf(doc2, 'DI3__001__002');
  assert.deepEqual(j2.base_conflict, [{ type: 'revived_retract', from: 'D1__001__002', codes: ['SAME_STATE_SPLIT'] }]);
  assert.deepEqual(doc2.superseded, [{ link_id: 'D1__001__002', kind: 'D', was: 'retracted', to: ['DI3__001__002'], inherited_by: null }]);
  // 관계 종류가 다르면 다시 세운 것이 아니다
  const doc3 = runCarry(world({ neu: [D('DI3__001__002', { memo: ['m2'] })], retracted: [{ link_id: 'D1__001__002', kind: 'D', codes: ['X'], record: t }] }));
  assert.equal(judgeOf(doc3, 'DI3__001__002').base_conflict, undefined);
});

test('지난 검증: 같은 쪽·다른 쪽 가르기와 의견 한 줄', () => {
  const rf = [{ type: 'reverted_fix', from: 'D1__001__001', fields: [{ field: 'confidence', pass2_before: '유력한 해석', pass3: '가능성', now: '유력한 해석' }] }];
  const rec = D('DI3__001__001', { memo: ['m1'] });
  assert.equal(baseConflictSide(rf, { verdict: 'NEEDS_FIX', record: { ...rec, confidence: '가능성' } }, NO_MERGES), 'same');
  assert.equal(baseConflictSide(rf, { verdict: 'CONFIRMED', record: rec }, NO_MERGES), 'other');
  assert.equal(baseConflictSide(rf, { verdict: 'RETRACT', record: rec }, NO_MERGES), 'other');
  const rr = [{ type: 'revived_retract', from: 'D1__001__002', codes: ['SAME_STATE_SPLIT'] }];
  assert.equal(baseConflictSide(rr, { verdict: 'RETRACT', record: rec }, NO_MERGES), 'same');
  assert.equal(baseConflictSide(rr, { verdict: 'CONFIRMED', record: rec }, NO_MERGES), 'other');
  assert.deepEqual(pastVerificationOpinion([...rf, ...rr]), { by: '지난 검증', reverted_fix: [{ field: 'confidence', before: '유력한 해석', after: '가능성' }], revived_retract: { verdict: 'RETRACT', codes: ['SAME_STATE_SPLIT'] } });
  const op = JSON.stringify(pastVerificationOpinion(rf));
  assert.ok(!op.includes('D1__001__001'), '옛 기록 번호는 넣지 않는다');
});

// ---------------------------------------------------------------------------
// C·B

test('C·B: 새 기록(범위 안 judge·밖 carry_unvalidated), changed_orig(파생 칸만이면 아니다), scene_changed, 바닥의 increment_pending', () => {
  const c1 = C('C1__001__001');
  const c2 = C('C1__001__002', { rationale: '옛 근거' });
  const c3 = C('C1__001__003');
  const c4 = C('C1__001__004', { supporting_evidence: [ev('s1', 5)], evidence_scenes: ['s1'] });
  const b1 = B('BI3__x__001');
  const w = world({
    c: {
      basePass2: [c1, c2, c3, c4],
      baseVerified: [VC(c1), VC(c2), VC(c3), VC(c4)],
      now: [c1, { ...c2, rationale: '새 근거' }, { ...c3, evidence_scenes: ['s2', 's3'], release_order: [1] }, c4, C('CI3__001__001'), C('CI3__001__002', { verdict: '다른 대상' })],
    },
    b: { basePass2: [b1], baseVerified: [{ ...b1, pass3_status: 'unvalidated', pass3_source: 'increment_pending', semantic_validated: false }], now: [b1] },
  });
  const doc = runCarry(w, { changedScenes: new Set(['s1']) });
  assert.deepEqual(judgeOf(doc, 'C1__001__002'), { link_id: 'C1__001__002', kind: 'C', reasons: ['changed_orig'], fields: ['rationale'] });
  assert.equal(judgeOf(doc, 'C1__001__003'), undefined, '파생 칸만 다르면 다시 판정하지 않는다');
  assert.deepEqual(judgeOf(doc, 'C1__001__004').reasons, ['scene_changed']);
  assert.deepEqual(judgeOf(doc, 'CI3__001__001').reasons, ['new_record']);
  assert.deepEqual(doc.carry_unvalidated, [{ link_id: 'CI3__001__002', kind: 'C', reasons: ['new_record'] }]);
  assert.deepEqual(judgeOf(doc, 'BI3__x__001').reasons, ['new_record']);
  assert.deepEqual(doc.rejudge_base.map((x) => [x.link_id, x.base_status]), [['BI3__x__001', 'unvalidated'], ['C1__001__002', 'confirmed'], ['C1__001__004', 'confirmed']]);
  assert.deepEqual(doc.counts.C.passthrough, { verified: 2, retracted: 0 });
  // 바닥에 있고 지금 없는 기록은 대체됨
  const gone = runCarry(world({ c: { basePass2: [c1], baseVerified: [VC(c1)], now: [] } }));
  assert.deepEqual(gone.superseded, [{ link_id: 'C1__001__001', kind: 'C', was: 'verified', to: [], inherited_by: null }]);
});

// ---------------------------------------------------------------------------
// 수 검사

test('수 검사: 빠진 기록·겹친 기록·이어받기 짝 어긋남을 잡는다', () => {
  const o = D('D1__001__001', { memo: ['m1'] });
  const st = D('D1__002__001', { memo: ['m5'] });
  const w = world({ old: [o], stay: [st], neu: [D('DI3__001__001', { memo: ['m1'] }), D('DI3__003__001', { memo: ['m9'], s: 'x', t: 'y' })] });
  const res = carryOf({ ...w, merges: NO_MERGES, store });
  assert.doesNotThrow(() => checkCarry(res, w));
  const missing = structuredClone(res.doc);
  missing.judge = [];
  assert.throws(() => checkCarry({ ...res, doc: missing }, w), /DI3__003__001: 갈 곳 없음/);
  const dup = structuredClone(res.doc);
  dup.judge.push({ link_id: 'D1__002__001', kind: 'D', reasons: ['x'] });
  assert.throws(() => checkCarry({ ...res, doc: dup }, w), /base·judge/);
  const badInherit = structuredClone(res.doc);
  badInherit.superseded[0].inherited_by = null;
  assert.throws(() => checkCarry({ ...res, doc: badInherit }, w), /inherited_by/);
});

// ---------------------------------------------------------------------------
// 증분 묶음

const fakeInputs = (D2, C2 = [], B2 = []) => ({
  store,
  byTitle: new Map(),
  timeline: new Map(),
  items: new Map(),
  sceneEntities: new Map(),
  D: D2,
  C: C2,
  B: B2,
  audited: { D: new Set(), C: new Set(), B: new Set() },
  sources: { D: 'd', C: 'c', B: 'b' },
});
const LIMITS = { maxRecords: 30, maxChars: 30000, radius: 5, shortFull: 0 };

test('증분 묶음: judge만 든다, 사슬 무리 통째, ID 꼴, 순위 1, 통째가 아니면 멈춘다', () => {
  const d1 = D('DI3__001__001', { memo: ['m1'] });
  const d2 = D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2 });
  const d3 = D('D1__005__001', { memo: ['m3'], s: 'x', t: 'y' });
  const c1 = C('CI3__001__001');
  const inputs = fakeInputs([d1, d2, d3], [c1, C('C1__009__001')]);
  const plan = buildIncrementPlan({ inputs, run: 'inc3', limits: LIMITS, judge: { D: new Set([d1.link_id, d2.link_id]), C: new Set([c1.link_id]), B: new Set() }, increment: 'inc_003', incNo: 3, carrySha: 'abc' });
  assert.deepEqual(plan.bundles.map((b) => [b.bundle_id, b.kind, b.tier, b.link_ids]), [['P3I3_D__001', 'D', 1, ['DI3__001__001', 'DI3__001__002']], ['P3I3_C__001', 'C', 1, ['CI3__001__001']]]);
  assert.equal(plan.increment, 'inc_003');
  assert.equal(plan.carry_sha256, 'abc');
  assert.deepEqual(plan.population, { D: 2, C: 1, B: 0 });
  assert.equal(incrementBundleId(3, 'B', 1), 'P3I3_B__001');
  assert.throws(() => buildIncrementPlan({ inputs, run: 'inc3', limits: LIMITS, judge: { D: new Set([d2.link_id]), C: new Set(), B: new Set() }, increment: 'inc_003', incNo: 3 }), /사슬 무리가 통째로/);
  assert.throws(() => buildIncrementPlan({ inputs, run: 'inc3', limits: LIMITS, judge: { D: new Set(), C: new Set(['CI3__009__009']), B: new Set() }, increment: 'inc_003', incNo: 3 }), /carry를 다시 한다/);
});

test('증분 묶음: 바닥 판정이 묶음에 없고, 가짜 판정 출력(모두 확정)이 validate를 통과한다', () => {
  const d1 = D('DI3__001__001', { memo: ['m1'] });
  const d2 = D('DI3__001__002', { memo: ['m2'], prev: ['DI3__001__001'], line: 2, confidence: '가능성' });
  const inputs = fakeInputs([d1, d2]);
  const { bundle } = makeBundle({ kind: 'D', bundleId: 'P3I3_D__001', run: 'inc3', tier: 1, records: [d1, d2], inputs, radius: 5, shortFull: 0 });
  const text = JSON.stringify(bundle);
  for (const k of ['pass3_status', 'pass3_source', 'semantic_validated', 'pass3_inherited_from', 'base_conflict', 'evidence_tier', 'memo_ids']) assert.ok(!text.includes(k), k);
  const shard = { schema_version: PASS3_SHARD_SCHEMA_VERSION, bundle_id: 'P3I3_D__001', kind: 'D', verdicts: bundle.records.map((r) => ({ link_id: r.link_id, verdict: 'CONFIRMED', evidence_tier: r.confidence === '유력한 해석' ? 'EXTRACTED' : 'INFERRED', issues: [], proposed: null, evidence_additions: [], added_contradicting_evidence: [], alternative_candidates: [], upgrade_flags: [] })) };
  const r = validateShard({ bundle, shard, origById: new Map([d1, d2].map((x) => [x.link_id, x])), store });
  assert.deepEqual(r.errors, []);
});

test('carry.json이 낡으면(입력 해시가 다르면) 알아챈다', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'p3inc-stale-'));
  try {
    fs.writeFileSync(path.join(tmp, 'a.json'), '1');
    const inputs = { 'a.json': sha('1'), 'gone.json': null };
    assert.deepEqual(staleInputs(inputs, tmp), []);
    fs.writeFileSync(path.join(tmp, 'a.json'), '2');
    assert.deepEqual(staleInputs(inputs, tmp), ['a.json']);
    fs.writeFileSync(path.join(tmp, 'gone.json'), '0');
    assert.deepEqual(staleInputs(inputs, tmp), ['a.json', 'gone.json']);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
});

// ---------------------------------------------------------------------------
// 재판정·감사·최종 판정 도구

test('회차군 번호: 증분 실행만 본 실행 마지막 + 1부터, 파일럿·본 실행은 지금 그대로', () => {
  const main5 = [1, 2, 3, 4, 5].map((group) => ({ group }));
  assert.equal(nextGroupNo({ groups: [], increment: 'inc_003', mainGroups: main5 }), 6);
  assert.equal(nextGroupNo({ groups: [{ group: 6 }], increment: 'inc_003', mainGroups: main5 }), 7);
  assert.equal(nextGroupNo({ groups: [] }), 1, '파일럿(증분 아님)은 1부터');
  assert.equal(nextGroupNo({ groups: main5 }), 6, '본 실행은 이어서');
  assert.equal(nextGroupNo({ groups: [], increment: 'inc_003', mainGroups: [] }), 1);
});

test('감사 전수 옵션: 모든 층 비율 1, 옵션이 없으면 본 실행 비율 그대로', () => {
  assert.equal(auditRatesOf(), AUDIT_RATES);
  assert.deepEqual(Object.keys(AUDIT_RATES_ALL), Object.keys(AUDIT_RATES));
  assert.ok(Object.values(auditRatesOf({ all: true })).every((x) => x === 1));
  assert.deepEqual(AUDIT_RATES, { rejudge: 1, doubtful: 1, fix_A: 0.25, retract: 0.25, confirmed_high: 0.08, confirmed_low: 0.03 });
});

// ---------------------------------------------------------------------------
// 본 실행 가드

test('본 실행 가드: Pass 2 해시가 확정본 입력과 다르면 멈추고, 같으면 지나간다', () => {
  const manifest = { inputs: { 'd.json': 'h1', 'c.json': 'h2', 'other.json': 'zz' } };
  assert.doesNotThrow(() => guardClosedRun({ run: 'main', cmd: 'write', manifest, current: { 'd.json': 'h1', 'c.json': 'h2' } }));
  assert.throws(() => guardClosedRun({ run: 'main', cmd: 'write', manifest, current: { 'd.json': 'h1', 'c.json': 'h3' }, commit: 'ccf1764277a9' }), /닫혔다.*ccf17642.*c\.json.*증분/s);
  for (const cmd of ['build', 'check', 'followups', 'followup-input', 'revive-audit-input']) assert.throws(() => guardClosedRun({ run: 'main', cmd, manifest, current: { 'c.json': 'x' } }), /닫혔다/);
  assert.doesNotThrow(() => guardClosedRun({ run: 'main', cmd: 'followup-status', manifest, current: { 'c.json': 'x' } }), '상태만 읽는 명령은 막지 않는다');
  assert.doesNotThrow(() => guardClosedRun({ run: 'pilot-x', cmd: 'write', manifest, current: { 'c.json': 'x' } }));
  // 증분 반영 뒤의 확정본이면 해시가 같아도 멈춘다
  assert.throws(() => guardClosedRun({ run: 'main', cmd: 'write', manifest: { ...manifest, increment: 'inc_003' }, current: { 'd.json': 'h1', 'c.json': 'h2' } }), /증분 반영 뒤/);
  assert.throws(() => guardClosedRun({ run: 'main', cmd: 'check', manifest: { ...manifest, increment_no: 3 }, current: { 'd.json': 'h1' } }), /증분 반영 뒤/);
});
