import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { CheckCircle2, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

interface ContactSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScheduleMeeting: () => void;
}

export default function ContactSuccessModal({ isOpen, onClose, onScheduleMeeting }: ContactSuccessModalProps) {
  const { currentLanguage } = useTranslation();
  const navigate = useNavigate();

  const handleScheduleMeeting = () => {
    onClose();
    navigate('/schedule-meeting');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] bg-white">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-3">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <DialogTitle className="text-center font-['Volkhov:Bold',sans-serif] text-[24px] text-[#101828]">
            {translate('Message Sent Successfully!', currentLanguage)}
          </DialogTitle>
          <DialogDescription className="text-center font-['Inter:Regular',sans-serif] text-[16px] text-[#5e6282] mt-2">
            {translate('Thank you for reaching out to us! We\'ve received your message and will get back to you as soon as possible.', currentLanguage)}
          </DialogDescription>
        </DialogHeader>

        <div className="mt-6 space-y-4">
          {/* Suggestion Box */}
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Calendar className="w-5 h-5 text-[#97756e] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-['Inter:Medium',sans-serif] text-[14px] text-[#101828] mb-1">
                  {translate('Want to discuss your safari plans in detail?', currentLanguage)}
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-[13px] text-[#5e6282]">
                  {translate('Schedule a virtual meeting with Samuel to plan your perfect Tanzanian adventure.', currentLanguage)}
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={handleScheduleMeeting}
              className="flex-1 bg-[#97756e] px-6 py-3 rounded-lg hover:bg-[#8a6961] transition-colors flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5 text-white" />
              <span className="font-['Inter:Medium',sans-serif] text-[15px] text-white">
                {translate('Schedule Meeting', currentLanguage)}
              </span>
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-100 px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <span className="font-['Inter:Medium',sans-serif] text-[15px] text-[#364153]">
                {translate('Close', currentLanguage)}
              </span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}