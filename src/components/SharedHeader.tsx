import { useNavigate, useLocation } from 'react-router-dom';
import { User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import imgLogo from "figma:asset/bf8bc585f22ec4b78c4dce94735ae537b827d118.png";
import AccountModal from './AccountModal';
import LanguageTranslator from './LanguageTranslator';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

export default function SharedHeader() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [user, setUser] = useState<{ email: string; isAdmin: boolean } | null>(null);
  const { currentLanguage } = useTranslation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const handleLogin = (email: string, password: string, isAdmin: boolean) => {
    setUser({ email, isAdmin });
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleNavigate = (path: string) => {
    navigate(path);
    setShowMobileMenu(false);
  };

  return (
    <>
    <div className="bg-white h-[77px] relative shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] shrink-0 w-full z-50">
      <div className="size-full">
        <div className="box-border flex items-center justify-between h-[77px] pb-0 pt-[10px] px-4 sm:px-6 lg:px-[60px] xl:px-[80px] relative w-full">
          {/* Logo */}
          <div className="flex items-center gap-[8px] cursor-pointer" onClick={() => navigate('/')}>
            <img 
              alt="Grant Expedition Logo" 
              className="h-[40px] w-[50px] sm:h-[49px] sm:w-[61px] object-contain" 
              src={imgLogo} 
            />
            <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] text-[16px] sm:text-[18px] lg:text-[20px] text-black tracking-[-0.3125px] hidden sm:block whitespace-nowrap">
              Grant Expedition
            </p>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex gap-[10px] xl:gap-[14px] 2xl:gap-[20px] items-center h-[36px] flex-wrap">
            <button
              onClick={() => navigate('/')}
              className={`font-['Volkhov:Bold',sans-serif] leading-[24px] text-[13px] xl:text-[14px] 2xl:text-[15px] tracking-[-0.3125px] transition-colors whitespace-nowrap ${
                isActive('/') ? 'text-black' : 'text-[#364153]'
              } hover:text-black cursor-pointer`}
            >
              {translate('Home', currentLanguage)}
            </button>

            <button
              onClick={() => navigate('/about')}
              className={`font-['Volkhov:Bold',sans-serif] leading-[24px] text-[13px] xl:text-[14px] 2xl:text-[15px] tracking-[-0.3125px] transition-colors whitespace-nowrap ${
                isActive('/about') ? 'text-black' : 'text-[#364153]'
              } hover:text-black cursor-pointer`}
            >
              {translate('About', currentLanguage)}
            </button>

            <button
              onClick={() => navigate('/tours')}
              className={`font-['Volkhov:Bold',sans-serif] leading-[24px] text-[13px] xl:text-[14px] 2xl:text-[15px] tracking-[-0.3125px] transition-colors whitespace-nowrap ${
                isActive('/tours') ? 'text-black' : 'text-[#364153]'
              } hover:text-black cursor-pointer`}
            >
              {translate('Tours', currentLanguage)}
            </button>

            <button
              onClick={() => navigate('/reviews')}
              className={`font-['Volkhov:Bold',sans-serif] leading-[24px] text-[13px] xl:text-[14px] 2xl:text-[15px] tracking-[-0.3125px] transition-colors whitespace-nowrap ${
                isActive('/reviews') ? 'text-black' : 'text-[#364153]'
              } hover:text-black cursor-pointer`}
            >
              {translate('Reviews', currentLanguage)}
            </button>

            <button
              onClick={() => navigate('/contact')}
              className={`font-['Volkhov:Bold',sans-serif] leading-[24px] text-[13px] xl:text-[14px] 2xl:text-[15px] tracking-[-0.3125px] transition-colors whitespace-nowrap ${
                isActive('/contact') ? 'text-black' : 'text-[#364153]'
              } hover:text-black cursor-pointer`}
            >
              {translate('Contact', currentLanguage)}
            </button>

            <button
              onClick={() => navigate('/book')}
              className="bg-[#97756e] flex gap-[6px] items-center justify-center px-[12px] xl:px-[14px] py-[8px] rounded-[8px] h-[36px] hover:bg-[#8a6961] transition-colors cursor-pointer whitespace-nowrap"
            >
              <p className="font-['Volkhov:Bold',sans-serif] leading-[20px] text-[12px] xl:text-[13px] text-white tracking-[-0.1504px]">
                {translate('Book Now', currentLanguage)}
              </p>
            </button>

            {/* Language Translator */}
            <LanguageTranslator />

            {/* Account Button */}
            <button
              onClick={() => setShowAccountModal(true)}
              className="bg-white border-2 border-[#97756e] flex gap-[6px] items-center justify-center px-[12px] xl:px-[14px] py-[8px] rounded-[8px] h-[36px] hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
            >
              <User size={15} className="text-[#97756e]" />
              <p className="font-['Volkhov:Bold',sans-serif] leading-[20px] text-[12px] xl:text-[13px] text-[#97756e] tracking-[-0.1504px]">
                {user ? (user.isAdmin ? 'Admin' : translate('Account', currentLanguage)) : translate('Login', currentLanguage)}
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="lg:hidden absolute top-[77px] left-0 right-0 bg-white shadow-lg border-t border-gray-200 z-50">
          <div className="flex flex-col p-4 gap-2">
            <button
              onClick={() => handleNavigate('/')}
              className={`font-['Volkhov:Bold',sans-serif] text-[16px] py-3 px-4 rounded-lg text-left transition-colors ${
                isActive('/') ? 'bg-gray-100 text-black' : 'text-[#364153] hover:bg-gray-50'
              }`}
            >
              {translate('Home', currentLanguage)}
            </button>

            <button
              onClick={() => handleNavigate('/about')}
              className={`font-['Volkhov:Bold',sans-serif] text-[16px] py-3 px-4 rounded-lg text-left transition-colors ${
                isActive('/about') ? 'bg-gray-100 text-black' : 'text-[#364153] hover:bg-gray-50'
              }`}
            >
              {translate('About', currentLanguage)}
            </button>

            <button
              onClick={() => handleNavigate('/tours')}
              className={`font-['Volkhov:Bold',sans-serif] text-[16px] py-3 px-4 rounded-lg text-left transition-colors ${
                isActive('/tours') ? 'bg-gray-100 text-black' : 'text-[#364153] hover:bg-gray-50'
              }`}
            >
              {translate('Tours', currentLanguage)}
            </button>

            <button
              onClick={() => handleNavigate('/reviews')}
              className={`font-['Volkhov:Bold',sans-serif] text-[16px] py-3 px-4 rounded-lg text-left transition-colors ${
                isActive('/reviews') ? 'bg-gray-100 text-black' : 'text-[#364153] hover:bg-gray-50'
              }`}
            >
              {translate('Reviews', currentLanguage)}
            </button>

            <button
              onClick={() => handleNavigate('/contact')}
              className={`font-['Volkhov:Bold',sans-serif] text-[16px] py-3 px-4 rounded-lg text-left transition-colors ${
                isActive('/contact') ? 'bg-gray-100 text-black' : 'text-[#364153] hover:bg-gray-50'
              }`}
            >
              {translate('Contact', currentLanguage)}
            </button>

            <button
              onClick={() => handleNavigate('/book')}
              className="bg-[#97756e] mt-2 py-3 px-4 rounded-lg hover:bg-[#8a6961] transition-colors"
            >
              <p className="font-['Volkhov:Bold',sans-serif] text-[16px] text-white text-center">
                {translate('Book Now', currentLanguage)}
              </p>
            </button>

            {/* Language Translator for Mobile */}
            <div className="mt-2 flex justify-center">
              <LanguageTranslator />
            </div>

            <button
              onClick={() => {
                setShowMobileMenu(false);
                setShowAccountModal(true);
              }}
              className="bg-white border-2 border-[#97756e] mt-2 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <User size={16} className="text-[#97756e]" />
              <p className="font-['Volkhov:Bold',sans-serif] text-[16px] text-[#97756e]">
                {user ? (user.isAdmin ? 'Admin' : translate('Account', currentLanguage)) : translate('Login', currentLanguage)}
              </p>
            </button>
          </div>
        </div>
      )}
    </div>

    {/* Account Modal */}
    <AccountModal 
      isOpen={showAccountModal}
      onClose={() => setShowAccountModal(false)}
      onLogin={handleLogin}
    />
    </>
  );
}