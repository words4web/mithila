import type { MenuItem } from '@/types/menu';
import { MENU_TABS } from '@/data/menu/tabs';
import { MENU_ITEMS } from '@/data/menu/all/items';
import { SPECIAL_ITEMS } from '@/data/menu/special/items';
import { LUNCH_ITEMS } from '@/data/menu/lunch/items';
import { DINNER_ITEMS } from '@/data/menu/dinner/items';
import { BEVERAGE_ITEMS } from '@/data/menu/beverages/items';
import { DESERT_ITEMS } from '@/data/menu/deserts/items';

export {
  MENU_TABS,
  MENU_ITEMS,
  SPECIAL_ITEMS,
  LUNCH_ITEMS,
  DINNER_ITEMS,
  BEVERAGE_ITEMS,
  DESERT_ITEMS,
};

export const MENU_MAP = new Map<string, MenuItem>(
  [
    ...MENU_ITEMS,
    ...SPECIAL_ITEMS,
    ...LUNCH_ITEMS,
    ...DINNER_ITEMS,
  ].map((item) => [item.id, item]),
);
