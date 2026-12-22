import { siteOrigin, websiteIdentity } from '../../lib/seo.mjs';
import { categoryPath } from '../../lib/pageRoutes.mjs';

// 배포한 화면이 읽을 수 없는 변경이 있을 때만 올린다. 글 스키마의 version과 별개다.
export const PAGE_VERSION = 3;
export const SITE_NAME = '니케 금서고 위키';
export const ORIGIN = siteOrigin('https://wiki.nikkeforbiddenlibrary.com');
export const DIRECTORY = '/articles/';
export const MISSING = '/404.html';
export const articlePath = slug => `/w/${encodeURIComponent(slug)}/`;
export const dataPath = path => path === MISSING ? '/404.json' : path + 'page.json';
// 13만여 인용을 해시 앞 세 자리로 나눠 정적 파일 수를 4,096개 이내로 유지한다.
export const excerptPath = id => `/excerpts/${id.slice(0, 3)}.json`;
export const groupPath = key => Object.hasOwn(TOPICS, key) ? `/topics/${key}/` : categoryPath(key);
export const isGroupPath = path => /^\/(stories|topics)\/[a-z0-9_]+\/$/.test(path);

export function pagePath(pathname) {
  if (/^\/(articles|(?:w|stories|topics)\/[^/]+)$/.test(pathname)) return pathname + '/';
  return pathname.replace(/\/index\.html$/, '/');
}

export const TOPICS = {
  character: '인물', squad: '스쿼드', organization: '조직', event: '사건',
  location: '장소', item: '물건', concept: '개념', faction_or_species: '세력·종족',
};

export function metadataFor(page) {
  const missing = page.kind === 'missing';
  return {
    siteName: SITE_NAME,
    identity: { ...websiteIdentity(ORIGIN), name: SITE_NAME, alternateName: ['금서고 위키'] },
    title: page.kind === 'home' ? SITE_NAME : `${page.title} | ${SITE_NAME}`,
    description: missing ? '주소를 확인하거나 문서 목록에서 찾아보세요.'
      : `승리의 여신: 니케의 작중 기록을 바탕으로 정리한 ${page.title} 문서입니다.`,
    robots: missing ? 'noindex,follow' : 'index,follow',
    canonical: missing ? null : ORIGIN + page.path,
  };
}
