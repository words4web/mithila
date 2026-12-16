'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { STORAGE_KEYS } from '@/constants/keys';
import type { LanguageContextValue, Locale } from '@/types/i18n';
import enMessages from '@/messages/en.json';
import jaMessages from '@/messages/ja.json';
import hiMessages from '@/messages/hi.json';

const MESSAGES: Record<Locale, typeof enMessages> = {
  en: enMessages,
  ja: jaMessages,
  hi: hiMessages,
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE) as Locale | null;
      if (saved && (saved === 'en' || saved === 'ja' || saved === 'hi')) {
        queueMicrotask(() => setLocaleState(saved));
        document.documentElement.lang = saved;
      }
    } catch {
      // Ignore storage errors
    } finally {
      queueMicrotask(() => setHydrated(true));
    }
  }, []);

  function setLocale(next: Locale) {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, next);
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      <NextIntlClientProvider
        locale={locale}
        messages={MESSAGES[locale]}
        timeZone="Asia/Tokyo"
      >
        <div className={hydrated ? 'opacity-100' : 'opacity-0'}>
          {children}
        </div>
      </NextIntlClientProvider>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
