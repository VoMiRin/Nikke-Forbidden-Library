import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import { categoryPath } from '../../lib/pageRoutes.mjs';
import { DEFAULT_SITE_ORIGIN } from '../../lib/seo.mjs';
import { groupPath } from '../src/pages.mjs';

// 아이콘(TSX)이 있는 공용 목록을 Node에서도 그대로 읽는다. runnerImport가 설정하는
// 기본값 development를 남겨 두면 뒤따르는 정적 빌드에도 개발용 React가 들어간다.
async function readCategories() {
  const entry = fileURLToPath(new URL('../src/categories.ts', import.meta.url));
  const unset = process.env.NODE_ENV === undefined;
  try {
    if (unset) process.env.NODE_ENV = 'production';
    return (await runnerImport(entry)).module;
  } finally {
    if (unset) delete process.env.NODE_ENV;
  }
}
const { STORIES, CATEGORIES, excludedStories } = await readCategories();
export { CATEGORIES };

const ordered = new Set(['main_story', 'event_stories', 'event_lost_relics']);

// 등록된 위키 글과 무관하게 전체 차례에서 바로 앞뒤를 정한다.
export function storyCatalog(g, candidates) {
  const targets = new Map();
  const byName = new Map();
  const byQualifiedName = new Map();
  let previous;
  for (const row of g.all('SELECT title_id, category, title, title_order, release_date FROM titles ORDER BY category, title_order')) {
    const { title_id: id, category, title: name } = row;
    if (excludedStories.has(category)) continue;
    if (!Object.hasOwn(STORIES, category)) throw new Error(`이야기 분류 누락: ${category} (${id})`);
    const key = 'title:' + id;
    const story = { key, name, category, order: row.title_order, date: row.release_date };
    if (ordered.has(category) && previous?.category === category) {
      previous.next = key;
      story.previous = previous.key;
    }
    previous = story;
    targets.set(key, story);
    const qualified = CATEGORIES[category] + '/' + name;
    for (const [map, label] of [[byName, name], [byQualifiedName, qualified]]) {
      if (!map.has(label)) map.set(label, []);
      map.get(label).push(key);
    }
  }

  function displayTitle(story, title = story.name) {
    const shared = candidates.has(title) || byName.get(title)?.some(key => key !== story.key);
    return shared ? `${title} (${CATEGORIES[story.category]})` : title;
  }
  return { targets, byName, byQualifiedName, displayTitle };
}

export function storyAliases(story, title) {
  const aliases = story.name === title ? [] : [story.name];
  const chapter = /^title:main_story__chapter_(\d+)$/.exec(story.key);
  if (chapter) aliases.push(`메인 ${Number(chapter[1])}장`);
  return aliases;
}

export function storyInfo(story, catalog, part) {
  const { category, date, previous, next, name } = story;
  const rows = [];
  function add(label, value) {
    rows.push({ label, items: [{ parts: [value], notes: [] }] });
  }
  add('분류', { text: CATEGORIES[category], path: groupPath(category) });
  if (date) add('공개일', { text: date });
  for (const [label, key] of [['이전 이야기', previous], ['다음 이야기', next]]) {
    if (!key) continue;
    const neighbor = catalog.resolve(key);
    add(label, part({ text: catalog.stories.displayTitle(neighbor), slug: neighbor.slug }));
  }
  const source = new URL(categoryPath(category), DEFAULT_SITE_ORIGIN);
  source.searchParams.set('title', name);
  add('원문', { text: '전체 보기', path: source.href });
  return rows;
}
