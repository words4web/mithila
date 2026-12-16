"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { NextIntlClientProvider } from "next-intl";
import { STORAGE_KEYS } from "@/constants/keys";
import type { LanguageContextValue, Locale } from "@/types/i18n";
import enMessages from "@/messages/en.json";
import jaMessages from "@/messages/ja.json";
import hiMessages from "@/messages/hi.json";

const MESSAGES: Record<Locale, typeof enMessages> = {
  en: enMessages,
  ja: jaMessages,
  hi: hiMessages,
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const path = window.location.pathname;
      const pathLocale: Locale | null =
        path === "/en" || path.startsWith("/en/")
          ? "en"
          : path === "/ja" || path.startsWith("/ja/")
            ? "ja"
            : path === "/hi" || path.startsWith("/hi/")
              ? "hi"
              : null;
      const saved = localStorage.getItem(
        STORAGE_KEYS.LANGUAGE,
      ) as Locale | null;
      const initial =
        pathLocale ??
        (saved && (saved === "en" || saved === "ja" || saved === "hi")
          ? saved
          : "en");
      if (initial !== "en") {
        queueMicrotask(() => setLocaleState(initial));
        document.documentElement.lang = initial;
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
      const { pathname, search, hash } = window.location;
      const basePath = pathname.replace(/^\/(en|ja|hi)(?=\/|$)/, "") || "/";
      const nextPath = `/${next}${basePath === "/" ? "" : basePath}`;
      window.history.replaceState({}, "", `${nextPath}${search}${hash}`);
    } catch {
      // Ignore URL errors
    }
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
        timeZone="Asia/Tokyo">
        <div className={hydrated ? "opacity-100" : "opacity-0"}>{children}</div>
      </NextIntlClientProvider>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
