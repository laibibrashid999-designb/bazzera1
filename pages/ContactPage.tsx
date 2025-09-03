import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import Link from '../components/Link';
import { DISPLAY_PHONE_NUMBER, PHONE_NUMBER } from '../constants';

const ContactPage: React.FC = () => {
  const { t } = useTranslations();

  return (
    <div className="bg-dark-bg pt-32 pb-20 min-h-screen">
      <section id="contact">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-off-white">{t('contactTitle')} <span className="text-bezzera-red">{t('contactTitleSpan')}</span></h1>
            <p className="text-medium-gray mt-4 max-w-2xl mx-auto text-lg">{t('contactSubtitle')}</p>
          </div>
          
          <div className="max-w-2xl mx-auto bg-charcoal text-off-white p-8 sm:p-12 rounded-lg shadow-2xl border border-white/10">
            <div className="text-center">
              <h2 className="text-3xl font-display font-bold mb-8">{t('contactInfo')}</h2>
              <div className="space-y-8 max-w-md mx-auto">
                <div>
                  <h3 className="text-medium-gray font-semibold uppercase text-sm tracking-wider">{t('phone')}</h3>
                  <a href={`tel:${PHONE_NUMBER}`} className="hover:text-bezzera-red text-xl font-semibold transition-colors">{DISPLAY_PHONE_NUMBER}</a>
                </div>
                 <div>
                  <h3 className="text-medium-gray font-semibold uppercase text-sm tracking-wider">{t('facebook')}</h3>
                   <a href="https://m.me/BezzeraBangladesh" target="_blank" rel="noopener noreferrer" className="hover:text-bezzera-red text-xl font-semibold transition-colors">Espresso World BD</a>
                </div>
              </div>
              <div className="mt-12">
                 <Link href="https://m.me/BezzeraBangladesh" className="inline-block bg-bezzera-red text-off-white font-bold py-3 px-10 rounded-md text-lg uppercase tracking-wider transition-all duration-300 transform hover:scale-105 hover:bg-bezzera-red-dark shadow-lg">
                    {t('orderOnFacebook')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
