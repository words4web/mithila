'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { NAV_LINKS } from '@/data/navigation';

interface NavLinksProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export function NavLinks({ mobile = false, onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const t = useTranslations('nav');

  return (
    <>
      {NAV_LINKS.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={
              mobile
                ? `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold tracking-wide transition-colors ${
                    active
                      ? 'bg-accent/15 text-accent'
                      : 'text-white/85 hover:bg-white/5 hover:text-white'
                  }`
                : `relative py-1 text-sm font-medium tracking-wide transition-colors ${
                    active
                      ? 'text-accent'
                      : 'text-white/80 hover:text-white'
                  }`
            }
          >
            <span>{t(link.label.toLowerCase() as 'home' | 'about' | 'menu' | 'contact')}</span>
            {!mobile && active && (
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent" />
            )}
          </Link>
        );
      })}
    </>
  );
}
