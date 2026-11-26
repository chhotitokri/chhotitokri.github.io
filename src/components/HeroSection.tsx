import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useI18n } from '../i18n/I18nProvider';

interface HeroSectionProps {
  onExploreProducts: () => void;
  onExploreStory: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreProducts,
  onExploreStory,
}) => {
  const { t } = useI18n();

  return (
    <section className="relative max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 pt-10 sm:pt-16 pb-16 lg:pt-20 lg:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 flex flex-col items-start pr-0 lg:pr-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EADFC9]/50 border border-[#B88A3B]/40 text-[#B88A3B] mb-6 shadow-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B88A3B]"></span>
            <span className="text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-semibold text-[#7E5707]">
              {t('hero.pill')}
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] text-[#00351E] tracking-tight leading-[1.12] mb-6">
            {t('hero.titleLine1')} <br />
            <span className="italic font-normal text-[#B88A3B]">{t('hero.titleLine2')}</span>
          </h1>

          <p className="text-[#4A554E] text-[16px] sm:text-[18px] leading-relaxed mb-8 max-w-xl font-normal">
            {t('hero.body')}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
            <button
              onClick={onExploreProducts}
              className="px-8 py-3.5 bg-[#174D32] hover:bg-[#00351E] text-[#F8F5EC] text-[12px] uppercase tracking-[0.16em] font-semibold rounded text-center shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 group"
            >
              <span>{t('hero.exploreProducts')}</span>
              <ArrowRight className="w-4 h-4 text-[#B88A3B] group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onExploreStory}
              className="px-8 py-3.5 bg-[#FFFFFF] border border-[#174D32]/30 hover:border-[#174D32] text-[#174D32] text-[12px] uppercase tracking-[0.16em] font-semibold rounded text-center hover:bg-[#174D32]/5 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-[#B88A3B]" />
              <span>{t('hero.ourStory')}</span>
            </button>
          </div>

          <div className="pt-6 border-t border-[#EADFC9] w-full flex items-center justify-between text-[11px] sm:text-[12px] text-[#727E77] uppercase tracking-widest font-medium">
            <span className="flex items-center gap-1.5 text-[#174D32]">
              <span className="material-symbols-outlined text-[#B88A3B] text-[18px]">verified</span>
              {t('hero.footnote')}
            </span>
            <span className="text-[#B88A3B]">{t('hero.folioRef')}</span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative bg-[#FFFFFF] p-3 sm:p-3.5 rounded-2xl shadow-[0_8px_30px_rgba(27,36,30,0.06)] border border-[#EADFC9] group">
            <div className="relative w-full h-[360px] sm:h-[460px] rounded-xl overflow-hidden bg-[#F4EFE6]">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtXwrqhYj9TnVwER7EWgrmNH6yR4uRMC_bG2R3eHpVJQViuUqX89D7mRMj2NZOc3vvdvccpsn9f2ytkAQso9FX6mn7kUnDRmyXbb64Iy20OtxJq72dFqOBFjKYX4sNYtMEKJFOb2l4LyauSnZEk-GGxw4nW6VX6Q1oTcQKF4IjQI81VCvK20vOBDN1dzPaMXuMOIf8gxkEUWt5RVe3yZZ6otHcVgbbPSchBZYTBZAVLemD4c5aJe0g"
                alt={t('hero.plateCaption')}
                className="w-full h-full object-cover transform duration-700 group-hover:scale-105"
                width={960}
                height={720}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};