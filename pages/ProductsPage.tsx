import React, { useRef, useState, useEffect } from 'react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../constants';
import GridProductCard from '../components/GridProductCard';
import Link from '../components/Link';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';

interface ProductsPageProps {
  category: string;
}

const ProductsPage: React.FC<ProductsPageProps> = ({ category = 'all' }) => {
  const { language } = useLanguage();
  const { t } = useTranslations();

  const filteredProducts = category === 'all' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === category);

  return (
    <div className="bg-light-gray pt-24 min-h-screen text-charcoal">
      
      <header className="py-20 text-center border-b border-black/5">
        <div className="container mx-auto px-6">
          <h1 className="font-display text-5xl md:text-6xl font-bold">
            {t('productsTitle')} <span className="text-bezzera-red">{t('productsTitleSpan')}</span>
          </h1>
          <p className="text-medium-gray mt-4 max-w-2xl mx-auto text-lg">
            {t('productsSubtitle')}
          </p>
        </div>
      </header>

      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          
          <aside className="lg:col-span-1">
            <div className="sticky top-28">
              <h3 className="font-display font-bold text-xl mb-4 text-charcoal">Categories</h3>
              <nav className="flex flex-col space-y-2">
                {Object.entries(PRODUCT_CATEGORIES).map(([key, label]) => (
                  <Link 
                    key={key} 
                    href={`#/products/${key}`}
                    className={`block px-4 py-2 text-sm font-semibold rounded-md transition-all duration-200 ${
                      category === key 
                        ? 'bg-bezzera-red text-off-white shadow-md' 
                        : 'text-medium-gray hover:bg-off-white hover:text-charcoal'
                    }`}
                  >
                    {label[language]}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <main className="lg:col-span-3">
            {filteredProducts.length > 0 ? (
              <div 
                key={category}
                className="grid grid-cols-1 md:grid-cols-2 gap-8"
              >
                {filteredProducts.map((product, index) => (
                  <div 
                    key={product.id} 
                    className={`animate-gridItemFadeInUp ${index === 0 ? 'md:col-span-2' : ''}`}
                    style={{ animationDelay: `${index * 80}ms`, opacity: 0 }}
                  >
                    <GridProductCard product={product} isHero={index === 0} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-medium-gray py-16">
                  <h3 className="text-2xl font-semibold">{t('noProductsFound')}</h3>
                  <p className="mt-2">{t('noProductsInCategory')}</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default ProductsPage;
