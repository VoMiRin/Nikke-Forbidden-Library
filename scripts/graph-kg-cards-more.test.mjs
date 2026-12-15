// 그래프 검증 3(GRAPH_RAG_PASS4_VERIFY3) 8절: hook·recall 카드. 실제 그래프·GPT 없이 작은 가짜 입력으로만 돈다
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import {
  GREP_RE, HOOK_ROLES, HOOK_VERDICTS, buildHookFiles, checkHookShard, commandAllowedHook, compareHookAnswers, compareHookMarkdown, grepText, grepWordProblem, hookCardId, hookRanges, questionOf, selectHookCards, splitCommand,
} from './graph/kg-cards-hook.mjs';
import {
  CLUE_TYPES, RECALL_BASIS, RECALL_KINDS, RELATION_TYPES, WEIGHTS, buildRecallFiles, checkRecallShard, compareRecallAnswers, compareRecallMarkdown, failingCardIds, graphIndex, graphLabel, makeNameResolver, mergeFacts, overlaps,
  parseSizes, recallStrata, sampleKey, sampleStrata, selectRecallCards,
} from './graph/kg-cards-recall.mjs';
import { CARD_KINDS, kindOf, kindSpec, pathsOf, runBundle } from './graph/kg-cards.mjs';

const mkLines = (rows) => rows.map(([speaker, body], i) => ({ line_no: i + 1, speaker, text: speaker ? `${speaker}: ${body}` : body }));
const filler = (n, from = 0) => Array.from({ length: n }, (_, i) => [null, `지문 ${from + i}`]);
const readSchema = (kind) => JSON.parse(fs.readFileSync(kindSpec(kind).schema, 'utf8'));

// ---------------------------------------------------------------------------
// 틀

test('cards 틀: kind 없는 plan은 who, 종류마다 규칙·스키마·첫 줄이 따로', () => {
  assert.equal(kindOf({ run: 'who1', passes: {} }), 'who');
  assert.equal(kindOf({ kind: 'recall' }), 'recall');
  assert.deepEqual(CARD_KINDS, ['who', 'hook', 'recall']);
  assert.match(kindSpec('hook').rules, /GRAPH_RAG_PASS4_HOOK_RULES\.md$/);
  assert.match(kindSpec('recall').schema, /kg-cards-recall\.schema\.json$/);
  const b = { bundle_id: 'x_p1_001', cards: [{}, {}] };
  assert.match(kindSpec('hook').head(b), /카드 2장.*x_p1_001/);
  assert.match(kindSpec('recall').head(b), /장면 2개.*x_p1_001/);
  assert.match(kindSpec('who').head(b), /화자 판정자.*카드 2장/);
});

test('cards 틀: 출력 스키마의 값이 검사와 같고 모든 칸이 required', () => {
  const h = readSchema('hook').properties.answers.items;
  assert.deepEqual(h.required, Object.keys(h.properties));
  assert.deepEqual(h.properties.verdict.enum, HOOK_VERDICTS);
  assert.deepEqual(h.properties.evidence.items.properties.role.enum, HOOK_ROLES);
  assert.deepEqual(h.properties.evidence.items.required, ['scene_id', 'line', 'quote', 'role']);
  assert.equal(h.additionalProperties, false);
  const f = readSchema('recall').properties.answers.items.properties.facts.items;
  assert.deepEqual(f.required, ['kind', 'subject', 'target', 'relation_type', 'clue_type', 'basis', 'claimant', 'weight', 'line_start', 'line_end', 'quote_line', 'quote']);
  assert.deepEqual(f.required, Object.keys(f.properties));
  assert.equal(f.additionalProperties, false);
  assert.deepEqual(f.properties.kind.enum, RECALL_KINDS);
  assert.deepEqual(f.properties.relation_type.anyOf[0].enum, RELATION_TYPES);
  assert.deepEqual(f.properties.clue_type.anyOf[0].enum, CLUE_TYPES);
  assert.deepEqual(f.properties.basis.enum, RECALL_BASIS);
  assert.deepEqual(f.properties.weight.enum, WEIGHTS);
});

// ---------------------------------------------------------------------------
// A: hook 5.1 카드·묶음

const hookFake = () => {
  const scenes = [{ scene_id: 's1', title_id: 'tA', scene_order: 1, sub_title: '하나', line_count: 50 }, { scene_id: 's2', title_id: 'tB', scene_order: 2, sub_title: '둘', line_count: 10 }];
  const lines = new Map([['s1', mkLines(filler(50))], ['s2', mkLines([['라피', '안녕하세요 지휘관'], ...filler(9)])]]);
  const h = (item_id, scene_id, title_id, a, b, status = '짝 없음') => ({ item_id, scene_id, title_id, status, clue_category: 'item', clue_links: '[]', cluster_id: null, note: `[검색 예산 소진] ${scene_id} ${a}줄의 의문`, text: `${scene_id} ${a}줄 단서`, line_start: a, line_end: b });
  const hooks = [h('s2__clh_001', 's2', 'tB', 3, 4), h('s1__clh_002', 's1', 'tA', 20, 21, '해결됨(남은 의문)'), h('s1__clh_001', 's1', 'tA', 5, 5)];
  return { scenes, lines, hooks, sceneOf: new Map(scenes.map((s) => [s.scene_id, s])) };
};

test('hook 5.1: 카드 칸·차례(장면 → 줄), 의문 앞머리 떼기, 발췌 앞뒤 15줄', () => {
  const { hooks, sceneOf, lines } = hookFake();
  const cards = selectHookCards({ hooks, sceneOf });
  assert.deepEqual(cards.map((c) => c.item_id), ['s1__clh_001', 's1__clh_002', 's2__clh_001']);
  assert.equal(cards[0].card_id, hookCardId('s1__clh_001'));
  assert.match(cards[0].card_id, /^HOOK-[0-9a-f]{10}$/);
  assert.equal(cards[0].question, 's1 5줄의 의문');
  assert.equal(questionOf('그냥 의문'), '그냥 의문');
  assert.deepEqual(cards[0].clue_links, []);
  assert.deepEqual(hookRanges(cards[1], lines).get('s1'), [[5, 36]]);
  assert.deepEqual(hookRanges(cards[0], lines).get('s1'), [[1, 20]]);
  assert.deepEqual(hookRanges(cards[2], lines).get('s2'), [[1, 10]]);
});

