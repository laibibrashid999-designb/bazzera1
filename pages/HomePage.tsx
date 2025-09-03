import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Cta from '../components/Cta';
import FeaturedProducts from '../components/FeaturedProducts';
import SoleDistributor from '../components/SoleDistributor';

const AngledSection: React.FC<{ children: React.ReactNode, className?: string, skewClassName?: string }> = ({ children, className = '', skewClassName = 'bg-dark-bg' }) => {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute top-0 left-0 w-full h-full transform -skew-y-2 origin-top-left -z-10 ${skewClassName}" />
      {children}
    </div>
  )
};

// FIX: Reverted to a function declaration to ensure the component is hoisted, resolving an export error that occurred with the const arrow function syntax.
function HomePage() {
  return (
    <>
      <Hero />
      <div className="relative pt-20 -mt-20">
        <AngledSection skewClassName='bg-dark-bg'>
          <Features />
        </AngledSection>
        <AngledSection skewClassName='bg-charcoal'>
          <SoleDistributor />
        </AngledSection>
        <AngledSection skewClassName='bg-light-gray'>
          <FeaturedProducts />
        </AngledSection>
        <AngledSection skewClassName='bg-dark-bg'>
          <Gallery />
        </AngledSection>
         <AngledSection skewClassName='bg-charcoal'>
          <Testimonials />
        </AngledSection>
        <AngledSection skewClassName='bg-dark-bg'>
           <Cta />
        </AngledSection>
      </div>
    </>
  );
}

export default HomePage;