import React from 'react';
import { ArrowRight, Package } from 'lucide-react';
import { PROVISIONS } from '../data/provisions';
import { assetUrl } from '../lib/assets';
import { useI18n } from '../i18n/I18nProvider';
import { getProvisionForLocale } from '../i18n/resolveProvision';

interface CuratedProvisionsSectionProps {
  onSelectProduct: (productId: string) => void;
  onRequestTrade: () => void;
}

export const CuratedProvisionsSection: React.FC<CuratedProvisionsSectionProps> = ({
  onSelectProduct,
  onRequestTrade,
}) => {
  const { locale, t } = useI18n();
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28" id="catalogue">
      {/* Section Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 pb-6 border-b border-[#EADFC9] gap-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-6 h-[1px] bg-[#B88A3B]"></span>
            <span className="text-[#B88A3B] text-[12px] uppercase tracking-[0.22em] font-semibold">
              {t('home.curatedTag')}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#00351E] tracking-tight">
            {t('home.curatedTitle')}
          </h2>
          <p className="text-[#4A554E] text-[15px] sm:text-[16px] mt-2 max-w-xl">
            {t('home.curatedSubtitle', {count: PROVISIONS.length})}
          </p>
        </div>

        <div className="hidden md:flex items-center text-[12px] uppercase tracking-[0.18em] text-[#B88A3B] font-semibold">
          <span>{t('home.pureSingleOrigin')}</span>
        </div>
      </div>

      {/* Row 1: 3 Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8">
        {PROVISIONS.slice(0, 3).map((raw) => {
          const item = getProvisionForLocale(raw, locale);
          return (
          <article
            key={item.id}
            className="bg-[#FFFFFF] rounded-xl border border-[#EADFC9] overflow-hidden shadow-xs flex flex-col group hover:shadow-md transition-all duration-300"
          >
            <div className="relative w-full h-64 overflow-hidden bg-[#F8F5EC]">
              <img
                src={assetUrl(item.mainImage)}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  if (item.gallery[0]?.url) {
                    (e.target as HTMLImageElement).src = assetUrl(item.gallery[0].url);
                  }
                }}
              />
              <div className="absolute top-4 left-4 bg-[#174D32] text-[#F8F5EC] px-3 py-1 rounded text-[11px] uppercase tracking-widest font-semibold shadow-xs">
                {item.terroirBadge}
              </div>
            </div>

            <div className="p-6 sm:p-7 flex flex-col flex-1">
              <span className="text-[#B88A3B] text-[11px] sm:text-[12px] uppercase tracking-[0.16em] font-semibold mb-1">
                {t('home.terroir')}: {item.terroirRegion}
              </span>
              <h3 className="font-serif text-2xl text-[#174D32] mb-2 group-hover:text-[#B88A3B] transition-colors">
                {item.name}
              </h3>
              <p className="text-[#4A554E] text-[14px] sm:text-[15px] leading-relaxed mb-6 flex-1">
                {item.shortDescription}
              </p>

              <div className="pt-4 border-t border-[#EADFC9]/70 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-wider text-[#727E77] font-medium">
                  {item.specificationTag}
                </span>
                <button
                  onClick={() => onSelectProduct(item.id)}
                  className="inline-flex items-center gap-1.5 text-[#174D32] font-semibold text-[12px] uppercase tracking-[0.14em] hover:text-[#B88A3B] transition-colors cursor-pointer"
                >
                  <span>{t('common.discoverProduct')}</span>
                  <ArrowRight className="w-4 h-4 text-[#B88A3B]" />
                </button>
              </div>
            </div>
          </article>
        );
        })}
      </div>

      {/* Row 2: remaining product cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {PROVISIONS.slice(3, 6).map((raw) => {
          const item = getProvisionForLocale(raw, locale);
          return (
          <article
            key={item.id}
            className="bg-[#FFFFFF] rounded-xl border border-[#EADFC9] overflow-hidden shadow-xs flex flex-col group hover:shadow-md transition-all duration-300"
          >
            <div className="relative w-full h-64 overflow-hidden bg-[#F8F5EC]">
              <img
                src={assetUrl(item.mainImage)}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  if (item.gallery[0]?.url) {
                    (e.target as HTMLImageElement).src = assetUrl(item.gallery[0].url);
                  }
                }}
              />
              <div className="absolute top-4 left-4 bg-[#174D32] text-[#F8F5EC] px-3 py-1 rounded text-[11px] uppercase tracking-widest font-semibold shadow-xs">
                {item.terroirBadge}
              </div>
            </div>

            <div className="p-6 sm:p-7 flex flex-col flex-1">
              <span className="text-[#B88A3B] text-[11px] sm:text-[12px] uppercase tracking-[0.16em] font-semibold mb-1">
                {t('home.terroir')}: {item.terroirRegion}
              </span>
              <h3 className="font-serif text-2xl text-[#174D32] mb-2 group-hover:text-[#B88A3B] transition-colors">
                {item.name}
              </h3>
              <p className="text-[#4A554E] text-[14px] sm:text-[15px] leading-relaxed mb-6 flex-1">
                {item.shortDescription}
              </p>

              <div className="pt-4 border-t border-[#EADFC9]/70 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-wider text-[#727E77] font-medium">
                  {item.specificationTag}
                </span>
                <button
                  onClick={() => onSelectProduct(item.id)}
                  className="inline-flex items-center gap-1.5 text-[#174D32] font-semibold text-[12px] uppercase tracking-[0.14em] hover:text-[#B88A3B] transition-colors cursor-pointer"
                >
                  <span>{t('common.discoverProduct')}</span>
                  <ArrowRight className="w-4 h-4 text-[#B88A3B]" />
                </button>
              </div>
            </div>
          </article>
        );
        })}
      </div>

      {/* Trade Notice Footnote Banner */}
      <div className="mt-12 p-6 bg-[#EADFC9]/40 rounded-xl border border-[#EADFC9] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <Package className="w-6 h-6 text-[#B88A3B] shrink-0" />
          <span className="text-[13px] sm:text-[14px] text-[#1B241E] font-medium">
            {t('home.tradeBanner')}
          </span>
        </div>
        <button
          onClick={onRequestTrade}
          className="text-[#B88A3B] hover:text-[#00351E] text-[12px] uppercase tracking-[0.16em] font-semibold underline underline-offset-4 shrink-0 transition-colors cursor-pointer"
        >
          {t('home.requestTradeDetails')}
        </button>
      </div>
    </section>
  );
};
