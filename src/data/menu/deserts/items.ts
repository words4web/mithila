import type { MenuItem } from '@/types/menu';
import { MENU_ITEMS } from '@/data/menu/all/items';

const DESERT_IDS = new Set([
  'basmati-rice-kheer',
  'sabudana-kheer',
  'payasam-kheer',
  'gulab-jamun',
  'rasgulla',
  'rasmalai',
  'kesar-kulfi',
]);

export const DESERT_ITEMS: MenuItem[] = MENU_ITEMS.filter((item) =>
  DESERT_IDS.has(item.id),
);
