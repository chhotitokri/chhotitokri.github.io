import React from 'react';
import { useI18n } from '../i18n/I18nProvider';

interface LegalPageProps {
  title: string;
  children: React.ReactNode;
}

export const LegalPage: React.FC<LegalPageProps> = ({ title, children }) => {
  const { t } = useI18n();
  return (
    <div className="pt-24 pb-16 px-4 sm:px-8 max-w-3xl mx-auto">
      <h1 className="font-serif text-3xl sm:text-4xl text-[#00351E] mb-6">{title}</h1>
      <div className="prose prose-sm max-w-none text-[#4A554E] leading-relaxed space-y-4">
        {children}
        <p className="text-xs uppercase tracking-widest text-[#B88A3B] font-semibold pt-6">
          {t('legal.todoPending')}
        </p>
      </div>
    </div>
  );
};