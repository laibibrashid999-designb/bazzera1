import React from 'react';
import Link from '../components/Link';
import { useTranslations } from '../hooks/useTranslations';

const NotFoundPage: React.FC = () => {
  const { t } = useTranslations();
  return (
    <div className="bg-off-white pt-24 text-brand-text-dark min-h-screen flex items-center justify-center">
      <div className="text-center p-6">
        <h1 className="text-9xl font-black text-bezzera-red tracking-tighter">404</h1>
        <h2 className="font-serif text-4xl font-bold text-brand-text-dark mt-4">{t('notFoundTitle')}</h2>
        <p className="text-brand-text-muted mt-4 max-w-md mx-auto">
          {t('notFoundSubtitle')}
        </p>
        <Link 
          href="#/" 
          className="mt-8 inline-block bg-bezzera-red hover:bg-bezzera-red-dark text-off-white font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
        >
          {t('goToHomepage')}
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;