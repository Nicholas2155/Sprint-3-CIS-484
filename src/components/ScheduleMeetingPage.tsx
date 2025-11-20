import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CalendarScheduling from './CalendarScheduling';
import SharedHeader from './SharedHeader';
import LoadingImport from '../imports/Loading';
import MeetingSuccessModal from './MeetingSuccessModal';
import { createMeeting } from '../utils/supabase/client';
import { toast } from 'sonner';

export default function ScheduleMeetingPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const handleComplete = async (data: any) => {
    setIsSubmitting(true);
    
    try {
      await createMeeting({
        name: data.name,
        email: data.email,
        phone: data.phone,
        meeting_date: data.date,
        meeting_time: data.time,
        timezone: data.timezone,
        notes: data.message || data.notes,
      });
      
      // Store email and show success modal
      setUserEmail(data.email);
      setIsSubmitting(false);
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Error scheduling meeting:', error);
      toast.error('Failed to schedule meeting. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleCloseModal = () => {
    setShowSuccessModal(false);
    // Navigate to home page after closing modal
    navigate('/');
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (isSubmitting) {
    return <LoadingImport />;
  }

  return (
    <div className="bg-white min-h-screen">
      {/* Header with Logo and Navigation */}
      <SharedHeader />

      {/* Main Content */}
      <div className="max-w-[900px] mx-auto px-[24px] py-[48px]">
        <div className="text-center mb-8">
          <h1 className="font-['Volkhov:Bold',sans-serif] text-[32px] sm:text-[40px] text-[#101828] mb-4">
            Schedule a Meeting with Samwel
          </h1>
          <p className="font-['Inter:Regular',sans-serif] text-[16px] sm:text-[18px] text-[#5e6282] max-w-[600px] mx-auto">
            Book a virtual consultation to discuss your Tanzanian adventure plans in detail.
          </p>
        </div>
        
        <CalendarScheduling
          onComplete={handleComplete}
          onBack={handleBack}
        />
      </div>

      {/* Footer Spacer */}
      <div className="h-[100px]" />

      {/* Meeting Success Modal */}
      {showSuccessModal && (
        <MeetingSuccessModal
          isOpen={showSuccessModal}
          email={userEmail}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
}