// 그래프 검증 1(GRAPH_RAG_PASS4_VERIFY1) 7절: 게임 표와 실제 그래프 파일 없이 작은 가짜 입력으로만 돈다
import assert from 'node:assert/strict';
import test from 'node:test';
import { addDialogRow, dedicatedPortraits, makeSourceIndex, matchSceneLines, n1Kind, nameIndex, namesReport, speakersReport, stripSpeaker, verifyId } from './graph/kg-verify-lib.mjs';
import { namesMarkdown, speakersMarkdown } from './graph/kg-verify.mjs';

const nm = (name, node_key, scope_title = '', name_kind = 'canonical', source = null) => ({ name, node_key, name_kind, scope_title, source });
const node = (node_key, name, extra = {}) => [node_key, { node_key, name, kind: 'registry', entity_type: 'character', scope: 'global', scope_titles: null, attrs: {}, ...extra }];
const app = (scene_id, n, label, node_key, resolved_by = node_key ? 'entity_id' : null, extra = {}) => ({ scene_id, item_id: `${scene_id}__pis_00${n}`, mode: 'present', label, node_key, resolved_by, line_start: null, line_end: null, ...extra });

// ---------------------------------------------------------------------------
// names

const namesInput = () => ({
  sceneTitle: new Map([['a_00', 'title_a'], ['a_01', 'title_a'], ['b_00', 'title_b']]),
  nodes: new Map([
    node('entity:가', '가나다'),
    node('entity:나', '라마바'),
    node('entity:구가', '(구)가나다', { kind: 'official' }),
    node('surface:경비원@title_a', '경비원', { kind: 'surface', entity_type: null, scope: 'title', scope_titles: ['title_a'], attrs: { vk: '경비원', record_count: 1 } }),
    node('surface:라마바@title_b', '라마바', { kind: 'surface', entity_type: null, scope: 'title', scope_titles: ['title_b'], attrs: { vk: '라마바', record_count: 1 } }),
  ]),
  names: [
    nm('가나다', 'entity:가'), nm('라마바', 'entity:나'), nm('(구)가나다', 'entity:구가'),
    nm('별명', 'entity:가', 'title_b', 'alias_user'),
    nm('경비원', 'surface:경비원@title_a', 'title_a', 'surface'), nm('라마바', 'surface:라마바@title_b', 'title_b', 'surface'),
  ],
  appearances: [
    app('a_00', 1, '가나다', 'entity:가'), // 전체 범위 이름 → 안 잡힘
    app('a_00', 2, '별명', 'entity:가', 'a2'), // 다른 이야기(title_b) 범위 이름만 → 잡힘
    app('b_00', 1, '별명', 'entity:가', 'a2'), // 그 이야기 범위 이름 → 안 잡힘
    app('a_01', 1, '경비원', 'entity:나', 'a2'), // N2: 표면 대상 경비원@title_a와 같은 이야기·같은 이름표
    app('a_01', 2, '가나다', 'entity:구가', 'entity_id+scene_rule'), // N4(규칙)
    app('a_00', 3, '가나다님', 'entity:가', 'a2'),
  ],
  relations: [{ link_id: 'D1__001', subject_key: 'surface:경비원@title_a', target_key: 'entity:가', titles: ['title_a'] }],
  claimants: [{ link_id: 'D1__002', node_key: 'surface:라마바@title_b' }],
  firstSpeakerLine: new Map([['a_00', new Map([['별명', 7]])]]),
});

