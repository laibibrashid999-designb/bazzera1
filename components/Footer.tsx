import React from 'react';
import Link from './Link';
import { useTranslations } from '../hooks/useTranslations';
import { DISPLAY_PHONE_NUMBER, PHONE_NUMBER } from '../constants';

const Footer: React.FC = () => {
  const { t } = useTranslations();
  return (
    <footer className="bg-charcoal text-medium-gray relative">
      <div className="container mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="flex flex-col md:col-span-2">
            <Link href="#/" className="text-3xl font-bold tracking-tighter text-off-white uppercase">
              <img src="https://res.cloudinary.com/dy80ftu9k/image/upload/v1756530558/LogoBezzeraVintage_1_zv3y7e.png" alt="Bezzera Logo" className="h-20 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm">
              {t('footerSlogan')}
            </p>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-off-white tracking-wider mb-4">{t('quickLinks')}</h3>
            <nav className="flex flex-col space-y-3 text-sm">
                <Link href="#/" className="hover:text-bezzera-red transition-colors duration-300">{t('navHome')}</Link>
                <Link href="#/products/all" className="hover:text-bezzera-red transition-colors duration-300">{t('navMachines')}</Link>
                <Link href="#/about/company" className="hover:text-bezzera-red transition-colors duration-300">{t('footerAbout')}</Link>
                <Link href="#/contact" className="hover:text-bezzera-red transition-colors duration-300">{t('navContact')}</Link>
            </nav>
          </div>

          {/* Contact and Social */}
          <div>
            <h3 className="font-display font-semibold text-off-white tracking-wider mb-4">{t('contactUs')}</h3>
             <div className="flex flex-col space-y-3 text-sm">
                <a href={`tel:${PHONE_NUMBER}`} className="hover:text-bezzera-red transition-colors duration-300">{DISPLAY_PHONE_NUMBER}</a>
                <a href="https://www.facebook.com/BezzeraBangladesh" className="hover:text-bezzera-red transition-colors duration-300" target="_blank" rel="noopener noreferrer">{t('facebook')}</a>
            </div>
            <h3 className="font-display font-semibold text-off-white tracking-wider mt-6 mb-4">{t('followUs')}</h3>
            <div className="flex space-x-4 text-sm">
              <a href="https://www.instagram.com/bezzera_milano_1901/" className="hover:text-bezzera-red transition-colors duration-300" target="_blank" rel="noopener noreferrer">{t('instagram')}</a>
              <a href="https://x.com/BezzeraS" className="hover:text-bezzera-red transition-colors duration-300" target="_blank" rel="noopener noreferrer">{t('twitter')}</a>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-6 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Bezzera. {t('copyright')}</p>
          <p className="mt-1 opacity-60">Powered by Espresso World BD</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
