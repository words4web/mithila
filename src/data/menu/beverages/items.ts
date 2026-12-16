import type { MenuItem } from '@/types/menu';
import { MENU_ITEMS } from '@/data/menu/all/items';

const BEVERAGE_IDS = new Set([
  'sweet-lassi',
  'mango-lassi',
  'masala-lassi',
  'masala-chai',
  'american-coffee',
  'cola',
  'ginger-ale',
  'orange-juice',
  'mango-juice',
  'tajmahal-beer',
  'maharaja-beer',
  'kingfisher-strong',
  'kingfisher-premium',
  'dsp-black-whisky',
  'signature-rare-aged',
  'black-dog-centenary',
  'black-dog-triple-gold',
  'antiquity-whisky',
  'mcdowells-whisky',
  'royal-challengers',
  'white-mischief-vodka',
  'mcdowells-rum',
  'red-wine',
  'white-wine',
]);

export const BEVERAGE_ITEMS: MenuItem[] = MENU_ITEMS.filter((item) =>
  BEVERAGE_IDS.has(item.id),
);
