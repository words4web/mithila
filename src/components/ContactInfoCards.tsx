'use client';

import { Mail, MapPin, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RESTAURANT_INFO } from '@/data/restaurant';

export function ContactInfoCards() {
  const t = useTranslations('contact');

  return (
    <>
      <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
            <Mail className="h-4 w-4" />
            <span>{t('bookingEmail')}</span>
          </div>
          <p className="mt-2 break-all text-sm text-slate-700">
            {RESTAURANT_INFO.email}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
            <Phone className="h-4 w-4" />
            <span>{t('phone')}</span>
          </div>
          <p className="mt-2 text-sm text-slate-700">{RESTAURANT_INFO.phone}</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
            <MapPin className="h-4 w-4" />
            <span>{t('address')}</span>
          </div>
          <p className="mt-2 text-sm text-slate-700">
            {RESTAURANT_INFO.address}
          </p>
        </div>
      </div>
    </>
  );
}
