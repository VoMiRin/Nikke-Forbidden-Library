import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { DB_NAME, KG_DIR } from '../../scripts/graph/kg-lib.mjs';
import { loadReleaseDates } from '../../scripts/graph/pass2-lib.mjs';
import { parsePagePath } from '../../lib/pageRoutes.mjs';
import { articlePath, excerptPath } from '../src/pages.mjs';
import { exploreHash, readExploreHash } from '../src/exploreLocation.ts';
import { matchRanges, relationOverview, searchGroups, timelineViews } from '../src/exploreResults.ts';
import { loadDbPages } from './db-pages.mjs';
import { exploreArticles, excerptFiles } from './explore.mjs';
import { createInlineRefs } from './inline-refs.mjs';

test('검색은 공백·대소문자를 무시하면서 원문의 일치 범위와 해당 문장의 근거를 유지한다', () => {
  const text = '앞에 🌙 Star  13, 뒤에 STAR13';
  assert.deepEqual(matchRanges(text, 'star 13').map(([a, b]) => text.slice(a, b)), ['Star  13', 'STAR13']);
  assert.deepEqual(matchRanges(text, '  '), []);
  const hit = { text: '유리 구두', citation: 5, refs: [{ from: 0, to: 5 }] };
  const entries = [{ title: '첫 장면', lines: [{ text: '앞' }, hit] }, { title: '유리 구두', lines: [{ text: '뒤' }] }];
  const tab = { id: 'timeline', groups: [{ title: '유리 구두', subtitle: '', records: entries }] };
  assert.equal(searchGroups(tab, '유리구두', '전체')[0].records.length, 2);
  const result = searchGroups(tab, '유리구두', '전체', true);
  assert.deepEqual(result[0].records, [{ title: '첫 장면', lines: [hit] }]);
  assert.equal(entries[0].lines.length, 2);
});

test('검색어, 분류, 정렬과 선택 기록을 복원하고 예전 순번 주소의 숨은 장면도 연다', () => {
  const tab = { id: 'timeline', title: '행적', groups: [
    { id: 'timeline-ka', records: [{ id: 'ke', appearance: '직접 등장', lines: [{ event: true }] }] },
    { id: 'timeline-kb', filters: ['메인 스토리'], records: [{ id: 'kf', appearance: '언급만', lines: [{}] }] },
  ] };
  const views = timelineViews(tab);
  const legacy = readExploreHash('#s-timeline-2', [tab], views).state;
  assert.equal(legacy.view, '전체');
  assert.equal(legacy.selection, 'timeline-kb');
  const state = { selection: 'timeline-kb', query: '세이렌 & +?#', view: '언급만', filter: '메인 스토리',
    byDate: true, only: true, mode: undefined, reverse: true, record: 'kf' };
  const hash = exploreHash(state, views.initial);
  const reordered = { ...tab, groups: [...tab.groups].reverse() };
  assert.deepEqual(readExploreHash(hash, [reordered], views).state, state);
  assert.equal(readExploreHash('#s-timeline?view=other', [tab], views).state.view, views.initial);
  assert.equal(readExploreHash('#s-timeline-ka?record=unknown', [tab], views).state.record, undefined);
});

test('관계 개요는 제삼자 평가와 일시적 발언보다 각 시점의 당사자 변화를 우선한다', () => {
  const source = (history, change, source = 'participant', recurring = false) =>
    ({ title: String(history), when: { history, source, recurring }, change });
  const start = source(1);
  const event = source(3, '바뀜', 'event');
  const direct = source(4, '바뀜', 'participant', true);
  const end = source(7);
  const entries = [start, source(2, '바뀜', 'reported'), event, direct, source(4, '바뀜'), source(5, '어긋남'),
    source(6, '바뀜', 'temporary'), end];
  assert.deepEqual(relationOverview(entries).items.map(i => i.entry), [start, event, direct, end]);
  assert.equal(entries.length, 8);
});

