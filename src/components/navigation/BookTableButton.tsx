'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { ROUTES } from '@/constants/routes';

interface BookTableButtonProps {
  mobile?: boolean;
  onClick?: () => void;
}

export function BookTableButton({
  mobile = false,
  onClick,
}: BookTableButtonProps) {
  const t = useTranslations('nav');

  return (
    <Link
      href={ROUTES.BOOKING}
      onClick={onClick}
      className={`rounded-full bg-accent text-center text-sm font-bold tracking-wide text-primary shadow-sm transition-all hover:bg-accent-hover hover:shadow-md ${
        mobile ? 'mt-2 w-full px-5 py-3' : 'px-6 py-2.5 hover:scale-[1.02]'
      }`}
    >
      {t('bookTable')}
    </Link>
  );
}
