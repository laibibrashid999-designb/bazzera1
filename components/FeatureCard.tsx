import React from 'react';
import type { Feature } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface FeatureCardProps {
  feature: Feature;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ feature }) => {
  const { language } = useLanguage();
  return (
    <div className="bg-gradient-to-br from-charcoal to-charcoal-light border border-white/10 p-8 rounded-lg text-center flex flex-col items-center transition-all duration-300 hover:-translate-y-2 hover:border-bezzera-red/50 h-full group">
        
      <div className="mb-6 text-bezzera-red transition-transform duration-300 group-hover:scale-110">
        {/* FIX: Cast feature.icon to a ReactElement that accepts a className prop to resolve the TypeScript error. */}
        {React.cloneElement(feature.icon as React.ReactElement<{ className?: string }>, { className: "h-10 w-10" })}
      </div>
      
      <h3 className="text-xl font-display font-bold text-off-white mb-4">
        {feature.title[language]}
      </h3>
      
      <p className="text-medium-gray leading-relaxed text-base flex-grow">
        {feature.description[language]}
      </p>
    </div>
  );
};

export default FeatureCard;