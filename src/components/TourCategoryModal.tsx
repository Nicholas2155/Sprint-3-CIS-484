import { X } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

interface TourCategoryInfo {
  title: string;
  description: string;
  highlights: string[];
  details: string;
}

interface TourCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: TourCategoryInfo | null;
}

export default function TourCategoryModal({ isOpen, onClose, category }: TourCategoryModalProps) {
  const { currentLanguage } = useTranslation();

  if (!isOpen || !category) return null;

  return (
    <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="font-['Volkhov:Bold',sans-serif] text-[28px] text-[#97756e]">
            {category.title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} className="text-gray-600" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#694c46] mb-3">
              {translate('Overview', currentLanguage)}
            </h3>
            <p className="font-['Plus Jakarta Sans',sans-serif] text-[16px] text-gray-700 leading-relaxed">
              {category.description}
            </p>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#694c46] mb-3">
              {translate('What to Expect', currentLanguage)}
            </h3>
            <ul className="space-y-2">
              {category.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1.5">
                    <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
                      <circle cx="10" cy="10" r="10" fill="#DF6951" opacity="0.2"/>
                      <path d="M6 10L9 13L14 7" stroke="#DF6951" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <span className="font-['Plus Jakarta Sans',sans-serif] text-[15px] text-gray-700">
                    {highlight}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Additional Details */}
          <div>
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#694c46] mb-3">
              {translate('Additional Information', currentLanguage)}
            </h3>
            <p className="font-['Plus Jakarta Sans',sans-serif] text-[16px] text-gray-700 leading-relaxed">
              {category.details}
            </p>
          </div>

          {/* Contact CTA */}
          <div className="bg-[#f7f7f7] rounded-lg p-5 mt-6">
            <p className="font-['Plus Jakarta Sans',sans-serif] text-[15px] text-gray-700 text-center mb-4">
              {translate('Interested in this tour category? Contact us to customize your perfect safari experience!', currentLanguage)}
            </p>
            <button
              onClick={onClose}
              className="w-full bg-[#97756e] text-white py-3 px-6 rounded-lg font-['Volkhov:Bold',sans-serif] text-[16px] hover:bg-[#8a6961] transition-colors"
            >
              {translate('Close', currentLanguage)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}