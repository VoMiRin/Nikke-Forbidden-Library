import { useEffect, useState } from 'react';
import { Header } from '../../components/shared/Header';
import { ArrowRightIcon, BookOpenIcon, CalendarDaysIcon, FourPointStarIcon } from '../../components/shared/Icons';
import { UpdateNotice } from '../../components/UpdateNotice';
import { useDeploymentRefresh } from '../../hooks/useDeploymentRefresh';
import { DEFAULT_SITE_ORIGIN } from '../../lib/seo.mjs';
import { ArticleView } from './Article';
import { Search } from './Search';
import { features } from './features';
import { useNavigation } from './navigation';
import { CATEGORIES, DIRECTORY, SITE_NAME, metadataFor } from './pages.mjs';
import type { Group, Link, Page, Recent } from './types';

function WikiHeader({ page, recent }: { page: Page; recent: Recent }) {
  // theme-init.js가 첫 페인트 전에 고른 테마를 이어받은 뒤 버튼에도 반영한다.
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.classList.contains('dark') ? 'light' : 'dark';
    root.classList.add('theme-transition');
    root.classList.toggle('dark', next === 'dark');
    root.dataset.theme = next;
    setTheme(next);
    window.setTimeout(() => root.classList.remove('theme-transition'), 320);
    try { localStorage.setItem('nikke-theme', next); } catch { /* 저장소 없이도 전환한다. */ }
  }

  const fallback = recent.items.find(item => item.path !== page.path) ?? recent.items[0];
  return (
    <div className="wiki-bar">
      <Header siteName={SITE_NAME} navItems={[]} activeNav="" onNavigateMain={() => {}}
        themeMode={theme} onToggleTheme={toggleTheme} className="wiki-header" />
      <nav aria-label="주 메뉴" className="wiki-nav">
        <a href={DIRECTORY} aria-current={page.kind === 'directory' ? 'page' : undefined}>문서 목록</a>
        {fallback ? <a href={fallback.path} data-random>임의 문서</a> : <span aria-disabled="true">임의 문서</span>}
        <a href={DEFAULT_SITE_ORIGIN + '/'}>금서고<ArrowRightIcon aria-hidden className="-rotate-45" /></a>
      </nav>
      <Search path={page.path} />
      {features.readingProgress && page.kind === 'article' && <div className="reading-progress" aria-hidden />}
    </div>
  );
}

function useRecentlyViewed(page: Page, fixtures: boolean) {
  const key = fixtures ? 'nikke-wiki-fixtures-history' : 'nikke-wiki-history';
  const [items, setItems] = useState<Link[] | null>(null);
  useEffect(() => {
    let previous: Link[] = [];
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
      if (Array.isArray(saved)) previous = saved.filter(item =>
        typeof item?.title === 'string' && typeof item.path === 'string' && /^\/w\/[\w%-]+\/$/.test(item.path));
    } catch { /* 비공개 창이나 손상된 기록은 빈 목록으로 시작한다. */ }
    setItems(previous.slice(0, 6));
  }, [key]);
  useEffect(() => {
    if (page.kind !== 'article') return;
    setItems(current => [{ path: page.path, title: page.title },
      ...(current ?? []).filter(item => item.path !== page.path)].slice(0, 6));
  }, [page]);
  useEffect(() => {
    if (!items) return;
    try { localStorage.setItem(key, JSON.stringify(items)); } catch { /* 탭 안에서만 유지한다. */ }
  }, [items, key]);
  return items ?? [];
}

function Sidebar({ page, recent }: { page: Page; recent: Recent }) {
  const history = useRecentlyViewed(page, recent.fixtures);
  return (
    <aside className="wiki-sidebar">
      <section>
        <h2><CalendarDaysIcon aria-hidden />최근 바뀐 문서</h2>
        <ul>{recent.items.map(item => (
          <li key={item.path}>
            <a href={item.path} aria-current={page.path === item.path ? 'page' : undefined}>
              {item.title}<time dateTime={item.updated} title={item.updated}>{item.updated.slice(5).replace('-', '.')}</time>
            </a>
          </li>
        ))}</ul>
        {!recent.items.length && <p>아직 문서가 없습니다.</p>}
      </section>
      <section>
        <h2><BookOpenIcon aria-hidden />최근 본 문서</h2>
        <ul>{history.map(item => (
          <li key={item.path}>
            <a href={item.path} aria-current={page.path === item.path ? 'page' : undefined}>{item.title}</a>
          </li>
        ))}</ul>
        {!history.length && <p>아직 본 문서가 없습니다.</p>}
      </section>
    </aside>
  );
}

function Directory({ groups, home }: { groups: Group[]; home: boolean }) {
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  return (
    <>
      <div className="directory-heading">
        <h1>{home ? SITE_NAME : '문서 목록'}</h1>
        {home && <a href={DIRECTORY}>문서 목록<ArrowRightIcon aria-hidden /></a>}
      </div>
      {!home && (
        <nav aria-label="분류" className="categories">
          {groups.map(({ key, count }) => count
            ? <a key={key} href={`#${key}`}>{CATEGORIES[key]} <small>{count}</small></a>
            : <span key={key}>{CATEGORIES[key]} <small>0</small></span>)}
        </nav>
      )}
      {!total && <p className="empty">아직 문서가 없습니다.</p>}
      <div className={home ? 'home-groups' : 'list-groups'}>
        {groups.filter(group => group.count || (home && !total)).map(({ key, count, items }) => (
          <section id={key} key={key}>
            <h2>
              {home && count ? <a href={DIRECTORY + '#' + key}>{CATEGORIES[key]}</a> : CATEGORIES[key]}
              <small>{count}</small>
            </h2>
            <ul>
              {items.map(item => (
                <li key={item.path}>
                  <a href={item.path}>
                    {item.title}
                    {!home && !!item.aliases?.length && <span> ({item.aliases.join(' · ')})</span>}
                  </a>
                  {!home && <time dateTime={item.updated}>{item.updated}</time>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function Content({ page }: { page: Page }) {
  if (page.kind === 'article') return <ArticleView article={page} />;
  if (page.kind === 'missing') return (
    <div className="missing">
      <FourPointStarIcon aria-hidden />
      <h1>{page.title}</h1>
      <p>{metadataFor(page).description}</p>
      <a href={DIRECTORY}>문서 목록<ArrowRightIcon aria-hidden /></a>
    </div>
  );
  return <Directory groups={page.groups} home={page.kind === 'home'} />;
}

export function App({ initial, recent }: { initial: Page; recent: Recent }) {
  const { page, handlers } = useNavigation(initial);
  const update = useDeploymentRefresh();
  return (
    <div className={features.highlightDestination ? 'wiki highlight-destination' : 'wiki'} {...handlers}>
      <WikiHeader page={page} recent={recent} />
      {update.hasUpdate && <UpdateNotice onReload={update.reload} onDismiss={update.dismiss} />}
      <div className="wiki-layout">
        <main tabIndex={-1}>
          <Content key={page.path} page={page} />
        </main>
        <Sidebar page={page} recent={recent} />
      </div>
    </div>
  );
}
