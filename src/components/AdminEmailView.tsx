import { X, Mail, Calendar, Users, Home, MapPin, MessageSquare, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

interface AdminEmailViewProps {
  bookingData: any;
}

export default function AdminEmailView({ bookingData }: AdminEmailViewProps) {
  const formatDate = (dateString: string) => {
    if (!dateString) return 'Not specified';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="bg-gray-50 rounded-[12px] overflow-hidden">
      {/* Email Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
        </div>
        <span className="font-['Inter:Medium',sans-serif] text-[14px] text-gray-700 ml-4">
          Inbox (1 New)
        </span>
        <div className="ml-auto flex items-center gap-2">
          <div className="bg-red-500 text-white px-2 py-1 rounded text-[12px] font-medium animate-pulse">
            NEW
          </div>
        </div>
      </div>

      {/* Email List Preview */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded cursor-pointer hover:bg-blue-100 transition-colors">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <div>
                <p className="font-['Inter:Bold',sans-serif] text-[14px] text-gray-900">
                  New Booking Request: {bookingData.experience}
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-600">
                  From: {bookingData.inquiryEmail || 'customer@email.com'} ({bookingData.inquiryName || 'Guest'})
                </p>
              </div>
            </div>
            <span className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-500">
              {getCurrentDateTime()}
            </span>
          </div>
        </div>
      </div>

      {/* Email Content */}
      <div className="p-8 bg-white">
        {/* Email Header */}
        <div className="border-b border-gray-200 pb-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-['Inter:Bold',sans-serif] text-[20px] text-gray-900 mb-2">
                🎯 New Safari Booking Request
              </h3>
              <div className="flex items-center gap-2 text-[14px] text-gray-600">
                <span className="font-medium">From:</span>
                <span>{bookingData.inquiryName || 'Guest'}</span>
                <span className="text-gray-400">•</span>
                <span>{bookingData.inquiryEmail || 'customer@email.com'}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <div className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[12px] font-medium flex items-center gap-1">
                <AlertCircle size={14} />
                High Priority
              </div>
            </div>
          </div>
        </div>

        {/* Booking Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Tour Details */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-[12px] p-5 border border-blue-200">
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={18} className="text-blue-700" />
              <h4 className="font-['Inter:Bold',sans-serif] text-[16px] text-blue-900">
                Tour Selection
              </h4>
            </div>
            <p className="font-['Inter:Medium',sans-serif] text-[18px] text-blue-900 mb-1">
              {bookingData.experience}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[14px] text-blue-700">
              Premium Safari Package
            </p>
          </div>

          {/* Travel Dates */}
          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-[12px] p-5 border border-purple-200">
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={18} className="text-purple-700" />
              <h4 className="font-['Inter:Bold',sans-serif] text-[16px] text-purple-900">
                Travel Dates
              </h4>
            </div>
            <p className="font-['Inter:Medium',sans-serif] text-[14px] text-purple-900">
              {formatDate(bookingData.startDate)}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[14px] text-purple-700">
              to {formatDate(bookingData.endDate)}
            </p>
          </div>

          {/* Travelers */}
          <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-[12px] p-5 border border-orange-200">
            <div className="flex items-center gap-2 mb-3">
              <Users size={18} className="text-orange-700" />
              <h4 className="font-['Inter:Bold',sans-serif] text-[16px] text-orange-900">
                Group Size
              </h4>
            </div>
            <p className="font-['Inter:Medium',sans-serif] text-[18px] text-orange-900 mb-1">
              {bookingData.adults || 1} Adult{(bookingData.adults || 1) !== 1 ? 's' : ''}
              {bookingData.children > 0 && `, ${bookingData.children} Child${bookingData.children !== 1 ? 'ren' : ''}`}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[14px] text-orange-700">
              Total: {(bookingData.adults || 1) + (bookingData.children || 0)} travelers
            </p>
          </div>

          {/* Accommodation */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-[12px] p-5 border border-green-200">
            <div className="flex items-center gap-2 mb-3">
              <Home size={18} className="text-green-700" />
              <h4 className="font-['Inter:Bold',sans-serif] text-[16px] text-green-900">
                Accommodation
              </h4>
            </div>
            <p className="font-['Inter:Medium',sans-serif] text-[18px] text-green-900 mb-1">
              {bookingData.accommodation || 'Not specified'}
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[14px] text-green-700">
              Preferred tier
            </p>
          </div>
        </div>

        {/* Special Requests */}
        {bookingData.inquiryMessage && (
          <div className="bg-amber-50 rounded-[12px] p-5 border border-amber-200 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare size={18} className="text-amber-700" />
              <h4 className="font-['Inter:Bold',sans-serif] text-[16px] text-amber-900">
                Special Requests & Notes
              </h4>
            </div>
            <p className="font-['Inter:Regular',sans-serif] text-[14px] text-amber-900 leading-relaxed">
              {bookingData.inquiryMessage}
            </p>
          </div>
        )}

        {/* Action Required Section */}
        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-[12px] p-6 border-2 border-orange-300 mb-6">
          <div className="flex items-start gap-3">
            <Clock size={24} className="text-orange-600 mt-1" />
            <div>
              <h4 className="font-['Inter:Bold',sans-serif] text-[18px] text-orange-900 mb-2">
                ⚡ Action Required Within 24 Hours
              </h4>
              <p className="font-['Inter:Regular',sans-serif] text-[14px] text-orange-800 mb-4">
                Customer expects response within 24 hours. Please complete the following:
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[14px]">
                  <CheckCircle2 size={16} className="text-orange-600" />
                  <span className="text-orange-900">Check safari availability for selected dates</span>
                </div>
                <div className="flex items-center gap-2 text-[14px]">
                  <CheckCircle2 size={16} className="text-orange-600" />
                  <span className="text-orange-900">Verify accommodation capacity</span>
                </div>
                <div className="flex items-center gap-2 text-[14px]">
                  <CheckCircle2 size={16} className="text-orange-600" />
                  <span className="text-orange-900">Prepare customized itinerary</span>
                </div>
                <div className="flex items-center gap-2 text-[14px]">
                  <CheckCircle2 size={16} className="text-orange-600" />
                  <span className="text-orange-900">Send confirmation email with pricing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-3">
          <button className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-3 px-6 rounded-[10px] font-['Inter:Bold',sans-serif] text-[16px] transition-all shadow-lg flex items-center justify-center gap-2">
            <Mail size={18} />
            Reply to Customer
          </button>
          <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-3 px-6 rounded-[10px] font-['Inter:Bold',sans-serif] text-[16px] transition-all shadow-lg flex items-center justify-center gap-2">
            <Calendar size={18} />
            Check Availability
          </button>
          <button className="bg-white hover:bg-gray-100 text-gray-700 border-2 border-gray-300 py-3 px-6 rounded-[10px] font-['Inter:Bold',sans-serif] text-[16px] transition-all flex items-center justify-center gap-2">
            View Dashboard
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-gray-100 p-4 text-center border-t border-gray-300">
        <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-600">
          📧 This email was automatically generated from the Grant Expedition booking system
        </p>
        <p className="font-['Inter:Regular',sans-serif] text-[12px] text-gray-500 mt-1">
          Booking ID: GE-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}-2024 | 
          Received: {getCurrentDateTime()}
        </p>
      </div>
    </div>
  );
}