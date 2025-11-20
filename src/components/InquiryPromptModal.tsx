import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

interface InquiryPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue: () => void;
}

export default function InquiryPromptModal({ isOpen, onClose, onContinue }: InquiryPromptModalProps) {
  const navigate = useNavigate();
  const { currentLanguage } = useTranslation();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-white bg-opacity-30 backdrop-blur-sm">
      <div className="bg-white rounded-[12px] max-w-[500px] w-full p-6 sm:p-8 relative animate-in fade-in zoom-in duration-200">
        {/* Content */}
        <div className="flex flex-col gap-4 sm:gap-6">
          {/* Icon */}
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto">
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          {/* Title */}
          <h2 className="font-['Volkhov:Bold',sans-serif] text-[22px] sm:text-[28px] text-gray-950 text-center leading-tight">
            {translate('Before You Book', currentLanguage)}
          </h2>

          {/* Description */}
          <p className="font-['Inter:Regular',sans-serif] text-[14px] sm:text-[16px] text-[#5e6282] text-center">
            {translate('Have you contacted us about your travel plans? We recommend submitting an inquiry first to discuss availability, customize your experience, and ensure we can accommodate your needs.', currentLanguage)}
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-3 w-full">
            <button
              onClick={onContinue}
              className="w-full px-4 sm:px-6 py-2.5 sm:py-3 rounded-[8px] bg-[#97756E] text-white hover:bg-[#7f6159] transition-colors font-['Inter:Medium',sans-serif] font-medium text-[14px] sm:text-[16px]"
            >
              {translate('Yes, Continue Booking', currentLanguage)}
            </button>
            <button
              onClick={() => {
                onClose();
                navigate('/contact');
              }}
              className="w-full px-4 sm:px-6 py-2.5 sm:py-3 rounded-[8px] bg-white border-2 border-[#97756E] text-[#97756E] hover:bg-[#97756E] hover:text-white transition-colors font-['Inter:Medium',sans-serif] font-medium text-[14px] sm:text-[16px]"
            >
              {translate('Submit Inquiry First', currentLanguage)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}