// 그래프 검증 2(GRAPH_RAG_PASS4_VERIFY2) 8절: 실제 그래프·GPT 없이 작은 가짜 입력으로만 돈다
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  BASIS, VERDICTS, buildFiles, cardId, cardRanges, checkShard, commandAllowed, commandsOf, compareAnswers, compareMarkdown, labelClass, packBundles, renderExcerpt, selectCards, visibleCard,
} from './graph/kg-cards-lib.mjs';
import { SCHEMA_PATH, buildPrompt, makeCtx, pathsOf, runBundle } from './graph/kg-cards.mjs';

// ---------------------------------------------------------------------------
// 가짜 그래프

const sc = (scene_id, title_id, scene_order) => ({ scene_id, title_id, scene_order, sub_title: `${scene_id} 부제`, line_count: 0 });
const nm = (name, node_key, scope_title = '', name_kind = 'canonical') => ({ name, name_vk: null, node_key, name_kind, scope_title, source: null });
const ap = (scene_id, label, node_key, resolved_by = node_key ? 'entity_id' : null, mode = 'present') => ({ scene_id, mode, label, node_key, resolved_by });
/** 장면 줄: [화자 또는 null, 대사]. 줄 번호는 1부터 */
const mkLines = (rows) => rows.map(([speaker, body], i) => ({ line_no: i + 1, speaker, text: speaker ? `${speaker}: ${body}` : body }));
const filler = (n, who = null) => Array.from({ length: n }, (_, i) => [who, `지문 ${i}`]);

const fakeGraph = () => {
  const scenes = [sc('a_00', 'tA', 1), sc('a_01', 'tA', 2), sc('a_02', 'tA', 3), sc('a_03', 'tA', 4), sc('a_04', 'tA', 5), sc('b_00', 'tB', 6)];
  const lines = new Map([
    ['a_00', mkLines([
      ['아니스', '안녕'], ['수상한 남자', '하나'], ['수상한 남자', '둘'], ['수상한 남자', '셋'], ['노인', '하나'], ['노인', '둘'],
      ['시민들', '와'], ['시민들', '와'], ['시민들', '와'], ['???', '누구'], ['???', '누구'], ['???', '누구'],
    ])],
    // 여자 손님 1줄 → 라피가 이 이야기에서 처음 말함(교대)
    ['a_01', mkLines([['여자 손님', '주문할게요'], ...filler(3), ['라피', '어서 오세요'], ['라피', '네']])],
    // 소녀 1줄 → 아니스(앞 장면에서 말함)가 이어 말하고, 범위 안 대사에 '아니스'가 나온다(교대). 행인 1줄 → 처음 말하는 네온이 16줄 뒤(교대 아님)
    ['a_02', mkLines([['소녀', '나는 아니스야'], ['아니스', '맞아'], ['행인', '저기요'], ...filler(15), ['네온', '늦었네']])],
    // 손님 1줄 → 뒤 화자는 대상이 둘이라 교대 아님
    ['a_03', mkLines([['겁먹은 소녀', '싫어'], ['손님', '하나'], ['둘이름', '나는 둘이름']])],
    ['a_04', mkLines([['소녀', '다시 왔어'], ['라피님', '네'], ['지휘관', '응']])],
    ['b_00', mkLines([...Array.from({ length: 20 }, () => ['경비원', '정지']), ['조수', '하나']])],
  ]);
  for (const s of scenes) s.line_count = lines.get(s.scene_id).length;
  return {
    scenes,
    titleOrder: new Map([['tA', 1], ['tB', 2]]),
    lines,
    appearances: [
      ap('a_00', '아니스', 'entity:anis'), ap('a_00', '수상한 남자', null), ap('a_00', '수상한 남자', 'entity:x', 'a2', 'mentioned'),
      ap('a_04', '라피님', 'entity:rapi'), ap('a_04', '지휘관', 'entity:cmd', 'a2'),
      ap('a_01', '라피', 'entity:rapi'), ap('a_02', '아니스', 'entity:anis'), ap('a_02', '네온', 'entity:neon'),
      ap('a_03', '겁먹은 소녀', 'entity:anis', 'a2'), ap('a_03', '둘이름', 'entity:a'), ap('a_03', '둘이름', 'entity:b'),
      ap('a_04', '소녀', 'entity:maria', 'label_link'),
    ],
    names: [nm('아니스', 'entity:anis'), nm('라피', 'entity:rapi'), nm('네온', 'entity:neon'), nm('지휘관', 'entity:cmd'), nm('마리아', 'entity:maria'), nm('아이', 'entity:anis', 'tA', 'alias_user'), nm('아이', 'entity:rapi', 'tB', 'alias_user')],
    inferred: [{ id: 'V1S6-0000000000', title: 'tA', label: '겁먹은 소녀', node: { key: 'entity:anis', resolved_by: ['a2'] }, scenes: ['a_03'] }],
  };
};

