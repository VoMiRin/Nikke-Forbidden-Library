import type { Entry, ExploreTab, RecordGroup } from './types';

export type View = '전체' | '행동·사건' | NonNullable<Entry['appearance']>;

export function timelineViews(tab?: ExploreTab) {
  const counts = new Map<View, number>();
  for (const group of tab?.groups ?? []) for (const r of group.records) {
    if (!r.appearance) continue;
    counts.set('전체', (counts.get('전체') ?? 0) + 1);
    counts.set(r.appearance, (counts.get(r.appearance) ?? 0) + 1);
    if (r.lines.some(l => l.event)) counts.set('행동·사건', (counts.get('행동·사건') ?? 0) + 1);
  }
  const names: View[] = ['전체', '행동·사건', '직접 등장', '원격', '작성자', '언급만'];
  const initial: View = tab?.title === '행적' && counts.has('행동·사건') ? '행동·사건' : '전체';
  return { initial, choices: names.filter(name => counts.has(name)).map(name => ({ name, count: counts.get(name) })) };
}

const normal = (s: string) => s.toLowerCase().replace(/\s/g, '');

// 검색과 같은 공백·대소문자 규칙을 적용하되 링크에 쓰인 원문 위치를 유지한다.
export function matchRanges(text: string, query: string) {
  const q = normal(query);
  const ranges: [number, number][] = [];
  const haystack = normal(text);
  if (!q || !haystack.includes(q)) return ranges;
  const offsets: number[] = [];
  for (let i = 0; i < text.length; i++) {
    if (/\s/.test(text[i])) continue;
    for (let n = text[i].toLowerCase().length; n > 0; n--) offsets.push(i);
  }
  for (let i = haystack.indexOf(q); i >= 0; i = haystack.indexOf(q, i + q.length)) {
    ranges.push([offsets[i], offsets[i + q.length - 1] + 1]);
  }
  return ranges;
}

// 검색 결과 수와 상세 목록은 같은 기준으로 계산한다. 접힌 복선 답변은 검색으로 노출하지 않는다.
export function searchGroups(tab: ExploreTab, query: string, view: View, only = false): RecordGroup[] {
  const q = normal(query);
  const timeline = tab.id === 'timeline' && view !== '전체';
  if (!q && !timeline) return tab.groups;
  const results: RecordGroup[] = [];
  for (const group of tab.groups) {
    let records = group.records;
    if (timeline) {
      if (view === '행동·사건') {
        records = records.flatMap(entry => {
          const lines = entry.lines.filter(l => l.event);
          return lines.length ? [{ ...entry, lines }] : [];
        });
      } else {
        records = records.filter(entry => entry.appearance === view);
      }
    }
    if (q && only && tab.id !== 'hooks') {
      records = records.flatMap(entry => {
        const lines = entry.lines.filter(l => normal(l.text).includes(q));
        return lines.length ? [{ ...entry, lines }] : [];
      });
    } else if (q && !normal(group.title).includes(q) && (tab.id === 'relations' || !normal(group.subtitle).includes(q))) {
      if (tab.id === 'hooks') {
        if (!group.filters?.some(f => normal(f).includes(q))) continue;
      } else {
        records = records.filter(entry => normal(entry.title).includes(q) || normal(entry.label ?? '').includes(q)
          || entry.lines.some(l => normal(l.text).includes(q)));
      }
    }
    if (records.length) results.push(records === group.records ? group : { ...group, records });
  }
  return results;
}

function importantChanges(ordered: Entry[]) {
  // 직접적인 변화와 재해석을 먼저 고르고, 같은 이야기보다 서로 다른 시점을 우선한다.
  const rank = (r: Entry) => r.change === '바뀜' ? 2 : r.change === '다시 풀이' ? 1 : 0;
  const candidates = ordered.slice(1, -1).filter(r => r.change);
  if (candidates.length <= 2) return candidates;
  const best = (a: Entry, b: Entry) => rank(b) - rank(a)
    || Number(b.when?.source === 'event') - Number(a.when?.source === 'event')
    || Number(!!b.when?.recurring) - Number(!!a.when?.recurring);
  const first = candidates.sort(best)[0];
  const rest = candidates.slice(1).reverse();
  const second = rest.sort((a, b) => rank(b) - rank(a)
    || Number(b.title !== first.title) - Number(a.title !== first.title) || best(a, b))[0];
  return ordered.filter(r => r === first || r === second);
}

// 연표 미정인 기록이 목록 끝에 모여도 이를 최근의 관계로 해석하지 않는다.
export function relationOverview(records: Entry[]) {
  if (records.length < 3) return;
  const eligible = records.filter(r => r.when && r.when.source !== 'reported' && r.when.source !== 'temporary');
  // 원본은 연표순이다. 공개순으로 대체할 때만 사본을 다시 정렬한다.
  const history = eligible.filter(r => r.when?.history != null);
  const released = eligible.filter(r => r.when?.release)
    .sort((a, b) => (a.when?.release ?? '').localeCompare(b.when?.release ?? ''));
  const dated = history[0]?.when?.history !== history.at(-1)?.when?.history;
  const published = released[0]?.when?.release !== released.at(-1)?.when?.release;
  const ordered = dated ? history : published ? released : eligible;
  if (ordered.length < 2) return;
  const sample = importantChanges(ordered);
  return {
    order: dated ? '연표순' : published ? '공개순' : undefined,
    items: [
      { label: dated || published ? '첫 기록' : '관련 기록', entry: ordered[0] },
      ...sample.map(entry => ({ label: entry.change === '바뀜' ? '변화' : entry.change, entry })),
      { label: dated || published ? '최근 기록' : '관련 기록', entry: ordered[ordered.length - 1] },
    ],
  };
}
