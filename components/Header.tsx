import React, { useState, useEffect } from 'react';
import Link from './Link';
import Dropdown from './Dropdown';
import { PRODUCTS, PRODUCT_CATEGORIES, PHONE_NUMBER } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';

const LanguageToggle: React.FC = () => {
    const { language, toggleLanguage } = useLanguage();
    return (
        <div className="relative">
            <button 
                onClick={toggleLanguage} 
                className="flex items-center justify-center w-16 h-8 text-xs rounded-full border border-white/10 bg-charcoal-light hover:border-white/20 transition-all duration-300"
                aria-label="Toggle language"
            >
                <span className={`px-2 transition-all duration-300 ${language === 'en' ? 'text-off-white font-bold' : 'text-medium-gray'}`}>EN</span>
                <span className={`px-2 transition-all duration-300 ${language === 'bn' ? 'text-off-white font-bold' : 'text-medium-gray'}`}>BN</span>
            </button>
        </div>
    )
}

const MobileMenu: React.FC<{ isOpen: boolean; onClose: () => void; links: any[]; aboutLinks: any[] }> = ({ isOpen, onClose, links, aboutLinks }) => {
  const { t } = useTranslations();
  
  return (
    <div className={`fixed inset-0 z-40 bg-dark-bg transition-transform duration-500 ease-in-out md:hidden ${isOpen ? 'transform-none' : '-translate-y-full'}`}>
      <div className="container mx-auto px-6 h-full flex flex-col items-center justify-center text-center">
        <nav className="flex flex-col space-y-6 text-2xl font-display font-semibold">
          <Link href="#/" onClick={onClose}>{t('navHome')}</Link>
          <CollapsibleMobileMenu title={t('navMachines')} links={links} onClose={onClose} />
          <CollapsibleMobileMenu title={t('navBezzera')} links={aboutLinks} onClose={onClose} />
          <Link href="#/contact" onClick={onClose}>{t('navContact')}</Link>
        </nav>
        <div className="mt-12 flex flex-col items-center space-y-4 w-full">
          <LanguageToggle />
          <Link href="https://m.me/BezzeraBangladesh" className="bg-bezzera-red text-off-white font-bold py-3 px-8 rounded-md w-full max-w-xs">
            {t('orderNow')}
          </Link>
          <a href={`tel:${PHONE_NUMBER}`} className="border border-white/20 text-off-white font-bold py-3 px-8 rounded-md w-full max-w-xs">
            {t('callToKnowMore')}
          </a>
        </div>
      </div>
    </div>
  );
}

const CollapsibleMobileMenu: React.FC<{title: string, links: any[], onClose: () => void}> = ({ title, links, onClose }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-center w-full">
        {title}
        <svg className={`w-5 h-5 ml-2 transition-transform duration-200 ${isOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
      </button>
      {isOpen && (
        <div className="mt-4 space-y-4 text-lg font-medium text-medium-gray">
          {links.map((link, index) => {
             if (link.label === '---') return <hr key={index} className="border-t border-white/10 my-2" />;
             return (
              <Link key={link.href} href={link.href} onClick={onClose} className={`block ${link.isCategory ? 'font-bold text-off-white' : ''}`}>
                {link.label}
              </Link>
             )
          })}
        </div>
      )}
    </div>
  );
};

// FIX: Define HeaderProps interface to resolve the "Cannot find name 'HeaderProps'" error.
interface HeaderProps {
  currentHash: string;
}

const Header: React.FC<HeaderProps> = ({ currentHash }) => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language } = useLanguage();
  const { t } = useTranslations();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const machineLinks = [
    { href: '#/products/all', label: t('allMachines'), isCategory: true },
    ...Object.entries(PRODUCT_CATEGORIES)
      .filter(([key]) => key !== 'all')
      .map(([key, label]) => ({ href: `#/products/${key}`, label: label[language], isCategory: true })),
    { href: '#', label: '---', isCategory: true },
    ...PRODUCTS.map(p => ({ href: `#/product/${p.id}`, label: p.name[language], isCategory: false })),
  ];

  const aboutLinks = [
    { href: '#/about/company', label: t('navAboutCompany') },
    { href: '#/about/production', label: t('navAboutProduction') },
    { href: '#/about/tradeshows', label: t('navTradeShows') },
  ];
  
  const isMachinesActive = currentHash.startsWith('#/products') || currentHash.startsWith('#/product');
  const isAboutActive = currentHash.startsWith('#/about');

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-charcoal/95 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link href="#/" className="relative z-50 transition-transform duration-300 hover:scale-105">
               <img 
                 src="https://res.cloudinary.com/dy80ftu9k/image/upload/v1756530558/LogoBezzeraVintage_1_zv3y7e.png" 
                 alt="Bezzera Logo" 
                 className="h-16 w-auto" 
               />
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#/" className={`font-display font-semibold text-sm uppercase tracking-wider transition-colors duration-300 ${currentHash === '#/' ? 'text-off-white' : 'text-medium-gray hover:text-off-white'}`}>
                {t('navHome')}
              </Link>
              <Dropdown title={t('navMachines')} links={machineLinks} currentHash={currentHash} isActive={isMachinesActive} />
              <Dropdown title={t('navBezzera')} links={aboutLinks} currentHash={currentHash} isActive={isAboutActive} />
              <Link href="#/contact" className={`font-display font-semibold text-sm uppercase tracking-wider transition-colors duration-300 ${currentHash === '#/contact' ? 'text-off-white' : 'text-medium-gray hover:text-off-white'}`}>
                {t('navContact')}
              </Link>
            </nav>

            <div className="flex items-center gap-4">
               <div className="hidden md:flex items-center gap-4">
                  <LanguageToggle />
                  <Link href="https://m.me/BezzeraBangladesh" className="bg-bezzera-red text-off-white font-display font-semibold py-2 px-6 rounded-md text-sm transition-all duration-300 hover:scale-105 hover:bg-bezzera-red-dark">
                    {t('orderNow')}
                  </Link>
               </div>
               
               <button 
                 onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} 
                 className="md:hidden z-50 p-2"
                 aria-label="Toggle mobile menu"
               >
                <div className="relative w-6 h-6">
                  <span className={`absolute block w-6 h-0.5 bg-off-white transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 top-3' : 'top-1.5'}`} />
                  <span className={`absolute block w-6 h-0.5 bg-off-white transition-all duration-300 top-3 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                  <span className={`absolute block w-6 h-0.5 bg-off-white transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 top-3' : 'top-5'}`} />
                </div>
               </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setMobileMenuOpen(false)} links={machineLinks} aboutLinks={aboutLinks} />
    </>
  );
};

export default Header;