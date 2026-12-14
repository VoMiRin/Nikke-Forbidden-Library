// Pass 2 D 도구 시험. 8절 구현 조건(8.1·8.2·8.3)을 통과·실패 사례 짝으로 고정한다
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { GRAPH_DATA_DIR } from './graph/lib.mjs';
import { SceneStore, loadRegistry, readJsonIfExists } from './graph/pass2-lib.mjs';
import { makeRetraction } from './graph/increment-scope.mjs';
import {
  collectMinorNotes,
  diffDShards,
  AUDIT_LARGE_UNIT_MEMOS,
  CLAIM_MANY_MEMOS,
  appendPart,
  sampleDAudit,
  resolveDAuditRate,
  diffPairStatus,
  effectiveDEntries,
  effectiveMemoPairs,
  canonStoredKey,
  planCleanup,
  planIncrement,
  incNoOf,
  scopedAliasesOf,
  evidenceScenesOf,
  makeCanon,
  makePass3Prior,
  pass3StatusOf,
  priorJudgmentsOf,
  movedInPass3Records,
  priorCountsOf,
  priorJsonCharsOf,
  priorAnchorOf,
  incrementPriorFields,
  resolvePriorSource,
  buildIncrementBundles,
  buildCleanup,
  checkCleanupPriorOpt,
  resolveCleanupPriorSource,
  stringifyBundle,
  memosExclusive,
  mergeRanges,
  packUnits,
  pairKeyOf,
  parseCsv,
  routeGraphOf,
  timelineOfScenes,
  unitStratum,
  validateDShard,
} from './graph/pass2-d.mjs';

const store = new SceneStore();
const routes = routeGraphOf(store);
const timeline = timelineOfScenes(parseCsv(fs.readFileSync(path.join(GRAPH_DATA_DIR, 'world_history_order.csv'), 'utf8')), store);
const canon = makeCanon({ registry: loadRegistry(), official: readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'entities.json')) ?? {}, terms: readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'terms.json'))?.terms ?? [], userMerges: readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json')) ?? {} });
const ctx = { store, canon, timeline, routes };
const line = (sid, n) => store.lines(sid)[n];
const ev = (sid, a, b = a) => ({ scene_id: sid, line_start: a, line_end: b, quote: store.lines(sid).slice(a, b + 1).join('\n') });
const codes = (r) => r.errors.map((e) => e.code);

test('경로: 병렬 표시라도 한 경로에서 이어지면 배타가 아니고, 재시작 간선으로만 이어지는 결말끼리는 배타다(8.2-3·8.3)', () => {
  assert.equal(routes.scenesExclusive('fading_affection_1212', 'fading_affection_1211'), false);
  assert.equal(routes.scenesExclusive('fading_affection_7101', 'fading_affection_8101'), true);
  assert.equal(routes.scenesExclusive('2x2_love_1ch_03', '2x2_love_1ch_04'), true);
  // 경로 그래프 없는 선형 이야기는 장면 사이 배타 검사를 하지 않는다
  assert.equal(routes.scenesExclusive('main_14_14', 'main_14_17'), false);
});

test('배타 메모: 같은 장면 같은 선택지의 다른 옵션, 다른 루트 장면(G2)', () => {
  const doc = JSON.parse(fs.readFileSync(path.join(GRAPH_DATA_DIR, 'pass1', 'by_title', 'event_stories__2x2_love_1ch.json'), 'utf8'));
  const memo = (id) => {
    for (const s of doc.scenes) for (const r of s.relationship_and_lore_notes ?? []) if (r.item_id === id) return { ...r, scene_id: s.scene_id };
    throw new Error(id);
  };
  assert.equal(memosExclusive(memo('2x2_love_1ch_06__rln_003'), memo('2x2_love_1ch_06__rln_004'), routes), true);
  assert.equal(memosExclusive(memo('2x2_love_1ch_06__rln_002'), memo('2x2_love_1ch_06__rln_003'), routes), false);
  assert.equal(memosExclusive(memo('2x2_love_1ch_03__rln_002'), memo('2x2_love_1ch_04__rln_005'), routes), true);
});

// ── 14장 지휘관–마리안 고정 묶음 ──
const A = 'entity:char_지휘관';
const B = 'entity:char_마리안';
const memoRec = (item_id, scene_id, ls, le, extra = {}) => ({ item_id, unit_id: 'U001', scene_id, subject: '지휘관', target: '마리안', subject_node: A, target_node: B, subject_resolved_by: 'participants', target_resolved_by: 'participants', relation_or_change: 'x', epistemic_type: 'character_claim', claimant: '지휘관', claim_line: ls, line_start: ls, line_end: le, refers_to_past: false, chronology_type: 'present', in_branch_option: null, history_order: 310, ...extra });
const bundle = {
  bundle_id: 'D1__900',
  units: [{ unit_id: 'U001', pair_key: pairKeyOf(A, B), node_a: { key: A, ref: canon.entityNode('char_지휘관').ref }, node_b: { key: B, ref: canon.entityNode('char_마리안').ref }, memo_ids: ['main_14_14__rln_005', 'main_14_17__rln_003', 'main_14_17__rln_004'] }],
  memos: [
    memoRec('main_14_14__rln_005', 'main_14_14', 69, 82),
    memoRec('main_14_17__rln_003', 'main_14_17', 32, 32, { refers_to_past: true }),
    memoRec('main_14_17__rln_004', 'main_14_17', 34, 34),
  ],
};
const ref = (k) => (k === A ? canon.entityNode('char_지휘관').ref : canon.entityNode('char_마리안').ref);
const link = (n, memoIds, evs, extra = {}) => ({ link_id: `D1__900__${String(n).padStart(3, '0')}`, unit_id: 'U001', link_type: 'relation', subject: [ref(A)], target: [ref(B)], bidirectional: false, relation_type: 'affinity_or_trust', epistemic_status: 'claimed', claimants: [ref(A)], context_scope: 'canon', temporal_anchor: 'scene_present', anchor: null, progression: 'initial', prev_link_ids: [], order_basis: 'not_applicable', memo_ids: memoIds, confidence: '유력한 해석', rationale: '상태: x / 선후·근거: y', supporting_evidence: evs, contradicting_evidence: [], search_hints: [], ...extra });
const shardWith = (links) => ({ schema_version: 'pass2-0.1.0', bundle_id: 'D1__900', endpoint_overrides: [], candidate_links: links, excluded_memos: [], merge_suggestions: [] });

test('검증기: 고정 묶음 기본형은 통과', () => {
  const r = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)], { temporal_anchor: 'past_before_scene', anchor: { kind: 'timeline', scene_id: 'main_14_14', evidence: [ev('main_14_14', 69, 72)] }, progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
  ]), bundle, ctx);
  assert.deepEqual(codes(r), []);
});

test('anchor: 같은 연표 단위(310) 안에서는 장면 순서로 앞선 anchor만 통과, 발화 뒤 장면은 실패(8.2-4)', () => {
  const base = (anchorScene) => validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)], { temporal_anchor: 'past_before_scene', anchor: { kind: 'timeline', scene_id: anchorScene, evidence: [ev(anchorScene, 1, 1)] }, progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)]),
  ]), bundle, ctx);
  assert.deepEqual(codes(base('main_14_14')).filter((c) => c === 'ANCHOR_REQUIRED'), []);
  assert.ok(codes(base('main_14_18')).includes('ANCHOR_REQUIRED'));
  // 과거 기록(past_before_scene)을 anchor 없이 순서에 쓰면 실패
  const r = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)], { temporal_anchor: 'past_before_scene', progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)]),
  ]), bundle, ctx);
  assert.ok(codes(r).includes('ANCHOR_REQUIRED'));
  // 회고 메모가 있어도 scene_present로 적었으면 anchor 없이 이을 수 있고 경고만 난다(파일럿 1회차 감사)
  const r2 = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)]),
  ]), bundle, ctx);
  assert.ok(!codes(r2).includes('ANCHOR_REQUIRED'));
  assert.ok(r2.warnings.some((w) => w.code === 'PAST_MEMO_IN_PRESENT'));
});

test('회상 메모: 회상만으로 된 기록은 과거(anchor 필요), 성립 기록에 합쳐진 되풀이 회상은 위치를 바꾸지 않는다(본 실행 1회차)', () => {
  const fb = { ...bundle, memos: bundle.memos.map((m) => (m.item_id === 'main_14_17__rln_003' ? { ...m, chronology_type: 'flashback' } : m)) };
  // 회상 메모 하나뿐인 기록을 순서에 쓰면 anchor가 필요하다
  const only = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)]),
  ]), fb, ctx);
  assert.ok(codes(only).includes('ANCHOR_REQUIRED'));
  // 성립 기록(현재 메모)에 회상 메모를 합치면 anchor 없이 잇고, 위치는 현재 메모로 정한다
  const merged = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005', 'main_14_17__rln_003'], [ev('main_14_14', 69, 72), ev('main_14_17', 32)]),
    link(2, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
  ]), fb, ctx);
  assert.ok(!codes(merged).includes('ANCHOR_REQUIRED'));
});

test('같은 장면 줄 순서: 앞 기록 줄이 뒤 기록보다 늦으면 경고(파일럿 1회차)', () => {
  const mk = (first, second) => validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, [first], [ev('main_14_17', first.endsWith('3') ? 32 : 34)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
    link(3, [second], [ev('main_14_17', second.endsWith('3') ? 32 : 34)], { progression: 'continues', prev_link_ids: ['D1__900__002'], order_basis: 'script' }),
  ]), bundle, ctx);
  const has = (r) => r.warnings.some((w) => w.code === 'SAME_SCENE_LINE_REVERSED');
  assert.ok(has(mk('main_14_17__rln_004', 'main_14_17__rln_003')));
  assert.ok(!has(mk('main_14_17__rln_003', 'main_14_17__rln_004')));
});

test('연표: 같은 연표 단위 기록 둘을 official_timeline만으로 310→310 잇는 것은 실패(8.3)', () => {
  const r = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)]),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { progression: 'changes_from', prev_link_ids: ['D1__900__001'], order_basis: 'official_timeline' }),
  ]), bundle, ctx);
  assert.ok(codes(r).includes('ORDER_BASIS_INVALID'));
});

