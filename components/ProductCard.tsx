import React from 'react';
import type { Product } from '../types';
import Link from './Link';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { language } = useLanguage();
  const { t } = useTranslations();
  
  return (
    <Link 
      href={`#/product/${product.id}`} 
      className="block group bg-off-white rounded-lg overflow-hidden shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
      aria-label={`View details for ${product.name[language]}`}
    >
      <div className="aspect-[4/3] overflow-hidden p-4 bg-light-gray relative">
        <img 
          src={product.imageUrl} 
          alt={product.name[language]} 
          className="w-full h-full object-contain transition-transform duration-500 ease-in-out group-hover:scale-105" 
        />
      </div>
      <div className="p-6 text-charcoal">
        <span className="text-xs font-bold uppercase tracking-wider text-bezzera-red">{product.categoryLabel[language]}</span>
        <h3 className="font-display text-2xl font-bold mt-1 mb-2 leading-tight">{product.name[language]}</h3>
        <div className="flex justify-between items-center mt-4 pt-4 border-t border-black/5">
            <span className="text-sm font-semibold">{t('contactForPrice')}</span>
            <div className="flex items-center gap-1 text-sm font-semibold text-bezzera-red opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span>{t('viewDetails')}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
            </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
