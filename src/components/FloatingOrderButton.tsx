'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/components/CartContext';

export function FloatingOrderButton() {
  const { items } = useCart();
  const totalQty = items.reduce((sum, i) => sum + i.quantity, 0);
  const uniqueCount = items.length;
  const t = useTranslations('nav');
  const [pulsing, setPulsing] = useState(false);
  const prevQtyRef = useRef(totalQty);

  useEffect(() => {
    if (totalQty > prevQtyRef.current) {
      queueMicrotask(() => setPulsing(true));
      const id = setTimeout(() => setPulsing(false), 600);
      prevQtyRef.current = totalQty;
      return () => clearTimeout(id);
    }
    prevQtyRef.current = totalQty;
  }, [totalQty]);

  return (
    <Link
      id="floating-order-bag"
      href={ROUTES.TAKEAWAY}
      aria-label="Order Take Away"
      className={`fixed bottom-20 right-4 z-40 inline-flex items-center gap-3 rounded-full border-2 border-accent bg-primary px-5 py-3.5 text-base font-bold text-accent shadow-2xl transition-all duration-300 hover:scale-105 hover:bg-primary-light lg:bottom-6 lg:right-6 ${
        pulsing ? 'scale-110 ring-4 ring-accent/50' : 'scale-100'
      }`}
    >
      <ShoppingBag className="h-6 w-6" />
      <span>{t('order')}</span>
      {uniqueCount > 0 && (
        <span
          className={`flex h-6 min-w-6 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-extrabold text-primary transition-transform duration-300 ${
            pulsing ? 'scale-125' : 'scale-100'
          }`}
        >
          {uniqueCount}
        </span>
      )}
    </Link>
  );
}