test('cards: 4.1 고르기 — 3줄·무리·역할 20줄·교대 두 가지·???·mentioned는 이어진 것으로 안 봄', () => {
  const cards = selectCards(fakeGraph());
  const got = Object.fromEntries(cards.map((c) => [`${c.title_id}/${c.label}`, c.source.map((s) => (s.kind === 'unlinked' ? s.why : s.kind))]));
  assert.deepEqual(got, {
    'tA/수상한 남자': ['lines_3'],
    'tA/여자 손님': ['role_alternation'],
    'tA/소녀': ['alternation', 'control'],
    'tA/겁먹은 소녀': ['inferred'],
    'tB/경비원': ['role_20_lines'],
  });
  // 노인 2줄·시민들(무리)·???·행인(16줄 뒤)·손님(역할 1줄, 뒤 화자는 대상 둘)·이어진 화자는 없다
  const alt = (label) => cards.find((c) => c.label === label).source[0].alternation;
  assert.deepEqual(alt('여자 손님'), [{ scene_id: 'a_01', line: 5, speaker: '라피', by: 'first_in_title' }]);
  assert.deepEqual(alt('소녀'), [{ scene_id: 'a_02', line: 2, speaker: '아니스', by: 'name_in_lines' }]);
  assert.equal(labelClass('관객들'), 'crowd');
  assert.equal(labelClass('안내'), 'crowd');
  assert.equal(labelClass('나루 12호'), 'role');
  assert.equal(labelClass('여직원'), 'role');
  assert.equal(labelClass('수상한 남자'), 'other');
});

test('cards: 4.1 역할 이름표는 20줄 미만이고 교대가 없으면 빠진다, 그 밖은 2줄이면 빠진다', () => {
  const g = fakeGraph();
  g.lines.set('b_00', mkLines([...Array.from({ length: 19 }, () => ['경비원', '정지']), ['조수', '하나']]));
  assert.ok(!selectCards(g).some((c) => c.label === '경비원'));
  g.lines.set('a_00', mkLines([['수상한 남자', '하나'], ['수상한 남자', '둘']]));
  assert.ok(!selectCards(g).some((c) => c.label === '수상한 남자'));
});

test('cards: 4.2·4.3 inferred·control, 같은 (이야기, 이름표)는 한 장에 source를 모두, 카드 ID', () => {
  const cards = selectCards(fakeGraph());
  const girl = cards.find((c) => c.label === '소녀');
  assert.equal(girl.card_id, cardId('tA', '소녀'));
  assert.match(girl.card_id, /^WHO-[0-9a-f]{10}$/);
  assert.deepEqual(girl.scenes, [{ scene_id: 'a_02', lines: 1 }, { scene_id: 'a_04', lines: 1 }]);
  assert.deepEqual(girl.source.map((s) => [s.kind, s.node ?? null]), [['unlinked', null], ['control', 'entity:maria']]);
  const scared = cards.find((c) => c.label === '겁먹은 소녀');
  assert.deepEqual(scared.source, [{ kind: 'inferred', node: 'entity:anis', resolved_by: ['a2'], verify_id: 'V1S6-0000000000' }]);
  // 이야기 차례 → 첫 장면 차례
  assert.deepEqual(cards.map((c) => c.label), ['수상한 남자', '여자 손님', '소녀', '겁먹은 소녀', '경비원']);
});

