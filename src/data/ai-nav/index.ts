import { chat } from './chat';
import { image } from './image';
import { video } from './video';
import { coding } from './coding';
import { audio } from './audio';
import { search } from './search';
import { writing } from './writing';
import { agents } from './agents';
import { devPlatforms } from './dev-platforms';
import { localModels } from './local-models';
import type { NavCategory } from './types';

export type { NavCategory, NavSite } from './types';

export const NAV_CATEGORIES: NavCategory[] = [
  chat,
  image,
  video,
  coding,
  audio,
  search,
  writing,
  agents,
  devPlatforms,
  localModels,
];

export const NAV_SITE_COUNT: number = NAV_CATEGORIES.reduce((n, c) => n + c.sites.length, 0);

export function findCategory(id: string): NavCategory | undefined {
  return NAV_CATEGORIES.find((c) => c.id === id);
}
