import React from 'react';
import {PhilosophySection} from '../components/PhilosophySection';
import {OurStorySection} from '../components/OurStorySection';
import {useI18n} from '../i18n/I18nProvider';

export const AboutPage: React.FC = () => {
  const {t} = useI18n();
  return (
    <div className="pt-20">
      <h1 className="sr-only">{t('story.title')}</h1>
      <OurStorySection />
      <PhilosophySection />
    </div>
  );
};