test('hook 5.1: 감추는 칸이 묶음에 없고, 같은 입력이면 같은 바이트, 2회차는 거꾸로', () => {
  const f = hookFake();
  const make = () => buildHookFiles({ cards: selectHookCards(f), run: 'hook9', graphHash: 'h', sceneOf: f.sceneOf, lines: f.lines, limits: { maxCards: 2, maxChars: 100000 } });
  const a = make();
  const b = make();
  assert.deepEqual([...a.keys()], [...b.keys()]);
  for (const [k, v] of a) assert.equal(b.get(k), v, k);
  const plan = JSON.parse(a.get('plan.json'));
  assert.equal(plan.kind, 'hook');
  const ids = (pass) => plan.passes[pass].list.map((x) => x.card_ids.map((id) => JSON.parse(a.get('cards.json')).cards.find((c) => c.card_id === id).item_id));
  assert.deepEqual(ids(1), [['s1__clh_001', 's1__clh_002'], ['s2__clh_001']]);
  assert.deepEqual(ids(2), [['s2__clh_001', 's1__clh_002'], ['s1__clh_001']]);
  for (const [name, text] of a) {
    if (!name.startsWith('bundles/')) continue;
    for (const bad of ['item_id', '__clh_', 'status', '짝 없음', '해결됨', 'clue_category', 'clue_links', 'cluster_id', '검색 예산']) assert.ok(!text.includes(bad), `${name}에 ${bad}`);
    if (name.endsWith('.json')) for (const c of JSON.parse(text).cards) assert.deepEqual(Object.keys(c), ['card_id', 'title_id', 'scene_id', 'line_start', 'line_end', 'clue', 'question']);
  }
  assert.ok(a.get('cards.json').includes('"item_id"'));
  // 발췌는 단서 줄 앞뒤 15줄(같은 장면 카드는 합친다)
  assert.match(a.get('bundles/hook9_p1_001.excerpts.txt'), /^@@@ s1 \| 하나 \| 50줄\n\[L0001\] 지문 0\n/);
  assert.match(a.get('bundles/hook9_p1_001.excerpts.txt'), /\[L0036\] 지문 35\n\.\.\.\n$/);
});

// ---------------------------------------------------------------------------
// A: 5.2 grep

test('hook 5.2: grep 출력 — 요약 줄, 40줄씩, 다음 offset, 짧은 낱말', () => {
  const rows = Array.from({ length: 45 }, (_, i) => ({ scene_id: i < 30 ? 'main_01_00' : 'main_01_01', line_no: i + 1, title_id: 'main_story__chapter_01', text: `라피: 생명유지 장치 ${i}` }));
  const t1 = grepText({ word: '생명유지 장치', rows }).split('\n');
  assert.equal(t1[0], '"생명유지 장치": 장면 2개, 45줄 · 1~40번째 · 다음 --offset=40');
  assert.equal(t1[1], 'main_01_00 [L0001] (main_story__chapter_01) 라피: 생명유지 장치 0');
  assert.equal(t1.length, 41);
  const t2 = grepText({ word: '생명유지 장치', rows, offset: 40 }).split('\n');
  assert.equal(t2[0], '"생명유지 장치": 장면 2개, 45줄 · 41~45번째');
  assert.equal(t2.length, 6);
  assert.equal(grepText({ word: '없는 말', rows: [] }), '"없는 말": 장면 0개, 0줄');
  assert.equal(grepWordProblem('생'), '낱말은 두 글자 이상이어야 한다');
  assert.equal(grepWordProblem(undefined), '낱말은 두 글자 이상이어야 한다');
  assert.equal(grepWordProblem('생명'), null);
});

// ---------------------------------------------------------------------------
// A: 5.3 명령 허용

test('hook 5.3: show(모든 장면)·grep만, 따옴표 안의 | ; & < >는 이어 붙임이 아니다', () => {
  const ok = commandAllowedHook;
  assert.equal(ok("node scripts/graph/kg-cards.mjs grep '생명유지 장치'"), true);
  assert.equal(ok('node scripts/graph/kg-cards.mjs grep 생명유지'), true);
  assert.equal(ok("/usr/bin/zsh -lc \"node scripts/graph/kg-cards.mjs grep '생명|장치' --title=main_story__chapter_25 --offset=40\""), true);
  // 옵션을 따옴표로 감싼 것도 같은 명령이다. 그 밖의 옵션은 감싸도 안 된다
  assert.equal(ok("/usr/bin/zsh -lc \"node scripts/graph/kg-cards.mjs grep '지휘관' '--title=lost_relics__조난일지'\""), true);
  assert.equal(ok("node scripts/graph/kg-cards.mjs grep '지휘관' --title='lost_relics__조난일지' \"--offset=40\""), true);
  assert.equal(ok("node scripts/graph/kg-cards.mjs grep '지휘관' '--db=x.db'"), false);
  // 장면 ID의 빈칸을 \\로 쓴 것
  assert.equal(ok('/usr/bin/zsh -lc "node scripts/graph/pass3.mjs show 불길한\\\\ 소리.wav_02 1 25"'), true);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs grep \"a;b&c<d>e\"'"), true);
  assert.equal(ok("bash -lc 'cd /repo && node scripts/graph/kg-cards.mjs grep 마리안 && node scripts/graph/pass3.mjs show other_99_01 1 40'"), true);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs grep 마리안; node scripts/graph/pass3.mjs show x_00'"), true);
  // 거절
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs grep 마리안 | head'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs grep 마리안 > /tmp/x'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs grep 마리안 &'"), false);
  assert.equal(ok('node scripts/graph/kg-cards.mjs grep "$(cat x)"'), false);
  assert.equal(ok("/usr/bin/zsh -lc 'rg 마리안 data'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'cat docs/graphrag/GRAPH_RAG_PASS4_HOOK_RULES.md'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs build --run=x'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs grep 마리안 --db=x'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'node scripts/graph/kg-cards.mjs grep \"열린 따옴표'"), false);
  assert.equal(ok("/usr/bin/zsh -lc 'cd /repo'"), false);
  assert.deepEqual(splitCommand("a 'b|c' && d \"e;f\"; g"), ["a 'b|c'", 'd "e;f"', 'g']);
  assert.equal(splitCommand('a | b'), null);
  assert.ok(GREP_RE.test("node scripts/graph/kg-cards.mjs grep 'x'"));
});

// ---------------------------------------------------------------------------
// A: 5.4 형식 검사