test('verify names: N1 — 전체 범위나 그 이야기 범위에 있으면 안 잡히고, 다른 이야기 범위 이름만 있으면 잡힌다', () => {
  const r = namesReport(namesInput());
  const n1 = r.N1.map((x) => [x.label, x.node_key, x.rows, x.titles]);
  // 가나다 → (구)가나다(규칙)·경비원 → 라마바도 그 대상의 이름에 없어서 잡힌다. b_00의 별명은 그 이야기 범위 이름이라 안 잡힌다
  assert.deepEqual(n1, [['가나다', 'entity:구가', 1, ['title_a']], ['가나다님', 'entity:가', 1, ['title_a']], ['경비원', 'entity:나', 1, ['title_a']], ['별명', 'entity:가', 1, ['title_a']]]);
  assert.ok(!r.N1.some((y) => y.label === '가나다' && y.node_key === 'entity:가'));
  const x = r.N1.find((y) => y.label === '별명');
  assert.deepEqual(x.examples, [{ scene_id: 'a_00', item_id: 'a_00__pis_002', line: 7 }]);
  assert.deepEqual(x.draft, { id: `nm_${x.id.slice(5)}`, surface: '별명', titles: ['title_a'], to: 'entity:가', note: '' });
  assert.match(x.id, /^V1N1-[0-9a-f]{10}$/);
  assert.equal(r.N1.find((y) => y.label === '가나다님').kind, 'typo_or_particle');
  assert.deepEqual(r.counts.N1, { pairs: 4, rows: 4, speaker_pairs: 4, by_kind: { typo_or_particle: 1, latin: 0, other: 3 } });
});

test('verify names: N2·N3 — 표면 대상과 같은 이야기 등장, 다른 대상의 전체 범위 이름', () => {
  const r = namesReport(namesInput());
  assert.deepEqual(r.N2.map((x) => [x.node_key, x.link_ids, x.linked.map((l) => [l.key, l.name, l.kind, l.rows])]), [['surface:경비원@title_a', ['D1__001'], [['entity:나', '라마바', 'registry', 1]]]]);
  assert.deepEqual(r.N3.map((x) => [x.node_key, x.link_ids, x.linked.map((l) => [l.key, l.why])]), [['surface:라마바@title_b', ['D1__002'], [['entity:나', "전체 범위 이름 '라마바'(canonical)"]]]]);
});

test('verify names: N4 — 같은 이야기에서 같은 이름표가 대상 둘, 장면 범위 규칙으로 나눈 것은 by_rule', () => {
  const r = namesReport(namesInput());
  assert.equal(r.N4.length, 1);
  assert.equal(r.N4[0].title, 'title_a');
  assert.equal(r.N4[0].by_rule, true);
  assert.deepEqual(r.N4[0].nodes.map((n) => [n.key, n.scenes, n.by_rule]), [['entity:가', ['a_00'], false], ['entity:구가', ['a_01'], true]]);
  const inp = namesInput();
  inp.appearances[4].resolved_by = 'a2';
  assert.equal(namesReport(inp).N4[0].by_rule, false);
});

test('verify names: N1 분류 — 조사·한 글자·로마자', () => {
  assert.equal(n1Kind('라핀가', ['라피']), 'typo_or_particle');
  assert.equal(n1Kind('루ㅜ드밀라', ['루드밀라']), 'typo_or_particle');
  assert.equal(n1Kind('일래그', ['일레그']), 'typo_or_particle');
  assert.equal(n1Kind('ENIKK', ['에닉']), 'latin');
  assert.equal(n1Kind('부지휘관', ['지휘관']), 'other');
  assert.equal(n1Kind('현자', ['엑시아']), 'other');
});

// ---------------------------------------------------------------------------
// speakers: 줄 맞추기

