import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { Footer } from '../../components/shared/Footer';
import { App } from './App';
import type { Page, Recent } from './types';

export function render(page: Page, recent: Recent) {
  return {
    html: renderToString(<App initial={page} recent={recent} />),
    // 공용 꼬리말의 연도는 정적 페이지를 만든 시점에 고정한다.
    footer: renderToStaticMarkup(<Footer className="wiki-footer" />),
  };
}
