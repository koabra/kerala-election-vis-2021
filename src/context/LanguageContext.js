'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '@/utils/translations';

const LanguageContext = createContext();

import { nameTranslations } from '@/utils/nameTranslations';

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  // Load saved preference on mount
  useEffect(() => {
    const storedLang = localStorage.getItem('language');
    if (storedLang) {
      setLanguage(storedLang);
    }
  }, []);

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ml' : 'en';
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  const transliterateName = (name) => {
    if (language === 'en' || !name) return name;
    
    const upperName = name.toUpperCase().trim();
    
    // 1. Direct match
    if (nameTranslations[upperName]) return nameTranslations[upperName];

    // 2. Split match (only if all parts are found, to avoid mixed script)
    // Exception: Initials like P. or K. mapped to Malayalam letters if possible? 
    // For now, let's try to map generic words.
    // Split by space, dot, or colon to handle K.P. or ADV: cases
    const parts = upperName.split(/[\s.:]+/).filter(p => p.length > 0);
    const translatedParts = parts.map(part => {
        if (nameTranslations[part]) return nameTranslations[part];
        return null;
    });

    if (translatedParts.every(p => p !== null)) {
        return translatedParts.join(' ');
    }

    return name;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t, transliterateName }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
