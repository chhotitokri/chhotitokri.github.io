import React from 'react';
import {Helmet} from 'react-helmet-async';
import {useLocation} from 'react-router-dom';
import {useI18n} from '../i18n/I18nProvider';
import {LOCALE_HTML_LANG} from '../i18n/languages';
import {buildAlternateUrls, getPageSeo} from './pages';
import {getJsonLdForPath} from './jsonld';
import {DEFAULT_OG_IMAGE, SITE_NAME} from './site';

export const SeoHead: React.FC = () => {
  const {pathname} = useLocation();
  const {locale} = useI18n();
  const seo = getPageSeo(pathname, locale);
  const jsonLd = getJsonLdForPath(pathname, seo, locale);
  const alternates = buildAlternateUrls(pathname);

  return (
    <Helmet key={`${pathname}-${locale}`}>
      <html lang={LOCALE_HTML_LANG[locale]} />
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <link rel="canonical" href={seo.canonical} />
      {alternates.map((alt) => (
        <link key={alt.hreflang} rel="alternate" hrefLang={alt.hreflang} href={alt.href} />
      ))}
      {seo.robots && <meta name="robots" content={seo.robots} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={locale === 'hi' ? 'hi_IN' : 'en_IN'} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:url" content={seo.canonical} />
      <meta property="og:type" content={seo.ogType ?? 'website'} />
      <meta property="og:image" content={DEFAULT_OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
      {jsonLd.map((entry, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
};