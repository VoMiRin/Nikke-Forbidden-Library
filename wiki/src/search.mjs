import { normalizeSearchValue } from '../../lib/search.mjs';
import { PAGE_VERSION } from './pages.mjs';

/** @typedef {import('./types').SearchDocument} SearchDocument */
/** @typedef {import('./types').SearchResult} SearchResult */

// 원문, 그래프 ID, 비공개 이름을 포함하지 않는다. 초성과 정규화 값은 첫 검색 때만 계산한다.
export function searchIndex(articles) {
  const titles = sections => sections.flatMap(s => [[s.number, s.title], ...titles(s.children)]);
  const documents = articles.map(({ page, aliases }) => ({
    path: page.path, title: page.title, category: page.category,
    aliases, sections: titles(page.sections),
  }));
  documents.sort((a, b) => a.title.localeCompare(b.title, 'ko') || a.path.localeCompare(b.path));
  return { version: PAGE_VERSION, documents };
}

function key(value) {
  const full = normalizeSearchValue(value).replace(/\s/g, '');
  // NFKC는 호환 자모 ㄱ을 초성 자모 ᄀ로 바꾼다.
  const initials = full.replace(/[가-힣]/g, c => String.fromCharCode(0x1100 + Math.floor((c.charCodeAt(0) - 0xac00) / 588)));
  return { full, initials };
}

const initial = /[\u1100-\u1112]/;

function position(field, query, partial) {
  if (!partial) return field.full.indexOf(query.full);
  // 'ㄹ피'처럼 초성과 완성형을 섞을 때 완성형 자리는 모음과 받침까지 같아야 한다.
  let start = field.initials.indexOf(query.initials);
  while (start >= 0) {
    let i = 0;
    while (i < query.full.length && (initial.test(query.full[i]) || field.full[start + i] === query.full[i])) i++;
    if (i === query.full.length) return start;
    start = field.initials.indexOf(query.initials, start + 1);
  }
  return -1;
}

/** @param {SearchDocument[]} documents */
export function prepareSearch(documents) {
  return documents.map(({ path, title, category, aliases, sections }) => ({
    path, title, category,
    names: [title, ...aliases].map(name => ({ name, ...key(name) })),
    sections: sections.map(([number, title]) => ({ number, title, ...key(title) })),
  }));
}

/** @param {ReturnType<typeof prepareSearch>} index
 * @param {string} text
 * @returns {SearchResult[]} */
export function search(index, text) {
  const query = key(text);
  if (!query.full) return [];
  const partial = initial.test(query.full);
  const exact = [], prefix = [], contains = [], sections = [];
  for (const { path, title, category, names, sections: headings } of index) {
    let match;
    let rank = Infinity;
    for (const name of names) {
      const offset = position(name, query, partial);
      if (offset < 0) continue;
      const score = name.full === query.full ? 0 : offset === 0 ? 1 : 2;
      if (score < rank) {
        rank = score;
        match = name.name;
      }
    }
    if (match) {
      const bucket = rank === 0 ? exact : rank === 1 ? prefix : contains;
      const alias = match !== title && !title.startsWith(match + ' (') ? match : undefined;
      bucket.push({ title, path, category, alias, exact: rank === 0 });
    }
    for (const heading of headings) {
      if (position(heading, query, partial) < 0) continue;
      sections.push({ title, path: path + '#s-' + heading.number, category, section: heading.title, exact: false });
    }
  }
  return exact.concat(prefix, contains, sections);
}
