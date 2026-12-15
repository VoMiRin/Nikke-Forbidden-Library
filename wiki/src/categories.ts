import { SCRIPT_CATEGORIES } from '../../lib/archiveMenu';
import { TOPICS } from './pages.mjs';

export const excludedStories = new Set(['blabla']);
const categories = SCRIPT_CATEGORIES.filter(({ key }) => !excludedStories.has(key));
export const STORIES = Object.fromEntries(categories.map(category => [category.key, category]));
export const CATEGORIES: Record<string, string> = {
  ...Object.fromEntries(categories.map(({ key, name }) => [key, name])),
  ...TOPICS,
};