const H_LINES = new Map([['s1', mkLines([...filler(19), ['라피', '생명유지 장치가 멈췄어'], ['엔더슨', '그래'], ['라피', '네']])], ['s2', mkLines([['엔더슨', '전기가 끊어졌기 때문이네'], ['라피', '네']])]]);
const H_CTX = { titleOf: (sid) => ({ s1: 'tA', s2: 'tB' }[sid] ?? null), lineOf: (sid, n) => H_LINES.get(sid)?.find((l) => l.line_no === n) ?? null };
const H_BUNDLE = { bundle_id: 'hook9_p1_001', cards: [{ card_id: 'HOOK-aaaaaaaaaa', title_id: 'tA', scene_id: 's1', line_start: 20, line_end: 21, clue: '단서', question: '왜 멈췄는지' }, { card_id: 'HOOK-bbbbbbbbbb', title_id: 'tA', scene_id: 's1', line_start: 22, line_end: 22, clue: '단서', question: '누구인지' }] };
const hOk = () => ({ card_id: 'HOOK-aaaaaaaaaa', verdict: 'ANSWERED', evidence: [{ scene_id: 's2', line: 1, quote: '전기가 끊어졌기 때문이네', role: 'ANSWER' }, { scene_id: 's1', line: 20, quote: '생명유지 장치가 멈췄어', role: 'CONTEXT' }], counter: [], terms: ['생명유지 장치', '전기'] });
const hNone = () => ({ card_id: 'HOOK-bbbbbbbbbb', verdict: 'NOT_FOUND', evidence: [], counter: [], terms: ['누구'] });
const hCodes = (answers, bundleId = H_BUNDLE.bundle_id) => checkHookShard({ bundle: H_BUNDLE, shard: { bundle_id: bundleId, answers }, ...H_CTX }).map((e) => `${e.code}@${e.where}`);

test('hook 5.4: 형식 검사 — 통과와 오류 하나씩', () => {
  assert.deepEqual(hCodes([hOk(), hNone()]), []);
  assert.deepEqual(hCodes([{ ...hOk(), verdict: 'PARTLY' }, hNone()]), []);
  assert.deepEqual(hCodes([hOk()]), ['CARD_MISSING@HOOK-bbbbbbbbbb']);
  assert.deepEqual(hCodes([hOk(), hNone(), hNone()]), ['CARD_DUP@HOOK-bbbbbbbbbb']);
  assert.deepEqual(hCodes([hOk(), hNone(), { ...hNone(), card_id: 'HOOK-cccccccccc' }]), ['CARD_UNKNOWN@bundle']);
  assert.deepEqual(hCodes([hOk(), hNone()], 'x'), ['BUNDLE_ID@bundle']);
  assert.deepEqual(checkHookShard({ bundle: H_BUNDLE, shard: null, ...H_CTX }).map((e) => e.code), ['FORMAT']);
  assert.deepEqual(hCodes([{ ...hOk(), verdict: 'MAYBE' }, hNone()]), ['VERDICT@HOOK-aaaaaaaaaa.verdict']);
  assert.deepEqual(hCodes([hOk(), { ...hNone(), evidence: [hOk().evidence[0]] }]), ['NOT_FOUND_EVIDENCE@HOOK-bbbbbbbbbb.evidence']);
  assert.deepEqual(hCodes([{ ...hOk(), evidence: [hOk().evidence[1]] }, hNone()]), ['NO_ANSWER@HOOK-aaaaaaaaaa.evidence']);
  assert.deepEqual(hCodes([{ ...hOk(), evidence: [{ ...hOk().evidence[1], role: 'ANSWER' }] }, hNone()]), ['ANSWER_IN_CLUE@HOOK-aaaaaaaaaa.evidence']);
  assert.deepEqual(hCodes([{ ...hOk(), evidence: [...hOk().evidence, { ...hOk().evidence[1], role: 'MAIN' }] }, hNone()]), ['ROLE@HOOK-aaaaaaaaaa.evidence[2].role']);
  assert.deepEqual(hCodes([hOk(), { ...hNone(), terms: [] }]), ['TERMS_EMPTY@HOOK-bbbbbbbbbb.terms']);
  assert.deepEqual(hCodes([hOk(), { ...hNone(), terms: [' '] }]), ['TERMS_EMPTY@HOOK-bbbbbbbbbb.terms']);
  const ev = (e) => hCodes([{ ...hOk(), evidence: [hOk().evidence[0], { role: 'CONTEXT', ...e }] }, hNone()]);
  assert.deepEqual(ev({ scene_id: 'zz', line: 1, quote: '전기가' }), ['QUOTE_SCENE@HOOK-aaaaaaaaaa.evidence[1]']);
  assert.deepEqual(ev({ scene_id: 's2', line: 9, quote: '전기가' }), ['QUOTE_LINE@HOOK-aaaaaaaaaa.evidence[1]']);
  assert.deepEqual(ev({ scene_id: 's2', line: 1, quote: '가스가 끊어졌다' }), ['QUOTE_MISMATCH@HOOK-aaaaaaaaaa.evidence[1]']);
  assert.deepEqual(ev({ scene_id: 's2', line: 1, quote: '전기' }), ['QUOTE_SHORT@HOOK-aaaaaaaaaa.evidence[1]']);
  assert.deepEqual(ev({ scene_id: 's2', line: 2, quote: '네' }), []);
  assert.deepEqual(hCodes([{ ...hOk(), counter: [{ scene_id: 's1', line: 21, quote: '없는 글' }] }, hNone()]), ['QUOTE_MISMATCH@HOOK-aaaaaaaaaa.counter[0]']);
});

// ---------------------------------------------------------------------------
// A: 5.5 견주기