test('검증기: 메모 누락·이중 기재, 화자, rationale 형식, 순환, changes_from 근거', () => {
  const r1 = validateDShard(shardWith([link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)])]), bundle, ctx);
  assert.ok(codes(r1).includes('MEMO_NOT_COVERED'));
  const s2 = shardWith([link(1, ['main_14_14__rln_005', 'main_14_17__rln_003', 'main_14_17__rln_004'], [ev('main_14_14', 69, 72)], { epistemic_status: 'established' })]);
  s2.excluded_memos = [{ unit_id: 'U001', item_id: 'main_14_17__rln_004', reason: '일회성 행동', note: 'n' }];
  const c2 = codes(validateDShard(s2, bundle, ctx));
  assert.ok(c2.includes('MEMO_CONFLICT'));
  assert.ok(c2.includes('CLAIMANT_REQUIRED'));
  const s3 = shardWith([link(1, ['main_14_14__rln_005', 'main_14_17__rln_003', 'main_14_17__rln_004'], [ev('main_14_14', 69, 72)], { rationale: '그냥 좋아함', progression: 'changes_from', prev_link_ids: ['D1__900__001'], order_basis: 'unknown' })]);
  const c3 = codes(validateDShard(s3, bundle, ctx));
  assert.ok(c3.includes('RATIONALE_FORM'));
  assert.ok(c3.includes('ORDER_BASIS_INVALID'));
  assert.ok(c3.includes('PROGRESSION_AND_PREV')); // 자기 자신을 가리키는 순환
  const s4 = shardWith([link(1, ['main_14_14__rln_005', 'main_14_17__rln_003', 'main_14_17__rln_004'], [ev('main_14_14', 69, 72)], { verdict: '관계 성립' })]);
  assert.ok(codes(validateDShard(s4, bundle, ctx)).includes('FORBIDDEN_FIELD'));
});

test('끝점 보정: 메모 단위, from은 원래 끝점, 보정 뒤 쌍과 기록 끝점이 맞아야 한다(G1)', () => {
  const ov = (extra) => ({ unit_id: 'U001', memo_ids: ['main_14_17__rln_004'], side: 'target', from: ref(B), to: canon.entityNode('char_라피').ref, confidence: '가능성', rationale: 'r', supporting_evidence: [ev('main_14_17', 34)], ...extra });
  const s = shardWith([
    link(1, ['main_14_14__rln_005', 'main_14_17__rln_003'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { target: [canon.entityNode('char_라피').ref] }),
  ]);
  s.endpoint_overrides = [ov({})];
  assert.deepEqual(codes(validateDShard(s, bundle, ctx)), []);
  s.endpoint_overrides = [ov({ from: canon.entityNode('char_라피').ref })];
  assert.ok(codes(validateDShard(s, bundle, ctx)).includes('ENDPOINT_OVERRIDE_INVALID'));
  s.endpoint_overrides = [];
  assert.ok(codes(validateDShard(s, bundle, ctx)).includes('ENDPOINT_MISMATCH'));
});

test('철회: 묶음 base_increment보다 뒤 증분이 바꾼 장면만 철회한다. 기준 없음(inc_001 이전)이면 철회(8.1-1)', () => {
  const retraction = makeRetraction([{ increment_id: 'inc_001', changed_scenes: [{ scene_id: 'toy_shop_04' }, { scene_id: 'toy_shop_11' }], deleted_scenes: [] }]);
  const mk = (base) => ({ wave: 1, bundle: { bundle_id: 'D1__001', base_increment: base, units: [{ unit_id: 'U001', pair_key: 'a || b', memo_ids: ['toy_shop_04__rln_001', 'x_00__rln_001'] }], memos: [{ item_id: 'toy_shop_04__rln_001', unit_id: 'U001', scene_id: 'toy_shop_04' }, { item_id: 'x_00__rln_001', unit_id: 'U001', scene_id: 'x_00' }] }, shard: { candidate_links: [{ link_id: 'D1__001__001', unit_id: 'U001', memo_ids: ['toy_shop_04__rln_001', 'x_00__rln_001'] }], excluded_memos: [], endpoint_overrides: [] } });
  const live = effectiveDEntries([mk('inc_001')], retraction).entries[0];
  assert.deepEqual(live.shard.candidate_links[0].memo_ids, ['toy_shop_04__rln_001', 'x_00__rln_001']);
  const old = effectiveDEntries([mk(null)], retraction).entries[0];
  assert.deepEqual(old.shard.candidate_links[0].memo_ids, ['x_00__rln_001']);
  // 유효 메모 0건이 된 쌍은 쌍째 철회
  const only = mk(null);
  only.bundle.units[0].memo_ids = ['toy_shop_04__rln_001'];
  only.bundle.memos = only.bundle.memos.slice(0, 1);
  only.shard.candidate_links[0].memo_ids = ['toy_shop_04__rln_001'];
  const w = effectiveDEntries([only], retraction);
  assert.deepEqual([...w.withdrawnPairs], ['a || b']);
});

test('새 주인: 같은 쌍을 뒤 회차 묶음이 맡으면 앞 묶음의 그 단위는 빠진다(회차 순서)', () => {
  const e = (id, wave) => ({ wave, bundle: { bundle_id: id, base_increment: 'inc_001', units: [{ unit_id: 'U001', pair_key: 'a || b', memo_ids: ['m1'] }], memos: [{ item_id: 'm1', unit_id: 'U001', scene_id: 'x_00' }] }, shard: { candidate_links: [{ link_id: `${id}__001`, unit_id: 'U001', memo_ids: ['m1'] }], excluded_memos: [], endpoint_overrides: [] } });
  const r = effectiveDEntries([e('D1__001', 1), e('DR1__001', 12)], null);
  assert.equal(r.entries.find((x) => x.bundle.bundle_id === 'D1__001').shard.candidate_links.length, 0);
  assert.equal(r.entries.find((x) => x.bundle.bundle_id === 'DR1__001').shard.candidate_links.length, 1);
});

test('새 주인(메모 단위): 정리 묶음이 보정으로 옮겨 간 메모만 맡으면 앞 단위는 남은 메모 판정을 그대로 둔다', () => {
  const old = { wave: 1, bundle: { bundle_id: 'D1__001', units: [{ unit_id: 'U001', pair_key: 'a || b', memo_ids: ['m1', 'm2'] }], memos: [{ item_id: 'm1', unit_id: 'U001', scene_id: 'x_00' }, { item_id: 'm2', unit_id: 'U001', scene_id: 'x_00' }] }, shard: { candidate_links: [{ link_id: 'D1__001__001', unit_id: 'U001', memo_ids: ['m1'] }, { link_id: 'D1__001__002', unit_id: 'U001', memo_ids: ['m2'] }], excluded_memos: [], endpoint_overrides: [{ unit_id: 'U001', memo_ids: ['m2'], side: 'target', to: { ref: 'entity', entity_id: 'c' } }] } };
  const dr = { wave: 12, bundle: { bundle_id: 'DR1__001', units: [{ unit_id: 'U001', pair_key: 'a || c', memo_ids: ['m2', 'm3'] }], memos: [{ item_id: 'm2', unit_id: 'U001', scene_id: 'x_00' }, { item_id: 'm3', unit_id: 'U001', scene_id: 'y_00' }] }, shard: { candidate_links: [{ link_id: 'DR1__001__001', unit_id: 'U001', memo_ids: ['m2', 'm3'] }], excluded_memos: [], endpoint_overrides: [] } };
  const r = effectiveDEntries([dr, old], null);
  const o = r.entries.find((x) => x.bundle.bundle_id === 'D1__001');
  assert.deepEqual(o.shard.candidate_links.map((l) => l.link_id), ['D1__001__001']);
  assert.deepEqual(o.removed, []);
  assert.deepEqual(o.moved, [{ unit_id: 'U001', memo_ids: ['m2'] }]);
  assert.equal(o.shard.endpoint_overrides.length, 0);
  assert.equal(r.entries.find((x) => x.bundle.bundle_id === 'DR1__001').shard.candidate_links.length, 1);
});

test('정규화: 저장된 끝을 사용자 ID 병합·이야기별 별칭(미해소·일반 명사 끝)으로 지금 노드에 맞춘다', () => {
  const um = readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json')) ?? {};
  const scoped = scopedAliasesOf(um, canon);
  const k = (key, title = null) => canonStoredKey(key, title, { canon, scoped });
  assert.equal(k('entity:squad_특수별동대'), 'entity:squad_카운터스');
  assert.equal(k('unres:side_stories__pretty_star:여학생'), 'entity:char_리스');
  assert.equal(k('unres:event_lost_relics__fading_affection:화자'), 'unres:event_lost_relics__fading_affection:화자'); // 보류한 별칭
  assert.equal(k('gen:불쌍한아이', 'main_story__chapter_43'), 'entity:char_네온');
  assert.equal(k('gen:불쌍한아이', 'main_story__chapter_42'), 'gen:불쌍한아이');
});

test('정리 회차 대상: 보정·정규화 뒤 쌍이 다른 묶음에 걸치면 넣고, 한 묶음 안 겹침은 넣지 않는다', () => {
  const mk = (id, wave, units, memos, overrides = []) => ({ wave, bundle: { bundle_id: id, units, memos }, shard: { candidate_links: [], excluded_memos: [], endpoint_overrides: overrides } });
  const e1 = mk('D1__001', 1, [{ unit_id: 'U001', pair_key: 'entity:char_라피 || entity:squad_특수별동대' }, { unit_id: 'U002', pair_key: 'entity:char_라피 || entity:squad_카운터스' }], [
    { item_id: 'a1', unit_id: 'U001', scene_id: 'main_27_04', subject_node: 'entity:char_라피', target_node: 'entity:squad_특수별동대' },
    { item_id: 'a2', unit_id: 'U002', scene_id: 'main_27_04', subject_node: 'entity:char_라피', target_node: 'entity:squad_카운터스' },
  ]);
  const e2 = mk('D1__002', 2, [{ unit_id: 'U001', pair_key: 'entity:char_아니스 || entity:char_라피' }], [
    { item_id: 'b1', unit_id: 'U001', scene_id: 'main_27_04', subject_node: 'entity:char_아니스', target_node: 'entity:char_라피' },
  ], [{ unit_id: 'U001', memo_ids: ['b1'], side: 'subject', to: { ref: 'entity', entity_id: 'squad_특수별동대_카운터스' } }]);
  const eff = effectiveDEntries([e1, e2], null);
  const um = readJsonIfExists(path.join(GRAPH_DATA_DIR, 'pass2', 'user_entity_merges.json')) ?? {};
  const pairs = effectiveMemoPairs(eff.entries, { canon, scoped: scopedAliasesOf(um, canon), titleOf: (sid) => store.meta(sid)?.title_id });
  assert.equal(pairs.get('b1').pair, 'entity:char_라피 || entity:squad_카운터스');
  const t = planCleanup(eff.entries, pairs);
  assert.equal(t.length, 1);
  assert.equal(t[0].pair_key, 'entity:char_라피 || entity:squad_카운터스');
  assert.deepEqual(t[0].owners.map((o) => `${o.bundle_id}:${o.unit_id}`), ['D1__001:U001', 'D1__001:U002', 'D1__002:U001']);
  // D1__002가 없으면 같은 묶음 안 겹침뿐이라 대상이 아니다
  const only = effectiveDEntries([e1], null);
  assert.equal(planCleanup(only.entries, effectiveMemoPairs(only.entries, { canon, scoped: scopedAliasesOf(um, canon), titleOf: (sid) => store.meta(sid)?.title_id })).length, 0);
});

test('evidence_scenes: 반박 근거·anchor 장면·anchor 인용 장면을 모두 넣는다(8.2-5)', () => {
  assert.deepEqual(evidenceScenesOf({ supporting_evidence: [{ scene_id: 's1' }], contradicting_evidence: [{ scene_id: 's2' }], anchor: { scene_id: 's3', evidence: [{ scene_id: 's4' }] } }), ['s1', 's2', 's3', 's4']);
  assert.deepEqual(evidenceScenesOf({ supporting_evidence: [{ scene_id: 's1' }], contradicting_evidence: [] }), ['s1']);
});

test('패킹: 큰 쌍은 단독, 메모 1건 쌍은 따로, 상한을 넘기지 않는다', () => {
  const u = (k, memo_count, chars, order) => ({ pair_key: k, memo_count, chars, order });
  const b = packUnits([u('big', 200, 60000, 1), u('a', 3, 1000, 2), u('b', 2, 1000, 3), u('s1', 1, 300, 4), u('s2', 1, 300, 5)], { maxUnits: 25, maxUnitsSingle: 35, maxMemos: 70, maxChars: 30000 });
  assert.deepEqual(b.map((x) => x.units.map((y) => y.pair_key)), [['big'], ['a', 'b'], ['s1', 's2']]);
  assert.equal(b[0].solo, true);
  assert.deepEqual(mergeRanges([[10, 12], [14, 15], [40, 40]], 2, 100), [[8, 17], [38, 42]]);
});

test('append-shard: 임시 link_id를 이어지는 번호로 바꾸고 prev_link_ids도 고친다', () => {
  const b = { bundle_id: 'D1__900', memos: [{ item_id: 'm1' }, { item_id: 'm2' }, { item_id: 'm3' }] };
  const r1 = appendPart(null, { candidate_links: [{ link_id: 'P1', memo_ids: ['m1'], prev_link_ids: [] }, { link_id: 'P2', memo_ids: ['m2'], prev_link_ids: ['P1'] }] }, b);
  assert.deepEqual(r1.shard.candidate_links.map((l) => l.link_id), ['D1__900__001', 'D1__900__002']);
  assert.deepEqual(r1.shard.candidate_links[1].prev_link_ids, ['D1__900__001']);
  assert.deepEqual(r1.remaining, ['m3']);
  const r2 = appendPart(r1.shard, { candidate_links: [{ link_id: 'P1', memo_ids: ['m3'], prev_link_ids: ['D1__900__002'] }] }, b);
  assert.equal(r2.shard.candidate_links[2].link_id, 'D1__900__003');
  assert.deepEqual(r2.remaining, []);
});

test('감사 층: 전부 제외·변화 있음·여러 메모 유지·메모 1건', () => {
  assert.equal(unitStratum({ memo_ids: ['a', 'b'] }, []), 'all_excluded');
  assert.equal(unitStratum({ memo_ids: ['a', 'b'] }, [{ progression: 'initial' }, { progression: 'changes_from' }]), 'has_change');
  assert.equal(unitStratum({ memo_ids: ['a', 'b'] }, [{ progression: 'continues' }]), 'multi_steady');
  assert.equal(unitStratum({ memo_ids: ['a'] }, [{ progression: 'initial' }]), 'single_memo');
});

test('감사 표본: 메모 80건 이상 큰 쌍은 비율과 상관없이 늘 넣고, 작은 쌍은 층 비율대로 뽑는다(파일럿 2회차 뒤)', () => {
  const mk = (i, n) => ({ bundle_id: `D1__${String(i).padStart(3, '0')}`, unit_id: 'U001', node_a: { ref: 'a' }, node_b: { ref: 'b' }, memos: n });
  const units = [mk(1, AUDIT_LARGE_UNIT_MEMOS), mk(2, AUDIT_LARGE_UNIT_MEMOS - 1), ...Array.from({ length: 20 }, (_, i) => mk(10 + i, 3))];
  const linksByUnit = new Map(units.map((u) => [`${u.bundle_id}|${u.unit_id}`, [{ progression: 'initial', confidence: '유력한 해석' }, { progression: 'continues', confidence: '유력한 해석' }]]));
  const memosByUnit = new Map(units.map((u) => [`${u.bundle_id}|${u.unit_id}`, Array.from({ length: u.memos }, (_, j) => ({ item_id: `m${j}` }))]));
  const units2 = units.map((u) => ({ ...u, memo_ids: memosByUnit.get(`${u.bundle_id}|${u.unit_id}`).map((m) => m.item_id) }));
  const seeds = ['s1', 's2', 's3', 's4', 's5'];
  for (const seed of seeds) {
    const out = sampleDAudit({ units: units2, linksByUnit, memosByUnit, overrides: [], merges: [], rate: 0.1, seed, bundlePaths: new Map() });
    const ids = out.items.map((x) => x.audit_id);
    assert.ok(ids.includes('D1__001:U001'), `${seed}: 80건 쌍은 늘 포함`);
    assert.equal(out.strata[0].large_units, 1);
    assert.ok(out.sampled_units <= 1 + Math.ceil(22 * 0.15) + 1, `${seed}: 작은 쌍은 비율대로만`);
  }
  const hits79 = seeds.filter((seed) => sampleDAudit({ units: units2, linksByUnit, memosByUnit, overrides: [], merges: [], rate: 0.1, seed, bundlePaths: new Map() }).items.some((x) => x.audit_id === 'D1__002:U001')).length;
  assert.ok(hits79 < seeds.length, '79건 쌍은 늘 포함하지 않는다');
});

test('연표: 14장 장면은 history_order 310, 공식 ID 정규화는 user_entity_merges를 따른다', () => {
  assert.equal(timeline.get('main_14_14').history_order, 310);
  assert.equal(timeline.get('main_14_17').history_order, 310);
  assert.equal(canon.entityNode('char_모더니아').key, 'entity:char_마리안');
  assert.equal(canon.entityNode('char_애니힐리오').key, 'term:A2__093#E7');
  assert.equal(canon.keyOfRef({ ref: 'term', term_key: 'A2__122#E4', name: '제1 방주' }), 'term:A2__001#E1');
  assert.ok(line('main_14_17', 32));
});

test('GPT 규칙 검수 반영: order_basis 짝, 갈래 기록을 합류 뒤 기록의 앞으로 쓰지 않음, append 복제 방지', () => {
  // 앞 기록이 있는데 not_applicable
  const r1 = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)]),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'not_applicable' }),
  ]), bundle, ctx);
  assert.ok(codes(r1).includes('ORDER_BASIS_INVALID'));
  // 한 갈래 기록(branch) 뒤에 갈래 밖 기록을 잇기
  const r2 = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)], { context_scope: 'branch' }),
    link(2, ['main_14_17__rln_003'], [ev('main_14_17', 32)]),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
  ]), bundle, ctx);
  assert.ok(codes(r2).includes('EXCLUSIVE_BRANCH_CHAINED'));
  // 같은 부분 파일을 두 번 넣어도 복제되지 않는다, 배열만 넣으면 오류
  const b = { bundle_id: 'D1__900', memos: [{ item_id: 'm1' }] };
  const part = { candidate_links: [{ link_id: 'P1', memo_ids: ['m1'], prev_link_ids: [], rationale: 'x' }] };
  const a1 = appendPart(null, part, b);
  const a2 = appendPart(a1.shard, part, b);
  assert.equal(a2.shard.candidate_links.length, 1);
  assert.deepEqual(a2.skipped, ['P1']);
  assert.throws(() => appendPart(null, part.candidate_links, b), /객체/);
});

