import {createRoot} from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import {HelmetProvider} from 'react-helmet-async';
import {I18nProvider} from './i18n/I18nProvider';
import App from './App.tsx';
import './index.css';
import {migrateLegacyHash} from './seo/legacyHash';
import {initAnalytics} from './analytics/gtag';

migrateLegacyHash();
initAnalytics();

createRoot(document.getElementById('root')!).render(
  <HelmetProvider>
    <BrowserRouter>
      <I18nProvider>
        <App />
      </I18nProvider>
    </BrowserRouter>
  </HelmetProvider>
);