test('cards: 4.4 named_speakers — entity_id로 이어지고 이름표가 등록 이름인 화자만, 줄 수 순', () => {
  const cards = selectCards(fakeGraph());
  // 라피 2줄 · 아니스 2줄 · 네온 1줄. 라피님(등록 이름 아님)·지휘관(a2)·겁먹은 소녀(a2)는 빠진다
  assert.deepEqual(cards[0].named_speakers, ['라피', '아니스', '네온']);
  assert.deepEqual(cards.find((c) => c.title_id === 'tB').named_speakers, []);
});

test('cards: 4.5 발췌 — 장면 4개(앞 2·뒤 2), 이름표 줄 10개(앞 5·뒤 5), 앞뒤 4줄, 마지막 줄 뒤 11줄, 겹치면 합침', () => {
  const rows = [];
  for (let i = 1; i <= 100; i++) rows.push([[3, 10, 20, 30, 40, 50, 60, 70, 75, 80, 85, 86].includes(i) ? '그녀' : null, `줄 ${i}`]);
  const lines = new Map([['s1', mkLines(rows)], ['s2', mkLines([['그녀', '하나']])], ['s3', mkLines([['그녀', '하나']])], ['s4', mkLines([['그녀', '하나']])], ['s5', mkLines([...filler(2), ['그녀', '하나'], ...filler(20)])]]);
  const card = { label: '그녀', scenes: ['s1', 's2', 's3', 's4', 's5'].map((scene_id) => ({ scene_id, lines: 1 })) };
  const r = cardRanges(card, lines);
  assert.deepEqual([...r.keys()], ['s1', 's2', 's4', 's5']);
  // 앞 5(3,10,20,30,40) · 뒤 5(75,80,85,86 + 70) 앞뒤 4줄, 마지막 86 뒤 11줄 → 97
  assert.deepEqual(r.get('s1'), [[1, 14], [16, 24], [26, 34], [36, 44], [66, 97]]);
  assert.deepEqual(r.get('s5'), [[1, 14]]);
  const sceneOf = new Map(['s1', 's2', 's3', 's4', 's5'].map((s, i) => [s, { ...sc(s, 't', i), line_count: lines.get(s).length }]));
  const text = renderExcerpt(new Map([['s5', r.get('s5')]]), sceneOf, lines);
  const L = text.trim().split('\n');
  assert.equal(L[0], '@@@ s5 | s5 부제 | 23줄');
  assert.equal(L[1], '[L0001] 지문 0');
  assert.equal(L[3], '[L0003] 그녀: 하나');
  assert.equal(L.at(-1), '...');
  assert.equal(L.length, 1 + 14 + 1);
});

// ---------------------------------------------------------------------------
// 4.6 묶음

const packInput = () => {
  const g = fakeGraph();
  const cards = selectCards(g);
  return { g, cards, sceneOf: new Map(g.scenes.map((s) => [s.scene_id, s])) };
};

test('cards: 4.6 묶음 — 같은 이야기는 같은 묶음, 넘으면 나눔, 2회차는 이야기·카드 차례 거꾸로', () => {
  const { g, cards, sceneOf } = packInput();
  const p1 = packBundles({ cards, pass: 1, run: 'who9', sceneOf, lines: g.lines, limits: { maxCards: 3, maxChars: 100000 } });
  const label = (id) => cards.find((c) => c.card_id === id).label;
  // tA 카드 4장은 3장을 넘어 나뉘고, 남은 한 장 묶음에 tB가 들어간다
  assert.deepEqual(p1.map((b) => [b.bundle_id, b.card_ids.map(label)]), [['who9_p1_001', ['수상한 남자', '여자 손님', '소녀']], ['who9_p1_002', ['겁먹은 소녀', '경비원']]]);
  const p2 = packBundles({ cards, pass: 2, run: 'who9', sceneOf, lines: g.lines, limits: { maxCards: 3, maxChars: 100000 } });
  assert.deepEqual(p2.map((b) => b.card_ids.map(label)), [['경비원'], ['겁먹은 소녀', '소녀', '여자 손님'], ['수상한 남자']]);
  // 글자 수 한도
  const small = packBundles({ cards, pass: 1, run: 'who9', sceneOf, lines: g.lines, limits: { maxCards: 12, maxChars: 200 } });
  assert.ok(small.length > 2);
  for (const b of small) assert.ok(b.chars <= 200 || b.card_ids.length === 1);
});

