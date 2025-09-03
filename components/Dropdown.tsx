import React, { useState } from 'react';
import Link from './Link';
import { useLanguage } from '../contexts/LanguageContext';

interface DropdownLink {
  href: string;
  label: string;
  isCategory?: boolean;
}

interface DropdownProps {
  title: string;
  links: DropdownLink[];
  currentHash: string;
  isActive: boolean;
}

const Dropdown: React.FC<DropdownProps> = ({ title, links, currentHash, isActive }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();

  const getTranslatedLabel = (label: string) => {
    // Translations are now handled in Header.tsx before being passed down.
    // This component can just render the label it receives.
    return label;
  }

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button className={`font-display font-semibold text-sm uppercase tracking-wider transition-colors duration-300 flex items-center ${isActive ? 'text-bezzera-red' : 'text-medium-gray hover:text-off-white'}`}>
        {title}
        <svg className={`w-4 h-4 ml-1 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
      </button>
      {isOpen && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 w-64 pt-4 -mt-1">
          <div className="bg-charcoal-light border border-white/10 rounded-lg shadow-2xl p-2 z-50 max-h-96 overflow-y-auto scrollbar-hide">
            {links.map((link, index) => {
              if (link.label === '---') {
                return <hr key={index} className="border-t border-white/10 my-2" />;
              }
              return (
                <Link
                  key={`${link.href}-${language}`}
                  href={link.href}
                  className={`block px-4 py-2 text-sm w-full text-left rounded-md transition-colors duration-200 ${link.isCategory ? 'font-bold text-off-white' : 'text-medium-gray'} ${
                    currentHash === link.href 
                    ? 'bg-bezzera-red/10 text-bezzera-red' 
                    : 'hover:bg-white/5 hover:text-off-white'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {getTranslatedLabel(link.label)}
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
