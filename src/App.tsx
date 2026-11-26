import React, {useState} from 'react';
import {Navigate, Route, Routes, useLocation, useParams} from 'react-router-dom';
import {Navbar} from './components/Navbar';
import {BottomNav} from './components/BottomNav';
import {Footer} from './components/Footer';
import {CataloguePage} from './components/CataloguePage';
import {ProductDetailPage} from './components/ProductDetailPage';
import {EnquiryModal} from './components/EnquiryModal';
import {SeoHead} from './seo/SeoHead';
import {getViewFromPath, paths} from './seo/routes';
import {useAppNavigation} from './hooks/useAppNavigation';
import {useI18n} from './i18n/I18nProvider';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {SourcingPage} from './pages/SourcingPage';
import {JournalIndexPage} from './pages/JournalIndexPage';
import {JournalArticlePage} from './pages/JournalArticlePage';
import {ContactPage} from './pages/ContactPage';
import {LegalPage} from './pages/LegalPage';
import {JournalArticle} from './data/journal';
import {trackEvent} from './analytics/gtag';

function ProductRoute({
  onSelectProduct,
  onOpenEnquiry,
  onBack,
}: {
  onSelectProduct: (id: string) => void;
  onOpenEnquiry: () => void;
  onBack: () => void;
}) {
  const {productId = 'kala-namak-rice'} = useParams<{productId: string}>();
  React.useEffect(() => {
    trackEvent('view_item', {item_id: productId});
  }, [productId]);

  return (
    <ProductDetailPage
      productId={productId}
      onBack={onBack}
      onSelectProduct={onSelectProduct}
      onOpenEnquiry={onOpenEnquiry}
    />
  );
}

export default function App() {
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const location = useLocation();
  const currentView = getViewFromPath(location.pathname);
  const {handleNavigate, handleSelectProduct, openJournalArticle} = useAppNavigation();
  const {t} = useI18n();

  const openEnquiry = () => {
    setIsEnquiryModalOpen(true);
    trackEvent('product_enquiry', {page_path: location.pathname});
  };

  const handleReadArticle = (article: JournalArticle) => {
    openJournalArticle(article.id);
  };

  return (
    <>
      <SeoHead />
      <div className="min-h-screen bg-[#F8F5EC] text-[#1B241E] flex flex-col font-sans selection:bg-[#B88A3B]/20 selection:text-[#00351E]">
        <Navbar
          currentView={currentView}
          onNavigate={handleNavigate}
          onOpenEnquiry={openEnquiry}
        />

        <main className="flex-1 w-full flex flex-col">
          <Routes>
            <Route
              path={paths.home}
              element={
                <HomePage
                  onExploreProducts={() => handleNavigate('catalogue')}
                  onExploreStory={() => handleNavigate('story')}
                  onSelectProduct={handleSelectProduct}
                  onOpenEnquiry={openEnquiry}
                  onReadArticle={handleReadArticle}
                />
              }
            />
            <Route
              path={paths.products}
              element={
                <CataloguePage
                  onBack={() => handleNavigate('home')}
                  onSelectProduct={handleSelectProduct}
                  onOpenEnquiry={openEnquiry}
                />
              }
            />
            <Route
              path="/products/:productId"
              element={
                <ProductRoute
                  onSelectProduct={handleSelectProduct}
                  onOpenEnquiry={openEnquiry}
                  onBack={() => handleNavigate('catalogue')}
                />
              }
            />
            <Route path={paths.about} element={<AboutPage />} />
            <Route path={paths.sourcing} element={<SourcingPage />} />
            <Route
              path={paths.journal}
              element={<JournalIndexPage onReadArticle={handleReadArticle} />}
            />
            <Route path="/journal/:articleId" element={<JournalArticlePage />} />
            <Route path={paths.contact} element={<ContactPage onOpenEnquiry={openEnquiry} />} />
            <Route
              path={paths.privacy}
              element={
                <LegalPage title={t('legal.privacyTitle')}>
                  <p>{t('legal.privacyBody')}</p>
                </LegalPage>
              }
            />
            <Route
              path={paths.terms}
              element={
                <LegalPage title={t('legal.termsTitle')}>
                  <p>{t('legal.termsBody')}</p>
                </LegalPage>
              }
            />
            <Route path="*" element={<Navigate to={paths.home} replace />} />
          </Routes>
        </main>

        <Footer onNavigate={handleNavigate} onOpenEnquiry={openEnquiry} />
        <BottomNav
          currentView={currentView}
          onNavigate={handleNavigate}
          onOpenEnquiry={openEnquiry}
        />

        <EnquiryModal isOpen={isEnquiryModalOpen} onClose={() => setIsEnquiryModalOpen(false)} />
      </div>
    </>
  );
}