test('cards: 4.4 묶음 파일에 source·대상·까닭·통계가 없다', () => {
  const { g, cards, sceneOf } = packInput();
  const files = buildFiles({ cards, run: 'who9', graphHash: 'h', sceneOf, lines: g.lines });
  const bundleFiles = [...files].filter(([k]) => k.startsWith('bundles/'));
  assert.ok(bundleFiles.length >= 4);
  for (const [name, text] of bundleFiles) {
    for (const bad of ['source', 'entity:', 'unlinked', 'inferred', 'control', 'lines_3', 'alternation', 'V1S6', 'resolved_by']) assert.ok(!text.includes(bad), `${name}에 ${bad}`);
    if (name.endsWith('.json')) for (const c of JSON.parse(text).cards) assert.deepEqual(Object.keys(c), ['card_id', 'title_id', 'label', 'scenes', 'named_speakers']);
  }
  assert.deepEqual(Object.keys(visibleCard(cards[0])), ['card_id', 'title_id', 'label', 'scenes', 'named_speakers']);
  assert.ok(files.get('cards.json').includes('"source"'));
});

test('cards: 4.6 같은 입력이면 같은 바이트', () => {
  const a = packInput();
  const b = packInput();
  const fa = buildFiles({ cards: a.cards, run: 'who9', graphHash: 'h', sceneOf: a.sceneOf, lines: a.g.lines });
  const fb = buildFiles({ cards: selectCards(b.g), run: 'who9', graphHash: 'h', sceneOf: b.sceneOf, lines: b.g.lines });
  assert.deepEqual([...fa.keys()], [...fb.keys()]);
  for (const [k, v] of fa) assert.equal(fb.get(k), v, k);
  const plan = JSON.parse(fa.get('plan.json'));
  assert.deepEqual(Object.keys(plan.passes), ['1', '2']);
  assert.match(plan.passes[1].list[0].sha256, /^[0-9a-f]{64}$/);
});

// ---------------------------------------------------------------------------
// 6절 형식 검사

const LINES = new Map([['a_00', mkLines([['소녀', '내 이름은 마리아야'], ['라피', '네'], [null, '소녀가 웃는다.']])], ['b_00', mkLines([['소녀', '다른 이야기']])]]);
const CTX = {
  titleOf: (sid) => ({ a_00: 'tA', a_01: 'tA', b_00: 'tB' }[sid] ?? null),
  lineOf: (sid, n) => LINES.get(sid)?.find((l) => l.line_no === n) ?? null,
  scenesOf: (titles) => new Set(titles.flatMap((t) => ({ tA: ['a_00', 'a_01'], tB: ['b_00'] }[t] ?? []))),
};
const BUNDLE = { bundle_id: 'who9_p1_001', cards: [{ card_id: 'WHO-aaaaaaaaaa', title_id: 'tA', label: '소녀', scenes: [{ scene_id: 'a_00', lines: 1 }], named_speakers: [] }, { card_id: 'WHO-bbbbbbbbbb', title_id: 'tA', label: '행인', scenes: [{ scene_id: 'a_00', lines: 0 }], named_speakers: [] }] };
const okNamed = () => ({ card_id: 'WHO-aaaaaaaaaa', verdict: 'NAMED', person: '마리아', scenes: ['a_00'], basis: ['SELF_NAMED'], evidence: [{ scene_id: 'a_00', line: 1, quote: ' 내 이름은 마리아야 ' }], counter: [] });
const okNot = () => ({ card_id: 'WHO-bbbbbbbbbb', verdict: 'NOT_NAMED', person: null, scenes: [], basis: [], evidence: [], counter: [] });
const codes = (answers, bundleId = BUNDLE.bundle_id) => checkShard({ bundle: BUNDLE, shard: { bundle_id: bundleId, answers }, ...CTX }).map((e) => `${e.code}@${e.where}`);

