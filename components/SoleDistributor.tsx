import React from 'react';
import Link from './Link';
import { useTranslations } from '../hooks/useTranslations';

const SoleDistributor: React.FC = () => {
  const { t } = useTranslations();

  return (
    <section className="py-20 md:py-28 bg-charcoal relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-center bg-no-repeat opacity-5" 
        style={{ 
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 1000 600\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Crect width=\'1000\' height=\'600\' fill=\'%23006a4e\'/%3E%3Ccircle cx=\'450\' cy=\'300\' r=\'200\' fill=\'%23f42a41\'/%3E%3C/svg%3E")',
          backgroundSize: '150%',
        }}
      ></div>
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-off-white">
            {t('soleDistributorTitle')}
          </h2>
          <p className="text-medium-gray mt-4 max-w-2xl mx-auto text-lg">
            {t('soleDistributorSubtitle')}
          </p>
          <div className="mt-8">
             <Link 
                href="#/contact" 
                className="inline-block bg-bezzera-red text-off-white font-display font-semibold py-3 px-8 rounded-md text-lg transition-all duration-300 transform hover:scale-105 hover:bg-bezzera-red-dark shadow-lg shadow-bezzera-red/20"
              >
                {t('inquireNow')}
              </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoleDistributor;
