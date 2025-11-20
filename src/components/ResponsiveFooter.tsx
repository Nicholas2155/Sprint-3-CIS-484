import { useNavigate } from 'react-router-dom';
import svgPaths from "../imports/svg-qpj48efreg";
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

/**
 * Responsive Footer component for Grant Expedition website
 * @figmaAssetKey 88318f808c3378ae66163016926436a91904ba4c
 */
export default function ResponsiveFooter({ className }: { className?: string }) {
  const navigate = useNavigate();
  const { currentLanguage } = useTranslation();

  return (
    <div className={`${className} relative`} data-name="footer">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-[80px] py-8 md:py-12">
        {/* Divider */}
        <div className="w-full h-[1px] bg-[#E6E6E6] mb-8" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <p className="font-['Inter:Regular',sans-serif] text-[20px] md:text-[24px] text-black">
              Grant Expedition
            </p>
            
            {/* Social Icons */}
            <div className="flex gap-[8px]" data-name="Social Icons">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative rounded-[4px] shrink-0 size-[40px] hover:bg-gray-100 transition-colors flex items-center justify-center"
                aria-label="Facebook"
              >
                <svg className="size-[24px]" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p132b8500} fill="#828282" />
                </svg>
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative rounded-[4px] shrink-0 size-[40px] hover:bg-gray-100 transition-colors flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <svg className="size-[24px]" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p1f140b00} fill="#828282" />
                </svg>
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative rounded-[4px] shrink-0 size-[40px] hover:bg-gray-100 transition-colors flex items-center justify-center"
                aria-label="YouTube"
              >
                <svg className="size-[24px]" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p3a800a00} fill="#828282" />
                </svg>
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="relative rounded-[4px] shrink-0 size-[40px] hover:bg-gray-100 transition-colors flex items-center justify-center"
                aria-label="Instagram"
              >
                <svg className="size-[24px]" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                  <path d={svgPaths.p3b619c00} fill="#828282" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col gap-[16px] md:gap-[24px]">
            <button 
              onClick={() => navigate('/')}
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black hover:text-[#97756e] transition-colors text-left"
            >
              {translate('Home', currentLanguage)}
            </button>
            <button 
              onClick={() => navigate('/tours')}
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors text-left"
            >
              {translate('Tours', currentLanguage)}
            </button>
            <button 
              onClick={() => navigate('/reviews')}
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors text-left"
            >
              {translate('Reviews', currentLanguage)}
            </button>
            <button 
              onClick={() => navigate('/contact')}
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors text-left"
            >
              {translate('Contact', currentLanguage)}
            </button>
          </div>

          {/* Additional Links Column */}
          <div className="flex flex-col gap-[16px] md:gap-[24px]">
            <button 
              onClick={() => navigate('/book')}
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black hover:text-[#97756e] transition-colors text-left"
            >
              {translate('Book Now', currentLanguage)}
            </button>
            <button 
              onClick={() => navigate('/about')}
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors text-left"
            >
              {translate('About Us', currentLanguage)}
            </button>
            <a 
              href="#newsletter"
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors text-left"
            >
              {translate('Newsletter', currentLanguage)}
            </a>
            <a 
              href="#privacy"
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors text-left"
            >
              {translate('Privacy Policy', currentLanguage)}
            </a>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-[16px] md:gap-[24px]">
            <p className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
              Contact Us
            </p>
            <a 
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors underline" 
              href="mailto:info@grantexpedition.com"
            >
              info@grantexpedition.com
            </a>
            <a 
              className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545] hover:text-[#97756e] transition-colors underline" 
              href="tel:255766437358"
            >
              +255 766 437 358
            </a>
            <p className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-[#454545]">
              Arusha, Tanzania
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}