import { ROUTES } from '@/constants/routes';
import type { BottomTabItem, NavLinkItem } from '@/types/ui';

export const NAV_LINKS: NavLinkItem[] = [
  { href: ROUTES.HOME, label: 'Home' },
  { href: ROUTES.ABOUT, label: 'About' },
  { href: ROUTES.MENU, label: 'Menu' },
  { href: ROUTES.CONTACT, label: 'Contact' },
];

export const BOTTOM_TABS: BottomTabItem[] = [
  { href: ROUTES.HOME, label: 'Home', icon: 'home' },
  { href: ROUTES.MENU, label: 'Menu', icon: 'menu' },
  { href: ROUTES.TAKEAWAY, label: 'Order', icon: 'order', isCart: true },
  { href: ROUTES.BOOKING, label: 'Book', icon: 'book' },
];
