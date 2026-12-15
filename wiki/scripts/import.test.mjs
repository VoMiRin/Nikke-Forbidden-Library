import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fixtureGraph } from '../fixtures/graph.mjs';
import { checkArticle, checkerOf } from './check.mjs';
import { checkFormat, contentDir, graphFile, parseText, readJson } from './content.mjs';
import { assignNumbers, importArticle } from './import.mjs';

function setup(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'wiki-import-'));
  const file = path.join(dir, '시험.md');
  const graph = fixtureGraph();
  graph.exec('CREATE TABLE identities(link_id); CREATE TABLE hooks(link_id); CREATE TABLE open_hooks(item_id);');
  t.after(() => {
    graph.close();
    fs.rmSync(dir, { force: true, recursive: true });
  });
  return {
    file, graph, dir, article: path.join(dir, 'articles/시험.json'), refs: path.join(dir, 'references/시험.json'),
    load(text) {
      fs.writeFileSync(file, text);
      return importArticle(file, { graph, dir });
    },
  };
}

const head = '# 시험\n주소: 시험\n대상: test:a\n';
const first = head + '## 개요\n[사실] 시험 문장입니다. {main_00_00 L1-2}\n';

test('이름과 표시 글자가 있는 링크에만 대표 대상을 적용하고 명시한 ID와 분류는 지킨다', async t => {
  const { dir, graph, load, article } = setup(t);
  graph.exec("INSERT INTO titles VALUES ('side__a', '시험 대상', 'side_stories', 1, NULL)");
  const table = path.join(dir, 'names.json');
  fs.writeFileSync(table, JSON.stringify({ '시험 대상': 'test:office' }));
  const md = first.replace('시험 문장입니다.', '[[시험 대상]] [[시험 대상|표시]] [[test:a|시험 대상]] ' +
    '[[사이드 스토리/시험 대상]] [[사이드 스토리/시험 대상|이야기]] [[나래|이름]]');
  const doc = await load(md);
  assert.equal(checkFormat(doc)[0].text, '[[test:office|시험 대상]] [[test:office|표시]] [[test:a|시험 대상]] ' +
    '[[title:side__a|시험 대상]] [[title:side__a|이야기]] [[test:b|이름]]');
  fs.writeFileSync(table, '{}');
  await assert.rejects(load(md), error => {
    const matches = error.message.match(/5줄: .*대상이 여럿임.*가람 \(test:a\).*시험 기록실 \(test:office\)/g);
    assert.equal(matches?.length, 2);
    return true;
  });
  assert.deepEqual(readJson(article), doc);
});

test('쓰지 않은 이름도 표 전체를 검사하고 글 오류까지 함께 알리며 기존 파일은 보존한다', async t => {
  const { dir, load, article } = setup(t);
  const original = await load(first);
  const table = path.join(dir, 'names.json');
  fs.writeFileSync(table, JSON.stringify({
    가람: 'test:missing', '시험 대상': 'test:b', '숨긴 별칭': 'test:a', 나래: null,
  }));
  await assert.rejects(load(first.replace('시험 문장입니다.', '[[없는 이름]]')), error => {
    assert.match(error.message, /names\.json: .*가람.*없는 대상 ID: test:missing/);
    assert.match(error.message, /names\.json: .*시험 대상.*test:b.*후보.*test:a.*test:office/);
    assert.match(error.message, /names\.json: .*숨긴 별칭.*후보가 아님/);
    assert.match(error.message, /names\.json: .*나래.*문자열/);
    assert.match(error.message, /5줄: .*없는 이름.*공개 이름 없음/);
    return true;
  });
  for (const invalid of ['{', '[]', 'null']) {
    fs.writeFileSync(table, invalid);
    await assert.rejects(load(first.replace('시험 문장입니다.', '[[가람]]')), /names\.json:/);
  }
  assert.deepEqual(readJson(article), original);
});