test('hook 5.5: both_found·found_differ·one_found·both_none, compare.md 차례', () => {
  const card = (id) => ({ card_id: id, item_id: `${id}__clh`, title_id: 'tA', scene_id: 's1', line_start: 1, line_end: 1, status: '짝 없음', question: `${id} 의문` });
  const A = (verdict, scenes = []) => ({ verdict, evidence: scenes.map((s, i) => ({ scene_id: s, line: i + 1, quote: '인용 글귀', role: i === 0 || s.startsWith('x') ? 'ANSWER' : 'CONTEXT' })), counter: [], terms: ['낱말'] });
  const cards = ['H1', 'H2', 'H3', 'H4', 'H5'].map(card);
  const p1 = new Map([['H1', A('ANSWERED', ['s2', 's3'])], ['H2', A('PARTLY', ['s2'])], ['H3', A('NOT_FOUND')], ['H4', A('NOT_FOUND')], ['H5', A('ANSWERED', ['s2'])]]);
  const p2 = new Map([['H1', A('PARTLY', ['x3', 's2'])], ['H2', A('ANSWERED', ['s4'])], ['H3', A('ANSWERED', ['s2'])], ['H4', A('NOT_FOUND')]]);
  const rep = compareHookAnswers({ cards, p1, p2 });
  const by = Object.fromEntries(rep.rows.map((r) => [r.card_id, r.result]));
  // H1: 1회차 ANSWER s2, 2회차 ANSWER x3(CONTEXT s2는 세지 않음) → 같은 ANSWER 장면 없음
  assert.deepEqual(by, { H1: 'found_differ', H2: 'found_differ', H3: 'one_found', H4: 'both_none' });
  p2.set('H1', A('PARTLY', ['s2']));
  const rep2 = compareHookAnswers({ cards, p1, p2 });
  assert.equal(rep2.rows[0].result, 'both_found');
  assert.deepEqual(rep2.rows[0].shared_scenes, ['s2']);
  assert.deepEqual(rep2.summary.by_result, { both_found: 1, found_differ: 1, one_found: 1, both_none: 1 });
  assert.deepEqual(rep2.missing, [{ card_id: 'H5', p1: true, p2: false }]);
  const md = compareHookMarkdown({ run: 'hook9', ...rep2 });
  const order = ['## both_found', '## found_differ', '## one_found', '## both_none'].map((h) => md.indexOf(h));
  assert.ok(order.every((x, i) => x > 0 && (i === 0 || x > order[i - 1])));
  assert.match(md, /- H4 H4 의문/);
  assert.match(md, /ANSWER s2 L1 "인용 글귀"/);
});

// ---------------------------------------------------------------------------
// B: 6.1 층과 뽑기

const sceneRow = (scene_id, line_count, scene_order) => ({ scene_id, title_id: `t_${scene_id[0]}`, scene_order, sub_title: '', line_count });

test('recall 6.1: 층 경계 — quiet(80줄·n·관계 근거·hook_ends 모두 0)이 먼저, thin은 150줄 이상의 앞 1/5, normal은 40줄 이상', () => {
  const scenes = [
    sceneRow('q_80', 80, 1), sceneRow('q_79', 79, 2), sceneRow('q_ev', 80, 3), sceneRow('q_he', 80, 4), sceneRow('q_n', 80, 5), sceneRow('q_150', 150, 6), sceneRow('x_39', 39, 7), sceneRow('x_40', 40, 8), sceneRow('x_149', 149, 9),
    ...Array.from({ length: 10 }, (_, i) => sceneRow(`b_${i}`, 150 + i * 10, 10 + i)),
  ];
  // b_0·b_1은 n 0인데 관계 근거가 있어 quiet이 아니고 가장 얇다. b_2(1/170)와 b_3(2/180) 가운데 더 얇은 것은 없다 → 앞 2개(10/5)
  const n = new Map([['q_n', 1], ['x_149', 1], ...Array.from({ length: 8 }, (_, i) => [`b_${i + 2}`, i + 1])]);
  const relEv = new Map([['q_ev', 1], ['b_0', 2], ['b_1', 1]]);
  const hookEnds = new Map([['q_he', 1]]);
  const st = recallStrata({ scenes, n, relEv, hookEnds });
  assert.deepEqual(Object.fromEntries(st), {
    q_80: 'quiet', q_150: 'quiet', q_79: 'normal', q_ev: 'normal', q_he: 'normal', q_n: 'normal', x_40: 'normal', x_149: 'normal',
    b_0: 'thin', b_1: 'thin', b_2: 'normal', b_3: 'normal', b_4: 'normal', b_5: 'normal', b_6: 'normal', b_7: 'normal', b_8: 'normal', b_9: 'normal',
  });
  assert.ok(!st.has('x_39'));
  // 비율이 같으면 장면 ID 차례
  const tie = recallStrata({ scenes: [sceneRow('z_b', 200, 1), sceneRow('z_a', 400, 2), ...Array.from({ length: 8 }, (_, i) => sceneRow(`z_${i}`, 200, 3 + i))], n: new Map([['z_b', 1], ['z_a', 2], ...Array.from({ length: 8 }, (_, i) => [`z_${i}`, 5])]), relEv: new Map(), hookEnds: new Map() });
  assert.deepEqual([...tie].filter(([, k]) => k === 'thin').map(([s]) => s).sort(), ['z_a', 'z_b']);
});

test('recall 6.1: 뽑기는 sha256("recall1|" + 장면 ID) 차례, 수를 늘리면 앞선 장면이 그대로 들어간다', () => {
  const strata = new Map([...Array.from({ length: 12 }, (_, i) => [`q_${i}`, 'quiet']), ...Array.from({ length: 12 }, (_, i) => [`n_${i}`, 'normal']), ['t_0', 'thin']]);
  const small = sampleStrata(strata, parseSizes('quiet:2,thin:5,normal:3'));
  const big = sampleStrata(strata, parseSizes('quiet:6,normal:7'));
  for (const k of ['quiet', 'normal']) assert.deepEqual(big.get(k).slice(0, small.get(k).length), small.get(k));
  assert.deepEqual(small.get('thin'), ['t_0']);
  assert.equal(big.get('thin').length, 1); // 빠진 층은 기본값 40
  const keys = big.get('quiet').map(sampleKey);
  assert.deepEqual(keys, [...keys].sort());
  assert.deepEqual(parseSizes(null), { quiet: 40, thin: 40, normal: 50 });
  assert.throws(() => parseSizes('loud:3'), /--size/);
});

// ---------------------------------------------------------------------------
// B: 6.2 카드와 묶음

const recallFake = () => {
  const scenes = [sceneRow('a.c.p.u._00', 45, 1), sceneRow('b_00', 50, 2), sceneRow('c_00', 60, 3)];
  const lines = new Map(scenes.map((s) => [s.scene_id, mkLines(filler(s.line_count))]));
  const sceneOf = new Map(scenes.map((s) => [s.scene_id, s]));
  const picked = new Map([['quiet', ['c_00']], ['thin', ['a.c.p.u._00']], ['normal', ['b_00']]]);
  return { scenes, lines, sceneOf, picked, n: new Map([['b_00', 3]]) };
};

