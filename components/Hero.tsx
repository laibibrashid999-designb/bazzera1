import React from 'react';
import Link from './Link';
import { useTranslations } from '../hooks/useTranslations';

const Hero: React.FC = () => {
  const { t } = useTranslations();

  return (
    <section className="relative bg-dark-bg min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-75">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          poster="https://res.cloudinary.com/dx2l1ri8h/image/upload/v1756527502/sample/VICTORIA%202G%20TOTAL%20WHITE%20%28Copy%29.webp"
        >
          <source src="https://res.cloudinary.com/dy80ftu9k/video/upload/q_auto:good,f_auto,vc_auto/v1756907502/Generated_File_September_03_2025_-_7_01PM_u9vcf7.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/40 to-transparent"></div>
      </div>
      
      <div className="relative z-10 container mx-auto px-6 text-center text-off-white flex flex-col items-center">
        <div className="max-w-4xl">
           <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
              <div className="block overflow-hidden pb-2">
                <span className="inline-block animate-fade-in-up" style={{ animation: 'revealUp 1s ease-out forwards', animationDelay: '0.2s', transform: 'translateY(100%)' }}>
                  {t('heroTitle')}
                </span>
              </div>
              <div className="block overflow-hidden">
                <span className="inline-block text-bezzera-red" style={{ animation: 'revealUp 1s ease-out forwards', animationDelay: '0.5s', transform: 'translateY(100%)' }}>
                  {t('heroTitleSpan')}
                </span>
              </div>
          </h1>

          <p 
            className="mt-6 text-lg md:text-xl text-medium-gray max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: '1s', opacity: 0 }}
          >
            {t('heroSubtitle')}
          </p>

          <div 
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
             style={{ animationDelay: '1.2s', opacity: 0 }}
          >
            <Link
              href="https://m.me/BezzeraBangladesh"
              className="bg-bezzera-red text-off-white font-display font-semibold py-4 px-8 rounded-md text-lg transition-all duration-300 transform hover:scale-105 hover:bg-bezzera-red-dark shadow-lg shadow-bezzera-red/20"
            >
              {t('orderOnFacebook')}
            </Link>
            <Link
              href="#/products/all"
              className="bg-charcoal-light border border-white/10 text-off-white font-display font-semibold py-4 px-8 rounded-md text-lg transition-all duration-300 hover:scale-105 hover:bg-charcoal hover:border-white/20"
            >
              Explore Machines
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-6 h-10 border-2 border-white/40 rounded-full">
            <div className="w-1 h-2 bg-white/60 rounded-full mx-auto mt-2 animate-pulse"></div>
          </div>
        </div>
    </section>
  );
};

export default Hero;