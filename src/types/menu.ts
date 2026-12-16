import type { Locale } from './i18n';

export type MenuCategory =
  | 'All'
  | 'Special'
  | 'Lunch'
  | 'Dinner'
  | 'Beverages'
  | 'Deserts';

export interface MenuItem {
  id: string;
  name: Record<Locale, string>;
  src: string;
  priceYen: number;
  priceFormatted: string;
}

export interface MenuTab {
  id: MenuCategory;
  label: string;
  subtitle: string;
}

export interface DishCardProps {
  item: MenuItem;
  locale: Locale;
  inCartQty: number;
  justAdded: boolean;
  addLabel: string;
  addedLabel: string;
  onAdd: (item: MenuItem) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
}