test('GPT 규칙 검수 반영: 두 보정이 같은 새 쌍으로 모이면 같은 묶음 겹침 경고', () => {
  const two = { ...bundle, units: [{ ...bundle.units[0], unit_id: 'U001', memo_ids: ['main_14_14__rln_005'] }, { unit_id: 'U002', pair_key: pairKeyOf(A, 'entity:char_네온'), node_a: { key: A, ref: ref(A) }, node_b: { key: 'entity:char_네온', ref: canon.entityNode('char_네온').ref }, memo_ids: ['main_14_17__rln_004'] }], memos: [bundle.memos[0], { ...bundle.memos[2], unit_id: 'U002', target_node: 'entity:char_네온' }] };
  const rapi = canon.entityNode('char_라피').ref;
  const ovr = (unit, id, from) => ({ unit_id: unit, memo_ids: [id], side: 'target', from, to: rapi, confidence: '가능성', rationale: 'r', supporting_evidence: [ev('main_14_17', 34)] });
  const s = shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)], { target: [rapi] }),
    { ...link(2, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { target: [rapi] }), unit_id: 'U002' },
  ]);
  s.endpoint_overrides = [ovr('U001', 'main_14_14__rln_005', ref(B)), ovr('U002', 'main_14_17__rln_004', canon.entityNode('char_네온').ref)];
  const r = validateDShard(s, two, ctx);
  assert.ok(r.warnings.some((w) => w.code === 'SAME_BUNDLE_PAIR_OVERLAP'));
});

test('감사 비차단 메모: minor_notes를 모으고, 문자열 배열이 아니면 형식 오류(본 실행 1회차 3차 감사 뒤)', () => {
  const r = collectMinorNotes([
    { audit_id: 'D1__001:U001', judgment: '맞음', problems: [], minor_notes: ['D1__001__024 / maria-n_22 L181: 답례 누락'] },
    { audit_id: 'D1__002:U003', judgment: '맞음', problems: [] },
    { audit_id: 'D1__003:U001', judgment: '맞음', problems: [], minor_notes: 'x' },
  ]);
  assert.equal(r.notes.length, 1);
  assert.equal(r.notes[0].audit_id, 'D1__001:U001');
  assert.equal(r.errors.length, 1);
});

