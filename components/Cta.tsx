import React from 'react';
import Link from './Link';
import { useTranslations } from '../hooks/useTranslations';

const Cta: React.FC = () => {
  const { t } = useTranslations();

  return (
    <section id="cta" className="py-20 md:py-28 text-center">
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="font-display text-4xl md:text-5xl font-bold mb-4 text-off-white">
          {t('ctaTitle')}
        </h2>
        <p className="text-medium-gray max-w-2xl mx-auto mb-10 text-lg">
          {t('ctaSubtitle')}
        </p>
        <Link 
          href="https://m.me/BezzeraBangladesh" 
          className="inline-block bg-bezzera-red text-off-white font-display font-semibold py-4 px-10 rounded-md text-lg transition-all duration-300 transform hover:scale-105 hover:bg-bezzera-red-dark shadow-lg shadow-bezzera-red/20"
        >
          {t('orderOnFacebook')}
        </Link>
      </div>
    </section>
  );
};

export default Cta;
