import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { DB_NAME, HASH_ORDER, bakeGraph, checkGraph, contentHashOf, inputFiles, openDb, parseCheckWarnings, pass3Settings, tableCountsOf, writeGraph } from './graph/kg-lib.mjs';
import { reportMarkdown } from './graph/kg-build.mjs';
import { ROOT_DIR } from './graph/lib.mjs';
import { PASS3_BASE_INCREMENT_NO } from './graph/pass3-reflect-write.mjs';

// 가짜 입력: 이야기 3개(title_a 장면 2, title_b·title_c 장면 1). 원문 줄은 "화자: 내용" 꼴
const LINES = {
  a_00: ['가나다: 소속을 말해주세요 지금 당장', '라마바: 중앙 정부 소속이다', '가나다: 경비원이 문을 지킨다', '나레이션 줄입니다'],
  a_01: ['가나다: 블랙박스를 찾아야 한다', '???: 누군가 엿듣고 있다', '라마바: 단서를 찾았다', '가나다: 끝까지 간다'],
  b_00: ['가나다: 경비원들이 몰려온다', '수상한 남자: 정체를 밝히지', '가나다: 여기서 갈린다', '가나다: 뒤의 가나다는 다른 사람', '라마바: 바다를 건넌다'],
  c_00: ['라마바: 경비원과 싸운다', '가나다: 오래된 기억이다', '라마바: 수수께끼가 남았다'],
};
const q = (sid, a, b = a) => ({ scene_id: sid, line_start: a, line_end: b, quote: LINES[sid].slice(a - 1, b).join('\n') });
const ent = (id, name = id) => ({ ref: 'entity', entity_id: id, name, entity_type: 'character' });
const surf = (name) => ({ ref: 'surface', name, entity_type: null });

