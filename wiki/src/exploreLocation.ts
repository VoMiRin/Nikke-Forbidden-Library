import type { ExploreTab } from './types';
import type { timelineViews, View } from './exploreResults';

export type ExploreLocation = {
  selection: string;
  query: string;
  view: View;
  filter?: string;
  byDate?: boolean;
  only?: boolean;
  mode?: 'all' | 'changes';
  reverse?: boolean;
  record?: string;
};

const names: Record<View, string> = {
  '전체': 'all', '행동·사건': 'events', '직접 등장': 'direct', '원격': 'remote', '작성자': 'author', '언급만': 'mentions',
};

export function exploreHash(state: ExploreLocation, initial: View) {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.view !== (state.query.trim() ? '전체' : initial)) params.set('view', names[state.view]);
  if (state.filter) params.set('filter', state.filter);
  if (state.byDate) params.set('sort', 'date');
  if (state.only && state.query.trim()) params.set('only', '1');
  if (state.mode) params.set('mode', state.mode);
  if (state.reverse) params.set('reverse', '1');
  if (state.record) params.set('record', state.record);
  return '#s-' + state.selection + (params.size ? '?' + params : '');
}

export function readExploreHash(hash: string, tabs: ExploreTab[], views: ReturnType<typeof timelineViews>) {
  const [target, search] = hash.replace(/^#s-/, '').split('?');
  const params = new URLSearchParams(search);
  const id = target.replace(/-affiliation$/, '');
  const tab = tabs.find(t => t.id === id.split('-')[0]) ?? tabs[0];
  // 이전 시안의 #s-timeline-4 등 순번 주소도 읽는다.
  const index = Number(id.split('-')[1]) - 1;
  const group = tab.groups[index] ?? tab.groups.find(g => g.id === id);
  const query = params.get('q') ?? '';
  const filter = target.endsWith('-affiliation') ? '소속' : params.get('filter');
  const mode = params.get('mode');
  const explicit = views.choices.find(v => names[v.name] === params.get('view'));
  const hidden = tab.id === 'timeline' && group && !group.records.some(r => r.lines.some(l => l.event));
  const state: ExploreLocation = {
    selection: group?.id ?? tab.id,
    query,
    view: explicit?.name ?? (query.trim() || hidden ? '전체' : views.initial),
    filter: filter && tab.groups.some(g => g.filters?.includes(filter)) ? filter : undefined,
    byDate: params.get('sort') === 'date',
    only: !!query.trim() && params.get('only') === '1',
    mode: mode === 'all' || mode === 'changes' ? mode : undefined,
    reverse: params.get('reverse') === '1',
    record: group?.records.find(r => r.id === params.get('record'))?.id,
  };
  return { tab, state };
}
