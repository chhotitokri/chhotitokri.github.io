import React from 'react';
import {ProvenanceProtocolSection} from '../components/ProvenanceProtocolSection';
import {useI18n} from '../i18n/I18nProvider';

export const SourcingPage: React.FC = () => {
  const {t} = useI18n();
  return (
    <div className="pt-20">
      <h1 className="sr-only">{t('sourcing.srTitle')}</h1>
      <ProvenanceProtocolSection />
    </div>
  );
};