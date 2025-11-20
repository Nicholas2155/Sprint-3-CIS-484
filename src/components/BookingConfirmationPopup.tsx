import { X, FileText, Eye } from 'lucide-react';
import { useState } from 'react';
import invoiceImage from 'figma:asset/3b62c6e4c28d48ed478ffd2d86c3fbcdcd377999.png';
import AdminEmailView from './AdminEmailView';

interface BookingConfirmationPopupProps {
  bookingData: any;
  onClose: () => void;
  onContinue: () => void;
}

export default function BookingConfirmationPopup({ bookingData, onClose, onContinue }: BookingConfirmationPopupProps) {
  const [showInvoice, setShowInvoice] = useState(bookingData.showInvoiceOnly || false);
  const [showAdminView, setShowAdminView] = useState(bookingData.showAdminViewOnly || false);

  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getFirstName = () => {
    const name = bookingData.inquiryName || bookingData.personalName || 'there';
    return name.split(' ')[0];
  };

  // If showing invoice
  if (showInvoice) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-[20px] max-w-[900px] w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="border-b border-gray-200 p-6 flex justify-between items-center">
            <h2 className="font-['Volkhov:Bold',sans-serif] text-[28px] text-[#1E1D4C]">
              Pro-Forma Invoice
            </h2>
            <button
              onClick={() => setShowInvoice(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Invoice Image */}
          <div className="p-8">
            <img 
              src={invoiceImage} 
              alt="Pro-Forma Invoice" 
              className="w-full h-auto rounded-[10px] border border-gray-200"
            />
            
            {/* Download Button */}
            <div className="flex justify-center mt-6">
              <button
                onClick={() => {
                  // In a real app, this would download the PDF
                  const link = document.createElement('a');
                  link.href = invoiceImage;
                  link.download = 'Grant-Expedition-Invoice.pdf';
                  link.click();
                }}
                className="bg-[#97756e] hover:bg-[#8a6961] text-white py-3 px-8 rounded-full font-['Inter:Medium',sans-serif] text-[16px] transition-colors flex items-center gap-2"
              >
                <FileText size={18} />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If showing admin view
  if (showAdminView) {
    return (
      <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-[20px] max-w-[1200px] w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="border-b border-gray-200 p-6 flex justify-between items-center">
            <h2 className="font-['Volkhov:Bold',sans-serif] text-[28px] text-[#1E1D4C]">
              Admin Dashboard - Email View
            </h2>
            <button
              onClick={() => setShowAdminView(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Admin Email View Component */}
          <div className="p-8">
            <AdminEmailView bookingData={bookingData} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[20px] max-w-[700px] w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="border-b border-gray-200 p-6 flex justify-between items-center">
          <h2 className="font-['Volkhov:Bold',sans-serif] text-[28px] text-[#1E1D4C]">
            Booking Request Received!
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-8 flex flex-col gap-6">
          {/* Greeting */}
          <div>
            <p className="font-['Inter:Regular',sans-serif] text-[18px] text-[#1E1D4C] mb-2">
              Hi {getFirstName()},
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#5E6282] leading-relaxed">
              We've received your booking request for the <span className="font-medium text-[#1E1D4C]">{bookingData.experience}</span>. Our team will contact you within 24 hours to confirm availability and next steps.
            </p>
          </div>

          {/* Summary Section */}
          <div className="bg-gray-50 rounded-[12px] p-6 border border-gray-200">
            <p className="font-['Inter:Bold',sans-serif] text-[18px] text-[#1E1D4C] mb-4">
              Here's a summary of your booking request:
            </p>

            <div className="flex flex-col gap-3">
              {/* Tour */}
              <div className="flex justify-between items-start">
                <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">Tour:</span>
                <span className="font-['Inter:Medium',sans-serif] text-[14px] text-[#1E1D4C] text-right max-w-[400px]">
                  {bookingData.experience || 'Not specified'}
                </span>
              </div>

              {/* Travel Dates */}
              <div className="flex justify-between items-start">
                <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">Travel Dates:</span>
                <span className="font-['Inter:Medium',sans-serif] text-[14px] text-[#1E1D4C] text-right">
                  {bookingData.startDate && bookingData.endDate 
                    ? `${formatDate(bookingData.startDate)} – ${formatDate(bookingData.endDate)}`
                    : 'Not specified'}
                </span>
              </div>

              {/* Number of Travelers */}
              <div className="flex justify-between items-start">
                <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">Number of Travelers:</span>
                <span className="font-['Inter:Medium',sans-serif] text-[14px] text-[#1E1D4C] text-right">
                  {bookingData.adults || 1} Adult{(bookingData.adults || 1) !== 1 ? 's' : ''}
                  {bookingData.children > 0 && ` / ${bookingData.children} ${bookingData.children === 1 ? 'Child' : 'Children'}`}
                </span>
              </div>

              {/* Preferred Accommodation */}
              <div className="flex justify-between items-start">
                <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">Preferred Accommodation:</span>
                <span className="font-['Inter:Medium',sans-serif] text-[14px] text-[#1E1D4C] text-right">
                  {bookingData.accommodation || 'Not specified'}
                </span>
              </div>

              {/* Special Requests */}
              {bookingData.inquiryMessage && (
                <div className="flex flex-col gap-1 pt-2 border-t border-gray-200">
                  <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">Special Requests:</span>
                  <span className="font-['Inter:Regular',sans-serif] text-[14px] text-[#1E1D4C] leading-relaxed">
                    {bookingData.inquiryMessage}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Information Note */}
          <div className="bg-blue-50 rounded-[10px] p-4 border border-blue-200">
            <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#1E1D4C] leading-relaxed">
              <span className="font-medium">What happens next?</span><br />
              • We'll review your request and check availability<br />
              • You'll receive an email with detailed itinerary and pricing<br />
              • We'll schedule a call to discuss your preferences<br />
              • Once confirmed, you'll receive your booking confirmation
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-3 pt-4">
            <div className="flex gap-3">
              <button
                onClick={() => setShowInvoice(true)}
                className="flex-1 bg-[#97756e] hover:bg-[#8a6961] text-white py-3 px-6 rounded-full font-['Inter:Medium',sans-serif] text-[16px] transition-colors flex items-center justify-center gap-2"
              >
                <FileText size={18} />
                View Invoice
              </button>
              <button
                onClick={onClose}
                className="flex-1 bg-[#1E1D4C] hover:bg-[#151430] text-white py-3 px-6 rounded-full font-['Inter:Medium',sans-serif] text-[16px] transition-colors flex items-center justify-center gap-2"
              >
                <X size={18} />
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}