test('cards: 6절 형식 검사 — 통과와 오류 하나씩', () => {
  assert.deepEqual(codes([okNamed(), okNot()]), []);
  assert.deepEqual(codes([okNamed()]), ['CARD_MISSING@WHO-bbbbbbbbbb']);
  assert.deepEqual(codes([okNamed(), okNot(), okNot()]), ['CARD_DUP@WHO-bbbbbbbbbb']);
  assert.deepEqual(codes([okNamed(), okNot(), { ...okNot(), card_id: 'WHO-cccccccccc' }]), ['CARD_UNKNOWN@bundle']);
  assert.deepEqual(codes([okNamed(), okNot()], 'x'), ['BUNDLE_ID@bundle']);
  assert.deepEqual(checkShard({ bundle: BUNDLE, shard: null, ...CTX }).map((e) => e.code), ['FORMAT']);
  for (const k of ['person', 'scenes', 'basis', 'evidence']) {
    const a = okNamed();
    a[k] = k === 'person' ? '' : [];
    assert.deepEqual(codes([a, okNot()]), [`EMPTY@WHO-aaaaaaaaaa.${k}`], k);
  }
  assert.deepEqual(codes([{ ...okNamed(), verdict: 'UNSURE', person: null }, okNot()]), ['EMPTY@WHO-aaaaaaaaaa.person']);
  assert.deepEqual(codes([okNamed(), { ...okNot(), person: '누구' }]), ['NOT_NAMED_PERSON@WHO-bbbbbbbbbb.person']);
  assert.deepEqual(codes([okNamed(), { ...okNot(), basis: ['EVENT_MATCH'] }]), ['NOT_NAMED_BASIS@WHO-bbbbbbbbbb.basis']);
  assert.deepEqual(codes([{ ...okNamed(), scenes: ['a_01'] }, okNot()]), ['SCENE_OUTSIDE@WHO-aaaaaaaaaa.scenes']);
  assert.deepEqual(codes([{ ...okNamed(), person: '소 녀' }, okNot()]), ['PERSON_IS_LABEL@WHO-aaaaaaaaaa.person']);
  const ev = (e) => codes([{ ...okNamed(), evidence: [e] }, okNot()]);
  assert.deepEqual(ev({ scene_id: 'b_00', line: 1, quote: '다른 이야기' }), ['QUOTE_SCENE@WHO-aaaaaaaaaa.evidence[0]']);
  assert.deepEqual(ev({ scene_id: 'a_00', line: 9, quote: '네' }), ['QUOTE_LINE@WHO-aaaaaaaaaa.evidence[0]']);
  assert.deepEqual(ev({ scene_id: 'a_00', line: 1, quote: '내 이름은 라피야' }), ['QUOTE_MISMATCH@WHO-aaaaaaaaaa.evidence[0]']);
  assert.deepEqual(ev({ scene_id: 'a_00', line: 1, quote: '마리아' }), ['QUOTE_SHORT@WHO-aaaaaaaaaa.evidence[0]']);
  // 네 글자보다 짧아도 그 줄 대사 전체면 된다
  assert.deepEqual(ev({ scene_id: 'a_00', line: 2, quote: '네' }), []);
  assert.deepEqual(codes([{ ...okNamed(), counter: [{ scene_id: 'a_00', line: 3, quote: '없는 글' }] }, okNot()]), ['QUOTE_MISMATCH@WHO-aaaaaaaaaa.counter[0]']);
});

test('cards: 출력 스키마의 값이 검사와 같다', () => {
  const s = JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const it = s.properties.answers.items;
  assert.deepEqual(it.properties.verdict.enum, VERDICTS);
  assert.deepEqual(it.properties.basis.items.enum, BASIS);
  assert.deepEqual(it.required, Object.keys(it.properties));
  assert.deepEqual(it.properties.evidence.items.required, ['scene_id', 'line', 'quote']);
});

