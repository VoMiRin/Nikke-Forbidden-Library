import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRightIcon, XIcon } from '../../components/shared/Icons';
import type { Source } from './types';

export function Sources({ sources }: { sources: Source[] }) {
  return sources.map(({ title, ranges, url, option }, i) => (
    <span className="source" key={i}>
      <a href={url} title="원문 보기">{title}<ArrowRightIcon aria-hidden /></a>
      {!!ranges.length && <small> · {ranges.map(([a, b], j) => (
        <span className="whitespace-nowrap" key={j}>
          {a === b ? a : `${a}–${b}`}{j === ranges.length - 1 ? '줄' : ', '}
        </span>
      ))}</small>}
      {option && <small> · {option}</small>}
    </span>
  ));
}

type Preview = { number: number; anchor: HTMLAnchorElement; sheet: boolean };
const Context = createContext<{
  current: Preview | null;
  show: (preview: Preview) => void;
  close: (returnFocus?: boolean) => void;
  sources: Source[][];
} | null>(null);

function PreviewContent({ number }: { number: number }) {
  const { close, sources } = useContext(Context)!;
  return (
    <>
      <span className="preview-title">근거 [{number}]
        <button type="button" aria-label="닫기" onClick={() => close(true)}><XIcon aria-hidden /></button>
      </span>
      <span className="preview-sources"><Sources sources={sources[number - 1]} /></span>
      <a className="preview-more" href={`#ref-${number}`} onClick={() => close()}>근거 목록으로<ArrowRightIcon aria-hidden /></a>
    </>
  );
}

function Sheet({ number }: { number: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { close } = useContext(Context)!;
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog ref={dialog} aria-label={`근거 [${number}]`} className="preview sheet"
      onClick={e => { if (e.target === e.currentTarget) close(true); }}
      onCancel={e => { e.preventDefault(); close(true); }}>
      <PreviewContent number={number} />
    </dialog>
  );
}

function Popup({ preview }: { preview: Preview }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { number, anchor } = preview;
  const { close } = useContext(Context)!;
  useLayoutEffect(() => {
    const box = ref.current!;
    const top = document.querySelector('.wiki-bar')!.getBoundingClientRect().bottom + 8;
    function place() {
      const rect = anchor.getBoundingClientRect();
      if (rect.bottom < top || rect.top > innerHeight) return close();
      const below = innerHeight - rect.bottom;
      const above = rect.top - top;
      box.style.maxHeight = Math.max(100, Math.max(above, below) - 18) + 'px';
      const left = Math.min(rect.left - 26, document.documentElement.clientWidth - box.offsetWidth - 12);
      box.style.left = Math.max(12, left) + 'px';
      box.style.top = (below >= box.offsetHeight + 18 || below >= above
        ? rect.bottom + 7 : rect.top - box.offsetHeight - 7) + 'px';
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') close(box.contains(document.activeElement));
    }
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place);
    window.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
      window.removeEventListener('keydown', escape);
    };
  }, [anchor, close]);
  return (
    <span ref={ref} className="preview popup" role="dialog" aria-label={`근거 [${number}]`}>
      <PreviewContent number={number} />
    </span>
  );
}

export function Citations({ sources, children }: { sources: Source[][]; children: ReactNode }) {
  const [current, setCurrent] = useState<Preview | null>(null);
  function close(returnFocus = false) {
    if (returnFocus) current?.anchor.focus({ preventScroll: true });
    setCurrent(null);
  }
  // 마우스가 다른 번호로 옮겨 가거나 방문 기록이 바뀌면 이전 미리보기를 남기지 않는다.
  useEffect(() => {
    const clear = () => setCurrent(null);
    window.addEventListener('popstate', clear);
    return () => window.removeEventListener('popstate', clear);
  }, []);
  return (
    <Context.Provider value={{ current, show: setCurrent, close, sources }}>
      {children}
      {current?.sheet && <Sheet number={current.number} />}
    </Context.Provider>
  );
}

const prefersSheet = () => matchMedia('(max-width: 680px), (pointer: coarse)').matches;

export function Citation({ number }: { number: number }) {
  const { current, show, close } = useContext(Context)!;
  const timer = useRef<number>(undefined);
  const active = current?.number === number;
  useEffect(() => () => window.clearTimeout(timer.current), [active]);
  return (
    <span className="cite-wrap" onPointerEnter={() => window.clearTimeout(timer.current)}
      onPointerLeave={e => {
        if (active && !current.sheet && !e.currentTarget.contains(document.activeElement)) {
          timer.current = window.setTimeout(() => close(), 160);
        }
      }}
      onBlur={e => { if (active && !current.sheet && !e.currentTarget.contains(e.relatedTarget)) close(); }}>
      <sup>
        <a className="citation" id={`cite-${number}`} href={`#ref-${number}`}
          aria-haspopup="dialog" aria-expanded={active}
          onPointerEnter={e => {
            if (e.pointerType === 'mouse' && !prefersSheet()) show({ number, anchor: e.currentTarget, sheet: false });
          }}
          onFocus={e => {
            if (!active && e.currentTarget.matches(':focus-visible') && !prefersSheet()) {
              show({ number, anchor: e.currentTarget, sheet: false });
            }
          }}
          onClick={e => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            if (prefersSheet() || (e.nativeEvent as PointerEvent).pointerType === 'touch') {
              e.preventDefault();
              show({ number, anchor: e.currentTarget, sheet: true });
            } else close();
          }}>[{number}]</a>
      </sup>
      {active && !current.sheet && <Popup preview={current} />}
    </span>
  );
}
