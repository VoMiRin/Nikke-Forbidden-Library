import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, test } from 'node:test';
import { openGraph } from '../../scripts/graph/kg-core.mjs';
import { parseChapterTextBlocks, SCRIPTS_ROOT_DIR, sha256 } from '../../scripts/graph/lib.mjs';
import { checkArticle, checkerOf, checkEntry } from './check.mjs';
import { checkFormat, graphFile, parseText, readJson, validateReferences } from './content.mjs';
import { readEntry, sceneLocation } from './evidence.mjs';
import { run } from './references.mjs';

const scene = (scene_id, ranges) => ({ kind: 'scene', scene_id, ...(ranges && { ranges }) });
const relation = (id) => ({ kind: 'relation', id });
const makeArticle = (target = 'entity:char_라피', evidence = [scene('radio_tower_01')], slug = 'sample') => ({
  version: 1, id: 'doc-' + slug, slug, target, title: '시험', infobox: [],
  sections: [{ title: '개요', paragraphs: [{ number: 1, kind: 'fact', text: '가다.', evidence }] }],
});
const paragraph = (a) => a.sections[0].paragraphs[0];

test('글은 문단 번호·사실/해석·본문·근거가 필수이고 번호와 근거는 중복할 수 없다', () => {
  checkFormat(makeArticle());
  for (const field of ['number', 'kind', 'text', 'evidence']) {
    const article = makeArticle();
    delete paragraph(article)[field];
    assert.throws(() => checkFormat(article), /required/);
  }
  for (const change of [
    { kind: 'opinion' }, { kind: 'interpretation' }, { number: 0 }, { text: ' ' }, { evidence: [] },
    { evidence: [scene('a'), scene('a')] }, { evidence: [scene('a', [[0, 1]])] }, { spoiler: true },
  ]) {
    const article = makeArticle();
    Object.assign(paragraph(article), change);
    assert.throws(() => checkFormat(article));
  }
  const a = makeArticle();
  a.sections.push(structuredClone(a.sections[0]));
  assert.throws(() => checkFormat(a), /문단 번호 중복/);
  assert.throws(() => checkFormat({ ...makeArticle(), infobox: [scene('a')] }));
  assert.throws(() => checkFormat({ ...makeArticle(), slug: '../name' }));
});

test('past는 정보표 관계의 선택 불리언이고 다른 기록이나 본문 근거에서는 거절한다', () => {
  const a = makeArticle();
  const record = { ...relation('x'), past: true };
  for (const past of [true, false]) checkFormat({ ...a, infobox: [{ ...record, past }] });
  for (const kind of ['identity', 'hook', 'open_hook']) {
    assert.throws(() => checkFormat({ ...a, infobox: [{ ...record, kind }] }));
  }
  assert.throws(() => checkFormat({ ...a, infobox: [{ ...record, past: 'true' }] }));
  assert.throws(() => checkFormat({ ...a, infobox: [record, relation('x')] }), /중복/);
  paragraph(a).evidence = [record];
  assert.throws(() => checkFormat(a));
});

test('해석은 절 제목의 끝이나 상위 절 제목의 끝이 성격·관계일 때 허용한다', () => {
  const a = makeArticle(undefined, [scene('a'), scene('b')]);
  const section = a.sections[0];
  paragraph(a).kind = 'interpretation';
  for (const title of ['기본 성격', '인간관계', '지휘관과의 관계']) {
    section.title = title;
    checkFormat(a);
  }
  section.subsections = [{ title: '동료', paragraphs: [{ ...paragraph(a), number: 2 }] }];
  checkFormat(a);
  paragraph(a).kind = 'fact';
  section.title = '관계도';
  assert.throws(() => checkFormat(a), /2문단/);
  section.subsections[0].title = '동료와의 관계';
  checkFormat(a);
  section.subsections.push({ title: '성격 변화', paragraphs: [{ ...section.subsections[0].paragraphs[0], number: 3 }] });
  assert.throws(() => checkFormat(a), /3문단/);
});

