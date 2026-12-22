import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scenePath } from '../../lib/pageRoutes.mjs';
import { DEFAULT_SITE_ORIGIN } from '../../lib/seo.mjs';
import { LABELS, mergeLines, openGraph } from '../../scripts/graph/kg-core.mjs';
import { DB_NAME, KG_DIR } from '../../scripts/graph/kg-lib.mjs';
import { DIRECTORY, MISSING, PAGE_VERSION, SITE_NAME, TOPICS, articlePath, groupPath } from '../src/pages.mjs';
import { searchIndex } from '../src/search.mjs';
import { checkArticle, checkerOf } from './check.mjs';
import { contentDir, parseText, readJson } from './content.mjs';
import { articleFiles, registerArticles } from './references.mjs';
import { CATEGORIES, storyAliases, storyInfo } from './stories.mjs';

const fixtureDir = fileURLToPath(new URL('../fixtures/', import.meta.url));
const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });

// 새 체크아웃에서도 최근 바뀐 순서를 유지한다. 새 글과 수정 중인 글은 파일 시각을 쓴다.
function articleDates(dir, files) {
  const cwd = path.join(dir, 'articles');
  const dates = new Map();
  const git = (...args) => execFileSync('git', ['-c', 'core.quotepath=false', ...args, '--', '.'],
    { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).split('\n');
  try {
    const modified = new Set(git('diff', '--relative', '--name-only', 'HEAD'));
    let date;
    for (const line of git('log', '--relative', '--format=@%ct', '--name-only')) {
      if (line.startsWith('@')) date = new Date(Number(line.slice(1)) * 1000);
      else if (line && !modified.has(line) && !dates.has(line)) dates.set(line, date);
    }
  } catch {
    // git 이력이 없는 작업 폴더에서도 빌드한다.
  }
  return new Map(files.map(file => [path.basename(file, '.json'),
    day.format(dates.get(file) ?? fs.statSync(path.join(cwd, file)).mtime)]));
}

const contexts = {
  branch: '선택지에 따라 다름',
  roleplay_or_sim: '역할극·시뮬레이션',
  dream_or_hypothetical: '꿈·가정',
};

// 소속은 말한 사람을 붙이면 다투는 일처럼 읽힌다. 다툼이 있는 소속은 정보표가 아니라 본문에 쓴다.
const plainAffiliation = (row, core) => core.relation_type === 'affiliation'
  && core.context_scope === 'canon' && row.confidence === '유력한 해석';

export function infoRow(row, core, target, resolve) {
  const notes = row.past ? ['과거'] : [];
  if (!row.fact && !plainAffiliation(row, core)) {
    for (const name of row.claimants) {
      if (name !== '주장자 없음') notes.push(`${name}의 주장`);
    }
    if (row.confidence === '가능성') notes.push('확실하지 않음');
    if (contexts[core.context_scope]) notes.push(contexts[core.context_scope]);
    if (core.epistemic_status === 'claimed' && row.claimants.includes('주장자 없음')) notes.push('주장자 없음');
  }
  if (row.kind === 'relation') {
    const label = LABELS.relation_type[core.relation_type] ?? core.relation_type;
    const subject = resolve(core.subject_key);
    const object = resolve(core.target_key);
    if (subject.key === target.key) return { label, parts: [object.part], notes };
    if (object.key === target.key) {
      if (core.bidirectional) return { label, parts: [subject.part], notes };
      if (core.relation_type === 'affiliation') return { label: '구성원', parts: [subject.part], notes };
    }
    return { label, parts: [subject.part, { text: core.bidirectional ? ' ↔ ' : ' → ' }, object.part], notes };
  }
  const label = { identity: '정체', hook: '복선', open_hook: '미해결 단서' }[row.kind];
  const parts = core.target_key ? [resolve(core.target_key).part] : core.keyword ? [{ text: core.keyword }] : [];
  notes.push(row.context);
  return { label, parts, notes };
}

// 한 번호 안에서 처음 나온 장면 순서를 지킨다. 범위가 없는 인용은 장면 전체다.
export function groupLocations(locations) {
  const groups = new Map();
  for (const { scene_id, branch_option, ranges } of locations) {
    const key = JSON.stringify([scene_id, branch_option?.choice_line, branch_option?.option_text]);
    const group = groups.get(key);
    if (!group) groups.set(key, { scene_id, branch_option, ranges: [...ranges] });
    else if (!ranges.length) group.ranges = [];
    else if (group.ranges.length) group.ranges.push(...ranges);
  }
  for (const group of groups.values()) {
    const intervals = group.ranges.map(([from, to]) => ({ scene_id: group.scene_id, from, to }));
    group.ranges = mergeLines(intervals).map(({ from, to }) => [from, to]);
  }
  return [...groups.values()];
}

function sceneSource(g, location) {
  const { scene_id, ranges, branch_option } = location;
  const scene = g.get(`SELECT category, title, sub_title FROM scenes JOIN titles USING(title_id)
    WHERE scene_id = ?`, scene_id);
  if (!scene?.category) throw new Error(`원문 분류 누락: ${scene_id}`);
  return {
    title: [scene.title, scene.sub_title].filter(Boolean).join(' · '),
    url: DEFAULT_SITE_ORIGIN + scenePath(scene.category, scene_id),
    ranges, option: branch_option?.option_text,
  };
}

// 검토용 원문 해시·판정 설명·대상 ID는 화면 자료에 옮기지 않는다.
function makeArticle(ctx, article, checked, updated) {
  const { catalog, g } = ctx;
  const members = catalog.members(article);
  const [target] = members;
  const story = catalog.stories.targets.has(target.key);
  const title = story ? catalog.stories.displayTitle(target, article.title) : article.title;
  if (!Object.hasOwn(CATEGORIES, target.category)) throw new Error(`분류 누락: ${article.target}`);
  const evidence = [];
  const links = new Set();
  function cite(keys) {
    const locations = keys.flatMap(key => checked.snapshot.entries[key].locations);
    return evidence.push(groupLocations(locations).map(loc => sceneSource(g, loc)));
  }
  function part({ text, slug }) {
    if (!slug || slug === article.slug) return { text };
    const path = articlePath(slug);
    links.add(path);
    return { text, path };
  }
  function section(item, number) {
    return {
      number, title: item.title,
      paragraphs: (item.paragraphs ?? []).map(p => ({
        number: p.number, interpretation: p.kind === 'interpretation',
        parts: parseText(p.text, catalog).parts.map(part),
        citation: cite(p.evidence.map((_, i) => `p${p.number}.${i + 1}`)),
      })),
      children: (item.subsections ?? []).map((child, i) => section(child, `${number}.${i + 1}`)),
    };
  }
  // 같은 이름표를 모은 뒤 화면 순서로 번호를 매긴다. 원래 infobox.N의 순서는 바꾸지 않는다.
  const rows = new Map();
  checked.infobox.forEach((row, i) => {
    const key = `infobox.${i + 1}`;
    const { label, parts, notes } = infoRow(row, checked.snapshot.entries[key].core, target, id => {
      const { key, name, slug } = catalog.resolve(id);
      return { key, part: part({ text: name, slug }) };
    });
    if (!rows.has(label)) rows.set(label, []);
    rows.get(label).push({ key, parts, notes });
  });
  const infobox = story ? storyInfo(target, catalog, part) : [...rows].map(([label, items]) => ({
    label, items: items.map(({ key, parts, notes }) => ({ parts, notes, citation: cite([key]) })),
  }));
  const sections = article.sections.map((item, i) => section(item, String(i + 1)));
  const page = {
    version: PAGE_VERSION, kind: 'article', title, path: articlePath(article.slug),
    updated, category: target.category, infobox, sections, evidence, related: [],
  };
  const aliases = new Set();
  for (const member of members) {
    const names = catalog.stories.targets.has(member.key) ? storyAliases(member, title)
      : [member.name, ...member.aliases].filter(name => catalog.candidates.get(name)?.includes(member.key));
    for (const name of names) if (name !== title) aliases.add(name);
  }
  return { page, links, aliases: [...aliases], order: target.order };
}

function readArticles(g, dir, files, fixtures) {
  const ctx = checkerOf(g);
  const dates = articleDates(dir, files);
  const result = [];
  const errors = [];
  for (const { name, article, error } of registerArticles(dir, files, ctx.catalog)) {
    try {
      if (error) throw error;
      const previous = fixtures ? undefined : readJson(path.join(dir, 'references', name + '.json'));
      const checked = checkArticle(ctx, article, previous);
      const { errors, review } = checked.report;
      if (!checked.snapshot || (!fixtures && review.length)) {
        throw new Error(`근거 검사 실패 ${JSON.stringify({ errors, review })}`);
      }
      result.push(makeArticle(ctx, article, checked, dates.get(name)));
    } catch (failure) {
      errors.push(`${name}: ${failure.message}`);
    }
  }
  if (errors.length) throw new Error(errors.join('\n'));
  return result;
}

const byTitle = (a, b) => a.title.localeCompare(b.title, 'ko') || a.path.localeCompare(b.path);
const byDate = (a, b) => b.updated.localeCompare(a.updated) || byTitle(a, b);

function assemble(articles) {
  const pages = new Map();
  const related = new Map(articles.map(({ page }) => [page.path, new Set()]));
  for (const { page, links } of articles) {
    pages.set(page.path, page);
    for (const target of links) {
      related.get(page.path).add(target);
      related.get(target).add(page.path);
    }
  }
  const items = articles.map(({ page }) => {
    page.related = [...related.get(page.path)].map(path => ({ path, title: pages.get(path).title })).sort(byTitle);
    return { path: page.path, title: page.title, updated: page.updated };
  });
  const groups = Object.keys(CATEGORIES).map(key => {
    const topic = Object.hasOwn(TOPICS, key);
    const entries = articles.filter(({ page }) => page.category === key)
      .sort((a, b) => topic ? byTitle(a.page, b.page) : a.order - b.order)
      .map(({ page: { title, path, updated }, aliases }) => ({ title, path, updated, aliases: topic ? aliases : undefined }));
    const group = { key, count: entries.length, items: entries };
    const path = groupPath(key);
    pages.set(path, { version: PAGE_VERSION, kind: 'category', title: CATEGORIES[key], path, group });
    return group;
  });
  const home = groups.filter(group => group.count || !Object.hasOwn(TOPICS, group.key))
    .map(({ key, count }) => ({ key, count }));
  pages.set('/', { version: PAGE_VERSION, kind: 'home', title: SITE_NAME, path: '/', groups: home });
  pages.set(DIRECTORY, { version: PAGE_VERSION, kind: 'directory', title: '문서 목록', path: DIRECTORY, groups });
  pages.set(MISSING, { version: PAGE_VERSION, kind: 'missing', title: '문서를 찾을 수 없습니다.', path: MISSING });
  return { pages, recent: { version: PAGE_VERSION, items: items.sort(byDate).slice(0, 6) }, index: searchIndex(articles) };
}

export async function loadPages(fixtures = false, dir = fixtures ? fixtureDir : contentDir) {
  const files = articleFiles(dir);
  if (!files.length) return assemble([]);
  const g = fixtures ? (await import('../fixtures/graph.mjs')).fixtureGraph() : openGraph(path.join(KG_DIR, DB_NAME));
  try {
    return assemble(readArticles(g, dir, files, fixtures));
  } finally {
    g.close();
  }
}
