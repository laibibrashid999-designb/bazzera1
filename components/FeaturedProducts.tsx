import React, { useState, useRef, useEffect, useCallback } from 'react';
import { PRODUCTS } from '../constants';
import ProductCard from './ProductCard';
import Link from './Link';
import { useTranslations } from '../hooks/useTranslations';

const FeaturedProducts: React.FC = () => {
  const allProductsDoubled = [...PRODUCTS, ...PRODUCTS, ...PRODUCTS];
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const [isHovering, setIsHovering] = useState(false);
  const { t } = useTranslations();

  const loop = useCallback(() => {
    if (scrollContainerRef.current && !isHovering) {
      const el = scrollContainerRef.current;
      if (el.scrollLeft >= el.scrollWidth / 2) {
        el.scrollLeft = 0;
      } else {
        el.scrollLeft += 0.5;
      }
    }
    animationRef.current = requestAnimationFrame(loop);
  }, [isHovering]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(loop);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [loop]);

  return (
    <section 
      id="featured-products" 
      className="py-20 md:py-28 bg-light-gray"
    >
      <div className="relative z-10">
        <div className="container mx-auto px-6 mb-16">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal mb-4">
              {t('featuredTitle')} <span className="text-bezzera-red">{t('featuredTitleSpan')}</span>
            </h2>
            <p className="text-lg text-medium-gray max-w-2xl mx-auto">
              {t('featuredSubtitle')}
            </p>
          </div>
        </div>
        
        <div 
          className="w-full group relative"
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          <div 
            ref={scrollContainerRef}
            className="flex gap-8 py-4 px-6 overflow-x-auto scrollbar-hide"
          >
              {allProductsDoubled.map((product, index) => (
                 <div 
                   key={`${product.id}-${index}`} 
                   className="flex-shrink-0 w-80 md:w-96"
                 >
                   <ProductCard product={product} />
                 </div>
              ))}
          </div>
          <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-light-gray to-transparent pointer-events-none"></div>
          <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-light-gray to-transparent pointer-events-none"></div>
        </div>
        
        <div className="container mx-auto px-6 mt-16 text-center">
            <Link 
              href="#/products/all" 
              className="group relative inline-flex items-center gap-2 bg-charcoal text-off-white font-display font-semibold py-3 px-8 rounded-md text-base transition-all duration-300 transform hover:scale-105 hover:bg-black"
            >
              <span>View All Machines</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