test('verify speakers: 줄 맞추기 — 다수 그룹 고르기, 표시 이름이 다르면 버림, 후보가 갈리면 안 붙임, 빈 문장', () => {
  const idx = makeSourceIndex([
    { id: 'rapi', name: '라피', name_key: '10_name', resource_id: '10' },
    { id: 'rapi_x', name: '라피', name_key: '99_name', resource_id: '99' },
    { id: 'rapi_y', name: '라피', name_key: '98_name', resource_id: '10' },
    { id: 'anis', name: '아니스', name_key: '20_name', resource_id: '20' },
  ]);
  addDialogRow(idx, { speaker: 'rapi', group: 'gA', text: '네.' });
  addDialogRow(idx, { speaker: 'rapi_x', group: 'gB', text: '네' });
  addDialogRow(idx, { speaker: 'rapi', group: 'gA', text: '작전을 시작한다.' });
  addDialogRow(idx, { speaker: 'anis', group: 'gA', text: '지휘관, 큰일이야!' });
  addDialogRow(idx, { speaker: 'rapi', group: 'gA', text: '둘 다 말한다' });
  addDialogRow(idx, { speaker: 'rapi_y', group: 'gA', text: '둘 다 말한다' });
  addDialogRow(idx, { speaker: 'rapi', group: 'gA', text: '··· ···.' });
  assert.equal(idx.rows, 7);
  assert.equal(idx.emptyKeyRows, 1);
  const m = matchSceneLines([
    { line_no: 1, speaker: '라피', text: '라피: 네.' },
    { line_no: 2, speaker: '라피', text: '라피: 작전을 시작한다.' },
    { line_no: 3, speaker: '라피', text: '라피: 지휘관, 큰일이야!' },
    { line_no: 4, speaker: '라피', text: '라피: 둘 다 말한다' },
    { line_no: 5, speaker: '라피', text: '라피: ··· ···.' },
  ], idx);
  // 1: gA(2표)와 gB(1표) 가운데 gA의 rapi만
  assert.deepEqual([m[0].matched, m[0].name_key, m[0].resource_id, m[0].speaker_ids], [true, '10_name', '10', ['rapi']]);
  // 3: 원본 문장은 아니스 것이라 버림
  assert.deepEqual([m[2].matched, m[2].name_key], [false, null]);
  // 4: 이름 키는 갈려 안 붙이고, 그림 번호는 하나라 붙인다(둘은 따로)
  assert.deepEqual([m[3].matched, m[3].name_key, m[3].resource_id, m[3].name_keys], [true, null, '10', ['10_name', '98_name']]);
  // 5: 빈 문장 키는 맞추지 않는다
  assert.deepEqual([m[4].matched, m[4].empty_key], [false, true]);
  assert.equal(stripSpeaker('라피: 네: 그래', '라피'), '네: 그래');
});

// ---------------------------------------------------------------------------
// speakers: 목록

const SETTINGS = [
  { id: 'anis', name: '아니스', name_key: '20_name', resource_id: '20' },
  { id: 'anis_q', name: '???', name_key: '20_name', resource_id: '20' },
  { id: 'lily', name: '릴리', name_key: '852_name', resource_id: '852' },
  { id: 'lily_dog', name: '릴리', name_key: 'npc_269_name', resource_id: '269' },
  { id: 'girl', name: '소녀', name_key: '913_name', resource_id: '253' },
  { id: 'kalia', name: '칼리아', name_key: 'kal_name', resource_id: '253' },
  { id: 'parasol', name: '양산을 든 여성', name_key: 'npc_9042_name', resource_id: '9042' },
  { id: 'bern', name: '베르누이아', name_key: 'bern_name', resource_id: '9042' },
  { id: 'morg', name: '모르가나', name_key: 'morg_name', resource_id: '40' },
  { id: 'morg_q', name: '???', name_key: 'morg_name', resource_id: '40' },
  { id: 'none_q', name: '???', name_key: 'q_name', resource_id: '999' },
  { id: 'pa', name: '안내 방송', name_key: 'pa_name', resource_id: '999' },
  { id: 'pa2', name: '방송', name_key: 'pa2_name', resource_id: '999' },
  { id: 'vo', name: '목소리', name_key: 'vo_name', resource_id: '984' },
  { id: 'vo2', name: '그림자', name_key: 'vo2_name', resource_id: '984' },
];
// 장면 → [줄 번호, 화자 ID(원본), 표시 이름, 문장]
const SCENES = {
  t1_00: [[1, 'anis', '아니스', '안녕 지휘관'], [2, 'anis', '아니스', '오늘도 좋은 날'], [3, 'lily_dog', '릴리', '멍멍 왈왈'], [4, 'parasol', '양산을 든 여성', '어서 오렴 아이들아'], [5, 'anis_q', '???', '누군가 있다'],
    [6, 'none_q', '???', '그림 없는 목소리'], [7, 'bern', '베르누이아', '베르누이아라고 한단다'], [8, 'pa', '안내 방송', '안내 방송입니다'], [9, 'vo', '목소리', '목소리만 들린다']],
  t1_01: [[1, 'lily', '릴리', '나는 릴리야 반가워'], [2, 'girl', '소녀', '소녀의 말'], [3, 'pa2', '방송', '방송 시작합니다'], [4, 'vo2', '그림자', '그림자가 말한다']],
  t1_02: [[1, 'anis', '아니스', '같은 이야기 아니스']],
  t2_00: [[1, 'girl', '소녀', '다른 소녀의 말'], [2, 'anis', '아니스', '아니스 등장'], [3, 'anis_q', '???', '수상한 목소리']],
  t2_01: [[1, 'kalia', '칼리아', '칼리아입니다'], [2, 'girl', '소녀', '아무도 모르는 소녀']],
  t3_00: [[1, 'morg_q', '???', '나를 모르겠지'], [2, 'anis', '아니스', '아니스 혼자']],
  t3_01: [[1, 'anis', '아니스', '추론된 아니스']],
};
const TITLE = { t1_00: 't1', t1_01: 't1', t1_02: 't1', t2_00: 't2', t2_01: 't2', t3_00: 't3', t3_01: 't4' };