test('실제 대표 대상 표의 모든 이름을 두 가지 링크 형식으로 들여온다',
  { skip: !fs.existsSync(graphFile('kg', 'nikke_graph.db')) && '로컬 그래프 DB 필요' }, async t => {
    const { dir, file } = setup(t);
    const table = path.join(dir, 'names.json');
    fs.copyFileSync(path.join(contentDir, 'names.json'), table);
    const names = Object.entries(readJson(table));
    const links = names.map(([name]) => `[[${name}]] [[${name}|표시]]`).join(' ');
    fs.writeFileSync(file, '# 시험\n주소: 시험\n대상: entity:char_라피\n## 개요\n[사실] ' + links + ' {main_00_03 L9}');
    const doc = await importArticle(file, { dir });
    assert.equal(checkFormat(doc)[0].text, names.map(([name, id]) => `[[${id}|${name}]] [[${id}|표시]]`).join(' '));
  });

const chapter = '# Chapter.30: 보물\n주소: main_story__chapter_30\n대상: title:main_story__chapter_30\n';

test('이야기 대상은 타이틀 주소로 저장하고 이름만 쓰면 그래프, 분류를 쓰면 이야기를 잇는다', async t => {
  const { load, graph, dir } = setup(t);
  const doc = await load(chapter + '## 개요\n[사실] [[라피]] [[니케 에피소드/라피]] ' +
    '[[니케 에피소드/라피|라피의 에피소드]] [[BOOM! THE GHOST!]] {main_30_00}');
  assert.equal(doc.slug, 'main_story__chapter_30');
  assert.equal(doc.target, 'title:' + doc.slug);
  assert.deepEqual(doc.infobox, []);
  assert.deepEqual(readJson(path.join(dir, 'articles', doc.slug + '.json')), doc);
  assert.ok(!fs.existsSync(path.join(dir, 'references')));
  const [p] = checkFormat(doc);
  assert.equal(p.text, '[[entity:char_라피|라피]] [[title:character_episodes__라피|라피]] ' +
    '[[title:character_episodes__라피|라피의 에피소드]] ' +
    '[[title:event_stories__boom_the_ghost|BOOM! THE GHOST!]]');
  const ctx = checkerOf(graph, [doc]);
  const { snapshot, report } = checkArticle(ctx, doc);
  assert.deepEqual(report.errors, []);
  assert.deepEqual(Object.keys(snapshot.entries), ['p1.1']);
  assert.deepEqual(checkArticle(ctx, doc, snapshot).report.review, []);
  assert.throws(() => checkFormat({ ...doc, slug: '다른주소' }), /이야기 주소/);
  assert.throws(() => checkFormat({ ...doc, infobox: [{ kind: 'relation', id: 'test-fact' }] }), /infobox/);
  assert.throws(() => ctx.catalog.resolve('title:없음'), /없는 대상 ID/);
});

test('잘못된 이야기 주소, 수동 정보표, 모호한 이름을 한꺼번에 알리고 저장하지 않는다', async t => {
  const { load, graph, dir } = setup(t);
  graph.exec("INSERT INTO titles VALUES ('side__a', '시험 제목', 'side_stories', 1, NULL), " +
    "('event__a', '시험 제목', 'event_stories', 2, NULL)");
  const md = chapter.replace('주소: main_story__chapter_30', '주소: 보물') +
    '## 정보표\n- test-fact\n## 개요\n[사실] [[시험 제목]] [[블라블라/라피]] {main_30_00}';
  await assert.rejects(load(md), error => {
    assert.match(error.message, /2줄: 이야기 주소.*main_story__chapter_30/);
    assert.match(error.message, /5줄: 이야기 정보표/);
    assert.match(error.message, /7줄: .*대상이 여럿임/);
    for (const name of ['이벤트 스토리/시험 제목', '사이드 스토리/시험 제목', '블라블라/라피']) {
      assert.ok(error.message.includes(name));
    }
    return true;
  });
  await assert.rejects(load('# 시험\n주소: 없음\n대상: title:없음\n## 개요\n[사실] 시험 문장입니다. {main_30_00}'),
    /3줄: 없는 대상 ID: title:없음/);
  await assert.rejects(load('# 라피\n주소: blabla__personal__rapi\n대상: title:blabla__personal__rapi\n' +
    '## 개요\n[사실] 시험 문장입니다. {blabla_rapi_001}'), /3줄: 없는 대상 ID: title:blabla/);
  assert.ok(!fs.existsSync(path.join(dir, 'articles')));
});