// ---------------------------------------------------------------------------
// 5절 명령 감시

test('cards: 5절 명령 감시 — 없는 장면 번호를 연 것은 규칙 밖이 아니다', () => {
  const T = { a_00: 'tA', b_00: 'tB' };
  const allowed = makeCtx({ get: (_sql, sid) => (T[sid] ? { title_id: T[sid] } : undefined) }).scenesOf(['tA']);
  const show = (sid) => commandAllowed(`node scripts/graph/pass3.mjs show ${sid} 1 20`, allowed);
  assert.deepEqual([show('a_00'), show('a_99'), show('b_00')], [true, true, false]);
});

test('cards: 5절 명령 감시 — 허용·다른 이야기 장면·다른 파일 읽기·감싼 명령', () => {
  const allowed = CTX.scenesOf(['tA']);
  const ok = (c) => commandAllowed(c, allowed);
  assert.equal(ok('node scripts/graph/pass3.mjs show a_00 1 20'), true);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show a_00 1 20'"), true);
  assert.equal(ok('/usr/bin/zsh -lc "node scripts/graph/pass3.mjs show \'a_01\' 5 9"'), true);
  assert.equal(ok("bash -lc 'cd /repo && node scripts/graph/pass3.mjs show a_00 1 5 && node scripts/graph/pass3.mjs show a_01 2 3'"), true);
  assert.equal(ok('node scripts/graph/pass3.mjs show a_00'), true);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show b_00 1 20'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show a_00 1 5 && node scripts/graph/pass3.mjs show b_00 1 5'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'cat docs/graphrag/GRAPH_RAG_PASS4_CARD_RULES.md'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs entity 라피'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show a_00 1 5 | head'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show a_00 1 5; rg 라피 data'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'cd /repo'"), false);
  const ev = [
    { type: 'item.started', item: { id: 'i1', type: 'command_execution', command: 'a' } },
    { type: 'item.completed', item: { id: 'i1', type: 'command_execution', command: 'a' } },
    { type: 'item.completed', item: { id: 'i2', type: 'command_execution', command: 'b' } },
    { type: 'item.completed', item: { id: 'i3', type: 'agent_message', text: 'x' } },
  ].map((e) => JSON.stringify(e)).join('\n');
  assert.deepEqual(commandsOf(`${ev}\nnot json\n`), ['a', 'b']);
});

// ---------------------------------------------------------------------------
// 5절 실행(가짜 codex)

const withRun = async (fn) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-cards-'));
  try {
    const P = pathsOf('who9', dir);
    fs.mkdirSync(P.bundles, { recursive: true });
    const json = `${JSON.stringify(BUNDLE)}\n`;
    fs.writeFileSync(path.join(P.bundles, `${BUNDLE.bundle_id}.json`), json);
    fs.writeFileSync(path.join(P.bundles, `${BUNDLE.bundle_id}.excerpts.txt`), '@@@ a_00 | 부제 | 3줄\n[L0001] 소녀: 내 이름은 마리아야\n');
    await fn(P);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
};
/** 차례대로 낼 출력·명령을 받아 codex 자리에 넣는 가짜 */
const fakeCodex = (steps) => {
  const calls = [];
  const fn = async ({ args, input, eventsPath }) => {
    const s = steps[calls.length];
    calls.push({ args, input });
    const ev = [{ type: 'thread.started', thread_id: 'th-1' }, ...(s.commands ?? []).map((c, i) => ({ type: 'item.completed', item: { id: `c${i}`, type: 'command_execution', command: c } })), { type: 'turn.completed', usage: { input_tokens: 10, cached_input_tokens: 0, output_tokens: 5 } }];
    fs.writeFileSync(eventsPath, ev.map((e) => JSON.stringify(e)).join('\n'));
    fs.writeFileSync(args[args.indexOf('-o') + 1], JSON.stringify(s.out));
    return { code: 0, stderr: '', ms: 1 };
  };
  return { fn, calls };
};
const OPTS = { model: 'm', reasoning: 'high', maxRetries: 2 };
const ENTRY = { bundle_id: BUNDLE.bundle_id, titles: ['tA'], card_ids: BUNDLE.cards.map((c) => c.card_id), sha256: 'abc' };
const logRows = (P) => fs.readFileSync(P.runLog, 'utf8').trim().split('\n').map((l) => JSON.parse(l));

