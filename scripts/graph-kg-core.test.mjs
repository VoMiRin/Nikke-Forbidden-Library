import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { DB_NAME, bakeGraph } from './graph/kg-lib.mjs';
import { DatabaseSync } from 'node:sqlite';
import { LIMITS, PACK, PACK_VERSION, TOOL_DEFS, aliasPasses, callTool, firstPack, matchNames, openGraph, similarNames, trimChains } from './graph/kg-core.mjs';
import { probeAliases, probeQuoteLine, probeQuotes, probeSubtitles, runGateQuestions, scopedOnlyNames } from './graph/kg-query.mjs';
import { scoreRun } from './graph/gate-score.mjs';

// 가짜 입력: P4-1 시험(graph-kg.test.mjs)의 꼴을 넓혔다. 이야기 3(이벤트·메인 4장·유실물), 장면 5. 원문 줄은 "화자: 내용" 꼴
const FILL = Array.from({ length: 116 }, (_, i) => `나레이션 ${i + 5}`);
const LINES = {
  a_00: ['가나다: 소속을 말해주세요 지금 당장', '라마바: 중앙 정부 소속이다', '가나다: 경비원이 문을 지킨다', '나레이션 줄입니다', '레비: 레비아탄은 바다에 산다'],
  a_01: ['가나다: 블랙박스를 찾아야 한다', '???: 누군가 엿듣고 있다', '라마바: 단서를 찾았다', '가나다: 끝까지 간다', '???: 꺼져라. 이단.'],
  m_00: ['가나다: 붉은 열쇠를 찾았다', '라마바: 붉은 열쇠는 어디에', '가나다: 붉은 열쇠가 여기 있다', '수상한 남자: 정체를 밝히지', '가나다: 붉은 열쇠 이야기', '라마바: 가나다와 함께 간다'],
  m_01: ['가나다: 붉은 열쇠 또 있다', '라마바: 붉은 열쇠 많다', '수상한 남자: 나는 라마바다', '???: 나는 누구일까', ...FILL],
  r_00: ['기록자: 붉은 열쇠는 금고에 있다', '기록자: 경비원에게 맡겼다', '기록자: 오래된 기억이다'],
};
const TA = 'event_stories__alpha';
const TM = 'main_story__chapter_04';
const TR = 'lost_relics__기록';
const q = (sid, a, b = a) => ({ scene_id: sid, line_start: a, line_end: b, quote: LINES[sid].slice(a - 1, b).join('\n') });
const ent = (id, name = id) => ({ ref: 'entity', entity_id: id, name, entity_type: 'character' });
const surf = (name) => ({ ref: 'surface', name, entity_type: null });

