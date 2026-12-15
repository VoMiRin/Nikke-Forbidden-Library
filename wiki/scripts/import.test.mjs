import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fixtureGraph } from '../fixtures/graph.mjs';
import { checkArticle, checkerOf } from './check.mjs';
import { checkFormat, graphFile, parseText, readJson } from './content.mjs';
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