const speakersInput = ({ bernLabel = false } = {}) => {
  const index = makeSourceIndex(SETTINGS);
  for (const [sid, ls] of Object.entries(SCENES)) for (const [, spk, , text] of ls) addDialogRow(index, { speaker: spk, group: `g_${sid}`, text });
  const sceneLines = new Map();
  for (const [sid, ls] of Object.entries(SCENES)) {
    const lines = ls.map(([line_no, , speaker, text]) => ({ line_no, speaker, text: `${speaker}: ${text}` }));
    const ms = matchSceneLines(lines, index);
    sceneLines.set(sid, lines.map((l, i) => ({ ...l, match: ms[i] })));
  }
  return {
    index,
    sceneLines,
    scenes: new Map(Object.entries(TITLE).map(([sid, t]) => [sid, { title_id: t, category: t === 't3' ? 'side_stories' : 'event_stories' }])),
    nodes: new Map([node('entity:anis', '아니스'), node('entity:lily', '릴리'), node('entity:bern', '베르누이아'), node('entity:morg', '모르가나'), node('entity:kalia', '칼리아'), node('entity:a', '가가'), node('entity:b', '나나'), node('entity:queen', '퀸')]),
    names: [
      nm('아니스', 'entity:anis'), nm('릴리', 'entity:lily'), nm('베르누이아', 'entity:bern'), nm('모르가나', 'entity:morg'), nm('모나', 'entity:morg', '', 'merged_label', 'merge:char_모나'),
      nm('칼리아', 'entity:kalia'), nm('가가', 'entity:a'), nm('나나', 'entity:b'), nm('퀸', 'entity:queen'),
      ...(bernLabel ? [nm('양산을 든 여성', 'entity:bern', '', 'label')] : []),
    ],
    appearances: [
      app('t1_00', 1, '아니스', 'entity:anis'), app('t1_00', 2, '릴리', 'entity:lily'), app('t1_00', 3, '양산을 든 여성', null), app('t1_00', 4, '베르누이아', 'entity:bern'),
      app('t1_00', 5, '안내 방송', 'entity:queen'), app('t1_00', 6, '목소리', 'entity:queen'),
      app('t1_01', 1, '릴리', 'entity:lily'), app('t1_01', 2, '소녀', 'entity:kalia', 'a2'),
      { ...app('t1_01', 9, '작성자', 'entity:anis', 'a2'), mode: 'author' },
      app('t2_00', 1, '소녀', 'entity:a'), app('t2_00', 2, '아니스', 'entity:b', 'a2'),
      app('t2_01', 1, '칼리아', 'entity:kalia'), app('t2_01', 2, '소녀', null),
      app('t3_00', 1, '아니스', null), app('t3_01', 1, '아니스', 'entity:anis', 'title_unique'),
    ],
    unkItems: [
      { item_id: 't1_00__unk_001', scene_id: 't1_00', line_start: 5, line_end: 5, resolved_in_same_scene_to: null },
      { item_id: 't1_00__unk_002', scene_id: 't1_00', line_start: 6, line_end: 6, resolved_in_same_scene_to: null },
      { item_id: 't2_00__unk_001', scene_id: 't2_00', line_start: 3, line_end: 3, resolved_in_same_scene_to: { entity_id: 'morg', surface_text: '모르가나' } },
      { item_id: 't3_00__unk_001', scene_id: 't3_00', line_start: 1, line_end: 1, resolved_in_same_scene_to: { entity_id: 'char_모나', surface_text: '모나' } },
      { item_id: 't3_00__unk_002', scene_id: 't3_00', line_start: 9, line_end: 9, resolved_in_same_scene_to: null },
    ],
    identities: new Map([['t1_00__unk_001', [{ link_id: 'B1__t1__001', verdict: '정체 후보 있음', target_key: 'entity:anis', voice_index: null }]]]),
  };
};