const db = graphFile('kg', 'nikke_graph.db');
describe('읽기 전용 그래프에서 근거 검사', { skip: !fs.existsSync(db) && '로컬 그래프 DB 필요' }, () => {
  let g, ctx;
  const articles = [
    makeArticle('entity:char_라피', [relation('D1__003__008')], 'large'),
    makeArticle('entity:char_시리얼', [scene('시리얼_00')], 'small'),
    makeArticle('entity:org_미실리스', [relation('DI3__001__010')], 'org'),
    makeArticle('term:A2__001#E18', [scene('main_07_01')], 'event'),
  ];
  before(() => {
    g = openGraph(db);
    ctx = checkerOf(g, articles);
  });
  after(() => g.close());

  test('글이 없어도 대표 대상 표에서 없는 ID와 후보에 들지 않는 ID를 모두 알린다', async t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-names-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const file = path.join(dir, 'names.json');
    fs.writeFileSync(file, JSON.stringify({ 지휘관: 'entity:char_라피', '양산형 니케': 'term:missing' }));
    const { ok, reports } = await run(['check'], dir);
    assert.equal(ok, false);
    assert.equal(reports[0].slug, 'names.json');
    const messages = reports[0].errors.map(error => error.message);
    assert.match(messages[0], /지휘관.*entity:char_라피.*후보가 아님.*entity:char_지휘관/);
    assert.match(messages[1], /양산형 니케.*없는 대상 ID: term:missing/);
    fs.writeFileSync(file, JSON.stringify({ 지휘관: 'entity:char_지휘관' }));
    assert.deepEqual(await run(['check'], dir), { ok: true, reports: [] });
  });

  test('시험 대상 4개의 기본 분류, 공개 별칭과 동명이름 후보, 관계 없는 사건의 장면 근거', () => {
    const { catalog } = ctx;
    assert.deepEqual(articles.map((a) => catalog.resolve(a.target).category), ['character', 'character', 'organization', 'event']);
    assert.equal(g.get('SELECT link_id FROM relations WHERE subject_key=? OR target_key=?', articles[3].target, articles[3].target), undefined);
    for (const article of articles) {
      const { snapshot } = checkArticle(ctx, article);
      assert.ok(snapshot);
      assert.deepEqual(checkArticle(ctx, article, snapshot).report, { errors: [], review: [], auto: [], notes: [] });
    }
    assert.ok(catalog.resolve(articles[3].target).aliases.includes('1차 침공'));
    assert.equal(catalog.candidates.has('거울'), false);
    assert.equal(catalog.candidates.has('Ark Zero Express'), false);
    assert.deepEqual(catalog.candidates.get('M.M.R.'), ['entity:org_미실리스_군사_연구_센터', 'entity:squad_M.M.R._스쿼드']);
  });

  test('링크는 #을 보존하고 특수문자 이스케이프, 미작성과 없는 ID를 구별한다', () => {
    const parse = (s) => parseText(s, ctx.catalog).parts;
    assert.deepEqual(parse(String.raw`[[term:A2__001#E18|\[가\]\|나\\]]`), [{ text: '[가]|나\\', slug: 'event' }]);
    assert.deepEqual(parse(String.raw`[[term:A2__005#E5|AAF-104 \[런웨이\]]]`), [{ text: 'AAF-104 [런웨이]' }]);
    assert.deepEqual(parse(String.raw`\[[가|나]]`), [{ text: '[[가|나]]' }]);
    for (const s of ['[[없는ID|가]]', '[[entity:char_라피]]', '[[a|b', '[[a|b|c]]']) assert.throws(() => parse(s));
    const a = makeArticle();
    paragraph(a).text = '[[없는ID|가]]다.';
    assert.match(checkArticle(ctx, a).report.errors[0].message, /없는 대상/);
    assert.throws(() => checkArticle(ctx, makeArticle('없는ID')), /없는 대상/);
  });

  test('해석은 성격·관계 절에 서로 다른 장면 두 개가 필요하다. 기록이 가리키는 장면도 센다', () => {
    const a = makeArticle(undefined, [relation('D1__003__008'), scene('main_02_12', [[1, 2]])]);
    a.sections[0].title = '성격';
    paragraph(a).kind = 'interpretation';
    assert.match(checkArticle(ctx, a).report.errors[0].message, /서로 다른 장면/);
    paragraph(a).evidence[1] = scene('main_07_01');
    assert.ok(checkArticle(ctx, a).snapshot);
    paragraph(a).evidence = [relation('D1__080__006')];
    assert.match(checkArticle(ctx, a).report.errors[0].message, /판단 보류/);
  });

  test('상위 절과 한 단계 하위 절의 문단 번호·근거를 함께 검사하고 더 깊은 절은 거절한다', () => {
    const a = makeArticle();
    const section = a.sections[0];
    section.title = '인간관계';
    const child = { number: 2, kind: 'interpretation', text: '그렇다.', evidence: [scene('시리얼_00')] };
    section.subsections = [{ title: '동료', paragraphs: [child] }];
    const invalid = checkArticle(ctx, a);
    assert.equal(invalid.report.errors[0].key, 'p2');
    assert.match(invalid.report.errors[0].message, /서로 다른 장면/);
    child.evidence.push(scene('시리얼_01'));
    const { snapshot } = checkArticle(ctx, a);
    assert.deepEqual(Object.keys(snapshot.entries), ['p1.1', 'p2.1', 'p2.2']);
    snapshot.entries['p2.2'].locations[0].sha256 = '0'.repeat(64);
    assert.equal(checkArticle(ctx, a, snapshot).report.review[0].key, 'p2.2');
    child.number = 1;
    assert.throws(() => checkFormat(a), /문단 번호 중복/);
    child.number = 2;
    delete section.paragraphs;
    assert.deepEqual(Object.keys(checkArticle(ctx, a).snapshot.entries), ['p2.1', 'p2.2']);
    section.subsections[0].subsections = [{ title: '기타', paragraphs: [{ ...child, number: 3 }] }];
    assert.throws(() => checkFormat(a), /additional properties/);
    delete section.subsections;
    assert.throws(() => checkFormat(a));
  });

  test('정보표는 정사·성립이어도 가능성을 사실에서 제외하고 확신도를 돌려준다', () => {
    const a = makeArticle();
    a.infobox = [relation('D1__012__043'), relation('D1__002__029'), { kind: 'open_hook', id: '2x2_love_1ch_34__clh_001' }];
    const { snapshot, infobox } = checkArticle(ctx, a);
    const { core } = snapshot.entries['infobox.1'];
    assert.equal(core.context_scope, 'canon');
    assert.equal(core.epistemic_status, 'established');
    assert.deepEqual(infobox.map(({ fact, confidence }) => [fact, confidence]),
      [[false, '가능성'], [true, '유력한 해석'], [false, null]]);
    assert.deepEqual(infobox[0].claimants, ['주장자 없음']);
  });

  test('정보표의 정사·성립, 주장자, 비정사·성립과 관계 밖의 기록', () => {
    const a = makeArticle();
    a.infobox = [
      relation('D1__002__029'), relation('D1__002__001'), relation('D1__003__055'),
      { kind: 'identity', id: 'B1__character_episodes__n102__001' },
      { kind: 'hook', id: 'C1__223__001' },
      { kind: 'open_hook', id: '2x2_love_1ch_34__clh_001' },
    ];
    const { snapshot, infobox } = checkArticle(ctx, a);
    assert.deepEqual(infobox.map((row) => row.fact), [true, false, false, false, false, false]);
    assert.deepEqual(infobox[1].claimants, ['지휘관']);
    assert.equal(infobox[2].context, '[갈래]');
    for (const row of infobox.slice(2)) {
      assert.ok(row.context);
      assert.deepEqual(row.claimants, ['주장자 없음']);
    }
    assert.ok(snapshot.entries['infobox.4'].core.subjects.length);
    assert.equal(snapshot.entries['infobox.5'].core.clue_side, 'subject');
    assert.deepEqual(snapshot.entries['infobox.6'].locations[0].ranges, [[303, 311]]);
    assert.deepEqual(checkArticle(ctx, a, JSON.parse(JSON.stringify(snapshot))).report.review, []);
    const incomplete = structuredClone(snapshot);
    delete incomplete.entries['infobox.1'].core.semantic_validated;
    assert.throws(() => validateReferences(incomplete));
    snapshot.entries['infobox.5'].locations[0].sha256 = '잘못된 해시';
    assert.throws(() => validateReferences(snapshot));
  });

  test('같은 번호에서 핵심 칸·위치 변경은 재검토, 합친 대상은 기존 규칙으로 잇는다', () => {
    const ref = relation('D1__016__032');
    const entry = readEntry(g, ref);
    for (const field of Object.keys(entry.core)) {
      const previous = structuredClone(entry);
      previous.core[field] = field === 'claimants' ? ['entity:char_라피'] : '다름';
      const result = checkEntry(ctx, ref, previous);
      assert.equal(result.status, 'review');
      assert.deepEqual(result.changes, [field]);
    }
    entry.core.subject_key = 'entity:char_한슨';
    assert.equal(checkEntry(ctx, ref, entry).status, 'pass');
    assert.equal(ctx.catalog.resolve('entity:char_트윙클').key, 'entity:char_아니스');
    assert.equal(ctx.catalog.resolve('entity:char_애니힐리오').key, 'term:A2__093#E7');
    entry.locations[0].ranges[0][1]++;
    assert.deepEqual(checkEntry(ctx, ref, entry).changes, ['locations']);
    assert.equal(checkEntry(ctx, relation('없는번호')).status, 'error');
  });

  test('여러 차례 상속한 최종 기록만 비교하고, 재검토 후보도 사라진 번호와 분할을 따라간다', () => {
    const last = 'DI3__001__008';
    const superseded = new Map([
      ['old', { kind: 'D', inherited_by: 'middle', to: ['middle', 'other'] }],
      ['middle', { kind: 'D', inherited_by: last, to: [last] }],
      ['other', { kind: 'D', to: ['middle', 'retired', 'DI3__001__009'] }],
      ['retired', { kind: 'D', to: ['DI3__020__046'] }],
    ]);
    const chain = { ...ctx, superseded };
    const previous = { ...readEntry(g, relation(last)), id: 'old', source_id: 'old' };
    const linked = checkEntry(chain, relation('old'), previous);
    assert.equal(linked.status, 'auto');
    assert.equal(linked.entry.id, last);
    assert.equal(linked.entry.source_id, 'old');
    previous.core.progression = '변경';
    const changed = checkEntry(chain, relation('old'), previous);
    assert.equal(changed.status, 'review');
    assert.deepEqual(changed.changes, ['progression']);
    assert.deepEqual(changed.candidates, [last, last + '__s1', last + '__s2', last + '__s3', 'DI3__001__009']);
    assert.equal(changed.entry, undefined);
    superseded.get('old').inherited_by = null;
    assert.deepEqual(checkEntry(chain, relation('old'), previous).candidates, changed.candidates);
    assert.equal(checkEntry(chain, relation('retired')).status, 'error');
  });

  test('상속 순환과 후보 순환은 모두 오류이며 다른 후보가 있어도 저장하지 않는다', () => {
    const superseded = new Map([
      ['a', { kind: 'D', inherited_by: 'b', to: ['b', 'DI3__001__009'] }],
      ['b', { kind: 'D', inherited_by: 'a', to: ['a'] }],
    ]);
    const a = makeArticle(undefined, [relation('a')]);
    const old = { ...readEntry(g, relation('DI3__001__009')), id: 'a', source_id: 'a' };
    const previous = { version: 1, id: a.id, target: a.target, entries: { 'p1.1': old } };
    for (const inherited of ['b', null]) {
      superseded.get('a').inherited_by = inherited;
      const result = checkArticle({ ...ctx, superseded }, a, previous);
      assert.match(result.report.errors[0].message, /순환/);
      assert.equal(result.snapshot, null);
      assert.deepEqual(result.report.review, []);
    }
  });

  test('star_anis_23은 146줄 앞에서 대상이 갈리고, 한 장면을 통째로 써도 재검토한다', () => {
    for (const [ranges, review] of [[undefined, true], [[[145, 146]], true], [[[146, 147]], false]]) {
      const a = makeArticle('entity:char_머스탱', [scene('star_anis_23', ranges)]);
      const before = checkArticle({ ...ctx, rules: () => [] }, a).snapshot;
      const { report, snapshot } = checkArticle(ctx, a, before);
      assert.equal(!!report.review.length, review);
      if (review) {
        assert.deepEqual(report.review[0].changes, ['scene_rules']);
        assert.equal(report.review[0].scene_rules[0].to, 'entity:char2_구머스탱');
        assert.equal(snapshot.target, a.target);
        assert.deepEqual(checkArticle(ctx, a, snapshot).report.review, []);
      }
    }
    for (const target of ['entity:char_라피', 'entity:char_한슨']) {
      const a = makeArticle(target, [scene('star_anis_23')]);
      assert.deepEqual(checkArticle(ctx, a).snapshot.entries['p1.1'].scene_rules, []);
      paragraph(a).text = '[[entity:char_머스탱|가]]다.';
      assert.equal(checkArticle(ctx, a).snapshot.entries['p1.1'].scene_rules.length, 1);
    }
  });

  test('함께 다루는 대상의 장면 규칙도 재검토하고 근거 파일의 대표 대상은 유지한다', () => {
    const a = makeArticle('entity:char_라피', [scene('star_anis_23')]);
    const before = checkArticle(ctx, a).snapshot;
    a.covers = ['entity:char_머스탱'];
    const { report, snapshot } = checkArticle(ctx, a, before);
    assert.equal(snapshot.target, a.target);
    assert.deepEqual(report.review.map(row => row.changes), [['scene_rules']]);
    assert.equal(snapshot.entries['p1.1'].scene_rules[0].from, a.covers[0]);
    assert.deepEqual(checkArticle(ctx, a, snapshot).report.review, []);
  });

  test('대상이 겹치면 먼저 읽는 글도 나중에 읽는 글도 근거 갱신을 거절한다', async t => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-covers-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    fs.mkdirSync(path.join(dir, 'articles'));
    const a = { ...makeArticle('entity:char_라피', undefined, 'a'), covers: ['entity:char_리오'] };
    const b = makeArticle('entity:char_리오', undefined, 'b');
    for (const doc of [a, b]) fs.writeFileSync(path.join(dir, 'articles', doc.slug + '.json'), JSON.stringify(doc));
    assert.equal((await run(['check'], dir)).ok, false);
    for (const slug of ['a', 'b']) {
      const { ok, reports } = await run(['update', slug, '--reviewed'], dir);
      assert.equal(ok, false);
      assert.match(reports[0].errors[0].message, /대상 중복: entity:char_리오/);
    }
    assert.ok(!fs.existsSync(path.join(dir, 'references')));
  });

  test('radio_tower_01 선택지와 양 끝 포함 복수 범위, 잘못된 줄·다른 갈래 거부', () => {
    const id = 'radio_tower_01';
    const branch_option = { choice_line: 83, option_text: '디멘션 릴리즈-!' };
    const ref = { ...scene(id, [[85, 85], [84, 84]]), branch_option };
    const loc = sceneLocation(g, ref);
    assert.deepEqual(loc.ranges, [[84, 85]]);
    assert.deepEqual(loc, sceneLocation(g, { ...scene(id), branch_option }));
    assert.throws(() => sceneLocation(g, { ...ref, ranges: [[84, 86]] }), /다른 선택지/);
    assert.throws(() => sceneLocation(g, { ...ref, ranges: [[82, 83]] }), /선택지/);
    assert.throws(() => sceneLocation(g, { ...ref, branch_option: { ...branch_option, choice_line: 82 } }), /선택지/);
    for (const ranges of [[[2, 1]], [[0, 2]], [[1, 9999]]]) assert.throws(() => sceneLocation(g, scene(id, ranges)), /범위/);
    assert.throws(() => sceneLocation(g, scene('없는장면')), /없는 장면/);
  });

  test('guilty_mightybunny_02의 36줄은 DB 글을 쓰고 인용한 줄의 글·화자·선택지 변화만 잡는다', () => {
    const id = 'guilty_mightybunny_02';
    const chapter = fs.readFileSync(path.join(SCRIPTS_ROOT_DIR, 'character_episodes', '길티_마이티_바니.txt'), 'utf8');
    const publicLine = parseChapterTextBlocks(chapter).find((b) => b.scene_id === id).body_lines[35];
    const dbLine = g.get('SELECT text FROM scene_lines WHERE scene_id=? AND line_no=36', id).text;
    assert.notEqual(publicLine, dbLine);
    assert.equal(sceneLocation(g, scene(id, [[36, 36]])).sha256, sha256(JSON.stringify([[dbLine, null, null]])));
    const whole = scene(id);
    const part = scene(id, [[1, 2], [35, 36]]);
    const other = scene(id, [[1, 2], [37, 38]]);
    for (const patch of [{ text: publicLine }, { speaker: '가' }, { branch_option: '{"choice_line":1,"option_text":"가"}' }]) {
      const changed = { ...g, all(sql, sid, from, to) {
        const rows = g.all(sql, sid, from, to);
        if (from <= 36 && 36 <= to) Object.assign(rows[36 - from], patch);
        return rows;
      } };
      for (const ref of [whole, part, other]) {
        const result = checkEntry({ ...ctx, g: changed }, ref, readEntry(g, ref));
        assert.equal(result.status, ref === other ? 'pass' : 'review');
      }
    }
  });

  test('잘못된 글·대상·근거마다 파일의 주소 이름을 기록하고 마지막 정상 글까지 검사한다', async (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-errors-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    for (const folder of ['articles', 'references']) fs.mkdirSync(path.join(dir, folder));
    function put(folder, slug, value) {
      fs.writeFileSync(path.join(dir, folder, slug + '.json'), typeof value === 'string' ? value : JSON.stringify(value));
    }
    put('articles', 'a', '{');
    put('articles', 'b', { ...makeArticle(undefined, [], 'b'), title: '' });
    put('articles', 'c', makeArticle('없는대상', undefined, 'c'));
    put('articles', 'd', makeArticle('entity:char_시리얼', undefined, 'd'));
    put('references', 'd', '{');
    put('articles', 'e', makeArticle('entity:org_미실리스', undefined, 'e'));
    put('references', 'e', null);
    put('articles', 'f', makeArticle('term:A2__001#E18', [scene('없는장면')], 'f'));
    put('articles', 'g', makeArticle(undefined, undefined, '다른이름'));
    const valid = makeArticle('entity:char_라피', undefined, 'z');
    put('articles', 'z', valid);
    put('references', 'z', checkArticle(ctx, valid).snapshot);
    const result = await run(['check'], dir);
    assert.equal(result.ok, false);
    assert.deepEqual(result.reports.map((r) => r.slug), ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'z']);
    for (const row of result.reports.slice(0, -1)) {
      assert.equal(row.errors[0].slug, row.slug);
      assert.ok(row.errors[0].message);
    }
    assert.match(result.reports[2].errors[0].message, /없는 대상/);
    assert.match(result.reports[5].errors[0].message, /없는 장면/);
    assert.deepEqual(result.reports.at(-1).errors, []);
    assert.deepEqual(result.reports.at(-1).review, []);
  });

  test('평소에는 읽기만 하고, 검토한 글만 갱신한다. 후보가 남으면 저장하지 않는다', async (t) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-test-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    fs.mkdirSync(path.join(dir, 'articles'));
    const file = path.join(dir, 'articles', 'sample.json');
    const refs = path.join(dir, 'references', 'sample.json');
    const a = makeArticle();
    fs.writeFileSync(file, JSON.stringify(a));
    assert.equal((await run(['check'], dir)).ok, false);
    assert.equal(fs.existsSync(refs), false);
    await assert.rejects(run(['update', 'sample'], dir), /reviewed/);
    const update = () => run(['update', 'sample', '--reviewed'], dir);
    assert.equal((await update()).ok, true);
    assert.equal((await run(['check'], dir)).ok, true);
    const before = readJson(refs);
    before.entries['p1.1'].locations[0].sha256 = '0'.repeat(64);
    fs.writeFileSync(refs, JSON.stringify(before));
    assert.equal((await run(['check'], dir)).ok, false);
    assert.deepEqual(readJson(refs), before);
    assert.equal((await update()).ok, true);
    assert.notDeepEqual(readJson(refs), before);
    const reviewed = fs.readFileSync(refs, 'utf8');
    paragraph(a).evidence = [relation('D1__131__066')];
    fs.writeFileSync(file, JSON.stringify(a));
    assert.equal((await update()).ok, false);
    assert.equal(fs.readFileSync(refs, 'utf8'), reviewed);
  });
});
