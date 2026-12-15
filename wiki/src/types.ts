export type Category = string;
export type Link = { title: string; path: string };
export type Listing = Link & { updated: string; aliases?: string[] };
export type Recent = { version: number; revision: string; fixtures: boolean; items: Listing[] };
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
  option?: string;
};
export type InfoRow = {
  label: string;
  items: { parts: Part[]; notes: string[]; citation?: number }[];
};

type Base = Link & { version: number; revision: string };
export type Article = Base & {
  kind: 'article';
  category: Category;
  updated: string;
  infobox: InfoRow[];
  sections: Section[];
  evidence: Source[][];
  related: Link[];
};
export type Page = Article
  | (Base & { kind: 'home'; groups: GroupSummary[] })
  | (Base & { kind: 'directory'; groups: Group[] })
  | (Base & { kind: 'category'; group: Group })
  | (Base & { kind: 'missing' });
