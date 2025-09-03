import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const CompanyPage: React.FC = () => {
  const { t } = useTranslations();

  return (
    <div className="bg-dark-bg pt-24 text-off-white">
      <header className="container mx-auto px-6 text-center py-20">
        <h1 className="font-display text-5xl md:text-6xl font-bold">{t('aboutTitle')} <span className="text-bezzera-red">{t('aboutTitleSpan')}</span></h1>
        <p className="text-xl mt-4 text-medium-gray">{t('aboutSubtitle')}</p>
      </header>
      
      <section id="about-content" className="py-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="flex justify-center mb-12">
            <img 
              src="https://res.cloudinary.com/dy80ftu9k/image/upload/v1756530558/LogoBezzeraVintage_1_zv3y7e.png"
              alt="Bezzera Vintage Logo" 
              className="h-32 md:h-40 w-auto object-contain"
            />
          </div>
          <h2 className="font-display text-4xl font-bold text-off-white mb-6">{t('bezzeraStory')}</h2>
          <div className="space-y-6 text-lg leading-relaxed text-medium-gray">
            <p>{t('storyPara1')}</p>
            <p>{t('storyPara2')}</p>
          </div>
          <h2 className="font-display text-4xl font-bold text-off-white mt-16 mb-6">{t('ourPhilosophy')}</h2>
          <p className="text-lg leading-relaxed text-medium-gray">
            {t('philosophyPara')}
          </p>
        </div>
      </section>
    </div>
  );
};

export default CompanyPage;
