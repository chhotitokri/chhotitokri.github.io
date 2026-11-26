import React from 'react';
import { Mail, Clock, Store, ShieldCheck, Utensils, Globe, Sparkles, Phone } from 'lucide-react';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from '../lib/contact';
import { trackEvent } from '../analytics/gtag';

import {useI18n} from '../i18n/I18nProvider';

interface TradeEnquirySectionProps {
  onOpenModal: () => void;
}

export const TradeEnquirySection: React.FC<TradeEnquirySectionProps> = ({ onOpenModal }) => {
  const {t} = useI18n();
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28" id="trade">
      <div className="relative bg-[#174D32] text-[#F8F5EC] rounded-2xl p-6 sm:p-12 lg:p-16 shadow-xl overflow-hidden border border-[#205E3E]">
        {/* Soft background aura */}
        <div className="absolute -right-16 -bottom-16 w-96 h-96 rounded-full bg-[#205E3E]/30 blur-3xl pointer-events-none"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Copy & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0F3824] text-[#B88A3B] border border-[#B88A3B]/40 mb-6">
              <Globe className="w-4 h-4 text-[#FFDEAD]" />
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#FFDEAD]">
                {t('trade.tag')}
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#F8F5EC] leading-tight mb-4">
              <>
                {t('trade.headlinePartner')} <br />
                <span className="italic font-light text-[#FFDEAD] font-serif">{t('trade.headlineWith')}</span>
              </>
            </h2>

            <p className="text-[#F8F5EC]/85 text-[15px] sm:text-[17px] leading-relaxed mb-8 max-w-xl">
              {t('trade.introLong')}
            </p>

            {/* 3 Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-8">
              <div className="bg-[#0F3824]/60 p-4 rounded-lg border border-[#205E3E]/50">
                <ShieldCheck className="w-5 h-5 text-[#FFDEAD] mb-1.5" />
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#F8F5EC]">
                  {t('trade.supply')}
                </p>
                <p className="text-[12px] text-[#F8F5EC]/75 mt-1 leading-snug">
                  {t('trade.supplyBody')}
                </p>
              </div>

              <div className="bg-[#0F3824]/60 p-4 rounded-lg border border-[#205E3E]/50">
                <Store className="w-5 h-5 text-[#FFDEAD] mb-1.5" />
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#F8F5EC]">
                  {t('trade.retail')}
                </p>
                <p className="text-[12px] text-[#F8F5EC]/75 mt-1 leading-snug">
                  {t('trade.retailBody')}
                </p>
              </div>

              <div className="bg-[#0F3824]/60 p-4 rounded-lg border border-[#205E3E]/50">
                <Utensils className="w-5 h-5 text-[#FFDEAD] mb-1.5" />
                <p className="text-[12px] font-semibold uppercase tracking-wider text-[#F8F5EC]">
                  {t('trade.foodService')}
                </p>
                <p className="text-[12px] text-[#F8F5EC]/75 mt-1 leading-snug">
                  {t('trade.foodServiceBody')}
                </p>
              </div>
            </div>

            {/* Trade Desks Presence Tag */}
            <div className="flex items-center gap-2 text-[#F8F5EC]/80 text-[11px] sm:text-[12px] uppercase tracking-widest font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFDEAD]"></span>
              <span>{t('trade.desks')}</span>
            </div>
          </div>

          {/* Right Column: Direct Trade Interactive Box */}
          <div className="lg:col-span-5 bg-[#FFFFFF] text-[#1B241E] p-7 sm:p-9 rounded-xl shadow-lg border border-[#EADFC9] flex flex-col justify-between">
            <div>
              <span className="text-[#B88A3B] text-[11px] sm:text-[12px] uppercase tracking-[0.2em] font-semibold block mb-1">
                {t('trade.desk')}
              </span>
              <h3 className="font-serif text-2xl text-[#00351E] mb-2">
                {t('trade.initiate')}
              </h3>
              <p className="text-[#4A554E] text-[13px] sm:text-[14px] leading-relaxed mb-6">
                {t('trade.deskBody')}
              </p>

              <div className="space-y-3 mb-6 text-[13px] text-[#1B241E]">
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=Chhoti%20Tokri%20Partnership%20Enquiry`}
                  className="flex items-center gap-3 p-3.5 bg-[#F8F5EC] rounded border border-[#E8E1D3] hover:border-[#174D32] transition-colors group"
                  onClick={() => trackEvent('email_click', {link_location: 'trade_section'})}
                >
                  <Mail className="w-4 h-4 text-[#174D32] group-hover:text-[#B88A3B]" />
                  <span className="font-semibold text-[#174D32]">{CONTACT_EMAIL}</span>
                </a>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="flex items-center gap-3 p-3.5 bg-[#F8F5EC] rounded border border-[#E8E1D3] hover:border-[#174D32] transition-colors group"
                  onClick={() => trackEvent('phone_click', {link_location: 'trade_section'})}
                >
                  <Phone className="w-4 h-4 text-[#174D32] group-hover:text-[#B88A3B]" />
                  <span className="font-semibold text-[#174D32]">{CONTACT_PHONE_DISPLAY}</span>
                </a>

                <div className="flex items-center gap-3 p-3.5 bg-[#F8F5EC] rounded border border-[#E8E1D3]">
                  <Clock className="w-4 h-4 text-[#174D32]" />
                  <span className="text-[#4A554E]">{t('trade.responseTime')}</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenModal}
              className="w-full py-4 bg-[#B88A3B] hover:bg-[#9E742C] text-[#00351E] font-bold text-[12px] sm:text-[13px] uppercase tracking-[0.16em] rounded shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <span>{t('trade.partnership')}</span>
              <span className="material-symbols-outlined text-[18px]">handshake</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