test('verify speakers: S1 이름 같고 키 다름 · S2 키 하나에 대상 둘', () => {
  const r = speakersReport(speakersInput());
  assert.deepEqual(r.S1.map((x) => [x.label, x.node.key, x.name_keys.map((k) => [k.name_key, k.lines, k.portraits])]), [['릴리', 'entity:lily', [['852_name', 1, ['852']], ['npc_269_name', 1, ['269']]]]]);
  assert.deepEqual(r.S2.map((x) => [x.name_key, x.nodes.map((n) => n.key)]), [['20_name', ['entity:anis', 'entity:b']], ['913_name', ['entity:a', 'entity:kalia']]]);
});

test('verify speakers: S3 — 이어진 장면과 안 이어진 장면, 같은 이야기를 먼저', () => {
  const r = speakersReport(speakersInput());
  const x = r.S3.find((y) => y.name_key === '20_name');
  assert.ok(x);
  assert.equal(x.same_title, true);
  assert.deepEqual(x.unlinked.map((g) => [g.title, g.same_title, g.scenes.map((s) => [s.scene_id, s.has_appearance, s.lines])]), [['t1', true, [['t1_02', false, [1]]]], ['t3', false, [['t3_00', true, [2]]]]]);
  assert.equal(x.name_type, 'proper_name');
  assert.equal(r.counts.S3.unlinked_scenes, r.S3.reduce((s, y) => s + y.unlinked_scene_count, 0));
});

test('verify speakers: S4 — 같은 이야기·같은 그림, 대상 둘이면 빠지고 999·984는 안 쓴다', () => {
  const r = speakersReport(speakersInput());
  // 그림을 쓰는 이름 종류 수가 적은 것부터(20: 아니스 하나, 9042: 양산을 든 여성·베르누이아)
  assert.deepEqual(r.S4.map((x) => [x.title, x.portrait, x.label, x.node.key, x.same_label, x.has_appearance]), [['t1', '20', '아니스', 'entity:anis', true, false], ['t1', '9042', '양산을 든 여성', 'entity:bern', false, true]]);
  assert.deepEqual(r.S4_multi_node.map((x) => [x.title, x.portrait, x.nodes.map((n) => n.key), x.unlinked_labels]), [['t2', '253', ['entity:a', 'entity:kalia'], ['소녀']]]);
  assert.ok(![...r.S4, ...r.S4_multi_node].some((x) => ['999', '984'].includes(x.portrait)));
  assert.ok(!r.S7.some((x) => x.portraits.some((p) => ['999', '984'].includes(p.portrait))));
});

