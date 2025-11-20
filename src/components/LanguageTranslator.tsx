import { useState } from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';

const languages = [
  { code: 'en', name: 'English' },
  { code: 'ar', name: 'العربية' },
  { code: 'it', name: 'Italiano' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'zh-CN', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'el', name: 'Ελληνικά' },
  { code: 'he', name: 'עברית' },
  { code: 'ru', name: 'Русский' },
];

export default function LanguageTranslator() {
  const [showDropdown, setShowDropdown] = useState(false);
  const { currentLanguage, setLanguage } = useTranslation();

  const changeLanguage = (langCode: string) => {
    setLanguage(langCode);
    setShowDropdown(false);
  };

  const getCurrentLanguageName = () => {
    const lang = languages.find(l => l.code === currentLanguage);
    return lang ? lang.name : 'English';
  };

  return (
    <div className="relative">
      {/* Custom Language Selector */}
      <div className="relative">
        <button
          onClick={() => setShowDropdown(!showDropdown)}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-gray-200 hover:border-[#97756e] hover:bg-gray-50 transition-all duration-200 cursor-pointer group"
          aria-label="Change language"
        >
          <Globe className="w-4 h-4 text-[#97756e] group-hover:rotate-12 transition-transform" />
          <span className="font-['Inter:Medium',sans-serif] text-[13px] text-gray-700 hidden sm:inline whitespace-nowrap">
            {getCurrentLanguageName()}
          </span>
          <svg
            className={`w-4 h-4 text-gray-500 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown */}
        {showDropdown && (
          <div className="absolute top-full right-0 mt-2 w-[200px] bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-[200] max-h-[400px] overflow-y-auto">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => changeLanguage(lang.code)}
                className={`w-full text-left px-4 py-2.5 hover:bg-[#fdf0ea] transition-colors cursor-pointer flex items-center justify-between ${
                  currentLanguage === lang.code ? 'bg-[#fdf0ea] text-[#97756e]' : 'text-gray-700'
                }`}
              >
                <span className="font-['Inter:Regular',sans-serif] text-[14px]">
                  {lang.name}
                </span>
                {currentLanguage === lang.code && (
                  <svg className="w-4 h-4 text-[#97756e]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Click outside to close */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-[199]"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  );
}