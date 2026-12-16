export type Locale = 'en' | 'ja' | 'hi';

export interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
}
