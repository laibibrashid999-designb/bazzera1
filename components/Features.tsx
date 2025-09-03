import React from 'react';
import { FEATURES } from '../constants';
import FeatureCard from './FeatureCard';
import { useTranslations } from '../hooks/useTranslations';

const Features: React.FC = () => {
  const { t } = useTranslations();

  return (
    <section 
      id="features" 
      className="py-20 md:py-28 bg-dark-bg"
    >
      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-off-white mb-4">
            {t('featuresTitle')} <span className="animate-text-gradient">{t('featuresTitleSpan')}</span>
          </h2>
          <p className="text-lg text-medium-gray">
            {t('featuresSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((feature, index) => (
            <div 
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms`, opacity: 0 }}
            >
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
