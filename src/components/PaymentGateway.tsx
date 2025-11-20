import { useState } from 'react';
import { CreditCard, Smartphone, Building2, DollarSign, Lock, CheckCircle, Info } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { createBooking } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';

interface PaymentGatewayProps {
  bookingData: any;
  amount: number;
  onComplete?: (data: any) => void;
  onBack?: () => void;
  userData?: { user_id: number; email: string; username: string; name: string } | null;
}

type PaymentMethod = 'credit-card' | 'paypal' | 'mobile-money' | 'bank-transfer';

export default function PaymentGateway({ bookingData, amount, onComplete, onBack, userData }: PaymentGatewayProps) {
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('credit-card');
  const [loading, setLoading] = useState(false);
  const [requestSuccess, setRequestSuccess] = useState(false);

  const paymentMethods = [
    {
      id: 'credit-card' as PaymentMethod,
      name: 'Credit/Debit Card',
      icon: CreditCard,
      description: 'Pay securely with your card'
    },
    {
      id: 'paypal' as PaymentMethod,
      name: 'PayPal',
      icon: DollarSign,
      description: 'Fast and secure PayPal payments'
    },
    {
      id: 'mobile-money' as PaymentMethod,
      name: 'Mobile Money',
      icon: Smartphone,
      description: 'M-Pesa, Tigo Pesa, Airtel Money'
    },
    {
      id: 'bank-transfer' as PaymentMethod,
      name: 'Bank Transfer',
      icon: Building2,
      description: 'Direct bank transfer'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      // Generate booking ID
      const bookingId = `BK-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      
      // Map experience name to tour_id
      const getTourId = (experienceName: string): number => {
        const tourMapping: { [key: string]: number } = {
          'Taste of Tanzania': 1,
          'Wilderness Tanzania': 2,
          'Best of Tanzania': 3,
          'Highlights of Tanzania': 4,
          'Epic Adventure': 5,
          'Ndutu Migration Footsteps': 6,
          'Wildebeest Mara River': 7,
          'Wildebeest Migration': 8,
          'Zanzibar Beach': 9,
          'Mt. Kilimanjaro Trek': 10,
          'Birds of Tanzania': 11,
          'Tanzania Culture': 12
        };
        return tourMapping[experienceName] || 1; // Default to 1 if not found
      };
      
      // Create booking in database with status 'pending'
      try {
        const tourId = getTourId(bookingData.experience);
        console.log('Creating booking request with tour_id:', tourId, 'for experience:', bookingData.experience);
        
        // Use user data if available, otherwise fall back to booking data
        const userName = userData?.name || bookingData.personalName || bookingData.name;
        const userEmail = userData?.email || bookingData.personalEmail || bookingData.email;
        
        const bookingRecord = await createBooking({
          name: userName,
          email: userEmail,
          phone: bookingData.phone || '',
          num_adults: bookingData.adults || 1,
          num_children: bookingData.children || 0,
          start_date: bookingData.startDate,
          end_date: bookingData.endDate,
          travel_end_date: bookingData.endDate,
          special_requests: bookingData.personalMessage || bookingData.message || '',
          accommodation_pref: bookingData.accommodation,
          tour_id: tourId,
          preferred_payment_method: selectedMethod,
          status: 'pending', // Set status as pending for admin review
          user_id: userData?.user_id, // Include user_id for tracking
          username: userData?.username // Include username for tracking
        });
        
        console.log('✅ Booking request created successfully:', bookingRecord);
        toast.success('Booking request submitted successfully!');
      } catch (bookingError: any) {
        console.error('❌ Error creating booking record:', bookingError);
        
        // Check if it's a foreign key error (tour doesn't exist)
        if (bookingError?.code === '23503' && bookingError?.message?.includes('tour_id')) {
          toast.error('Tour not found in database. Please run the SQL setup script or contact support.');
          console.error('SOLUTION: Run /FIX_ALL_ERRORS_NOW.sql in Supabase SQL Editor to create tours');
        } else if (bookingError?.code === '42501') {
          toast.error('Database permission error. Please run the RLS policy fix script.');
          console.error('SOLUTION: Run /FIX_ALL_ERRORS_NOW.sql in Supabase SQL Editor');
        } else {
          toast.error('Warning: Could not save booking to database. Please contact support with your booking ID.');
        }
        
        // Continue with flow even if booking creation fails
      }
      
      setRequestSuccess(true);
      setTimeout(() => {
        if (onComplete) {
          onComplete({
            ...bookingData,
            bookingId: bookingId,
            paymentMethod: selectedMethod,
            amount,
            paymentStatus: 'pending'
          });
        }
      }, 2000);
    } catch (error) {
      console.error('Error submitting booking request:', error);
      toast.error('Booking request failed. Please try again.');
      alert('Booking request failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (requestSuccess) {
    return (
      <div className="content-stretch flex flex-col gap-[32px] items-center justify-center w-full min-h-[400px]">
        <div className="flex flex-col items-center gap-[24px]">
          <div className="w-[80px] h-[80px] rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle className="w-[48px] h-[48px] text-green-600" />
          </div>
          <div className="flex flex-col items-center gap-[12px]">
            <p className="font-['Volkhov:Bold',sans-serif] text-[28px] sm:text-[32px] text-gray-950 text-center">
              Booking Request Submitted!
            </p>
            <p className="font-['Inter:Regular',sans-serif] text-[16px] sm:text-[18px] text-[#5e6282] text-center max-w-[500px] px-4">
              Your booking request has been submitted. Our team will review it and contact you shortly with payment instructions.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="content-stretch flex flex-col gap-[32px] items-start relative w-full">
      <div className="content-stretch flex flex-col gap-[24px] items-start w-full">
        <p className="font-['Volkhov:Bold',sans-serif] leading-tight sm:leading-[45px] not-italic text-[28px] sm:text-[36px] text-gray-950">
          Payment Preference
        </p>
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[#5e6282] text-[16px] sm:text-[18px]">
          Select your preferred payment method. Payment details will be coordinated after your booking is confirmed.
        </p>
      </div>

      {/* Amount Summary */}
      <div className="w-full bg-gray-50 rounded-[12px] p-[20px] sm:p-[24px] border border-gray-200">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
          <p className="font-['Inter:Medium',sans-serif] font-medium text-[18px] sm:text-[20px] text-black">
            Estimated Total Amount
          </p>
          <p className="font-['Volkhov:Bold',sans-serif] text-[28px] sm:text-[32px] text-[#181e4b]">
            ${amount.toLocaleString()}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="content-stretch flex flex-col gap-[32px] items-start w-full">
        {/* Payment Method Selection */}
        <div className="content-stretch flex flex-col gap-[16px] items-start w-full">
          <label className="font-['Inter:Medium',sans-serif] font-medium text-[16px] sm:text-[18px] text-black">
            Select Preferred Payment Method *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[12px] sm:gap-[16px] w-full">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setSelectedMethod(method.id)}
                  className={`p-[16px] sm:p-[20px] rounded-[12px] border-2 transition-all text-left ${
                    selectedMethod === method.id
                      ? 'border-[#181e4b] bg-blue-50'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-start gap-[12px]">
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0 ${selectedMethod === method.id ? 'text-[#181e4b]' : 'text-gray-600'}`} />
                    <div className="flex flex-col gap-[4px]">
                      <p className="font-['Inter:Medium',sans-serif] font-medium text-[14px] sm:text-[16px] text-black">
                        {method.name}
                      </p>
                      <p className="text-[12px] sm:text-[14px] text-[#5e6282]">
                        {method.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Information Notice */}
        <div className="w-full bg-blue-50 rounded-[8px] p-[16px] border border-blue-200">
          <div className="flex items-start gap-[12px]">
            <Info className="w-5 h-5 text-[#181e4b] mt-1 flex-shrink-0" />
            <div className="flex flex-col gap-[4px]">
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[13px] sm:text-[14px] text-black">
                What Happens Next?
              </p>
              <p className="text-[12px] sm:text-[13px] text-[#5e6282]">
                After submitting your booking request, our team will review your details and contact you within 24 hours with payment instructions for your selected payment method.
              </p>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="w-full bg-green-50 rounded-[8px] p-[16px] border border-green-200">
          <div className="flex items-start gap-[12px]">
            <Lock className="w-5 h-5 text-green-700 mt-1 flex-shrink-0" />
            <div className="flex flex-col gap-[4px]">
              <p className="font-['Inter:Medium',sans-serif] font-medium text-[13px] sm:text-[14px] text-black">
                Secure & Safe
              </p>
              <p className="text-[12px] sm:text-[13px] text-[#5e6282]">
                Your information is encrypted and secure. No payment will be processed until you've confirmed with our team.
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="content-stretch flex gap-[12px] sm:gap-[16px] items-center justify-between w-full flex-col sm:flex-row">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="w-full sm:w-[140px] px-[32px] py-[14px] sm:py-[16px] rounded-[8px] border-2 border-[#181e4b] text-[#181e4b] hover:bg-[#181e4b] hover:text-white transition-colors font-['Inter:Medium',sans-serif] font-medium text-[15px] sm:text-[16px] text-center"
              disabled={loading}
            >
              Back
            </button>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto sm:flex-1 sm:max-w-[280px] px-[32px] py-[14px] sm:py-[16px] rounded-[8px] bg-[#97756E] text-white hover:bg-[#7f6159] transition-colors disabled:opacity-50 font-['Inter:Medium',sans-serif] font-medium text-[15px] sm:text-[16px] text-center"
          >
            {loading ? 'Submitting Request...' : 'Submit Booking Request'}
          </button>
        </div>
      </form>
    </div>
  );
}