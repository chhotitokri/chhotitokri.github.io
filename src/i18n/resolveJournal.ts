import type {JournalArticle} from '../data/journal';
import {JOURNAL_HI} from '../data/localization/journal.hi';
import type {AppLocale} from './languages';

export function getJournalArticleForLocale(
  article: JournalArticle,
  locale: AppLocale,
): JournalArticle {
  if (locale !== 'hi') return article;
  const overlay = JOURNAL_HI[article.id];
  if (!overlay) return article;
  return {...article, ...overlay};
}