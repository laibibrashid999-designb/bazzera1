import React from 'react';
import type { Testimonial } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

// FIX: Define TestimonialCardProps interface to resolve "Cannot find name 'TestimonialCardProps'" error.
interface TestimonialCardProps {
  testimonial: Testimonial;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  const { language } = useLanguage();

  return (
    <div className="bg-charcoal-light p-8 rounded-lg h-full flex flex-col relative overflow-hidden border border-white/10">
      <svg 
        className="absolute top-6 left-6 w-16 h-16 text-white/5" 
        fill="currentColor" 
        viewBox="0 0 32 32" 
        aria-hidden="true"
      >
        <path d="M9.33 8.7a2.67 2.67 0 1 1-2.66-2.67A2.67 2.67 0 0 1 9.33 8.7ZM22.67 8.7a2.67 2.67 0 1 1-2.67-2.67A2.67 2.67 0 0 1 22.67 8.7Z" />
        <path d="M16.03 14.89a1 1 0 0 1-1-1.1c.9-3.4 3.73-5.83 7.3-5.83a1 1 0 0 1 0 2c-2.6 0-4.8 1.77-5.43 4.07a1 1 0 0 1-1.04.86h.17ZM2.67 14.89a1 1 0 0 1-1-1.1c.9-3.4 3.73-5.83 7.3-5.83a1 1 0 1 1 0 2c-2.6 0-4.8 1.77-5.43 4.07a1 1 0 0 1-1.04.86h.17Z" />
      </svg>
      <div className="relative z-10 flex-grow flex flex-col">
        <p className="text-off-white text-lg mb-6 flex-grow">"{testimonial.quote[language]}"</p>
        <div className="flex items-center mt-auto pt-6 border-t border-white/10">
          <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
          <div>
            <p className="font-display font-semibold text-off-white">{testimonial.name}</p>
            <p className="text-sm text-bezzera-red">{testimonial.title[language]}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;