test('함께 다루는 대상도 대표 문서로 연결하고 다른 문서에서 대표·함께 어느 쪽으로도 다시 쓸 수 없다', async t => {
  const { load, graph, dir } = setup(t);
  const multi = first.replace('## 개요', '함께: test:annex,  test:branch\n## 개요');
  const doc = await load(multi);
  assert.deepEqual(doc.covers, ['test:annex', 'test:branch']);
  assert.deepEqual(await load(multi), doc);
  const other = '# 시험\n주소: 다른글\n대상: test:b\n## 개요\n[사실] [[시험 별관]] [[부속실]] [[시험 분소]] {blabla_rapi_001}';
  const linked = await load(other);
  const ctx = checkerOf(graph, [doc, linked]);
  const { parts, targets } = parseText(checkFormat(linked)[0].text, ctx.catalog);
  assert.deepEqual([...targets], doc.covers);
  assert.deepEqual(parts.filter(part => part.slug).map(part => part.slug), ['시험', '시험', '시험']);
  assert.deepEqual(checkArticle(ctx, linked).report.errors, []);
  for (const key of [doc.target, ...doc.covers]) {
    await assert.rejects(load(other.replace('test:b', key)), /3줄: 대상 중복: .*\(시험\)/);
    await assert.rejects(load(other.replace('## 개요', '함께: ' + key + '\n## 개요')), /4줄: 대상 중복: .*\(시험\)/);
  }
  await assert.rejects(load(other.replace('## 개요', '함께: test:b, test:x, test:y, test:branch,\n## 개요')), error => {
    for (const name of ['누락', 'test:b', 'test:x', 'test:y', 'test:branch']) assert.ok(error.message.includes(name));
    return true;
  });
  assert.deepEqual(readJson(path.join(dir, 'articles/다른글.json')), linked);
  assert.throws(() => checkerOf(graph, [doc, { ...linked, covers: ['test:branch'] }]), /대상 중복/);
  assert.throws(() => checkerOf(graph, [doc, { ...linked, target: 'test:branch' }]), /대상 중복/);
  assert.throws(() => checkArticle(ctx, { ...doc, covers: ['test:x'] }), /없는 대상 ID/);
  for (const covers of ['test:annex', [doc.target], [''], ['test:annex', 'test:annex']]) {
    assert.throws(() => checkFormat({ ...doc, covers }));
  }
});

test('md 머리, 정보표, 짧은 링크와 이스케이프, 한 단계 하위 절을 읽고 작성 메모는 건너뛴다', async t => {
  const { load, graph, article, refs } = setup(t);
  const md = head + String.raw`
## 정보표
- test-fact (과거)
- test-claim
## 인간관계
[사실] [[기록실]] [[나래]] [[test:event#1|\[시험\]\|표시]] \[[시험]] {test-fact; main_00_02 L3; main_00_02 L6-8}
### 나래
[해석] 시험 문장입니다. {main_00_03; test-claim}
## 작성 메모
#### 여기는 들여오지 않는다.
[[없는 이름]] {없는 근거}
`;
  const doc = await load('\uFEFF' + md.replaceAll('\n', '\r\n'));
  assert.equal(doc.id, '시험');
  assert.deepEqual(readJson(article), doc);
  assert.ok(!fs.existsSync(refs));
  const [p, q] = checkFormat(doc);
  assert.deepEqual([p.number, q.number], [1, 2]);
  assert.deepEqual(doc.infobox, [
    { kind: 'relation', id: 'test-fact', past: true }, { kind: 'relation', id: 'test-claim' },
  ]);
  assert.match(p.text, /\[\[test:office\|기록실\]\] \[\[test:b\|나래\]\]/);
  const ctx = checkerOf(graph, [doc]);
  assert.deepEqual(parseText(p.text, ctx.catalog).parts, [{ text: '기록실 나래 [시험]|표시 [[시험]]' }]);
  assert.equal(q.kind, 'interpretation');
  assert.deepEqual(p.evidence.slice(1).map(e => e.ranges), [[[3, 3]], [[6, 8]]]);
  const checked = checkArticle(ctx, doc);
  assert.deepEqual(checked.report.errors, []);
  assert.equal(checked.infobox[0].past, true);
  assert.deepEqual(Object.keys(checked.snapshot.entries), ['infobox.1', 'infobox.2', 'p1.1', 'p1.2', 'p1.3', 'p2.1', 'p2.2']);
  delete doc.infobox[0].past;
  const changed = checkArticle(ctx, doc, checked.snapshot);
  assert.deepEqual(changed.report.review, []);
  assert.deepEqual(changed.snapshot, checked.snapshot);
});