test('recall 6.2: 카드는 장면 차례, 감추는 칸(층·n·그래프 기록)이 묶음에 없고, 같은 바이트, 2회차는 거꾸로', () => {
  const f = recallFake();
  const cards = selectRecallCards(f);
  assert.deepEqual(cards.map((c) => [c.card_id, c.stratum, c.n]), [['a.c.p.u._00', 'thin', 0], ['b_00', 'normal', 3], ['c_00', 'quiet', 0]]);
  const make = () => buildRecallFiles({ cards, run: 'recall9', graphHash: 'h', sceneOf: f.sceneOf, lines: f.lines, sizes: parseSizes(null), strataSizes: { quiet: 1, thin: 1, normal: 1 }, limits: { maxCards: 2, maxChars: 100000 } });
  const a = make();
  const b = make();
  for (const [k, v] of a) assert.equal(b.get(k), v, k);
  const plan = JSON.parse(a.get('plan.json'));
  assert.equal(plan.kind, 'recall');
  assert.deepEqual(plan.passes[1].list.map((x) => x.card_ids), [['a.c.p.u._00', 'b_00'], ['c_00']]);
  assert.deepEqual(plan.passes[2].list.map((x) => x.card_ids), [['c_00', 'b_00'], ['a.c.p.u._00']]);
  for (const [name, text] of a) {
    if (!name.startsWith('bundles/')) continue;
    for (const bad of ['stratum', 'quiet', 'thin', 'normal', 'sample_rank', '"n"']) assert.ok(!text.includes(bad), `${name}에 ${bad}`);
    if (name.endsWith('.json')) for (const c of JSON.parse(text).cards) assert.deepEqual(Object.keys(c), ['card_id', 'title_id', 'line_count']);
  }
  // 발췌는 장면 전체
  const ex = a.get('bundles/recall9_p1_002.excerpts.txt').trim().split('\n');
  assert.equal(ex[0], '@@@ c_00 |  | 60줄');
  assert.equal(ex.length, 61);
  // 글자 수 한도: 장면 하나가 넘으면 그 하나만
  const small = buildRecallFiles({ cards, run: 'recall9', graphHash: 'h', sceneOf: f.sceneOf, lines: f.lines, sizes: parseSizes(null), strataSizes: {}, limits: { maxCards: 8, maxChars: 100 } });
  assert.deepEqual(JSON.parse(small.get('plan.json')).passes[1].list.map((x) => x.card_ids.length), [1, 1, 1]);
});

// ---------------------------------------------------------------------------
// B: 6.3 형식 검사

const R_LINES = mkLines([['라피', '나는 카운터스 소속이야'], ['소녀', '안녕'], ['아니스', '라피는 우리 대장이야'], [null, '지휘관이 고개를 끄덕인다.'], ...filler(56)]);
const R_BUNDLE = { bundle_id: 'recall9_p1_001', cards: [{ card_id: 'a.c.p.u._00', title_id: 'tA', line_count: 60 }, { card_id: 'b_00', title_id: 'tB', line_count: 60 }] };
const R_CTX = { linesOf: () => R_LINES };
const rel = (x = {}) => ({ kind: 'RELATION', subject: '라피', target: '카운터스', relation_type: 'affiliation', clue_type: null, basis: 'SHOWN', claimant: null, weight: 'KEY', line_start: 1, line_end: 3, quote_line: 1, quote: '나는 카운터스 소속이야', ...x });
const clue = (x = {}) => ({ kind: 'CLUE', subject: '라피', target: null, relation_type: null, clue_type: 'TRAIT', basis: 'SHOWN', claimant: null, weight: 'MINOR', line_start: 1, line_end: 1, quote_line: 1, quote: '나는 카운터스 소속이야', ...x });
const spk = (x = {}) => ({ kind: 'SPEAKER', subject: '소녀', target: '라피', relation_type: null, clue_type: null, basis: 'SHOWN', claimant: null, weight: 'MINOR', line_start: 2, line_end: 3, quote_line: 2, quote: '안녕', ...x });
const rCodes = (facts, other = []) => checkRecallShard({ bundle: R_BUNDLE, shard: { bundle_id: R_BUNDLE.bundle_id, answers: [{ card_id: 'a.c.p.u._00', facts }, { card_id: 'b_00', facts: other }] }, ...R_CTX }).map((e) => `${e.code}@${e.where}`);
const W = 'a.c.p.u._00.facts[0]';