test('행적 범위는 같은 장면의 사건과 발언을 분리하고 검색해도 전체 목록을 보존한다', () => {
  const records = [
    { title: '첫 만남', appearance: '직접 등장', lines: [{ text: '인사' }, { text: '구출', event: true }] },
    { title: '전언', appearance: '언급만', lines: [{ text: '소식' }] },
    { title: '교신', appearance: '원격', lines: [{ text: '대화' }] },
  ];
  const tab = { id: 'timeline', title: '행적', groups: [{ title: '이야기', subtitle: '분류', records }] };
  const { initial } = timelineViews(tab);
  assert.equal(initial, '행동·사건');
  assert.deepEqual(searchGroups(tab, '', initial)[0].records, [{ ...records[0], lines: [records[0].lines[1]] }]);
  assert.deepEqual(searchGroups(tab, '인사', initial), []);
  assert.deepEqual(searchGroups(tab, '인사', '전체')[0].records, [records[0]]);
  assert.deepEqual(searchGroups(tab, '', '언급만')[0].records, [records[1]]);
  assert.deepEqual(searchGroups(tab, '', '직접 등장')[0].records, [records[0]]);
  assert.equal(searchGroups(tab, '', '전체')[0].records.length, 3);
  const withoutEvents = { ...tab, groups: [{ ...tab.groups[0], records: records.slice(1) }] };
  assert.equal(timelineViews(withoutEvents).initial, '전체');
});

test('복선 검색은 질문과 분류를 찾되 접힌 해석만으로 결과에 포함하지 않는다', () => {
  const group = { title: '첫 만남', subtitle: '', filters: ['유력한 해석'],
    records: [{ title: '답변', lines: [{ text: '반전' }] }] };
  const tab = { id: 'hooks', groups: [group] };
  assert.deepEqual(searchGroups(tab, '첫만남', '전체'), [group]);
  assert.deepEqual(searchGroups(tab, '유력한해석', '전체'), [group]);
  assert.deepEqual(searchGroups(tab, '반전', '전체'), []);
  assert.deepEqual(searchGroups(tab, '반전', '전체', true), []);
});

test('관계 개요는 시점이 불분명한 항목을 최근 기록으로 확정하지 않는다', () => {
  const dated = (history, release, change) => ({ when: { history, release }, change });
  const first = dated(10, '2025-10-01');
  const change = dated(20, '2024-01-01', '바뀜');
  const last = dated(30, null);
  const unknown = dated(null, null);
  const records = [first, change, last, unknown, { title: '가정' }];
  const summary = relationOverview(records);
  assert.equal(summary.order, '연표순');
  assert.deepEqual(summary.items.map(i => i.entry), [first, change, last]);
  const releases = relationOverview([first, dated(null, '2024-01-01'), unknown]);
  assert.equal(releases.order, '공개순');
  assert.equal(releases.items.at(-1).entry, first);
  assert.ok(relationOverview([first, unknown, unknown]).items.every(i => i.label === '관련 기록'));
  assert.equal(relationOverview([first, last]), undefined);
});

test('본문 근거의 장면과 줄 범위를 구분하고 불명확한 위치는 링크로 만들지 않는다', () => {
  const scenes = new Map(['pretty_star_13', '다른_장면_01', 'LIE CAUSE RECOL_02']
    .map(key => [key, { line_count: 200 }]));
  const parse = createInlineRefs(scenes, loc => loc);
  const text = '앞(pretty_star_13 L88-L91), 뒤(L115-L118, L163-167) 및 다른_장면_01 L42·L45~L47, LIE CAUSE RECOL_02 L6';
  const refs = parse(text, []);
  assert.deepEqual(refs.map(r => text.slice(r.from, r.to)),
    ['pretty_star_13 L88-L91', 'L115-L118', 'L163-167', '다른_장면_01 L42', 'L45~L47', 'LIE CAUSE RECOL_02 L6']);
  assert.deepEqual(refs[2].source, { scene_id: 'pretty_star_13', ranges: [[163, 167]] });
  assert.deepEqual(refs[4].source, { scene_id: '다른_장면_01', ranges: [[45, 47]] });
  const evidence = [...scenes.keys()].map(scene_id => ({ scene_id, ranges: [[6, 12]] }));
  assert.equal(parse('없는_장면_01 L9, pretty_star_13 L13-L11, pretty_star_13 L201', evidence), undefined);
  assert.equal(parse('장면 불명 (L9)', evidence), undefined);
  assert.equal(parse('다른_장면_01에서는 (L9)', evidence)[0].source.scene_id, '다른_장면_01');
});