test('문단의 삽입·이동·수정 때 번호와 문서 ID를 지키고 근거 파일은 읽기만 한다', async t => {
  const { load, article, refs, dir, graph } = setup(t);
  const doc = await load(first + '[사실] 둘째. {main_00_01}\n[사실] 셋째. {main_00_02; main_00_03}\n');
  doc.id = 'original-id';
  const old = checkFormat(doc);
  old[0].number = 7;
  const { snapshot } = checkArticle(checkerOf(graph), doc);
  // 이전에 검토한 문단 중 가장 큰 번호는 지금 글에서는 삭제된 상태다.
  snapshot.entries['p12.1'] = snapshot.entries['p7.1'];
  fs.mkdirSync(path.join(dir, 'references'));
  fs.writeFileSync(refs, JSON.stringify(snapshot));
  fs.writeFileSync(article, JSON.stringify(doc));
  const next = head + '## 새 절\n[사실] 추가. {main_01_00}\n[사실] 셋째 수정. {main_00_03; main_00_02}\n' +
    '### 하위\n[사실] 둘째. {main_00_04}\n[사실] 시험 문장 수정. {main_00_00 L1-2}\n';
  const imported = await load(next);
  assert.equal(imported.id, 'original-id');
  assert.deepEqual(checkFormat(imported).map(p => p.number), [13, 3, 2, 7]);
  fs.utimesSync(article, 100, 100);
  assert.deepEqual(await load(next), imported);
  assert.equal(fs.statSync(article).mtimeMs, 100000);
  assert.equal(fs.readFileSync(refs, 'utf8'), JSON.stringify(snapshot));
});

test('같은 근거를 여러 문단이 쓸 때 정확한 짝과 순서를 우선하고 번호를 중복 배정하지 않는다', () => {
  const p = (text, id, number) => ({ text, evidence: [{ kind: 'relation', id }], number });
  const old = [p('가', 'a', 7), p('나', 'a', 8), p('다', 'b', 2), p('라', 'c', 5)];
  for (const [next, expected] of [
    [[p('수정', 'a'), p('가', 'a')], [8, 7]],
    [[p('수정1', 'a'), p('수정2', 'a'), p('수정3', 'a')], [7, 8, 9]],
    [[p('라', 'b'), p('수정', 'b')], [5, 2]],
    [[p('새 문단', 'd'), p('나', 'a'), p('가', 'a'), p('가', 'a')], [9, 8, 7, 10]],
  ]) {
    assignNumbers(next, old);
    assert.deepEqual(next.map(p => p.number), expected);
  }
});