test('cards: 실행 — 통과하면 답을 쓰고, 형식 오류는 같은 세션에 그 카드만 다시 받아 합친다', async () => {
  await withRun(async (P) => {
    const bad = { ...okNamed(), evidence: [{ scene_id: 'a_00', line: 1, quote: '없는 말' }] };
    const fake = fakeCodex([{ out: { bundle_id: BUNDLE.bundle_id, answers: [bad, okNot()] }, commands: ["/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show a_00 1 3'"] }, { out: { bundle_id: BUNDLE.bundle_id, answers: [okNamed()] } }]);
    const r = await runBundle({ P, pass: 1, entry: ENTRY, opts: OPTS, ctx: CTX, bin: 'codex', runCodex: fake.fn, rulesText: '규칙', log: () => {} });
    assert.equal(r.status, 'pass');
    assert.equal(fake.calls.length, 2);
    assert.deepEqual(fake.calls[1].args.slice(0, 3), ['exec', 'resume', 'th-1']);
    assert.ok(fake.calls[0].args.includes('read-only'));
    assert.match(fake.calls[1].input, /카드 1장\(WHO-aaaaaaaaaa\)/);
    assert.ok(!fake.calls[1].input.includes('규칙'));
    const shard = JSON.parse(fs.readFileSync(path.join(P.shards(1), `${BUNDLE.bundle_id}.json`), 'utf8'));
    assert.equal(shard.bundle_sha256, 'abc');
    assert.deepEqual(shard.answers, [okNamed(), okNot()]);
    assert.deepEqual(logRows(P).map((x) => [x.attempt, x.status, x.partial_retry ?? null, x.commands, x.final_status ?? null]), [[0, 'invalid', null, 1, null], [1, 'pass', 1, 0, 'pass']]);
  });
});

test('cards: 실행 — 규칙 밖 명령이 하나라도 있으면 off_rule, 답을 쓰지 않는다', async () => {
  await withRun(async (P) => {
    const fake = fakeCodex([{ out: { bundle_id: BUNDLE.bundle_id, answers: [okNamed(), okNot()] }, commands: ["/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show a_00 1 3'", "/usr/bin/zsh -lc 'cat data/graph/kg/cards/who9/cards.json'"] }]);
    const r = await runBundle({ P, pass: 2, entry: ENTRY, opts: OPTS, ctx: CTX, bin: 'codex', runCodex: fake.fn, rulesText: '규칙', log: () => {} });
    assert.equal(r.status, 'off_rule');
    assert.equal(fake.calls.length, 1);
    assert.ok(!fs.existsSync(path.join(P.shards(2), `${BUNDLE.bundle_id}.json`)));
    const row = logRows(P)[0];
    assert.equal(row.final_status, 'off_rule');
    assert.deepEqual(row.off_rule, ["/usr/bin/zsh -lc 'cat data/graph/kg/cards/who9/cards.json'"]);
  });
});

test('cards: 프롬프트 — 한 줄 지시, 규칙, 카드 JSON, 발췌 차례', () => {
  const p = buildPrompt({ bundle: BUNDLE, bundleJson: JSON.stringify(BUNDLE), excerpt: '@@@ a_00', rulesText: '# 규칙' });
  const L = p.split('\n');
  assert.match(L[0], /카드 2장.*who9_p1_001/);
  assert.deepEqual([L.indexOf('=== 규칙 ==='), L.indexOf('=== 카드 JSON ==='), L.indexOf('=== 원문 발췌 ===')].map((i) => i > 0), [true, true, true]);
  assert.ok(L.indexOf('=== 규칙 ===') < L.indexOf('=== 카드 JSON ===') && L.indexOf('=== 카드 JSON ===') < L.indexOf('=== 원문 발췌 ==='));
});

