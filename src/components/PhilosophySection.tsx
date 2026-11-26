import React from 'react';
import { useI18n } from '../i18n/I18nProvider';

export const PhilosophySection: React.FC = () => {
  const { t } = useI18n();

  const pillars = [
    {
      icon: 'history_edu',
      tag: t('philosophy.lineageTag'),
      title: t('philosophy.lineageTitle'),
      description: t('philosophy.lineageBody'),
      footerTag: t('philosophy.lineageFoot'),
    },
    {
      icon: 'eco',
      tag: t('philosophy.provenanceTag'),
      title: t('philosophy.provenanceTitle'),
      description: t('philosophy.provenanceBody'),
      footerTag: t('philosophy.provenanceFoot'),
    },
    {
      icon: 'balance',
      tag: t('philosophy.integrityTag'),
      title: t('philosophy.integrityTitle'),
      description: t('philosophy.integrityBody'),
      footerTag: t('philosophy.integrityFoot'),
    },
  ];

  return (
    <section className="w-full bg-[#EADFC9]/35 border-y border-[#EADFC9] py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#B88A3B]"></span>
            <span className="text-[#B88A3B] text-[12px] uppercase tracking-[0.24em] font-semibold">
              {t('philosophy.tag')}
            </span>
            <span className="w-8 h-[1px] bg-[#B88A3B]"></span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#00351E] tracking-tight mb-4">
            {t('philosophy.titleRooted')}{' '}
            <span className="italic font-normal text-[#1B241E]">{t('philosophy.titleCare')}</span>
          </h2>

          <p className="text-[#4A554E] text-[15px] sm:text-[17px] leading-relaxed max-w-2xl mx-auto font-normal">
            {t('philosophy.body')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="bg-[#FFFFFF] p-8 rounded-xl border border-[#EADFC9] shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                <span className="text-[#B88A3B] text-[11px] uppercase tracking-widest font-semibold">
                  {pillar.tag}
                </span>
                <span className="material-symbols-outlined text-[#174D32] text-[28px] block my-4">
                  {pillar.icon}
                </span>
                <h3 className="font-serif text-2xl text-[#00351E] mb-3">{pillar.title}</h3>
                <p className="text-[#4A554E] text-[15px] leading-relaxed">{pillar.description}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#EADFC9]/70 text-[11px] text-[#727E77] uppercase tracking-wider font-medium">
                {pillar.footerTag}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};