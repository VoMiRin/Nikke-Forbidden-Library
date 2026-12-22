import { createContext, Fragment, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import {
  ArrowRightIcon, BookOpenIcon, BranchIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon,
  FourPointStarIcon, MenuIcon, PuzzlePieceIcon, SearchIcon, XIcon,
} from '../../components/shared/Icons';
import { CATEGORIES } from './categories';
import { DIRECTORY, groupPath } from './pages.mjs';
import { ranges, SceneReader } from './SceneReader';
import { matchRanges, relationOverview, searchGroups, timelineViews, type View } from './exploreResults';
import { exploreHash, readExploreHash, type ExploreLocation } from './exploreLocation';
import type { Article, Entry, ExploreData, ExploreTab, InlineRef, RecordGroup, Source } from './types';
import './explore.css';

const icons = { timeline: BookOpenIcon, relations: BranchIcon, hooks: PuzzlePieceIcon, notes: FourPointStarIcon };
const Query = createContext('');
const hashValue = () => location.hash;
const empty = () => '';
function watchHash(notify: () => void) {
  window.addEventListener('explorechange', notify);
  window.addEventListener('hashchange', notify);
  window.addEventListener('popstate', notify);
  return () => {
    window.removeEventListener('explorechange', notify);
    window.removeEventListener('hashchange', notify);
    window.removeEventListener('popstate', notify);
  };
}

// 글자를 입력할 때마다 뒤로 가기 기록을 만들지 않는다. 탭과 목록 이동에는 일반 링크를 쓴다.
function replaceHash(hash: string) {
  history.replaceState(history.state, '', hash);
  window.dispatchEvent(new Event('explorechange'));
}

function Profile({ label, parts, affiliation }: ExploreData['profile'][number]) {
  const [show, setShow] = useState(false);
  const collapsible = !affiliation && parts.length > 5;
  return <div className="ex-profile"><dt>{label}</dt><dd>
    {(collapsible && !show ? parts.slice(0, 5) : parts).map(({ text, path }, i) =>
      path ? <a key={i} href={path}>{text}</a> : <span key={i}>{text}</span>)}
    {collapsible && <button onClick={() => setShow(!show)} aria-expanded={show}>
      {show ? '접기' : '+' + (parts.length - 5)}</button>}
  </dd></div>;
}

// 선은 문서의 대상과 상대의 연결만 나타낸다. 상대끼리의 관계는 추정하지 않는다.
function MapPreview({ title, groups, current }: { title: string; groups: RecordGroup[]; current: string }) {
  const points = [[101, 46], [387, 46], [80, 126], [405, 126]];
  const nodes = groups.slice(0, points.length);
  return <div className="ex-map" aria-label="주요 관계 바로가기">
    <svg viewBox="0 0 486 172" aria-hidden="true">
      <defs>
        <pattern id="ex-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.85" fill="currentColor" opacity=".28" />
        </pattern>
        <radialGradient id="ex-halo">
          <stop stopColor="currentColor" stopOpacity=".32" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#ex-dots)" />
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="243" cy="86" r="108" opacity=".18" strokeDasharray="3 5" />
        <circle cx="243" cy="86" r="69" opacity=".15" />
        <circle cx="243" cy="86" r="49" opacity=".46" strokeDasharray="2 5" />
        <circle cx="243" cy="86" r="86" fill="url(#ex-halo)" stroke="none" />
        {nodes.map((g, i) => <path key={g.id} d={'M243 86 L' + points[i].join(' ')} opacity=".7" />)}
      </g>
    </svg>
    <span title={title}>{title}</span>
    {nodes.map((g, i) => <a key={g.id} href={'#s-' + g.id} aria-current={current === g.id || undefined}
      style={{ left: points[i][0] / 4.86 + '%', top: points[i][1] / 1.72 + '%' }}>
      <span>{g.title}</span><small>{g.records.length}</small></a>)}
  </div>;
}

function Evidence({ sources, read, compact }: { sources: Source[]; read: (source: Source) => void; compact?: boolean }) {
  return <span className="ex-sources">
    {sources.map((source, i) => {
      const lines = ' · ' + ranges(source) + (source.option ? ' · 선택지 “' + source.option + '”' : '');
      const title = source.title + lines;
      if (!source.excerpt) return <a key={i} href={source.url} target="_blank" rel="noreferrer"
        title={title} aria-label={source.title + ' 금서고에서 전체 장면 읽기'}>
        {sources.length > 1 ? source.title + ' · ' : ''}금서고에서 전체 장면 읽기 <ArrowRightIcon />
      </a>;
      return <button key={i} onClick={() => read(source)} title={title} aria-haspopup="dialog" aria-label={title + ' 근거 원문 보기'}>
        {compact ? (sources.length > 1 ? '근거 ' + (i + 1) : '근거')
          : <><BookOpenIcon /><span>{sources.length > 1 ? title : '근거 원문' + lines}</span></>}
      </button>;
    })}
  </span>;
}

type DetailProps = {
  tab: ExploreTab; group: RecordGroup; article: Article; read: (source: Source) => void;
  state: ExploreLocation; update: (patch: Partial<ExploreLocation>) => void;
};

function useHighlight(text: string) {
  const query = useContext(Query);
  const hits = query ? matchRanges(text, query) : [];
  return (start = 0, end = text.length) => {
    if (!hits.length) return text.slice(start, end);
    const parts = [];
    let offset = start;
    for (const [a, b] of hits) {
      if (b <= start || a >= end) continue;
      const from = Math.max(a, start);
      const to = Math.min(b, end);
      parts.push(text.slice(offset, from), <mark key={from}>{text.slice(from, to)}</mark>);
      offset = to;
    }
    return <>{parts}{text.slice(offset, end)}</>;
  };
}

function Highlight({ text }: { text: string }) {
  return useHighlight(text)();
}

function LinkedText({ text, refs, read }: { text: string; refs?: InlineRef[]; read: DetailProps['read'] }) {
  const highlight = useHighlight(text);
  if (!refs?.length) return highlight();
  const parts = [];
  let offset = 0;
  for (const { from, to, source } of refs) {
    parts.push(<Fragment key={'text-' + offset}>{highlight(offset, from)}</Fragment>);
    const description = source.title + ' · ' + ranges(source);
    parts.push(<a key={from} className="ex-ref" href={source.url} title={description} target="_blank" rel="noreferrer"
      aria-haspopup={source.excerpt ? 'dialog' : undefined} aria-label={description + ' 원문 보기'} onClick={event => {
        if (!source.excerpt || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        read(source);
      }}>{highlight(from, to)}</a>);
    offset = to;
  }
  return <>{parts}{highlight(offset)}</>;
}

function RecordBody({ entry, article, read, compact }: Pick<DetailProps, 'article' | 'read'> & { entry: Entry; compact?: boolean }) {
  return <div className="ex-body">
    {entry.lines.map((line, i) => {
      const sources = <Evidence sources={article.evidence[line.citation - 1]} read={read} compact={compact} />;
      return <div key={i}>
        <p>{line.note && <em>{line.note}</em>}<LinkedText text={line.text} refs={line.refs} read={read} />
          {compact && sources}</p>
        {!compact && sources}
      </div>;
    })}
    {!compact && entry.path && <a href={entry.path}>이야기 문서 <ArrowRightIcon /></a>}
  </div>;
}

function Detail({ tab, group, article, read, state, update }: DetailProps) {
  // 검색이나 유형 필터가 일부 기록만 골랐다면 그 결과를 바로 보여 준다.
  const overview = tab.id === 'relations' && tab.groups.includes(group) ? relationOverview(group.records) : undefined;
  const fullList = useRef<HTMLButtonElement>(null);
  const reverse = !!state.reverse;
  const setMode = (mode: 'all' | 'changes' | 'overview') => update({
    mode: mode === 'overview' ? undefined : mode, record: undefined, reverse: false,
  });
  const [expanded, setExpanded] = useState<boolean>();
  const hooks = tab.id === 'hooks';
  const hasAnswer = hooks && !group.filters?.includes('미해결');
  const changes = group.records.filter(r => r.change);
  const mode = state.mode === 'changes' && changes.length ? 'changes'
    : overview && !state.mode && !state.record ? 'overview' : 'all';
  const records = mode === 'changes' ? changes : group.records;
  const single = group.records.length === 1;
  const unit = tab.id === 'timeline' ? '장면' : '건';
  return <section className="ex-detail" aria-label={group.title + ' 상세 기록'}>
    <header>
      <div className="ex-kicker">
        <span><Highlight text={hooks ? group.filters?.[0] ?? '' : group.subtitle} /></span>
        {group.date && <time dateTime={group.date}>{hooks ? '연결 시점' : '공개일'} {group.date.replaceAll('-', '.')}</time>}
        {group.path && <a href={group.path}>{tab.id === 'timeline' ? '이야기' : '관련'} 문서 <ArrowRightIcon /></a>}
      </div>
      <h2><LinkedText text={group.title} refs={group.titleRefs} read={read} /></h2>
    </header>
    {!single && <div className="ex-actions">
      {overview && <button aria-pressed={mode === 'overview'} onClick={() => setMode('overview')}>관계 개요</button>}
      {overview || changes.length > 0
        ? <button ref={fullList} aria-pressed={mode === 'all'} onClick={() => setMode('all')}>전체 기록 {group.records.length}건</button>
        : <strong>{records.length}{unit}</strong>}
      {changes.length > 0 && <button aria-pressed={mode === 'changes'} onClick={() => setMode('changes')}>
        변화만 {changes.length}건</button>}
      {mode === 'overview' && overview ? <small>{overview.order && overview.order + ' · '}{overview.items.length}건 발췌</small> : <>
        <span />
        <button onClick={() => update({ reverse: !reverse, record: undefined })}>{reverse ? '원래 순서' : '역순 보기'}</button>
        <button onClick={() => { update({ record: undefined }); setExpanded(!expanded); }}>{expanded ? '모두 접기' : '모두 펼치기'}</button>
      </>}
    </div>}
    {mode === 'overview' && overview ? <div className="ex-overview">
      {overview.items.map(({ label, entry }, i) => <section key={i}>
        <h3><strong>{label}</strong>
          {entry.path ? <a href={entry.path}>{entry.title} <ArrowRightIcon /></a> : entry.title}
          <small>{entry.label}</small>
        </h3>
        <RecordBody entry={entry} article={article} read={read} compact />
      </section>)}
      <button onClick={() => {
        setMode('all');
        fullList.current?.focus({ preventScroll: true });
        fullList.current?.closest('.ex-detail')?.scrollTo(0, 0);
        fullList.current?.scrollIntoView({ block: 'nearest' });
      }}>전체 기록 {group.records.length}건 보기 <ChevronRightIcon /></button>
    </div> : <div className="ex-records" key={[mode, reverse, expanded].join('-')}>
      {(reverse ? [...records].reverse() : records).map((r, i) => {
        const body = hooks && !hasAnswer
          ? <div className="ex-body">
              <Evidence sources={article.evidence[r.lines[0].citation - 1]} read={read} />
              {r.path && <a href={r.path}>이야기 문서 <ArrowRightIcon /></a>}
            </div>
          : <RecordBody entry={r} article={article} read={read} />;
        const heading = <>{r.change && <b>{r.change}</b>}<strong><Highlight text={r.title} /></strong>
          {r.label && <small><Highlight text={r.label} /></small>}</>;
        if (single && !hasAnswer) return <div className="ex-single" key={i}>
          {r.title !== group.title && <h3>{heading}</h3>}{body}
        </div>;
        return <details key={i} data-record={r.id} open={expanded ?? (!hasAnswer && (state.record ? state.record === r.id : i === 0))}>
          <summary onClick={e => {
            if (hooks || (e.target as Element).closest('a')) return;
            e.preventDefault();
            const parent = e.currentTarget.closest('details')!;
            parent.open = !parent.open;
            update({ record: parent.open ? r.id : undefined });
          }}>
            {hasAnswer ? <><span className="ex-reveal">해석과 근거 보기</span><span className="ex-hide">해석 접기</span></>
              : <><span className="ex-index">{String((reverse ? records.length - i : i + 1)).padStart(2, '0')}</span>{heading}</>}
            <ChevronDownIcon />
            {tab.id === 'relations' && <span className="ex-snippet">
              <LinkedText text={r.lines[0].text} refs={r.lines[0].refs} read={read} />
            </span>}
          </summary>
          {body}
        </details>;
      })}
    </div>}
    {hasAnswer && <div className="ex-origin">
      <strong>연결된 장면</strong>
      {article.evidence[group.records[0].lines[0].citation - 1].map((source, i) =>
        source.excerpt ? <button key={i} aria-haspopup="dialog" onClick={() => read(source)}>
          {source.title} · {ranges(source)}<ChevronRightIcon />
        </button> : <a key={i} href={source.url} target="_blank" rel="noreferrer">
          {source.title} · 금서고에서 전체 장면 읽기 <ArrowRightIcon />
        </a>)}
    </div>}
  </section>;
}

type BrowseProps = Omit<DetailProps, 'group' | 'update'> & {
  results: RecordGroup[]; views: ReturnType<typeof timelineViews>;
};

function Browse({ article, tab, state, read, results, views }: BrowseProps) {
  const { selection, filter, byDate, view } = state;
  const query = state.query.trim();
  const [mobileList, setMobileList] = useState(!!query && selection === tab.id);
  const list = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const choices = useMemo(() => [...new Set(tab.groups.flatMap(g => g.filters ?? []))], [tab]);
  const groups = useMemo(() => {
    let groups = results;
    if (filter) {
      groups = groups.filter(g => g.filters?.includes(filter));
      if (tab.id === 'relations') groups = groups.map(g => ({
        ...g, subtitle: filter, records: g.records.filter(r => r.label === filter),
      })).filter(g => g.records.length);
    }
    return byDate ? [...groups].sort((a, b) => (a.date ?? '9999').localeCompare(b.date ?? '9999')) : groups;
  }, [tab, results, filter, byDate]);
  const featured = !filter && !query && !byDate ? groups.find(g => g.featured) : undefined;
  const selected = groups.find(item => item.id === selection) ?? featured ?? groups[0];
  const index = groups.indexOf(selected);
  const timeline = tab.id === 'timeline';
  const canSort = timeline && tab.groups.some(g => g.history != null);
  const browse = { ...state, mode: undefined, reverse: false, record: undefined };
  const href = (item: RecordGroup) => exploreHash({ ...browse, selection: item.id }, views.initial);
  const updateFilter = (patch: Partial<ExploreLocation>) => {
    replaceHash(exploreHash({ ...browse, selection: tab.id, ...patch }, views.initial));
    setMobileList(true);
  };

  useEffect(() => {
    const el = list.current;
    const item = el?.querySelector<HTMLElement>('[aria-current]');
    if (!el || !item) return;
    if (item.offsetTop < el.scrollTop || item.offsetTop + item.offsetHeight > el.scrollTop + el.clientHeight) {
      el.scrollTop = item.offsetTop - el.clientHeight / 3;
    }
  }, [selected, mobileList]);

  // 데스크톱은 상세 패널만 이동하고 모바일은 목록을 닫은 뒤 일치 위치로 이동한다.
  useLayoutEffect(() => {
    const detail = right.current?.querySelector<HTMLElement>('.ex-detail');
    if (!detail) return;
    const opened = detail.querySelector<HTMLElement>('details[open]');
    const target = state.record ? opened?.querySelector<HTMLElement>('.ex-body mark') ?? opened?.querySelector('summary')
      : query && !detail.querySelector('header mark') ? detail.querySelector<HTMLElement>('.ex-body mark') : null;
    if (!target || !target.getClientRects().length) return;
    const box = detail.getBoundingClientRect();
    const hit = target.getBoundingClientRect();
    if (detail.scrollHeight > detail.clientHeight) {
      if (hit.top < box.top || hit.bottom > box.bottom) detail.scrollTop += hit.top - box.top - 52;
    } else if (!mobileList && !document.activeElement?.closest('.ex-search')
      && (hit.top < 95 || hit.top > window.innerHeight - 70)) {
      target.scrollIntoView({ block: 'center' });
    }
  }, [selected?.id, query, view, filter, state.only, state.record, mobileList]);

  const clear = () => replaceHash('#s-' + tab.id);
  return <div className={'ex-browse' + (mobileList ? ' show-list' : '')}>
    <section className="ex-pick" aria-label={tab.title + ' 목록'}>
      <div className="ex-tools">
        {timeline && views.choices.length > 1 && <select className="ex-view" aria-label="행적 범위" value={view}
          onChange={e => updateFilter({ view: e.target.value as View })}>
          {views.choices.map(({ name, count }) => <option key={name} value={name}>{name}{!query && ' · ' + count + '장면'}</option>)}
        </select>}
        <div className="ex-filters">
          {choices.length > 1 && <select aria-label={tab.title + ' 분류'} value={filter ?? ''}
            onChange={e => updateFilter({ filter: e.target.value })}>
            <option value="">전체 {tab.id === 'relations' ? '유형' : '분류'}</option>
            {choices.map(item => <option key={item}>{item}</option>)}
          </select>}
          {canSort && <select aria-label="정렬" value={byDate ? 'date' : 'history'}
            onChange={e => updateFilter({ byDate: e.target.value === 'date' })}>
            <option value="history">연표순</option><option value="date">공개순</option>
          </select>}
          <span>{groups.length}{timeline && tab.title !== '장면' ? '편' : '개'}</span>
        </div>
      </div>
      <button className="ex-mobile-toggle" onClick={() => setMobileList(!mobileList)} aria-expanded={mobileList}>
        <MenuIcon />{tab.title} 목록 {mobileList ? '접기' : '보기'}<ChevronDownIcon />
      </button>
      <div className={'ex-items ' + tab.id} ref={list}>
        {groups.map(item => <a key={item.id} href={href(item)}
          aria-current={item === selected ? 'true' : undefined} onClick={() => setMobileList(false)}>
          <span><strong><Highlight text={item.title} /></strong>{item.subtitle && <small><Highlight text={item.subtitle} />
            {canSort && ' · ' + (item.history == null && !byDate ? '연표 미정' : item.date ? '공개 ' + item.date.slice(0, 4) : '공개일 미상')}
          </small>}</span>
          {tab.id === 'hooks' ? <small className={item.filters?.includes('미해결') ? 'pending' : 'linked'}><Highlight text={item.filters?.[0] ?? ''} /></small>
            : tab.title !== '장면' && <small>{item.records.length}{timeline ? '장면' : '건'}</small>}
        </a>)}
      </div>
    </section>
    {selected ? <div ref={right} className="ex-right" key={[selected.id, query, filter, view, state.only].join(':')}>
      <Detail article={article} tab={tab} group={selected} read={read} state={state}
        update={patch => replaceHash(exploreHash({ ...state, selection: selected.id, ...patch }, views.initial))} />
      <nav className="ex-step" aria-label="목록 이동">
        {groups[index - 1] && <a href={href(groups[index - 1])}><ChevronLeftIcon />이전</a>}
        <span>{index + 1} / {groups.length}</span>
        {groups[index + 1] && <a href={href(groups[index + 1])}>다음<ChevronRightIcon /></a>}
      </nav>
    </div> : <div className="ex-none">{tab.title}에 일치하는 기록이 없습니다.<button onClick={clear}>검색과 분류 초기화</button></div>}
  </div>;
}

export function Explorer({ article, data }: { article: Article; data: ExploreData }) {
  const hash = useSyncExternalStore(watchHash, hashValue, empty);
  const [source, setSource] = useState<Source>();
  const relations = data.tabs.find(t => t.id === 'relations');
  const views = useMemo(() => timelineViews(data.tabs.find(t => t.id === 'timeline')), [data]);
  const { tab, state } = useMemo(() => readExploreHash(hash, data.tabs, views), [hash, data, views]);
  const { selection, query, view, only, byDate } = state;
  const q = query.trim();
  const search = (text: string) => {
    replaceHash(exploreHash({
      selection: tab.id, query: text, only, byDate, filter: q && text.trim() ? state.filter : undefined,
      view: !text.trim() ? views.initial : q ? view : '전체',
    }, views.initial));
  };
  const results = useMemo(() => new Map(data.tabs.map(t => [t.id, searchGroups(t, q, view, only)])), [data, q, view, only]);
  return <article className="ex" data-path={article.path}>
    <header className="ex-cover">
      <div className="ex-id">
        <div className="ex-crumb"><a href={DIRECTORY}>문서 목록</a><ChevronRightIcon />
          <a href={groupPath(article.category)}>{CATEGORIES[article.category]}</a>
          <span>결말 포함</span>
        </div>
        <h1>{article.title}</h1>
        <dl>{data.profile.map(row => <Profile key={row.label} {...row} />)}</dl>
      </div>
      {relations && relations.groups.length >= 2 && <MapPreview groups={relations.groups} title={article.title} current={selection} />}
    </header>
    <nav className="ex-tabs" aria-label="기록 유형">
      {data.tabs.map(t => {
        const Icon = icons[t.id];
        return <a key={t.id} href={exploreHash({ selection: t.id, query, only, view, byDate }, views.initial)}
          aria-current={tab === t ? 'page' : undefined}>
          <Icon />{t.title}<small>{results.get(t.id)!.length}</small>
        </a>;
      })}
      <div className="ex-search" role="search" aria-label="문서 내 검색">
        {q && tab.id !== 'hooks' && <label className="ex-only">
          <input type="checkbox" checked={!!only} onChange={e => replaceHash(exploreHash({
            selection, query, view, byDate, filter: state.filter, only: e.target.checked,
          }, views.initial))} />본문 일치만
        </label>}
        <div className="ex-query">
          <SearchIcon /><input placeholder="이 문서 전체 검색" aria-label="이 문서 전체 검색"
            value={query} onChange={e => search(e.target.value)} onKeyDown={e => {
              if (e.key === 'Escape' && !e.nativeEvent.isComposing) search('');
            }} />
          {query && <button onClick={() => search('')} aria-label="검색 지우기"><XIcon /></button>}
        </div>
      </div>
    </nav>
    <Query.Provider value={q}>
      <Browse key={tab.id + !!q} tab={tab} article={article} read={setSource}
        results={results.get(tab.id)!} views={views} state={state} />
    </Query.Provider>
    <footer>게임 대본에서 자동으로 정리한 기록입니다. 해석과 시점은 원문을 함께 확인하세요.</footer>
    {source && <SceneReader source={source} close={() => setSource(undefined)} />}
  </article>;
}
