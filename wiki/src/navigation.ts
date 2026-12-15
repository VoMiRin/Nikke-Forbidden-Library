import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { FocusEvent, MouseEvent, PointerEvent } from 'react';
import { followInApp } from '../../lib/linkNavigation';
import { renderMetadata } from '../../lib/seo.mjs';
import { getPage } from './data';
import { DIRECTORY, metadataFor, pagePath } from './pages.mjs';
import type { Page } from './types';

function updateMetadata(page: Page) {
  const template = document.createElement('template');
  template.innerHTML = renderMetadata(metadataFor(page));
  document.head.querySelectorAll('title,meta[name=description],meta[name=robots],meta[property^="og:"],link[rel=canonical],#website-identity')
    .forEach(node => node.remove());
  document.head.append(template.content);
}

function reveal(hash: string) {
  const target = document.getElementById(hash.slice(1));
  for (let section = target?.closest('details'); section; section = section.parentElement?.closest('details')) {
    section.open = true;
  }
  return target;
}

function localAnchor(target: EventTarget | null) {
  const link = target instanceof Element && target.closest<HTMLAnchorElement>('a[href]');
  if (!link || link.target || link.hasAttribute('download') || link.origin !== location.origin) return null;
  return link;
}

async function randomArticle(current: string) {
  const directory = await getPage(DIRECTORY);
  if (directory.kind !== 'directory') return DIRECTORY;
  const items = directory.groups.flatMap(group => group.items).filter(item => item.path !== current);
  return items[Math.floor(Math.random() * items.length)]?.path ?? current;
}

export function useNavigation(initial: Page) {
  const [page, setPage] = useState(initial);
  const missingPath = useRef<string | null>(null);
  const showing = useRef('');
  const request = useRef(0);
  const hover = useRef<number | undefined>(undefined);

  async function navigate(url: URL, push: boolean, random = false) {
    const id = ++request.current;
    try {
      if (random) url.pathname = await randomArticle(pagePath(location.pathname));
      if (id !== request.current) return;
      const next = url.pathname === missingPath.current ? initial : await getPage(pagePath(url.pathname));
      if (id !== request.current) return;
      if (push) history.pushState(null, '', url);
      setPage(next);
    } catch {
      if (id === request.current) location.assign(url.href);
    }
  }

  useLayoutEffect(() => {
    if (page.kind === 'missing') missingPath.current = location.pathname;
    if (showing.current) {
      updateMetadata(page);
      document.querySelector('main')?.focus({ preventScroll: true });
      if (!location.hash) window.scrollTo(0, 0);
    }
    showing.current = location.pathname;
    if (location.hash) reveal(location.hash)?.scrollIntoView();
  }, [page]);

  useEffect(() => {
    const pop = () => {
      if (showing.current !== location.pathname) void navigate(new URL(location.href), false);
      else ++request.current;
    };
    const hash = () => reveal(location.hash)?.scrollIntoView();
    window.addEventListener('popstate', pop);
    window.addEventListener('hashchange', hash);
    return () => {
      window.clearTimeout(hover.current);
      window.removeEventListener('popstate', pop);
      window.removeEventListener('hashchange', hash);
    };
  }, []);

  function onClick(event: MouseEvent<HTMLElement>) {
    const link = localAnchor(event.target);
    if (!link) return;
    const random = link.hasAttribute('data-random');
    if (!random && pagePath(link.pathname) === pagePath(location.pathname)) {
      if (!link.hash) {
        followInApp(event, () => {
          ++request.current;
          if (location.href !== link.href) history.pushState(null, '', link.href);
          showing.current = location.pathname;
          window.scrollTo(0, 0);
        });
        return;
      }
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        ++request.current;
        reveal(link.hash);
      }
      return;
    }
    followInApp(event, () => void navigate(new URL(link.href), true, random));
  }

  function prefetch(target: EventTarget) {
    const link = localAnchor(target);
    if (!link || link.pathname === location.pathname) return;
    const path = link.hasAttribute('data-random') ? DIRECTORY : link.pathname;
    void getPage(path).catch(() => { /* 실제로 눌렀을 때 재시도한다. */ });
  }

  return {
    page,
    handlers: {
      onClick,
      onFocus: (event: FocusEvent) => prefetch(event.target),
      onPointerOver(event: PointerEvent) {
        if (event.pointerType !== 'mouse' || !localAnchor(event.target)) return;
        const target = event.target;
        window.clearTimeout(hover.current);
        hover.current = window.setTimeout(() => prefetch(target), 200);
      },
      onPointerOut: () => window.clearTimeout(hover.current),
    },
  };
}
