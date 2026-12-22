import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parsePagePath } from '../../lib/pageRoutes.mjs';
import { DEFAULT_SITE_ORIGIN } from '../../lib/seo.mjs';
import { fixtureGraph } from '../fixtures/graph.mjs';
import { DIRECTORY, MISSING, ORIGIN, PAGE_VERSION, TOPICS, articlePath, dataPath, groupPath } from '../src/pages.mjs';
import { prepareSearch, search } from '../src/search.mjs';
import { catalogOf } from './content.mjs';
import { groupLocations, infoRow, loadPages } from './pages.mjs';
import { buildSite, outputDir, siteMode } from './site.mjs';
import { CATEGORIES, storyInfo } from './stories.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const categories = Object.keys(CATEGORIES);
const stories = categories.filter(key => !Object.hasOwn(TOPICS, key));

async function temporaryDir(t) {
  const base = path.join(root, '.generated');
  await fs.mkdir(base, { recursive: true });
  const dir = await fs.mkdtemp(path.join(base, 'test-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  return dir;
}

test('DB와 글이 없어도 스토리 카드를 모두 보이고 두 묶음의 분류 페이지를 만든다', async t => {
  const { pages, recent, index } = await loadPages(false, await temporaryDir(t));
  assert.deepEqual(new Set(pages.keys()), new Set(['/', DIRECTORY, MISSING, ...categories.map(groupPath)]));
  assert.deepEqual(pages.get(DIRECTORY).groups.map(group => group.key), categories);
  assert.deepEqual(pages.get('/').groups.map(group => group.key), stories);
  assert.ok(pages.get('/').groups.every(group => group.count === 0));
  for (const key of categories) {
    const url = (stories.includes(key) ? '/stories/' : '/topics/') + key + '/';
    const page = pages.get(url);
    assert.equal(page.kind, 'category');
    assert.equal(page.title, CATEGORIES[key]);
    assert.deepEqual(page.group.items, []);
  }
  assert.deepEqual(recent.items, []);
  assert.deepEqual(index.documents, []);
});

test('홈은 빈 인물·설정 분류만 숨기고 분류별 목록에는 쓴 글을 원래 차례나 가나다순으로 보여 준다', async () => {
  const { pages } = await loadPages(true);
  const groups = pages.get('/').groups;
  assert.deepEqual(groups.map(g => g.key), [...stories, 'character', 'organization', 'event']);
  const listings = pages.get(DIRECTORY).groups;
  for (const { key, count } of groups) {
    const group = pages.get(groupPath(key)).group;
    assert.equal(count, group.items.length);
    assert.deepEqual(group, listings.find(g => g.key === key));
  }
  const list = key => pages.get(groupPath(key)).group.items.map(item => item.title);
  assert.deepEqual(list('character'), ['가람', '나래', '라피']);
  assert.deepEqual(list('main_story'), ['Chapter.29: 구출', 'Chapter.30: 보물']);
  assert.ok(!categories.includes('blabla'));
  assert.ok(!pages.has('/stories/blabla/'));
  const rapi = pages.get(articlePath('라피'));
  assert.ok(rapi.evidence.flat().some(source => source.url === DEFAULT_SITE_ORIGIN + '/stories/blabla/blabla_rapi_001/'));
});

test('함께 다룬 대상은 분류를 늘리지 않고 공개 이름과 별칭, 본문 링크가 모두 대표 문서로 간다', async () => {
  const { pages, index } = await loadPages(true);
  const prepared = prepareSearch(index.documents);
  const office = pages.get(articlePath('office'));
  const training = pages.get(articlePath('training'));
  for (const name of ['시험 기록실', '시험 별관', '부속실', '시험 분소']) {
    const matches = search(prepared, name);
    assert.equal(matches.length, 1);
    assert.equal(matches[0].path, office.path);
    assert.equal(matches[0].category, 'organization');
  }
  assert.deepEqual(search(prepared, '숨긴 별칭'), []);
  assert.equal(pages.get('/topics/location/').group.count, 0);
  assert.equal(pages.get('/topics/organization/').group.count, 1);
  const parts = training.sections[0].paragraphs[0].parts;
  assert.deepEqual(parts.find(p => p.text === '시험 별관'), { text: '시험 별관', path: office.path });
  assert.ok(office.related.some(link => link.path === training.path));
});

test('이야기 정보표는 원래 이웃만 잇고 첫 본문 근거부터 번호를 매긴다', async () => {
  const { pages } = await loadPages(true);
  const story = slug => pages.get(articlePath(slug));
  const main = story('main_story__chapter_30');
  const event = story('event_stories__boom_the_ghost');
  const episode = story('character_episodes__라피');
  const rows = page => Object.fromEntries(page.infobox.map(row => [row.label, row.items[0].parts[0]]));
  assert.deepEqual(Object.keys(rows(main)), ['분류', '공개일', '이전 이야기', '다음 이야기', '원문']);
  assert.deepEqual(rows(main).분류, { text: '메인 스토리', path: '/stories/main_story/' });
  assert.equal(rows(main).공개일.text, '2024-04-25');
  assert.deepEqual(rows(main)['이전 이야기'], { text: 'Chapter.29: 구출', path: '/w/main_story__chapter_29/' });
  assert.deepEqual(rows(main)['다음 이야기'], { text: 'Chapter.31: 마수' });
  assert.deepEqual(rows(event)['이전 이야기'], { text: 'OVER THE HORIZON' });
  assert.deepEqual(rows(event)['다음 이야기'], { text: 'ABSOLUTE' });
  assert.deepEqual(Object.keys(rows(episode)), ['분류', '공개일', '원문']);
  for (const [page, title] of [[main, main.title], [event, event.title], [episode, '라피']]) {
    const original = new URL(rows(page).원문.path);
    assert.equal(original.origin, DEFAULT_SITE_ORIGIN);
    assert.equal(original.pathname, groupPath(page.category));
    assert.equal(original.searchParams.get('title'), title);
    assert.ok(page.infobox.every(row => row.items.every(item => !('citation' in item))));
    assert.equal(page.sections[0].paragraphs[0].citation, 1);
    assert.ok(page.related.some(link => link.path === articlePath('라피')));
  }
});

test('공개일이 없으면 행을 빼고, 이벤트 유실물은 제목순과 무관하게 같은 분류의 바로 앞뒤만 보인다', t => {
  const g = fixtureGraph();
  t.after(() => g.close());
  g.exec(`INSERT INTO titles VALUES
    ('a', '가', 'event_lost_relics', 12, NULL), ('b', '나', 'event_lost_relics', 9, NULL),
    ('c', '다', 'event_lost_relics', 10, NULL), ('d', '다', 'lost_relics', 11, NULL)`);
  const catalog = catalogOf(g);
  const rows = id => storyInfo(catalog.resolve('title:' + id), catalog, part => part);
  assert.deepEqual(rows('c').map(row => row.label), ['분류', '이전 이야기', '다음 이야기', '원문']);
  assert.deepEqual(rows('c').slice(1, 3).map(row => row.items[0].parts[0].text), ['나', '가']);
  assert.deepEqual(rows('d').map(row => row.label), ['분류', '원문']);
  assert.equal(rows('a')[1].items[0].parts[0].text, '다 (이벤트 유실물)');
});

test('동명 문서를 분류로 구별하고 장 번호로 메인 스토리를 찾는다', async () => {
  const { index } = await loadPages(true);
  const prepared = prepareSearch(index.documents);
  const matches = search(prepared, '라피');
  assert.deepEqual(matches.map(item => item.title), ['라피', '라피 (니케 에피소드)']);
  assert.deepEqual(matches.map(item => item.category), ['character', 'character_episodes']);
  assert.ok(matches.every(item => item.exact && !item.alias));
  const [chapter] = search(prepared, '메인 30장');
  assert.equal(chapter.path, articlePath('main_story__chapter_30'));
  assert.ok(chapter.exact);
  assert.equal(search(prepared, '메인31장').length, 0);
});

test('근거 장면과 선택지가 같을 때만 겹치거나 붙은 줄을 합친다. 장면 전체와 원래 순서를 지킨다', () => {
  const a = { choice_line: 2, option_text: '가' };
  const b = { choice_line: 2, option_text: '나' };
  const c = { choice_line: 7, option_text: '가' };
  const loc = (scene_id, ranges, branch_option = null) => ({ scene_id, ranges, branch_option });
  const locations = [
    loc('x', [[5, 6]]), loc('y', [[2, 3]]), loc('x', [[1, 4], [9, 10]]),
    loc('x', [[3, 4]], a), loc('x', [[5, 6]], b), loc('x', [[4, 5]], a), loc('x', [[8, 9]], c),
    loc('y', []), loc('y', [[6, 8]]),
  ];
  const before = structuredClone(locations);
  assert.deepEqual(groupLocations(locations), [
    loc('x', [[1, 6], [9, 10]]), loc('y', []),
    loc('x', [[3, 5]], a), loc('x', [[5, 6]], b), loc('x', [[8, 9]], c),
  ]);
  assert.deepEqual(locations, before);
});

test('정보표는 다투지 않는 소속에 말한 사람을 붙이지 않는다', () => {
  const core = { subject_key: 'squad', target_key: 'company', relation_type: 'affiliation', context_scope: 'canon', epistemic_status: 'claimed' };
  const row = { kind: 'relation', fact: false, confidence: '유력한 해석', claimants: ['나래'] };
  const notes = (changedRow, changedCore) => infoRow({ ...row, ...changedRow }, { ...core, ...changedCore },
    { key: 'company' }, key => ({ key, part: { text: key } })).notes;
  assert.deepEqual(notes(), []);
  assert.deepEqual(notes({ past: true }), ['과거']);
  assert.deepEqual(notes({ confidence: '가능성' }), ['나래의 주장', '확실하지 않음']);
  assert.deepEqual(notes({ confidence: '판단 보류' }), ['나래의 주장']);
  assert.deepEqual(notes({}, { relation_type: 'affinity_or_trust' }), ['나래의 주장']);
  assert.deepEqual(notes({}, { context_scope: 'branch' }), ['나래의 주장', '선택지에 따라 다름']);
});

test('정보표는 상대와 방향을 구별하고 같은 행을 모은 뒤 번호를 매긴다', async () => {
  const { pages } = await loadPages(true);
  const garam = pages.get(articlePath('garam'));
  const office = pages.get(articlePath('office'));
  const other = pages.get(articlePath('나래'));
  assert.deepEqual(garam.infobox[0].items[0].parts, [{ text: '시험 기록실', path: office.path }]);
  assert.deepEqual(office.infobox[0], { label: '구성원', items: [
    { parts: [{ text: '가람', path: garam.path }], notes: [], citation: 1 },
    { parts: [{ text: '나래', path: other.path }], notes: ['과거', '확실하지 않음'], citation: 2 },
  ] });
  assert.equal(office.infobox.length, 2);
  assert.equal(office.infobox[1].items[0].citation, 3);
  assert.equal(office.sections[0].paragraphs[0].citation, 4);
  assert.deepEqual(other.infobox[2].items[0].parts.map(p => p.text), ['가람', ' → ', '나래']);
  assert.deepEqual(other.infobox[3].items[0].parts, [{ text: '시험 기록실', path: office.path }]);
  assert.equal(garam.evidence.length, 3 + 17);
  assert.equal(garam.sections[0].paragraphs[0].citation, 4);
  assert.equal(garam.evidence[3].length, 2);
  assert.equal(garam.evidence[4].length, 1);
  assert.deepEqual(garam.evidence[4][0].ranges, [[3, 7], [9, 10]]);
});

test('검색에서 제목과 공개 별칭의 정확한 짝을 앞세우고 초성·공백·겹치는 이름·하위 절을 구별한다', async () => {
  const { index } = await loadPages(true);
  const prepared = prepareSearch(index.documents);
  const find = query => search(prepared, query);
  assert.deepEqual(find('  '), []);
  assert.deepEqual(find('시험 문장'), []);
  assert.deepEqual(find('숨긴 이름'), []);
  assert.deepEqual(find('숨긴 별칭'), []);
  assert.deepEqual(find('시 험 대 상').filter(r => r.exact).map(r => r.category), ['character', 'organization']);
  assert.equal(find('기 록실')[0].alias, '기록실');
  assert.ok(find('기 록실')[0].exact);
  assert.equal(find('시ㅎ 기록ㅅ')[0].title, '시험 기록실');
  assert.equal(find('ㄱㄹ')[0].title, '가람');
  assert.deepEqual(find('ㄱ림'), []);
  assert.equal(find('ㄴㄹㅇㅇㄱㄱ')[0].path, articlePath('garam') + '#s-4.1');
  assert.equal(find('ㄴㄹㅇㅇㄱㄱ')[0].section, '나래와의 관계');
  assert.equal(find('나래')[0].path, articlePath('나래'));
  assert.ok(find('나래')[0].exact);
  assert.equal(find('나래')[1].section, '나래와의 관계');
});

test('시험 글도 2단계 검사를 거치고 최근 변경일은 글의 날짜를 쓴다', async t => {
  const dir = await temporaryDir(t);
  const folder = path.join(dir, 'articles');
  await fs.cp(path.join(root, 'fixtures/articles'), folder, { recursive: true });
  const file = path.join(folder, 'garam.json');
  const changed = new Date('2099-01-01T16:00:00Z');
  await fs.utimes(file, changed, changed);
  const { recent, pages } = await loadPages(true, dir);
  assert.equal(recent.items[0].updated, '2099-01-02');
  assert.equal(pages.get(articlePath('garam')).updated, '2099-01-02');
  const article = JSON.parse(await fs.readFile(file, 'utf8'));
  article.sections[0].paragraphs[0].text = '[[없는ID|시험]]';
  await fs.writeFile(file, JSON.stringify(article));
  await fs.writeFile(path.join(folder, 'office.json'), '{}');
  await assert.rejects(loadPages(true, dir), /garam: .*없는 대상 ID.*\noffice: .*주소 이름 불일치/);
});

test('기본 위키만 배포 폴더를 쓰고 글·시험·기존 DB 화면은 따로 둔다', () => {
  assert.equal(siteMode({}), 'explore');
  assert.equal(outputDir(siteMode({})), 'dist');
  assert.equal(siteMode({ explore: true }), 'explore');
  for (const mode of ['articles', 'fixtures', 'db']) {
    assert.equal(outputDir(siteMode({ [mode]: true })), `.generated/${mode}-dist`);
    assert.throws(() => siteMode({ [mode]: true, explore: true }), /하나만/);
  }
});

test('정적 HTML과 JSON, 문서 링크, 근거, 메타데이터를 한 번에 만든다', async t => {
  const work = path.relative(root, await temporaryDir(t));
  const out = path.join(work, 'dist');
  await buildSite('fixtures', out, path.join(work, 'ssr'));
  const read = file => fs.readFile(path.join(root, out, decodeURIComponent(file)), 'utf8');
  const json = async file => JSON.parse(await read(file));
  const files = await fs.readdir(path.join(root, 'fixtures/articles'));
  const articles = files.filter(file => file.endsWith('.json')).map(file => articlePath(path.basename(file, '.json')));
  const links = ['/', DIRECTORY, ...categories.map(groupPath), ...articles];
  const recent = await json('/recent.json');
  const index = await json('/search-index.json');
  assert.equal(index.version, PAGE_VERSION);
  assert.equal(index.documents.length, articles.length);
  assert.doesNotMatch(JSON.stringify(index), /시험 문장|숨긴 이름|숨긴 별칭|test:|sha256|evidence|infobox/);
  assert.equal(recent.items.length, 6);
  assert.ok(recent.fixtures);
  const sitemap = await read('/sitemap.xml');
  assert.equal(sitemap.match(/<loc>/g).length, links.length);
  assert.ok(!sitemap.includes(MISSING));
  assert.ok((await read('/robots.txt')).includes(ORIGIN + '/sitemap.xml'));
  assert.ok((await json('/app-version.json')).version);
  const image = await fs.readFile(path.join(root, out, 'og-image.png'));
  assert.deepEqual(image, await fs.readFile(path.join(root, '../public/og-image.png')));
  for (const url of [...links, MISSING]) {
    const page = await json(dataPath(url));
    const html = await read(url === MISSING ? url : url + 'index.html');
    assert.equal(page.version, PAGE_VERSION);
    assert.equal(page.path, url);
    assert.ok(html.includes(`data-revision="${page.revision}"`));
    assert.ok(html.includes(`data-revision="${recent.revision}"`));
    assert.ok(html.includes(`href="${dataPath(url)}"`));
    assert.ok(html.includes(`<h1>${page.title}</h1>`));
    assert.match(html, /data-prerendered="true"/);
    assert.match(html, /<meta property="og:site_name" content="니케 금서고 위키"/);
    assert.ok(html.includes(`<meta property="og:image" content="${ORIGIN}/og-image.png"`));
    assert.match(html, /아직 본 문서가 없습니다\./);
    assert.match(html, /role="combobox" aria-label="문서 검색"/);
    assert.doesNotMatch(html, /search-index\.json/);
    assert.doesNotMatch(JSON.stringify(page), /숨긴 이름|test:|sha256|scene_rules|rationale/);
    if (url === MISSING) {
      assert.match(html, /noindex,follow/);
      assert.doesNotMatch(html, /rel="canonical"/);
      assert.match(html, /주소를 확인하거나 문서 목록에서 찾아보세요\./);
      continue;
    }
    assert.ok(sitemap.includes(`<loc>${ORIGIN}${url}</loc>`));
    assert.ok(html.includes(`rel="canonical" href="${ORIGIN}${url}"`));
    assert.match(html, /"name":"니케 금서고 위키"/);
    assert.match(html, /index,follow/);
    if (page.kind !== 'article') continue;
    assert.ok(html.includes(`승리의 여신: 니케의 작중 기록을 바탕으로 정리한 ${page.title} 문서입니다.`));
    assert.match(html, /시험 문장입니다\./);
    assert.ok(!page.related.some(item => item.path === url));
    for (const link of page.related) {
      const other = await json(dataPath(link.path));
      assert.ok(other.related.some(item => item.path === url));
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(ids.length, new Set(ids).size);
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id);
    assert.match(html, /<details id="evidence" class="article-section evidence" open=""/);
    assert.deepEqual(ids.filter(id => id.startsWith('cite-')), page.evidence.map((_, i) => 'cite-' + (i + 1)));
    for (const [, content] of html.matchAll(/<p id="p-\d+">(.*?)<\/p>/g)) {
      assert.equal(content.match(/class="citation"/g)?.length, 1);
    }
    for (const [i, sources] of page.evidence.entries()) {
      assert.ok(html.includes(`id="cite-${i + 1}" href="#ref-${i + 1}"`));
      assert.ok(html.includes(`id="ref-${i + 1}"><a href="#cite-${i + 1}"`));
      for (const source of sources) {
        const location = new URL(source.url);
        assert.equal(location.origin, DEFAULT_SITE_ORIGIN);
        assert.ok(parsePagePath(location.pathname).scriptId);
        assert.ok(html.includes(`href="${source.url}" title="원문 보기">${source.title}`));
      }
    }
  }
  const long = await read('/w/garam/index.html');
  assert.match(long, /<details [^>]*id="s-2\.1" open=""/);
  assert.match(long, /<details [^>]*id="s-5">/);
  assert.match(long, /<details [^>]*id="s-6">/);
  assert.match(long, /여러 장면을 바탕으로 풀이한 내용입니다\./);
  assert.match(long, /나래의 주장/);
  assert.match(long, /선택지에 따라 다름/);
  assert.doesNotMatch(long, /<a [^>]*>미작성 대상/);
  assert.ok(long.includes(`href="${articlePath('나래')}"`));
  const short = await read('/w/나래/index.html');
  assert.match(short, /확실하지 않음/);
  assert.match(short, /역할극·시뮬레이션/);
  assert.match(await read('/w/office/index.html'), /꿈·가정/);
  assert.doesNotMatch(await read('/w/training/index.html'), /<table/);
  const built = await fs.readdir(path.join(root, out), { recursive: true });
  assert.ok(!built.some(file => /(?:\.db|script-manifest|\.tsx|\.mjs)/.test(file)));
  for (const file of built.filter(file => file.endsWith('.js'))) {
    const code = await read(file);
    assert.ok(!/시험 문장입니다|가람|test:event|nikke_graph|blabla_rapi_001/.test(code), file);
    assert.ok(!/jsxDEV|react-dom-client\.development|Download the React DevTools/.test(code), file);
  }
});
