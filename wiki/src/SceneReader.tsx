import { useEffect, useRef, useState } from 'react';
import { ArrowRightIcon, BookOpenIcon, XIcon } from '../../components/shared/Icons';
import { excerptPath } from './pages.mjs';
import type { Source } from './types';

type Line = { n: number; text: string; speaker?: string; branch?: string };

function displayLine(line: Line) {
  const text = line.text.trim();
  const option = /^\[OPTION TEXT="(.*)"\]$/.exec(text);
  if (option) return '지휘관(선택) · ' + option[1];
  if (/^\[(?:SCENE[ _]|CHOICE_|OPTION_|MSG|MESSENGER_|NEXT_SUBCHAPTER_BUTTON)/.test(text) || text.includes('[ACTION]:')) return '';
  if (line.speaker && !text.startsWith(line.speaker + ':')) return line.speaker + ' · ' + text;
  return text;
}

export function ranges(source: Source) {
  return source.ranges.map(([a, b]) => a === b ? a : a + '–' + b).join(', ') + (source.ranges.length ? '줄' : '장면 전체');
}

export function SceneReader({ source, close }: { source: Source; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [lines, setLines] = useState<Line[]>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const element = dialog.current!;
    element.showModal();
    const controller = new AbortController();
    const id = source.excerpt!;
    fetch(excerptPath(id), { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error('장면 없음');
        return response.json();
      })
      .then((data: Record<string, Line[]>) => {
        const excerpt = data[id];
        if (!excerpt?.length) throw new Error('근거 없음');
        setLines(excerpt.map(line => ({ ...line, text: displayLine(line) })).filter(line => line.text));
      })
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => { controller.abort(); element.close(); };
  }, [source]);

  return (
    <dialog className="scene-reader" ref={dialog} onCancel={close}
      onClick={e => { if (e.target === e.currentTarget) close(); }} aria-label="근거 원문">
      <div className="scene-inner">
        <header>
          <div><small><BookOpenIcon />근거 원문</small><h2>{source.title}</h2></div>
          <button aria-label="원문 닫기" onClick={close}><XIcon /></button>
        </header>
        <div className="scene-lines" tabIndex={0}>
          {failed ? <p>근거를 불러오지 못했습니다. 금서고에서 전체 장면을 확인하세요.</p>
            : !lines ? <p>근거를 불러오는 중…</p> : source.ranges.map(([a, b]) => {
              const excerpt = lines.filter(line => a <= line.n && line.n <= b);
              return <section key={a}>
                <h3>{a === b ? a : a + '–' + b}줄</h3>
                {excerpt.length ? excerpt.map(line => <div key={line.n} className="marked">
                  <span>{line.n}</span><p>{line.branch && <small>갈래 · {line.branch}</small>}{line.text}</p>
                </div>) : <p>이 구간에는 표시할 대사가 없습니다.</p>}
              </section>;
            })}
        </div>
        <footer><a href={source.url} target="_blank" rel="noreferrer">금서고에서 전체 장면 읽기 <ArrowRightIcon /></a></footer>
      </div>
    </dialog>
  );
}