test('같은 줄의 잘못된 이름과 근거도 모두 모아 줄 순서대로 보고하고 기존 글을 보존한다', async t => {
  const { load, article, refs } = setup(t);
  await load(first);
  const original = fs.readFileSync(article);
  const invalid = head + [
    '## 정보표', '- test-fact', '- test-fact (과거)', '- main_00_01', '- xxx',
    '## 개요', '[해석] [[시험 대상]] [[숨긴 이름]] [[숨긴 별칭]] [[기록실x]] [[test:missing|표시]] {main_00_01 L2-1; 없는기록; main_00_00 L11}',
    '#### 너무 깊은 절', '누락', '[사실] {main_00_01; main_00_01}', '## 빈 절',
  ].join('\n');
  await assert.rejects(load(invalid), e => {
    for (const expected of [
      /6줄: 정보표 기록 중복/, /7줄: 정보표에는 기록/, /8줄: .*xxx/, /10줄: 해석은 제목/,
      /10줄: .*시험 대상.*가람 \(test:a\).*시험 기록실 \(test:office\)/,
      /10줄: .*숨긴 이름.*공개 이름 없음/, /10줄: .*숨긴 별칭.*공개 이름 없음/,
      /10줄: .*기록실x.*후보: 시험 기록실/, /10줄: 없는 대상 ID: test:missing/,
      /10줄: .*2-1/, /10줄: .*없는기록/, /10줄: .*11-11/, /10줄: 해석은 서로 다른 장면/,
      /11줄: 하위 절/, /12줄: 문단 앞/, /12줄: 문단 끝/, /13줄: 빈 문단/,
      /13줄: 근거 중복/, /14줄: 빈 절/,
    ]) assert.match(e.message, expected);
    const lines = e.message.split('\n').map(msg => Number(/시험\.md:(\d+)줄:/.exec(msg)[1]));
    assert.deepEqual(lines, lines.toSorted((a, b) => a - b));
    return true;
  });
  assert.deepEqual(fs.readFileSync(article), original);
  assert.ok(!fs.existsSync(refs));
});

test('잘못된 머리, 미완성 링크, 중복 대상, 판단 보류 기록에는 새 파일을 쓰지 않는다', async t => {
  const { load, graph, dir } = setup(t);
  await assert.rejects(load('#\n주소: ../다른글\n대상: test:x\n### 하위\n'), /1줄: 빈 머리.*\n.*\n.*2줄: 주소 이름 오류.*\n.*3줄: 없는 대상/);
  await assert.rejects(load(first.replace('시험 문장입니다.', '[[나래')), /5줄: 링크 형식 오류/);
  graph.exec("UPDATE relations SET confidence = '판단 보류' WHERE link_id = 'test-fact'");
  await assert.rejects(load(first.replace('main_00_00 L1-2', 'test-fact')), /5줄: 판단 보류/);
  assert.ok(!fs.existsSync(path.join(dir, 'articles')));
  await load(first);
  await assert.rejects(load(first.replace('주소: 시험', '주소: 다른글') + '오류'), /3줄: 대상 중복.*\n.*6줄:/);
  assert.deepEqual(fs.readdirSync(path.join(dir, 'articles')), ['시험.json']);
});

test('실제 그래프에서 관계·정체·복선·미해결 단서와 장면을 구별한다',
  { skip: !fs.existsSync(graphFile('kg', 'nikke_graph.db')) && '로컬 그래프 DB 필요' }, async t => {
    const { file, dir } = setup(t);
    const ids = ['DR1__002__039', 'B1__character_episodes__n102__001', 'C1__223__001', '2x2_love_1ch_34__clh_001'];
    const md = '# 시험\n주소: 시험\n대상: entity:char_라피\n## 정보표\n' +
      ids.map(id => '- ' + id).join('\n') + '\n## 개요\n[사실] 시험 문장입니다. {' + ids.join('; ') + '; main_00_03 L9-17}';
    fs.writeFileSync(file, md);
    const doc = await importArticle(file, { dir });
    assert.deepEqual(doc.infobox.map(r => r.kind), ['relation', 'identity', 'hook', 'open_hook']);
    assert.deepEqual(checkFormat(doc)[0].evidence.map(r => r.kind), ['relation', 'identity', 'hook', 'open_hook', 'scene']);
    fs.writeFileSync(file, md.replace(ids[1], ids[1] + ' (과거)'));
    await assert.rejects(importArticle(file, { dir }), /6줄: 과거 표시는 관계만/);
  });
