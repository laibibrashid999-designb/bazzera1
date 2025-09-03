import React from 'react';
import { TESTIMONIALS } from '../constants';
import TestimonialCard from './TestimonialCard';
import { useTranslations } from '../hooks/useTranslations';

const Testimonials: React.FC = () => {
  const { t } = useTranslations();
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-charcoal">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-off-white">{t('testimonialsTitle')} <span className="text-bezzera-red">{t('testimonialsTitleSpan')}</span></h2>
          <p className="text-medium-gray mt-4 text-lg">{t('testimonialsSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
             <div 
              key={index}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 150}ms`, opacity: 0 }}
            >
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
