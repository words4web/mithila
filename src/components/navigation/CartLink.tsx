'use client';

import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ROUTES } from '@/constants/routes';
import { useCart } from '../CartContext';

export function CartLink() {
  const { totalItems } = useCart();
  const t = useTranslations('nav');

  return (
    <Link
      href={ROUTES.TAKEAWAY}
      aria-label="Takeaway Cart"
      className="relative inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm font-medium text-white/90 transition-all hover:border-accent/50 hover:bg-white/10 hover:text-accent"
    >
      <ShoppingBag className="h-4 w-4" />
      <span className="hidden sm:inline">{t('order')}</span>
      {totalItems > 0 && (
        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-[11px] font-bold text-primary">
          {totalItems}
        </span>
      )}
    </Link>
  );
}
