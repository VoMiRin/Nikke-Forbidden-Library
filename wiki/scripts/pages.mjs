import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scenePath } from '../../lib/pageRoutes.mjs';
import { DEFAULT_SITE_ORIGIN } from '../../lib/seo.mjs';
import { LABELS, openGraph } from '../../scripts/graph/kg-core.mjs';
import { DB_NAME, KG_DIR } from '../../scripts/graph/kg-lib.mjs';
import { CATEGORIES, DIRECTORY, MISSING, PAGE_VERSION, SITE_NAME, articlePath } from '../src/pages.mjs';
import { checkArticle, checkerOf } from './check.mjs';
import { contentDir, parseText, readJson } from './content.mjs';
import { articleFiles, registerArticles } from './references.mjs';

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

function infoRow(row, core, resolve) {
  const notes = [];
  if (!row.fact) {
    for (const name of row.claimants) {
      if (name !== '주장자 없음') notes.push(`${name}의 주장`);
    }
    if (row.confidence === '가능성') notes.push('확실하지 않음');
    if (contexts[core.context_scope]) notes.push(contexts[core.context_scope]);
    if (core.epistemic_status === 'claimed' && row.claimants.includes('주장자 없음')) notes.push('주장자 없음');
  }
  if (row.kind === 'relation') {
    return {
      label: LABELS.relation_type[core.relation_type] ?? core.relation_type,
      parts: [resolve(core.subject_key), { text: core.bidirectional ? ' ↔ ' : ' → ' }, resolve(core.target_key)],
      notes,
    };
  }
  const label = { identity: '정체', hook: '복선', open_hook: '미해결 단서' }[row.kind];
  const parts = core.target_key ? [resolve(core.target_key)] : core.keyword ? [{ text: core.keyword }] : [];
  notes.push(row.context);
  return { label, parts, notes };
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
  const target = catalog.resolve(article.target);
  if (!Object.hasOwn(CATEGORIES, target.category)) throw new Error(`분류 누락: ${article.target}`);
  const evidence = [];
  const links = new Set();
  function cite(key) {
    const { locations } = checked.snapshot.entries[key];
    return evidence.push(locations.map(loc => sceneSource(g, loc)));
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
        citations: p.evidence.map((_, i) => cite(`p${p.number}.${i + 1}`)),
      })),
      children: (item.subsections ?? []).map((child, i) => section(child, `${number}.${i + 1}`)),
    };
  }
  const sections = article.sections.map((item, i) => section(item, String(i + 1)));
  const infobox = checked.infobox.map((row, i) => {
    const key = `infobox.${i + 1}`;
    const info = infoRow(row, checked.snapshot.entries[key].core, id => {
      const { name, slug } = catalog.resolve(id);
      return part({ text: name, slug });
    });
    return { ...info, citation: cite(key) };
  });
  const page = {
    version: PAGE_VERSION, kind: 'article', title: article.title, path: articlePath(article.slug),
    updated, category: target.category, infobox, sections, evidence, related: [],
  };
  return { page, links, aliases: target.aliases };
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
  const groups = Object.keys(CATEGORIES).map(key => ({ key, items: [], count: 0 }));
  const items = [];
  for (const { page, aliases } of articles) {
    page.related = [...related.get(page.path)].map(path => ({ path, title: pages.get(path).title })).sort(byTitle);
    const entry = { path: page.path, title: page.title, updated: page.updated };
    items.push(entry);
    const group = groups.find(group => group.key === page.category);
    group.items.push({ ...entry, aliases });
    group.count++;
  }
  for (const group of groups) group.items.sort(byTitle);
  const home = groups.map(({ key, count, items }) => ({
    key, count, items: [...items].sort(byDate).slice(0, 5),
  }));
  pages.set('/', { version: PAGE_VERSION, kind: 'home', title: SITE_NAME, path: '/', groups: home });
  pages.set(DIRECTORY, { version: PAGE_VERSION, kind: 'directory', title: '문서 목록', path: DIRECTORY, groups });
  pages.set(MISSING, { version: PAGE_VERSION, kind: 'missing', title: '문서를 찾을 수 없습니다.', path: MISSING });
  return { pages, recent: { version: PAGE_VERSION, items: items.sort(byDate).slice(0, 6) } };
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
