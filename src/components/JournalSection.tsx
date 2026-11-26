import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { JOURNAL_ARTICLES, JournalArticle } from '../data/journal';
import { assetUrl } from '../lib/assets';
import { useI18n } from '../i18n/I18nProvider';
import { getJournalArticleForLocale } from '../i18n/resolveJournal';

interface JournalSectionProps {
  onReadArticle: (article: JournalArticle) => void;
}

export const JournalSection: React.FC<JournalSectionProps> = ({ onReadArticle }) => {
  const { locale, t } = useI18n();

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28" id="journal">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-[#EADFC9] gap-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-6 h-[1px] bg-[#B88A3B]"></span>
            <span className="text-[#B88A3B] text-[12px] uppercase tracking-[0.24em] font-semibold">
              {t('journal.chroniclesTag')}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#00351E] tracking-tight">
            {t('journal.sectionTitle')}
          </h2>
          <p className="text-[#4A554E] text-[15px] sm:text-[16px] mt-2 max-w-xl">{t('journal.sectionSubtitle')}</p>
        </div>
        <span className="text-[12px] uppercase tracking-[0.18em] text-[#B88A3B] font-semibold">
          {t('journal.issueTag')}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {JOURNAL_ARTICLES.map((raw) => {
          const article = getJournalArticleForLocale(raw, locale);
          return (
            <article
              key={article.id}
              className="bg-[#FFFFFF] rounded-xl border border-[#EADFC9] overflow-hidden shadow-xs flex flex-col group hover:shadow-md transition-all duration-300"
            >
              <div className="relative w-full h-52 overflow-hidden bg-[#F8F5EC]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = assetUrl('/assets/aistudio/Image_1_f5962f74.jpeg');
                  }}
                />
                <span className="absolute top-4 left-4 bg-[#174D32] text-[#F8F5EC] px-2.5 py-1 rounded text-[10px] uppercase tracking-widest font-semibold">
                  {article.categoryTag}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <span className="text-[11px] uppercase tracking-widest text-[#B88A3B] font-semibold mb-1">
                  {article.issue}
                </span>
                <h3 className="font-serif text-xl text-[#00351E] mb-2 group-hover:text-[#B88A3B] transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-[#4A554E] leading-relaxed mb-4 flex-1 line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between pt-3 border-t border-[#EADFC9]/70">
                  <span className="text-[11px] text-[#727E77] uppercase tracking-wider">
                    {article.readTime}
                  </span>
                  <button
                    onClick={() => onReadArticle(raw)}
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-[#174D32] font-semibold group-hover:text-[#B88A3B] transition-colors cursor-pointer"
                  >
                    {t('journal.readStory')}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-[#B88A3B]">
        <BookOpen className="w-5 h-5" />
        <span className="text-xs uppercase tracking-widest font-semibold">{t('journal.sectionTag')}</span>
      </div>
    </section>
  );
};