test('verify speakers: S5 — 같음·다름·합쳐진 옛 ID를 거쳐 같음·999·원본 줄 없음', () => {
  const r = speakersReport(speakersInput());
  const res = Object.fromEntries(r.S5.map((x) => [x.item_id, [x.result, x.judged?.key ?? null, x.portrait, x.dedicated]]));
  assert.deepEqual(res, {
    't1_00__unk_001': ['same', 'entity:anis', '20', true],
    't1_00__unk_002': ['no_portrait', null, '999', null],
    't2_00__unk_001': ['different', 'entity:morg', '20', true],
    't3_00__unk_001': ['same', 'entity:morg', '40', true],
    't3_00__unk_002': ['no_source_line', null, null, null],
  });
  assert.equal(r.S5.find((x) => x.item_id === 't3_00__unk_001').judged_by, 'same_scene_id');
  assert.equal(r.S5.find((x) => x.item_id === 't1_00__unk_001').judged_by, 'b_identity');
  assert.deepEqual(r.counts.S5, { different: 1, no_portrait: 1, no_source_line: 1, same: 2 });
});

test('verify speakers: 전용 그림 — 공용 이름이 하나라도 섞이면 전용 아님', () => {
  const inp = speakersInput();
  const d = dedicatedPortraits(inp.index.speakers, nameIndex(inp.names)).dedicated;
  assert.equal(d.get('20'), 'entity:anis'); // ???는 빼고 본다
  assert.equal(d.get('253'), null); // 소녀·칼리아: 칼리아 하나에만 이어져도 공용
  assert.equal(d.get('9042'), null); // 양산을 든 여성이 베르누이아의 이름에 없다
  assert.equal(d.get('999'), null);
  assert.equal(d.get('984'), null);
  const withLabel = speakersInput({ bernLabel: true });
  assert.equal(dedicatedPortraits(withLabel.index.speakers, nameIndex(withLabel.names)).dedicated.get('9042'), 'entity:bern');
});

test('verify speakers: S6 — 전용 그림이 다른 대상이면 conflict, 같으면 confirmed, 공용은 undecided, 작성자는 undecided_author', () => {
  const r = speakersReport(speakersInput());
  assert.deepEqual(r.S6.map((x) => [x.title, x.label, x.node.key, x.result]), [
    ['t2', '아니스', 'entity:b', 'conflict'],
    ['t1', '소녀', 'entity:kalia', 'undecided'],
    ['t1', '작성자', 'entity:anis', 'undecided_author'],
    ['t4', '아니스', 'entity:anis', 'confirmed'],
  ]);
  assert.equal(r.counts.S6.label_differs, 3);
});

test('verify: 같은 입력 두 번이면 결과가 같다', () => {
  assert.deepEqual(namesReport(namesInput()), namesReport(namesInput()));
  const a = speakersReport(speakersInput());
  const b = speakersReport(speakersInput());
  assert.deepEqual(a, b);
  const wrap = (rep) => ({ db: 'x.db', graph_content_hash: 'h', graph_hash_from: 'test', inputs: { tables: [{ table: 'T', files: 1, rows: 1, sha256: '0'.repeat(64) }], locales: [] }, ...rep });
  assert.equal(speakersMarkdown(wrap(a)), speakersMarkdown(wrap(b)));
  assert.equal(namesMarkdown(wrap(namesReport(namesInput()))), namesMarkdown(wrap(namesReport(namesInput()))));
  assert.equal(verifyId('S1', ['릴리', 'entity:lily']), verifyId('S1', ['릴리', 'entity:lily']));
  assert.notEqual(verifyId('S1', ['릴리', 'entity:lily']), verifyId('S2', ['릴리', 'entity:lily']));
});
