import React from 'react';
import {JournalSection} from '../components/JournalSection';
import {JournalArticle} from '../data/journal';
import {useI18n} from '../i18n/I18nProvider';

interface JournalIndexPageProps {
  onReadArticle: (article: JournalArticle) => void;
}

export const JournalIndexPage: React.FC<JournalIndexPageProps> = ({onReadArticle}) => {
  const {t} = useI18n();
  return (
    <div className="pt-20">
      <h1 className="sr-only">{t('journal.srTitle')}</h1>
      <JournalSection onReadArticle={onReadArticle} />
    </div>
  );
};