test('recall 6.3: 형식 검사 — 통과와 오류 하나씩', () => {
  assert.deepEqual(rCodes([rel(), clue(), spk()]), []);
  assert.deepEqual(rCodes([rel({ subject: '지휘관', basis: 'CLAIMED', claimant: '아니스' })]), []);
  assert.deepEqual(rCodes([]), []);
  assert.deepEqual(checkRecallShard({ bundle: R_BUNDLE, shard: { bundle_id: R_BUNDLE.bundle_id, answers: [{ card_id: 'b_00', facts: [] }] }, ...R_CTX }).map((e) => e.code), ['CARD_MISSING']);
  assert.deepEqual(rCodes([{ ...rel(), kind: 'EVENT' }]), [`KIND@${W}.kind`]);
  assert.deepEqual(rCodes([rel({ basis: 'SEEN' })]), [`BASIS@${W}.basis`]);
  assert.deepEqual(rCodes([rel({ weight: 'BIG' })]), [`WEIGHT@${W}.weight`]);
  assert.deepEqual(rCodes([rel({ relation_type: 'friend' })]), [`RELATION_TYPE@${W}.relation_type`]);
  assert.deepEqual(rCodes([clue({ clue_type: 'HINT' })]), [`CLUE_TYPE@${W}.clue_type`]);
  assert.deepEqual(rCodes([rel({ relation_type: null })]), [`EMPTY@${W}.relation_type`]);
  assert.deepEqual(rCodes([rel({ clue_type: 'LORE' })]), [`NOT_NULL@${W}.clue_type`]);
  assert.deepEqual(rCodes([rel({ target: null })]), [`EMPTY@${W}.target`]);
  assert.deepEqual(rCodes([clue({ target: '카운터스' })]), [`NOT_NULL@${W}.target`]);
  assert.deepEqual(rCodes([clue({ clue_type: null })]), [`EMPTY@${W}.clue_type`]);
  assert.deepEqual(rCodes([clue({ relation_type: 'affiliation' })]), [`NOT_NULL@${W}.relation_type`]);
  assert.deepEqual(rCodes([spk({ subject: '아니스 소녀' })]), [`SPEAKER_LABEL@${W}.subject`, `NAME_NOT_IN_SCENE@${W}.subject`]);
  assert.deepEqual(rCodes([spk({ subject: '아니스', target: '라피' })]), []);
  assert.deepEqual(rCodes([spk({ relation_type: 'affiliation' })]), [`NOT_NULL@${W}.relation_type`]);
  assert.deepEqual(rCodes([rel({ target: '라 피' })]), [`SAME_ENDS@${W}.target`, `NAME_NOT_IN_SCENE@${W}.target`]);
  assert.deepEqual(rCodes([rel({ target: '엘리시온' })]), [`NAME_NOT_IN_SCENE@${W}.target`]);
  assert.deepEqual(rCodes([rel({ basis: 'CLAIMED', claimant: null })]), [`EMPTY@${W}.claimant`]);
  assert.deepEqual(rCodes([rel({ basis: 'CLAIMED', claimant: '마리안' })]), [`NAME_NOT_IN_SCENE@${W}.claimant`]);
  assert.deepEqual(rCodes([rel({ claimant: '아니스' })]), [`NOT_NULL@${W}.claimant`]);
  assert.deepEqual(rCodes([rel({ line_start: 0 })]), [`LINES@${W}.line_start`]);
  assert.deepEqual(rCodes([rel({ quote_line: 4 })]), [`LINES@${W}.line_start`]);
  assert.deepEqual(rCodes([rel({ line_end: 61 })]), [`LINES@${W}.line_start`]);
  assert.deepEqual(rCodes([rel({ line_end: 41 })]), [`SPAN@${W}.line_end`]);
  assert.deepEqual(rCodes([rel({ line_end: 40 })]), []);
  assert.deepEqual(rCodes([rel({ quote: '카운터스 소속이다' })]), [`QUOTE_MISMATCH@${W}.quote`]);
  assert.deepEqual(rCodes([spk({ quote: '안' })]), [`QUOTE_SHORT@${W}.quote`]);
  // 점이 든 장면 ID도 카드로 찾는다(그 카드만 다시 받기)
  assert.deepEqual(failingCardIds([{ where: `${W}.quote` }, { where: 'b_00' }], ['a.c.p.u._00', 'b_00']), ['a.c.p.u._00', 'b_00']);
  assert.equal(failingCardIds([{ where: 'bundle' }], ['b_00']), null);
});

// ---------------------------------------------------------------------------
// B: 6.4~6.6 이름 잇기·합치기·그래프와 견주기

const G_ROWS = () => ({
  relations: [
    { link_id: 'r1', subject_key: 'A', target_key: 'B', relation_type: 'affinity_or_trust', bidirectional: 0 },
    { link_id: 'r2', subject_key: 'A', target_key: 'C', relation_type: 'affiliation', bidirectional: 0 },
    { link_id: 'r3', subject_key: 'B', target_key: 'A', relation_type: 'affiliation', bidirectional: 0 },
    { link_id: 'r4', subject_key: 'A', target_key: 'D', relation_type: 'affinity_or_trust', bidirectional: 0 },
  ],
  relEvidence: [
    { link_id: 'r1', scene_id: 's1', line_start: 10, line_end: 12 },
    { link_id: 'r2', scene_id: 's1', line_start: 30, line_end: 30 },
    { link_id: 'r3', scene_id: 's1', line_start: 50, line_end: 51 },
    { link_id: 'r4', scene_id: 's2', line_start: 1, line_end: 1 },
  ],
  p1Items: [
    { scene_id: 's1', item_id: 's1__rln_001', kind: 'rln', line_start: 70, line_end: 70, subject_key: 'D', target_key: 'C' },
    { scene_id: 's1', item_id: 's1__clh_001', kind: 'clh', line_start: 80, line_end: 80, subject_key: null, target_key: null },
    { scene_id: 's1', item_id: 's1__eac_001', kind: 'eac', line_start: 90, line_end: 90, subject_key: null, target_key: null },
  ],
  hookEnds: [{ scene_id: 's1', end_key: 'lines:s1:100-100', line_start: 100, line_end: 100 }],
  appearances: [
    { scene_id: 's1', mode: 'present', label: '가', node_key: 'A' },
    { scene_id: 's1', mode: 'present', label: '소녀', node_key: 'A' },
    { scene_id: 's1', mode: 'mentioned', label: '나', node_key: 'B' },
    { scene_id: 's1', mode: 'present', label: '둘', node_key: 'C' },
    { scene_id: 's1', mode: 'present', label: '둘', node_key: 'D' },
  ],
  names: [
    { name: '가', name_vk: '가', node_key: 'A', name_kind: 'canonical', scope_title: '' },
    { name: '다', name_vk: '다', node_key: 'C', name_kind: 'canonical', scope_title: '' },
    { name: '라', name_vk: '라', node_key: 'D', name_kind: 'canonical', scope_title: '' },
    { name: '마', name_vk: '마', node_key: 'B', name_kind: 'alias_user', scope_title: 'tA' },
    { name: '마', name_vk: '마', node_key: 'D', name_kind: 'alias_user', scope_title: 'tB' },
  ],
  nodes: [{ node_key: 'A', name: '가' }, { node_key: 'B', name: '나' }, { node_key: 'C', name: '다' }, { node_key: 'D', name: '라' }],
});

test('recall 6.4: 이름 잇기 — 장면 이름표(mentioned 포함)가 하나면 그것, 아니면 names(전체·이야기 범위), 못 이으면 이름 열쇠', () => {
  const r = makeNameResolver(G_ROWS());
  assert.deepEqual([r('s1', 'tA', '가').entity, r('s1', 'tA', '가').by], ['A', 'appearance']);
  assert.equal(r('s1', 'tA', '나').entity, 'B');
  // 이름표 '둘'은 대상이 둘 → names에도 없어 못 이음
  assert.deepEqual([r('s1', 'tA', '둘').entity, r('s1', 'tA', '둘').vk], [null, '둘']);
  assert.equal(r('s9', 'tA', '마').entity, 'B');
  assert.equal(r('s9', 'tB', '마').entity, 'D');
  assert.equal(r('s9', 'tA', '다').entity, 'C');
  assert.equal(r('s1', 'tA', ''), null);
});

