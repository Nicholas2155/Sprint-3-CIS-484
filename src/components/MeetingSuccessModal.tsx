import { useEffect } from 'react';
import { X, Mail, CheckCircle } from 'lucide-react';

interface MeetingSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  email: string;
}

export default function MeetingSuccessModal({ isOpen, onClose, email }: MeetingSuccessModalProps) {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-[16px] shadow-2xl max-w-[500px] w-full mx-auto overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors z-10"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>

        {/* Content */}
        <div className="p-8 text-center">
          {/* Success Icon */}
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>

          {/* Title */}
          <h2 className="font-['Volkhov',sans-serif] text-[28px] text-[#101828] mb-4">
            Thank You for Scheduling a Meeting
          </h2>

          {/* Message */}
          <div className="bg-blue-50 rounded-[12px] p-6 mb-6">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Mail className="w-6 h-6 text-blue-600" />
              <p className="font-['Inter',sans-serif] font-medium text-[18px] text-blue-900">
                Meeting Link Coming Soon
              </p>
            </div>
            <p className="font-['Inter',sans-serif] text-[15px] text-blue-800 mb-2">
              A link will be emailed to you shortly at:
            </p>
            <p className="font-['Inter',sans-serif] font-medium text-[15px] text-blue-900 mt-2 break-all">
              {email}
            </p>
          </div>

          {/* Additional Info */}
          <p className="font-['Inter',sans-serif] text-[16px] text-gray-700 mb-6">
            Feel free to browse local tours till then!
          </p>

          {/* Action Button */}
          <button
            onClick={onClose}
            className="w-full bg-[#DF6951] text-white px-8 py-4 rounded-[10px] font-['Inter',sans-serif] font-medium text-[16px] hover:bg-[#c85a43] transition-colors"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
}