const p1Scene = (sid, extra = {}) => ({
  scene_id: sid,
  chronology_type: 'present',
  chronology_segments: [],
  is_plot_critical: true,
  summary: `${sid} 장면 요약: 가나다와 라마바의 이야기`,
  route: null,
  participants: { present_in_scene: [], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
  events_and_claims: [],
  relationship_and_lore_notes: [],
  clues_and_hooks: [],
  forms_of_address: [],
  unknown_speakers: [],
  descriptor_speakers: [],
  ...extra,
});
const pis = (sid, n, label, id) => ({ item_id: `${sid}__pis_00${n}`, speaker_label: label, entity_id: id, is_generic_role: false });
const clh = (sid, n, line, keyword, subject = null) => ({ item_id: `${sid}__clh_00${n}`, keyword, category: 'foreshadowing', subject, detail: `${keyword} 설명`, line_start: line, line_end: line, quote: LINES[sid][line - 1], chronology_type: 'present', in_branch_option: null });
const eac = (sid, n, line, actor) => ({ item_id: `${sid}__eac_00${n}`, epistemic_type: 'established_event', confidence: null, actor_or_speaker: actor, summary: `${actor}이 무언가를 한다`, line_start: line, line_end: line, claim_line: null, quote: LINES[sid][line - 1], refers_to_past: false, chronology_type: 'present', in_branch_option: null });
const rln = (sid, n, line, subject, target) => ({ item_id: `${sid}__rln_00${n}`, subject, target, relation_or_change: `${subject}와 ${target}의 관계`, epistemic_type: 'established_event', claimant: null, line_start: line, line_end: line, claim_line: null, quote: LINES[sid][line - 1], refers_to_past: false, chronology_type: 'present', in_branch_option: null });

const D = (id, extra = {}) => ({
  link_id: id,
  subject: [ent('char_가', '가나다')],
  target: [ent('char_나', '라마바')],
  bidirectional: false,
  relation_type: 'affiliation',
  epistemic_status: 'established',
  claimants: [ent('char_가', '가나다')],
  context_scope: 'canon',
  temporal_anchor: 'scene_present',
  anchor: null,
  progression: 'initial',
  prev_link_ids: [],
  order_basis: 'not_applicable',
  memo_ids: ['a_00__rln_001'],
  confidence: '유력한 해석',
  rationale: '가나다가 라마바의 소속을 확인한다',
  supporting_evidence: [q('a_00', 1)],
  contradicting_evidence: [],
  search_hints: [],
  pair_key: 'entity:char_가 || entity:char_나',
  evidence_scenes: ['a_00'],
  timeline_info: [],
  pass3_status: 'confirmed',
  pass3_source: 'P3_D__001',
  evidence_tier: 'EXTRACTED',
  semantic_validated: true,
  ...extra,
});
const C = (id, s, t, verdict = '같은 대상', extra = {}) => {
  const end = (x) => (x.startsWith('lines:') ? (() => { const [, sid, r] = x.split(':'); const [a, b] = r.split('-').map(Number); return { ref: 'lines', scene_id: sid, line_start: a, line_end: b }; })() : { ref: 'item', item_id: x });
  const nz = (x, partial = []) => ({ key: x.startsWith('lines:') ? x : `item:${x}`, item_id: x.startsWith('lines:') ? null : x, partial });
  return {
    link_id: id, link_type: 'hook', subject: [end(s)], target: [end(t)], roles: verdict === '다른 대상' ? null : { clue: 'subject', reveal: 'target' }, verdict, confidence: '유력한 해석',
    rationale: `질문: 단서 ${id} / 답: 공개 / 근거: 원문`, supporting_evidence: extra.ev ?? [q('a_00', 3)], contradicting_evidence: [], search_hints: [],
    normalized: { subject: nz(s, extra.partialS ?? []), target: nz(t, extra.partialT ?? []) }, release_order: { result: '같은 이야기', basis: 'same_title' }, overlapping_items: extra.overlap ?? {},
    pass3_status: verdict === '다른 대상' ? 'unvalidated' : 'confirmed', pass3_source: verdict === '다른 대상' ? 'U1' : 'P3_C__001', evidence_tier: 'EXTRACTED', semantic_validated: verdict !== '다른 대상',
  };
};

const fakeInputs = () => {
  const titles = [
    { title_id: 'title_a', category: 'event_stories', title: '이야기 A', scene_ids: ['a_00', 'a_01'] },
    { title_id: 'title_b', category: 'event_stories', title: '이야기 B', scene_ids: ['b_00'] },
    { title_id: 'title_c', category: 'side_stories', title: '이야기 C', scene_ids: ['c_00'] },
  ];
  const mgtOf = (sid) => ({
    line_speaker: Object.fromEntries(LINES[sid].map((l, i) => [String(i + 1), l.includes(':') ? l.split(':')[0] : null]).filter(([, v]) => v)),
    choices: { choice_blocks: sid === 'a_01' ? [{ choice_line: 3, end_line: 4, is_branching: true, options: [{ line: 3, end_line: 3, option_text: '단서' }, { line: 4, end_line: 4, option_text: '끝' }] }] : [] },
  });
  const scenes = new Map();
  for (const t of titles) for (const sid of t.scene_ids) scenes.set(sid, { scene_id: sid, title_id: t.title_id, sub_title: `${sid} 부제`, source_sha256: `sha-${sid}`, route: null, mgt: mgtOf(sid), lines: ['', ...LINES[sid]] });
  const byTitle = new Map([
    ['title_a', { title_id: 'title_a', scenes: [
      p1Scene('a_00', {
        participants: { present_in_scene: [pis('a_00', 1, '가나다', 'char_가'), pis('a_00', 2, '라마바', 'char_나')], present_silent: [], remote_or_voice_only: [], mentioned_only: [{ item_id: 'a_00__mnt_001', surface_text: '별명', entity_id: null, entity_type: 'character', line_start: 3, line_end: 3, quote: LINES.a_00[2], chronology_type: 'present', in_branch_option: null }] },
        events_and_claims: [eac('a_00', 1, 1, '가나다')],
        relationship_and_lore_notes: [rln('a_00', 1, 1, '가나다', '라마바'), rln('a_00', 2, 3, '경비원', '가나다')],
        clues_and_hooks: [clh('a_00', 1, 3, '경비원', '가나다')],
      }),
      p1Scene('a_01', {
        participants: { present_in_scene: [pis('a_01', 1, '가나다', 'char_가')], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
        clues_and_hooks: [clh('a_01', 1, 3, '단서')],
        unknown_speakers: [{ item_id: 'a_01__unk_001', unknown_id: 'unk_a_01_L0002', quote: '누군가 엿듣고 있다', speaking_style: '반말', target_addressed: '가나다', contextual_clues: [], resolved_in_same_scene_to: null, line: 2, chronology_type: 'present', in_branch_option: null }],
      }),
    ] }],
    ['title_b', { title_id: 'title_b', scenes: [
      p1Scene('b_00', {
        participants: { present_in_scene: [pis('b_00', 1, '가나다', 'char_가')], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
        events_and_claims: [eac('b_00', 1, 1, '가나다'), eac('b_00', 2, 4, '가나다')],
        relationship_and_lore_notes: [rln('b_00', 1, 1, '경비원', '라마바')],
        clues_and_hooks: [clh('b_00', 1, 5, '바다')],
        descriptor_speakers: [{ item_id: 'b_00__dsp_001', speaker_label: '수상한 남자', line_start: 2, line_end: 2, quote: LINES.b_00[1], speaking_style: '낮은 말투', target_addressed: '가나다', contextual_clues: [], resolved_in_same_scene_to: null }],
      }),
    ] }],
    ['title_c', { title_id: 'title_c', scenes: [
      p1Scene('c_00', {
        participants: { present_in_scene: [pis('c_00', 1, '가나다', 'char_가'), pis('c_00', 2, '라마바', 'char_나')], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
        relationship_and_lore_notes: [rln('c_00', 1, 1, '경비원', '라마바')],
        clues_and_hooks: [clh('c_00', 1, 2, '기억'), clh('c_00', 2, 3, '수수께끼'), clh('c_00', 3, 3, '남은 수수께끼')],
      }),
    ] }],
  ]);
  const reg = (id, name, extra = {}) => [id, { entity_id: id, canonical_name: name, entity_type: 'character', surface_labels: [name], is_generic_role: false, is_voice_or_handle_variant: false, is_episode_or_blabla_hero: false, ...extra }];
  return {
    corpus: { titles, scenes },
    byTitle,
    registry: new Map([reg('char_가', '가나다'), reg('char_나', '라마바'), reg('char_합침', '옛가나다'), reg('char_사라짐', '사라진이름')]),
    official: { entities: [{ entity_id: 'char2_구가', entity_type: 'character', canonical_name: '(구)가나다', qualifier: '아버지', title_ids: ['title_c'], surface_labels: ['(구)가나다'] }], id_map: {}, group_map: {} },
    terms: [{ term_key: 'A2__001#E1', entity_type: 'location', canonical_name: '바다', qualifier: null, title_ids: ['title_b'], surfaces: ['바다'] }],
    userMerges: {
      id_merges: [{ from: 'char_사라짐', to: 'char_나', approval_id: '#1' }],
      kind_redirects: [],
      late_id_merges: [{ from: 'char_합침', to: 'char_가', approval_id: '늦은 합침' }],
      scoped_aliases: [{ surface: '별명', to: { ref: 'entity', entity_id: 'char_가', name: '가나다', entity_type: 'character' }, title_ids: ['title_a'], approval_id: '#9' }],
    },
    a2: [],
    verified: {
      D: [
        D('D1__001__001', { search_hints: ['소속'] }),
        D('D1__001__002', { progression: 'continues', prev_link_ids: ['D1__001__001'], order_basis: 'script', supporting_evidence: [q('a_01', 3), q('b_00', 5), q('c_00', 1)], evidence_scenes: ['a_01', 'b_00', 'c_00'] }),
        D('D1__001__003', { progression: 'changes_from', prev_link_ids: ['D1__001__002'], order_basis: 'script', supporting_evidence: [q('a_01', 4)], evidence_scenes: ['a_01'] }),
        D('D1__002__001', { subject: [surf('경비원')], pair_key: 'entity:char_가 || unres:title_a:경비원', memo_ids: ['a_00__rln_002'], claimants: [surf('TV 소리')], supporting_evidence: [q('a_00', 3)], rationale: '경비원이 가나다의 문을 지킨다' }),
        D('D1__002__002', { subject: [surf('경비원')], target: [ent('char_나', '라마바')], pair_key: 'entity:char_나 || gen:경비원', memo_ids: ['b_00__rln_001', 'c_00__rln_001'], claimants: [], supporting_evidence: [q('b_00', 1), q('c_00', 1)] }),
      ],
      C: [
        C('C1__001__001', 'a_00__clh_001', 'a_01__clh_001'),
        C('C1__001__002', 'a_01__clh_001', 'lines:b_00:1-3', '판단 보류', { ev: [q('b_00', 1, 3)] }),
        C('C1__001__003', 'c_00__clh_001', 'lines:b_00:4-5', '같은 대상', { ev: [q('b_00', 4, 5)], partialT: ['b_00__clh_001'], overlap: { target: ['b_00__eac_002'] } }),
        C('C1__001__004', 'b_00__clh_001', 'c_00__clh_002'),
        C('C1__001__005', 'a_00__clh_001', 'c_00__clh_002', '다른 대상'),
      ],
      B: [
        { bundle_id: 'B1__title_b', title_id: 'title_b', link_id: 'B1__title_b__001', link_type: 'identity', subject: [{ ref: 'item', item_id: 'b_00__dsp_001' }], target: [ent('char_가', '가나다')], verdict: '정체 후보 있음', confidence: '가능성', rationale: '수상한 남자는 가나다로 추론된다',
          supporting_evidence: [{ ...q('b_00', 2), reveals_identity: true }, { ...q('a_00', 1), reveals_identity: false }], contradicting_evidence: [],
          alternatives: [{ entity_id: 'char_나', name: '라마바', why: '같은 자리에 있었다', supporting_evidence: [q('c_00', 3)] }], search_hints: [], evidence_scenes: [], release_order: '공개 미확인', pass3_status: 'fixed', pass3_source: 'P3_B__001', evidence_tier: 'INFERRED', semantic_validated: true },
        { bundle_id: 'B1__title_a', title_id: 'title_a', link_id: 'B1__title_a__001', link_type: 'identity', subject: [{ ref: 'item', item_id: 'a_01__unk_001', unknown_id: 'unk_a_01_L0002' }], target: [{ ref: 'entity', entity_id: null, name: '블랙박스', entity_type: 'character' }], verdict: '정체 후보 있음', confidence: '가능성', rationale: '블랙박스가 엿듣는다',
          supporting_evidence: [{ ...q('a_01', 1, 2), reveals_identity: true }], contradicting_evidence: [], alternatives: [], search_hints: [], evidence_scenes: [], release_order: null, pass3_status: 'confirmed', pass3_source: 'P3_B__002', evidence_tier: 'INFERRED', semantic_validated: true },
      ],
      alternatives: [{ link_id: 'D1__001__001', kind: 'D', layer: 'R', source: 'P3R__001', candidates: [{ candidate_ref: 'entity:char_없음', line_refs: [q('a_00', 2)] }, { candidate_ref: 'lines:a_00:2-2', line_refs: [] }] }],
      retracted: ['D1__009__001'],
    },
    pass3Manifest: { files: { 'verified_D_relations.json': 'h1' } },
    pass3ManifestSha256: 'm1',
    pass3FileHashes: { 'verified_D_relations.json': 'h1' },
    unresolvedHooks: [{ item_id: 'c_00__clh_003', scene_id: 'c_00', title_id: 'title_c', clue_category: 'foreshadowing', keyword: '남은 수수께끼', status: '짝 없음', note: '수수께끼의 답이 무엇인지', budget_exhausted: false, clue_links: [] }],
    pass2DMemoIds: ['a_00__rln_001', 'a_00__rln_002', 'b_00__rln_001', 'c_00__rln_001'],
    dExcludedMemos: [],
    cUnitStatusIds: ['a_00__clh_001', 'a_01__clh_001', 'b_00__clh_001', 'c_00__clh_001', 'c_00__clh_002', 'c_00__clh_003'],
    releaseDates: new Map([['title_a', { category: 'event_stories', order: 1, release_date: '2023-01-05' }], ['title_b', { category: 'event_stories', order: 2, release_date: '2024-02' }]]),
    historyRows: [],
    scopes: [],
    pass3BaseIncrement: 2,
    checkWarnings: { SHARED_EVIDENCE: 3 },
    overrides: { schema_version: 'kg-overrides-0.1.0', global_surfaces: [], hook_cluster_mode: 'strict', cautions: [], scene_entity_rules: [] },
    inputHashes: { 'data/graph/manifest.json': 'x' },
    publicDiff: null,
  };
};

const made = [];
const tmpDir = () => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-test-')); made.push(d); return d; };
test.after(() => { for (const d of made) fs.rmSync(d, { recursive: true, force: true }); });
const bake = (inputs) => {
  const dir = tmpDir();
  const p = path.join(dir, DB_NAME);
  const res = bakeGraph(inputs, p);
  const db = openDb(p, { readOnly: true });
  return { ...res, dir, p, db, all: (sql, ...a) => db.all(sql, ...a).map((r) => ({ ...r })), one: (sql, ...a) => ({ ...db.get(sql, ...a) }) };
};
const codes = (res) => res.errors.map((e) => e.code);

test('kg: 표별 행 수와 관계 기록 칸·주장한 사람·근거가 그대로 들어간다', () => {
  const r = bake(fakeInputs());
  assert.deepEqual(r.errors, []);
  assert.equal(r.counts.titles, 3);
  assert.equal(r.counts.scenes, 4);
  assert.equal(r.counts.scene_lines, 16);
  assert.equal(r.counts.relations, 5);
  assert.equal(r.counts.hooks, 5);
  assert.equal(r.counts.identities, 2);
  assert.equal(r.counts.open_hooks, 1);
  assert.equal(r.counts.excluded, 0);
  const rel = r.one("SELECT * FROM relations WHERE link_id = 'D1__001__001'");
  assert.equal(rel.subject_key, 'entity:char_가');
  assert.equal(rel.target_key, 'entity:char_나');
  assert.equal(rel.subject_name, '가나다');
  assert.equal(rel.relation_type, 'affiliation');
  assert.equal(rel.epistemic_status, 'established');
  assert.equal(rel.evidence_tier, 'EXTRACTED');
  assert.equal(rel.semantic_validated, 1);
  assert.equal(rel.search_hints, '["소속"]');
  assert.deepEqual(r.all("SELECT node_key, name FROM relation_claimants WHERE link_id = 'D1__001__001'"), [{ node_key: 'entity:char_가', name: '가나다' }]);
  assert.deepEqual(r.all("SELECT role, seq, scene_id, line_start, quote FROM evidence WHERE link_id = 'D1__001__001' AND role = 'supporting'"), [{ role: 'supporting', seq: 0, scene_id: 'a_00', line_start: 1, quote: LINES.a_00[0] }]);
  // 대안: alternative_candidates(없는 대상은 경고만), 근거는 evidence에 alternative로
  assert.deepEqual(r.all("SELECT alt_index, source, candidate_key, candidate_known FROM alternatives WHERE link_id = 'D1__001__001' ORDER BY alt_index"), [
    { alt_index: 1, source: 'pass3', candidate_key: 'entity:char_없음', candidate_known: 0 },
    { alt_index: 2, source: 'pass3', candidate_key: 'lines:a_00:2-2', candidate_known: 1 },
  ]);
  assert.ok(r.warnings.some((w) => w.code === 'ALT_UNKNOWN'));
  assert.equal(r.one("SELECT count(*) AS n FROM evidence WHERE link_id = 'D1__001__001' AND role = 'alternative'").n, 1);
  // B 기록 대안·근거·정체 이름
  assert.deepEqual(r.all("SELECT alt_index, source, candidate_key, candidate_known, name FROM alternatives WHERE link_id = 'B1__title_b__001'"), [{ alt_index: 1, source: 'record', candidate_key: 'entity:char_나', candidate_known: 1, name: '라마바' }]);
  assert.deepEqual(r.all("SELECT name, node_key, scope_title, first_release FROM names WHERE name_kind = 'identity_b'"), [{ name: '수상한 남자', node_key: 'entity:char_가', scope_title: 'title_b', first_release: '2024-02' }]);
  assert.equal(r.one("SELECT first_reveal_release AS f FROM identities WHERE link_id = 'B1__title_b__001'").f, '2024-02');
  // 원문 줄: 화자·갈래 선택지
  assert.deepEqual(r.one("SELECT speaker, branch_option FROM scene_lines WHERE scene_id = 'a_01' AND line_no = 3"), { speaker: '라마바', branch_option: '{"choice_line":3,"option_text":"단서"}' });
  assert.equal(r.one("SELECT branch_option FROM scene_lines WHERE scene_id = 'a_00' AND line_no = 4").branch_option, null);
  // meta
  assert.equal(r.one("SELECT value FROM meta WHERE key = 'schema_version'").value, 'kg-0.1.0');
  assert.equal(r.one("SELECT value FROM meta WHERE key = 'check_warnings'").value, '{"SHARED_EVIDENCE":3}');
  // Pass 1 이름 풀기: 출연 → participants, 이야기 범위 별칭
  const it = r.one("SELECT actor_key, resolved_by FROM p1_items WHERE item_id = 'a_00__eac_001'");
  assert.equal(it.actor_key, 'entity:char_가');
  assert.equal(it.resolved_by, '{"actor":"participants"}');
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'a_00__mnt_001'"), { node_key: 'entity:char_가', resolved_by: 'scoped_alias' });
  assert.equal(r.one("SELECT extra FROM p1_items WHERE item_id = 'a_00__clh_001'").extra, '{"keyword":"경비원"}');
  assert.equal(r.one("SELECT text FROM p1_items WHERE item_id = 'a_00__clh_001'").text, '경비원 — 경비원 설명');
  r.db.close();
});

test('kg: 이름만 있는 끝점 — unres는 그 이야기, 여러 이야기 메모는 한 범위, global_surfaces는 전체', () => {
  const r = bake(fakeInputs());
  assert.deepEqual(r.errors, []);
  assert.equal(r.one("SELECT subject_key AS k FROM relations WHERE link_id = 'D1__002__001'").k, 'surface:경비원@title_a');
  assert.equal(r.one("SELECT subject_key AS k FROM relations WHERE link_id = 'D1__002__002'").k, 'surface:경비원@title_b');
  assert.equal(r.one("SELECT scope_titles AS s FROM nodes WHERE node_key = 'surface:경비원@title_b'").s, '["title_b","title_c"]');
  assert.deepEqual(r.all("SELECT scope_title FROM names WHERE node_key = 'surface:경비원@title_b' ORDER BY scope_title").map((x) => x.scope_title), ['title_b', 'title_c']);
  // 주장한 사람 이름은 gen처럼(메모 장면의 이야기)
  assert.equal(r.one("SELECT node_key AS k FROM relation_claimants WHERE link_id = 'D1__002__001'").k, 'surface:tv소리@title_a');
  assert.equal(r.report.surfaces.unions.length, 1);
  assert.deepEqual(r.report.surfaces.unions[0].link_ids, ['D1__002__002']);
  assert.equal(r.report.surfaces.multi_title.find((x) => x.vk === '경비원').title_count, 3);
  r.db.close();
  const inp = fakeInputs();
  inp.overrides.global_surfaces = ['경비원'];
  const g = bake(inp);
  assert.deepEqual(g.errors, []);
  assert.deepEqual(g.all("SELECT DISTINCT subject_key AS k FROM relations WHERE link_id LIKE 'D1__002__%'"), [{ k: 'surface:경비원' }]);
  assert.deepEqual(g.one("SELECT scope, scope_titles FROM nodes WHERE node_key = 'surface:경비원'"), { scope: 'global', scope_titles: null });
  assert.equal(g.one("SELECT scope_title AS t FROM names WHERE node_key = 'surface:경비원'").t, '');
  g.db.close();
});

test('kg: 임시 대상, 늦은 합침 이름(merged_label), 사라진 ID가 기록에 남으면 오류', () => {
  const r = bake(fakeInputs());
  assert.equal(r.one("SELECT target_key AS k FROM identities WHERE link_id = 'B1__title_a__001'").k, 'prov:블랙박스@title_a');
  assert.deepEqual(r.one("SELECT kind, scope, scope_titles FROM nodes WHERE node_key = 'prov:블랙박스@title_a'"), { kind: 'provisional', scope: 'title', scope_titles: '["title_a"]' });
  assert.deepEqual(r.one("SELECT name_kind, scope_title FROM names WHERE node_key = 'prov:블랙박스@title_a'"), { name_kind: 'provisional', scope_title: 'title_a' });
  // 합쳐져 사라진 ID는 nodes에 없고 이름은 살아남은 대상으로
  assert.equal(r.one("SELECT count(*) AS n FROM nodes WHERE node_key IN ('entity:char_합침', 'entity:char_사라짐')").n, 0);
  assert.deepEqual(r.all("SELECT name, node_key, source FROM names WHERE name_kind = 'merged_label' ORDER BY name"), [
    { name: '사라진이름', node_key: 'entity:char_나', source: 'merge:char_사라짐' },
    { name: '옛가나다', node_key: 'entity:char_가', source: 'merge:char_합침' },
  ]);
  r.db.close();
  const inp = fakeInputs();
  inp.verified.D[0].target = [ent('char_합침', '옛가나다')];
  const bad = bake(inp);
  assert.ok(codes(bad).includes('MERGED_ID'));
  bad.db.close();
});

test('kg: 사슬 순번과 앞 기록 없음·다른 쌍·고리 오류', () => {
  const r = bake(fakeInputs());
  assert.deepEqual(r.all("SELECT link_id, chain_id, chain_seq FROM relations WHERE link_id LIKE 'D1__001__%' ORDER BY link_id"), [
    { link_id: 'D1__001__001', chain_id: 'D1__001__001', chain_seq: 0 },
    { link_id: 'D1__001__002', chain_id: 'D1__001__001', chain_seq: 1 },
    { link_id: 'D1__001__003', chain_id: 'D1__001__001', chain_seq: 2 },
  ]);
  assert.equal(r.one("SELECT chain_id FROM relations WHERE link_id = 'D1__002__001'").chain_id, null);
  assert.deepEqual(r.all('SELECT link_id, prev_link_id FROM relation_prev ORDER BY link_id'), [{ link_id: 'D1__001__002', prev_link_id: 'D1__001__001' }, { link_id: 'D1__001__003', prev_link_id: 'D1__001__002' }]);
  r.db.close();
  const missing = fakeInputs();
  missing.verified.D[2].prev_link_ids = ['D1__001__099'];
  const a = bake(missing);
  assert.ok(a.errors.some((e) => e.code === 'CHAIN' && e.msg.includes('살아 있는 기록이 아니다')));
  const otherPair = fakeInputs();
  otherPair.verified.D[3].prev_link_ids = ['D1__001__001'];
  const b = bake(otherPair);
  assert.ok(b.errors.some((e) => e.code === 'CHAIN' && e.msg.includes('pair_key가 다르다')));
  const cycle = fakeInputs();
  cycle.verified.D[0].prev_link_ids = ['D1__001__003'];
  const c = bake(cycle);
  assert.ok(c.errors.some((e) => e.code === 'CHAIN' && e.msg.includes('고리')));
  for (const x of [a, b, c]) x.db.close();
});

test('kg: 철회 ID·split_pending·수 불일치·확정본 해시 불일치는 오류', () => {
  const ret = fakeInputs();
  ret.verified.retracted.push('D1__001__003');
  const a = bake(ret);
  assert.ok(codes(a).includes('RETRACTED'));
  const sp = fakeInputs();
  sp.verified.C[0].pass3_status = 'split_pending';
  const b = bake(sp);
  assert.ok(codes(b).includes('SPLIT_PENDING'));
  const dup = fakeInputs();
  dup.verified.B.push(structuredClone(dup.verified.B[0]));
  const c = bake(dup);
  assert.ok(codes(c).includes('COUNT'));
  const hash = fakeInputs();
  hash.pass3FileHashes['verified_D_relations.json'] = 'h2';
  const d = bake(hash);
  assert.ok(codes(d).includes('PASS3_HASH'));
  for (const x of [a, b, c, d]) x.db.close();
});

test('kg: 인용이 원문과 다르면 quote_mismatch, 안 다룬 증분의 바뀐 장면 근거는 needs_revalidation', () => {
  const inp = fakeInputs();
  inp.verified.D[3].supporting_evidence = [{ ...q('a_00', 3), quote: '원문에 없는 글귀입니다' }];
  inp.scopes = [
    { increment_id: 'inc_002', new_titles: [], changed_scenes: [{ scene_id: 'a_00' }], deleted_scenes: [] },
    { increment_id: 'inc_003', new_titles: [], changed_scenes: [{ scene_id: 'c_00' }], deleted_scenes: [] },
  ];
  const r = bake(inp);
  // inc_002(Pass 3이 다룬 증분)의 바뀐 장면 a_00은 빼지 않는다. inc_003의 c_00을 근거로 쓴 기록만 뺀다
  assert.deepEqual(r.all('SELECT kind, link_id, reason FROM excluded ORDER BY kind, link_id'), [
    { kind: 'D', link_id: 'D1__001__002', reason: 'needs_revalidation' },
    { kind: 'D', link_id: 'D1__002__001', reason: 'quote_mismatch' },
    { kind: 'D', link_id: 'D1__002__002', reason: 'needs_revalidation' },
  ]);
  assert.equal(r.counts.relations, 2);
  assert.equal(r.report.excluded.length, 3);
  // 뺀 기록을 앞 기록으로 가리키는 기록은 사슬 오류(수 검사는 맞는다)
  assert.deepEqual(codes(r), ['CHAIN']);
  assert.match(r.errors[0].msg, /D1__001__003.*제외된 기록/);
  r.db.close();
});

test('kg: 장면 범위 규칙 — 이야기 통째, 장면 범위, 나눔 장면 줄 앞뒤, 줄 없는 출연은 두 대상', () => {
  const inp = fakeInputs();
  inp.overrides.scene_entity_rules = [{ id: 'father', from: 'entity:char_가', to: 'entity:char2_구가', titles: ['title_c'], scene_range: [{ title_id: 'title_a', from: 'a_00', to: 'a_00' }], split_scenes: [{ scene_id: 'b_00', line: 3 }] }];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  const app = (item) => r.all('SELECT node_key, resolved_by FROM appearances WHERE item_id = ? ORDER BY node_key', item);
  assert.deepEqual(app('c_00__pis_001'), [{ node_key: 'entity:char2_구가', resolved_by: 'entity_id+scene_rule' }]);
  assert.deepEqual(app('a_00__pis_001'), [{ node_key: 'entity:char2_구가', resolved_by: 'entity_id+scene_rule' }]);
  assert.deepEqual(app('a_01__pis_001'), [{ node_key: 'entity:char_가', resolved_by: 'entity_id' }]);
  assert.deepEqual(app('b_00__pis_001'), [{ node_key: 'entity:char2_구가', resolved_by: 'scene_rule_both' }, { node_key: 'entity:char_가', resolved_by: 'scene_rule_both' }]);
  assert.equal(r.one("SELECT actor_key AS k FROM p1_items WHERE item_id = 'b_00__eac_001'").k, 'entity:char2_구가'); // L1 < L3
  assert.equal(r.one("SELECT actor_key AS k FROM p1_items WHERE item_id = 'b_00__eac_002'").k, 'entity:char_가'); // L4 ≥ L3
  // 규칙은 확정본 기록에는 입히지 않는다
  assert.equal(r.one("SELECT subject_key AS k FROM relations WHERE link_id = 'D1__001__001'").k, 'entity:char_가');
  assert.deepEqual(r.all("SELECT name, scope_title FROM names WHERE name_kind = 'scene_rule' ORDER BY scope_title"), [
    { name: '가나다', scope_title: 'title_a' }, { name: '가나다', scope_title: 'title_b' }, { name: '가나다', scope_title: 'title_c' },
  ]);
  assert.equal(r.report.scene_rules.stats.appearances_both, 2);
  r.db.close();
  const bad = fakeInputs();
  bad.overrides.scene_entity_rules = [{ id: 'x', from: 'entity:char_없음', to: 'entity:char2_구가', titles: ['title_z'] }];
  bad.overrides.cautions = [{ node_key: 'entity:char_없음', text: '주의' }];
  const b = bake(bad);
  assert.equal(b.errors.filter((e) => e.code === 'OVERRIDES').length, 3);
  b.db.close();
});

test('kg: 장면 범위 규칙은 늦은 합침보다 먼저 — 합쳐질 ID 표기·A-2 별칭·b_identity는 규칙에 안 걸린다', () => {
  const inp = fakeInputs();
  inp.overrides.scene_entity_rules = [{ id: 'father', from: 'entity:char_가', to: 'entity:char2_구가', scene_range: [{ title_id: 'title_a', from: 'a_00', to: 'a_00' }], split_scenes: [{ scene_id: 'b_00', line: 3 }] }];
  const a00 = inp.byTitle.get('title_a').scenes[0];
  a00.participants.present_in_scene.push(pis('a_00', 3, '옛가나다', 'char_합침'));
  a00.events_and_claims.push(eac('a_00', 2, 2, '옛가나다'));
  const b00 = inp.byTitle.get('title_b').scenes[0];
  b00.participants.present_in_scene.push(pis('b_00', 2, '옛가나다', 'char_합침'));
  b00.events_and_claims.push(eac('b_00', 3, 2, '수상한 남자'));
  inp.a2 = [{ item_id: 'a_00__mnt_001', surface: '옛이름', scene_id: 'a_00', title_id: 'title_a', link_id: 'A2__001__001', link_type: 'alias', verdict: '별칭', confidence: '유력한 해석', target: { ref: 'entity', entity_id: 'char_합침', name: '옛가나다', entity_type: 'character' }, decided_by: 'judge' }];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  const app = (item) => r.all('SELECT node_key, resolved_by FROM appearances WHERE item_id = ? ORDER BY node_key', item);
  // 범위 장면: 합쳐질 ID(한슨 꼴)로 적힌 표기는 살아남는 대상, from ID 표기는 to
  assert.deepEqual(app('a_00__pis_003'), [{ node_key: 'entity:char_가', resolved_by: 'entity_id' }]);
  assert.deepEqual(app('a_00__pis_001'), [{ node_key: 'entity:char2_구가', resolved_by: 'entity_id+scene_rule' }]);
  assert.equal(r.one("SELECT actor_key AS k FROM p1_items WHERE item_id = 'a_00__eac_002'").k, 'entity:char_가');
  // 나눔 장면: 줄 없는 출연이 합쳐질 ID면 한 행
  assert.deepEqual(app('b_00__pis_002'), [{ node_key: 'entity:char_가', resolved_by: 'entity_id' }]);
  assert.equal(app('b_00__pis_001').length, 2);
  // b_identity로 푼 키는 규칙에 안 걸린다(L2 < L3이어도)
  assert.deepEqual(r.one("SELECT actor_key, resolved_by FROM p1_items WHERE item_id = 'b_00__eac_003'"), { actor_key: 'entity:char_가', resolved_by: '{"actor":"b_identity"}' });
  // A-2 별칭 대상이 합쳐질 ID면 규칙에 안 걸린다
  assert.deepEqual(r.all("SELECT node_key, scope_title FROM names WHERE name = '옛이름'"), [{ node_key: 'entity:char_가', scope_title: 'title_a' }]);
  assert.equal(r.report.scene_rules.stats.alias_a2_changed, 0);
  r.db.close();
});

test('kg: 공개일 범위는 대안 근거를 빼고, 대안 대상 키는 합침까지 푼다', () => {
  const inp = fakeInputs();
  inp.verified.alternatives.push({ link_id: 'C1__001__001', kind: 'C', layer: 'GPT', source: 'P3_C__009', candidates: [{ candidate_ref: 'entity:char_사라짐', line_refs: [q('c_00', 2)] }] });
  const r = bake(inp);
  // B1__title_b__001: 대안 근거(c_00, 공개일 없음)는 셈에서 빠진다
  assert.deepEqual(r.one("SELECT release_min, release_max, release_missing FROM identities WHERE link_id = 'B1__title_b__001'"), { release_min: '2023-01-05', release_max: '2024-02', release_missing: 0 });
  assert.equal(r.one("SELECT release_missing AS n FROM hooks WHERE link_id = 'C1__001__001'").n, 0);
  assert.deepEqual(r.one("SELECT candidate_key, candidate_known, name FROM alternatives WHERE link_id = 'C1__001__001'"), { candidate_key: 'entity:char_나', candidate_known: 1, name: '라마바' });
  assert.equal(r.warnings.filter((w) => w.code === 'ALT_UNKNOWN').length, 1); // char_없음만
  r.db.close();
});

test('kg: knownKeys()와 차이는 가리키는 기록이 있을 때만 경고, 없으면 알림', () => {
  const base = bake(fakeInputs());
  const keys = base.all('SELECT node_key FROM nodes').map((x) => x.node_key).filter((k) => /^(entity|term):/.test(k));
  base.db.close();
  const quiet = fakeInputs();
  quiet.externalKnownKeys = [...keys, 'entity:char_딴것'];
  const a = bake(quiet);
  assert.ok(!a.warnings.some((w) => w.code === 'KNOWN_KEYS_DIFF'));
  assert.equal(a.report.notes.length, 1);
  const loud = fakeInputs();
  loud.externalKnownKeys = [...keys, 'entity:char_없음'];
  const b = bake(loud);
  assert.ok(b.warnings.some((w) => w.code === 'KNOWN_KEYS_DIFF' && w.msg.includes('entity:char_없음')));
  for (const x of [a, b]) x.db.close();
});

test('kg: 이야기별 반영 단계 네 값', () => {
  const inp = fakeInputs();
  inp.corpus.titles.push({ title_id: 'title_d', category: 'treasure_story', title: '이야기 D', scene_ids: ['d_00'] });
  inp.corpus.scenes.set('d_00', { scene_id: 'd_00', title_id: 'title_d', sub_title: null, source_sha256: 'sha-d', route: null, mgt: {}, lines: ['', '가나다: 아직 없는 이야기'] });
  inp.pass2DMemoIds = inp.pass2DMemoIds.filter((x) => x !== 'c_00__rln_001'); // title_c: D에 없는 메모 → pass1
  inp.scopes = [{ increment_id: 'inc_003', new_titles: ['title_b'], changed_scenes: [], deleted_scenes: [] }]; // title_b: pass2
  const r = bake(inp);
  assert.deepEqual(r.all('SELECT title_id, graph_level FROM titles ORDER BY title_order'), [
    { title_id: 'title_a', graph_level: 'pass3' }, { title_id: 'title_b', graph_level: 'pass2' }, { title_id: 'title_c', graph_level: 'pass1' }, { title_id: 'title_d', graph_level: 'none' },
  ]);
  r.db.close();
});

test('kg: 단서 묶음 네 방식이 서로 다르게 나온다', () => {
  const r = bake(fakeInputs());
  const m = r.report.hook_clusters.modes;
  assert.deepEqual(Object.fromEntries(Object.entries(m).map(([k, v]) => [k, [v.clusters, v.largest]])), { strict: [4, 2], with_pending: [3, 3], with_overlap: [3, 4], loose: [2, 4] });
  assert.equal(m.strict.ends, 7);
  // 표에는 strict: 다른 대상 연결은 잇지 않는다
  const id = (k) => r.one('SELECT cluster_id AS c FROM hook_ends WHERE end_key = ?', k).c;
  assert.equal(id('item:a_00__clh_001'), id('item:a_01__clh_001'));
  assert.notEqual(id('item:a_00__clh_001'), id('item:c_00__clh_002'));
  assert.deepEqual(r.all("SELECT item_id, how FROM hook_end_items WHERE end_key = 'lines:b_00:4-5' ORDER BY how"), [{ item_id: 'b_00__eac_002', how: 'overlap' }, { item_id: 'b_00__clh_001', how: 'partial' }]);
  // 공개 순서: 공개일 있는 것 먼저(title_a 2023 → title_b 2024-02), 없는 것(title_c) 뒤
  assert.deepEqual(r.all("SELECT end_key, cluster_seq FROM hook_ends WHERE cluster_id = (SELECT cluster_id FROM hook_ends WHERE end_key = 'item:b_00__clh_001') ORDER BY cluster_seq"), [
    { end_key: 'item:b_00__clh_001', cluster_seq: 0 }, { end_key: 'item:c_00__clh_002', cluster_seq: 1 },
  ]);
  assert.equal(r.one("SELECT count(*) AS n FROM hook_clusters").n, 4);
  r.db.close();
  const inp = fakeInputs();
  inp.overrides.hook_cluster_mode = 'loose';
  const l = bake(inp);
  assert.equal(l.one('SELECT count(*) AS n FROM hook_clusters').n, 2);
  assert.equal(l.one("SELECT value FROM meta WHERE key = 'hook_cluster_mode'").value, 'loose');
  l.db.close();
});

test('kg: 공개일 칸 — 가장 이른·늦은, 없는 것 셈, YYYY-MM', () => {
  const r = bake(fakeInputs());
  assert.deepEqual(r.one("SELECT release_min, release_max, release_missing FROM relations WHERE link_id = 'D1__001__002'"), { release_min: '2023-01-05', release_max: '2024-02', release_missing: 1 });
  assert.deepEqual(r.one("SELECT release_min, release_max, release_missing FROM relations WHERE link_id = 'D1__001__001'"), { release_min: '2023-01-05', release_max: '2023-01-05', release_missing: 0 });
  assert.equal(r.one("SELECT release_date FROM scenes WHERE scene_id = 'b_00'").release_date, '2024-02');
  assert.equal(r.one("SELECT release_date FROM scenes WHERE scene_id = 'c_00'").release_date, null);
  r.db.close();
});

test('kg: 확정 뒤 두 공개일이 모두 채워진 단서는 단서·공개 역할 순으로 다시 비교한다', () => {
  const inp = fakeInputs();
  const [, link, missing] = inp.verified.C;
  const unknown = Object.freeze({ result: '공개 시점 없음', basis: 'release_dates.csv에 없음: title_b' });
  link.release_order = unknown;
  missing.release_order = { result: '공개 시점 없음', basis: 'release_dates.csv에 없음: title_c' };
  for (const [clue, reveal, result, basis] of [
    ['subject', 'target', '단서 먼저', 'date 2023-01-05 / 2024-02'],
    ['target', 'subject', '공개 먼저', 'date 2024-02 / 2023-01-05'],
  ]) {
    link.roles = { clue, reveal };
    const r = bake(inp);
    const order = (id) => r.one('SELECT release_result AS result, release_basis AS basis FROM hooks WHERE link_id = ?', id);
    assert.deepEqual(order(link.link_id), { result, basis });
    assert.deepEqual(order(missing.link_id), missing.release_order);
    assert.deepEqual(link.release_order, unknown);
    r.db.close();
  }
});

test('kg: FTS — 세 글자 이상 한글 글귀가 fts_lines·fts_items에서 찾아진다', () => {
  const r = bake(fakeInputs());
  const hit = r.all("SELECT l.scene_id, l.line_no FROM fts_lines f JOIN scene_lines l ON l.line_id = f.rowid WHERE fts_lines MATCH '\"소속을\"'");
  assert.deepEqual(hit, [{ scene_id: 'a_00', line_no: 1 }]);
  assert.ok(r.all("SELECT kind, ref_id FROM fts_items WHERE fts_items MATCH '\"소속을 확인\"'").some((x) => x.kind === 'relation' && x.ref_id === 'D1__001__001'));
  assert.deepEqual(r.all("SELECT kind, ref_id FROM fts_items WHERE fts_items MATCH '\"수수께끼의 답\"'"), [{ kind: 'open_hook', ref_id: 'c_00__clh_003' }]);
  assert.ok(r.all("SELECT kind FROM fts_items WHERE fts_items MATCH '\"장면 요약\"'").every((x) => x.kind === 'scene_summary'));
  r.db.close();
});

test('kg: 같은 입력이면 같은 내용 해시, 입력 한 글자가 바뀌면 다르다', () => {
  const a = bake(fakeInputs());
  const b = bake(fakeInputs());
  assert.equal(a.contentHash, b.contentHash);
  assert.equal(contentHashOf(a.p), a.contentHash);
  const inp = fakeInputs();
  inp.corpus.scenes.get('a_00').lines[4] = '나레이션 줄입니까';
  const c = bake(inp);
  assert.notEqual(c.contentHash, a.contentHash);
  for (const x of [a, b, c]) x.db.close();
});

test('kg: scoped_aliases 표(kg-pack-1.4)는 해시·행 수에 들고, 이 표가 없던 그래프는 표 없이 그대로 잰다', () => {
  const a = bake(fakeInputs());
  // '별명'(사용자 별칭, title_a에서만 → 가나다). 원문에는 없다
  assert.deepEqual(a.all('SELECT * FROM scoped_aliases'), [{ name_key: '별명', name: '별명', node_key: 'entity:char_가', has_user: 1, has_a2: 0, alias_titles: 1, text_titles: 0, both_titles: 0 }]);
  assert.equal(a.counts.scoped_aliases, 1);
  assert.equal(tableCountsOf(a.p).scoped_aliases, 1);
  assert.equal(a.report.scoped_aliases.rows, 1);
  assert.match(reportMarkdown({ ...a.report, generated_at: 'x', elapsed_sec: 0, file_bytes: 0, twice: false, gates: [], inputs: {}, errors: [], warnings: [] }), /이야기 한정 이름 표\(scoped_aliases\): 1행/);
  a.db.close();
  const old = path.join(tmpDir(), DB_NAME);
  fs.copyFileSync(a.p, old);
  const w = openDb(old);
  w.exec('DROP TABLE scoped_aliases');
  w.close();
  const h = createHash('sha256');
  const r = openDb(old, { readOnly: true });
  for (const t of Object.keys(HASH_ORDER).filter((x) => x !== 'scoped_aliases').sort()) {
    h.update(`#${t}\n`);
    for (const row of r.iterate(`SELECT * FROM ${t} ORDER BY ${HASH_ORDER[t]}`)) h.update(`${JSON.stringify(Object.values(row))}\n`);
  }
  r.close();
  assert.equal(contentHashOf(old), h.digest('hex'));
  assert.equal('scoped_aliases' in tableCountsOf(old), false);
  assert.notEqual(contentHashOf(old), contentHashOf(a.p));
});

test('kg: write는 오류 있는 보고서면 거절하고, 통과하면 갈아 끼우고 manifest.json을 쓴다', () => {
  const kgDir = tmpDir();
  const buildDir = path.join(kgDir, 'build');
  fs.mkdirSync(buildDir);
  const built = path.join(buildDir, DB_NAME);
  const res = bakeGraph(fakeInputs(), built);
  const report = { content_hash: res.contentHash, errors: [{ code: 'X', msg: '오류' }], gates: [], inputs: { a: 'b' } };
  fs.writeFileSync(path.join(buildDir, 'report.json'), JSON.stringify(report));
  assert.throws(() => writeGraph({ kgDir }), /오류 1건/);
  fs.writeFileSync(path.join(buildDir, 'report.json'), JSON.stringify({ ...report, content_hash: 'other', errors: [] }));
  assert.throws(() => writeGraph({ kgDir }), /내용 해시/);
  fs.writeFileSync(path.join(buildDir, 'report.json'), JSON.stringify({ ...report, errors: [], gates: ['build 오류 0'] }));
  const man = writeGraph({ kgDir, now: new Date('2026-12-11T00:00:00Z') });
  assert.ok(fs.existsSync(path.join(kgDir, DB_NAME)));
  assert.ok(!fs.existsSync(built));
  const saved = JSON.parse(fs.readFileSync(path.join(kgDir, 'manifest.json'), 'utf8'));
  assert.deepEqual(saved, man);
  assert.equal(saved.content_hash, res.contentHash);
  assert.equal(saved.generated_at, '2026-12-11T00:00:00.000Z');
  assert.equal(saved.counts.relations, 5);
  assert.deepEqual(saved.gates, ['build 오류 0']);
  // check: 맞으면 오류 0, 입력이 바뀌면 경고
  const ok = checkGraph({ kgDir, currentInputs: { 'data/graph/manifest.json': 'x' } });
  assert.deepEqual(ok.errors, []);
  assert.deepEqual(ok.warnings, []);
  const stale = checkGraph({ kgDir, currentInputs: { 'data/graph/manifest.json': 'y' } });
  assert.equal(stale.warnings[0].code, 'STALE');
});

test('kg: 반영 검사 보고서의 경고 표를 옮긴다', () => {
  const md = '# 검사\n\n## 오류\n\n| 코드 | 수 |\n|---|---|\n\n## 경고\n\n| 코드 | 수 |\n|---|---|\n| SHARED_EVIDENCE | 999 |\n| CHAIN_ORDER | 267 |\n\n- [CHAIN_ORDER] x\n';
  assert.deepEqual(parseCheckWarnings(md), { SHARED_EVIDENCE: 999, CHAIN_ORDER: 267 });
});

// ---------------------------------------------------------------------------
// 다시 굽기 1(GRAPH_RAG_PASS4_REBAKE1): 확정본 manifest 읽기·대체된 번호·손 연결

const relPaths = (files) => files.map((f) => path.relative(ROOT_DIR, f.path).split(path.sep).join('/'));

test('kg: 확정본 manifest의 증분 번호·검사 보고서·대체 목록으로 입력 목록을 정한다', () => {
  const old = pass3Settings({ files: { 'verified_D_relations.json': 'h' } });
  assert.equal(old.baseIncrement, PASS3_BASE_INCREMENT_NO);
  assert.equal(path.relative(ROOT_DIR, old.checkReport).split(path.sep).join('/'), 'data/graph/pass3/main/reflect/check_report.md');
  assert.equal(old.hasSuperseded, false);
  const inc = pass3Settings({ increment_no: 3, check_report: 'data/graph/pass3/inc3/reflect/check_report.md', files: { 'superseded_links.json': 'h' } });
  assert.equal(inc.baseIncrement, 3);
  assert.equal(path.relative(ROOT_DIR, inc.checkReport).split(path.sep).join('/'), 'data/graph/pass3/inc3/reflect/check_report.md');
  assert.equal(inc.hasSuperseded, true);
  assert.throws(() => pass3Settings({ check_report: '../밖/check_report.md' }), /저장소 밖/);
  assert.throws(() => pass3Settings({ check_report: '/tmp/check_report.md' }), /저장소 밖/);
  // 입력 목록: 칸이 없으면 예전 목록 그대로, 있으면 검사 보고서 경로가 바뀌고 대체 목록이 붙는다
  const a = relPaths(inputFiles({ files: {} }));
  assert.ok(a.includes('data/graph/pass3/main/reflect/check_report.md'));
  assert.ok(!a.includes('data/graph/pass3/merged/superseded_links.json'));
  assert.equal(a.length, 23);
  const b = relPaths(inputFiles({ increment_no: 3, check_report: 'data/graph/pass3/inc3/reflect/check_report.md', files: { 'superseded_links.json': 'h' } }));
  assert.ok(b.includes('data/graph/pass3/inc3/reflect/check_report.md'));
  assert.ok(!b.includes('data/graph/pass3/main/reflect/check_report.md'));
  assert.ok(b.includes('data/graph/pass3/merged/superseded_links.json'));
  assert.equal(b.length, 24);
  const c = relPaths(inputFiles({ increment_no: 3, files: {} }));
  assert.ok(c.includes('data/graph/pass3/main/reflect/check_report.md') && !c.includes('data/graph/pass3/merged/superseded_links.json'));
});

test('kg: check는 입력 목록에 새로 붙은 파일도 STALE로 낸다', () => {
  const kgDir = tmpDir();
  const buildDir = path.join(kgDir, 'build');
  fs.mkdirSync(buildDir);
  const res = bakeGraph(fakeInputs(), path.join(buildDir, DB_NAME));
  fs.writeFileSync(path.join(buildDir, 'report.json'), JSON.stringify({ content_hash: res.contentHash, errors: [], gates: [], inputs: {} }));
  writeGraph({ kgDir });
  const stale = checkGraph({ kgDir, currentInputs: { 'data/graph/manifest.json': 'x', 'data/graph/pass3/merged/superseded_links.json': 's' } });
  assert.equal(stale.warnings.length, 1);
  assert.match(stale.warnings[0].msg, /superseded_links\.json/);
});

test('kg: 대체된 번호가 살아 있거나 앞 기록이면 SUPERSEDED', () => {
  const inp = fakeInputs();
  inp.verified.superseded = ['D1__000__001', 'C1__001__004'];
  inp.verified.D[2].prev_link_ids = ['D1__001__002', 'D1__000__001'];
  const r = bake(inp);
  const sup = r.errors.filter((e) => e.code === 'SUPERSEDED');
  assert.equal(sup.length, 2);
  assert.ok(sup.some((e) => e.msg.includes('D1__001__003') && e.msg.includes('D1__000__001')));
  assert.ok(sup.some((e) => e.msg.includes('C1__001__004')));
  r.db.close();
  const ok = fakeInputs();
  ok.verified.superseded = ['D1__000__001'];
  const o = bake(ok);
  assert.deepEqual(o.errors, []);
  o.db.close();
});

test('kg: 지난 굽기와 행 수 견주기·반영 단계 기대값은 확정본 증분 번호를 따른다', () => {
  const base = bake(fakeInputs());
  assert.equal(base.report.prev_count_diffs, null);
  assert.equal(base.report.graph_levels.matches_expectation, true);
  base.db.close();
  const inp = fakeInputs();
  inp.prevCounts = { ...base.counts, relations: 4, names: base.counts.names + 2 };
  inp.scopes = [{ increment_id: 'inc_003', new_titles: ['title_b'], changed_scenes: [], deleted_scenes: [] }];
  const r = bake(inp);
  assert.deepEqual(r.report.prev_count_diffs, [{ table: 'names', prev: base.counts.names + 2, now: base.counts.names, diff: -2 }, { table: 'relations', prev: 4, now: 5, diff: 1 }]);
  // title_b는 확정본 뒤 증분의 새 이야기라 pass3이 아니어도 기대값과 같다
  assert.equal(r.one("SELECT graph_level FROM titles WHERE title_id = 'title_b'").graph_level, 'pass2');
  assert.equal(r.report.graph_levels.matches_expectation, true);
  assert.deepEqual(r.report.graph_levels.pending_titles, ['title_b']);
  r.db.close();
  inp.pass3BaseIncrement = 3; // 확정본이 inc_003까지 다뤘으면 예외가 없다
  const s = bake(inp);
  assert.equal(s.one("SELECT graph_level FROM titles WHERE title_id = 'title_b'").graph_level, 'pass3');
  assert.deepEqual(s.report.graph_levels.pending_titles, []);
  s.db.close();
  const md = reportMarkdown({ ...r.report, generated_at: 't', elapsed_sec: 0, file_bytes: 0, table_bytes: null, twice: false, twice_same: null, gates: [], inputs: {}, errors: [], warnings: [] });
  assert.match(md, /지난 굽기와 다른 것/);
  assert.match(md, /\| relations \| 4 \| 5 \| \+1 \|/);
});

/** b_00에 이름표 '수상한 남자'(entity_id 없음) 언급과 그 표기를 char_가로 본 A-2 판정을 더한다 */
const withGirl = () => {
  const inp = fakeInputs();
  const b00 = inp.byTitle.get('title_b').scenes[0];
  b00.participants.mentioned_only.push({ item_id: 'b_00__mnt_001', surface_text: '수상한 남자', entity_id: null, entity_type: 'character', line_start: 2, line_end: 2, quote: LINES.b_00[1], chronology_type: 'present', in_branch_option: null });
  inp.a2 = [{ item_id: 'b_00__mnt_001', surface: '수상한 남자', scene_id: 'b_00', title_id: 'title_b', link_id: 'A2__002__001', link_type: 'alias', verdict: '별칭', confidence: '유력한 해석', target: ent('char_가', '가나다'), decided_by: 'judge' }];
  return inp;
};

test('kg: A-2 판단 보류는 후보가 적혀 있어도 잇지 않는다. 본이름과 같은 표기와 손 규칙만 잇는다', () => {
  const hold = (surface) => {
    const inp = withGirl();
    inp.byTitle.get('title_b').scenes[0].participants.mentioned_only[0].surface_text = surface;
    Object.assign(inp.a2[0], { surface, link_type: 'unresolved', verdict: '판단 보류', confidence: '판단 보류' });
    return inp;
  };
  const row = (inp) => { const r = bake(inp); assert.deepEqual(r.errors, []); const x = r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'b_00__mnt_001'"); r.db.close(); return x; };
  assert.deepEqual(row(hold('노래하는 사람')), { node_key: null, resolved_by: 'a2_hold' });
  // 이 이야기에 나온 대상의 다른 이름(등록부 표기)은 막고, 본이름은 잇는다
  const other = hold('가나');
  other.registry.get('char_가').surface_labels.push('가나');
  assert.deepEqual(row(other), { node_key: null, resolved_by: 'a2_hold' });
  const own = hold('가나다');
  own.byTitle.get('title_b').scenes[0].participants.present_in_scene[0].speaker_label = '가나씨';
  assert.deepEqual(row(own), { node_key: 'entity:char_가', resolved_by: 'title_unique' });
  const linked = hold('노래하는 사람');
  linked.overrides.label_links = [{ id: 'singer', surface: '노래하는 사람', scenes: ['b_00'], to: 'entity:char_나', note: '시험' }];
  assert.deepEqual(row(linked), { node_key: 'entity:char_나', resolved_by: 'label_link' });
});

test('kg: label_links — 장면 안 이름표를 A-2·B 정체보다 먼저 대상에 잇고, 장면 범위 규칙은 입히지 않는다', () => {
  const before = bake(withGirl());
  assert.deepEqual(before.errors, []);
  assert.deepEqual(before.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'b_00__mnt_001'"), { node_key: 'entity:char_가', resolved_by: 'a2' });
  assert.equal(before.all("SELECT * FROM names WHERE name = '수상한 남자' AND name_kind = 'alias_a2'").length, 1);
  before.db.close();
  const inp = withGirl();
  inp.overrides.label_links = [{ id: 'girl', surface: '수상한  남자', scenes: ['b_00'], to: 'entity:char_나', note: '시험' }];
  inp.overrides.scene_entity_rules = [{ id: 'father', from: 'entity:char_나', to: 'entity:char2_구가', titles: ['title_b'] }];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  // 등장 행(A-2보다 먼저)·Pass 1 칸(B 정체보다 먼저). 장면 범위 규칙(char_나 → 구가)은 입히지 않는다
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'b_00__mnt_001'"), { node_key: 'entity:char_나', resolved_by: 'label_link' });
  assert.deepEqual(r.one("SELECT actor_key, resolved_by FROM p1_items WHERE item_id = 'b_00__dsp_001'"), { actor_key: 'entity:char_나', resolved_by: '{"actor":"label_link","target":"participants"}' });
  // 이름 표: 그 장면의 A-2 별칭은 빠지고 사용자 별칭 한 줄
  assert.equal(r.all("SELECT * FROM names WHERE name = '수상한 남자' AND name_kind = 'alias_a2'").length, 0);
  assert.deepEqual(r.all("SELECT name, node_key, scope_title, first_release, source FROM names WHERE name_kind = 'alias_user' AND source = 'girl'"), [{ name: '수상한  남자', node_key: 'entity:char_나', scope_title: 'title_b', first_release: null, source: 'girl' }]);
  // B 정체 이름(identity_b)은 확정본 값이라 그대로
  assert.equal(r.all("SELECT * FROM names WHERE name = '수상한 남자' AND name_kind = 'identity_b'").length, 1);
  const h = r.report.hand_links.rules[0];
  assert.deepEqual([h.id, h.kind, h.appearances, h.p1_fields, h.a2_dropped, h.names], ['girl', 'label_links', 1, 1, 1, 1]);
  r.db.close();
});

test('kg: label_links 오류 — entity_id 있는 이름표, 안 쓰인 규칙, 없는 대상·장면, 겹치는 규칙, 겹치는 id', () => {
  const run = (links, extra = {}) => { const inp = withGirl(); inp.overrides.label_links = links; Object.assign(inp.overrides, extra); const r = bake(inp); r.db.close(); return r.errors.filter((e) => e.code === 'OVERRIDES').map((e) => e.msg); };
  assert.ok(run([{ id: 'x', surface: '가나다', scenes: ['a_00'], to: 'entity:char_나' }]).some((m) => m.includes('entity_id')));
  assert.ok(run([{ id: 'x', surface: '없는이름', scenes: ['a_00'], to: 'entity:char_가' }]).some((m) => m.includes('맞는 자리가 하나도 없다')));
  assert.ok(run([{ id: 'x', surface: '수상한 남자', scenes: ['b_00'], to: 'entity:char_없음' }]).some((m) => m.includes('to 대상이 없다')));
  assert.ok(run([{ id: 'x', surface: '수상한 남자', scenes: ['z_00'], to: 'entity:char_나' }]).some((m) => m.includes('장면이 없다')));
  assert.ok(run([{ id: 'x', surface: '수상한 남자', scenes: ['b_00'], to: 'entity:char_나' }, { id: 'y', surface: '수상한남자', scenes: ['b_00'], to: 'entity:char_가' }]).some((m) => m.includes('다른 대상')));
  assert.ok(run([{ id: 'x', surface: '수상한 남자', scenes: ['b_00'], to: 'entity:char_나' }], { scoped_names: [{ id: 'x', surface: '별칭', titles: ['title_a'], to: 'entity:char_가' }] }).some((m) => m.includes('id가 겹친다')));
});

test('kg: surface_links — 이름만 있는 끝점·주장한 사람을 대상에 잇고 표면 대상이 사라진다', () => {
  const inp = fakeInputs();
  inp.overrides.surface_links = [
    { id: 'guard', surface: '경비원', titles: ['title_b', 'title_c'], to: 'entity:char_나', note: '시험' },
    { id: 'tv', surface: 'TV 소리', titles: ['title_a'], to: 'entity:char_가', note: '시험' },
  ];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  // 키만 바뀌고 이름·pair_key는 확정본 값 그대로
  assert.deepEqual(r.one("SELECT subject_key, subject_name, pair_key FROM relations WHERE link_id = 'D1__002__002'"), { subject_key: 'entity:char_나', subject_name: '경비원', pair_key: 'entity:char_나 || gen:경비원' });
  assert.equal(r.one("SELECT subject_key AS k FROM relations WHERE link_id = 'D1__002__001'").k, 'surface:경비원@title_a');
  assert.deepEqual(r.one("SELECT node_key, name FROM relation_claimants WHERE link_id = 'D1__002__001'"), { node_key: 'entity:char_가', name: 'TV 소리' });
  assert.equal(r.one("SELECT count(*) AS n FROM nodes WHERE node_key IN ('surface:경비원@title_b', 'surface:tv소리@title_a')").n, 0);
  assert.equal(r.one("SELECT scope_titles AS s FROM nodes WHERE node_key = 'surface:경비원@title_a'").s, '["title_a"]');
  // 이름 표: 이야기마다 사용자 별칭, 공개일은 근거 장면 가운데 가장 이른 것
  assert.deepEqual(r.all("SELECT name, node_key, scope_title, first_release, source FROM names WHERE source IN ('guard', 'tv') ORDER BY source, scope_title"), [
    { name: '경비원', node_key: 'entity:char_나', scope_title: 'title_b', first_release: '2024-02', source: 'guard' },
    { name: '경비원', node_key: 'entity:char_나', scope_title: 'title_c', first_release: '2024-02', source: 'guard' },
    { name: 'TV 소리', node_key: 'entity:char_가', scope_title: 'title_a', first_release: '2023-01-05', source: 'tv' },
  ]);
  assert.equal(r.all("SELECT * FROM names WHERE name_kind = 'surface' AND node_key = 'surface:경비원@title_b'").length, 0);
  const g = r.report.hand_links.rules.find((x) => x.id === 'guard');
  assert.deepEqual([g.records, g.link_ids, g.vanished_keys, g.names], [1, ['D1__002__002'], ['surface:경비원@title_b'], 2]);
  // 끝점 둘이 같은 대상(char_나 → char_나)이 된 기록은 목록에만
  assert.deepEqual(r.report.hand_links.self_loops.map((x) => x.link_id), ['D1__002__002']);
  assert.ok(!r.report.surfaces.multi_title.some((x) => x.vk === '경비원'));
  r.db.close();
  const run = (links) => { const i = fakeInputs(); i.overrides.surface_links = links; const x = bake(i); x.db.close(); return x.errors.filter((e) => e.code === 'OVERRIDES').map((e) => e.msg); };
  assert.ok(run([{ id: 'x', surface: '경비원', titles: ['title_b'], to: 'entity:char_나' }]).some((m) => m.includes('일부만 겹친다')));
  assert.ok(run([{ id: 'x', surface: '경비원', titles: ['title_a'], to: 'entity:char_없음' }]).some((m) => m.includes('to 대상이 없다')));
  assert.ok(run([{ id: 'x', surface: '없는이름', titles: ['title_a'], to: 'entity:char_가' }]).some((m) => m.includes('맞는 자리가 하나도 없다')));
  assert.ok(run([{ id: 'x', surface: '경비원', titles: ['title_z'], to: 'entity:char_가' }]).some((m) => m.includes('이야기가 없다')));
  assert.ok(run([{ id: 'x', surface: '경비원', titles: ['title_a'], to: 'entity:char_가' }, { id: 'y', surface: '경비원', titles: ['title_a'], to: 'entity:char_나' }]).some((m) => m.includes('다른 대상')));
});

test('kg: scoped_names — 이름 표에만 한 줄씩, 이미 있는 행은 한 줄만', () => {
  const inp = fakeInputs();
  inp.overrides.scoped_names = [{ id: 'nick', surface: '별명', titles: ['title_a', 'title_b'], to: 'entity:char_가', note: '시험' }];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.all("SELECT scope_title, source, first_release FROM names WHERE name = '별명' AND node_key = 'entity:char_가' AND name_kind = 'alias_user' ORDER BY scope_title"), [
    { scope_title: 'title_a', source: '#9', first_release: null },
    { scope_title: 'title_b', source: 'nick', first_release: null },
  ]);
  const h = r.report.hand_links.rules[0];
  assert.deepEqual([h.names, h.names_existing], [1, 1]);
  // Pass 1 칸은 바꾸지 않는다
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'a_00__mnt_001'"), { node_key: 'entity:char_가', resolved_by: 'scoped_alias' });
  r.db.close();
  const run = (links) => { const i = fakeInputs(); i.overrides.scoped_names = links; const x = bake(i); x.db.close(); return x.errors.filter((e) => e.code === 'OVERRIDES').map((e) => e.msg); };
  assert.ok(run([{ id: 'x', surface: '별명', titles: ['title_a'], to: 'entity:char_가' }]).some((m) => m.includes('맞는 자리가 하나도 없다')));
  assert.ok(run([{ id: 'x', surface: '별명', titles: ['title_a'], to: 'entity:char_없음' }]).some((m) => m.includes('to 대상이 없다')));
});

test('kg: 손 연결 규칙이 하나도 없으면(빈 배열) 내용 해시가 같다', () => {
  const a = bake(fakeInputs());
  const inp = fakeInputs();
  Object.assign(inp.overrides, { label_links: [], surface_links: [], scoped_names: [] });
  const b = bake(inp);
  assert.deepEqual(b.errors, []);
  assert.equal(b.contentHash, a.contentHash);
  for (const x of [a, b]) x.db.close();
});

// ---------------------------------------------------------------------------
// 그래프 검증 1(GRAPH_RAG_PASS4_VERIFY1) 3절: 장면 안에서 밝혀진 묘사형 화자의 이름표

/** b_00의 묘사형 화자 '수상한 남자'가 장면 안에서 밝혀졌다고 두고, 그 이름표로 된 언급(entity_id 없음)을 더한다 */
const withReveal = (to = 'char_나', name = '라마바') => {
  const inp = fakeInputs();
  const b00 = inp.byTitle.get('title_b').scenes[0];
  b00.descriptor_speakers[0].resolved_in_same_scene_to = { surface_text: name, entity_id: to, line_start: 2, line_end: 2, quote: LINES.b_00[1], in_branch_option: null };
  b00.participants.mentioned_only.push({ item_id: 'b_00__mnt_001', surface_text: '수상한 남자', entity_id: null, entity_type: 'character', line_start: 2, line_end: 2, quote: LINES.b_00[1], chronology_type: 'present', in_branch_option: null });
  return inp;
};

test('kg: same_scene_reveal — 장면 안에서 밝혀진 묘사형 화자의 이름표로도 풀린다', () => {
  const before = bake(fakeInputs());
  assert.deepEqual(before.one("SELECT actor_key, resolved_by FROM p1_items WHERE item_id = 'b_00__dsp_001'"), { actor_key: 'entity:char_가', resolved_by: '{"actor":"b_identity","target":"participants"}' });
  before.db.close();
  const r = bake(withReveal());
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'b_00__mnt_001'"), { node_key: 'entity:char_나', resolved_by: 'same_scene_reveal' });
  // 장면 사전이 B 정체보다 먼저라 묘사형 화자 칸도 장면 안 공개를 따른다
  assert.deepEqual(r.one("SELECT actor_key, resolved_by FROM p1_items WHERE item_id = 'b_00__dsp_001'"), { actor_key: 'entity:char_나', resolved_by: '{"actor":"same_scene_reveal","target":"participants"}' });
  assert.deepEqual(r.report.same_scene_reveal_conflicts, []);
  r.db.close();
});

test('kg: same_scene_reveal — 같은 이름표가 서로 다른 대상으로 밝혀지면 이름표는 넣지 않고 보고서에 적는다', () => {
  const inp = withReveal();
  const b00 = inp.byTitle.get('title_b').scenes[0];
  b00.descriptor_speakers.push({ ...structuredClone(b00.descriptor_speakers[0]), item_id: 'b_00__dsp_002', resolved_in_same_scene_to: { surface_text: '가나다', entity_id: 'char_가', line_start: 4, line_end: 4, quote: LINES.b_00[3], in_branch_option: null } });
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  // 이름표로는 안 풀리고(장면 사전에 없음) 원래대로 B 정체로 풀린다
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'b_00__mnt_001'"), { node_key: 'entity:char_가', resolved_by: 'b_identity' });
  assert.deepEqual(r.report.same_scene_reveal_conflicts, [{ scene_id: 'b_00', label: '수상한 남자', vk: '수상한남자', targets: [{ key: 'entity:char_가', item_ids: ['b_00__dsp_002'] }, { key: 'entity:char_나', item_ids: ['b_00__dsp_001'] }] }]);
  const md = reportMarkdown({ ...r.report, generated_at: 't', elapsed_sec: 0, file_bytes: 0, table_bytes: null, twice: false, twice_same: null, gates: [], inputs: {}, errors: [], warnings: [] });
  assert.match(md, /이름표를 넣지 않은 것\(same_scene_reveal\) 1: b_00 '수상한 남자'/);
  r.db.close();
});

test('kg: same_scene_reveal — ???는 이름표를 넣지 않고, 밝혀진 이름은 예전처럼 넣는다', () => {
  const inp = fakeInputs();
  const a01 = inp.byTitle.get('title_a').scenes[1];
  a01.unknown_speakers[0].resolved_in_same_scene_to = { surface_text: '라마바', entity_id: 'char_나', line_start: 3, line_end: 3, quote: LINES.a_01[2], in_branch_option: null };
  a01.participants.mentioned_only.push({ item_id: 'a_01__mnt_001', surface_text: '라마바', entity_id: null, entity_type: 'character', line_start: 3, line_end: 3, quote: LINES.a_01[2], chronology_type: 'present', in_branch_option: null });
  a01.participants.mentioned_only.push({ item_id: 'a_01__mnt_002', surface_text: '???', entity_id: null, entity_type: 'character', line_start: 2, line_end: 2, quote: LINES.a_01[1], chronology_type: 'present', in_branch_option: null });
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'a_01__mnt_001'"), { node_key: 'entity:char_나', resolved_by: 'same_scene_reveal' });
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'a_01__mnt_002'"), { node_key: null, resolved_by: null });
  assert.deepEqual(r.one("SELECT actor_key, resolved_by FROM p1_items WHERE item_id = 'a_01__unk_001'"), { actor_key: null, resolved_by: '{"target":"participants"}' });
  assert.deepEqual(r.report.same_scene_reveal_conflicts, []);
  r.db.close();
});

// ---------------------------------------------------------------------------
// 다시 굽기 2(GRAPH_RAG_PASS4_REBAKE2) 3절: 손 대상(new_nodes)·??? 화자 정체(unknown_links)

/** title_b의 가나다(char_가)를 손 대상 kg_가_동생으로 읽는 규칙 */
const withNewNode = () => {
  const inp = fakeInputs();
  inp.overrides.new_nodes = [{ id: 'nn_dong', node_key: 'entity:kg_가_동생', entity_type: 'character', name: '가나다', qualifier: '이야기 B의 동생', titles: ['title_b'], note: '시험' }];
  inp.overrides.scene_entity_rules = [{ id: 'dong', from: 'entity:char_가', to: 'entity:kg_가_동생', scene_range: [{ title_id: 'title_b', from: 'b_00', to: 'b_00' }] }];
  return inp;
};

test('kg: new_nodes — 대상 행·이야기 범위 이름·장면 규칙의 to로 쓰이고, 전체 범위 이름에는 없다', () => {
  const r = bake(withNewNode());
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.one("SELECT kind, entity_type, name, qualifier, scope, scope_titles, attrs FROM nodes WHERE node_key = 'entity:kg_가_동생'"),
    { kind: 'official', entity_type: 'character', name: '가나다', qualifier: '이야기 B의 동생', scope: 'title', scope_titles: '["title_b"]', attrs: '{"user_rule":"nn_dong"}' });
  // 이름은 그 이야기 범위로만(alias_user, 공개일 = 이야기 공개일). 전체 범위('') 이름은 없다
  assert.deepEqual(r.all("SELECT name, name_kind, scope_title, first_release, source FROM names WHERE node_key = 'entity:kg_가_동생' AND name_kind = 'alias_user'"),
    [{ name: '가나다', name_kind: 'alias_user', scope_title: 'title_b', first_release: '2024-02', source: 'nn_dong' }]);
  assert.equal(r.one("SELECT count(*) AS n FROM names WHERE node_key = 'entity:kg_가_동생' AND scope_title = ''").n, 0);
  assert.equal(r.one("SELECT count(*) AS n FROM names WHERE node_key = 'entity:kg_가_동생' AND name_kind = 'canonical'").n, 0);
  // 장면 규칙의 to: b_00의 가나다만 바뀌고 다른 이야기의 가나다는 그대로
  assert.deepEqual(r.one("SELECT node_key, resolved_by FROM appearances WHERE item_id = 'b_00__pis_001'"), { node_key: 'entity:kg_가_동생', resolved_by: 'entity_id+scene_rule' });
  assert.equal(r.one("SELECT node_key FROM appearances WHERE item_id = 'a_00__pis_001'").node_key, 'entity:char_가');
  assert.equal(r.one("SELECT actor_key FROM p1_items WHERE item_id = 'b_00__eac_001'").actor_key, 'entity:kg_가_동생');
  // knownKeys() 비교 알림은 늘지 않는다
  const base = bake(fakeInputs());
  assert.deepEqual(r.report.notes, base.report.notes);
  base.db.close();
  const h = r.report.hand_links.rules.find((x) => x.id === 'nn_dong');
  assert.deepEqual([h.kind, h.to, h.names, h.used_by_rules, h.rows.appearances > 0], ['new_nodes', 'entity:kg_가_동생', 1, ['dong'], true]);
  const md = reportMarkdown({ ...r.report, generated_at: 't', elapsed_sec: 0, file_bytes: 0, table_bytes: null, twice: false, twice_same: null, gates: [], inputs: {}, errors: [], warnings: [] });
  assert.match(md, /\| nn_dong \| new_nodes \| 가나다 → entity:kg_가_동생 \(이야기 title_b\) \| 쓰는 규칙 dong · 등장 행 \d+ · 관계 0 · Pass 1 항목 \d+ · 이름 행 1 \|/);
  r.db.close();
});

test('kg: new_nodes 오류 — 키 앞머리, 이미 있는 키, 쓰는 규칙 없음, 구운 뒤 안 쓰임', () => {
  const run = (f) => { const inp = withNewNode(); f(inp.overrides); const r = bake(inp); r.db.close(); return r.errors.filter((e) => e.code === 'OVERRIDES').map((e) => e.msg); };
  assert.ok(run((o) => { o.new_nodes[0].node_key = 'entity:char_동생'; o.scene_entity_rules[0].to = 'entity:char_동생'; }).some((m) => m.includes('entity:kg_로 시작해야 한다')));
  assert.ok(run((o) => { o.new_nodes.push({ ...o.new_nodes[0], id: 'nn_dup' }); }).some((m) => m.includes('이미 있는 대상 키다')));
  assert.ok(run((o) => { o.scene_entity_rules = []; }).some((m) => m.includes('쓰는 규칙이 없다')));
  // 이름 표에만 쓰이면(scoped_names) 등장·관계·항목 어디에도 없다
  assert.ok(run((o) => { o.scene_entity_rules = []; o.scoped_names = [{ id: 'nm', surface: '동생', titles: ['title_b'], to: 'entity:kg_가_동생' }]; }).some((m) => m.includes('어디에서도 안 쓰인다')));
  assert.ok(run((o) => { o.new_nodes[0].titles = ['title_z']; }).some((m) => m.includes('이야기가 없다 title_z')));
});

/** c_00에 B 정체 기록이 없는 ??? 화자 항목을 더한다(Pass 1은 가나다로 풂) */
const withUnk = () => {
  const inp = fakeInputs();
  const c00 = inp.byTitle.get('title_c').scenes[0];
  c00.unknown_speakers.push({ item_id: 'c_00__unk_001', unknown_id: 'unk_c_00_L0002', quote: '오래된 기억이다', speaking_style: '반말', target_addressed: null, contextual_clues: [], resolved_in_same_scene_to: { surface_text: '가나다', entity_id: 'char_가', line_start: 2, line_end: 2, quote: LINES.c_00[1], in_branch_option: null }, line: 2, chronology_type: 'present', in_branch_option: null });
  return inp;
};

test('kg: unknown_links — extra의 정체 칸만 바뀌고 actor_key·resolved_by·등장·장면 사전은 그대로', () => {
  const before = bake(withUnk());
  assert.deepEqual(before.errors, []);
  const inp = withUnk();
  inp.overrides.unknown_links = [{ id: 'unk_ra', items: ['c_00__unk_001'], to: 'entity:char_나', note: '시험' }];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  const row = r.one("SELECT actor_key, resolved_by, extra FROM p1_items WHERE item_id = 'c_00__unk_001'");
  const old = before.one("SELECT actor_key, resolved_by, extra FROM p1_items WHERE item_id = 'c_00__unk_001'");
  assert.deepEqual([row.actor_key, row.resolved_by], [old.actor_key, old.resolved_by]);
  const ex = JSON.parse(row.extra);
  const exOld = JSON.parse(old.extra);
  assert.deepEqual(ex.resolved_in_same_scene_to, { entity_id: 'char_나', surface_text: '라마바', user_rule: 'unk_ra', replaced: exOld.resolved_in_same_scene_to });
  assert.equal(ex.resolved_in_same_scene_to.line_start, undefined);
  // 다른 칸은 그대로
  delete ex.resolved_in_same_scene_to;
  delete exOld.resolved_in_same_scene_to;
  assert.deepEqual(ex, exOld);
  // 등장·이름·관계 표는 규칙 전과 같다(장면 사전에 넣지 않음)
  for (const t of ['appearances', 'names', 'relations', 'nodes']) assert.deepEqual(r.all(`SELECT * FROM ${t} ORDER BY 1, 2, 3`), before.all(`SELECT * FROM ${t} ORDER BY 1, 2, 3`), t);
  assert.deepEqual(r.all("SELECT item_id, actor_key, subject_key, target_key, resolved_by FROM p1_items WHERE item_id != 'c_00__unk_001' ORDER BY item_id"), before.all("SELECT item_id, actor_key, subject_key, target_key, resolved_by FROM p1_items WHERE item_id != 'c_00__unk_001' ORDER BY item_id"));
  const h = r.report.hand_links.rules.find((x) => x.id === 'unk_ra');
  assert.deepEqual([h.kind, h.to, h.items, h.p1_items], ['unknown_links', 'entity:char_나', ['c_00__unk_001'], 1]);
  const md = reportMarkdown({ ...r.report, generated_at: 't', elapsed_sec: 0, file_bytes: 0, table_bytes: null, twice: false, twice_same: null, gates: [], inputs: {}, errors: [], warnings: [] });
  assert.match(md, /\| unk_ra \| unknown_links \| \?\?\? → entity:char_나 \(항목 c_00__unk_001\) \| Pass 1 항목 정체 칸 1 \|/);
  // 원래 정체가 없던 항목이면 replaced는 null
  const inp2 = withUnk();
  inp2.byTitle.get('title_c').scenes[0].unknown_speakers[0].resolved_in_same_scene_to = null;
  inp2.overrides.unknown_links = [{ id: 'unk_ra', items: ['c_00__unk_001'], to: 'entity:char_나' }];
  const r2 = bake(inp2);
  assert.deepEqual(r2.errors, []);
  assert.deepEqual(JSON.parse(r2.one("SELECT extra FROM p1_items WHERE item_id = 'c_00__unk_001'").extra).resolved_in_same_scene_to, { entity_id: 'char_나', surface_text: '라마바', user_rule: 'unk_ra', replaced: null });
  for (const x of [before, r, r2]) x.db.close();
});

test('kg: unknown_links 오류 — 없는 항목, 다른 종류 항목, B 정체의 주체, 없는 대상', () => {
  const run = (links) => { const inp = withUnk(); inp.overrides.unknown_links = links; const r = bake(inp); r.db.close(); return r.errors.filter((e) => e.code === 'OVERRIDES').map((e) => e.msg); };
  assert.ok(run([{ id: 'x', items: ['c_00__unk_009'], to: 'entity:char_나' }]).some((m) => m.includes('항목이 없다 c_00__unk_009')));
  assert.ok(run([{ id: 'x', items: ['b_00__dsp_001'], to: 'entity:char_나' }]).some((m) => m.includes('unknown_speakers 항목이 아니다')));
  assert.ok(run([{ id: 'x', items: ['a_01__unk_001'], to: 'entity:char_나' }]).some((m) => m.includes('확정본 B 정체의 주체다')));
  assert.ok(run([{ id: 'x', items: ['c_00__unk_001'], to: 'entity:char_없음' }]).some((m) => m.includes('to 대상이 없다')));
  assert.ok(run([{ id: 'x', items: [], to: 'entity:char_나' }]).some((m) => m.includes('항목이 없다')));
});

test('kg: new_nodes·unknown_links가 빈 배열이면 내용 해시가 같다', () => {
  const a = bake(fakeInputs());
  const inp = fakeInputs();
  Object.assign(inp.overrides, { new_nodes: [], unknown_links: [] });
  const b = bake(inp);
  assert.deepEqual(b.errors, []);
  assert.equal(b.contentHash, a.contentHash);
  for (const x of [a, b]) x.db.close();
});

// ---------------------------------------------------------------------------
// 그래프 검증 3(GRAPH_RAG_PASS4_VERIFY3) 7절: 주장자 빼기(claimant_drops)·이름 칸의 내부 ID

/** D1__001__001에 주장자 셋(가나다·라마바·이름만 있는 TV 소리) */
const withClaimants = () => {
  const inp = fakeInputs();
  inp.verified.D[0].claimants = [ent('char_가', '가나다'), ent('char_나', '라마바'), surf('TV 소리')];
  return inp;
};

test('kg: claimant_drops — 주장자를 빼고 seq를 0부터 다시 매기며, 뺀 이름만 있는 주장자는 대상·이름 표에도 없다', () => {
  const inp = withClaimants();
  inp.overrides.claimant_drops = [{ id: 'cd1', link_id: 'D1__001__001', drop: ['entity:char_가', 'surface:tv소리@title_a'], why: '되살린 기록에 남은 주장자' }];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.all("SELECT seq, node_key, name FROM relation_claimants WHERE link_id = 'D1__001__001' ORDER BY seq"), [{ seq: 0, node_key: 'entity:char_나', name: '라마바' }]);
  // 같은 이름의 주장자가 D1__002__001에도 있어 표면 대상은 남지만, 그 기록 수에는 D1__001__001이 없다
  assert.equal(JSON.parse(r.one("SELECT attrs FROM nodes WHERE node_key = 'surface:tv소리@title_a'").attrs).record_count, 1);
  const h = r.report.hand_links.rules.find((x) => x.id === 'cd1');
  assert.deepEqual([h.kind, h.link_id, h.drop, h.kept], ['claimant_drops', 'D1__001__001', ['entity:char_가', 'surface:tv소리@title_a'], 1]);
  const md = reportMarkdown({ ...r.report, generated_at: 'x', elapsed_sec: 0, file_bytes: 0, table_bytes: null, twice: false, twice_same: null, gates: [], inputs: {}, errors: [], warnings: [] });
  assert.match(md, /\| cd1 \| claimant_drops \| 주장자 → entity:char_가, surface:tv소리@title_a \(기록 D1__001__001\) \| 뺀 주장자 entity:char_가, surface:tv소리@title_a · 남은 주장자 1 · 되살린 기록에 남은 주장자 \|/);
  r.db.close();
  // 이름만 있는 주장자가 한 기록에만 있으면 표면 대상·이름 행이 사라진다
  const inp2 = withClaimants();
  inp2.verified.D[3].claimants = [];
  inp2.overrides.claimant_drops = [{ id: 'cd1', link_id: 'D1__001__001', drop: ['surface:tv소리'], why: '시험' }];
  const r2 = bake(inp2);
  assert.deepEqual(r2.errors, []);
  assert.equal(r2.one("SELECT count(*) AS n FROM nodes WHERE node_key LIKE 'surface:tv소리%'").n, 0);
  assert.equal(r2.one("SELECT count(*) AS n FROM names WHERE name = 'TV 소리'").n, 0);
  assert.deepEqual(r2.all("SELECT seq, node_key FROM relation_claimants WHERE link_id = 'D1__001__001' ORDER BY seq"), [{ seq: 0, node_key: 'entity:char_가' }, { seq: 1, node_key: 'entity:char_나' }]);
  r2.db.close();
});

test('kg: claimant_drops 오류 — 살아 있는 D 기록 아님, 정확히 하나가 아님, 하나도 안 남음, 같은 기록 두 번, id 겹침', () => {
  const run = (drops, extra = {}) => { const i = withClaimants(); Object.assign(i.overrides, { claimant_drops: drops }, extra); const x = bake(i); x.db.close(); return x.errors.filter((e) => e.code === 'OVERRIDES').map((e) => e.msg); };
  assert.ok(run([{ id: 'x', link_id: 'D1__009__009', drop: ['entity:char_가'] }]).some((m) => m.includes('살아 있는 D 기록이 아니다')));
  assert.ok(run([{ id: 'x', link_id: 'D1__001__001', drop: ['entity:char_없음'] }]).some((m) => m.includes('정확히 하나가 아니다')));
  assert.ok(run([{ id: 'x', link_id: 'D1__001__001', drop: ['entity:char_가', 'entity:char_가'] }]).some((m) => m.includes('정확히 하나가 아니다')));
  assert.ok(run([{ id: 'x', link_id: 'D1__001__002', drop: ['entity:char_가'] }]).some((m) => m.includes('하나도 안 남는다')));
  assert.ok(run([{ id: 'x', link_id: 'D1__001__001', drop: ['entity:char_가'] }, { id: 'y', link_id: 'D1__001__001', drop: ['entity:char_나'] }]).some((m) => m.includes('규칙이 두 번')));
  assert.ok(run([{ id: 'x', link_id: 'D1__001__001', drop: ['entity:char_가'] }], { scoped_names: [{ id: 'x', surface: '별명', titles: ['title_b'], to: 'entity:char_가' }] }).some((m) => m.includes('id가 겹친다')));
  assert.deepEqual(run([{ id: 'x', link_id: 'D1__001__001', drop: ['entity:char_가'] }]), []);
});

test('kg: claimant_drops가 빈 배열이면 내용 해시가 같다', () => {
  const a = bake(fakeInputs());
  const inp = fakeInputs();
  inp.overrides.claimant_drops = [];
  const b = bake(inp);
  assert.deepEqual(b.errors, []);
  assert.equal(b.contentHash, a.contentHash);
  for (const x of [a, b]) x.db.close();
});

test('kg: 이름 칸에 든 내부 ID는 대상 이름으로 바꾸고, 다른 이름은 그대로, check는 남은 내부 ID를 오류로 낸다', () => {
  const inp = fakeInputs();
  const d = inp.verified.D[0];
  Object.assign(d, { subject: [ent('char_가', 'char_가')], target: [ent('char_나', 'char_나 친구')], claimants: [ent('char_나', 'char_나')] });
  inp.verified.B[0].target = [ent('char_가', 'char_가')];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.one("SELECT subject_name, target_name FROM relations WHERE link_id = 'D1__001__001'"), { subject_name: '가나다', target_name: 'char_나 친구' });
  assert.equal(r.one("SELECT name FROM relation_claimants WHERE link_id = 'D1__001__001'").name, '라마바');
  assert.equal(r.one("SELECT target_name FROM identities WHERE link_id = 'B1__title_b__001'").target_name, '가나다');
  r.db.close();
  // 이름만 있는 끝점이 내부 ID 꼴이면 그대로 남고 check가 오류로 낸다
  const kgDir = tmpDir();
  const buildDir = path.join(kgDir, 'build');
  fs.mkdirSync(buildDir);
  const inp2 = fakeInputs();
  inp2.verified.D[3].claimants = [surf('org_비밀')];
  const res = bakeGraph(inp2, path.join(buildDir, DB_NAME));
  assert.deepEqual(res.errors, []);
  fs.writeFileSync(path.join(buildDir, 'report.json'), JSON.stringify({ content_hash: res.contentHash, errors: [], gates: [], inputs: {} }));
  writeGraph({ kgDir });
  const c = checkGraph({ kgDir });
  assert.deepEqual(c.errors.map((e) => [e.code, e.msg]), [['ID_NAME', 'relation_claimants.name D1__002__001#0: 이름 칸에 내부 ID가 남았다(org_비밀)']]);
  assert.deepEqual(checkGraph({ kgDir: (() => { const k = tmpDir(); fs.mkdirSync(path.join(k, 'build')); const x = bakeGraph(fakeInputs(), path.join(k, 'build', DB_NAME)); fs.writeFileSync(path.join(k, 'build', 'report.json'), JSON.stringify({ content_hash: x.contentHash, errors: [], gates: [], inputs: {} })); writeGraph({ kgDir: k }); return k; })() }).errors, []);
});

// ---------------------------------------------------------------------------
// 그래프 검증 4(GRAPH_RAG_PASS4_VERIFY4) 7절: 떡밥 답(hook_answers)

/** 열린 단서 둘(c_00__clh_003 풀림 시험, a_01__clh_001 일부만 풀림 시험) */
const withOpenHooks = () => {
  const inp = fakeInputs();
  inp.unresolvedHooks.push({ item_id: 'a_01__clh_001', scene_id: 'a_01', title_id: 'title_a', clue_category: 'foreshadowing', keyword: '단서', status: '짝 없음', note: '[검색 예산 소진] 단서가 무엇인지', budget_exhausted: true, clue_links: ['C1__001__002'] });
  return inp;
};
const hookRule = (extra = {}) => ({ id: 'hk1', link_id: 'C90__hk__001', item_id: 'c_00__clh_003', to: { scene_id: 'b_00', line_start: 2, line_end: 2 }, evidence: [{ scene_id: 'c_00', line_start: 3, line_end: 3 }, { scene_id: 'b_00', line_start: 1, line_end: 2 }],
  confidence: '유력한 해석', evidence_tier: 'EXTRACTED', remaining: null, rationale: '질문: 수수께끼 / 답: 정체를 밝힌다 / 근거: 원문', ...extra });
const partRule = (extra = {}) => hookRule({ id: 'hk2', link_id: 'C90__hk__002', item_id: 'a_01__clh_001', to: { scene_id: 'c_00', line_start: 2, line_end: 2 }, evidence: [{ scene_id: 'c_00', line_start: 2, line_end: 2 }], confidence: '가능성', evidence_tier: 'INFERRED', remaining: '왜 그런지는 남는다', ...extra });

test('kg: hook_answers — 풀린 규칙은 떡밥 연결 하나가 되고 open_hooks 행·검색 글이 빠진다', () => {
  const inp = withOpenHooks();
  inp.overrides.hook_answers = [hookRule()];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  assert.equal(r.counts.hooks, 6);
  assert.deepEqual(r.one("SELECT verdict, confidence, subject_end, target_end, clue_side, evidence_tier, semantic_validated, pass3_status, pass3_source, search_hints, release_result, release_basis, merged_from FROM hooks WHERE link_id = 'C90__hk__001'"), {
    verdict: '같은 대상', confidence: '유력한 해석', subject_end: 'item:c_00__clh_003', target_end: 'lines:b_00:2-2', clue_side: 'subject', evidence_tier: 'EXTRACTED', semantic_validated: 1, pass3_status: 'hand_checked', pass3_source: 'overrides:hk1',
    search_hints: '[]', release_result: '공개 시점 없음', release_basis: 'release_dates.csv에 없음: title_c', merged_from: null });
  // 근거 줄: 인용은 원문에서(여러 줄은 \n으로)
  assert.deepEqual(r.all("SELECT role, seq, scene_id, line_start, line_end, quote FROM evidence WHERE link_id = 'C90__hk__001' ORDER BY seq"), [
    { role: 'supporting', seq: 0, scene_id: 'c_00', line_start: 3, line_end: 3, quote: LINES.c_00[2] },
    { role: 'supporting', seq: 1, scene_id: 'b_00', line_start: 1, line_end: 2, quote: `${LINES.b_00[0]}\n${LINES.b_00[1]}` },
  ]);
  // lines 끝: B 공개 근거와 겹친다(overlap_b)
  assert.deepEqual(r.one("SELECT ref, item_id, scene_id, line_start, line_end FROM hook_ends WHERE end_key = 'lines:b_00:2-2'"), { ref: 'lines', item_id: null, scene_id: 'b_00', line_start: 2, line_end: 2 });
  assert.deepEqual(r.all("SELECT item_id, how FROM hook_end_items WHERE end_key = 'lines:b_00:2-2'"), [{ item_id: 'B1__title_b__001', how: 'overlap_b' }]);
  // 남은 의문이 없으면 open_hooks 행도 검색 글도 없다. 묶음은 열린 단서 없음
  assert.equal(r.one("SELECT count(*) AS n FROM open_hooks WHERE item_id = 'c_00__clh_003'").n, 0);
  assert.equal(r.one("SELECT count(*) AS n FROM fts_items WHERE kind = 'open_hook' AND ref_id = 'c_00__clh_003'").n, 0);
  assert.equal(r.one("SELECT has_open FROM hook_clusters WHERE cluster_id = (SELECT cluster_id FROM hook_ends WHERE end_key = 'item:c_00__clh_003')").has_open, 0);
  assert.equal(r.one("SELECT count(*) AS n FROM fts_items WHERE kind = 'hook' AND ref_id = 'C90__hk__001'").n, 1);
  // 입력은 그대로
  assert.equal(inp.verified.C.length, 5);
  assert.equal(inp.unresolvedHooks.length, 2);
  // 보고서
  assert.equal(r.report.input_counts.hook_answers, 1);
  const h = r.report.hand_links.rules.find((x) => x.id === 'hk1');
  assert.deepEqual([h.kind, h.surface, h.to, h.link_id, h.confidence, h.remaining], ['hook_answers', 'c_00__clh_003', 'lines:b_00:2-2', 'C90__hk__001', '유력한 해석', false]);
  const md = reportMarkdown({ ...r.report, generated_at: 'x', elapsed_sec: 0, file_bytes: 0, table_bytes: null, twice: false, twice_same: null, gates: [], inputs: {}, errors: [], warnings: [] });
  assert.match(md, /\| hk1 \| hook_answers \| c_00__clh_003 → lines:b_00:2-2 \(기록 C90__hk__001\) \| 확신도 유력한 해석 · 남은 의문 없음 \|/);
  assert.match(md, /C 5\(\+손 규칙 1\)/);
  r.db.close();
});

test('kg: hook_answers — 일부만 풀린 규칙은 해결됨(남은 의문)이 되고, 단서 하나 안에 드는 줄 범위는 그 항목 끝점이 된다', () => {
  const inp = withOpenHooks();
  inp.overrides.hook_answers = [partRule()];
  const r = bake(inp);
  assert.deepEqual(r.errors, []);
  // c_00 L2는 c_00__clh_001(L2) 안에만 든다 → item 끝점
  assert.deepEqual(r.one("SELECT subject_end, target_end, confidence, evidence_tier, release_result FROM hooks WHERE link_id = 'C90__hk__002'"), { subject_end: 'item:a_01__clh_001', target_end: 'item:c_00__clh_001', confidence: '가능성', evidence_tier: 'INFERRED', release_result: '공개 시점 없음' });
  assert.equal(r.one("SELECT count(*) AS n FROM hook_ends WHERE end_key LIKE 'lines:c_00:%'").n, 0);
  const cid = r.one("SELECT cluster_id AS c FROM hook_ends WHERE end_key = 'item:a_01__clh_001'").c;
  assert.equal(r.one("SELECT cluster_id AS c FROM hook_ends WHERE end_key = 'item:c_00__clh_001'").c, cid);
  assert.deepEqual(r.one("SELECT status, note, budget_exhausted, clue_links, cluster_id, keyword FROM open_hooks WHERE item_id = 'a_01__clh_001'"), { status: '해결됨(남은 의문)', note: '왜 그런지는 남는다', budget_exhausted: 0, clue_links: '["C1__001__002","C90__hk__002"]', cluster_id: cid, keyword: '단서' });
  assert.deepEqual(r.one("SELECT status, note FROM open_hooks WHERE item_id = 'c_00__clh_003'"), { status: '짝 없음', note: '수수께끼의 답이 무엇인지' });
  assert.equal(r.one('SELECT has_open FROM hook_clusters WHERE cluster_id = ?', cid).has_open, 1);
  assert.deepEqual(r.all("SELECT kind, ref_id FROM fts_items WHERE fts_items MATCH '\"그런지는 남는다\"'"), [{ kind: 'open_hook', ref_id: 'a_01__clh_001' }]);
  const md = reportMarkdown({ ...r.report, generated_at: 'x', elapsed_sec: 0, file_bytes: 0, table_bytes: null, twice: false, twice_same: null, gates: [], inputs: {}, errors: [], warnings: [] });
  assert.match(md, /\| hk2 \| hook_answers \| a_01__clh_001 → item:c_00__clh_001 \(기록 C90__hk__002\) \| 확신도 가능성 · 남은 의문 있음 \|/);
  r.db.close();
  // 확정본 줄 끝점(C1__001__003의 lines:b_00:4-5)과 같은 끝이면 같은 끝점 하나로, 겹침·일부 항목도 같다
  const inp2 = withOpenHooks();
  inp2.overrides.hook_answers = [partRule({ to: { scene_id: 'b_00', line_start: 4, line_end: 5 }, evidence: [{ scene_id: 'b_00', line_start: 4, line_end: 5 }] })];
  const r2 = bake(inp2);
  assert.deepEqual(r2.errors, []);
  assert.equal(r2.one("SELECT target_end FROM hooks WHERE link_id = 'C90__hk__002'").target_end, 'lines:b_00:4-5');
  assert.deepEqual(r2.all("SELECT item_id, how FROM hook_end_items WHERE end_key = 'lines:b_00:4-5' ORDER BY how"), [{ item_id: 'b_00__eac_002', how: 'overlap' }, { item_id: 'b_00__clh_001', how: 'partial' }]);
  r2.db.close();
});

test('kg: hook_answers 오류 — 모양·겹침·없는 항목·장면·줄·같은 끝점·빈 칸·정한 값 밖', () => {
  const run = (rules, mut = () => {}) => { const i = withOpenHooks(); i.overrides.hook_answers = rules; mut(i); const x = bake(i); x.db.close(); return x.errors.filter((e) => e.code === 'OVERRIDES' || e.code === 'COUNT').map((e) => e.msg); };
  const has = (msgs, s) => assert.ok(msgs.some((m) => m.includes(s)), `${s} 없음: ${msgs.join(' / ')}`);
  has(run({}), 'hook_answers가 배열이 아니다');
  has(run([hookRule(), partRule({ id: 'hk1' })]), '규칙 id가 겹친다');
  for (const id of ['C91__hk__001', 'C90__h-k__001', 'C90__hk__01', 7]) has(run([hookRule({ link_id: id })]), 'link_id가 C90__');
  has(run([hookRule(), partRule({ link_id: 'C90__hk__001' })]), 'link_id가 확정본이나 다른 규칙과 겹친다');
  has(run([hookRule()], (i) => i.verified.C.push(C('C90__hk__001', 'a_00__clh_001', 'c_00__clh_001'))), 'link_id가 확정본이나 다른 규칙과 겹친다');
  has(run([hookRule({ item_id: 'a_00__clh_001' })]), 'open_hooks 입력에 없는 항목이다');
  has(run([hookRule(), partRule({ item_id: 'c_00__clh_003' })]), '같은 항목(c_00__clh_003)에 규칙이 둘 있다');
  has(run([hookRule({ to: { item_id: 'a_00__eac_001' } })]), 'to 항목이 clh 항목이 아니다');
  has(run([hookRule({ to: { item_id: 'z_00__clh_001' } })]), 'to 항목이 clh 항목이 아니다');
  has(run([hookRule({ to: { scene_id: 'z_00', line_start: 1, line_end: 1 } })]), 'to 장면이 없다 z_00');
  has(run([hookRule({ to: { scene_id: 'b_00', line_start: 5, line_end: 6 } })]), 'to b_00 줄 범위가 맞지 않다');
  has(run([hookRule({ to: { scene_id: 'b_00', line_start: 3, line_end: 2 } })]), 'to b_00 줄 범위가 맞지 않다');
  has(run([hookRule({ evidence: [{ scene_id: 'z_00', line_start: 1, line_end: 1 }] })]), 'evidence 장면이 없다 z_00');
  has(run([hookRule({ evidence: [{ scene_id: 'c_00', line_start: 0, line_end: 1 }] })]), 'evidence c_00 줄 범위가 맞지 않다');
  has(run([hookRule({ to: { item_id: 'c_00__clh_003' } })]), '끝점 둘이 같다 item:c_00__clh_003');
  has(run([hookRule({ evidence: [] })]), 'evidence가 비었다');
  has(run([hookRule({ confidence: '판단 보류' })]), 'confidence가');
  has(run([hookRule({ evidence_tier: 'GUESS' })]), 'evidence_tier가');
  has(run([hookRule({ rationale: ' ' })]), 'rationale이 비었다');
  for (const rem of ['', 3, undefined]) has(run([hookRule({ remaining: rem })]), 'remaining이 null도 글도 아니다');
  // 오류로 빠진 규칙은 C 수 검사에 안 걸리고 open_hooks도 그대로다
  const i = withOpenHooks();
  i.overrides.hook_answers = [hookRule({ confidence: 'x' })];
  const x = bake(i);
  assert.ok(!x.errors.some((e) => e.code === 'COUNT'));
  assert.equal(x.counts.hooks, 5);
  assert.equal(x.counts.open_hooks, 2);
  x.db.close();
  assert.deepEqual(run([hookRule(), partRule()]), []);
});

test('kg: hook_answers가 없거나 빈 배열이면 결과가 전과 바이트까지 같다', () => {
  const a = bake(fakeInputs());
  const inp = fakeInputs();
  inp.overrides.hook_answers = [];
  const b = bake(inp);
  assert.deepEqual(b.errors, []);
  assert.equal(b.contentHash, a.contentHash);
  for (const x of [a, b]) x.db.close();
  assert.ok(fs.readFileSync(a.p).equals(fs.readFileSync(b.p)));
});