const F = (kind, subject, target, a, b, x = {}) => ({ kind, subject, target, relation_type: kind === 'RELATION' ? 'affinity_or_trust' : null, clue_type: kind === 'CLUE' ? 'LORE' : null, basis: 'SHOWN', claimant: null, weight: 'MINOR', line_start: a, line_end: b, quote_line: a, quote: '인용 글귀', ...x });

test('recall 6.5: 짝짓기 — 앞뒤 3줄, 방향 무시, 후보가 여럿이면 같은 관계 종류 → 더 많이 겹친 것', () => {
  assert.equal(overlaps(10, 12, 15, 16), true);
  assert.equal(overlaps(10, 12, 16, 16), false);
  const resolve = makeNameResolver(G_ROWS());
  const endsOf = (f) => ({ s: resolve('s1', 'tA', f.subject), t: f.kind === 'CLUE' ? null : resolve('s1', 'tA', f.target) });
  const f1 = [F('RELATION', '가', '나', 10, 12), F('CLUE', '가', null, 30, 34), F('SPEAKER', '소녀', '가', 5, 5)];
  const f2 = [
    F('RELATION', '나', '가', 10, 12, { relation_type: 'conflict_or_hostility' }), F('RELATION', '나', '가', 14, 15),
    F('CLUE', '가', null, 34, 40), F('CLUE', '가', null, 30, 33), F('SPEAKER', '소 녀', '나', 5, 5), F('RELATION', '가', '다', 10, 12),
  ];
  const m = mergeFacts({ f1, f2, endsOf });
  const pairs = m.filter((x) => x.p1 && x.p2).map((x) => [x.kind, x.i1, x.i2]);
  // 관계는 같은 종류(i2=1)가 더 많이 겹친 다른 종류(i2=0)보다 먼저, 단서는 더 많이 겹친 i2=3
  assert.deepEqual(pairs.sort(), [['CLUE', 1, 3], ['RELATION', 0, 1], ['SPEAKER', 2, 4]].sort());
  assert.deepEqual(m.filter((x) => !x.p1).map((x) => x.i2).sort(), [0, 2, 5]);
  assert.equal(m.length, 6);
});

test('recall 6.6: 그래프 판정 값 하나씩과 type_differs·direction_differs', () => {
  const G = graphIndex(G_ROWS());
  const lab = (kind, s, t, a, b, x = {}) => {
    const fact = F(kind, s, t, a, b, x);
    const r = graphLabel({ G, sid: 's1', kind, fact, s: G.resolve('s1', 'tA', s), t: kind === 'CLUE' ? null : G.resolve('s1', 'tA', t), range: [a, b] });
    return [r.graph, r.matched, r.flags];
  };
  assert.deepEqual(lab('RELATION', '가', '나', 11, 11), ['same', ['r1'], []]);
  assert.deepEqual(lab('RELATION', '나', '가', 13, 14, { relation_type: 'conflict_or_hostility' }), ['same', ['r1'], ['type_differs']]);
  assert.deepEqual(lab('RELATION', '가', '나', 50, 50, { relation_type: 'affiliation' }), ['same', ['r3'], ['direction_differs']]);
  assert.deepEqual(lab('RELATION', '나', '가', 50, 50, { relation_type: 'affiliation' }), ['same', ['r3'], []]);
  assert.deepEqual(lab('RELATION', '가', '나', 60, 60), ['pair_scene', ['r1', 'r3'], []]);
  assert.deepEqual(lab('RELATION', '가', '라', 30, 30), ['near', [], []]);
  assert.deepEqual(lab('RELATION', '다', '라', 70, 70), ['memo_only', [], []]);
  assert.deepEqual(lab('RELATION', '다', '나', 80, 80), ['clue', [], []]);
  assert.deepEqual(lab('RELATION', '가', '라', 120, 120), ['pair_other', [], []]);
  assert.deepEqual(lab('RELATION', '가', '라', 120, 120, { relation_type: 'affiliation' }), ['none', [], []]);
  assert.deepEqual(lab('RELATION', '다', '나', 120, 120), ['none', [], []]);
  assert.deepEqual(lab('CLUE', '가', null, 80, 80), ['same', [], []]);
  assert.deepEqual(lab('CLUE', '가', null, 102, 103), ['same', [], []]);
  assert.deepEqual(lab('CLUE', '가', null, 10, 10), ['relation', [], []]);
  assert.deepEqual(lab('CLUE', '가', null, 90, 90), ['event_only', [], []]);
  assert.deepEqual(lab('CLUE', '가', null, 120, 120), ['none', [], []]);
  assert.deepEqual(lab('SPEAKER', '소녀', '가', 5, 5), ['same', ['A'], []]);
  assert.deepEqual(lab('SPEAKER', '소녀', '다', 5, 5), ['differ', [], []]);
  assert.deepEqual(lab('SPEAKER', '노인', '가', 5, 5), ['none', [], []]);
  // mentioned 이름표는 화자 판정에 안 쓴다
  assert.deepEqual(lab('SPEAKER', '나', '마', 5, 5), ['none', [], []]);
});

