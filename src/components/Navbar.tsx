import React, {useState} from 'react';
import {Menu, X, ArrowRight, Globe} from 'lucide-react';
import {ENABLED_LANGUAGES, type AppLocale} from '../i18n/languages';
import {useI18n} from '../i18n/I18nProvider';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, productId?: string) => void;
  onOpenEnquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({currentView, onNavigate, onOpenEnquiry}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const {locale, setLocale, t} = useI18n();

  const navLinks = [
    {id: 'home', label: t('nav.home')},
    {id: 'catalogue', label: t('nav.products')},
    {id: 'story', label: t('nav.story')},
    {id: 'provenance', label: t('nav.sourcing')},
    {id: 'journal', label: t('nav.journal')},
    {id: 'contact', label: t('nav.contact')},
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#F8F5EC]/95 backdrop-blur-md border-b border-[#EADFC9]/80 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-6">
          <button
            onClick={() => {
              onNavigate('home');
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="flex items-center gap-3 shrink-0 py-2 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-9 h-9 rounded-full bg-[#174D32] flex items-center justify-center p-1 text-[#F8F5EC] shadow-sm">
              <span className="material-symbols-outlined text-[20px] text-[#B88A3B]">shopping_basket</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#174D32] leading-tight group-hover:text-[#B88A3B] transition-colors">
                Chhoti Tokri
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B88A3B]">
                {t('nav.tagline')}
              </span>
            </div>
          </button>

          <nav
            className="hidden lg:flex items-center space-x-7 text-[13px] uppercase tracking-[0.16em] font-medium text-[#1B241E]"
            aria-label="Main"
          >
            {navLinks.map((link) => {
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => {
                    onNavigate(link.id);
                    window.scrollTo({top: 0, behavior: 'smooth'});
                  }}
                  className={`transition-colors cursor-pointer py-1 ${
                    isActive
                      ? 'text-[#174D32] font-bold border-b-2 border-[#174D32]'
                      : 'text-[#4A554E] hover:text-[#174D32]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 sm:gap-4">
            {ENABLED_LANGUAGES.length > 1 && (
              <div
                className="flex items-center bg-[#F4EFE6] border border-[#E8E1D3] px-2 py-1 rounded-full text-[11px] font-medium tracking-wide text-[#4A554E]"
                role="group"
                aria-label={t('nav.languageLabel')}
              >
                <Globe className="w-3.5 h-3.5 text-[#B88A3B] mx-1 hidden sm:block" aria-hidden />
                {ENABLED_LANGUAGES.map((lang, index) => {
                  const isActive = locale === lang.code;
                  return (
                    <React.Fragment key={lang.code}>
                      {index > 0 && <span className="mx-0.5 text-[#E8E1D3]" aria-hidden>|</span>}
                      <button
                        type="button"
                        onClick={() => setLocale(lang.code as AppLocale, {fromUser: true})}
                        aria-current={isActive ? 'true' : undefined}
                        aria-label={lang.englishLabel}
                        className={`cursor-pointer px-1.5 py-0.5 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#174D32]/40 ${
                          isActive ? 'text-[#174D32] font-bold' : 'hover:text-[#174D32]'
                        }`}
                      >
                        {lang.nativeLabel}
                      </button>
                    </React.Fragment>
                  );
                })}
              </div>
            )}

            <button
              onClick={onOpenEnquiry}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 bg-[#174D32] hover:bg-[#00351E] text-[#F8F5EC] text-[11px] sm:text-[12px] uppercase tracking-[0.14em] font-semibold rounded transition-all shadow-sm cursor-pointer group"
            >
              <span>{t('nav.businessEnquiries')}</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform text-[#B88A3B]" />
            </button>

            <button
              onClick={() => setMobileDrawerOpen(true)}
              aria-label={t('common.openMenu')}
              className="lg:hidden p-2 text-[#174D32] hover:text-[#B88A3B] transition-colors cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-[#1B241E]/50 backdrop-blur-sm transition-opacity duration-300 ${
          mobileDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileDrawerOpen(false)}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`fixed top-0 right-0 w-4/5 max-w-sm h-full bg-[#FCFAF5] border-l border-[#EADFC9] p-6 flex flex-col justify-between shadow-2xl transform transition-transform duration-300 ease-out ${
            mobileDrawerOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col">
            <div className="flex items-center justify-between pb-6 border-b border-[#EADFC9]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#174D32] flex items-center justify-center text-[#B88A3B]">
                  <span className="material-symbols-outlined text-[18px]">shopping_basket</span>
                </div>
                <span className="font-serif text-lg font-bold text-[#174D32]">Chhoti Tokri</span>
              </div>
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="p-1 text-[#4A554E] hover:text-[#174D32] cursor-pointer"
                aria-label={t('common.close')}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="mt-4 mb-2">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#B88A3B]">
                {t('nav.folioNavigation')}
              </span>
            </div>

            <nav className="flex flex-col space-y-2" aria-label="Mobile">
              {navLinks.map((link) => {
                const isActive = currentView === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      onNavigate(link.id);
                      setMobileDrawerOpen(false);
                      window.scrollTo({top: 0, behavior: 'smooth'});
                    }}
                    className={`flex items-center py-2.5 text-left font-serif text-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#174D32] font-semibold pl-2 border-l-2 border-[#174D32]'
                        : 'text-[#1B241E] hover:text-[#B88A3B]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-[#EADFC9]">
            {ENABLED_LANGUAGES.length > 1 && (
              <div
                className="flex items-center justify-center gap-2 text-[#4A554E] text-xs"
                role="group"
                aria-label={t('nav.selectLanguage')}
              >
                {ENABLED_LANGUAGES.map((lang) => (
                  <button
                    key={lang.code}
                    type="button"
                    onClick={() => setLocale(lang.code as AppLocale, {fromUser: true})}
                    className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${
                      locale === lang.code
                        ? 'border-[#174D32] text-[#174D32] bg-[#174D32]/5'
                        : 'border-[#EADFC9] hover:border-[#174D32]'
                    }`}
                  >
                    {lang.nativeLabel}
                  </button>
                ))}
              </div>
            )}
            <div className="flex items-center justify-between text-[#4A554E] text-xs">
              <span className="tracking-wider uppercase text-[10px]">{t('nav.curatorialEdition')}</span>
              <span className="text-[#B88A3B] font-semibold">2025 / 2026</span>
            </div>
            <button
              onClick={() => {
                setMobileDrawerOpen(false);
                onOpenEnquiry();
              }}
              className="w-full h-11 flex items-center justify-center bg-[#174D32] text-[#F8F5EC] text-xs uppercase tracking-[0.14em] font-semibold rounded hover:bg-[#00351E] transition-colors cursor-pointer"
            >
              {t('nav.requestDossier')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};