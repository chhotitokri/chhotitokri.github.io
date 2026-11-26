import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {useLocation, useSearchParams} from 'react-router-dom';
import {
  DEFAULT_LOCALE,
  STORAGE_KEY,
  URL_LANG_PARAM,
  isLocaleEnabled,
  resolveActiveLocale,
  type AppLocale,
} from './languages';
import {translate} from './translate';

interface I18nContextValue {
  locale: AppLocale;
  setLocale: (locale: AppLocale, options?: {fromUser?: boolean}) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

function readStoredLocale(): AppLocale {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return resolveActiveLocale(stored);
  } catch {
    /* private mode */
  }
  return DEFAULT_LOCALE;
}

export const I18nProvider: React.FC<{children: React.ReactNode}> = ({children}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const urlLocale = searchParams.get(URL_LANG_PARAM);

  const [locale, setLocaleState] = useState<AppLocale>(() =>
    urlLocale ? resolveActiveLocale(urlLocale) : readStoredLocale(),
  );

  useEffect(() => {
    const resolved = resolveActiveLocale(urlLocale);
    if (resolved !== locale) {
      setLocaleState(resolved);
    }
    if (urlLocale && urlLocale !== resolved) {
      const params = new URLSearchParams(searchParams);
      params.delete(URL_LANG_PARAM);
      const search = params.toString();
      setSearchParams(search ? `?${search}` : '', {replace: true});
    }
    if (!isLocaleEnabled(resolved)) {
      try {
        localStorage.setItem(STORAGE_KEY, DEFAULT_LOCALE);
      } catch {
        /* ignore */
      }
    }
  }, [urlLocale, locale, searchParams, setSearchParams]);

  const setLocale = useCallback(
    (next: AppLocale, options?: {fromUser?: boolean}) => {
      if (!isLocaleEnabled(next)) return;
      setLocaleState(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }

      const params = new URLSearchParams(searchParams);
      if (next === DEFAULT_LOCALE) {
        params.delete(URL_LANG_PARAM);
      } else {
        params.set(URL_LANG_PARAM, next);
      }
      const search = params.toString();
      setSearchParams(search ? `?${search}` : '', {
        replace: !options?.fromUser,
        state: location.state,
      });
    },
    [location.state, searchParams, setSearchParams],
  );

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>) => translate(locale, key, vars),
    [locale],
  );

  const value = useMemo(() => ({locale, setLocale, t}), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return ctx;
}