test('recall 6.6: 두 번 합친 항목·빠진 후보·거꾸로 재기, compare.md 차례', () => {
  const cards = [{ card_id: 's1', title_id: 'tA', line_count: 120, stratum: 'quiet', n: 0 }, { card_id: 's9', title_id: 'tA', line_count: 50, stratum: 'normal', n: 0 }];
  const p1 = new Map([['s1', { card_id: 's1', facts: [F('RELATION', '가', '나', 11, 11, { weight: 'KEY' }), F('RELATION', '다', '라', 70, 70), F('CLUE', '가', null, 120, 120, { weight: 'KEY' }), F('RELATION', '가', '나', 50, 50, { relation_type: 'affiliation' })] }], ['s9', { card_id: 's9', facts: [] }]]);
  const p2 = new Map([['s1', { card_id: 's1', facts: [F('RELATION', '나', '가', 12, 13), F('RELATION', '라', '다', 69, 71, { weight: 'KEY' }), F('SPEAKER', '소녀', '다', 5, 5, { weight: 'KEY' })] }]]);
  const rep = compareRecallAnswers({ cards, p1, p2, graph: G_ROWS() });
  assert.deepEqual(rep.missing, [{ card_id: 's9', p1: true, p2: false }]);
  const rows = rep.rows.map((r) => [r.kind, r.both, r.graph, r.missing, r.key, r.flags]);
  assert.deepEqual(rows, [
    ['SPEAKER', false, 'differ', true, true, []],
    ['RELATION', true, 'same', false, true, []],
    ['RELATION', false, 'same', false, false, ['direction_differs']],
    ['RELATION', true, 'memo_only', true, true, []],
    ['CLUE', false, 'none', true, true, []],
  ]);
  assert.deepEqual(rep.rows[1].range, [11, 13]);
  const q = rep.summary.strata.quiet;
  assert.deepEqual([q.scenes, q.compared, q.p1_items, q.p2_items, q.both, q.both_missing, q.both_missing_key], [1, 1, 4, 3, 2, 1, 1]);
  // 거꾸로 재기: s1 근거 관계 r1·r2·r3 가운데 찾은 것 r1·r3
  assert.deepEqual(q.reverse, { relations: 3, found: 2, ratio: 0.667 });
  assert.deepEqual(rep.reverse_missed, [{ card_id: 's1', stratum: 'quiet', link_id: 'r2' }]);
  assert.deepEqual(Object.keys(rep.matched_records), ['r1', 'r3']);
  const md = compareRecallMarkdown({ run: 'recall9', ...rep });
  const order = ['## 1. 층마다', '## 2. 두 번 다 나온 빠진 후보 1', '## 3. 한 번만 나온 KEY 빠진 후보 2', '## 4. type_differs · direction_differs 1'].map((h) => md.indexOf(h));
  assert.ok(order.every((x, i) => x > 0 && (i === 0 || x > order[i - 1])), order.join(','));
  assert.match(md, /\| quiet \| 1\/1 \| 4 \| 3 \| 2 \| 1\(1\) \| 1\(1\) \| 2\/3 66\.7% \|/);
  assert.match(md, /r3 affiliation B → A/);
});

// ---------------------------------------------------------------------------
// 실행(가짜 codex): 종류마다 검사·명령 허용·재시도

const withRun = async (bundle, excerpt, fn) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kg-cards-more-'));
  try {
    const P = pathsOf('x9', dir);
    fs.mkdirSync(P.bundles, { recursive: true });
    fs.writeFileSync(path.join(P.bundles, `${bundle.bundle_id}.json`), `${JSON.stringify(bundle)}\n`);
    fs.writeFileSync(path.join(P.bundles, `${bundle.bundle_id}.excerpts.txt`), excerpt);
    await fn(P);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
};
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

test('실행 hook: grep·show는 되고 스키마는 hook 것, 다른 명령은 off_rule', async () => {
  const entry = { bundle_id: H_BUNDLE.bundle_id, titles: ['tA'], card_ids: H_BUNDLE.cards.map((c) => c.card_id), sha256: 'abc' };
  await withRun(H_BUNDLE, '@@@ s1 | 하나 | 22줄\n', async (P) => {
    const out = { bundle_id: H_BUNDLE.bundle_id, answers: [hOk(), hNone()] };
    const fake = fakeCodex([{ out, commands: ["/usr/bin/zsh -lc \"node scripts/graph/kg-cards.mjs grep '생명|유지'\"", "/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show s2 1 2'"] }]);
    const r = await runBundle({ P, pass: 1, entry, opts: OPTS, ctx: H_CTX, bin: 'codex', kind: 'hook', runCodex: fake.fn, rulesText: '규칙', log: () => {} });
    assert.equal(r.status, 'pass');
    assert.equal(fake.calls[0].args[fake.calls[0].args.indexOf('--output-schema') + 1], kindSpec('hook').schema);
    assert.match(fake.calls[0].input.split('\n')[0], /떡밥 탐색자.*카드 2장/);
    const fake2 = fakeCodex([{ out, commands: ["/usr/bin/zsh -lc 'cat data/graph/kg/cards/x9/cards.json'"] }]);
    const r2 = await runBundle({ P, pass: 2, entry, opts: OPTS, ctx: H_CTX, bin: 'codex', kind: 'hook', runCodex: fake2.fn, rulesText: '규칙', log: () => {} });
    assert.equal(r2.status, 'off_rule');
  });
});

test('실행 recall: 점이 든 장면 ID 카드만 다시 받고, 그 묶음 장면의 show만 규칙 안', async () => {
  const entry = { bundle_id: R_BUNDLE.bundle_id, titles: ['tA', 'tB'], card_ids: ['a.c.p.u._00', 'b_00'], sha256: 'abc' };
  await withRun(R_BUNDLE, '@@@ a.c.p.u._00 |  | 60줄\n', async (P) => {
    const bad = { card_id: 'a.c.p.u._00', facts: [rel({ quote: '없는 말' })] };
    const fake = fakeCodex([{ out: { bundle_id: R_BUNDLE.bundle_id, answers: [bad, { card_id: 'b_00', facts: [] }] }, commands: ["/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show a.c.p.u._00 1 60'"] }, { out: { bundle_id: R_BUNDLE.bundle_id, answers: [{ card_id: 'a.c.p.u._00', facts: [rel()] }] } }]);
    const r = await runBundle({ P, pass: 1, entry, opts: OPTS, ctx: R_CTX, bin: 'codex', kind: 'recall', runCodex: fake.fn, rulesText: '규칙', log: () => {} });
    assert.equal(r.status, 'pass');
    assert.match(fake.calls[1].input, /카드 1장\(a\.c\.p\.u\._00\)/);
    const shard = JSON.parse(fs.readFileSync(path.join(P.shards(1), `${R_BUNDLE.bundle_id}.json`), 'utf8'));
    assert.deepEqual(shard.answers.map((a) => a.facts.length), [1, 0]);
    const fake2 = fakeCodex([{ out: { bundle_id: R_BUNDLE.bundle_id, answers: [{ card_id: 'a.c.p.u._00', facts: [] }, { card_id: 'b_00', facts: [] }] }, commands: ["/usr/bin/zsh -lc 'node scripts/graph/pass3.mjs show c_00 1 60'"] }]);
    const r2 = await runBundle({ P, pass: 2, entry, opts: OPTS, ctx: R_CTX, bin: 'codex', kind: 'recall', runCodex: fake2.fn, rulesText: '규칙', log: () => {} });
    assert.equal(r2.status, 'off_rule');
  });
});