const p1Scene = (sid, extra = {}) => ({
  scene_id: sid, chronology_type: 'present', chronology_segments: [], is_plot_critical: true, summary: `${sid} 장면 요약`, route: null,
  participants: { present_in_scene: [], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
  events_and_claims: [], relationship_and_lore_notes: [], clues_and_hooks: [], forms_of_address: [], unknown_speakers: [], descriptor_speakers: [],
  ...extra,
});
const pis = (sid, n, label, id) => ({ item_id: `${sid}__pis_00${n}`, speaker_label: label, entity_id: id, is_generic_role: false });
const mnt = (sid, n, label, id, line) => ({ item_id: `${sid}__mnt_00${n}`, surface_text: label, entity_id: id, entity_type: 'character', line_start: line, line_end: line, quote: LINES[sid][line - 1], chronology_type: 'present', in_branch_option: null });
const clh = (sid, n, line, keyword, subject = null) => ({ item_id: `${sid}__clh_00${n}`, keyword, category: 'foreshadowing', subject, detail: `${keyword} 설명`, line_start: line, line_end: line, quote: LINES[sid][line - 1], chronology_type: 'present', in_branch_option: null });
const rln = (sid, n, line, subject, target) => ({ item_id: `${sid}__rln_00${n}`, subject, target, relation_or_change: `${subject}와 ${target}의 관계`, epistemic_type: 'character_claim', claimant: subject, line_start: line, line_end: line, claim_line: null, quote: LINES[sid][line - 1], refers_to_past: false, chronology_type: 'present', in_branch_option: null });
const foa = (sid, n, line, from, to, term) => ({ item_id: `${sid}__foa_00${n}`, from_speaker: from, to_target: to, address_term: term, line_start: line, line_end: line, quote: LINES[sid][line - 1], chronology_type: 'present', in_branch_option: null });
const unk = (sid, n, line, resolved = null) => ({ item_id: `${sid}__unk_00${n}`, unknown_id: `unk_${sid}_L${String(line).padStart(4, '0')}`, quote: LINES[sid][line - 1].replace(/^\?\?\?: /, ''), speaking_style: '반말', target_addressed: null, contextual_clues: [], resolved_in_same_scene_to: resolved, line, chronology_type: 'present', in_branch_option: null });

const PAIR = 'entity:char_가 || entity:char_나';
const D = (id, extra = {}) => ({
  link_id: id, subject: [ent('char_가', '가나다')], target: [ent('char_나', '라마바')], bidirectional: false, relation_type: 'affiliation', epistemic_status: 'established',
  claimants: [ent('char_가', '가나다')], context_scope: 'canon', temporal_anchor: 'scene_present', anchor: null, progression: 'initial', prev_link_ids: [], order_basis: 'not_applicable',
  memo_ids: ['a_00__rln_001'], confidence: '유력한 해석', rationale: `${id} 설명: 가나다가 라마바의 소속을 확인한다`, supporting_evidence: [q('a_00', 1)], contradicting_evidence: [], search_hints: [],
  pair_key: PAIR, evidence_scenes: ['a_00'], timeline_info: [], pass3_status: 'confirmed', pass3_source: 'P3_D__001', evidence_tier: 'EXTRACTED', semantic_validated: true,
  ...extra,
});
const chain = (n, progression, prev, ev, extra = {}) => D(`D1__001__00${n}`, { progression, prev_link_ids: prev ? [prev] : [], order_basis: prev ? 'script' : 'not_applicable', supporting_evidence: [ev], evidence_scenes: [ev.scene_id], ...extra });
const C = (id, s, t, verdict = '같은 대상') => {
  const end = (x) => (x.startsWith('lines:') ? (() => { const [, sid, r] = x.split(':'); const [a, b] = r.split('-').map(Number); return { ref: 'lines', scene_id: sid, line_start: a, line_end: b }; })() : { ref: 'item', item_id: x });
  const nz = (x) => ({ key: x.startsWith('lines:') ? x : `item:${x}`, item_id: x.startsWith('lines:') ? null : x, partial: [] });
  return {
    link_id: id, link_type: 'hook', subject: [end(s)], target: [end(t)], roles: verdict === '같은 대상' ? { clue: 'subject', reveal: 'target' } : null, verdict, confidence: verdict === '판단 보류' ? '판단 보류' : '유력한 해석',
    rationale: `질문: 단서 ${id} / 답: 공개 / 근거: 원문`, supporting_evidence: [q('a_00', 3)], contradicting_evidence: [], search_hints: [],
    normalized: { subject: nz(s), target: nz(t) }, release_order: { result: '같은 이야기', basis: 'same_title' }, overlapping_items: {},
    pass3_status: verdict === '다른 대상' ? 'unvalidated' : 'confirmed', pass3_source: verdict === '다른 대상' ? 'U1' : 'P3_C__001', evidence_tier: 'EXTRACTED', semantic_validated: verdict !== '다른 대상',
  };
};
const B = (title, n, subject, target, verdict, ev, extra = {}) => ({
  bundle_id: `B1__${title}`, title_id: title, link_id: `B1__${title}__00${n}`, link_type: 'identity', subject, target, verdict, confidence: verdict === '판단 보류' ? '판단 보류' : '가능성',
  rationale: `B1__${title}__00${n} 설명`, supporting_evidence: ev, contradicting_evidence: [], alternatives: [], search_hints: [], evidence_scenes: [], release_order: null,
  pass3_status: 'confirmed', pass3_source: 'P3_B__001', evidence_tier: 'INFERRED', semantic_validated: true, ...extra,
});

const fakeInputs = () => {
  const titles = [
    { title_id: TM, category: 'main_story', title: 'Chapter.04: 시험', scene_ids: ['m_00', 'm_01'] },
    { title_id: TA, category: 'event_stories', title: 'ALPHA STORY', scene_ids: ['a_00', 'a_01'] },
    { title_id: TR, category: 'lost_relics', title: '잃어버린 기록', scene_ids: ['r_00'] },
  ];
  const mgtOf = (sid) => ({ line_speaker: Object.fromEntries(LINES[sid].map((l, i) => [String(i + 1), l.includes(':') ? l.split(':')[0] : null]).filter(([, v]) => v)), choices: { choice_blocks: [] } });
  const scenes = new Map();
  for (const t of titles) for (const sid of t.scene_ids) scenes.set(sid, { scene_id: sid, title_id: t.title_id, sub_title: `${sid} 부제`, source_sha256: `sha-${sid}`, route: null, mgt: mgtOf(sid), lines: ['', ...LINES[sid]] });
  const byTitle = new Map([
    [TM, { title_id: TM, scenes: [
      p1Scene('m_00', {
        participants: { present_in_scene: [pis('m_00', 1, '가나다', 'char_가'), pis('m_00', 2, '라마바', 'char_나')], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
        relationship_and_lore_notes: [rln('m_00', 1, 6, '라마바', '가나다')],
        clues_and_hooks: [clh('m_00', 1, 1, '붉은 열쇠', '가나다')],
        forms_of_address: [foa('m_00', 1, 6, '라마바', '가나다', '가나다')],
        descriptor_speakers: [{ item_id: 'm_00__dsp_001', speaker_label: '수상한 남자', line_start: 4, line_end: 4, quote: LINES.m_00[3], speaking_style: '낮은 말투', target_addressed: null, contextual_clues: [], resolved_in_same_scene_to: null }],
      }),
      p1Scene('m_01', {
        participants: { present_in_scene: [pis('m_01', 1, '가나다', 'char_가'), pis('m_01', 2, '라마바', 'char_나')], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
        clues_and_hooks: [clh('m_01', 1, 2, '붉은 열쇠의 주인')],
        unknown_speakers: [unk('m_01', 1, 4, { entity_id: 'char_가', surface_text: '가나다', line_start: 1, line_end: 1, quote: LINES.m_01[0], in_branch_option: null })],
      }),
    ] }],
    [TA, { title_id: TA, scenes: [
      p1Scene('a_00', {
        participants: { present_in_scene: [pis('a_00', 1, '가나다', 'char_가'), pis('a_00', 2, '라마바', 'char_나'), pis('a_00', 3, '지휘관', 'char_지휘관'), pis('a_00', 4, '레비', 'char_레비')], present_silent: [], remote_or_voice_only: [], mentioned_only: [mnt('a_00', 1, '레비아탄', 'char_레비아탄', 5)] },
        relationship_and_lore_notes: [rln('a_00', 1, 1, '가나다', '라마바'), rln('a_00', 2, 3, '경비원', '가나다')],
        clues_and_hooks: [clh('a_00', 1, 3, '경비원', '가나다')],
        forms_of_address: [foa('a_00', 1, 1, '가나다', '라마바', '라마바 씨')],
      }),
      p1Scene('a_01', {
        participants: { present_in_scene: [pis('a_01', 1, '가나다', 'char_가')], present_silent: [], remote_or_voice_only: [], mentioned_only: [] },
        clues_and_hooks: [clh('a_01', 1, 3, '단서')],
        unknown_speakers: [unk('a_01', 1, 2), unk('a_01', 2, 5)],
      }),
    ] }],
    [TR, { title_id: TR, scenes: [
      p1Scene('r_00', {
        participants: { present_in_scene: [], present_silent: [], remote_or_voice_only: [], mentioned_only: [mnt('r_00', 1, '라마바', 'char_나', 2)], document_author: { item_id: 'r_00__dca_001', name: '기록자', entity_id: null, voices: [] } },
        relationship_and_lore_notes: [rln('r_00', 1, 2, '경비원', '기록자')],
        clues_and_hooks: [clh('r_00', 1, 1, '금고'), clh('r_00', 2, 3, '오래된 기억')],
      }),
    ] }],
  ]);
  const reg = (id, name) => [id, { entity_id: id, canonical_name: name, entity_type: 'character', surface_labels: [name], is_generic_role: false, is_voice_or_handle_variant: false, is_episode_or_blabla_hero: false }];
  return {
    corpus: { titles, scenes },
    byTitle,
    registry: new Map([reg('char_가', '가나다'), reg('char_나', '라마바'), reg('char_레비', '레비'), reg('char_레비아탄', '레비아탄'), reg('char_지휘관', '지휘관'), reg('char_합침', '옛가나다')]),
    official: { entities: [{ entity_id: 'char2_지휘관__x', entity_type: 'character', canonical_name: '지휘관', qualifier: '옛 지휘관', title_ids: [TM], surface_labels: ['지휘관'] }], id_map: {}, group_map: {} },
    terms: [],
    userMerges: { id_merges: [], kind_redirects: [], late_id_merges: [{ from: 'char_합침', to: 'char_가', approval_id: '늦은 합침' }], scoped_aliases: [] },
    a2: [],
    verified: {
      D: [
        chain(1, 'initial', null, q('a_00', 1)),
        chain(2, 'continues', 'D1__001__001', q('a_01', 3), { epistemic_status: 'claimed' }),
        chain(3, 'continues', 'D1__001__002', q('m_00', 6)),
        chain(4, 'changes_from', 'D1__001__003', q('m_01', 1)),
        chain(5, 'continues', 'D1__001__004', q('m_01', 2), { order_basis: 'unknown' }),
        chain(6, 'continues', 'D1__001__005', q('r_00', 1)),
        D('D1__002__001', { subject: [surf('경비원')], pair_key: `entity:char_가 || unres:${TA}:경비원`, memo_ids: ['a_00__rln_002'], supporting_evidence: [q('a_00', 3)], progression: 'standalone' }),
        D('D1__002__002', { subject: [surf('경비원')], pair_key: `entity:char_나 || unres:${TR}:경비원`, memo_ids: ['r_00__rln_001'], claimants: [], supporting_evidence: [q('r_00', 2)], progression: 'standalone' }),
        D('D1__003__001', { subject: [ent('char_나', '라마바')], target: [ent('char_가', '가나다')], context_scope: 'branch', epistemic_status: 'claimed', claimants: [], progression: 'standalone', supporting_evidence: [q('m_00', 6)] }),
        D('D1__003__002', { subject: [ent('char_가', '옛가나다')], progression: 'standalone', pass3_status: 'unvalidated', pass3_source: 'increment_pending', semantic_validated: false, supporting_evidence: [q('a_00', 2)] }),
        D('D1__004__001', { subject: [ent('char_레비아탄', '레비아탄')], target: [ent('char_가', '가나다')], pair_key: 'entity:char_가 || entity:char_레비아탄', progression: 'standalone', supporting_evidence: [q('a_00', 5)] }),
      ],
      C: [
        C('C1__001__001', 'a_00__clh_001', 'a_01__clh_001'),
        C('C1__001__002', 'a_01__clh_001', 'm_00__clh_001'),
        C('C1__001__003', 'm_00__clh_001', 'm_01__clh_001'),
        C('C1__001__004', 'a_00__clh_001', 'r_00__clh_002', '다른 대상'),
        C('C1__001__005', 'a_01__clh_001', 'lines:m_00:2-3', '판단 보류'),
      ],
      B: [
        B(TA, 1, [{ ref: 'item', item_id: 'a_01__unk_001', unknown_id: 'unk_a_01_L0002' }], [{ ref: 'entity', entity_id: null, name: '블랙박스', entity_type: 'character' }], '정체 후보 있음', [{ ...q('a_01', 1, 2), reveals_identity: true }]),
        B(TA, 2, [{ ref: 'item', item_id: 'a_01__unk_002', unknown_id: 'unk_a_01_L0005' }], [ent('char_나', '라마바')], '판단 보류', [{ ...q('a_01', 5), reveals_identity: false }], { search_hints: ['이단'] }),
        B(TM, 1, [{ ref: 'item', item_id: 'm_00__dsp_001' }], [ent('char_나', '라마바')], '정체 후보 있음', [{ ...q('m_00', 4), reveals_identity: false }, { ...q('m_01', 3), reveals_identity: true }],
          { alternatives: [{ entity_id: 'char_가', name: '가나다', why: '같은 자리에 있었다', supporting_evidence: [q('m_00', 1)] }] }),
        B(TR, 1, [{ ref: 'item', item_id: 'r_00__dca_001' }], [], '군중·엑스트라', [{ ...q('r_00', 1), reveals_identity: false }], { link_type: 'crowd', confidence: '유력한 해석', semantic_validated: false, pass3_status: 'unvalidated' }),
      ],
      alternatives: [],
      retracted: [],
    },
    pass3Manifest: { files: { 'verified_D_relations.json': 'h1' } },
    pass3ManifestSha256: 'm1',
    pass3FileHashes: { 'verified_D_relations.json': 'h1' },
    unresolvedHooks: [{ item_id: 'r_00__clh_001', scene_id: 'r_00', title_id: TR, clue_category: 'foreshadowing', keyword: '금고', status: '짝 없음', note: '금고 안에 무엇이 있는지', budget_exhausted: false, clue_links: [] }],
    pass2DMemoIds: ['a_00__rln_001', 'a_00__rln_002', 'm_00__rln_001', 'r_00__rln_001'],
    dExcludedMemos: [],
    cUnitStatusIds: ['a_00__clh_001', 'a_01__clh_001', 'm_00__clh_001', 'm_01__clh_001', 'r_00__clh_001', 'r_00__clh_002'],
    releaseDates: new Map([[TM, { category: 'main_story', order: 1, release_date: '2022-11-04' }], [TA, { category: 'event_stories', order: 2, release_date: '2023-01-05' }], [TR, { category: 'lost_relics', order: 3, release_date: '2023-06' }]]),
    historyRows: [],
    scopes: [],
    pass3BaseIncrement: 2,
    checkWarnings: {},
    overrides: { schema_version: 'kg-overrides-0.1.0', global_surfaces: [], hook_cluster_mode: 'strict', cautions: [{ node_key: 'entity:char_나', text: '시험용 주의 글' }], scene_entity_rules: [] },
    inputHashes: { 'data/graph/manifest.json': 'x' },
    publicDiff: null,
  };
};

const made = [];
test.after(() => { for (const d of made) fs.rmSync(d, { recursive: true, force: true }); });
const bakeTo = (inputs) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-core-test-'));
  made.push(dir);
  const p = path.join(dir, DB_NAME);
  const res = bakeGraph(inputs, p);
  assert.deepEqual(res.errors, [], '가짜 입력이 오류 없이 구워져야 한다');
  return p;
};
let DB = null;
const graph = () => { if (!DB) DB = bakeTo(fakeInputs()); return openGraph(DB); };
/** LIMITS를 잠깐 바꿔 부른다 */
const withLimits = (over, f) => {
  const old = Object.fromEntries(Object.keys(over).map((k) => [k, LIMITS[k]]));
  Object.assign(LIMITS, over);
  try { return f(); } finally { Object.assign(LIMITS, old); }
};
const keys = (t) => t.candidates.map((c) => c.node_key);

test('kg-core 이름 맞추기: 낱말 경계·긴 이름 먼저·레비/레비아탄', () => {
  const g = graph();
  const a = matchNames(g, '레비아탄을 만난 레비야, 가나다는 어디?');
  assert.deepEqual(a.terms.map((t) => [t.term, keys(t)]), [['레비아탄', ['entity:char_레비아탄']], ['레비', ['entity:char_레비']], ['가나다', ['entity:char_가']]]);
  assert.deepEqual(matchNames(g, '레비아탄이 왔다').terms.map((t) => t.term), ['레비아탄']);
  assert.deepEqual(matchNames(g, '가나다라 마바').terms.map((t) => t.term), []); // 뒤에 한글이 이어지면 이름이 아니다
  g.close();
});

test('kg-core 이름 맞추기: 같은 이름 여러 대상은 모두·표시, 범위 이름은 이야기를 알 때만, 이야기가 맞으면 앞', () => {
  const g = graph();
  const a = matchNames(g, '지휘관은 누구인가');
  assert.equal(a.terms[0].ambiguous, true);
  assert.deepEqual(keys(a.terms[0]), ['entity:char_지휘관', 'entity:char2_지휘관__x']); // 기록 많은 쪽 먼저
  const b = matchNames(g, 'Chapter.04의 지휘관');
  assert.deepEqual(b.titles, [TM]);
  assert.deepEqual(keys(b.terms[0]), ['entity:char2_지휘관__x', 'entity:char_지휘관']); // 범위가 맞는 것이 앞
  const c = matchNames(g, '경비원은 누구');
  assert.deepEqual(keys(c.terms[0]), []);
  assert.equal(c.terms[0].scoped_skipped, 2);
  const d = matchNames(g, 'ALPHA STORY의 경비원');
  assert.deepEqual(keys(d.terms[0]), [`surface:경비원@${TA}`]);
  assert.deepEqual(matchNames(g, '4챕터 이야기').titles, [TM]);
  g.close();
});

test('kg-core 없는 이름: 비슷한 이름 후보만, 그 대상의 결과는 내지 않는다', () => {
  const g = graph();
  assert.equal(similarNames(g, '라마다')[0].node_key, 'entity:char_나');
  const r = callTool(g, 'get_entity_overview', { name_or_id: '라마다' });
  assert.equal(r.ok, true);
  assert.equal(r.data.not_found, true);
  assert.match(r.text, /이름 "라마다"을 찾지 못함\. 비슷한 이름: 라마바\(entity:char_나\)/);
  assert.match(r.text, /search_lore로 원문을 찾아볼 것/);
  assert.doesNotMatch(r.text, /\[대상 entity:char_나\]/);
  const p = callTool(g, 'get_pair_interactions', { a: '가나다', b: '라마다' });
  assert.match(p.text, /^b: 이름 "라마다"을 찾지 못함/);
  assert.doesNotMatch(p.text, /\[관계/);
  const h = callTool(g, 'get_hooks', { entity: '없는이름' });
  assert.match(h.text, /entity: 이름 "없는이름"을 찾지 못함/);
  g.close();
});

test('kg-core 글 형식: 주장한 사람·갈래와 미검증은 맨 앞·순서 모름·기록 표기 덧붙임', () => {
  const g = graph();
  const r = callTool(g, 'get_pair_interactions', { a: '가나다', b: '라마바' });
  assert.equal(r.ok, true);
  const t = r.text;
  assert.match(t, /\[관계 D1__001__002\] 가나다 → 라마바 · 소속 · 주장\(가나다\) · 정사 · 장면 현재 · 이어짐/);
  assert.match(t, /\[관계 D1__001__001\] 가나다 → 라마바 · 소속 · 성립 · /);
  assert.match(t, /^ {2}\[갈래\] \[관계 D1__003__001\] 라마바 → 가나다 · 소속 · 주장\(화자 미상\) · \[갈래\]/m);
  assert.match(t, /^ {2}\[미검증\] \[관계 D1__003__002\] 가나다\(기록 표기: 옛가나다\) → 라마바/m);
  assert.match(t, /앞 기록 D1__001__004 · 순서 모름/);
  assert.match(t, /앞 기록 D1__001__001 · 순서 근거 원문/);
  assert.match(t, /아래 순서는 작중 순서가 아님/);
  // 사슬 순서: 001 → 002 → … → 006
  const order = [...t.matchAll(/\[관계 (D1__001__00\d)\]/g)].map((m) => m[1]);
  assert.deepEqual(order, ['D1__001__001', 'D1__001__002', 'D1__001__003', 'D1__001__004', 'D1__001__005', 'D1__001__006']);
  // 정사가 갈래보다 먼저
  assert.ok(t.indexOf('[관계 D1__001__006]') < t.indexOf('[갈래] [관계 D1__003__001]'));
  // 호칭·함께 나온 장면
  assert.match(t, /\[Pass 1 추출\] 호칭 가나다 → 라마바: "라마바 씨" 1회\(처음 a_00, 마지막 a_00\)/);
  assert.match(t, /함께 나온 장면: 둘 다 직접 등장 3 · 한쪽 원격 0 · 한쪽은 언급만 0/);
  assert.match(t, /주의: 라마바 — 시험용 주의 글/);
  g.close();
});

test('kg-core get_pair_interactions: 상한을 넘으면 첫 기록·전환·마지막이 남고 continues가 먼저 빠진다', () => {
  const g = graph();
  const r = withLimits({ pairRecords: 5 }, () => callTool(g, 'get_pair_interactions', { a: 'entity:char_가', b: 'entity:char_나' }));
  assert.equal(r.truncated.records, 3);
  assert.deepEqual([...r.data.records].sort(), ['D1__001__001', 'D1__001__004', 'D1__001__006', 'D1__003__001', 'D1__003__002']);
  assert.match(r.text, /1쪽은 사슬을 끊지 않게 고른 5건\(사슬마다 첫 기록·전환·마지막\), 나머지 3건은 page=2부터 사슬 순서로/);
  assert.match(r.text, /…\(3건 남음\. page=2\)/);
  // 2쪽: 빠진 continues를 사슬 순서로
  const r2 = withLimits({ pairRecords: 5 }, () => callTool(g, 'get_pair_interactions', { a: 'entity:char_가', b: 'entity:char_나', page: 2 }));
  assert.deepEqual(r2.data.records, ['D1__001__002', 'D1__001__003', 'D1__001__005']);
  assert.match(r2.text, /정사 · 사슬 사이 기록 3건/);
  assert.equal(callTool(g, 'get_pair_interactions', { a: '가나다', b: '라마바', page: 9 }).ok, false);
  // standalone은 continues 다음에 빠진다
  const recs = [
    { link_id: 'x1', chain_id: 'x1', chain_seq: 0, progression: 'initial', confidence: '유력한 해석', evidence_tier: 'EXTRACTED' },
    { link_id: 'x2', chain_id: 'x1', chain_seq: 1, progression: 'continues', confidence: '유력한 해석', evidence_tier: 'EXTRACTED' },
    { link_id: 'x3', chain_id: 'x1', chain_seq: 2, progression: 'contradicts', confidence: '유력한 해석', evidence_tier: 'EXTRACTED' },
    { link_id: 'x4', chain_id: 'x1', chain_seq: 3, progression: 'continues', confidence: '유력한 해석', evidence_tier: 'EXTRACTED' },
    { link_id: 's1', chain_id: null, chain_seq: null, progression: 'standalone', confidence: '가능성', evidence_tier: 'INFERRED' },
    { link_id: 's2', chain_id: null, chain_seq: null, progression: 'standalone', confidence: '유력한 해석', evidence_tier: 'EXTRACTED' },
  ];
  assert.deepEqual(trimChains(recs, 4).kept.map((x) => x.link_id), ['x1', 'x3', 'x4', 's2']);
  g.close();
});

test('kg-core search_lore: 세 글자 이상 글귀, ??? 줄 → 정체 기록, 유실물 자리 보장, 뺀 수', () => {
  const g = graph();
  const a = callTool(g, 'search_lore', { query: '"꺼져라. 이단."' });
  assert.equal(a.ok, true);
  assert.match(a.text, /a_01 L5 \?\?\?: 꺼져라\. 이단\./);
  assert.ok(a.data.records.includes(`B:B1__${TA}__002`));
  assert.match(a.text, /\[정체 B1__event_stories__alpha__002\] "꺼져라\. 이단\." \(a_01 L5, \?\?\?\) → 정체 미정\(거론된 후보: 라마바\)/);
  assert.deepEqual(a.lines.filter((l) => l.scene_id === 'a_01'), [{ scene_id: 'a_01', from: 5, to: 5 }]);
  const b = callTool(g, 'search_lore', { query: '"누군가 엿듣고"' });
  assert.ok(b.data.records.includes(`B:B1__${TA}__001`));
  assert.match(b.text, /블랙박스\(미등록 대상\) · 정체 후보 있음/);
  // 메인 줄 6개 + 유실물 줄 1개, limit 3이면 유실물 몫 1자리가 남는다
  const c = callTool(g, 'search_lore', { query: '"붉은 열쇠"', limit: 3 });
  assert.equal(c.data.line_count, 7);
  assert.equal(c.truncated.lines, 4);
  assert.match(c.text, /줄 7줄\(3줄만, 4줄 뺌\)/);
  assert.match(c.text, /r_00 L1 기록자: 붉은 열쇠는 금고에 있다/);
  assert.match(c.text, /m_00 L1 가나다: 붉은 열쇠를 찾았다/);
  // 분류로 좁히기
  const d = callTool(g, 'search_lore', { query: '"붉은 열쇠"', category: 'lost_relics' });
  assert.equal(d.data.line_count, 1);
  // 두 글자 낱말은 이야기를 알 때만
  const e = callTool(g, 'search_lore', { query: '이단', title: TA });
  assert.match(e.text, /a_01 L5/);
  assert.match(callTool(g, 'search_lore', { query: '이단' }).text, /범위 없음\(세 글자 미만\)/);
  g.close();
});

test('kg-core get_entity_overview: 여러 대상이면 후보만, 하나면 개요, 출연 자리 나누기, 판단 보류는 밝혀진 정체가 아님', () => {
  const g = graph();
  const a = callTool(g, 'get_entity_overview', { name_or_id: '지휘관' });
  assert.equal(a.data.ambiguous, true);
  assert.deepEqual(a.data.candidates, ['entity:char_지휘관', 'entity:char2_지휘관__x']);
  assert.match(a.text, /같은 이름 여러 대상\(2\)\. node_key로 다시 부른다/);
  assert.doesNotMatch(a.text, /소속·지휘/);
  const t = callTool(g, 'get_entity_overview', { name_or_id: '지휘관', title: TM });
  assert.equal(t.data.node_key, 'entity:char2_지휘관__x');
  const b = withLimits({ overviewTitles: 2, overviewTitleQuota: 1 }, () => callTool(g, 'get_entity_overview', { name_or_id: '라마바' }));
  assert.equal(b.data.node_key, 'entity:char_나');
  assert.match(b.text, /출연 이야기 3\(2개만, 1개 뺌\)/);
  assert.match(b.text, /유실물 "잃어버린 기록" \(lost_relics__기록\) · 장면 1: 언급만 1/); // 장면 수가 적어도 유실물 몫으로 남는다
  assert.match(b.text, /메인 스토리 "Chapter\.04: 시험" \(main_story__chapter_04\) · 장면 2: 직접 등장 2/);
  assert.doesNotMatch(b.text, /ALPHA STORY" \(event_stories__alpha\) · 장면/);
  // 정체: 밝혀진 것 1(메인), 판단 보류 후보 1(알파)
  assert.deepEqual(b.data.revealed, [`B1__${TM}__001`]);
  assert.deepEqual(b.data.pending, [`B1__${TA}__002`]);
  assert.match(b.text, /정체: 이 대상으로 밝혀진 기록 1 · 후보로 거론됨\(판단 보류\) 1/);
  assert.match(b.text, /후보로 거론됨\(판단 보류\): \[정체 B1__event_stories__alpha__002\] .* → 정체 미정\(거론된 후보: 라마바\)/);
  assert.match(b.text, /\[Pass 1 추출\] 이 대상을 부르는 말: "라마바 씨" 1/);
  assert.match(b.text, /주의: 라마바 — 시험용 주의 글/);
  g.close();
});

test('kg-core get_mystery_dossier: 정체 있음·미정·군중·기록 없음(Pass 1 해소)', () => {
  const g = graph();
  const a = callTool(g, 'get_mystery_dossier', { query: '수상한 남자' });
  assert.match(a.text, /\[정체 B1__main_story__chapter_04__001\] "수상한 남자: 정체를 밝히지" \(m_00 L4, 수상한 남자\) → 라마바 · 정체 후보 있음/);
  assert.match(a.text, /공개 근거: m_01 L3 \(Chapter\.04: 시험 · 공개 2022-11-04\) "수상한 남자: 나는 라마바다" {3}\(정체가 드러나는 줄\)/);
  assert.match(a.text, /대안: 가나다 — 까닭 같은 자리에 있었다 \(기록에 적힌 대안\)/);
  const b = callTool(g, 'get_mystery_dossier', { query: '"꺼져라. 이단."' });
  assert.match(b.text, /→ 정체 미정\(거론된 후보: 라마바\)/);
  assert.doesNotMatch(b.text, /→ 라마바 · 정체 후보 있음/);
  assert.match(b.text, /찾을 낱말: 이단/);
  const c = callTool(g, 'get_mystery_dossier', { query: '기록자' });
  assert.match(c.text, /\[정체 B1__lost_relics__기록__001\] 문서 작성자 "기록자" \(r_00\) → 군중으로 분류\(정체를 찾지 않음\) \[미검증\]/);
  const d = callTool(g, 'get_mystery_dossier', { query: '4', scene_id: 'm_01' });
  assert.match(d.text, /\[Pass 1 추출\] 미상 화자 \?\?\? "나는 누구일까" · m_01 L4/);
  assert.match(d.text, /\[Pass 1 추출\] 같은 장면에서 풀림: 가나다 · m_01 L1 \(정체 기록 없음, Pass 1 판단\)/);
  assert.equal(callTool(g, 'get_mystery_dossier', { query: 'x', scene_id: 'm_99' }).ok, false);
  g.close();
});

test('kg-core get_hooks: 가까운 것부터, 두 번 넘게 건넌 것은 수만, 쪽 나눔, 다른 대상은 안 따라감, 안 풀린 단서', () => {
  const g = graph();
  const a = callTool(g, 'get_hooks', { keyword: '경비원' });
  assert.equal(a.ok, true);
  assert.deepEqual(a.data.links, ['C1__001__001', 'C1__001__002', 'C1__001__005']);
  assert.match(a.text, /두 번 넘게 건너야 닿는 연결 1건\(내지 않음\)/);
  assert.doesNotMatch(a.text, /C1__001__003|C1__001__004/);
  assert.match(a.text, /\[단서 C1__001__001\] 단서 「경비원」 a_00 L3 "가나다: 경비원이 문을 지킨다" ↔ 공개 「단서」 a_01 L3 · 같은 대상 · 공개 앞뒤: 같은 이야기 · 건넌 수 1/);
  assert.match(a.text, /약한 연결\(판단 보류\)/);
  assert.match(a.text, /단서 묶음 #\d+ · 끝점 4 · 걸린 이야기 2/);
  const p1 = withLimits({ hookPage: 2 }, () => callTool(g, 'get_hooks', { keyword: '경비원' }));
  assert.deepEqual(p1.data.links, ['C1__001__001', 'C1__001__002']);
  assert.match(p1.text, /…\(1건 남음\. page=2\)/);
  const p2 = withLimits({ hookPage: 2 }, () => callTool(g, 'get_hooks', { keyword: '경비원', page: 2 }));
  assert.deepEqual(p2.data.links, ['C1__001__005']);
  const o = callTool(g, 'get_hooks', { keyword: '금고', status: 'open' });
  assert.match(o.text, /\[안 풀린 단서 r_00__clh_001\] 금고 — 짝 없음 · r_00 L1 {2}\(Pass 2 판정\)/);
  assert.match(o.text, /금고 안에 무엇이 있는지/);
  assert.equal(callTool(g, 'get_hooks', { status: 'open' }).ok, false);
  assert.equal(callTool(g, 'get_hooks', {}).ok, false);
  // 같은 거리면 같은 대상 연결이 먼저, 판단 보류 연결은 뒤(2차 검토 12-11): C1__001__005(판단 보류)는 cluster_seq가 앞서도 C1__001__001 뒤
  assert.deepEqual(callTool(g, 'get_hooks', { keyword: '단서' }).data.links, ['C1__001__002', 'C1__001__001', 'C1__001__005', 'C1__001__003']);
  g.close();
});

test('kg-core get_scene_lines: 앞뒤 4줄, 100줄 상한, 없는 장면, 여러 범위', () => {
  const g = graph();
  const a = callTool(g, 'get_scene_lines', { scene_id: 'm_01', from: 10, to: 12 });
  assert.deepEqual(a.lines, [{ scene_id: 'm_01', from: 6, to: 16 }]);
  assert.match(a.text, /^\[원문 m_01 L0006-L0016 \/ 전체 120줄\] 메인 스토리 "Chapter\.04: 시험" · 장면 "m_01 부제" · 공개 2022-11-04 · 장면 현재/);
  const b = callTool(g, 'get_scene_lines', { scene_id: 'm_01', from: 1, to: 120 });
  assert.deepEqual(b.lines, [{ scene_id: 'm_01', from: 1, to: 100 }]);
  assert.match(b.text, /이어 읽기: from=101/);
  const c = callTool(g, 'get_scene_lines', { scene_id: 'm_99' });
  assert.equal(c.ok, false);
  assert.deepEqual(c.data.suggestions, ['m_00', 'm_01']);
  // 여러 범위: 겹침은 합치고, 틀린 칸만 오류 줄
  const d = callTool(g, 'get_scene_lines', { ranges: ['m_00:1-2', 'm_00:2-3', 'zz:1-2', 'a_00:2', 'bad range'] });
  assert.equal(d.ok, true);
  assert.deepEqual(d.lines, [{ scene_id: 'a_00', from: 1, to: 5 }, { scene_id: 'm_00', from: 1, to: 6 }]);
  assert.match(d.text, /오류: ranges\[2\] "zz:1-2": 없는 장면/);
  assert.match(d.text, /오류: ranges\[4\] "bad range": 꼴이 틀렸다/);
  assert.equal((d.text.match(/\[원문 m_00/g) ?? []).length, 1);
  // 합쳐 150줄 상한(여기서는 10줄로 줄여 본다): 뒤 범위부터 자르고 이어 읽을 자리를 적는다
  const e = withLimits({ sceneRangesTotal: 10 }, () => callTool(g, 'get_scene_lines', { ranges: ['m_00:1-3', 'm_01:10-20'] }));
  assert.deepEqual(e.lines, [{ scene_id: 'm_00', from: 1, to: 6 }, { scene_id: 'm_01', from: 6, to: 9 }]);
  assert.match(e.text, /m_01 L10-24을 뺐다\(이어 읽기: m_01:10-24\)/);
  // scene_id와 함께, 6칸, 형이 틀림
  assert.equal(callTool(g, 'get_scene_lines', { scene_id: 'm_00', ranges: ['m_00:1-2'] }).ok, false);
  assert.equal(callTool(g, 'get_scene_lines', { ranges: ['a_00', 'a_01', 'm_00', 'm_01', 'r_00', 'a_00:1'] }).ok, false);
  assert.equal(callTool(g, 'get_scene_lines', { ranges: [1, 2] }).ok, false);
  assert.equal(callTool(g, 'get_scene_lines', {}).ok, false);
  g.close();
});

test('kg-core 미반영 이야기 줄', () => {
  const inp = fakeInputs();
  inp.pass2DMemoIds = inp.pass2DMemoIds.filter((x) => x !== 'r_00__rln_001'); // 유실물: D에 없는 메모 → pass1
  const g = openGraph(bakeTo(inp));
  const a = callTool(g, 'search_lore', { query: '"금고에 있다"' });
  assert.match(a.text, /그래프 미반영: 유실물 "잃어버린 기록"\(Pass 1까지만\) — 이 이야기의 관계·단서 기록이 없다는 것은 작중에 없다는 뜻이 아니다\./);
  assert.deepEqual(a.data.unreflected, [TR]);
  const s = callTool(g, 'get_scene_lines', { scene_id: 'r_00' });
  assert.match(s.text, /그래프 반영 pass1\(Pass 1까지만\)/);
  // 빈 묶음 이유: 그래프 미반영 이야기
  const p = firstPack(g, '잃어버린 기록에서 무슨 일이');
  assert.equal(p.data.empty_reason, '그래프 미반영 이야기');
  assert.match(p.text, /그래프 미반영: 유실물 "잃어버린 기록"/);
  g.close();
});

const PACK_Q = "ALPHA STORY에서 '누군가 엿듣고 있다'라고 말한 ???는 누구이며 가나다와 라마바는 어떤 관계인가?";

test('kg-core firstPack: 같은 질문은 같은 결과, 예산, lines가 실린 원문을 덮음, 빈 묶음 이유', () => {
  const g = graph();
  const a = firstPack(g, PACK_Q);
  const g2 = graph();
  const b = firstPack(g2, PACK_Q);
  assert.equal(a.text, b.text);
  assert.deepEqual(a.scenes, b.scenes);
  assert.deepEqual(a.lines, b.lines);
  assert.deepEqual(a.pack_scenes, b.pack_scenes);
  assert.ok(a.data.records.length > 0);
  assert.ok(a.data.records.includes(`B:B1__${TA}__001`));
  assert.ok(a.candidate_count > 0);
  assert.equal(a.scenes[0].score >= a.scenes[a.scenes.length - 1].score, true);
  assert.ok(a.data.tools.includes('get_pair_interactions') && a.data.tools.includes('get_mystery_dossier'));
  // lines가 글에 실린 원문(원문 덩어리 줄과 인용 근거)을 모두 덮는다
  const covered = (sid, n) => a.lines.some((l) => l.scene_id === sid && l.from <= n && n <= l.to);
  let cur = null;
  for (const line of a.text.split('\n')) {
    const h = /^\[원문 (\S+) /.exec(line);
    if (h) { cur = h[1]; continue; }
    const m = /^L(\d{4}) /.exec(line);
    if (m && cur) assert.ok(covered(cur, Number(m[1])), `${cur} L${m[1]}`);
    const ev = /(?:근거|공개 근거): (\S+) L(\d+)(?:-(\d+))? .*"/.exec(line);
    if (ev) for (let n = Number(ev[2]); n <= Number(ev[3] ?? ev[2]); n += 1) assert.ok(covered(ev[1], n), `${ev[1]} L${n}`);
  }
  assert.ok(a.data.raw_scenes.length > 0);
  // 예산
  const small = firstPack(g, PACK_Q, { chars: 1500 });
  assert.ok(small.text.length <= 1500, `${small.text.length}`);
  assert.ok(small.data.cut.records_budget + small.data.cut.scenes_budget + small.data.cut.head > 0);
  assert.match(small.text, /줄인 수\(자리별\):/);
  const few = firstPack(g, PACK_Q, { records: 2, recordQuota: 1 });
  assert.equal(few.data.records.length, 2);
  // 빈 묶음 이유
  assert.equal(firstPack(g, '아무것도 없는 질문').data.empty_reason, '이름 못 찾음');
  assert.equal(firstPack(g, '레비는 어떤 니케?').data.empty_reason, '기록 없음');
  assert.match(firstPack(g, '아무것도 없는 질문').text, /근거 묶음 비어 있음: 이름 못 찾음/);
  g.close();
  g2.close();
});

/** 쪽을 다 넘겨 모은다 */
const allPages = (g, name, args) => {
  const out = [];
  for (let page = 1; page <= 50; page += 1) {
    const r = callTool(g, name, { ...args, page });
    assert.equal(r.ok, true, `${name} page ${page}: ${r.error}`);
    out.push(r);
    if (page >= r.data.pages) break;
  }
  return out;
};

test('kg-core 도구 결과 글 상한: 넘지 않고 page로 이어지며, 쪽을 다 넘기면 처음 수와 맞는다(2차 검토 12-11)', () => {
  const g = graph();
  withLimits({ toolChars: 900 }, () => {
    // 쌍: 모든 쪽의 기록을 합치면 처음 기록 수(8)와 같고 겹치지 않는다
    const pr = allPages(g, 'get_pair_interactions', { a: '가나다', b: '라마바' });
    assert.ok(pr.length > 1);
    const recs = pr.flatMap((r) => r.data.records);
    assert.equal(recs.length, pr[0].data.total);
    assert.equal(new Set(recs).size, recs.length);
    for (const r of pr) assert.ok(r.text.length <= 900, `${r.text.length}`);
    assert.match(pr[0].text, /…\(\d+건 남음\. page=2\)/);
    // 대상 개요: 덩어리 수를 합치면 처음 수와 같다
    const ov = allPages(g, 'get_entity_overview', { name_or_id: '라마바' });
    assert.ok(ov.length > 1);
    assert.equal(ov.reduce((n, r) => n + r.data.items, 0), ov[0].data.items_total);
    for (const r of ov) assert.ok(r.text.length <= 900, `${r.text.length}`);
    assert.match(ov[1].text, /^\[대상 entity:char_나\] 라마바 · page 2\(앞 쪽에 이어서\)/);
    // 단서: 연결을 합치면 처음 수와 같다
    const hk = allPages(g, 'get_hooks', { keyword: '단서' });
    assert.ok(hk.length > 1);
    assert.deepEqual(hk.flatMap((r) => r.data.links), ['C1__001__002', 'C1__001__001', 'C1__001__005', 'C1__001__003']);
    for (const r of hk) assert.ok(r.text.length <= 900, `${r.text.length}`);
    // 찾기·정체 찾기
    const sl = allPages(g, 'search_lore', { query: '"붉은 열쇠"' });
    for (const r of sl) assert.ok(r.text.length <= 900, `${r.text.length}`);
    assert.equal(sl.flatMap((r) => r.data.records).length, Math.min(LIMITS.loreRecords, new Set(sl.flatMap((r) => r.data.records)).size));
    const ds = allPages(g, 'get_mystery_dossier', { query: '라마바' });
    for (const r of ds) assert.ok(r.text.length <= 900, `${r.text.length}`);
    assert.equal(ds.flatMap((r) => r.data.records).length, ds[0].data.records_total);
    // 원문: 줄 상한보다 글자 상한이 먼저 닿으면 거기서 끊고 이어 읽을 자리를 적는다
    const sc = callTool(g, 'get_scene_lines', { scene_id: 'm_01', from: 1, to: 120 });
    assert.ok(sc.text.length <= 900, `${sc.text.length}`);
    assert.ok(sc.data.next_from > 1 && sc.data.next_from < 101);
    assert.match(sc.text, new RegExp(`900자에서 잘랐다\\. 이어 읽기: from=${sc.data.next_from}`));
    const rg = callTool(g, 'get_scene_lines', { ranges: ['m_01:1-60', 'm_00'] });
    assert.ok(rg.text.length <= 900, `${rg.text.length}`);
    assert.match(rg.text, /900자 상한으로 잘랐다/);
  });
  assert.equal(callTool(g, 'get_entity_overview', { name_or_id: '라마바', page: 2 }).ok, false); // 상한 안이면 1쪽뿐
  g.close();
});

test('kg-core 대상 개요: 표기는 이름별로 묶어 한글로(안쪽 값 이름·title_id를 내지 않음), 목록 기록은 줄인 꼴', () => {
  const g = graph();
  const a = callTool(g, 'get_entity_overview', { name_or_id: '가나다' });
  assert.match(a.text, /^ {2}표기: 옛가나다\(합쳐진 이름\)$/m);
  const b = callTool(g, 'get_entity_overview', { name_or_id: '라마바' });
  assert.match(b.text, /수상한 남자\(정체 기록 · Chapter\.04: 시험\)/);
  for (const t of [a.text, b.text]) {
    assert.doesNotMatch(t, /(alias_a2|alias_user|identity_b|merged_label|canonical)/);
    assert.doesNotMatch(t, /표기:.*@/);
  }
  // 줄인 꼴: 머리줄 + 설명 + 근거 위치(인용 없음)
  assert.match(a.text, /\[관계 D1__001__001\] 가나다 → 라마바 .*\n {4}설명: .*\n {4}근거 위치: a_00 L1\n/);
  assert.doesNotMatch(a.text, /근거: a_00 L1 \(/);
  // 첫 묶음의 대상 줄도 같은 꼴
  assert.match(firstPack(g, '가나다와 라마바').text, /표기: 옛가나다\(합쳐진 이름\)/);
  g.close();
});

test('kg-core refs: 위치만 적은 근거는 refs, 글로 실은 줄은 lines, 둘은 겹치지 않는다', () => {
  const g = graph();
  const overlap = (r) => r.refs.some((x) => r.lines.some((y) => y.scene_id === x.scene_id && !(x.to < y.from || x.from > y.to)));
  const calls = [
    ['search_lore', { query: '"붉은 열쇠"' }], ['get_entity_overview', { name_or_id: '라마바' }], ['get_pair_interactions', { a: '가나다', b: '라마바' }],
    ['get_mystery_dossier', { query: '수상한 남자' }], ['get_hooks', { keyword: '경비원' }], ['get_scene_lines', { scene_id: 'a_00' }], ['first_pack', { question: PACK_Q }],
  ];
  for (const [n, a] of calls) {
    const r = callTool(g, n, a);
    assert.ok(Array.isArray(r.refs), n);
    assert.equal(overlap(r), false, n);
  }
  // 개요의 근거 위치(줄인 꼴)는 refs
  const ov = callTool(g, 'get_entity_overview', { name_or_id: '가나다' });
  assert.deepEqual(ov.refs, [{ scene_id: 'a_00', from: 1, to: 1 }, { scene_id: 'a_00', from: 5, to: 5 }, { scene_id: 'r_00', from: 1, to: 1 }]);
  assert.deepEqual(ov.lines, []);
  // 정체 찾기: 그 밖 근거(위치만)는 refs, 공개 근거 인용은 lines
  const ds = callTool(g, 'get_mystery_dossier', { query: '수상한 남자' });
  assert.ok(ds.lines.some((l) => l.scene_id === 'm_01' && l.from <= 3 && 3 <= l.to));
  assert.ok(ds.refs.length === 0 || ds.refs.every((x) => x.scene_id !== 'm_01' || x.from > 3 || x.to < 3));
  // 단서: 인용 없이 위치만 적은 공개 쪽 끝점은 refs
  const hk = callTool(g, 'get_hooks', { keyword: '경비원' });
  assert.ok(hk.refs.some((x) => x.scene_id === 'm_00' && x.from <= 2 && x.to >= 3), JSON.stringify(hk.refs)); // 공개 쪽 m_00 L1(항목)·L2-3(줄 범위)
  g.close();
});

test('kg-core firstPack 자리: 원문 자리가 비지 않음·이미 근거로 실린 줄을 다시 싣지 않음·예산을 반으로 주면 자리도 같은 비율', () => {
  const g = graph();
  const a = firstPack(g, PACK_Q);
  assert.ok(a.data.raw_scenes.length > 0);
  assert.ok(a.data.slots.raw > 0);
  assert.equal(a.data.slots.head_cap, 4000);
  assert.equal(a.data.slots.raw_min, 8000);
  // 근거 인용으로 실린 줄(장면·줄)과 원문 자리의 줄이 겹치지 않는다
  const quoted = new Set();
  const raw = new Set();
  let cur = null;
  let inRaw = false;
  for (const line of a.text.split('\n')) {
    if (line.startsWith('== 원문')) { inRaw = true; continue; }
    const h = /^\[원문 (\S+) /.exec(line);
    if (h) { cur = h[1]; continue; }
    const m = /^L(\d{4}) /.exec(line);
    if (m && inRaw) { const k = `${cur}:${Number(m[1])}`; assert.ok(!raw.has(k), k); raw.add(k); }
    const ev = /(?:근거|공개 근거): (\S+) L(\d+)(?:-(\d+))? .*"/.exec(line);
    if (ev && !inRaw) for (let n = Number(ev[2]); n <= Number(ev[3] ?? ev[2]); n += 1) quoted.add(`${ev[1]}:${n}`);
  }
  assert.ok(raw.size > 0);
  for (const k of raw) assert.ok(!quoted.has(k), `원문 자리에 다시 실림: ${k}`);
  assert.match(a.text, /이미 기록 근거로 실린 \d+줄은 다시 싣지 않았다/);
  // 예산이 작아도 원문 자리는 기록에 밀려 비지 않는다(1차 구현은 원문부터 줄였다)
  const small = firstPack(g, PACK_Q, { chars: 3000 });
  assert.ok(small.text.length <= 3000);
  assert.ok(small.data.raw_scenes.length > 0);
  assert.ok(small.data.slots.raw >= Math.min(small.data.slots.raw_min, a.data.slots.raw) || small.data.slots.raw > 0);
  // 반으로 주면 자리도 같은 비율
  const half = firstPack(g, PACK_Q, { chars: 15000 });
  assert.equal(half.data.slots.head_cap, 2000);
  assert.equal(half.data.slots.raw_min, 4000);
  assert.ok(half.text.length <= 15000);
  g.close();
});

test('kg-core callTool: 틀린 인자·없는 도구, 일곱 도구가 모두 불림, 좁은 꼴, first_pack text = firstPack text', () => {
  const g = graph();
  assert.equal(callTool(g, 'no_such_tool', {}).ok, false);
  assert.match(callTool(g, 'search_lore', { query: 'x', extra: 1 }).error, /정의에 없는 인자: extra/);
  assert.match(callTool(g, 'search_lore', { query: 3 }).error, /query는 문자열/);
  assert.match(callTool(g, 'search_lore', {}).error, /빠진 인자: query/);
  assert.match(callTool(g, 'search_lore', { query: 'x', limit: 1.5 }).error, /limit는 정수/);
  assert.match(callTool(g, 'search_lore', { query: 'x', category: 'nope' }).error, /category는/);
  assert.equal(callTool(g, 'search_lore', 'x').ok, false);
  const args = {
    search_lore: { query: '"붉은 열쇠"' }, get_entity_overview: { name_or_id: '가나다' }, get_pair_interactions: { a: '가나다', b: '라마바' },
    get_mystery_dossier: { query: '수상한 남자' }, get_hooks: { keyword: '경비원' }, get_scene_lines: { scene_id: 'a_00' }, first_pack: { question: PACK_Q },
  };
  assert.equal(TOOL_DEFS.length, 7);
  assert.equal(TOOL_DEFS[6].name, 'first_pack');
  assert.equal(TOOL_DEFS[6].chat, false);
  for (const d of TOOL_DEFS) {
    const r = callTool(g, d.name, args[d.name]);
    assert.equal(r.ok, true, d.name);
    assert.equal(typeof r.text, 'string');
    assert.ok(Array.isArray(r.lines));
    // 좁은 꼴: object·properties·required·additionalProperties false, 값은 string·integer·boolean(+enum), 배열은 ranges(문자열)만
    const p = d.parameters;
    assert.deepEqual(Object.keys(p).sort(), ['additionalProperties', 'properties', 'required', 'type']);
    assert.equal(p.type, 'object');
    assert.equal(p.additionalProperties, false);
    for (const [k, v] of Object.entries(p.properties)) {
      assert.equal(typeof v.description, 'string');
      if (v.type === 'array') {
        assert.equal(k, 'ranges');
        assert.deepEqual(v.items, { type: 'string' });
        assert.ok(Number.isInteger(v.maxItems));
        assert.deepEqual(Object.keys(v).sort(), ['description', 'items', 'maxItems', 'type']);
      } else {
        assert.ok(['string', 'integer', 'boolean'].includes(v.type), `${d.name}.${k}`);
        for (const x of Object.keys(v)) assert.ok(['type', 'description', 'enum'].includes(x), `${d.name}.${k}.${x}`);
      }
    }
    for (const r2 of p.required) assert.ok(r2 in p.properties);
    // 설명: 언제 쓰는지 + 쓰지 말아야 할 때(한 문장짜리 없음)
    assert.ok(d.description.split(/[.!?]\s|다\.\s?/).filter((x) => x.trim()).length >= 2, d.name);
    assert.match(d.description, /(쓰지|보지|부르지) 않/, d.name);
  }
  assert.equal(callTool(g, 'first_pack', { question: PACK_Q }).text, firstPack(g, PACK_Q).text);
  // 같은 인자면 text가 같다
  assert.equal(callTool(g, 'get_entity_overview', { name_or_id: '가나다' }).text, callTool(g, 'get_entity_overview', { name_or_id: '가나다' }).text);
  g.close();
});

test('kg-core: 도구 일곱 개를 부르는 동안 표준 출력 0글자(자식 프로세스)', () => {
  const db = DB ?? (graph().close(), DB);
  const core = path.join(path.dirname(fileURLToPath(import.meta.url)), 'graph', 'kg-core.mjs');
  const code = `
    const { openGraph, callTool, TOOL_DEFS } = await import(${JSON.stringify(core)});
    const g = openGraph(${JSON.stringify(db)});
    const args = { search_lore: { query: '"붉은 열쇠"' }, get_entity_overview: { name_or_id: '라마다' }, get_pair_interactions: { a: '가나다', b: '라마바' },
      get_mystery_dossier: { query: '수상한 남자' }, get_hooks: { keyword: '경비원' }, get_scene_lines: { ranges: ['a_00', 'zz:1-2'] }, first_pack: { question: '가나다와 라마바' } };
    let n = 0;
    for (const d of TOOL_DEFS) { const r = callTool(g, d.name, args[d.name]); if (r.ok) n += 1; }
    callTool(g, 'no_such', {});
    g.close();
    if (n !== 7) process.exitCode = 3;
  `;
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.equal(r.stdout, '');
});

test('kg-core gate: 출력이 scoreRun에 그대로 들어간다(가짜 정답)', () => {
  const g = graph();
  const run = runGateQuestions(g, [{ question_id: 'Q1', type: 'relationship', question: PACK_Q }, { question_id: 'Q2', type: 'other', question: '아무것도 없는 질문' }], { contentHash: 'h', dbLabel: 'x.db', now: new Date('2026-12-11T00:00:00Z') });
  assert.equal(run.pack_version, 'kg-pack-1.4');
  assert.equal(run.graph.meta.schema_version, 'kg-0.1.0');
  assert.equal(run.results[0].question_id, 'Q1');
  assert.ok(run.results[0].top.length > 0 && run.results[0].top.length <= 50);
  assert.deepEqual(Object.keys(run.results[0].top[0]).sort(), ['scene_id', 'score']);
  const top1 = run.results[0].top[0].scene_id;
  const score = scoreRun(run, [{ question_id: 'Q1', evidence: [{ scene_id: top1, required: true }, { scene_id: 'zz', required: false }] }]);
  assert.equal(score.rows[0]['hit@10'], 1);
  assert.equal(score.overall.questions, 1);
  assert.deepEqual(score.missing_answers, ['Q2']);
  g.close();
});

// kg-pack-1.1(지시서 GRAPH_RAG_PASS4_P42_PACK11.md): 장면 순위와 원문 자리 고르기
let DB11 = null;
/**
 * 1.1 시험용 그래프: m_01에 합쳐진 이름 '옛가나다'로 언급된 줄, a_01에 이름 아닌 묘사형 화자 '검은 그림자',
 * 라마바의 다른 표기 '라선배'(a_00에서만 그 표기로 언급), 대상으로 등록되지 않은 출연 표기 '은색 금고'(m_00)를 더했다
 */
const graph11 = () => {
  if (!DB11) {
    const inputs = fakeInputs();
    inputs.byTitle.get(TM).scenes[1].participants.mentioned_only.push(mnt('m_01', 3, '옛가나다', 'char_합침', 1));
    inputs.byTitle.get(TM).scenes[0].participants.mentioned_only.push(mnt('m_00', 1, '은색 금고', null, 1));
    inputs.byTitle.get(TA).scenes[0].participants.mentioned_only.push(mnt('a_00', 2, '라선배', 'char_나', 2));
    inputs.registry.get('char_나').surface_labels = ['라마바', '라선배'];
    inputs.byTitle.get(TA).scenes[1].descriptor_speakers.push({ item_id: 'a_01__dsp_001', speaker_label: '검은 그림자', line_start: 2, line_end: 2, quote: LINES.a_01[1], speaking_style: '낮은 말투', target_addressed: null, contextual_clues: [], resolved_in_same_scene_to: null });
    DB11 = bakeTo(inputs);
  }
  return openGraph(DB11);
};
/** 1.1의 글귀·기록 가중치(1.2 기본값은 모두 0. budget으로 켠다) */
const V11 = { recordWeight: 0.5, revealWeight: 1, phraseWeight: 1.5, wordWeight: 1 };
const termOf = (p, term) => p.data.terms.find((t) => t.term === term);
const partsOf = (p, sid) => p.scenes.find((s) => s.scene_id === sid)?.parts ?? null;

test('kg-pack-1.1 R1: 별칭류(합쳐진 이름)는 그 표기가 적힌 장면만, 대표 이름·표기는 출연 장면 전체', () => {
  const g = graph11();
  const alias = firstPack(g, '옛가나다는 누구');
  assert.equal(alias.data.pack_version, 'kg-pack-1.4');
  assert.equal(PACK_VERSION, 'kg-pack-1.4');
  assert.match(alias.text, /^\[첫 묶음 kg-pack-1\.4\] /);
  const t = termOf(alias, '옛가나다');
  assert.deepEqual(t.candidates, ['entity:char_가']); // 대상 고르기는 그대로
  assert.equal(t.scenes, 1); // 표기가 적힌 m_01뿐(1.0은 가나다의 출연 장면 전체)
  assert.deepEqual(alias.scenes.filter((s) => s.parts.term > 0).map((s) => s.scene_id), ['m_01']);
  const canon = firstPack(g, '가나다는 누구');
  assert.equal(termOf(canon, '가나다').scenes, 4); // 대표 이름은 출연 장면 전체(a_00·a_01·m_00·m_01)
  assert.deepEqual(canon.scenes.filter((s) => s.parts.term > 0).map((s) => s.scene_id).sort(), ['a_00', 'a_01', 'm_00', 'm_01']);
  // 2차 고침: 종류가 label이어도 대표 이름과 글자가 다르면 표기가 적힌 장면만
  const lb = firstPack(g, '라선배는 누구');
  const tl = termOf(lb, '라선배');
  assert.deepEqual(tl.candidates, ['entity:char_나']);
  assert.equal(matchNames(g, '라선배는 누구').terms[0].candidates[0].name_kind, 'label');
  assert.equal(tl.scenes, 1);
  assert.deepEqual(lb.scenes.filter((s) => s.parts.term > 0).map((s) => s.scene_id), ['a_00']);
  assert.ok(termOf(firstPack(g, '라마바는 누구'), '라마바').scenes >= 4); // 대표 이름은 그대로 출연 전체
  g.close();
});

test('kg-pack-1.1 R8: 이름 색인에 없는 출연 표기가 열쇠로 점수를 준다', () => {
  const g = graph11();
  assert.deepEqual(matchNames(g, '은색 금고는 어디에').terms, []); // 이름이 아니다
  const p = firstPack(g, '은색 금고는 어디에');
  assert.deepEqual(p.data.terms.map((x) => [x.term, x.source, x.scenes]), [['은색 금고', 'surface', 1]]);
  assert.equal(p.scenes[0].scene_id, 'm_00');
  assert.ok(p.scenes[0].parts.term > 0);
  assert.match(p.text, /^그 밖에 잡힌 낱말: 표기 '은색 금고' 1장면$/m);
  assert.deepEqual(p.data.phrases, []); // 잡힌 자리는 드문 낱말로 다시 세지 않는다
  g.close();
});

test('kg-pack-1.1 R2: 후보를 못 고른 이름도 표기가 적힌 장면에 점수를 주고, 대상은 고르지 않는다', () => {
  const g = graph11();
  const p = firstPack(g, '경비원은 누구');
  const t = termOf(p, '경비원');
  assert.deepEqual(t.candidates, []);
  assert.equal(t.scenes, 2); // 이야기마다 다른 경비원이 적힌 a_00·r_00
  assert.ok(partsOf(p, 'a_00').term > 0 && partsOf(p, 'r_00').term > 0);
  assert.deepEqual(p.data.nodes, []);
  assert.deepEqual(p.data.pairs, []);
  assert.deepEqual(p.data.scoped_skipped, [{ term: '경비원', count: 2 }]);
  assert.match(p.text, /"경비원" → 이야기마다 다른 대상\(2\)\. 질문에서 이야기를 찾지 못해 고르지 않았다 · 표기가 적힌 장면 2/);
  g.close();
});

test('kg-pack-1.1 R3: 호칭·단서 낱말·묘사형 화자·??? 열쇠가 점수를 주고, 이름과 같은 글자열은 두 번 세지 않는다', () => {
  const g = graph11();
  // 호칭: 이름 '라마바'와 자리가 겹치는 더 긴 열쇠 '라마바 씨'는 따로 센다
  const a = firstPack(g, '라마바 씨는 어디에');
  assert.deepEqual([termOf(a, '라마바 씨').source, termOf(a, '라마바 씨').scenes], ['address', 1]);
  assert.equal(termOf(a, '라마바').source, 'name');
  assert.equal(a.scenes[0].scene_id, 'a_00');
  assert.match(a.text, /^그 밖에 잡힌 낱말: 호칭 '라마바 씨' 1장면$/m);
  // 단서 낱말: 긴 것 먼저, 열쇠끼리 겹치지 않는다. 잡힌 자리는 '드문 낱말'로 다시 세지 않는다
  const c = firstPack(g, '붉은 열쇠의 주인은');
  assert.deepEqual(c.data.terms.map((x) => [x.term, x.source, x.scenes]), [['붉은 열쇠의 주인', 'clue', 1]]);
  assert.deepEqual(c.data.phrases, []);
  assert.equal(c.scenes[0].scene_id, 'm_01');
  assert.deepEqual(c.data.clue_terms.sort(), ['붉은 열쇠', '붉은 열쇠의 주인']); // 단서 재료 모으기는 그대로
  // 묘사형 화자(이름 아님)
  const d = firstPack(g, '검은 그림자의 정체');
  assert.deepEqual([termOf(d, '검은 그림자').source, termOf(d, '검은 그림자').scenes], ['descriptor', 1]);
  assert.ok(partsOf(d, 'a_01').term > 0);
  // ???: 질문에 미상·???·정체불명이 있을 때만
  const u = firstPack(g, '미상의 화자는 누구');
  assert.deepEqual([termOf(u, '???').source, termOf(u, '???').scenes], ['unknown', 2]);
  assert.ok(partsOf(u, 'a_01').term > 0 && partsOf(u, 'm_01').term > 0);
  assert.equal(termOf(firstPack(g, '정체 불명의 목소리'), '???').scenes, 2);
  assert.equal(termOf(firstPack(g, '화자는 누구'), '???'), undefined);
  // 이름과 같은 글자열(호칭 '가나다', 묘사형 화자 '수상한 남자', 단서 낱말 '경비원'): 이름 낱말 하나로 합치고 두 번 세지 않는다
  const n = firstPack(g, '가나다는 누구');
  assert.deepEqual(n.data.terms.map((x) => [x.term, x.source, x.sources]), [['가나다', 'name', ['name', 'address']]]);
  assert.equal(partsOf(n, 'm_00').term, termOf(n, '가나다').weight); // m_00은 출연 장면이자 호칭 장면: 한 번만
  assert.deepEqual(termOf(firstPack(g, '수상한 남자'), '수상한 남자').sources, ['name', 'descriptor']);
  assert.deepEqual(termOf(firstPack(g, '경비원'), '경비원').sources, ['name', 'clue']);
  g.close();
});

test('kg-pack-1.1 R3 3차: 더 긴 열쇠에 통째로 덮인 이름은 장면 점수가 없고 대상 고르기에는 남는다', () => {
  const g = graph11();
  const a = firstPack(g, '라마바 씨는 어디에', V11);
  const t = termOf(a, '라마바');
  assert.deepEqual(t.covered_by, ['라마바 씨']);
  assert.deepEqual(t.candidates, ['entity:char_나']);
  assert.deepEqual(a.data.nodes, ['entity:char_나']); // 대상 고르기는 그대로
  assert.deepEqual(a.scenes.filter((s) => s.parts.term > 0).map((s) => s.scene_id), ['a_00']); // 열쇠 '라마바 씨'의 장면만
  assert.ok(a.scenes.some((s) => s.parts.record > 0)); // 기록 무게에는 그대로 쓴다
  // 덮이지 않은 자리가 하나라도 있으면 점수를 준다
  const b = firstPack(g, '라마바 씨와 라마바');
  assert.equal(termOf(b, '라마바').covered_by, undefined);
  assert.ok(partsOf(b, 'm_00').term > 0 && partsOf(b, 'r_00').term > 0);
  g.close();
});

test('kg-pack-1.1 R4:장면의 기록 점수는 걸린 기록의 합이 아니라 가장 큰 값 하나, 상한 ×1', () => {
  const g = graph11();
  assert.equal(PACK.recordCapRatio, 1);
  // 가나다↔라마바 기록이 m_01에는 둘 이상(사슬 4·5), a_01에는 하나(사슬 2) 걸린다. 무게가 같으면 기록 점수도 같다
  const p = firstPack(g, '가나다와 라마바', { ...V11, recordCapRatio: 100 });
  const w = 0.5 * (termOf(p, '가나다').weight + termOf(p, '라마바').weight);
  assert.equal(partsOf(p, 'm_01').record, Number(w.toFixed(3)));
  assert.equal(partsOf(p, 'a_01').record, partsOf(p, 'm_01').record);
  // 상한: 기록 점수 ≤ 낱말 점수 최댓값 × recordCapRatio
  const q1 = firstPack(g, '가나다와 라마바', V11);
  const maxTerm = Math.max(...q1.scenes.map((s) => s.parts.term));
  for (const s of q1.scenes) assert.ok(s.parts.record <= maxTerm + 1e-9, `${s.scene_id} ${s.parts.record} > ${maxTerm}`);
  g.close();
});

test('kg-pack-1.1 R5: 따옴표 없는 드문 낱말 ×1.0, 따옴표 어구 ×1.5', () => {
  const g = graph11();
  assert.equal(PACK.wordWeight, 0); // 1.2 기본값은 0, 1.1 값은 budget으로
  assert.equal(PACK.phraseWeight, 0);
  const plain = firstPack(g, '나레이션 이야기', V11);
  const quoted = firstPack(g, "'나레이션' 이야기", V11);
  const wp = plain.data.phrases.find((x) => x.unit === '나레이션');
  assert.equal(wp.quoted, false);
  assert.equal(partsOf(plain, 'm_01').phrase, wp.weight); // ×1.0
  const near = (x, y) => assert.ok(Math.abs(x - y) < 0.002, `${x} ≠ ${y}`); // 소수 셋째 자리 반올림
  near(partsOf(quoted, 'm_01').phrase, 1.5 * wp.weight); // ×1.5
  // budget으로 덮어쓸 수 있다
  near(partsOf(firstPack(g, '나레이션 이야기', { ...V11, wordWeight: 2 }), 'm_01').phrase, 2 * wp.weight);
  g.close();
});

test('kg-pack-1.1 R6: 원문 몫은 순위 안에 든 유실물 장면에만, 원문 장면은 12개까지', () => {
  const g = graph11();
  assert.equal(PACK.scenes, 12);
  assert.equal(PACK.sceneQuotaRank, 50);
  const Q = '라마바';
  const base = firstPack(g, Q);
  const k = base.scenes.findIndex((s) => s.scene_id === 'r_00'); // 유실물 장면의 순위(0부터)
  assert.ok(k >= 2, `r_00 순위 ${k}`);
  // 몫을 받으면(순위 상한 안) 원문 2자리 후보에 든다
  const inRank = firstPack(g, Q, { scenes: 2, sceneQuotaRank: k + 1 });
  assert.ok(inRank.data.raw_scenes.includes('r_00'), JSON.stringify(inRank.data.raw_scenes));
  // 순위 상한 밖이면 몫 없이 순위대로
  const outRank = firstPack(g, Q, { scenes: 2, sceneQuotaRank: k });
  assert.ok(!outRank.data.raw_scenes.includes('r_00'), JSON.stringify(outRank.data.raw_scenes));
  for (const sid of outRank.data.raw_scenes) assert.ok(base.scenes.findIndex((s) => s.scene_id === sid) < 2, sid);
  // 원문 장면 수 상한
  assert.ok(firstPack(g, '가나다와 라마바', { scenes: 3 }).data.raw_scenes.length <= 3);
  assert.ok(firstPack(g, '가나다와 라마바').data.raw_scenes.length <= PACK.scenes);
  g.close();
});

test('kg-pack-1.2: 기본값에서는 장면 점수가 낱말·이야기만(기록·글귀 0), budget으로 1.1 값을 주면 켜진다', () => {
  const g = graph11();
  assert.deepEqual([PACK.recordWeight, PACK.revealWeight, PACK.phraseWeight, PACK.wordWeight], [0, 0, 0, 0]);
  for (const q0 of [PACK_Q, '가나다와 라마바', "'나레이션' 이야기의 라마바", '붉은 열쇠의 주인은']) {
    const p = firstPack(g, q0);
    assert.ok(p.scenes.length > 0, q0);
    for (const s of p.scenes) assert.equal(s.parts.record, 0, `${q0} ${s.scene_id}`);
    // 글귀 점수는 1.3의 정확한 인용(PACK_Q의 '누군가 엿듣고 있다'는 한 장면에만 맞는다)을 끄면 0
    for (const s of firstPack(g, q0, { phraseExactWeight: 0 }).scenes) assert.equal(s.parts.phrase, 0, `${q0} ${s.scene_id}`);
  }
  assert.ok(firstPack(g, PACK_Q).data.records.length > 0); // 기록은 묶음에 그대로 싣는다
  const on = firstPack(g, PACK_Q, V11);
  assert.ok(on.scenes.some((s) => s.parts.record > 0) && on.scenes.some((s) => s.parts.phrase > 0));
  g.close();
});

test('kg-pack-1.1: 견주기용 설정(기록·글귀 끔)은 낱말·이야기 점수만 남는다, 같은 입력은 같은 글', () => {
  const g = graph11();
  const z = firstPack(g, "ALPHA STORY에서 '누군가 엿듣고 있다'라고 말한 ???는 누구이며 가나다와 라마바는 어떤 관계인가?", { recordWeight: 0, revealWeight: 0, phraseWeight: 0, wordWeight: 0, phraseExactWeight: 0 });
  for (const s of z.scenes) { assert.equal(s.parts.record, 0); assert.equal(s.parts.phrase, 0); }
  const g2 = graph11();
  assert.equal(firstPack(g, PACK_Q).text, firstPack(g2, PACK_Q).text);
  g.close();
  g2.close();
});

// kg-pack-1.3(지시서 GRAPH_RAG_PASS4_P45_PACK13.md): 정확한 인용·부제로 가리킨 장면·한 글자 로마자 이름
let DB13 = null;
const TO = 'outpost_stories__lighthouse';
const O_LINES = {
  o_00: Array.from({ length: 120 }, (_, i) => `등대지기: 오늘도 파도 소리가 들린다 ${i + 1}`),
  o_01: ['등대지기: 붉은 열쇠를 주웠다', '등대지기: 끝'],
};
const SUBTITLES = { m_00: '붉은 문', m_01: '레비아탄', a_00: '은빛 항구', a_01: '노래 소리', a_02: 'ALPHA STORY', r_00: '붉은 열쇠', o_00: '바다의 노래 소리', o_01: '001' };
/**
 * 1.3 시험용 그래프: 전초기지(돌발) 이야기 '등대'(제목 인식에서 빠진 분류. o_00은 120줄, o_01 부제는 번호뿐)를 더하고
 * 장면마다 부제를 바꿨다. 한 글자 이름 D·K(대표 이름), 한글 한 글자 대표 이름 '곰', 범위 있는 한 글자 별칭 'O'를 더했다
 */
const graph13 = () => {
  if (!DB13) {
    const inputs = fakeInputs();
    inputs.corpus.titles.push({ title_id: TO, category: 'outpost_stories', title: '등대', scene_ids: ['o_00', 'o_01'] });
    for (const [sid, lines] of Object.entries(O_LINES)) {
      const mgt = { line_speaker: Object.fromEntries(lines.map((l, i) => [String(i + 1), l.split(':')[0]])), choices: { choice_blocks: [] } };
      inputs.corpus.scenes.set(sid, { scene_id: sid, title_id: TO, sub_title: null, source_sha256: `sha-${sid}`, route: null, mgt, lines: ['', ...lines] });
    }
    // 이야기 제목과 같은 부제를 가진 장면 a_02(ALPHA STORY의 마지막 장면)
    inputs.corpus.titles.find((t) => t.title_id === TA).scene_ids.push('a_02');
    inputs.corpus.scenes.set('a_02', { scene_id: 'a_02', title_id: TA, sub_title: null, source_sha256: 'sha-a_02', route: null, mgt: { line_speaker: { 1: '기록자' }, choices: { choice_blocks: [] } }, lines: ['', '기록자: 알파의 마지막 장면입니다'] });
    inputs.byTitle.get(TA).scenes.push(p1Scene('a_02'));
    for (const [sid, st] of Object.entries(SUBTITLES)) inputs.corpus.scenes.get(sid).sub_title = st;
    const pisO = (n, label, id) => ({ item_id: `o_01__pis_00${n}`, speaker_label: label, entity_id: id, is_generic_role: false });
    inputs.byTitle.set(TO, { title_id: TO, scenes: [
      p1Scene('o_00'),
      p1Scene('o_01', { participants: { present_in_scene: [pisO(1, 'D', 'char_D'), pisO(2, 'K', 'char_K'), pisO(3, '곰', 'char_곰')], present_silent: [], remote_or_voice_only: [], mentioned_only: [] } }),
    ] });
    const reg = (id, name) => [id, { entity_id: id, canonical_name: name, entity_type: 'character', surface_labels: [name], is_generic_role: false, is_voice_or_handle_variant: false, is_episode_or_blabla_hero: false }];
    for (const [id, name] of [['char_D', 'D'], ['char_K', 'K'], ['char_곰', '곰']]) inputs.registry.set(...reg(id, name));
    inputs.userMerges.scoped_aliases.push({ surface: 'O', to: { ref: 'entity', entity_id: 'char_레비', name: '레비', entity_type: 'character' }, title_ids: [TA], approval_id: '#O' });
    inputs.releaseDates.set(TO, { category: 'outpost_stories', order: 4, release_date: null });
    DB13 = bakeTo(inputs);
  }
  return openGraph(DB13);
};
const OFF13 = { phraseExactWeight: 0, subtitlePairWeight: 0, subtitleWeight: 0, singleLetterNames: false };
const lineCount = (p, sid) => p.lines.filter((l) => l.scene_id === sid).reduce((n, l) => n + l.to - l.from + 1, 0);
const shown = (p, sid, n) => p.lines.some((l) => l.scene_id === sid && l.from <= n && n <= l.to);

test('kg-pack-1.3 R1: 한 장면에만 맞는 따옴표 어구만 글귀 점수, 계수·장면 수는 budget으로', () => {
  const g = graph13();
  assert.equal(PACK_VERSION, 'kg-pack-1.4');
  assert.deepEqual([PACK.phraseExactMaxScenes, PACK.phraseExactWeight], [1, 1.5]);
  const a = firstPack(g, '"오늘도 파도 소리가 들린다 77" 이거 누가 한 말이야?');
  assert.deepEqual(a.data.phrases.filter((x) => x.quoted).map((x) => [x.unit, x.scenes]), [['오늘도 파도 소리가 들린다 77', 1]]);
  assert.ok(partsOf(a, 'o_00').phrase > 0);
  assert.equal(a.scenes[0].scene_id, 'o_00');
  assert.ok(a.data.raw_scenes.includes('o_00'));
  assert.ok(shown(a, 'o_00', 77));
  assert.match(a.text, /^L0077 등대지기: 오늘도 파도 소리가 들린다 77$/m);
  // 두 장면 이상에 맞는 어구는 0, 장면 수 상한을 올리면 켜진다
  const b = firstPack(g, "'나레이션' 이야기");
  assert.equal(b.data.phrases.find((x) => x.unit === '나레이션').scenes, 2);
  for (const s of b.scenes) assert.equal(s.parts.phrase, 0, s.scene_id);
  const b3 = firstPack(g, "'나레이션' 이야기", { phraseExactMaxScenes: 3 });
  assert.ok(partsOf(b3, 'a_00').phrase > 0 && partsOf(b3, 'm_01').phrase > 0);
  // 계수 0이면 꺼진다
  for (const s of firstPack(g, '"오늘도 파도 소리가 들린다 77" 이거 누가 한 말이야?', { phraseExactWeight: 0 }).scenes) assert.equal(s.parts.phrase, 0, s.scene_id);
  // 따옴표 없는 낱말은 한 장면에만 맞아도 그대로 0
  const c = firstPack(g, '줄입니다 누가 했어');
  assert.deepEqual(c.data.phrases.map((x) => [x.unit, x.quoted, x.scenes]), [['줄입니다', false, 1]]);
  for (const s of c.scenes) assert.equal(s.parts.phrase, 0, s.scene_id);
  g.close();
});

test('kg-pack-1.3 R2: 제목 + 부제·챕터 번호 + 부제·제목 인식에서 빠진 분류', () => {
  const g = graph13();
  const a = firstPack(g, 'ALPHA STORY 은빛 항구 줄거리 알려줘');
  assert.equal(a.scenes[0].scene_id, 'a_00');
  assert.ok(partsOf(a, 'a_00').subtitle > 0);
  assert.deepEqual(a.data.named_scenes.map((x) => [x.scene_id, x.via, x.sub_title, x.shared]), [['a_00', 'title_subtitle', '은빛 항구', 1]]);
  assert.equal(a.data.named_scenes[0].weight, Number((3 * Math.log(8)).toFixed(3)));
  assert.match(a.text, /^이야기: .*\n가리킨 장면: 이벤트 스토리 "ALPHA STORY" · 장면 "은빛 항구" \(a_00\) · 제목과 부제가 맞음$/m);
  // 챕터 번호 + 부제
  const b = firstPack(g, '4장 붉은 문 줄거리');
  assert.equal(b.scenes[0].scene_id, 'm_00');
  assert.deepEqual(b.data.named_scenes.map((x) => [x.scene_id, x.via]), [['m_00', 'title_subtitle']]);
  // 제목 인식에서 빠진 분류(전초기지): 제목 꼴이 부제 자리 밖에 있으면 잡히고, 그 이야기의 다른 장면은 제목 점수가 없다
  const c = firstPack(g, '등대 바다의 노래 소리 줄거리');
  assert.deepEqual(c.data.titles, []);
  assert.equal(c.scenes[0].scene_id, 'o_00');
  assert.deepEqual(c.data.named_scenes.map((x) => [x.scene_id, x.via]), [['o_00', 'title_subtitle']]); // 통째로 든 '노래 소리'(a_01)는 버림
  assert.equal(partsOf(c, 'o_01'), null);
  assert.equal(partsOf(c, 'a_01'), null);
  assert.match(c.text, /^가리킨 장면: 돌발 스토리 "등대" · 장면 "바다의 노래 소리" \(o_00\) · 제목과 부제가 맞음$/m);
  // 부제가 이야기 제목과 같은 장면(a_02): 그 글이 한 번만 나오면 제목을 찾은 근거가 부제와 같은 글자라 짝이 아니고,
  // 제목 꼴과 같은 부제라 부제만으로도 안 잡힌다. 겹치지 않게 두 번 나오면 제목 + 부제
  const t1 = firstPack(g, 'ALPHA STORY 줄거리 알려줘');
  assert.deepEqual(t1.data.titles.map((x) => x.title_id), [TA]);
  assert.deepEqual(t1.data.named_scenes, []);
  const t2 = firstPack(g, 'ALPHA STORY의 ALPHA STORY 장면 줄거리');
  assert.deepEqual(t2.data.named_scenes.map((x) => [x.scene_id, x.via]), [['a_02', 'title_subtitle']]);
  assert.equal(t2.scenes[0].scene_id, 'a_02');
  // 제목 꼴이 부제 자리 안에만 있으면 제목 + 부제가 아니다('바다의 노래 소리'만 → 부제만으로 잡힌다)
  assert.deepEqual(firstPack(g, '바다의 노래 소리 줄거리').data.named_scenes.map((x) => [x.scene_id, x.via]), [['o_00', 'subtitle']]);
  g.close();
});

test('kg-pack-1.3 R2: 부제만은 긴 꼴·적은 장면·이름 아님·원문에 드묾일 때만, 숫자뿐인 부제는 안 잡힌다', () => {
  const g = graph13();
  const a = firstPack(g, '은빛 항구에서 무슨 일이 있었어');
  assert.equal(a.scenes[0].scene_id, 'a_00');
  assert.deepEqual(a.data.named_scenes.map((x) => [x.scene_id, x.via, x.shared]), [['a_00', 'subtitle', 1]]);
  assert.equal(a.data.named_scenes[0].weight, Number((1.5 * Math.log(8)).toFixed(3)));
  assert.match(a.text, /^가리킨 장면: 이벤트 스토리 "ALPHA STORY" · 장면 "은빛 항구" \(a_00\) · 부제가 맞음$/m);
  // 3글자 부제만
  assert.deepEqual(firstPack(g, '붉은 문은 어디에').data.named_scenes, []);
  // 이름과 같은 부제만
  assert.deepEqual(firstPack(g, '레비아탄 이야기').data.named_scenes, []);
  // 부제 글이 다른 장면 원문에 3장면(m_00·m_01·o_01) 나온다: 상한 2보다 많아 안 잡힘, 상한을 3으로 올리면 잡힘
  assert.deepEqual(firstPack(g, '붉은 열쇠 줄거리').data.named_scenes, []);
  assert.deepEqual(firstPack(g, '붉은 열쇠 줄거리', { subtitleTextMaxScenes: 3 }).data.named_scenes.map((x) => [x.scene_id, x.via]), [['r_00', 'subtitle']]);
  // 숫자뿐인 부제
  assert.deepEqual(firstPack(g, '등대 001 줄거리').data.named_scenes, []);
  // 계수 0이면 찾지도 않는다
  assert.deepEqual(firstPack(g, '은빛 항구에서 무슨 일이 있었어', { subtitleWeight: 0 }).data.named_scenes, []);
  assert.deepEqual(firstPack(g, 'ALPHA STORY 은빛 항구 줄거리 알려줘', { subtitlePairWeight: 0 }).data.named_scenes.map((x) => x.via), ['subtitle']);
  g.close();
});

test('kg-pack-1.3 R3: 가리킨 장면은 장면 전체(줄 상한 namedSceneLineMax), 다른 장면은 그대로', () => {
  const g = graph13();
  const a = firstPack(g, '등대 바다의 노래 소리 줄거리');
  assert.equal(lineCount(a, 'o_00'), 120);
  assert.match(a.text, /^\[원문 o_00 L0001-L0120 \/ 전체 120줄\] 돌발 스토리 "등대" · 장면 "바다의 노래 소리"/m);
  const b = firstPack(g, '등대 바다의 노래 소리 줄거리', { namedSceneLineMax: 40 });
  assert.equal(lineCount(b, 'o_00'), 40);
  assert.match(b.text, /핵심 줄 80줄은 장면마다 40줄 상한으로 뺐다/);
  // 가리킨 장면이 없으면 namedSceneLineMax는 아무것도 바꾸지 않는다(m_01도 120줄)
  for (const q0 of ['가나다와 라마바', "'나레이션' 이야기의 라마바"]) {
    const p = firstPack(g, q0);
    assert.deepEqual(p.data.named_scenes, []);
    assert.equal(firstPack(g, q0, { namedSceneLineMax: 1 }).text, p.text, q0);
    for (const sid of p.data.raw_scenes) assert.ok(lineCount(p, sid) <= 40 + 20, `${q0} ${sid}`);
  }
  g.close();
});

test('kg-pack-1.3 R4: 한 글자 로마자 대표 이름은 대문자·경계가 맞을 때만', () => {
  const g = graph13();
  const a = matchNames(g, 'D와 K의 관계');
  assert.deepEqual(a.terms.map((t) => [t.term, t.key, keys(t)]), [['D', 'd', ['entity:char_D']], ['K', 'k', ['entity:char_K']]]);
  const p = firstPack(g, 'D와 K의 관계 알려줘');
  assert.deepEqual(p.data.nodes.slice().sort(), ['entity:char_D', 'entity:char_K']);
  assert.equal(p.data.pairs.length, 1);
  assert.deepEqual(p.data.pairs[0].slice().sort(), ['entity:char_D', 'entity:char_K']);
  assert.ok(p.scenes.some((s) => s.scene_id === 'o_01' && s.parts.term > 0));
  assert.deepEqual(matchNames(g, '"D", (K)!').terms.map((t) => t.term), ['D', 'K']);
  // 경계가 틀린 것·소문자·범위 있는 한 글자 별칭·한글 한 글자 대표 이름은 안 잡는다
  for (const q0 of ['D-웨이브', 'D급 니케', 'OK 알겠어', 'K팝 좋아', 'D.와 K1', 'd와 k의 관계', 'ALPHA STORY의 O', '곰은 어디에']) {
    assert.deepEqual(matchNames(g, q0).terms.filter((t) => t.term.length === 1).map((t) => t.term), [], q0);
  }
  assert.deepEqual(matchNames(g, 'D와 K', { singleLetter: false }).terms, []);
  // budget으로 끈다
  const off = firstPack(g, 'D와 K의 관계 알려줘', { singleLetterNames: false });
  assert.deepEqual(off.data.nodes, []);
  assert.deepEqual(off.data.pairs, []);
  // 도구의 이름 풀기는 기본값(켬): 한 글자 이름 낱말도 그 이름 행으로 푼다
  assert.equal(callTool(g, 'get_entity_overview', { name_or_id: 'D의 정체' }).data.node_key, 'entity:char_D');
  g.close();
});

test('kg-pack-1.3 R5: 기록 0·원문 있음은 머리 줄만 바뀌고 empty_reason은 그대로', () => {
  const g = graph13();
  const a = firstPack(g, '"오늘도 파도 소리가 들린다 77" 이거 누가 한 말이야?');
  assert.equal(a.data.records.length, 0);
  assert.equal(a.data.empty_reason, '기록 없음');
  assert.deepEqual(a.data.raw_scenes, ['o_00']);
  assert.equal(a.text.split('\n')[1], '그래프 기록 없음: 원문 1장면만 실었다');
  assert.doesNotMatch(a.text, /근거 묶음 비어 있음/);
  // 원문도 없으면 그대로
  const b = firstPack(g, '아무것도 없는 질문');
  assert.equal(b.data.empty_reason, '이름 못 찾음');
  assert.match(b.text, /^근거 묶음 비어 있음: 이름 못 찾음$/m);
  g.close();
});

test('kg-pack-1.3: 모두 끄면 글귀·부제 점수 0, 가리킨 장면 없음, 한 글자 이름 없음', () => {
  const g = graph13();
  for (const q0 of ['"오늘도 파도 소리가 들린다 77" 이거 누가 한 말이야?', 'ALPHA STORY 은빛 항구 줄거리 알려줘', '은빛 항구에서 무슨 일이 있었어', '4장 붉은 문 줄거리', '등대 바다의 노래 소리 줄거리', 'D와 K의 관계 알려줘', PACK_Q]) {
    const p = firstPack(g, q0, OFF13);
    for (const s of p.scenes) { assert.equal(s.parts.phrase, 0, `${q0} ${s.scene_id}`); assert.equal(s.parts.subtitle, 0, `${q0} ${s.scene_id}`); }
    assert.deepEqual(p.data.named_scenes, [], q0);
    assert.ok(!p.data.terms.some((t) => t.term.length === 1), q0);
  }
  g.close();
});

test('kg-pack-1.3 R6·R7: 게이트 결과에 named_scenes, 자기 점검 수', () => {
  const g = graph13();
  const run = runGateQuestions(g, [{ question_id: 'Q1', type: 'other', question: 'ALPHA STORY 은빛 항구 줄거리 알려줘' }], { now: new Date('2026-12-14T00:00:00Z') });
  assert.deepEqual(run.results[0].named_scenes.map((x) => x.scene_id), ['a_00']);
  assert.match(run.method, /정확한 인용.*부제로 가리킨 장면.*한 글자 이름/);
  // quotes: o_00은 가운데 L60, o_01은 L1(L2 '끝'은 10글자 미만)
  assert.deepEqual(probeQuoteLine(g, { scene_id: 'o_00', line_count: 120 }), { line_no: 60, content: '오늘도 파도 소리가 들린다 60', d: 0 });
  assert.equal(probeQuoteLine(g, { scene_id: 'o_01', line_count: 2 }).line_no, 1);
  const [q1] = probeQuotes(g);
  assert.deepEqual(q1, { category: 'outpost_stories', scenes: 2, no_line: 0, found: 2, unique: 2, in_lines: 2, unique_in_lines: 2, top1: 2, misses: [] });
  const [q0] = probeQuotes(g, { budget: OFF13 });
  assert.equal(q0.found, 2);
  assert.equal(q0.unique, 2);
  assert.equal(q0.top1, 0); // 글귀 점수가 없으면 점수 있는 장면이 없다
  // subtitles: 번호뿐인 o_01은 빼고 7장면, 모두 제목 + 부제로 잡히고 1위·통째로 실림
  const s1 = probeSubtitles(g);
  const sum = (k) => s1.reduce((n, c) => n + c[k], 0);
  assert.deepEqual(['scenes', 'top1', 'raw', 'named', 'title_subtitle', 'subtitle', 'full90'].map(sum), [7, 7, 7, 7, 7, 0, 7]);
  assert.deepEqual(s1.find((c) => c.category === 'outpost_stories').scenes, 1);
  const s0 = probeSubtitles(g, { budget: OFF13 });
  assert.equal(s0.reduce((n, c) => n + c.named, 0), 0);
  g.close();
});

test('kg-core get_mystery_dossier: unknown_links(user_rule)가 있으면 [사용자 연결], 없으면 예전 글', () => {
  const inp = fakeInputs();
  inp.overrides.unknown_links = [{ id: 'unk_ra', items: ['m_01__unk_001'], to: 'entity:char_나', note: '시험' }];
  const g = openGraph(bakeTo(inp));
  const d = callTool(g, 'get_mystery_dossier', { query: '4', scene_id: 'm_01' });
  assert.match(d.text, /\[Pass 1 추출\] 미상 화자 \?\?\? "나는 누구일까" · m_01 L4/);
  assert.match(d.text, /\n {2}\[사용자 연결\] 이 화자: 라마바(\n|$)/);
  assert.doesNotMatch(d.text, /같은 장면에서 풀림/);
  g.close();
  const g0 = graph();
  const d0 = callTool(g0, 'get_mystery_dossier', { query: '4', scene_id: 'm_01' });
  assert.match(d0.text, /\[Pass 1 추출\] 같은 장면에서 풀림: 가나다 · m_01 L1 \(정체 기록 없음, Pass 1 판단\)/);
  assert.doesNotMatch(d0.text, /사용자 연결/);
  g0.close();
});

// kg-pack-1.4(지시서 GRAPH_RAG_PASS4_P46_PACK14.md): 이야기 한정 이름을 추정 대상으로
let DB14 = null;
const CE = (n) => `character_episodes__e${n}`;
const E_LINES = {
  e1_00: ['라마바: 하얀 토끼가 왔다', '레비: 하얀 토끼는 내 부하다', '???: 나는 하얀 토끼의 그림자', '나레이션 끝'],
  e2_00: ['가나다: 하얀 토끼 이야기', '레비아탄: 라마바는 내 밑이다'],
  e3_00: ['라마바: 아무 말도 없다'],
  e4_00: ['가나다: 하얀 토끼를 봤다'],
  e5_00: ['레비아탄: 전설의 용사가 나다'],
  e6_00: ['레비: 그냥 줄이다'],
  e7_00: ['가나다: 검은 기사가 온다'],
  e8_00: ['라마바: 검은 기사가 간다'],
  e9_00: ['???: 나는 바다의 왕이다', '레비아탄: 그래 나다'],
};
const qe = (sid, a, b = a) => ({ scene_id: sid, line_start: a, line_end: b, quote: E_LINES[sid].slice(a - 1, b).join('\n') });
/**
 * 1.4 시험용 그래프: 캐릭터 에피소드(제목 인식에서 빠진 분류) 9개를 더했다.
 * - '하얀 토끼'(사용자 별칭 → 라마바, 이야기 e1·e2·e3): 원문은 e1·e2·e4 → 원문에만 e4 · 별칭에만 e3 · 둘 다 e1·e2
 * - '전설의 용사'(A-2 별칭만 → 레비아탄, e5): 원문 e5뿐(비율 1) · '구름 모자'(사용자 별칭 → 레비, e6): 원문에 없음
 * - 표에 없어야 하는 것: '라마바'(전체 범위 이름에 이야기 한정 별칭을 더함) · '검은 기사'(e7 가나다 / e8 라마바) · '보초병'(일반 역할)
 *   · '경비원'(이름만 있는 대상) · '수상한 남자'(정체 기록 이름뿐)
 * - 라마바 기록: e1(이름이 적힌 장면)에 레비와의 지휘 기록과 정체 기록, e2(범위 이야기)에 레비아탄과의 지휘 기록, e9(그 밖)에 레비와의 소속 기록
 */
const graph14 = () => {
  if (!DB14) {
    const inputs = fakeInputs();
    const p1 = new Map();
    for (const [sid, lines] of Object.entries(E_LINES)) {
      const n = Number(sid[1]);
      inputs.corpus.titles.push({ title_id: CE(n), category: 'character_episodes', title: `에피${'일이삼사오육칠팔구'[n - 1]}`, scene_ids: [sid] });
      const mgt = { line_speaker: Object.fromEntries(lines.map((l, i) => [String(i + 1), l.split(':')[0]])), choices: { choice_blocks: [] } };
      inputs.corpus.scenes.set(sid, { scene_id: sid, title_id: CE(n), sub_title: null, source_sha256: `sha-${sid}`, route: null, mgt, lines: ['', ...lines] });
      p1.set(sid, p1Scene(sid));
      inputs.byTitle.set(CE(n), { title_id: CE(n), scenes: [p1.get(sid)] });
      inputs.releaseDates.set(CE(n), { category: 'character_episodes', order: 10 + n, release_date: null });
    }
    inputs.corpus.scenes.get('e2_00').sub_title = '달빛 정원 산책';
    const mntE = (sid, n, label, id, line) => ({ item_id: `${sid}__mnt_00${n}`, surface_text: label, entity_id: id, entity_type: 'character', line_start: line, line_end: line, quote: E_LINES[sid][line - 1], chronology_type: 'present', in_branch_option: null });
    p1.get('e1_00').participants.mentioned_only.push(mntE('e1_00', 1, '하얀 토끼', 'char_나', 1));
    p1.get('e5_00').participants.mentioned_only.push(mntE('e5_00', 1, '전설의 용사', 'char_레비아탄', 1));
    p1.get('e1_00').unknown_speakers.push({ item_id: 'e1_00__unk_001', unknown_id: 'unk_e1_00_L0003', quote: '나는 하얀 토끼의 그림자', speaking_style: '반말', target_addressed: null, contextual_clues: [], resolved_in_same_scene_to: null, line: 3, chronology_type: 'present', in_branch_option: null });
    const reg = (id, name, generic = false) => [id, { entity_id: id, canonical_name: name, entity_type: 'character', surface_labels: [name], is_generic_role: generic, is_voice_or_handle_variant: false, is_episode_or_blabla_hero: false }];
    inputs.registry.set(...reg('char_병사', '병사', true));
    const sa = (surface, id, name, titles) => ({ surface, to: ent(id, name), title_ids: titles, approval_id: `#${surface}` });
    inputs.userMerges.scoped_aliases.push(
      sa('하얀 토끼', 'char_나', '라마바', [CE(1), CE(2), CE(3)]),
      sa('라마바', 'char_나', '라마바', [CE(1)]),
      sa('구름 모자', 'char_레비', '레비', [CE(6)]),
      sa('검은 기사', 'char_가', '가나다', [CE(7)]),
      sa('검은 기사', 'char_나', '라마바', [CE(8)]),
      sa('보초병', 'char_병사', '병사', [CE(1)]),
    );
    inputs.a2.push({ item_id: 'e5_00__mnt_001', surface: '전설의 용사', scene_id: 'e5_00', title_id: CE(5), link_id: 'A2__009__001', link_type: 'alias', verdict: '별칭', confidence: '유력한 해석', target: ent('char_레비아탄', '레비아탄'), decided_by: 'judge' });
    const DE = (id, s, t, type, ev) => D(id, { subject: [ent(s[0], s[1])], target: [ent(t[0], t[1])], relation_type: type, pair_key: [`entity:${s[0]}`, `entity:${t[0]}`].sort().join(' || '), memo_ids: [], claimants: [], supporting_evidence: [ev], evidence_scenes: [ev.scene_id], progression: 'standalone' });
    inputs.verified.D.push(
      DE('D1__010__001', ['char_나', '라마바'], ['char_레비', '레비'], 'command_or_hierarchy', qe('e1_00', 2)),
      DE('D1__010__002', ['char_나', '라마바'], ['char_레비아탄', '레비아탄'], 'command_or_hierarchy', qe('e2_00', 2)),
      DE('D1__010__003', ['char_나', '라마바'], ['char_레비', '레비'], 'affiliation', qe('e9_00', 2)),
    );
    inputs.verified.B.push(B(CE(1), 1, [{ ref: 'item', item_id: 'e1_00__unk_001', unknown_id: 'unk_e1_00_L0003' }], [ent('char_나', '라마바')], '정체 후보 있음', [{ ...qe('e1_00', 3), reveals_identity: true }]));
    DB14 = bakeTo(inputs);
  }
  return openGraph(DB14);
};
const OFF14 = { aliasGuess: false };
const guessLineOf = (p, term) => p.text.split('\n').find((l) => l.startsWith(`  "${term}" → `));

test('kg-pack-1.4 표: 원문에만·별칭에만·둘 다인 이야기를 센다, 원문에 없으면 0, 넣지 않는 이름', () => {
  const g = graph14();
  const rows = Object.fromEntries(g.all('SELECT * FROM scoped_aliases ORDER BY name_key').map((r) => [r.name_key, { ...r }]));
  assert.deepEqual(rows['하얀 토끼'], { name_key: '하얀 토끼', name: '하얀 토끼', node_key: 'entity:char_나', has_user: 1, has_a2: 0, alias_titles: 3, text_titles: 3, both_titles: 2 });
  assert.deepEqual(rows['전설의 용사'], { name_key: '전설의 용사', name: '전설의 용사', node_key: 'entity:char_레비아탄', has_user: 0, has_a2: 1, alias_titles: 1, text_titles: 1, both_titles: 1 });
  assert.deepEqual(rows['구름 모자'], { name_key: '구름 모자', name: '구름 모자', node_key: 'entity:char_레비', has_user: 1, has_a2: 0, alias_titles: 1, text_titles: 0, both_titles: 0 });
  for (const k of ['라마바', '검은 기사', '보초병', '경비원', '수상한 남자', '지휘관']) assert.equal(rows[k], undefined, k);
  assert.deepEqual(Object.keys(rows), ['구름 모자', '전설의 용사', '하얀 토끼']);
  assert.equal(aliasPasses(rows['구름 모자']), false); // 0으로 나누지 않는다
  g.close();
});

test('kg-pack-1.4 기준 경계값: 사용자 별칭 3곳·1/3, A-2 별칭 5곳·1/2, 비율 100%', () => {
  const row = (has_user, alias_titles, text_titles, both_titles) => ({ has_user, has_a2: has_user ? 0 : 1, alias_titles, text_titles, both_titles });
  assert.equal(aliasPasses(row(1, 3, 9, 3)), true);
  assert.equal(aliasPasses(row(1, 2, 9, 3)), false);
  assert.equal(aliasPasses(row(1, 3, 10, 3)), false);
  assert.equal(aliasPasses(row(1, 3, 6, 2)), true); // 2/6 = 1/3
  assert.equal(aliasPasses(row(0, 5, 10, 5)), true);
  assert.equal(aliasPasses(row(0, 4, 8, 4)), false);
  assert.equal(aliasPasses(row(0, 5, 11, 5)), false);
  assert.equal(aliasPasses(row(0, 3, 5, 3)), false); // A-2 별칭만이면 사용자 기준을 쓰지 않는다
  assert.equal(aliasPasses(row(0, 1, 2, 2)), true); // 비율 1이면 이야기 수를 안 본다
  assert.equal(aliasPasses(row(0, 1, 2, 2), { ...PACK, aliasFullRatio: false }), false);
  assert.equal(aliasPasses(row(1, 1, 0, 0)), false);
  assert.equal(aliasPasses(null), false);
});

test('kg-pack-1.4 R1·R2: 통과한 이름은 그 자리에서 추정 줄로, 이야기·가리킨 장면이 있으면 안 잇고, 다른 확실한 대상이 있어도 잇는다', () => {
  const g = graph14();
  const a = firstPack(g, '하얀 토끼는 누구야?');
  const off = firstPack(g, '하얀 토끼는 누구야?', OFF14);
  assert.equal(guessLineOf(a, '하얀 토끼'), '  "하얀 토끼" → 라마바 [entity:char_나] [추정: 이 이름이 나오는 이야기 3곳 가운데 2곳에서 이 대상. 다른 이야기에서는 다른 대상일 수 있다] · 표기가 적힌 장면 1');
  assert.equal(guessLineOf(off, '하얀 토끼'), '  "하얀 토끼" → 이야기마다 다른 대상(1). 질문에서 이야기를 찾지 못해 고르지 않았다 · 표기가 적힌 장면 1');
  assert.equal(a.text.split('\n').indexOf(guessLineOf(a, '하얀 토끼')), off.text.split('\n').indexOf(guessLineOf(off, '하얀 토끼')) - 1); // 빈 묶음 줄이 빠진 만큼만 앞으로
  assert.deepEqual(a.data.guessed.map((x) => [x.term, x.node_key, x.alias_titles, x.text_titles, x.both_titles, x.overview]), [['하얀 토끼', 'entity:char_나', 3, 3, 2, true]]);
  assert.deepEqual(off.data.guessed, []);
  // R4: 장면·대상·기록·낱말은 그대로
  for (const k of ['nodes', 'pairs', 'records', 'terms', 'scoped_skipped', 'empty_reason']) assert.deepEqual(a.data[k], off.data[k], k);
  assert.deepEqual(a.scenes, off.scenes);
  assert.equal(a.candidate_count, off.candidate_count);
  const b = firstPack(g, '전설의 용사는 누구야?');
  assert.match(guessLineOf(b, '전설의 용사'), /→ 레비아탄 \[entity:char_레비아탄\] \[추정: 이 이름이 나오는 이야기 1곳 모두 이 대상\] · /);
  assert.equal(firstPack(g, '전설의 용사는 누구야?', { aliasFullRatio: false }).data.guessed.length, 0);
  assert.equal(firstPack(g, '하얀 토끼는 누구야?', { aliasUserMinTitles: 4 }).data.guessed.length, 0);
  assert.equal(firstPack(g, '구름 모자는 누구야?').data.guessed.length, 0);
  // 이야기 제목·가리킨 장면이 있으면 안 잇고 글이 끈 것과 같다
  for (const q0 of ['ALPHA STORY에서 하얀 토끼는 누구야?', '4장의 하얀 토끼', '달빛 정원 산책에서 하얀 토끼는 누구야?']) {
    const p = firstPack(g, q0);
    assert.ok(p.data.titles.length || p.data.named_scenes.length, q0);
    assert.deepEqual(p.data.guessed, [], q0);
    assert.equal(p.text, firstPack(g, q0, OFF14).text, q0);
  }
  // 다른 확실한 대상이 있어도 그 이름 하나만 보고 잇는다
  const c = firstPack(g, '하얀 토끼와 레비아탄은 무슨 사이야?');
  assert.deepEqual(c.data.nodes, ['entity:char_레비아탄']);
  assert.deepEqual(c.data.guessed.map((x) => [x.node_key, x.overview]), [['entity:char_나', true]]);
  assert.match(c.text, /^찾은 대상:\n {2}"레비아탄" → 레비아탄 \[entity:char_레비아탄\]\n {2}"하얀 토끼" → 라마바 \[entity:char_나\] \[추정: /m);
  g.close();
});

test('kg-pack-1.4 R3: 덩어리 자리·글, 기록 순서(등급·상대마다 1건·정체 1건), 이미 머리에 있는 대상은 덩어리 없음', () => {
  const g = graph14();
  const a = firstPack(g, '하얀 토끼는 누구야?');
  const t = a.text;
  const head = t.indexOf('== 추정한 대상(이름으로 짐작했다. 질문의 이름이 이 대상이 아닐 수 있다) ==');
  assert.ok(head > 0 && head < t.indexOf('== 기록 0건'));
  assert.match(t.slice(head), /^== 추정한 대상[^\n]*\n\[대상 entity:char_나\] 라마바 · character · 등록 대상 · 범위 전체\n {2}표기: /);
  assert.match(t, /^ {2}주요 관계\(기록 많은 쌍\): 가나다 8, /m);
  assert.doesNotMatch(t, /근거 묶음 비어 있음|그래프 기록 없음/);
  assert.equal(a.data.empty_reason, '기록 없음');
  // 등급 0(이름이 적힌 e1): 정체 기록이 맨 앞, 그다음 레비 → 등급 1(범위 이야기 e2): 레비아탄 → 등급 2: 개요 소속 순(가나다 사슬 끝)
  assert.deepEqual(a.data.guessed[0].records, ['B:B1__character_episodes__e1__001', 'D:D1__010__001', 'D:D1__010__002']);
  assert.equal(a.data.slots.guess, t.slice(head, t.indexOf('== 기록 0건')).length);
  const all = firstPack(g, '하얀 토끼는 누구야?', { aliasGuessRecords: 20, aliasGuessChars: 50000 });
  const recs = all.data.guessed[0].records;
  assert.deepEqual(recs.slice(0, 4), ['B:B1__character_episodes__e1__001', 'D:D1__010__001', 'D:D1__010__002', 'D:D1__001__006']);
  assert.ok(!recs.includes('D:D1__010__003')); // 레비는 등급 0에서 이미 골랐다
  assert.equal(recs.filter((x) => x.startsWith('B:')).length, 1); // 정체 기록은 통틀어 1건(라마바로 밝혀진 다른 정체 B1__main_story__chapter_04__001은 안 넣음)
  assert.equal(recs.filter((x) => /^D:D1__00[13]__/.test(x)).length, 1); // 가나다는 1건
  // 덩어리의 줄·장면·이야기가 lines·pack_scenes·unreflected에 든다
  assert.ok(a.lines.some((l) => l.scene_id === 'e1_00' && l.from <= 3 && 3 <= l.to));
  assert.ok(a.pack_scenes.includes('e1_00') && a.pack_scenes.includes('e2_00'));
  // 글자 상한(aliasGuessChars)과 남는 자리
  const small = firstPack(g, '하얀 토끼는 누구야?', { aliasGuessChars: 900 });
  assert.ok(small.data.slots.guess > 0 && small.data.slots.guess <= 900, String(small.data.slots.guess));
  assert.ok(small.data.guessed[0].records.length < a.data.guessed[0].records.length);
  const ovOnly = firstPack(g, '하얀 토끼는 누구야?', { aliasGuessRecords: 0 });
  assert.deepEqual([ovOnly.data.guessed[0].overview, ovOnly.data.guessed[0].records], [true, []]);
  const off = firstPack(g, '하얀 토끼는 누구야?', OFF14);
  const room = firstPack(g, '하얀 토끼는 누구야?', { chars: off.text.length + 200 });
  assert.equal(room.data.guessed[0].overview, false); // 개요가 안 들어가면 덩어리를 통째로 안 넣는다
  assert.equal(room.data.slots.guess, 0);
  assert.ok(guessLineOf(room, '하얀 토끼').includes('[추정: '));
  // 이미 머리에 개요가 있는 대상은 덩어리 없음(안내 줄은 있음)
  const b = firstPack(g, '라마바와 하얀 토끼는 무슨 사이야?');
  assert.deepEqual(b.data.guessed.map((x) => [x.node_key, x.overview]), [['entity:char_나', false]]);
  assert.doesNotMatch(b.text, /== 추정한 대상/);
  assert.match(guessLineOf(b, '하얀 토끼'), /\[추정: /);
  assert.equal(b.data.slots.guess, 0);
  g.close();
});

test('kg-pack-1.4 R4: 꽉 찬 묶음에서도 안내 줄은 있고 상한을 넘지 않는다, 원문·기록을 밀어내지 않는다', () => {
  const g = graph14();
  for (const q0 of ['하얀 토끼와 레비아탄은 무슨 사이야?', '하얀 토끼는 누구야?']) {
    const full = firstPack(g, q0, OFF14).text.length;
    for (const chars of [full, full - 40, 1500, 900, 700]) {
      const p = firstPack(g, q0, { chars });
      const p0 = firstPack(g, q0, { ...OFF14, chars });
      assert.ok(p.text.length <= chars, `${q0} ${chars}`);
      assert.ok(guessLineOf(p, '하얀 토끼').includes('[추정: '), `${q0} ${chars}`);
      if (!p.data.cut.guess_refit) {
        assert.deepEqual(p.data.records, p0.data.records, `${q0} ${chars}`);
        assert.deepEqual(p.data.raw_scenes, p0.data.raw_scenes, `${q0} ${chars}`);
      }
    }
  }
  // 바꾼 줄이 넘치면 그때만 처음부터 다시 짠다(옛 줄로 짠 글이 상한에 바짝 붙은 예산)
  const q1 = '하얀 토끼와 레비아탄은 무슨 사이야?';
  // 줄만 바꾼 글과 옛 글의 차이: 바꾼 줄 + (옛 글에 없으면) 그 대상의 주의 줄
  const lineDelta = guessLineOf(firstPack(g, q1), '하얀 토끼').length - guessLineOf(firstPack(g, q1, OFF14), '하얀 토끼').length;
  const caution = '\n주의: 라마바 — 시험용 주의 글';
  let refits = 0;
  for (let chars = 300; chars <= 1300; chars += 1) {
    const p0 = firstPack(g, q1, { ...OFF14, chars });
    const p = firstPack(g, q1, { chars });
    if (p0.text.length > chars) { assert.equal(p.text, p0.text, String(chars)); continue; } // 1.3도 넘는 아주 작은 예산은 그대로
    assert.ok(p.text.length <= chars, String(chars));
    const swapped = p0.text.length + lineDelta + (p0.text.includes(caution) ? 0 : caution.length);
    if (swapped <= chars) assert.equal(p.data.cut.guess_refit, 0, String(chars));
    else assert.ok(p.data.cut.guess_refit === 1 || !p.data.guessed.length, String(chars));
    if (!p.data.guessed.length) { assert.equal(p.text, p0.text, String(chars)); continue; } // 다시 짜도 넘으면 옛 줄 그대로
    assert.match(guessLineOf(p, '하얀 토끼'), /\[추정: /, String(chars));
    if (p.data.cut.guess_refit) refits += 1;
    else { assert.deepEqual(p.data.records, p0.data.records, String(chars)); assert.deepEqual(p.data.raw_scenes, p0.data.raw_scenes, String(chars)); }
  }
  assert.ok(refits > 0);
  g.close();
});

test('kg-pack-1.4: aliasGuess false·표 없는 그래프는 1.3과 같은 글, 게이트 결과에 guessed', () => {
  const g = graph14();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-core-test-'));
  made.push(dir);
  const noTable = path.join(dir, DB_NAME);
  fs.copyFileSync(DB14, noTable);
  const w = new DatabaseSync(noTable);
  w.exec('DROP TABLE scoped_aliases');
  w.close();
  const g0 = openGraph(noTable);
  for (const q0 of ['하얀 토끼는 누구야?', '하얀 토끼와 레비아탄은 무슨 사이야?', '전설의 용사는 누구야?', '라마바와 하얀 토끼는 무슨 사이야?', PACK_Q, '경비원은 누구']) {
    const off = firstPack(g, q0, OFF14);
    assert.equal(firstPack(g0, q0).text, off.text, q0);
    assert.deepEqual(firstPack(g0, q0).data.guessed, [], q0);
    assert.doesNotMatch(off.text, /\[추정: |== 추정한 대상/, q0);
  }
  // 통과한 이름이 없는 질문은 켜도 끈 것과 같다
  for (const q0 of [PACK_Q, '경비원은 누구', '구름 모자는 누구야?', '가나다와 라마바']) assert.equal(firstPack(g, q0).text, firstPack(g, q0, OFF14).text, q0);
  g0.close();
  const run = runGateQuestions(g, [{ question_id: 'Q1', type: 'other', question: '하얀 토끼는 누구야?' }], { now: new Date('2026-12-15T00:00:00Z') });
  assert.deepEqual(run.results[0].guessed.map((x) => x.node_key), ['entity:char_나']);
  assert.match(run.method, /1\.4: 추정 대상/);
  g.close();
});

test('kg-pack-1.4 R6: probe aliases 수', () => {
  const g = graph14();
  const c = probeAliases(g);
  assert.equal(c.names, scopedOnlyNames(g).length);
  assert.deepEqual([c.multi_guessed, c.over_chars, c.lost, c.title_diff], [0, 0, 0, 0]);
  assert.equal(c.guessed, 2); // 하얀 토끼·전설의 용사
  assert.equal(c.line, 2);
  assert.equal(c.overview, 2);
  assert.ok(scopedOnlyNames(g).some((x) => x.key === '검은 기사' && x.nodes.size === 2));
  g.close();
});
