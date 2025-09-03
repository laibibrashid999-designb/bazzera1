import React, { useState, useEffect, useCallback } from 'react';
import { GALLERY_IMAGES, ChevronLeftIcon, ChevronRightIcon } from '../constants';
import { useTranslations } from '../hooks/useTranslations';

const Gallery: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useTranslations();

  const nextSlide = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % GALLERY_IMAGES.length);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };
  
  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-off-white">
            {t('galleryTitle')}{' '}
            <span className="text-bezzera-red">{t('galleryTitleSpan')}</span> {t('galleryTitleSpan2')}
          </h2>
          <p className="text-medium-gray mt-4 text-lg">{t('gallerySubtitle')}</p>
        </div>
        
        <div className="relative h-[300px] md:h-[550px]">
          <div className="relative w-full h-full overflow-hidden">
            {GALLERY_IMAGES.map((src, index) => (
              <div
                key={src}
                className="absolute w-full h-full transition-opacity duration-700 ease-in-out"
                style={{ opacity: index === currentIndex ? 1 : 0 }}
              >
                <img
                  src={src}
                  alt={`Bezzera machine view ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-charcoal/80 backdrop-blur-sm rounded-full p-3 text-off-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-bezzera-red active:scale-95"
            aria-label="Previous image"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-charcoal/80 backdrop-blur-sm rounded-full p-3 text-off-white shadow-lg transition-all duration-300 hover:scale-110 hover:bg-bezzera-red active:scale-95"
            aria-label="Next image"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
