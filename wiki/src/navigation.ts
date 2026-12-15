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

type Position = { y: number; open: string[] };

function remember() {
  const open = Array.from(document.querySelectorAll('main details[id][open]'), el => el.id);
  const wiki: Position = { y: window.scrollY, open };
  try {
    history.replaceState({ ...history.state, wiki }, '');
  } catch {
    // 브라우저가 기록 쓰기를 제한해도 일반 문서 이동은 계속한다.
  }
}

function restore(first = false, saved: Position | null = history.state?.wiki ?? null) {
  if (saved && Number.isFinite(saved.y) && Array.isArray(saved.open)) {
    const open = new Set(saved.open);
    for (const section of document.querySelectorAll<HTMLDetailsElement>('main details[id]')) {
      section.open = open.has(section.id);
    }
    window.scrollTo(0, saved.y);
  } else if (location.hash) {
    reveal(location.hash)?.scrollIntoView();
  } else if (!first) {
    window.scrollTo(0, 0);
  }
}

// 웹 글꼴이 늦게 들어오면 긴 문서의 줄 수가 달라진다. 그사이 직접 움직였다면 덮어쓰지 않는다.
function firstPosition() {
  const saved = history.state?.wiki ?? null;
  restore(true, saved);
  if (!saved && !location.hash) return;
  const controller = new AbortController();
  const cancel = () => controller.abort();
  for (const event of ['wheel', 'pointerdown', 'touchstart', 'keydown', 'popstate', 'hashchange']) {
    window.addEventListener(event, cancel, { signal: controller.signal, passive: true });
  }
  document.fonts.ready.then(() => {
    if (!controller.signal.aborted) {
      restore(true, saved);
      cancel();
    }
  });
  return cancel;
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
  const pending = useRef<number | undefined>(undefined);

  function save() {
    window.clearTimeout(pending.current);
    pending.current = undefined;
    if (showing.current === location.pathname) remember();
  }

  async function navigate(url: URL, push: boolean, random = false) {
    const id = ++request.current;
    try {
      if (random) url.pathname = await randomArticle(pagePath(location.pathname));
      if (id !== request.current) return;
      const next = url.pathname === missingPath.current ? initial : await getPage(pagePath(url.pathname));
      if (id !== request.current) return;
      if (push) {
        save();
        history.pushState(null, '', url);
      }
      setPage(next);
    } catch {
      if (id === request.current) location.assign(url.href);
    }
  }

  useLayoutEffect(() => {
    if (page.kind === 'missing') missingPath.current = location.pathname;
    const first = !showing.current;
    if (!first) {
      updateMetadata(page);
      document.querySelector('main')?.focus({ preventScroll: true });
    }
    showing.current = location.pathname;
    if (first) return firstPosition();
    restore();
  }, [page]);

  useEffect(() => {
    const pop = () => {
      window.clearTimeout(pending.current);
      pending.current = undefined;
      if (showing.current !== location.pathname) void navigate(new URL(location.href), false);
      else {
        ++request.current;
        restore();
      }
    };
    const hash = () => {
      if (showing.current === location.pathname) restore();
    };
    // 스크롤 중에는 기록 API를 매 프레임 호출하지 않는다. 멈추거나 떠날 때는 바로 저장한다.
    const scroll = () => { pending.current ??= window.setTimeout(save, 250); };
    const toggle = (e: Event) => {
      if (e.target instanceof HTMLDetailsElement) save();
    };
    window.addEventListener('scroll', scroll);
    window.addEventListener('scrollend', save);
    window.addEventListener('pagehide', save);
    document.addEventListener('toggle', toggle, true);
    window.addEventListener('popstate', pop);
    window.addEventListener('hashchange', hash);
    return () => {
      window.clearTimeout(hover.current);
      window.clearTimeout(pending.current);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('scrollend', save);
      window.removeEventListener('pagehide', save);
      document.removeEventListener('toggle', toggle, true);
      window.removeEventListener('popstate', pop);
      window.removeEventListener('hashchange', hash);
    };
  }, []);

  function onClick(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0) return;
    const link = localAnchor(event.target);
    if (!link) return;
    const random = link.hasAttribute('data-random');
    if (!random && pagePath(link.pathname) === pagePath(location.pathname)) {
      if (!link.hash) {
        followInApp(event, () => {
          ++request.current;
          if (location.href !== link.href) {
            save();
            history.pushState(null, '', link.href);
          }
          showing.current = location.pathname;
          window.scrollTo(0, 0);
        });
        return;
      }
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        ++request.current;
        save();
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
