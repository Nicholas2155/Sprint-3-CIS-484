import { X } from 'lucide-react';
import imgCertificate from 'figma:asset/9518567ff6f2d4fa385f1ef85b73365245529f54.png';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CertificateModal({ isOpen, onClose }: CertificateModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-30 backdrop-blur-sm p-4">
      <div className="relative bg-white rounded-[12px] shadow-2xl max-w-[900px] w-full max-h-[90vh] overflow-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors"
          aria-label="Close certificate"
        >
          <X className="w-6 h-6 text-gray-700" />
        </button>

        {/* Certificate Header */}
        <div className="bg-[#97756e] text-white px-8 py-6 rounded-t-[12px]">
          <h2 className="font-['Volkhov:Bold',sans-serif] text-[32px] mb-2">
            Certificate of Incorporation
          </h2>
          <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[16px] opacity-90">
            Grant Expedition Limited - Company No: 144895266
          </p>
          <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] opacity-80 mt-1">
            Registered under the Companies Act, 2002 - Tanzania
          </p>
        </div>

        {/* Certificate Image */}
        <div className="p-8">
          <div className="border-2 border-gray-200 rounded-[8px] overflow-hidden shadow-md">
            <img
              src={imgCertificate}
              alt="Grant Expedition Certificate of Incorporation"
              className="w-full h-auto"
            />
          </div>

          {/* Trust Badge */}
          <div className="mt-6 bg-green-50 border border-green-200 rounded-[8px] p-4">
            <div className="flex items-start gap-3">
              <div className="text-green-600 text-[24px]">✓</div>
              <div>
                <p className="font-['Plus_Jakarta_Sans:Medium',sans-serif] text-[16px] text-green-800 mb-1">
                  Verified & Licensed Tour Operator
                </p>
                <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-green-700">
                  Grant Expedition Limited is officially registered with the Tanzania Business Registration and Licensing Agency (BRELA) since November 18, 2020. We are a fully licensed tour operator committed to providing safe and authentic safari experiences.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}