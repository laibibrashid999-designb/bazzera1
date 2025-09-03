import React from 'react';
import type { Product } from '../types';
import Link from './Link';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';

interface GridProductCardProps {
  product: Product;
  isHero?: boolean;
}

const GridProductCard: React.FC<GridProductCardProps> = ({ product, isHero = false }) => {
  const { language } = useLanguage();
  const { t } = useTranslations();

  if (isHero) {
    return (
      <Link href={`#/product/${product.id}`} className="block group w-full h-full">
        <div className="relative bg-off-white rounded-lg overflow-hidden transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-bezzera-red/20 h-full flex flex-col md:flex-row">
          <div className="md:w-1/2 h-80 md:h-full overflow-hidden bg-light-gray flex items-center justify-center p-4">
            <img 
              src={product.imageUrl} 
              alt={product.name[language]} 
              className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" 
            />
          </div>
          <div className="md:w-1/2 p-8 flex flex-col justify-center">
            <div>
              <span className="bg-bezzera-red/10 text-bezzera-red text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {product.categoryLabel[language]}
              </span>
            </div>
            <h3 className="font-display text-3xl font-bold text-charcoal mt-3 mb-2">{product.name[language]}</h3>
            <p className="text-medium-gray text-base mb-6">{product.description[language]}</p>
            <div className="mt-auto flex justify-between items-center pt-4 border-t border-black/5">
              <span className="text-sm font-semibold text-charcoal">{t('contactForPrice')}</span>
              <div className="text-bezzera-red font-semibold text-sm flex items-center gap-1 transition-transform duration-300 transform group-hover:translate-x-0">
                {t('viewDetails')}
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <div className="block group bg-off-white rounded-lg overflow-hidden transition-all duration-300 shadow-md hover:shadow-2xl hover:-translate-y-1 flex flex-col h-full hover:shadow-bezzera-red/10">
      <div className="relative overflow-hidden aspect-square bg-light-gray p-4">
        <img 
          src={product.imageUrl} 
          alt={product.name[language]} 
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" 
        />
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex-grow">
          <span className="bg-bezzera-red/10 text-bezzera-red text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            {product.categoryLabel[language]}
          </span>
          <h3 className="font-display text-xl font-bold text-charcoal mt-3 mb-2 leading-tight">{product.name[language]}</h3>
        </div>
        <div className="relative mt-4 h-10">
          <Link 
            href={`#/product/${product.id}`} 
            className="absolute bottom-0 left-0 w-full bg-charcoal text-off-white font-semibold text-sm py-2 px-4 rounded-md text-center transition-all duration-300 opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
          >
            {t('viewDetails')}
          </Link>
          <div className="absolute bottom-0 left-0 w-full flex justify-between items-center transition-opacity duration-300 group-hover:opacity-0">
            <span className="text-sm font-semibold text-charcoal">{t('contactForPrice')}</span>
            <span className="text-xs text-medium-gray">{product.ratingLabel[language]}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GridProductCard;
