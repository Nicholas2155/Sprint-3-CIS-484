import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PaymentGateway from './PaymentGateway';
import SharedHeader from './SharedHeader';
import InquiryPromptModal from './InquiryPromptModal';
import { toast } from 'sonner@2.0.3';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';
import { COUNTRIES } from '../utils/countries';

type BookingStep = 'experience' | 'travel' | 'personal' | 'review' | 'payment' | 'confirmation';

interface BookingFlowProps {
  initialStep?: BookingStep;
}

export default function BookingFlowComplete({ initialStep = 'experience' }: BookingFlowProps) {
  const navigate = useNavigate();
  const { currentLanguage } = useTranslation();
  const [currentStep, setCurrentStep] = useState<BookingStep>(initialStep);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [hasAcknowledgedInquiry, setHasAcknowledgedInquiry] = useState(false);
  const [bookingData, setBookingData] = useState<any>({
    experience: '',
    adults: 2,
    children: 0,
    preferredMonth: '',
    startDate: '',
    endDate: '',
    accommodation: '',
    personalName: '',
    personalEmail: '',
    personalPhone: '',
    personalCountry: '',
    personalWebsite: '',
    personalMessage: '',
    specialRequests: ''
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Get today's date in YYYY-MM-DD format for min date validation
  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  // Get max date (2 years from now) in YYYY-MM-DD format
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setFullYear(maxDate.getFullYear() + 2);
    return maxDate.toISOString().split('T')[0];
  };

  // Get minimum end date (should be at least the start date or today, whichever is later)
  const getMinEndDate = () => {
    if (bookingData.startDate) {
      return bookingData.startDate;
    }
    return getTodayDate();
  };

  const steps = [
    { id: 'experience', label: translate('Choose Experience', currentLanguage), number: 1 },
    { id: 'travel', label: translate('Travel Details', currentLanguage), number: 2 },
    { id: 'personal', label: translate('Personal Info', currentLanguage), number: 3 },
    { id: 'review', label: translate('Review', currentLanguage), number: 4 },
    { id: 'payment', label: translate('Payment', currentLanguage), number: 5 },
    { id: 'confirmation', label: translate('Confirmation', currentLanguage), number: 6 }
  ];

  const handleExperienceSelect = (experience: string) => {
    // Only allow selection if inquiry has been acknowledged
    if (!hasAcknowledgedInquiry) {
      setShowInquiryModal(true);
      return;
    }
    setBookingData({ ...bookingData, experience });
    setCurrentStep('travel');
  };

  const handleInquiryModalContinue = () => {
    setShowInquiryModal(false);
    setHasAcknowledgedInquiry(true);
  };

  const handleTravelDetails = (details: any) => {
    setBookingData({ ...bookingData, ...details });
    setCurrentStep('personal');
  };

  const handlePersonalInfo = (data: any) => {
    setBookingData({ ...bookingData, ...data });
    setCurrentStep('review');
  };

  const handlePhoneChange = (value: string) => {
    // Only allow digits, spaces, hyphens, parentheses, and plus sign
    const sanitized = value.replace(/[^0-9\s\-\(\)\+]/g, '');
    setBookingData({ ...bookingData, personalPhone: sanitized });
  };

  const validatePersonalInfo = () => {
    if (!bookingData.personalName || !bookingData.personalEmail) {
      toast.error('Please fill in all required fields');
      return false;
    }
    
    // Validate phone number if provided
    if (bookingData.personalPhone) {
      const phoneDigits = bookingData.personalPhone.replace(/\D/g, '');
      if (phoneDigits.length < 10 || phoneDigits.length > 11) {
        toast.error('Phone number must be 10-11 digits');
        return false;
      }
    }
    
    return true;
  };

  const handleReviewSubmit = () => {
    setCurrentStep('payment');
  };

  const handlePaymentComplete = (data: any) => {
    setBookingData({ ...bookingData, ...data });
    setCurrentStep('confirmation');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const getCurrentStepIndex = () => {
    return steps.findIndex(step => step.id === currentStep);
  };

  const handleBack = () => {
    const currentIndex = getCurrentStepIndex();
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1].id as BookingStep);
    }
  };

  return (
    <div className="bg-white min-h-screen overflow-x-hidden">
      {/* Inquiry Prompt Modal */}
      <InquiryPromptModal
        isOpen={showInquiryModal}
        onClose={() => setShowInquiryModal(false)}
        onContinue={handleInquiryModalContinue}
      />

      {/* Header with Logo and Navigation */}
      <div className="bg-white h-[98px] relative w-full">
        <SharedHeader activePage="book" textColor="black" />
      </div>

      {/* Progress Bar */}
      <div className="border-b border-gray-200 bg-gray-50 overflow-x-auto">
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-[24px] py-4 sm:py-[32px]">
          <div className="flex items-center justify-between max-w-[900px] mx-auto min-w-[600px] sm:min-w-0">
            {steps.map((step, index) => {
              const isActive = step.id === currentStep;
              const isCompleted = getCurrentStepIndex() > index;
              
              return (
                <div key={step.id} className="flex items-center" style={{ flex: index < steps.length - 1 ? '1' : '0 0 auto' }}>
                  <div className="flex flex-col items-center gap-[6px] sm:gap-[8px]">
                    <div className={`w-[28px] h-[28px] sm:w-[40px] sm:h-[40px] rounded-full flex items-center justify-center transition-colors text-xs sm:text-base ${ 
                      isCompleted 
                        ? 'bg-[#10B981] text-white' 
                        : isActive 
                        ? 'bg-[#97756E] text-white' 
                        : 'bg-gray-200 text-gray-500'
                    }`}>
                      {isCompleted ? '✓' : step.number}
                    </div>
                    <span className={`text-[9px] sm:text-[12px] text-center min-h-[28px] sm:min-h-[32px] flex items-center justify-center px-1 whitespace-nowrap max-w-[60px] sm:max-w-none ${ 
                      isActive ? 'text-[#97756E] font-medium' : isCompleted ? 'text-[#10B981] font-medium' : 'text-gray-500'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-[2px] flex-1 mx-[6px] sm:mx-[12px] md:mx-[16px] transition-colors ${ 
                      isCompleted ? 'bg-[#10B981]' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-[24px] py-6 sm:py-[48px]">
        {currentStep === 'experience' && (
          <div className="content-stretch flex flex-col gap-[32px] items-start w-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start w-full">
              <p className="font-['Volkhov:Bold',sans-serif] leading-tight sm:leading-[45px] not-italic text-[28px] sm:text-[36px] text-gray-950">
                Choose Your Experience
              </p>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[#5e6282] text-[16px] sm:text-[18px]">
                Select from our curated Tanzanian adventure experiences
              </p>
            </div>

            <div className="grid grid-cols-1 gap-[16px] w-full">
              {[
                { title: 'Taste of Tanzania', description: '7 Days / 6 Nights - Experience the essence of Tanzania with this carefully curated safari adventure', price: '$2,850' },
                { title: 'Wilderness Tanzania', description: '10 Days / 9 Nights - Venture deep into Tanzania\'s untamed wilderness on this immersive safari experience', price: '$4,200' },
                { title: 'Best of Tanzania', description: '14 Days / 13 Nights - Comprehensive tour showcasing the very best of Tanzania\'s natural wonders and cultural heritage', price: '$5,800' },
                { title: 'Highlights of Tanzania', description: '8 Days / 7 Nights - Discover Tanzania\'s most iconic destinations on this highlights tour', price: '$3,400' },
                { title: 'Epic Adventure', description: '16 Days / 15 Nights - Ultimate thrill-seekers adventure combining wildlife experiences with adrenaline activities', price: '$7,200' },
                { title: 'Ndutu Migration Footsteps', description: '6 Days / 5 Nights - Follow the Great Migration and witness the dramatic calving season', price: '$3,200' },
                { title: 'Wildebeest Mara River', description: '5 Days / 4 Nights - Experience the dramatic Mara River crossing during the Great Migration', price: '$3,800' },
                { title: 'Wildebeest Migration', description: '12 Days / 11 Nights - Follow the complete migration cycle tracking the herds throughout their journey', price: '$6,400' },
                { title: 'Zanzibar Beach', description: '5 Days / 4 Nights - Escape to tropical paradise with cultural exploration and beach relaxation', price: '$1,800' },
                { title: 'Mt. Kilimanjaro Trek', description: '8 Days / 7 Nights - Conquer Africa\'s highest peak on this challenging trek to the Roof of Africa', price: '$2,400' },
                { title: 'Birds of Tanzania', description: '10 Days / 9 Nights - Specialized birding safari for enthusiasts seeking Tanzania\'s incredible avian diversity', price: '$4,600' },
                { title: 'Tanzania Culture', description: '9 Days / 8 Nights - Immerse yourself in Tanzania\'s rich cultural tapestry with community visits', price: '$3,100' }
              ].map((experience, index) => (
                <button
                  key={index}
                  onClick={() => handleExperienceSelect(experience.title)}
                  className="bg-white p-4 sm:p-[24px] rounded-[12px] border-2 border-gray-200 hover:border-[#181e4b] transition-all text-left group"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-0">
                    <div className="flex flex-col gap-[8px] flex-1">
                      <p className="font-['Inter:Medium',sans-serif] font-medium text-[16px] sm:text-[18px] text-black group-hover:text-[#181e4b]">
                        {experience.title}
                      </p>
                      <p className="text-[12px] sm:text-[14px] text-[#5e6282]">
                        {experience.description}
                      </p>
                    </div>
                    <p className="font-['Volkhov:Bold',sans-serif] text-[18px] sm:text-[20px] text-[#181e4b] self-end sm:self-auto">
                      {experience.price}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {currentStep === 'travel' && (
          <div className="content-stretch flex flex-col gap-[32px] items-start w-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start w-full">
              <p className="font-['Volkhov:Bold',sans-serif] leading-tight sm:leading-[45px] not-italic text-[28px] sm:text-[36px] text-gray-950">
                Travel Details
              </p>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[#5e6282] text-[16px] sm:text-[18px]">
                Tell us about your travel party and dates
              </p>
            </div>

            <div className="content-stretch flex flex-col gap-[24px] items-start w-full">
              {/* Start Date */}
              <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Start Date *
                </label>
                <input
                  type="date"
                  value={bookingData.startDate}
                  onChange={(e) => {
                    const newStartDate = e.target.value;
                    // If end date is before new start date, clear it
                    if (bookingData.endDate && newStartDate > bookingData.endDate) {
                      setBookingData({ ...bookingData, startDate: newStartDate, endDate: '' });
                    } else {
                      setBookingData({ ...bookingData, startDate: newStartDate });
                    }
                  }}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#e0e0e0] focus:outline-none focus:border-[#181e4b]"
                  required
                  min={getTodayDate()}
                  max={getMaxDate()}
                />
                <p className="text-[13px] text-[#5e6282]">
                  Select a date from today onwards (up to 2 years in advance)
                </p>
              </div>

              {/* End Date */}
              <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  End Date *
                </label>
                <input
                  type="date"
                  value={bookingData.endDate}
                  onChange={(e) => setBookingData({ ...bookingData, endDate: e.target.value })}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#e0e0e0] focus:outline-none focus:border-[#181e4b]"
                  required
                  min={getMinEndDate()}
                  max={getMaxDate()}
                  disabled={!bookingData.startDate}
                />
                <p className="text-[13px] text-[#5e6282]">
                  {bookingData.startDate ? 'End date must be on or after the start date' : 'Please select a start date first'}
                </p>
              </div>

              {/* Number of Adults */}
              <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Number of Adults *
                </label>
                <div className="flex gap-[12px] items-center">
                  <button
                    type="button"
                    onClick={() => setBookingData({ ...bookingData, adults: Math.max(1, bookingData.adults - 1) })}
                    className="w-[40px] h-[40px] rounded-[8px] border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="text-[24px] font-medium min-w-[60px] text-center">{bookingData.adults}</span>
                  <button
                    type="button"
                    onClick={() => setBookingData({ ...bookingData, adults: bookingData.adults + 1 })}
                    className="w-[40px] h-[40px] rounded-[8px] border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Number of Children */}
              <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Number of Children
                </label>
                <div className="flex gap-[12px] items-center">
                  <button
                    type="button"
                    onClick={() => setBookingData({ ...bookingData, children: Math.max(0, bookingData.children - 1) })}
                    className="w-[40px] h-[40px] rounded-[8px] border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="text-[24px] font-medium min-w-[60px] text-center">{bookingData.children}</span>
                  <button
                    type="button"
                    onClick={() => setBookingData({ ...bookingData, children: bookingData.children + 1 })}
                    className="w-[40px] h-[40px] rounded-[8px] border border-gray-300 flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Preferred Accommodation */}
              <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Preferred Accommodation *
                </label>
                <select
                  value={bookingData.accommodation || ''}
                  onChange={(e) => setBookingData({ ...bookingData, accommodation: e.target.value })}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#e0e0e0] focus:outline-none focus:border-[#181e4b]"
                  required
                >
                  <option value="">Select accommodation level</option>
                  <option value="Budget / Economy">Budget / Economy</option>
                  <option value="Mid-Range">Mid-Range</option>
                  <option value="Luxury / Premium">Luxury / Premium</option>
                </select>
              </div>

              <div className="content-stretch flex gap-[16px] items-center justify-between w-full mt-[24px] flex-col sm:flex-row">
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-full sm:w-[140px] px-[32px] py-[16px] rounded-[8px] bg-white border-2 border-[#181e4b] text-[#181e4b] hover:bg-[#181e4b] hover:text-white transition-colors font-['Inter:Medium',sans-serif] font-medium text-[16px] text-center"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!bookingData.startDate || !bookingData.endDate || !bookingData.accommodation) {
                      alert('Please fill in all required fields');
                      return;
                    }
                    const travelers = bookingData.adults + bookingData.children;
                    handleTravelDetails({ 
                      travelers, 
                      adults: bookingData.adults,
                      children: bookingData.children,
                      startDate: bookingData.startDate,
                      endDate: bookingData.endDate,
                      accommodation: bookingData.accommodation,
                      preferredMonth: bookingData.preferredMonth 
                    });
                  }}
                  className="w-full sm:w-[140px] px-[32px] py-[16px] rounded-[8px] bg-[#97756E] text-white hover:bg-[#7f6159] transition-colors font-['Inter:Medium',sans-serif] font-medium text-[16px] text-center"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'personal' && (
          <div className="content-stretch flex flex-col gap-[32px] items-start w-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start w-full">
              <p className="font-['Volkhov:Bold',sans-serif] leading-tight sm:leading-[45px] not-italic text-[28px] sm:text-[36px] text-gray-950">
                Personal Information
              </p>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[#5e6282] text-[16px] sm:text-[18px]">
                Please provide your contact information for the booking.
              </p>
            </div>

            <div className="content-stretch flex flex-col gap-[24px] items-start w-full">
              <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={bookingData.personalName}
                  onChange={(e) => setBookingData({ ...bookingData, personalName: e.target.value })}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#d8d8d8] focus:outline-none focus:border-[#181e4b]"
                  placeholder="John Doe"
                />
              </div>

              <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={bookingData.personalEmail}
                  onChange={(e) => setBookingData({ ...bookingData, personalEmail: e.target.value })}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#d8d8d8] focus:outline-none focus:border-[#181e4b]"
                  placeholder="john@example.com"
                />
              </div>

              <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={bookingData.personalPhone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#d8d8d8] focus:outline-none focus:border-[#181e4b]"
                  placeholder="+255 766 437 358"
                />
              </div>

              <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Country
                </label>
                <select
                  value={bookingData.personalCountry}
                  onChange={(e) => setBookingData({ ...bookingData, personalCountry: e.target.value })}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#d8d8d8] focus:outline-none focus:border-[#181e4b]"
                >
                  <option value="">Select country</option>
                  {COUNTRIES.map((country, index) => (
                    <option key={index} value={country}>{country}</option>
                  ))}
                </select>
              </div>

              <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black">
                  Additional Notes
                </label>
                <textarea
                  value={bookingData.personalMessage}
                  onChange={(e) => setBookingData({ ...bookingData, personalMessage: e.target.value })}
                  className="w-full px-[16px] py-[12px] rounded-[8px] border border-[#d8d8d8] focus:outline-none focus:border-[#181e4b] min-h-[120px]"
                  placeholder="Any special requests or requirements..."
                />
              </div>

              <div className="content-stretch flex gap-[16px] items-center justify-between w-full mt-[24px] flex-col sm:flex-row">
                <button
                  type="button"
                  onClick={handleBack}
                  className="w-full sm:w-[140px] px-[32px] py-[16px] rounded-[8px] bg-white border-2 border-[#181e4b] text-[#181e4b] hover:bg-[#181e4b] hover:text-white transition-colors font-['Inter:Medium',sans-serif] font-medium text-[16px] text-center"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!validatePersonalInfo()) {
                      return;
                    }
                    handlePersonalInfo({
                      personalName: bookingData.personalName,
                      personalEmail: bookingData.personalEmail,
                      personalPhone: bookingData.personalPhone,
                      personalCountry: bookingData.personalCountry,
                      personalWebsite: bookingData.personalWebsite,
                      personalMessage: bookingData.personalMessage
                    });
                  }}
                  className="w-full sm:w-[140px] px-[32px] py-[16px] rounded-[8px] bg-[#97756E] text-white hover:bg-[#7f6159] transition-colors font-['Inter:Medium',sans-serif] font-medium text-[16px] text-center"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'review' && (
          <div className="content-stretch flex flex-col gap-[32px] items-start w-full">
            <div className="content-stretch flex flex-col gap-[24px] items-start w-full">
              <p className="font-['Volkhov:Bold',sans-serif] leading-tight sm:leading-[45px] not-italic text-[28px] sm:text-[36px] text-gray-950">
                Review Your Booking
              </p>
              <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[#5e6282] text-[16px] sm:text-[18px]">
                Please review your booking details before proceeding to payment.
              </p>
            </div>

            <div className="w-full bg-gray-50 rounded-[12px] p-6 sm:p-[32px] border border-gray-200 text-left">
              <div className="flex flex-col gap-[24px]">
                <div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium text-[18px] text-black mb-[16px]">
                    Tour Selection
                  </p>
                  <div className="flex flex-col gap-[12px]">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-[12px] border-b border-gray-200 gap-2 sm:gap-0">
                      <span className="text-[#5e6282]">Experience</span>
                      <span className="font-medium text-black">{bookingData.experience || 'Not selected'}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-[12px] border-b border-gray-200 gap-2 sm:gap-0">
                      <span className="text-[#5e6282]">Number of Travelers</span>
                      <span className="font-medium text-black">{bookingData.travelers} {bookingData.travelers === 1 ? 'person' : 'people'}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                      <span className="text-[#5e6282]">Travel Dates</span>
                      <span className="font-medium text-black">{bookingData.startDate} to {bookingData.endDate}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="font-['Inter:Medium',sans-serif] font-medium text-[18px] text-black mb-[16px]">
                    Personal Information
                  </p>
                  <div className="flex flex-col gap-[12px]">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-[12px] border-b border-gray-200 gap-2 sm:gap-0">
                      <span className="text-[#5e6282]">Name</span>
                      <span className="font-medium text-black">{bookingData.personalName}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                      <span className="text-[#5e6282]">Email</span>
                      <span className="font-medium text-black break-all">{bookingData.personalEmail}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                      <span className="text-[#5e6282]">Phone</span>
                      <span className="font-medium text-black break-all">{bookingData.personalPhone}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                      <span className="text-[#5e6282]">Country</span>
                      <span className="font-medium text-black break-all">{bookingData.personalCountry}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="content-stretch flex gap-[16px] items-center justify-between w-full flex-col sm:flex-row">
              <button
                type="button"
                onClick={handleBack}
                className="w-full sm:w-[140px] px-[32px] py-[16px] rounded-[8px] bg-white border-2 border-[#181e4b] text-[#181e4b] hover:bg-[#181e4b] hover:text-white transition-colors font-['Inter:Medium',sans-serif] font-medium text-[16px]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleReviewSubmit}
                className="w-full sm:w-[180px] px-[32px] py-[16px] rounded-[8px] bg-[#97756E] text-white hover:bg-[#7f6159] transition-colors font-['Inter:Medium',sans-serif] font-medium text-[16px]"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {currentStep === 'payment' && (
          <PaymentGateway
            bookingData={bookingData}
            amount={1500}
            onComplete={handlePaymentComplete}
            onBack={handleBack}
          />
        )}

        {currentStep === 'confirmation' && (
          <div className="content-stretch flex flex-col gap-[32px] items-center text-center">
            <div className="w-[100px] h-[100px] rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-[60px] h-[60px] text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            <div className="flex flex-col gap-[16px]">
              <p className="font-['Volkhov:Bold',sans-serif] text-[32px] sm:text-[42px] text-gray-950">
                Booking Request Submitted!
              </p>
              <p className="font-['Inter:Regular',sans-serif] text-[16px] sm:text-[18px] text-[#5e6282] max-w-[500px] px-4">
                Thank you for your booking request. We've sent a confirmation to{' '}
                <span className="font-medium text-[#181e4b] break-all">{bookingData.personalEmail}</span>
                . Our team will review your request and contact you within 24 hours.
              </p>
            </div>

            <div className="w-full bg-gray-50 rounded-[12px] p-6 sm:p-[32px] border border-gray-200 text-left">
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[18px] sm:text-[20px] text-black mb-[24px]">
                Booking Summary
              </p>
              
              <div className="flex flex-col gap-[16px]">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-[16px] border-b border-gray-200 gap-2 sm:gap-0">
                  <span className="text-[#5e6282]">Experience</span>
                  <span className="font-medium text-black">{bookingData.experience}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-[16px] border-b border-gray-200 gap-2 sm:gap-0">
                  <span className="text-[#5e6282]">Travel Dates</span>
                  <span className="font-medium text-black">{bookingData.startDate} to {bookingData.endDate}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-[16px] border-b border-gray-200 gap-2 sm:gap-0">
                  <span className="text-[#5e6282]">Travelers</span>
                  <span className="font-medium text-black">{bookingData.adults} Adults, {bookingData.children} Children</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-[16px] border-b border-gray-200 gap-2 sm:gap-0">
                  <span className="text-[#5e6282]">Preferred Payment Method</span>
                  <span className="font-medium text-black capitalize">{bookingData.paymentMethod?.replace('-', ' ')}</span>
                </div>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                  <span className="text-[#5e6282]">Estimated Amount</span>
                  <span className="font-['Volkhov:Bold',sans-serif] text-[20px] sm:text-[24px] text-[#181e4b]">
                    ${bookingData.amount?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="w-full bg-blue-50 rounded-[12px] p-[24px] border border-blue-200 text-left">
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[16px] text-black mb-[12px]">
                What's Next?
              </p>
              <ul className="list-disc list-inside text-[14px] text-[#5e6282] space-y-[8px]">
                <li>Our team will review your booking request within 24 hours</li>
                <li>You'll receive payment instructions for your preferred method</li>
                <li>Samuel will reach out to finalize details and confirm availability</li>
                <li>You can schedule a meeting via the Contact page if needed</li>
              </ul>
            </div>

            <button
              onClick={handleBackToHome}
              className="w-full sm:w-auto px-[48px] py-[16px] rounded-[8px] bg-[#181e4b] text-white hover:bg-[#0f1435] transition-colors font-['Inter:Medium',sans-serif] font-medium text-[18px]"
            >
              Return to Home
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-[80px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-[24px] py-[32px]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[14px] text-[#5e6282] text-center sm:text-left">
              © 2025 Grant Expedition. All rights reserved.
            </p>
            <div className="flex items-center gap-[24px]">
              <a href="/contact" className="text-[14px] text-[#5e6282] hover:text-[#181e4b]">
                Need Help?
              </a>
              <a href="tel:+255766437358" className="text-[14px] text-[#5e6282] hover:text-[#181e4b]">
                +255 766 437 358
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}