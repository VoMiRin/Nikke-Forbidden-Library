import { DIRECTORY, MISSING, PAGE_VERSION, dataPath, isGroupPath } from './pages.mjs';
import { prepareSearch } from './search.mjs';
import type { Page, Recent } from './types';

const cache = new Map<string, Promise<Page>>();
let index: Promise<ReturnType<typeof prepareSearch>> | undefined;

export function getSearchIndex() {
  index ??= readJson('/search-index.json').then(data => prepareSearch(data.documents)).catch(error => {
    index = undefined;
    throw error;
  });
  return index;
}

async function readJson(path: string) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`HTTP ${response.status} ${path}`);
  const data = await response.json();
  if (data?.version !== PAGE_VERSION) throw new Error(`JSON 판 불일치 ${path}`);
  return data;
}

export function getPage(path: string): Promise<Page> {
  const existing = cache.get(path);
  if (existing) return existing;
  const request = readJson(dataPath(path)).then(page => {
    const kind = path === '/' ? 'home' : path === DIRECTORY ? 'directory' : path === MISSING ? 'missing'
      : isGroupPath(path) ? 'category' : 'article';
    if (page.path !== path || page.kind !== kind || !page.title ||
        (kind === 'article' && !Array.isArray(page.sections)) || (kind === 'category' && !Array.isArray(page.group?.items)) ||
        ((kind === 'home' || kind === 'directory') && !Array.isArray(page.groups))) {
      throw new Error(`문서 응답 불일치 ${path}`);
    }
    return page;
  }).catch(error => {
    cache.delete(path);
    throw error;
  });
  cache.set(path, request);
  return request;
}

export async function initialData() {
  const link = document.querySelector<HTMLLinkElement>('#wiki-data')!;
  const latest = document.querySelector<HTMLLinkElement>('#wiki-recent')!;
  const [page, recent]: [Page, Recent] = await Promise.all([
    getPage(link.dataset.path!), readJson(latest.href),
  ]);
  if (page.revision !== link.dataset.revision || recent.revision !== latest.dataset.revision ||
      !Array.isArray(recent.items)) throw new Error('HTML과 JSON의 내용이 다릅니다.');
  return { initial: page, recent };
}
