import React from 'react';
import {Link, Navigate, useParams} from 'react-router-dom';
import {ArrowLeft} from 'lucide-react';
import {JOURNAL_ARTICLES} from '../data/journal';
import {paths} from '../seo/routes';
import {useI18n} from '../i18n/I18nProvider';
import {getJournalArticleForLocale} from '../i18n/resolveJournal';

export const JournalArticlePage: React.FC = () => {
  const {articleId} = useParams<{articleId: string}>();
  const {locale, t} = useI18n();
  const raw = JOURNAL_ARTICLES.find((a) => a.id === articleId);

  if (!raw) {
    return <Navigate to={paths.journal} replace />;
  }

  const article = getJournalArticleForLocale(raw, locale);

  return (
    <article className="pt-24 pb-16 px-4 sm:px-8 max-w-4xl mx-auto">
      <Link
        to={paths.journal}
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#174D32] hover:text-[#B88A3B] font-semibold mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        {t('journal.backToJournal')}
      </Link>
      <p className="text-xs uppercase tracking-widest text-[#B88A3B] font-semibold mb-2">{article.issue}</p>
      <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#00351E] tracking-tight leading-tight mb-4">
        {article.title}
      </h1>
      <p className="text-sm text-[#4A554E] mb-6">
        {article.author} · {article.date}
      </p>
      <img
        src={article.coverImage}
        alt={article.title}
        width={1200}
        height={630}
        className="w-full h-auto max-h-[420px] object-cover rounded-xl border border-[#EADFC9] mb-8"
      />
      {article.pullQuote && (
        <blockquote className="border-l-4 border-[#B88A3B] pl-6 py-2 mb-8 font-serif text-xl text-[#00351E] italic">
          {article.pullQuote}
        </blockquote>
      )}
      <div className="space-y-5 text-[#4A554E] leading-relaxed text-base mb-10">
        {article.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
      <div className="bg-[#EADFC9]/40 rounded-xl p-6 border border-[#EADFC9]">
        <h2 className="font-serif text-xl text-[#00351E] mb-3">{t('journal.keyInsights')}</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#4A554E]">
          {article.keyInsights.map((insight, i) => (
            <li key={i}>{insight}</li>
          ))}
        </ul>
      </div>
    </article>
  );
};