// ---------------------------------------------------------------------------
// 7절 견주기

test('cards: 7절 견주기 — both_named(이야기 범위 이름)·both_not·split, graph 칸, label_links 초안', () => {
  const names = [nm('마리아', 'entity:maria'), nm('닥터', 'entity:maria', 'tA', 'alias_user'), nm('닥터', 'entity:doc', 'tB', 'alias_user'), nm('라피', 'entity:rapi'), nm('동명', 'entity:p'), nm('동명', 'entity:q')];
  const card = (id, label, source, title = 'tA') => ({ card_id: id, title_id: title, label, scenes: [], named_speakers: [], source });
  const A = (verdict, person, scenes = ['a_00']) => ({ card_id: '', verdict, person, scenes, basis: verdict === 'NOT_NAMED' ? [] : ['SELF_NAMED'], evidence: [{ scene_id: 'a_00', line: 1, quote: 'q' }], counter: [] });
  const cards = [
    card('W1', '소녀', [{ kind: 'unlinked' }]),
    card('W2', '노인', [{ kind: 'unlinked' }]),
    card('W3', '반장', [{ kind: 'control', node: 'entity:maria' }]),
    card('W4', '겁먹은 소녀', [{ kind: 'inferred', node: 'entity:maria' }]),
    card('W5', '그림자', [{ kind: 'inferred', node: 'entity:maria' }]),
    card('W6', '누구', [{ kind: 'unlinked' }]),
    card('W7', '없음', [{ kind: 'unlinked' }]),
  ];
  const p1 = new Map([['W1', A('NAMED', '닥터', ['a_00', 'a_01'])], ['W2', A('NOT_NAMED', null)], ['W3', A('NAMED', '마리아')], ['W4', A('NAMED', '라피')], ['W5', A('NOT_NAMED', null)], ['W6', A('NAMED', '동명')]]);
  const p2 = new Map([['W1', A('NAMED', '마 리 아', ['a_01'])], ['W2', A('NOT_NAMED', null)], ['W3', A('NAMED', '마리아')], ['W4', A('UNSURE', '라피')], ['W5', A('UNSURE', '마리아')], ['W6', A('NAMED', '동명')], ['W7', A('NOT_NAMED', null)]]);
  const rep = compareAnswers({ cards, p1, p2, names });
  const by = Object.fromEntries(rep.rows.map((r) => [r.card_id, r]));
  assert.equal(by.W1.result, 'both_named');
  assert.equal(by.W1.scenes_differ, true);
  assert.deepEqual(by.W1.label_link_draft, { surface: '소녀', scenes: ['a_01'], to: 'entity:maria' });
  assert.equal(by.W2.result, 'both_not');
  assert.deepEqual([by.W3.result, by.W3.graph], ['both_named', 'same']);
  assert.equal(by.W3.label_link_draft, undefined);
  assert.deepEqual([by.W4.result, by.W4.graph], ['split', 'differ']);
  assert.deepEqual([by.W5.result, by.W5.graph], ['split', 'none']);
  // 대상이 여럿이면 대상 없이 같은 이름으로 견주고, 초안의 to는 null
  assert.deepEqual([by.W6.result, by.W6.p1.resolved.candidates, by.W6.label_link_draft.to], ['both_named', ['entity:p', 'entity:q'], null]);
  assert.deepEqual(rep.missing, [{ card_id: 'W7', p1: false, p2: true }]);
  assert.deepEqual(rep.summary.by_result, { both_named: 3, both_not: 1, split: 2 });
  assert.deepEqual(rep.summary.graph, { differ: 1, none: 1, same: 1 });
  const md = compareMarkdown({ run: 'who9', ...rep });
  const order = ['## 확인용', '## inferred 가운데', '## unlinked의 both_named', '## split'].map((h) => md.indexOf(h));
  assert.ok(order.every((x, i) => x > 0 && (i === 0 || x > order[i - 1])));
  assert.ok(!md.includes('| W2 |'));
});
