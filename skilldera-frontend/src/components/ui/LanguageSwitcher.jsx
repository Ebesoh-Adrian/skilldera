import React, { useState, useRef, useEffect } from 'react';
import Icon from 'components/AppIcon';

const LanguageSwitcher = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'fr', label: 'Français', flag: '🇫🇷' }
  ];

  const currentLang = languages?.find(lang => lang?.code === currentLanguage);

  useEffect(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem('skilldera-language');
    if (savedLanguage && languages?.find(lang => lang?.code === savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef?.current && !dropdownRef?.current?.contains(event?.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (languageCode) => {
    setCurrentLanguage(languageCode);
    localStorage.setItem('skilldera-language', languageCode);
    setIsOpen(false);
    
    // Here you would typically trigger i18next language change
    // i18n.changeLanguage(languageCode);
  };

  const handleKeyDown = (event, languageCode) => {
    if (event?.key === 'Enter' || event?.key === ' ') {
      event?.preventDefault();
      handleLanguageChange(languageCode);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 rounded-md hover:bg-muted/50"
        aria-label="Select language"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <span className="text-base">{currentLang?.flag}</span>
        <span className="hidden sm:inline">{currentLang?.label}</span>
        <Icon 
          name="ChevronDown" 
          size={16} 
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-popover border border-border rounded-md shadow-elevation-3 animate-slide-down z-50">
          <div className="py-1" role="menu" aria-orientation="vertical">
            {languages?.map((language) => (
              <button
                key={language?.code}
                onClick={() => handleLanguageChange(language?.code)}
                onKeyDown={(e) => handleKeyDown(e, language?.code)}
                className={`w-full flex items-center space-x-3 px-4 py-2 text-sm transition-colors duration-200 hover:bg-muted/50 ${
                  currentLanguage === language?.code
                    ? 'text-primary bg-muted/30' :'text-popover-foreground'
                }`}
                role="menuitem"
                tabIndex={0}
              >
                <span className="text-base">{language?.flag}</span>
                <span>{language?.label}</span>
                {currentLanguage === language?.code && (
                  <Icon name="Check" size={16} className="ml-auto text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;