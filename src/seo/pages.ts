import {JOURNAL_ARTICLES} from '../data/journal';
import {PROVISIONS} from '../data/provisions';
import type {AppLocale} from '../i18n/languages';
import {
  DEFAULT_LOCALE,
  ENABLED_LANGUAGES,
  LOCALE_HREFLANG,
  URL_LANG_PARAM,
} from '../i18n/languages';
import {getJournalArticleForLocale} from '../i18n/resolveJournal';
import {getProvisionForLocale} from '../i18n/resolveProvision';
import {translate} from '../i18n/translate';
import {SITE_NAME, SITE_URL} from './site';
import {paths} from './routes';

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  robots?: string;
  ogType?: string;
}

function clampDescription(text: string, max = 160): string {
  const plain = text.replace(/\s+/g, ' ').trim();
  if (plain.length <= max) return plain;
  return `${plain.slice(0, max - 1).trim()}…`;
}

function localizedCanonical(pathname: string, locale: AppLocale): string {
  const base = `${SITE_URL}${pathname === '/' ? '/' : pathname}`;
  if (locale === DEFAULT_LOCALE) return base;
  const separator = base.includes('?') ? '&' : '?';
  return `${base}${separator}${URL_LANG_PARAM}=${locale}`;
}

const STATIC_SEO_KEYS: Record<string, {titleKey: string; descriptionKey: string}> = {
  [paths.home]: {titleKey: 'seo.homeTitle', descriptionKey: 'seo.homeDescription'},
  [paths.products]: {titleKey: 'seo.productsTitle', descriptionKey: 'seo.productsDescription'},
  [paths.about]: {titleKey: 'seo.aboutTitle', descriptionKey: 'seo.aboutDescription'},
  [paths.sourcing]: {titleKey: 'seo.sourcingTitle', descriptionKey: 'seo.sourcingDescription'},
  [paths.journal]: {titleKey: 'seo.journalTitle', descriptionKey: 'seo.journalDescription'},
  [paths.contact]: {titleKey: 'seo.contactTitle', descriptionKey: 'seo.contactDescription'},
  [paths.privacy]: {titleKey: 'seo.privacyTitle', descriptionKey: 'seo.privacyDescription'},
  [paths.terms]: {titleKey: 'seo.termsTitle', descriptionKey: 'seo.termsDescription'},
};

export function getPageSeo(pathname: string, locale: AppLocale = DEFAULT_LOCALE): PageSeo {
  const normalized = pathname.replace(/\/$/, '') || '/';

  if (normalized in STATIC_SEO_KEYS) {
    const keys = STATIC_SEO_KEYS[normalized];
    return {
      title: translate(locale, keys.titleKey),
      description: clampDescription(translate(locale, keys.descriptionKey)),
      canonical: localizedCanonical(normalized, locale),
      ogType: 'website',
    };
  }

  const productMatch = normalized.match(/^\/products\/([^/]+)$/);
  if (productMatch) {
    const raw = PROVISIONS.find((p) => p.id === productMatch[1]);
    if (raw) {
      const product = getProvisionForLocale(raw, locale);
      return {
        title: product.seoTitle ?? `${product.name} | ${SITE_NAME}`,
        description: clampDescription(
          product.seoDescription ?? product.shortDescription,
        ),
        canonical: localizedCanonical(paths.product(product.id), locale),
        ogType: 'product',
      };
    }
  }

  const journalMatch = normalized.match(/^\/journal\/([^/]+)$/);
  if (journalMatch) {
    const raw = JOURNAL_ARTICLES.find((a) => a.id === journalMatch[1]);
    if (raw) {
      const article = getJournalArticleForLocale(raw, locale);
      return {
        title: `${article.title} | ${SITE_NAME}`,
        description: clampDescription(article.excerpt),
        canonical: localizedCanonical(paths.journalArticle(article.id), locale),
        ogType: 'article',
      };
    }
  }

  return {
    title: translate(locale, 'seo.homeTitle'),
    description: clampDescription(translate(locale, 'seo.homeDescription')),
    canonical: localizedCanonical(paths.home, locale),
    ogType: 'website',
  };
}

export function buildAlternateUrls(pathname: string): {hreflang: string; href: string}[] {
  const normalized = pathname.replace(/\/$/, '') || '/';
  const enHref = `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
  const alternates = ENABLED_LANGUAGES.map((lang) => {
    const href =
      lang.code === DEFAULT_LOCALE
        ? enHref
        : normalized === '/'
          ? `${SITE_URL}/?${URL_LANG_PARAM}=${lang.code}`
          : `${enHref}?${URL_LANG_PARAM}=${lang.code}`;
    return {hreflang: LOCALE_HREFLANG[lang.code], href};
  });
  return [...alternates, {hreflang: 'x-default', href: enHref}];
}