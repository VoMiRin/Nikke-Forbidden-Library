export type Category = string;
export type Link = { title: string; path: string };
export type Listing = Link & { updated: string; aliases?: string[] };
export type Recent = { version: number; revision: string; fixtures: boolean; items: Listing[]; explore?: boolean };
export type GroupSummary = { key: Category; count: number };
export type Group = GroupSummary & { items: Listing[] };
export type SearchDocument = Link & { category: Category; aliases: string[]; sections: [string, string][] };
export type SearchResult = Link & { category: Category; alias?: string; section?: string; exact: boolean };

export type Part = { text: string; path?: string };
export type Section = {
  title: string;
  number: string;
  paragraphs: {
    number: number;
    interpretation: boolean;
    parts: Part[];
    citation: number;
  }[];
  children: Section[];
};
export type Source = {
  title: string;
  url: string;
  ranges: [number, number][];
  excerpt?: string;
  option?: string;
};
export type InfoRow = {
  label: string;
  items: { parts: Part[]; notes: string[]; citation?: number }[];
};

type Base = Link & { version: number; revision: string };
export type InlineRef = { from: number; to: number; source: Source };
export type Entry = {
  id?: string;
  title: string; label?: string; change?: string; path?: string;
  appearance?: '직접 등장' | '원격' | '작성자' | '언급만';
  when?: {
    history: number | null; release: string | null; source: 'event' | 'participant' | 'reported' | 'temporary';
    recurring: boolean;
  };
  lines: { text: string; note?: string; citation: number; refs?: InlineRef[]; event?: boolean }[];
};
export type RecordGroup = {
  id: string; title: string; subtitle: string; path?: string; date?: string;
  titleRefs?: InlineRef[];
  filters?: string[]; featured?: boolean; history?: number; records: Entry[];
};
export type ExploreTab = {
  id: 'timeline' | 'relations' | 'hooks' | 'notes'; title: string; groups: RecordGroup[];
};
export type ExploreData = { tabs: ExploreTab[]; profile: { label: string; parts: Part[]; affiliation?: boolean }[] };
export type Article = Base & {
  kind: 'article';
  category: Category;
  updated: string;
  infobox: InfoRow[];
  sections: Section[];
  evidence: Source[][];
  related: Link[];
  explore?: ExploreData;
};
export type Page = Article
  | (Base & { kind: 'home'; groups: GroupSummary[] })
  | (Base & { kind: 'directory'; groups: Group[] })
  | (Base & { kind: 'category'; group: Group })
  | (Base & { kind: 'missing' });