test('탐색 시안은 그래프의 관계와 장면을 자르지 않고 원문으로 연결한다', {
  skip: !existsSync(path.join(KG_DIR, DB_NAME)) && '로컬 그래프 DB 필요',
}, async () => {
  let expected;
  const { pages, excerpts } = await loadDbPages(ctx => {
    expected = ctx.activeNodes.map(node => ({
      path: articlePath(node.slug),
      scenes: ctx.appearancesByNode.get(node.key)?.length ?? 0,
      relations: ctx.relationsByNode.get(node.key)?.filter(r => r.subject_key !== r.target_key).length ?? 0,
      affiliations: ctx.g.all(`SELECT target_key, count(*) AS n FROM relations
        WHERE subject_key = ? AND relation_type = 'affiliation' AND target_key != subject_key
        AND EXISTS (SELECT 1 FROM evidence WHERE evidence.link_id = relations.link_id)
        GROUP BY target_key`, node.key).map(r => r.n).sort((a, b) => a - b),
    }));
    return exploreArticles(ctx);
  });
  for (const { path, scenes, relations, affiliations } of expected) {
    const { tabs, profile } = pages.get(path).explore;
    assert.ok(!profile.some(row => row.label === '소속 기록'), path);
    assert.ok(profile.filter(row => row.label === '소속 언급').length <= 1, path);
    const count = id => tabs.find(t => t.id === id)?.groups.reduce((n, g) => n + g.records.length, 0) ?? 0;
    assert.equal(count('timeline'), scenes, path);
    const timeline = tabs.find(t => t.id === 'timeline');
    if (timeline) {
      const { initial, choices } = timelineViews(timeline);
      assert.equal(choices.find(c => c.name === '전체').count, scenes, path);
      assert.equal(choices.filter(c => !['전체', '행동·사건'].includes(c.name))
        .reduce((n, c) => n + c.count, 0), scenes, path);
      assert.ok(searchGroups(timeline, '', initial).length, path);
    }
    assert.equal(count('relations'), relations, path);
    const groups = tabs.find(t => t.id === 'relations')?.groups ?? [];
    const links = profile.filter(row => row.affiliation).flatMap(row => row.parts.map(p => p.path));
    assert.equal(new Set(links).size, links.length, path);
    const counts = links.map(link => groups.find(g => '#s-' + g.id + '-affiliation' === link)
      ?.records.filter(r => r.label === '소속').length);
    assert.deepEqual(counts.sort((a, b) => a - b), affiliations, path);
  }
  for (const page of pages.values()) {
    if (page.kind !== 'article') continue;
    assert.ok(page.explore.tabs.length, page.title);
    for (const tab of page.explore.tabs) {
      assert.equal(new Set(tab.groups.map(g => g.id)).size, tab.groups.length, page.title);
    }
    for (const tab of page.explore.tabs) for (const group of tab.groups) {
      if (group.records.length > 1) {
        assert.ok(group.records.every(r => r.id), page.title);
        assert.equal(new Set(group.records.map(r => r.id)).size, group.records.length, page.title);
      }
      if (tab.id === 'hooks') assert.ok(['유력한 해석', '가능성', '미해결'].includes(group.filters[0]), page.title);
      if (group.path) assert.ok(pages.has(group.path), group.path);
      for (const entry of group.records) for (const line of entry.lines) {
        assert.ok(line.text && page.evidence[line.citation - 1]?.length, page.title);
      }
    }
  }

  const rapi = pages.get(articlePath('라피'));
  const grave = pages.get(articlePath('그레이브')).explore;
  const acts = grave.tabs.find(t => t.id === 'timeline');
  const siren = searchGroups(acts, '세이렌', '전체', true);
  assert.equal(siren[0].title, 'OLD TALES');
  assert.ok(siren.every(g => g.records.every(r => r.lines.every(l => l.text.includes('세이렌')))));
  const oldLink = readExploreHash('#s-timeline-4', grave.tabs, timelineViews(acts)).state;
  assert.ok(searchGroups(acts, '', oldLink.view).some(g => g.id === oldLink.selection));
  const events = searchGroups(acts, '', '행동·사건').flatMap(g => g.records);
  assert.ok(events.length && events.every(r => r.lines.every(l => l.event && l.note !== '발언')));
  assert.ok(searchGroups(acts, '모른다며 기다리라고 답한다', '전체').length);
  assert.equal(searchGroups(acts, '모른다며 기다리라고 답한다', '행동·사건').length, 0);
  assert.ok(grave.tabs.every(t => searchGroups(t, '신데렐라', '전체').length));
  const cinderella = grave.tabs.find(t => t.id === 'relations').groups.find(g => g.title === '신데렐라');
  const summary = relationOverview(cinderella.records);
  assert.equal(summary.order, '연표순');
  assert.ok(summary.items.length <= 4 && summary.items.some(i => i.entry.change));
  assert.ok(summary.items.every(i => cinderella.records.includes(i.entry)));
  const hasAffiliation = (name, label, target) => pages.get(articlePath(name)).explore.profile
    .some(row => row.label === label && row.parts.some(p => p.text === target));
  assert.ok(hasAffiliation('네온', '소속 언급', '카운터스'));
  assert.ok(hasAffiliation('마리안', '소속 언급', '실버건 스쿼드'));
  assert.ok(hasAffiliation('아니스', '소속 언급', '테트라 라인'));
  assert.ok(!hasAffiliation('카운터스', '소속 언급', '라피'));
  assert.ok(hasAffiliation('그레이브', '소속 언급', '올드 테일즈'));
  assert.ok(hasAffiliation('그레이브', '소속 언급', '신 빌런 연합'));
  assert.ok(hasAffiliation('슈엔', '판단 보류', '메티스 스쿼드'));
  const tab = id => rapi.explore.tabs.find(t => t.id === id);
  const commander = tab('relations').groups.find(g => g.title === '지휘관');
  assert.ok(commander.records.length > 10 && commander.records.some(r => r.change));
  const highlights = relationOverview(commander.records).items.slice(1, -1);
  assert.deepEqual(highlights.map(i => i.entry.title.split(':')[0]), ['Chapter.21', 'Chapter.34']);
  assert.ok(highlights.every(i => i.entry.when.source === 'participant' && i.entry.change === '바뀜'));
  assert.ok(tab('notes').groups.find(g => g.title === 'RR-15436').records.length > 1);
  const chapter = tab('timeline').groups.find(g => g.path === articlePath('main_story__chapter_01'));
  const line = chapter.records.flatMap(r => r.lines).find(l => l.text.includes('자결용 권총'));
  const [source] = rapi.evidence[line.citation - 1];
  const scene = parsePagePath(new URL(source.url).pathname).scriptId;
  const [start, end] = source.ranges[0];
  assert.equal(excerpts.get(source.excerpt).scene_id, scene);
  const files = new Map(excerptFiles(excerpts));
  assert.ok(files.size > 0 && files.size <= 4096);
  const readExcerpt = ({ excerpt }) => excerpt ? JSON.parse(files.get(excerptPath(excerpt)))[excerpt] : [];
  const lines = readExcerpt(source);
  assert.ok(lines.some(l => l.text.includes('자결용 권총')));
  assert.ok(lines.every(l => l.n >= start && l.n <= end));

  const dates = loadReleaseDates();
  const timeline = pages.get(articlePath('세계관_연표')).explore.tabs[0].groups;
  for (const page of pages.values()) {
    if (page.kind !== 'article' || page.category !== 'side_stories') continue;
    const id = decodeURIComponent(page.path.split('/')[2]);
    const date = dates.get(id)?.release_date;
    assert.match(date ?? '', /^\d{4}-\d{2}-\d{2}$/, id);
    assert.equal(page.explore.profile.find(row => row.label === '공개일')?.parts[0].text, date.replaceAll('-', '.'), id);
    const story = timeline.find(g => g.path === page.path);
    if (story) assert.equal(story.date, date, id);
  }
  const pretty = pages.get(articlePath('side_stories__pretty_star'));
  const answer = pretty.explore.tabs.find(t => t.id === 'hooks').groups
    .flatMap(g => g.records[0].lines).find(l => l.text.includes('pretty_star_13 L88-L91') && l.text.includes('L163-L167'));
  assert.deepEqual(answer.refs.map(ref => ref.source.ranges[0]), [[88, 91], [115, 118], [163, 167]]);
  assert.ok(answer.refs.every(ref => ref.source.url.endsWith('/pretty_star_13/')));
  const citedLines = source => readExcerpt(source).map(l => l.n);
  assert.deepEqual(citedLines(answer.refs[0].source), [88, 89, 90, 91]);
  const connected = pretty.evidence[answer.citation - 1].find(s => s.url.endsWith('/pretty_star_13/'));
  assert.deepEqual(citedLines(connected), [88, 89, 90, 91, 115, 116, 117, 118, 157, 163, 164, 165, 166, 167]);
  const sceneSummary = pretty.explore.tabs.find(t => t.id === 'timeline').groups[0].records[0].lines[0];
  const whole = pretty.evidence[sceneSummary.citation - 1][0];
  assert.equal(whole.excerpt, undefined);
  assert.deepEqual(citedLines(whole), []);
});