test('2회차 전 경고: 연표 없는 장면 메모를 낀 official_timeline, 메모가 많은 claimed 기록(본 실행 1회차 감사)', () => {
  const tl = { ...bundle, units: [{ ...bundle.units[0], memo_ids: [...bundle.units[0].memo_ids, 'crown_03__rln_002', 'chapter_50_14__rln_011'] }], memos: [...bundle.memos, memoRec('crown_03__rln_002', 'crown_03', 107, 111, { history_order: null }), memoRec('chapter_50_14__rln_011', 'chapter_50_14', 413, 416, { history_order: 970 })] };
  const mk = (firstMemos, firstEv) => validateDShard(shardWith([
    link(1, firstMemos, firstEv),
    link(2, ['main_14_17__rln_003', 'main_14_17__rln_004'], [ev('main_14_17', 32, 34)]),
    link(3, ['chapter_50_14__rln_011'], [ev('chapter_50_14', 413, 416)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'official_timeline' }),
  ]), tl, ctx);
  const withCrown = mk(['main_14_14__rln_005', 'crown_03__rln_002'], [ev('main_14_14', 69, 72), ev('crown_03', 107, 111)]);
  assert.ok(withCrown.warnings.some((w) => w.code === 'TIMELINE_UNKNOWN_MEMO'));
  const plain = mk(['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]);
  assert.ok(!plain.warnings.some((w) => w.code === 'TIMELINE_UNKNOWN_MEMO'));
  // claimed 기록 메모 수 경고
  const ids = Array.from({ length: CLAIM_MANY_MEMOS }, (_, i) => `main_14_14__rln_9${i}`);
  const many = { ...bundle, units: [{ ...bundle.units[0], memo_ids: [...bundle.units[0].memo_ids, ...ids] }], memos: [...bundle.memos, ...ids.map((id) => memoRec(id, 'main_14_14', 69, 72))] };
  const r = validateDShard(shardWith([
    link(1, ['main_14_14__rln_005', ...ids], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003', 'main_14_17__rln_004'], [ev('main_14_17', 32, 34)]),
  ]), many, ctx);
  assert.ok(r.warnings.some((w) => w.code === 'CLAIM_MANY_MEMOS'));
});

test('점검 패스 전후 비교: link_id로 추가·지움·고친 칸, item_id로 제외 변화, 바뀐 단위(본 실행 2회차 감사 뒤 실험)', () => {
  const link = (id, unit, extra = {}) => ({ link_id: id, unit_id: unit, relation_type: 'affinity_or_trust', epistemic_status: 'claimed', memo_ids: ['m1'], ...extra });
  const before = { candidate_links: [link('B__001', 'U001'), link('B__002', 'U002'), link('B__003', 'U003')], excluded_memos: [{ unit_id: 'U004', item_id: 'x1', reason: '관계 아님' }], endpoint_overrides: [], merge_suggestions: [] };
  const after = {
    candidate_links: [link('B__001', 'U001'), link('B__002', 'U002', { epistemic_status: 'established' }), link('B__004', 'U003')],
    excluded_memos: [{ unit_id: 'U005', item_id: 'x2', reason: '관계 아님' }],
    endpoint_overrides: [],
    merge_suggestions: [{ suggestion_id: 'B__M01' }],
  };
  const d = diffDShards(before, after);
  assert.deepEqual(d.added, ['B__004']);
  assert.deepEqual(d.removed, ['B__003']);
  assert.deepEqual(d.changed, [{ link_id: 'B__002', fields: ['epistemic_status'] }]);
  assert.deepEqual(d.excluded_added, ['x2']);
  assert.deepEqual(d.excluded_removed, ['x1']);
  assert.equal(d.overrides_changed, false);
  assert.equal(d.merges_changed, true);
  assert.deepEqual(d.units_touched, ['U002', 'U003', 'U004', 'U005']);
  // 칸 순서만 다른 것은 고침이 아니다
  const same = diffDShards({ candidate_links: [{ link_id: 'a', unit_id: 'U1', x: 1, y: 2 }] }, { candidate_links: [{ y: 2, x: 1, unit_id: 'U1', link_id: 'a' }] });
  assert.equal(same.changed.length, 0);
});

test('정리·증분 회차 감사는 rate=1 고정, 본 실행 회차는 기본 0.1(설계 2.10절)', () => {
  const main = [{ bundle_id: 'D1__001', wave: 3 }, { bundle_id: 'D1__002', wave: 3 }];
  const dr = [{ bundle_id: 'DR1__001', wave: 12, cleanup_round: 1 }, { bundle_id: 'DR1__002', wave: 12, cleanup_round: 1 }];
  const di = [{ bundle_id: 'DI1__001', wave: 14 }];
  assert.equal(resolveDAuditRate(main, null), 0.1);
  assert.equal(resolveDAuditRate(main, '0.2'), 0.2);
  assert.equal(resolveDAuditRate(dr, null), 1);
  assert.equal(resolveDAuditRate(dr, '1'), 1);
  assert.equal(resolveDAuditRate(di, null), 1);
  assert.throws(() => resolveDAuditRate(dr, '0.1'), /rate=1로 고정/);
  assert.throws(() => resolveDAuditRate(di, '0.5'), /rate=1로 고정/);
  assert.throws(() => resolveDAuditRate([...main, dr[0]], null), /섞여/);
  assert.throws(() => resolveDAuditRate(main, '0'), /0보다 크고/);
  assert.throws(() => resolveDAuditRate(main, 'abc'), /0보다 크고/);
});

test('pair-diff: 정리 회차 전후 다른 묶음 겹침의 해소·새로·주인 바뀜과 병합 제안 출처를 나눈다', () => {
  const o = (b, u) => ({ bundle_id: b, unit_id: u });
  const before = {
    pairs: [{ memos: 5 }, { memos: 3 }],
    pair_merge_needed: [
      { pair_key: 'a || b', kind: 'cross_bundle', owners: [o('D1__001', 'U001'), o('D1__002', 'U003')] },
      { pair_key: 'c || d', kind: 'cross_bundle', owners: [o('D1__004', 'U001'), o('D1__005', 'U002')] },
      { pair_key: 'e || f', kind: 'same_bundle', owners: [o('D1__006', 'U001'), o('D1__006', 'U002')] },
    ],
  };
  const after = {
    pairs: [{ memos: 8 }],
    pair_merge_needed: [
      { pair_key: 'c || d', kind: 'cross_bundle', owners: [o('D1__004', 'U001'), o('DR1__002', 'U001')] },
      { pair_key: 'g || h', kind: 'cross_bundle', owners: [o('D1__007', 'U001'), o('DR1__001', 'U001')] },
    ],
  };
  const d = diffPairStatus(before, after, [{ bundle_id: 'D1__003' }, { bundle_id: 'DR1__001' }, { bundle_id: 'DR1__002' }]);
  assert.deepEqual([d.cross_before, d.cross_after, d.same_before, d.same_after, d.memos_before, d.memos_after], [2, 2, 1, 0, 8, 8]);
  assert.deepEqual(d.resolved, ['a || b']);
  assert.deepEqual(d.added.map((x) => x.pair_key), ['g || h']);
  assert.deepEqual(d.owner_changed.map((x) => x.pair_key), ['c || d']);
  assert.deepEqual(d.merges_by_source, { '본 실행': 1, DR1: 2 });
});

// ── 증분 회차(DI<k>__, 설계 2.11) ──
test('검증기(증분): 묶음 base_increment보다 뒤 증분이 바꾼 장면의 옛 인용은 원문 대조 없이 철회로 기록한다', () => {
  const stale = { scene_id: 'main_14_17', line_start: 32, line_end: 32, quote: '옛 판에만 있던 줄' };
  const shard = shardWith([
    link(1, ['main_14_14__rln_005'], [ev('main_14_14', 69, 72)]),
    link(2, ['main_14_17__rln_003'], [stale], { temporal_anchor: 'past_before_scene', anchor: { kind: 'timeline', scene_id: 'main_14_14', evidence: [ev('main_14_14', 69, 72)] }, progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
    link(3, ['main_14_17__rln_004'], [ev('main_14_17', 34)], { progression: 'continues', prev_link_ids: ['D1__900__001'], order_basis: 'script' }),
  ]);
  assert.ok(codes(validateDShard(shard, bundle, ctx)).includes('QUOTE_LOCATION'));
  const retraction = makeRetraction([{ increment_id: 'inc_002', changed_scenes: [{ scene_id: 'main_14_17' }], deleted_scenes: [] }]);
  const r = validateDShard(shard, { ...bundle, base_increment: 'inc_001' }, { ...ctx, retraction });
  assert.deepEqual(codes(r), []);
  assert.deepEqual(r.retracted.map((x) => x.scene_id), ['main_14_17', 'main_14_17']);
  // 그 증분 뒤에 만든 묶음(증분 회차)은 지금 원문과 대조한다
  assert.ok(codes(validateDShard(shard, { ...bundle, base_increment: 'inc_002' }, { ...ctx, retraction })).includes('QUOTE_LOCATION'));
});

test('철회(증분): 바뀐 장면 메모와 같은 item_id를 증분 묶음이 다시 가져도 옛 메모는 이관이 아니라 철회다(toy_shop_04)', () => {
  const retraction = makeRetraction([{ increment_id: 'inc_002', changed_scenes: [{ scene_id: 'toy_shop_04' }], deleted_scenes: [] }]);
  const old = { wave: 1, bundle: { bundle_id: 'D1__001', base_increment: 'inc_001', units: [{ unit_id: 'U001', pair_key: 'a || b', memo_ids: ['toy_shop_04__rln_001'] }], memos: [{ item_id: 'toy_shop_04__rln_001', unit_id: 'U001', scene_id: 'toy_shop_04' }] }, shard: { candidate_links: [{ link_id: 'D1__001__001', unit_id: 'U001', memo_ids: ['toy_shop_04__rln_001'] }], excluded_memos: [], endpoint_overrides: [] } };
  // 새 판에서는 같은 ID가 다른 쌍(c || d)을 가리킨다
  const di = { wave: 16, bundle: { bundle_id: 'DI2__001', base_increment: 'inc_002', units: [{ unit_id: 'U001', pair_key: 'c || d', memo_ids: ['toy_shop_04__rln_001'] }], memos: [{ item_id: 'toy_shop_04__rln_001', unit_id: 'U001', scene_id: 'toy_shop_04' }] }, shard: { candidate_links: [{ link_id: 'DI2__001__001', unit_id: 'U001', memo_ids: ['toy_shop_04__rln_001'] }], excluded_memos: [], endpoint_overrides: [] } };
  const r = effectiveDEntries([old, di], retraction);
  assert.deepEqual(r.entries.find((x) => x.bundle.bundle_id === 'D1__001').removed, [{ unit_id: 'U001', reason: 'withdrawn_pair' }]);
  assert.deepEqual([...r.withdrawnPairs], ['a || b']);
  assert.equal(r.entries.find((x) => x.bundle.bundle_id === 'DI2__001').shard.candidate_links.length, 1);
  // 같은 쌍을 증분 묶음이 새 메모로 다시 가지면 철회된 쌍으로 적지 않는다
  di.bundle.units[0].pair_key = 'a || b';
  assert.deepEqual([...effectiveDEntries([old, di], retraction).withdrawnPairs], []);
});

test('증분 대상 쌍: 옛 판(바뀐 장면 메모·근거) ∪ 새 판, 남은 메모 0건 옛 쌍은 맡지 않는다(2.11)', () => {
  const scope = { increment_id: 'inc_002', added_scenes: [{ scene_id: 'new_00' }], changed_scenes: [{ scene_id: 'toy_shop_04' }], deleted_scenes: [] };
  const retraction = makeRetraction([scope]);
  const memo = (item_id, unit_id, scene_id, s, t) => ({ item_id, unit_id, scene_id, subject_node: s, target_node: t, line_start: 1, line_end: 1 });
  const mk = (id, wave, units, memos, links = []) => ({ wave, bundle: { bundle_id: id, base_increment: 'inc_001', units, memos }, shard: { candidate_links: links, excluded_memos: [], endpoint_overrides: [] } });
  const e1 = mk('D1__001', 1, [{ unit_id: 'U001', pair_key: 'a || b' }, { unit_id: 'U002', pair_key: 'c || d' }], [
    memo('toy_shop_04__rln_001', 'U001', 'toy_shop_04', 'a', 'b'),
    memo('x_00__rln_001', 'U001', 'x_00', 'a', 'b'),
    memo('toy_shop_04__rln_002', 'U002', 'toy_shop_04', 'c', 'd'),
  ]);
  // 바뀐 장면을 근거로만 인용한 옛 쌍도 다시 본다
  const e2 = mk('D1__002', 2, [{ unit_id: 'U001', pair_key: 'e || f' }, { unit_id: 'U002', pair_key: 'g || h' }], [
    memo('y_00__rln_001', 'U001', 'y_00', 'e', 'f'),
    memo('z_00__rln_001', 'U002', 'z_00', 'g', 'h'),
  ], [
    { link_id: 'D1__002__001', unit_id: 'U001', memo_ids: ['y_00__rln_001'], supporting_evidence: [{ scene_id: 'y_00' }, { scene_id: 'toy_shop_04' }] },
    { link_id: 'D1__002__002', unit_id: 'U002', memo_ids: ['z_00__rln_001'], supporting_evidence: [{ scene_id: 'z_00' }] },
  ]);
  const eff = effectiveDEntries([e1, e2], retraction);
  const effPairs = effectiveMemoPairs(eff.entries, { canon, scoped: null, titleOf: () => null });
  const newMemos = [
    { item_id: 'toy_shop_04__rln_001', scene_id: 'toy_shop_04', pair_key: 'a || b' },
    { item_id: 'new_00__rln_001', scene_id: 'new_00', pair_key: 'n || x' },
  ];
  const { targets, withdrawn } = planIncrement({ entries: eff.entries, effPairs, scope, newMemos });
  assert.deepEqual(targets.map((t) => [t.pair_key, t.kind, t.old.map((x) => x.memo.item_id), t.fresh.map((m) => m.item_id)]), [
    ['a || b', 'revisit_pair', ['x_00__rln_001'], ['toy_shop_04__rln_001']],
    ['e || f', 'revisit_pair', ['y_00__rln_001'], []],
    ['n || x', 'new_pair', [], ['new_00__rln_001']],
  ]);
  assert.deepEqual(targets[0].owners, [{ bundle_id: 'D1__001', unit_id: 'U001' }]);
  assert.deepEqual(withdrawn, [{ bundle_id: 'D1__001', unit_id: 'U002', pair_key: 'c || d' }]);
  assert.equal(incNoOf('inc_002'), 2);
  assert.equal(incNoOf(null), 0);
});

// ── 증분 회차 지난 판정 요약을 Pass 3 확정본에서(GRAPH_RAG_PASS2_D_DI_PRIOR_TOOL 3절·5절) ──
// 작은 공식 표: 옛 ID char_p_old는 사용자 병합으로 char_p가 된다
const p3Canon = makeCanon({ registry: new Map([['char_p', { canonical_name: '피' }], ['char_q', { canonical_name: '큐' }], ['char_r', { canonical_name: '알' }], ['char_q2', { canonical_name: '큐' }]]), official: {}, terms: [], userMerges: { id_merges: [{ from: 'char_p_old', to: 'char_p' }] } });
const p3Ctx = { canon: p3Canon, scoped: null, titleOf: () => null };
const pe = (id, name) => ({ ref: 'entity', entity_id: id, name, entity_type: 'character' });
const P3_PAIR = 'entity:char_p || entity:char_q';
// 옛 D 기록(D_relations.json·샤드와 같은 모양). memo_ids는 옛 단위 메모
const oldRec = (n, extra = {}) => ({ link_id: `D1__950__${String(n).padStart(3, '0')}`, unit_id: 'U001', link_type: 'relation', subject: [pe('char_p', '피')], target: [pe('char_q', '큐')], bidirectional: false, relation_type: 'affinity_or_trust', epistemic_status: 'claimed', claimants: [pe('char_p', '피')], context_scope: 'canon', temporal_anchor: 'scene_present', anchor: null, progression: 'initial', prev_link_ids: [], order_basis: 'not_applicable', memo_ids: ['s_00__rln_001'], confidence: '유력한 해석', rationale: '상태: 옛 / 선후·근거: 옛', supporting_evidence: [], contradicting_evidence: [], search_hints: [], bundle_id: 'D1__950', pair_key: P3_PAIR, ...extra });
// 옛 주인 묶음 D1__950:U001(쌍 피–큐), 남은 옛 메모 s_00__rln_001·s_00__rln_002(s_00__rln_003은 다른 쌍으로 보정되어 이 쌍 메모가 아니다)
const p3Target = (links, excluded = []) => {
  const memos = ['s_00__rln_001', 's_00__rln_002', 's_00__rln_003'].map((item_id) => ({ item_id, unit_id: 'U001', scene_id: 's_00' }));
  const entry = { bundle: { bundle_id: 'D1__950', units: [{ unit_id: 'U001', pair_key: P3_PAIR }], memos }, shard: { candidate_links: links, excluded_memos: excluded } };
  const eff = { bundle_id: 'D1__950', unit_id: 'U001', subject: 'entity:char_p', target: 'entity:char_q', overridden: {} };
  return { pair_key: P3_PAIR, kind: 'revisit_pair', owners: [{ bundle_id: 'D1__950', unit_id: 'U001' }], old: memos.slice(0, 2).map((memo) => ({ entry, memo, eff })), fresh: [] };
};
const p3Prior = ({ verified, retracted = [], pass2 }) => makePass3Prior({ verified: { relations: verified }, retracted: { links: retracted }, pass2Relations: pass2, ctx: p3Ctx });

test('지난 판정(pass3) 1: 확정본 기록이 옛 기록과 같으면 confirmed, 달라진 칸 없음', () => {
  const rec = oldRec(1, { memo_ids: ['s_00__rln_001', 's_00__rln_002'] });
  const r = priorJudgmentsOf(p3Target([rec]), p3Prior({ verified: [{ ...rec, pass3_status: 'confirmed', rationale: '상태: 검증 뒤 / 선후·근거: 고친 설명', supporting_evidence: [{ scene_id: 's_00' }] }], pass2: [rec] }));
  assert.equal(r.prior_links.length, 1);
  const l = r.prior_links[0];
  assert.equal(l.pass3, 'confirmed');
  assert.deepEqual(l.pass3_changed, []);
  // 값은 확정본에서(rationale), 이름은 첫 끝의 name, claimants는 이름 배열
  assert.equal(l.rationale, '상태: 검증 뒤 / 선후·근거: 고친 설명');
  assert.deepEqual([l.subject, l.target, l.claimants], ['피', '큐', ['피']]);
  assert.deepEqual(Object.keys(l), ['link_id', 'subject', 'target', 'bidirectional', 'relation_type', 'epistemic_status', 'context_scope', 'temporal_anchor', 'progression', 'prev_link_ids', 'order_basis', 'confidence', 'memo_ids', 'claimants', 'anchor', 'pass3', 'pass3_changed', 'rationale']);
  // (다) anchor가 없으면 null
  assert.equal(l.anchor, null);
  assert.deepEqual(r.prior_retracted, []);
});

test('지난 판정(pass3) 1-2: 요약의 anchor는 종류·장면·줄 위치만(인용문 없음), timeline이면 최상위 scene_id를 남기고, 철회 요약에는 넣지 않는다', () => {
  const quoteEv = (sid, a, b) => ({ scene_id: sid, line_start: a, line_end: b, quote: '인용', note: 'x' });
  const script = oldRec(1, { temporal_anchor: 'past_before_scene', anchor: { kind: 'script', evidence: [quoteEv('s_00', 3, 4), quoteEv('s_01', 7, 7)] } });
  const timeline = oldRec(2, { memo_ids: ['s_00__rln_002'], temporal_anchor: 'past_before_scene', anchor: { kind: 'timeline', scene_id: 's_09', evidence: [quoteEv('s_09', 10, 12)] } });
  const gone = oldRec(3, { memo_ids: ['s_00__rln_002'], anchor: { kind: 'script', evidence: [quoteEv('s_00', 1, 1)] } });
  const r = priorJudgmentsOf(p3Target([script, timeline, gone]), p3Prior({ verified: [script, timeline], retracted: [{ link_id: gone.link_id, kind: 'D', codes: ['FALSE_CHANGE'], record: gone }], pass2: [script, timeline, gone] }));
  // (가) quote 없이 위치만
  assert.deepEqual(r.prior_links[0].anchor, { kind: 'script', evidence: [{ scene_id: 's_00', line_start: 3, line_end: 4 }, { scene_id: 's_01', line_start: 7, line_end: 7 }] });
  // (나) timeline 종류는 최상위 scene_id가 남는다
  assert.deepEqual(r.prior_links[1].anchor, { kind: 'timeline', scene_id: 's_09', evidence: [{ scene_id: 's_09', line_start: 10, line_end: 12 }] });
  assert.equal('anchor' in r.prior_retracted[0], false);
  assert.equal(priorAnchorOf(undefined), null);
});

test('지난 판정(pass3) 2: relation_type·bidirectional이 다르면 changed(견주는 칸 순서), prev_link_ids·memo_ids 순서만 다르면 같다', () => {
  const base = oldRec(2, { memo_ids: ['s_00__rln_001', 's_00__rln_002'], prev_link_ids: ['D1__950__001', 'D1__950__003'], progression: 'continues', order_basis: 'script' });
  const fixed = { ...base, relation_type: 'conflict_or_hostility', bidirectional: true, memo_ids: ['s_00__rln_002', 's_00__rln_001'], prev_link_ids: ['D1__950__003', 'D1__950__001'] };
  assert.deepEqual(pass3StatusOf(fixed, base, p3Ctx), { pass3: 'changed', pass3_changed: ['bidirectional', 'relation_type'] });
  assert.deepEqual(pass3StatusOf({ ...base, memo_ids: [...base.memo_ids].reverse(), prev_link_ids: [...base.prev_link_ids].reverse() }, base, p3Ctx), { pass3: 'confirmed', pass3_changed: [] });
  // anchor·memo_ids 구성이 바뀌면 그 칸
  assert.deepEqual(pass3StatusOf({ ...base, anchor: { kind: 'script', evidence: [] }, memo_ids: ['s_00__rln_001'] }, base, p3Ctx).pass3_changed, ['anchor', 'memo_ids']);
  const r = priorJudgmentsOf(p3Target([base]), p3Prior({ verified: [fixed], pass2: [base] }));
  assert.equal(r.prior_links[0].relation_type, 'conflict_or_hostility');
  assert.deepEqual(r.prior_links[0].pass3_changed, ['bidirectional', 'relation_type']);
});

test('지난 판정(pass3) 3: 끝은 이름이 아니라 대상 키로 견준다. 끝이 고쳐져 쌍이 달라진 기록과 다른 단위에서 옮겨 온 기록을 가린다', () => {
  const base = oldRec(3);
  // 이름은 같고(큐) 대상이 다르다 → target
  assert.deepEqual(pass3StatusOf({ ...base, target: [pe('char_q2', '큐')] }, base, p3Ctx).pass3_changed, ['target']);
  // 이름만 다르고 대상 키가 같다(사용자 병합 전 옛 ID) → 바뀐 칸 아님
  assert.deepEqual(pass3StatusOf({ ...base, subject: [pe('char_p', '피(정식 이름)')] }, { ...base, subject: [pe('char_p_old', '옛 피')] }, p3Ctx), { pass3: 'confirmed', pass3_changed: [] });
  // claimants도 대상 키 집합
  assert.deepEqual(pass3StatusOf({ ...base, claimants: [pe('char_q', '큐'), pe('char_p', '피')] }, { ...base, claimants: [pe('char_p_old', '피'), pe('char_q', '큐')] }, p3Ctx).pass3_changed, []);
  assert.deepEqual(pass3StatusOf({ ...base, claimants: [pe('char_q', '큐')] }, base, p3Ctx).pass3_changed, ['claimants']);
  // 끝이 고쳐져(큐 → 알) 쌍이 달라진 옛 주인 단위 기록은 prior_links에 넣고 notes에 적는다
  const moved = { ...base, target: [pe('char_r', '알')], pair_key: 'entity:char_p || entity:char_r' };
  const other = oldRec(9, { bundle_id: 'D1__951', link_id: 'D1__951__009', memo_ids: ['t_00__rln_001'] });
  const prior = p3Prior({ verified: [moved, other], pass2: [base, { ...other, pair_key: 'entity:char_q || entity:char_r' }] });
  const r = priorJudgmentsOf(p3Target([base]), prior);
  assert.deepEqual(r.prior_links.map((l) => [l.link_id, l.target, l.pass3, l.pass3_changed]), [['D1__950__003', '알', 'changed', ['target']]]);
  assert.deepEqual(r.notes.pair_changed, [{ link_id: 'D1__950__003', unit_pair_key: P3_PAIR, pair_key: 'entity:char_p || entity:char_r' }]);
  // 다른 단위(D1__951)의 기록이 이 쌍으로 옮겨 왔으면 묶음에 넣지 않고 따로 적는다
  assert.deepEqual(movedInPass3Records([p3Target([base])], prior).map((x) => x.link_id), ['D1__951__009']);
});

test('지난 판정(pass3) 4: 옛 기록에 없는 link_id의 확정본 기록은 new_record', () => {
  const base = oldRec(4);
  const split = { ...base, link_id: 'D1__950__004__s1', memo_ids: ['s_00__rln_002'] };
  const r = priorJudgmentsOf(p3Target([base]), p3Prior({ verified: [base, split], pass2: [base] }));
  assert.deepEqual(r.prior_links.map((l) => [l.link_id, l.pass3, l.pass3_changed]), [['D1__950__004', 'confirmed', []], ['D1__950__004__s1', 'new_record', []]]);
});

test('지난 판정(pass3) 5: 철회 기록은 prior_retracted에(메모는 쌍의 남은 옛 메모와 교집합, codes 중복 없이), 겹치지 않는 철회는 빠진다', () => {
  const keep = oldRec(1);
  const gone = oldRec(5, { memo_ids: ['s_00__rln_002', 's_00__rln_003'], progression: 'changes_from', rationale: '상태: 철회된 기록 / 선후·근거: z' });
  const far = oldRec(6, { memo_ids: ['s_00__rln_003'] });
  const otherUnit = oldRec(7, { unit_id: 'U002', memo_ids: ['s_00__rln_001'] });
  const retracted = [
    { link_id: gone.link_id, kind: 'D', codes: ['FALSE_CHANGE', 'EVIDENCE_NOT_SUPPORT', 'FALSE_CHANGE'], issues: [{ code: 'FALSE_CHANGE' }], history: ['x'], record: gone },
    { link_id: far.link_id, kind: 'D', codes: ['SAME_STATE_SPLIT'], record: far },
    { link_id: otherUnit.link_id, kind: 'D', codes: ['SAME_STATE_SPLIT'], record: otherUnit },
    { link_id: 'C1__001__001', kind: 'C', codes: ['X'], record: { ...gone, link_id: 'C1__001__001' } },
  ];
  // 철회된 기록이 옛 샤드에 남아 있어도 검증 밖(unvalidated)으로 세지 않는다
  const r = priorJudgmentsOf(p3Target([keep, gone, far]), p3Prior({ verified: [keep], retracted, pass2: [keep, gone, far] }));
  assert.deepEqual(r.prior_links.map((l) => l.link_id), ['D1__950__001']);
  assert.deepEqual(r.prior_retracted, [{ link_id: 'D1__950__005', subject: '피', target: '큐', bidirectional: false, relation_type: 'affinity_or_trust', epistemic_status: 'claimed', context_scope: 'canon', progression: 'changes_from', memo_ids: ['s_00__rln_002'], codes: ['FALSE_CHANGE', 'EVIDENCE_NOT_SUPPORT'], rationale: '상태: 철회된 기록 / 선후·근거: z' }]);
});

test('지난 판정(pass3) 6: 쌍의 남은 옛 메모와 겹치는 memo_ids가 없는 확정본 기록은 prior_links에서 빠지고, 겹치는 메모만 남긴다', () => {
  const a = oldRec(1, { memo_ids: ['s_00__rln_002', 's_00__rln_003'] });
  const b = oldRec(2, { memo_ids: ['s_00__rln_003'] });
  const r = priorJudgmentsOf(p3Target([a, b]), p3Prior({ verified: [b, a], pass2: [a, b] }));
  assert.deepEqual(r.prior_links.map((l) => [l.link_id, l.memo_ids]), [['D1__950__001', ['s_00__rln_002']]]);
});

test('지난 판정(pass3) 7: 확정본에도 철회 목록에도 없는 옛 샤드 기록은 unvalidated(샤드 값 그대로)', () => {
  const a = oldRec(1);
  const outside = oldRec(8, { memo_ids: ['s_00__rln_002'], claimants: [pe('char_q', '큐')], relation_type: 'affiliation' });
  const r = priorJudgmentsOf(p3Target([a, outside]), p3Prior({ verified: [a], pass2: [a, outside] }));
  assert.deepEqual(r.prior_links.map((l) => [l.link_id, l.pass3, l.pass3_changed, l.relation_type, l.claimants]), [['D1__950__001', 'confirmed', [], 'affinity_or_trust', ['피']], ['D1__950__008', 'unvalidated', [], 'affiliation', ['큐']]]);
  // unvalidated도 anchor는 샤드 값에서
  const withAnchor = oldRec(8, { memo_ids: ['s_00__rln_002'], anchor: { kind: 'script', evidence: [{ scene_id: 's_00', line_start: 2, line_end: 2, quote: 'q' }] } });
  assert.deepEqual(priorJudgmentsOf(p3Target([a, withAnchor]), p3Prior({ verified: [a], pass2: [a, withAnchor] })).prior_links[1].anchor, { kind: 'script', evidence: [{ scene_id: 's_00', line_start: 2, line_end: 2 }] });
});

test('지난 판정 8: 가드(확정본 source.pass2_sha256·파일 없음), --prior=pass2면 새 칸 없이 지금 모양 그대로', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pass2-d-prior-'));
  try {
    const f = (name, obj) => { const p = path.join(dir, name); fs.writeFileSync(p, typeof obj === 'string' ? obj : JSON.stringify(obj)); return p; };
    const pass2 = f('D_relations.json', '{"relations":[]}\n');
    const sha = createHash('sha256').update(fs.readFileSync(pass2)).digest('hex');
    const verified = f('verified.json', { source: { pass2_sha256: sha }, relations: [] });
    const retracted = f('retracted.json', { links: [] });
    const paths = { verified, retracted, pass2 };
    const ok = resolvePriorSource(null, paths);
    assert.equal(ok.source, 'pass3');
    assert.equal(ok.verifiedSha, createHash('sha256').update(fs.readFileSync(verified)).digest('hex'));
    assert.equal(ok.retractedSha, createHash('sha256').update(fs.readFileSync(retracted)).digest('hex'));
    assert.deepEqual(resolvePriorSource('pass2', paths), { source: 'pass2' });
    // 해시가 다르면 오류(두 해시와 안내를 적는다)
    const bad = f('verified_bad.json', { source: { pass2_sha256: 'deadbeef' }, relations: [] });
    assert.throws(() => resolvePriorSource('pass3', { ...paths, verified: bad }), (e) => e.message.includes('deadbeef') && e.message.includes(sha) && e.message.includes('--prior=pass2'));
    // 파일이 없으면: 옵션 없음 → pass2, --prior=pass3 → 오류
    const missing = { ...paths, retracted: path.join(dir, 'none.json') };
    assert.deepEqual(resolvePriorSource(null, missing), { source: 'pass2' });
    assert.throws(() => resolvePriorSource('pass3', missing), /Pass 3 확정본 파일이 없다/);
    assert.throws(() => resolvePriorSource('pass9', paths), /pass3 또는 pass2/);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
  // pass2: 옛 샤드 요약 그대로(새 칸 없음)
  // (라) pass2 요약에는 anchor 칸이 없다(옛 기록에 anchor가 있어도)
  const a = oldRec(1, { memo_ids: ['s_00__rln_001', 's_00__rln_003'], anchor: { kind: 'script', evidence: [{ scene_id: 's_00', line_start: 1, line_end: 1, quote: 'q' }] } });
  const r = priorJudgmentsOf(p3Target([a], [{ unit_id: 'U001', item_id: 's_00__rln_002', reason: '일회성 행동', note: 'n' }]));
  assert.deepEqual(r, {
    prior_links: [{ link_id: 'D1__950__001', subject: '피', target: '큐', bidirectional: false, relation_type: 'affinity_or_trust', epistemic_status: 'claimed', context_scope: 'canon', temporal_anchor: 'scene_present', progression: 'initial', prev_link_ids: [], order_basis: 'not_applicable', confidence: '유력한 해석', memo_ids: ['s_00__rln_001'], rationale: '상태: 옛 / 선후·근거: 옛' }],
    prior_excluded: [{ bundle_id: 'D1__950', item_id: 's_00__rln_002', reason: '일회성 행동', note: 'n' }],
  });
  assert.deepEqual(incrementPriorFields({ source: 'pass2' }), {});
});

test('지난 판정 9: 묶음 prior_source·prior_retracted, plan.increments의 prior_source·해시·prior_counts, 계획 묶음 prior_json_chars(철회 포함)', () => {
  // 실제 장면(main_14_14)의 메모 둘로 작은 증분 대상 하나를 만든다
  const memo = (n) => ({ item_id: `main_14_14__rln_90${n}`, unit_id: 'U001', scene_id: 'main_14_14', subject: '피', target: '큐', subject_node: 'entity:char_p', target_node: 'entity:char_q', relation_or_change: 'x', epistemic_type: 'narration', line_start: 69, line_end: 72 });
  const ms = [memo(1), memo(2)];
  const entry = { bundle: { bundle_id: 'D1__950', units: [{ unit_id: 'U001', pair_key: P3_PAIR, node_a: { key: 'entity:char_p', ref: pe('char_p', '피') }, node_b: { key: 'entity:char_q', ref: pe('char_q', '큐') } }], memos: ms }, shard: { candidate_links: [], excluded_memos: [] } };
  const eff = { bundle_id: 'D1__950', unit_id: 'U001', subject: 'entity:char_p', target: 'entity:char_q', overridden: {} };
  const target = { pair_key: P3_PAIR, kind: 'revisit_pair', owners: [{ bundle_id: 'D1__950', unit_id: 'U001' }], old: ms.map((m) => ({ entry, memo: m, eff })), fresh: [] };
  const a = oldRec(1, { memo_ids: [ms[0].item_id] });
  const b = oldRec(2, { memo_ids: [ms[1].item_id] });
  entry.shard.candidate_links = [a, b];
  const prior = p3Prior({ verified: [{ ...a, confidence: '가능성' }], retracted: [{ link_id: b.link_id, kind: 'D', codes: ['SAME_STATE_SPLIT'], record: b }], pass2: [a, b] });
  const inputs = { store, timeline: new Map(), sceneById: new Map(), bLinks: [], cLinks: [] };
  const build = (p) => buildIncrementBundles({ run: 'main', plan: { bundles: [{ wave: 17 }] }, incId: 'inc_009', targets: [target], canon: p3Canon, inputs, write: false, prior: p });
  const r3 = build(prior);
  const bundle = r3.bundles[0];
  assert.equal(bundle.prior_source, 'pass3');
  assert.deepEqual(Object.keys(bundle).slice(5, 8), ['base_increment', 'increment', 'prior_source']);
  const u = bundle.units[0];
  assert.deepEqual(u.prior_links.map((l) => [l.link_id, l.pass3, l.pass3_changed]), [['D1__950__001', 'changed', ['confidence']]]);
  assert.deepEqual(u.prior_retracted.map((x) => [x.link_id, x.codes]), [['D1__950__002', ['SAME_STATE_SPLIT']]]);
  const chars = JSON.stringify(u.prior_links).length + JSON.stringify(u.prior_excluded).length + JSON.stringify(u.prior_retracted).length;
  assert.equal(r3.planBundles[0].prior_json_chars, chars);
  assert.equal(priorJsonCharsOf(bundle.units), chars);
  assert.deepEqual(incrementPriorFields({ source: 'pass3', verifiedSha: 'v'.repeat(64), retractedSha: 'r'.repeat(64), bundles: r3.bundles }), { prior_source: 'pass3', pass3_verified_sha256: 'v'.repeat(64), pass3_retracted_sha256: 'r'.repeat(64), prior_counts: { links: 1, confirmed: 0, changed: 1, new_record: 0, unvalidated: 0, retracted: 1 } });
  assert.deepEqual(priorCountsOf(r3.bundles), { links: 1, confirmed: 0, changed: 1, new_record: 0, unvalidated: 0, retracted: 1 });
  // pass2: 묶음에 prior_source·prior_retracted가 없고 기록에 pass3 칸이 없다. 요약 글자 수는 기록·제외만
  const r2 = build(null);
  const u2 = r2.bundles[0].units[0];
  assert.equal('prior_source' in r2.bundles[0], false);
  assert.equal('prior_retracted' in u2, false);
  assert.equal(u2.prior_links.some((l) => 'pass3' in l || 'claimants' in l || 'anchor' in l), false);
  assert.equal(r2.planBundles[0].prior_json_chars, JSON.stringify(u2.prior_links).length + JSON.stringify(u2.prior_excluded).length);
  // 지난 판정 요약 밖(메모·발췌·단위 머리)은 두 출처가 같다
  const strip = (x) => { const { prior_source: _s, ...rest } = x; return { ...rest, units: rest.units.map(({ prior_links: _l, prior_retracted: _r, ...y }) => y) }; };
  assert.deepEqual(strip(r3.bundles[0]), strip(r2.bundles[0]));
});

// ── 정리 회차 묶음의 지난 판정 요약(GRAPH_RAG_PASS2_D_DR_PRIOR_TOOL 2절·3절·5절) ──
// 쌍 피–큐의 메모가 두 옛 묶음에 흩어져 있다: D1__950:U001(Pass 3 검증을 거침)과 D1__960:U002(검증 밖)
const drMemo = (n, unit_id) => ({ item_id: `main_14_14__rln_90${n}`, unit_id, scene_id: 'main_14_14', subject: '피', target: '큐', subject_node: 'entity:char_p', target_node: 'entity:char_q', relation_or_change: 'x', epistemic_type: 'narration', line_start: 69, line_end: 72 });
const drNodes = { node_a: { key: 'entity:char_p', ref: pe('char_p', '피') }, node_b: { key: 'entity:char_q', ref: pe('char_q', '큐') } };
const drFixture = () => {
  const msA = [drMemo(1, 'U001'), drMemo(2, 'U001')];
  const msB = [drMemo(3, 'U002'), drMemo(4, 'U002')];
  const a1 = oldRec(1, { memo_ids: [msA[0].item_id] });
  const a2 = oldRec(2, { memo_ids: [msA[0].item_id, msA[1].item_id], relation_type: 'affiliation' });
  const a3 = oldRec(3, { memo_ids: [msA[1].item_id] });
  const b1 = oldRec(1, { link_id: 'D1__960__001', bundle_id: 'D1__960', unit_id: 'U002', memo_ids: [msB[0].item_id], confidence: '가능성' });
  const entryA = { bundle: { bundle_id: 'D1__950', units: [{ unit_id: 'U001', pair_key: P3_PAIR, ...drNodes }], memos: msA }, shard: { candidate_links: [a1, a2, a3], excluded_memos: [] } };
  const entryB = { bundle: { bundle_id: 'D1__960', units: [{ unit_id: 'U002', pair_key: P3_PAIR, ...drNodes }], memos: msB }, shard: { candidate_links: [b1], excluded_memos: [{ unit_id: 'U002', item_id: msB[1].item_id, reason: '일회성 행동', note: 'n' }] } };
  const effOf = (bundle_id, unit_id) => ({ bundle_id, unit_id, subject: 'entity:char_p', target: 'entity:char_q', overridden: {} });
  const target = { pair_key: P3_PAIR, owners: [{ bundle_id: 'D1__950', unit_id: 'U001' }, { bundle_id: 'D1__960', unit_id: 'U002' }], memos: [...msA.map((memo) => ({ entry: entryA, memo, eff: effOf('D1__950', 'U001') })), ...msB.map((memo) => ({ entry: entryB, memo, eff: effOf('D1__960', 'U002') }))] };
  // 확정본: a1 그대로, a2 관계 종류 고침, a3 철회. b1(D1__960)은 확정본에도 철회 목록에도 없다
  const prior = p3Prior({ verified: [a1, { ...a2, relation_type: 'affinity_or_trust' }], retracted: [{ link_id: a3.link_id, kind: 'D', codes: ['SAME_STATE_SPLIT'], record: a3 }], pass2: [a1, a2, a3, b1] });
  return { target, prior, a1, a2, a3, b1 };
};
const drInputs = { store, timeline: new Map(), sceneById: new Map(), bLinks: [], cLinks: [] };
const drBuild = (target, prior) => buildCleanup({ run: 'main', plan: { bundles: [{ wave: 19 }], base_increment: 'inc_003' }, targets: [target], canon: p3Canon, inputs: drInputs, round: 9, write: false, prior });

test('정리 회차 지난 판정 1: pass3이면 묶음 prior_source, 단위 prior_links·prior_excluded·prior_retracted, 계획 묶음 prior_source·prior_json_chars(increment 칸 없음)', () => {
  const { target, prior } = drFixture();
  const r = drBuild(target, prior);
  const bundle = r.bundles[0];
  assert.equal(bundle.bundle_id, 'DR9__001');
  assert.deepEqual(Object.keys(bundle), ['schema_version', 'kind', 'bundle_id', 'run', 'wave', 'base_increment', 'cleanup_round', 'prior_source', 'solo', 'script_file', 'units', 'memos']);
  assert.equal(bundle.prior_source, 'pass3');
  assert.equal('increment' in bundle, false);
  const u = bundle.units[0];
  assert.deepEqual(Object.keys(u), ['unit_id', 'pair_key', 'node_a', 'node_b', 'memo_ids', 'prior_owners', 'prior_links', 'prior_excluded', 'prior_retracted', 'address_summary', 'prior_pass2_context', 'ambiguous_endpoints']);
  assert.equal('increment_kind' in u, false);
  assert.deepEqual(u.prior_excluded, [{ bundle_id: 'D1__960', item_id: 'main_14_14__rln_904', reason: '일회성 행동', note: 'n' }]);
  assert.deepEqual(u.prior_retracted.map((x) => [x.link_id, x.codes, x.memo_ids]), [['D1__950__003', ['SAME_STATE_SPLIT'], ['main_14_14__rln_902']]]);
  const pb = r.planBundles[0];
  assert.deepEqual(Object.keys(pb).slice(0, 9), ['bundle_id', 'wave', 'units', 'memos', 'solo', 'cleanup_round', 'prior_source', 'prior_json_chars', 'excerpt_chars']);
  assert.equal(pb.prior_source, 'pass3');
  assert.equal(pb.prior_json_chars, priorJsonCharsOf(bundle.units));
  assert.equal(pb.prior_json_chars, JSON.stringify(u.prior_links).length + JSON.stringify(u.prior_excluded).length + JSON.stringify(u.prior_retracted).length);
  assert.equal('increment' in pb, false);
  assert.deepEqual(r.pairChanged, []);
});

test('정리 회차 지난 판정 2: 옛 주인 단위가 섞이면 검증 단위 기록은 confirmed·changed, 검증 밖 단위 샤드 기록은 unvalidated로 한 단위 prior_links에 함께', () => {
  const { target, prior } = drFixture();
  const u = drBuild(target, prior).bundles[0].units[0];
  assert.deepEqual(u.prior_links.map((l) => [l.link_id, l.pass3, l.pass3_changed, l.memo_ids]), [
    ['D1__950__001', 'confirmed', [], ['main_14_14__rln_901']],
    ['D1__950__002', 'changed', ['relation_type'], ['main_14_14__rln_901', 'main_14_14__rln_902']],
    ['D1__960__001', 'unvalidated', [], ['main_14_14__rln_903']],
  ]);
  // 정리 회차 대상({ memos })과 증분 모양({ old })이 같은 결과
  assert.deepEqual(priorJudgmentsOf(target, prior), priorJudgmentsOf({ old: target.memos }, prior));
});

test('정리 회차 지난 판정 3: 지난 판정 요약이 없으면(none) 새 칸이 하나도 없고 고치기 전 buildCleanup 결과와 같다', () => {
  const { target, prior } = drFixture();
  const r = drBuild(target, null);
  const bundle = r.bundles[0];
  assert.deepEqual(Object.keys(bundle), ['schema_version', 'kind', 'bundle_id', 'run', 'wave', 'base_increment', 'cleanup_round', 'solo', 'script_file', 'units', 'memos']);
  assert.deepEqual(Object.keys(bundle.units[0]), ['unit_id', 'pair_key', 'node_a', 'node_b', 'memo_ids', 'prior_owners', 'address_summary', 'prior_pass2_context', 'ambiguous_endpoints']);
  assert.deepEqual(Object.keys(r.planBundles[0]), ['bundle_id', 'wave', 'units', 'memos', 'solo', 'cleanup_round', 'excerpt_chars', 'bundle_json_chars', 'total_input_chars', 'input', 'script', 'output', 'validate']);
  // 기대값: 고치기 전 코드(커밋 e4855d56)의 buildCleanup으로 같은 대상을 만든 결과의 SHA-256
  const h = (x) => createHash('sha256').update(x).digest('hex');
  assert.equal(h(stringifyBundle(bundle)), '0d0f0826b80ef2384d971ac014a924c4425b864b52d085ce5598a6ac3ccb4d7c');
  assert.equal(h(JSON.stringify(r.planBundles[0])), '07339ae20fdef1db036711abdeff00ce4d30d5db9626887f0388a249f3bf16c8');
  // 요약 밖(메모·발췌·단위 머리)은 pass3과 같다
  const p3 = drBuild(target, prior).bundles[0];
  const strip = (x) => { const { prior_source: _s, ...rest } = x; return { ...rest, units: rest.units.map(({ prior_links: _l, prior_excluded: _e, prior_retracted: _r, ...y }) => y) }; };
  assert.deepEqual(strip(p3), bundle);
});

const drGuardDir = (fn) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'pass2-d-dr-prior-'));
  try {
    const f = (name, obj) => { const p = path.join(dir, name); fs.writeFileSync(p, typeof obj === 'string' ? obj : JSON.stringify(obj)); return p; };
    const sha = (p) => createHash('sha256').update(fs.readFileSync(p)).digest('hex');
    fn({ dir, f, sha });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
};

test('정리 회차 지난 판정 4: 가드 (가) 확정본 source.pass2_sha256이 지금 병합과 같으면 통과', () => drGuardDir(({ f, sha }) => {
  const pass2 = f('D_relations.json', '{"relations":[]}\n');
  const verified = f('verified.json', { source: { pass2_sha256: sha(pass2) }, relations: [] });
  const retracted = f('retracted.json', { links: [] });
  const r = resolveCleanupPriorSource(null, { base_increment: 'inc_003', increments: [] }, { verified, retracted, pass2 });
  assert.equal(r.source, 'pass3');
  assert.equal(r.via, 'merge');
  assert.equal(r.verifiedSha, sha(verified));
  assert.equal(r.retractedSha, sha(retracted));
  assert.equal(resolveCleanupPriorSource('pass3', {}, { verified, retracted, pass2 }).via, 'merge');
}));

test('정리 회차 지난 판정 5: 가드 (나) 병합 해시가 달라도 base_increment 증분 항목의 두 해시가 지금 확정본과 같으면 통과, 아니면 오류', () => drGuardDir(({ f, sha }) => {
  const pass2 = f('D_relations.json', '{"relations":[]}\n');
  const verified = f('verified.json', { source: { pass2_sha256: 'beefbeef' }, relations: [] });
  const retracted = f('retracted.json', { links: [] });
  const paths = { verified, retracted, pass2 };
  const inc = { increment_id: 'inc_003', prior_source: 'pass3', pass3_verified_sha256: sha(verified), pass3_retracted_sha256: sha(retracted) };
  const plan = (x, base = 'inc_003') => ({ base_increment: base, increments: [{ increment_id: 'inc_002' }, x] });
  const ok = resolveCleanupPriorSource(null, plan(inc), paths);
  assert.deepEqual([ok.source, ok.via, ok.increment_id], ['pass3', 'increment', 'inc_003']);
  const err = (p) => assert.throws(() => resolveCleanupPriorSource(null, p, paths), (e) => e.message.includes('직전 증분 빌드 때 쓴 판과도 맞지 않는다') && e.message.includes('--prior=none') && e.message.includes(sha(pass2)) && e.message.includes('beefbeef') && e.message.includes(sha(verified)) && e.message.includes(sha(retracted)));
  // 증분 항목에 prior_source가 없다
  const { prior_source: _p, ...noSource } = inc;
  err(plan(noSource));
  // 해시 하나가 다르다
  err(plan({ ...inc, pass3_retracted_sha256: 'f'.repeat(64) }));
  err(plan({ ...inc, pass3_verified_sha256: 'f'.repeat(64) }));
  // base_increment가 다른 증분이다(해시가 맞는 항목이 base가 아니다)
  err(plan(inc, 'inc_002'));
  err(plan(inc, 'inc_004'));
  // 계획에 적힌 두 해시를 오류 글에 적는다(없으면 없다고)
  assert.throws(() => resolveCleanupPriorSource(null, plan({ ...inc, pass3_verified_sha256: 'a'.repeat(64) }), paths), (e) => e.message.includes('a'.repeat(64)));
  assert.throws(() => resolveCleanupPriorSource(null, plan(inc, 'inc_004'), paths), /증분 항목이 없다/);
}));

test('정리 회차 지난 판정 6: 파일이 없으면 옵션 없음 → none, --prior=pass3 → 오류. pass2·그 밖의 값은 오류', () => drGuardDir(({ dir, f, sha }) => {
  const pass2 = f('D_relations.json', '{"relations":[]}\n');
  const verified = f('verified.json', { source: { pass2_sha256: sha(pass2) }, relations: [] });
  const missing = { verified, retracted: path.join(dir, 'none.json'), pass2 };
  assert.deepEqual(resolveCleanupPriorSource(null, {}, missing), { source: 'none' });
  assert.throws(() => resolveCleanupPriorSource('pass3', {}, missing), /Pass 3 확정본 파일이 없다/);
  // 파일이 있어도 none을 명시하면 읽지 않는다
  const retracted = f('retracted.json', { links: [] });
  assert.deepEqual(resolveCleanupPriorSource('none', {}, { verified, retracted, pass2 }), { source: 'none' });
  assert.throws(() => resolveCleanupPriorSource('pass2', {}, { verified, retracted, pass2 }), /pass3 또는 none/);
  assert.throws(() => checkCleanupPriorOpt('pass2'), /pass3 또는 none/);
  assert.throws(() => checkCleanupPriorOpt('pass9'), /pass3 또는 none/);
  assert.equal(checkCleanupPriorOpt(undefined), null);
  assert.equal(checkCleanupPriorOpt('none'), 'none');
}));

test('정리 회차 지난 판정 7: pass2Relations에 없는 link_id는 옛 주인 샤드의 같은 기록과 견주고(confirmed·changed), 둘 다 없으면 new_record', () => {
  const { target, a1, a2 } = drFixture();
  const split = { ...a1, link_id: 'D1__950__001__s1' };
  // pass2Relations가 비어 있다: a1·a2는 샤드 기록과 견준다
  const prior = p3Prior({ verified: [a1, { ...a2, bidirectional: true }, split], pass2: [] });
  const r = priorJudgmentsOf(target, prior);
  assert.deepEqual(r.prior_links.filter((l) => l.pass3 !== 'unvalidated').map((l) => [l.link_id, l.pass3, l.pass3_changed]), [
    ['D1__950__001', 'confirmed', []],
    ['D1__950__002', 'changed', ['bidirectional']],
    ['D1__950__001__s1', 'new_record', []],
  ]);
  // pass2Relations에 있으면 그 기록이 기준이다(샤드보다 앞선다)
  const r2 = priorJudgmentsOf(target, p3Prior({ verified: [a1], pass2: [{ ...a1, confidence: '가능성' }] }));
  assert.deepEqual(r2.prior_links.find((l) => l.link_id === 'D1__950__001').pass3_changed, ['confidence']);
});

test('정리 회차 지난 판정 8: plan.cleanup_rounds 항목 끝에 prior_source·두 해시·prior_counts(none이면 없음)', () => {
  const { target, prior } = drFixture();
  const r = drBuild(target, prior);
  const base = { round: 9, official_terms_sha256: 't'.repeat(64) };
  const item = { ...base, ...incrementPriorFields({ source: 'pass3', verifiedSha: 'v'.repeat(64), retractedSha: 'r'.repeat(64), bundles: r.bundles }) };
  assert.deepEqual(Object.keys(item), ['round', 'official_terms_sha256', 'prior_source', 'pass3_verified_sha256', 'pass3_retracted_sha256', 'prior_counts']);
  assert.deepEqual(item.prior_counts, { links: 3, confirmed: 1, changed: 1, new_record: 0, unvalidated: 1, retracted: 1 });
  assert.deepEqual([item.prior_source, item.pass3_verified_sha256, item.pass3_retracted_sha256], ['pass3', 'v'.repeat(64), 'r'.repeat(64)]);
  assert.deepEqual({ ...base, ...incrementPriorFields({ source: 'none' }) }, base);
});
