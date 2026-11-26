export type AppLocale = 'en' | 'hi';

/** BCP 47 tags used in HTML lang and hreflang */
export const LOCALE_HTML_LANG: Record<AppLocale, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
};

export const LOCALE_HREFLANG: Record<AppLocale, string> = {
  en: 'en-IN',
  hi: 'hi-IN',
};

export interface LanguageDefinition {
  code: AppLocale;
  /** UI label in the language itself */
  nativeLabel: string;
  /** English label for screen readers / admin */
  englishLabel: string;
  enabled: boolean;
  default?: boolean;
}

/** Single source of truth for public language selector */
export const LANGUAGE_CATALOG: readonly LanguageDefinition[] = [
  {
    code: 'en',
    nativeLabel: 'English',
    englishLabel: 'English',
    enabled: true,
    default: true,
  },
  {
    code: 'hi',
    nativeLabel: 'हिन्दी',
    englishLabel: 'Hindi',
    enabled: false,
  },
] as const;

/** Preserved for data files; not exposed in UI */
export const ARCHIVED_LOCALE_FR = 'fr' as const;

export const ENABLED_LANGUAGES = LANGUAGE_CATALOG.filter((l) => l.enabled);

export const DEFAULT_LOCALE: AppLocale =
  LANGUAGE_CATALOG.find((l) => l.default)?.code ?? 'en';

export const STORAGE_KEY = 'chhoti-tokri-locale';

export const URL_LANG_PARAM = 'lang';

export function isAppLocale(value: string | null | undefined): value is AppLocale {
  return value === 'en' || value === 'hi';
}

export function isLocaleEnabled(locale: AppLocale): boolean {
  return LANGUAGE_CATALOG.some((l) => l.code === locale && l.enabled);
}

/** Respects enabled flags — disabled locales fall back to default (English). */
export function resolveActiveLocale(value: string | null | undefined): AppLocale {
  if (value === 'en' && isLocaleEnabled('en')) return 'en';
  if (value === 'hi' && isLocaleEnabled('hi')) return 'hi';
  return DEFAULT_LOCALE;
}