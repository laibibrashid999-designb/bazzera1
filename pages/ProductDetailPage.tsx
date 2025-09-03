import React from 'react';
import { PRODUCTS, PHONE_NUMBER } from '../constants';
import Link from '../components/Link';
import NotFoundPage from './NotFoundPage';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';

// FIX: Define ProductDetailPageProps interface to resolve the "Cannot find name 'ProductDetailPageProps'" error.
interface ProductDetailPageProps {
  id?: string;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ id }) => {
  const product = PRODUCTS.find(p => p.id === Number(id));
  const { language } = useLanguage();
  const { t } = useTranslations();

  if (!product) {
    return <NotFoundPage />;
  }

  return (
    <div className="bg-light-gray pt-36 pb-20 text-charcoal">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="bg-off-white p-4 md:p-8 rounded-lg shadow-lg">
            <img src={product.imageUrl} alt={product.name[language]} className="w-full h-auto object-contain rounded-md" />
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-bezzera-red/10 text-bezzera-red text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {product.categoryLabel[language]}
              </span>
              <span className="bg-charcoal/10 text-charcoal text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                {product.ratingLabel[language]}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-charcoal my-3">{product.name[language]}</h1>
            <p className="text-lg text-medium-gray leading-relaxed mb-8">{product.description[language]}</p>
            <div className="bg-off-white border border-black/5 p-6 rounded-lg text-center">
                <h3 className="text-2xl font-bold text-charcoal mb-4">{t('contactForPrice')}</h3>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="https://m.me/BezzeraBangladesh" className="bg-bezzera-red hover:bg-bezzera-red-dark text-off-white font-bold py-3 px-8 rounded-md transition-all duration-300 transform hover:scale-105 w-full sm:w-auto">
                        {t('orderOnFacebook')}
                    </Link>
                    <a href={`tel:${PHONE_NUMBER}`} className="border-2 border-charcoal text-charcoal font-bold py-3 px-8 rounded-md hover:bg-charcoal hover:text-off-white transition-all duration-300 w-full sm:w-auto">
                        {t('callToKnowMore')}
                    </a>
                </div>
            </div>
          </div>
        </div>

        {product.specs && (
          <div className="mt-24 max-w-4xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-charcoal text-center mb-10">{t('technicalSpecs')} <span className="text-bezzera-red">{t('technicalSpecsSpan')}</span></h2>
            <div className="bg-off-white rounded-lg border border-black/5 overflow-hidden shadow-sm">
               <dl>
                {Object.entries(product.specs).map(([key, value], index) => (
                  <div key={key} className={`px-6 py-4 grid grid-cols-1 sm:grid-cols-3 sm:gap-4 ${index % 2 !== 0 ? 'bg-light-gray/50' : 'bg-off-white'}`}>
                    <dt className="text-sm font-medium text-charcoal">{key}</dt>
                    <dd className="mt-1 text-sm text-medium-gray sm:mt-0 sm:col-span-2">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;