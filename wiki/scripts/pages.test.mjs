import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { parsePagePath } from '../../lib/pageRoutes.mjs';
import { DEFAULT_SITE_ORIGIN } from '../../lib/seo.mjs';
import { CATEGORIES, DIRECTORY, MISSING, ORIGIN, PAGE_VERSION, articlePath, dataPath } from '../src/pages.mjs';
import { loadPages } from './pages.mjs';
import { buildSite } from './site.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));

async function temporaryDir(t) {
  const base = path.join(root, '.generated');
  await fs.mkdir(base, { recursive: true });
  const dir = await fs.mkdtemp(path.join(base, 'test-'));
  t.after(() => fs.rm(dir, { recursive: true, force: true }));
  return dir;
}

test('글이 없으면 시험 문서나 그래프 DB 없이 빈 홈, 분류 목록, 404를 만든다', async t => {
  const { pages, recent } = await loadPages(false, await temporaryDir(t));
  assert.deepEqual([...pages.keys()], ['/', DIRECTORY, MISSING]);
  assert.deepEqual(pages.get(DIRECTORY).groups.map(group => group.key), Object.keys(CATEGORIES));
  assert.ok(pages.get('/').groups.every(group => !group.items.length));
  assert.deepEqual(recent.items, []);
});

test('시험 글도 2단계 검사를 거치고 최근 변경일은 글의 날짜를 쓴다', async t => {
  const dir = await temporaryDir(t);
  const folder = path.join(dir, 'articles');
  await fs.cp(path.join(root, 'fixtures/articles'), folder, { recursive: true });
  const file = path.join(folder, 'garam.json');
  const changed = new Date('2001-01-01T16:00:00Z');
  await fs.utimes(file, changed, changed);
  const { recent, pages } = await loadPages(true, dir);
  assert.equal(recent.items.at(-1).updated, '2001-01-02');
  assert.equal(pages.get(articlePath('garam')).updated, '2001-01-02');
  const article = JSON.parse(await fs.readFile(file, 'utf8'));
  article.sections[0].paragraphs[0].text = '[[없는ID|시험]]';
  await fs.writeFile(file, JSON.stringify(article));
  await fs.writeFile(path.join(folder, 'office.json'), '{}');
  await assert.rejects(loadPages(true, dir), /garam: .*없는 대상 ID.*\noffice: .*주소 이름 불일치/);
});

test('정적 HTML과 JSON, 문서 링크, 근거, 메타데이터를 한 번에 만든다', async t => {
  const work = path.relative(root, await temporaryDir(t));
  const out = path.join(work, 'dist');
  await buildSite(true, out, path.join(work, 'ssr'));
  const read = file => fs.readFile(path.join(root, out, decodeURIComponent(file)), 'utf8');
  const json = async file => JSON.parse(await read(file));
  const links = ['/', DIRECTORY, ...['garam', '나래', 'office', 'training'].map(articlePath)];
  const recent = await json('/recent.json');
  assert.equal(recent.items.length, 4);
  assert.ok(recent.fixtures);
  const sitemap = await read('/sitemap.xml');
  assert.equal(sitemap.match(/<loc>/g).length, links.length);
  assert.ok(!sitemap.includes(MISSING));
  assert.ok((await read('/robots.txt')).includes(ORIGIN + '/sitemap.xml'));
  assert.ok((await json('/app-version.json')).version);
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
    assert.match(html, /아직 본 문서가 없습니다\./);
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
    for (const [i, sources] of page.evidence.entries()) {
      assert.ok(html.includes(`id="cite-${i + 1}" href="#ref-${i + 1}"`));
      assert.ok(html.includes(`id="ref-${i + 1}"><a href="#cite-${i + 1}"`));
      for (const source of sources) {
        const location = new URL(source.url);
        assert.equal(location.origin, DEFAULT_SITE_ORIGIN);
        assert.ok(parsePagePath(location.pathname).scriptId);
        assert.ok(html.includes(`href="${source.url}">원문 보기`));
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
  const files = await fs.readdir(path.join(root, out), { recursive: true });
  assert.ok(!files.some(file => /(?:\.db|search-index|script-manifest|\.tsx|\.mjs)/.test(file)));
  for (const file of files.filter(file => file.endsWith('.js'))) {
    assert.doesNotMatch(await read(file), /시험 문장입니다|가람|test:event|nikke_graph/);
  }
});
