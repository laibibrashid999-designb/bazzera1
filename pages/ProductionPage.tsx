import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const ProductionPage: React.FC = () => {
  const { t } = useTranslations();

  return (
    <div className="bg-dark-bg pt-24 text-off-white">
      <header className="container mx-auto px-6 text-center py-20">
          <h1 className="font-display text-5xl md:text-6xl font-bold">{t('productionTitle')} <span className="text-bezzera-red">{t('productionTitleSpan')}</span></h1>
          <p className="text-xl mt-4 text-medium-gray">{t('productionSubtitle')}</p>
      </header>

      <section id="production-content" className="pb-24 bg-charcoal">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="font-display text-4xl font-bold text-off-white mb-6">{t('ourFactory')}</h2>
          <div className="space-y-6 text-lg leading-relaxed text-medium-gray">
            <p>
             {t('factoryPara')}
            </p>
          </div>
          
          <div className="my-12">
            <img src="https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527352/sample/BACK%20VICTORIA%20VERDE%203%20GR%20%28Copy%29.webp" alt="Bezzera Machine Assembly" className="rounded-lg shadow-xl w-full h-auto" />
          </div>

          <h2 className="font-display text-4xl font-bold text-off-white mt-12 mb-6">{t('qualityCommitment')}</h2>
          <p className="text-lg leading-relaxed text-medium-gray">
            {t('qualityPara')}
          </p>
        </div>
      </section>
    </div>
  );
};

export default ProductionPage;
