import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

type TranslationKey = keyof typeof translations;

export const useTranslations = () => {
  const { language } = useLanguage();

  const t = (key: TranslationKey) => {
    return translations[key][language] || translations[key]['en'];
  };

  return { t, language };
};
