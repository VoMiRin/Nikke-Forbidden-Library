import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { SearchIcon, XIcon } from '../../components/shared/Icons';
import { getSearchIndex } from './data';
import { features } from './features';
import { CATEGORIES } from './categories';
import { search } from './search.mjs';

const batch = 40;
const firstBatch = { start: 0, end: batch };
const listId = 'wiki-search-results';

// 겹치는 이름 뒤에 붙인 분류는 결과 오른쪽에 한 번만 표시한다.
function resultTitle(title: string, category: string) {
  const suffix = ` (${CATEGORIES[category]})`;
  return title.endsWith(suffix) ? title.slice(0, -suffix.length) : title;
}

export function Search({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState('');
  const [index, setIndex] = useState<Awaited<ReturnType<typeof getSearchIndex>>>();
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(-1);
  const [{ start, end }, setRange] = useState(firstBatch);
  const input = useRef<HTMLInputElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pendingEnter = useRef(false);
  const previousTop = useRef<{ option: HTMLElement; offset: number }>(null);
  const results = useMemo(() => index && open ? search(index, value) : [], [index, open, value]);
  const visible = open && !!value.trim() && !!index;
  const selected = active >= 0 ? active : results[0]?.exact && !results[1]?.exact ? 0 : -1;

  function show() {
    setOpen(true);
    if (!index) {
      setFailed(false);
      getSearchIndex().then(setIndex, () => {
        pendingEnter.current = false;
        setFailed(true);
      });
    }
  }

  function close() {
    opener.current = null;
    pendingEnter.current = false;
    setOpen(false);
    setValue('');
    setActive(-1);
    setRange(firstBatch);
  }

  function dismiss() {
    const previous = opener.current ?? toggle.current;
    close();
    input.current?.blur();
    // 휴대폰의 돋보기 버튼은 검색창이 닫힌 뒤에 다시 보인다.
    requestAnimationFrame(() => previous?.focus({ preventScroll: true }));
  }

  useEffect(close, [path]);
  useLayoutEffect(() => {
    if (open) input.current?.focus({ preventScroll: true });
  }, [open]);
  useEffect(() => {
    if (!features.searchShortcut) return;
    function shortcut(event: globalThis.KeyboardEvent) {
      if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey || event.isComposing ||
          document.querySelector('dialog[open]') || (event.target instanceof Element &&
            event.target.closest('input, textarea, select, [contenteditable]'))) return;
      event.preventDefault();
      if (event.target instanceof HTMLElement) opener.current = event.target;
      setOpen(true);
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  useLayoutEffect(() => {
    // scrollIntoView는 붙어 있는 헤더 뒤의 본문까지 스크롤할 수 있다.
    const panel = list.current;
    if (!panel) return;
    const option = panel.children[active - start] as HTMLElement | undefined;
    if (!option) panel.scrollTop = 0;
    else if (option.offsetTop < panel.scrollTop) panel.scrollTop = option.offsetTop;
    else if (option.offsetTop + option.offsetHeight > panel.scrollTop + panel.clientHeight) {
      panel.scrollTop = option.offsetTop + option.offsetHeight - panel.clientHeight;
    }
  }, [active, value]);

  // 위쪽에 더 붙였을 때도 읽고 있던 결과의 위치를 유지한다.
  useLayoutEffect(() => {
    const saved = previousTop.current;
    if (list.current && saved?.option.isConnected) {
      list.current.scrollTop = saved.option.offsetTop - saved.offset;
    }
    previousTop.current = null;
  }, [start]);

  function extend(panel: HTMLDivElement) {
    if (panel.scrollTop < 100 && start > 0) {
      const option = panel.children[0] as HTMLElement;
      previousTop.current = { option, offset: option.offsetTop - panel.scrollTop };
      setRange({ start: Math.max(0, start - batch), end });
    } else if (panel.scrollTop + panel.clientHeight + 100 >= panel.scrollHeight && end < results.length) {
      setRange({ start, end: end + batch });
    }
  }

  function choose() {
    if (selected >= 0 || results.length === 1) {
      (list.current?.children[Math.max(0, selected) - start] as HTMLAnchorElement)?.click();
    }
  }

  // 첫 요청이 느릴 때 이미 누른 Enter도 처리한다. 검색어를 고치거나 닫으면 취소한다.
  useEffect(() => {
    if (index && pendingEnter.current) {
      pendingEnter.current = false;
      choose();
    }
  }, [index]);

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.nativeEvent.isComposing || event.keyCode === 229) return;
    if (event.key === 'Escape' && open) {
      event.preventDefault();
      dismiss();
    } else if (event.target !== input.current) return;
    else if (event.key === 'Enter') {
      event.preventDefault();
      if (failed) show();
      else if (!index) pendingEnter.current = true;
      else choose();
    } else if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && results.length) {
      event.preventDefault();
      const next = event.key === 'ArrowDown' ? (selected + 1) % results.length
        : selected <= 0 ? results.length - 1 : selected - 1;
      // 처음부터 ↑로 마지막 결과를 고를 때 중간 수천 행까지 만들지 않는다.
      if (next < start || next >= end) setRange({ start: Math.max(0, next - batch + 1), end: next + batch });
      setActive(next);
    }
  }

  return (
    <div className={'wiki-search' + (open ? ' is-open' : '')} role="search" onKeyDown={keyDown}
      aria-busy={open && !index && !failed}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <button ref={toggle} type="button" className="search-toggle" onClick={show}
        aria-label="문서 검색" aria-expanded={open}><SearchIcon aria-hidden /></button>
      <div className="search-field">
        <SearchIcon aria-hidden />
        <input ref={input} type="text" role="combobox" value={value} aria-label="문서 검색"
          autoComplete="off" autoCapitalize="off" spellCheck={false} placeholder="문서 검색"
          aria-autocomplete="list" aria-expanded={visible && !!results.length}
          aria-controls={visible && results.length ? listId : undefined}
          aria-activedescendant={selected >= 0 ? `result-${selected}` : undefined}
          onFocus={show} onChange={event => {
            pendingEnter.current = false;
            setValue(event.target.value);
            setActive(-1);
            setRange(firstBatch);
          }} />
        {open ? <button type="button" aria-label="닫기" onClick={dismiss}><XIcon aria-hidden /></button>
          : features.searchShortcut && <kbd aria-hidden>/</kbd>}
      </div>
      {open && failed && (
        <div className="search-panel search-status" role="alert">
          검색을 불러오지 못했습니다.
          <button type="button" onClick={() => { input.current?.focus(); show(); }}>다시 시도</button>
        </div>
      )}
      {visible && !results.length && <div className="search-panel search-status" role="status">찾는 문서가 없습니다.</div>}
      {visible && !!results.length && (
        <div ref={list} id={listId} className="search-panel" role="listbox" aria-label="문서 검색"
          onScroll={e => extend(e.currentTarget)}>
          {results.slice(start, end).map((item, i) => (
            <a key={item.path} id={`result-${start + i}`} href={item.path} role="option" tabIndex={-1}
              aria-selected={start + i === selected} aria-posinset={start + i + 1} aria-setsize={results.length}
              onClick={() => { input.current?.blur(); close(); }}>
              <span>{resultTitle(item.title, item.category)}{item.section && ` › ${item.section}`}{item.alias && <small> ({item.alias})</small>}</span>
              <small>{CATEGORIES[item.category]}</small>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
