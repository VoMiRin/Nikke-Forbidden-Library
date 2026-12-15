import { useState } from 'react';
import { ArrowRightIcon, ChevronDownIcon, LinkIcon, MenuIcon } from '../../components/shared/Icons';
import { features } from './features';
import { CATEGORIES, DIRECTORY } from './pages.mjs';
import type { Article, Part, Section, Source } from './types';

// HTML을 읽는 동안 사용자가 열었거나 브라우저가 해시 때문에 연 절도 그대로 이어받는다.
function useInitialOpen(id: string, path: string, fallback: boolean) {
  const [open] = useState(() => {
    if (typeof document === 'undefined') return fallback;
    const element = document.getElementById(id);
    return element instanceof HTMLDetailsElement && element.closest('article')?.dataset.path === path
      ? element.open : fallback;
  });
  return open;
}

function FoldLabel() {
  return <span className="fold-label"><span>펼치기</span><span>접기</span></span>;
}

function ContentsList({ sections }: { sections: Section[] }) {
  return (
    <ol>
      {sections.map(({ title, number, children }) => (
        <li key={number}>
          <a href={`#s-${number}`}><span>{number}.</span> {title}</a>
          {!!children.length && <ContentsList sections={children} />}
        </li>
      ))}
    </ol>
  );
}

function Contents({ article }: { article: Article }) {
  const open = useInitialOpen('toc', article.path, true);
  const count = article.sections.reduce((total, item) => total + 1 + item.children.length, 0);
  return (
    <details id="toc" className={features.twoColumnContents && count > 8 ? 'long-toc' : undefined} open={open}>
      <summary><MenuIcon aria-hidden />목차<FoldLabel /></summary>
      <ContentsList sections={article.sections} />
    </details>
  );
}

function Text({ parts }: { parts: Part[] }) {
  return parts.map(({ text, path }, index) => path ? <a key={index} href={path}>{text}</a> : text);
}

function Citation({ number }: { number: number }) {
  return (
    <sup><a className="citation" id={`cite-${number}`} href={`#ref-${number}`}>[{number}]</a></sup>
  );
}

function InfoBox({ article }: { article: Article }) {
  return (
    <table className="infobox">
      <caption>{article.title}</caption>
      <tbody>
        {article.infobox.map(({ label, parts, notes, citation }) => (
          <tr key={citation}>
            <th scope="row">{label}</th>
            <td>
              <Text parts={parts} />
              <Citation number={citation} />
              {!!notes.length && <small>{notes.join(' · ')}</small>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function ArticleSection({ item, path }: { item: Section; path: string }) {
  const { number, title, paragraphs, children } = item;
  const id = 's-' + number;
  const open = useInitialOpen(id, path, !/(정체|복선)$/.test(title.trimEnd()));
  const Heading = number.includes('.') ? 'h3' : 'h2';
  return (
    <details className="article-section" id={id} open={open}>
      <summary>
        <Heading>
          <ChevronDownIcon aria-hidden />
          <a href="#toc" title="목차로">{number}.</a>
          <span>{title}</span>
          {features.sectionLinks && (
            <a href={'#' + id} className="section-link" title="절 링크" aria-label={title + ' 절 링크'}>
              <LinkIcon aria-hidden />
            </a>
          )}
          <FoldLabel />
        </Heading>
      </summary>
      {paragraphs.map(p => (
        <p key={p.number} id={'p-' + p.number}>
          {p.interpretation && (
            <span className="interpretation" title="여러 장면을 바탕으로 풀이한 내용입니다."
              aria-description="여러 장면을 바탕으로 풀이한 내용입니다.">해석</span>
          )}
          <Text parts={p.parts} />
          {p.citations.map(n => <Citation number={n} key={n} />)}
        </p>
      ))}
      {children.map(child => <ArticleSection key={child.number} item={child} path={path} />)}
    </details>
  );
}

function Evidence({ evidence }: { evidence: Source[][] }) {
  return (
    <section className="evidence">
      <h2>근거</h2>
      <ol>
        {evidence.map((sources, i) => (
          <li key={i} id={`ref-${i + 1}`}>
            <a href={`#cite-${i + 1}`}>[{i + 1}]</a>
            <div>
              {sources.map(({ title, ranges, url, option }, j) => (
                <div className="source" key={j}>
                  <span>{title}
                    {ranges.length > 0 && <small> · {ranges.map(([a, b]) => a === b ? a : `${a}–${b}`).join(', ')}줄</small>}
                    {option && <small> · {option}</small>}
                  </span>
                  <a href={url}>원문 보기<ArrowRightIcon aria-hidden /></a>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function JumpLinks() {
  return (
    <nav className="jump-links" aria-label="문서 이동">
      <a href="#top" title="맨 위로" aria-label="맨 위로"><ChevronDownIcon aria-hidden className="rotate-180" /></a>
      <a href="#toc" title="목차로" aria-label="목차로"><MenuIcon aria-hidden /></a>
      <a href="#bottom" title="맨 아래로" aria-label="맨 아래로"><ChevronDownIcon aria-hidden /></a>
    </nav>
  );
}

export function ArticleView({ article }: { article: Article }) {
  return (
    <article data-path={article.path}>
      <div className="article-heading">
        <h1>{article.title}</h1>
        <span>마지막 갱신 <time dateTime={article.updated}>{article.updated}</time></span>
      </div>
      <div className="category-box">
        <span>분류</span>
        <a href={DIRECTORY + '#' + article.category}>{CATEGORIES[article.category]}</a>
      </div>
      <p className="spoiler">이 문서에는 작중 이야기의 결말과 반전이 들어 있습니다.</p>
      <div className="article-guide">
        {!!article.infobox.length && <InfoBox article={article} />}
        <Contents article={article} />
      </div>
      {article.sections.map(item => <ArticleSection key={item.number} item={item} path={article.path} />)}
      <Evidence evidence={article.evidence} />
      {!!article.related.length && (
        <section className="related">
          <h2>관련 문서</h2>
          <ul>{article.related.map(({ path, title }) => <li key={path}><a href={path}>{title}</a></li>)}</ul>
        </section>
      )}
      <p className="disclaimer">이 글은 AI가 게임 대본을 바탕으로 쓰고 검토를 거친 글입니다. 틀린 곳이 있을 수 있으니 근거의 원문을 함께 확인하세요.</p>
      <JumpLinks />
    </article>
  );
}
