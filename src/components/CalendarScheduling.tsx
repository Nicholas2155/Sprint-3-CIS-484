import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Mail, Phone, MessageSquare, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CalendarSchedulingProps {
  bookingData?: any;
  onComplete?: (data: any) => void;
  onBack?: () => void;
}

export default function CalendarScheduling({ bookingData, onComplete, onBack }: CalendarSchedulingProps) {
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [availableSlots, setAvailableSlots] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [timeSlotError, setTimeSlotError] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Generate next 30 days for date selection (excluding past dates and next 2 days)
  const generateDates = () => {
    const dates = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day
    
    // Start from 2 days after today (to give 2-day advance notice)
    const minDate = new Date(today);
    minDate.setDate(today.getDate() + 2);
    
    // Generate 30 days starting from minDate
    for (let i = 0; i < 30; i++) {
      const date = new Date(minDate);
      date.setDate(minDate.getDate() + i);
      dates.push(date.toISOString().split('T')[0]);
    }
    return dates;
  };

  const dates = generateDates();

  // Fetch available time slots when date is selected
  useEffect(() => {
    if (selectedDate) {
      fetchAvailability(selectedDate);
    }
  }, [selectedDate]);

  const fetchAvailability = async (date: string) => {
    setLoading(true);
    setTimeSlotError('');
    try {
      // Check if supabase is available
      if (!supabase) {
        // If no Supabase, show all slots as available
        const availableSlots = [];
        for (let hour = 9; hour < 17; hour++) {
          const timeSlot = `${hour.toString().padStart(2, '0')}:00`;
          availableSlots.push({
            time: timeSlot,
            available: true
          });
        }
        setAvailableSlots(availableSlots);
        setLoading(false);
        return;
      }

      // Fetch existing meetings for the selected date
      const { data: existingMeetings, error } = await supabase
        .from('meetings')
        .select('meeting_time')
        .eq('meeting_date', date);

      if (error && error.code !== 'PGRST116') {
        console.error('Error fetching meetings:', error);
      }

      // Create a set of booked time slots
      const bookedSlots = new Set(
        (existingMeetings || []).map((meeting: any) => meeting.meeting_time)
      );

      // Generate available time slots (9 AM - 5 PM, 1-hour slots)
      const availableSlots = [];
      for (let hour = 9; hour < 17; hour++) {
        const timeSlot = `${hour.toString().padStart(2, '0')}:00`;
        availableSlots.push({
          time: timeSlot,
          available: !bookedSlots.has(timeSlot)
        });
      }
      setAvailableSlots(availableSlots);
    } catch (error) {
      console.error('Error fetching availability:', error);
      // Show all slots as available on error
      const availableSlots = [];
      for (let hour = 9; hour < 17; hour++) {
        const timeSlot = `${hour.toString().padStart(2, '0')}:00`;
        availableSlots.push({
          time: timeSlot,
          available: true
        });
      }
      setAvailableSlots(availableSlots);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedDate || !selectedTime || !formData.name || !formData.email) {
      alert('Please fill in all required fields');
      return;
    }

    // Check if the selected time slot is still available
    setLoading(true);
    setTimeSlotError('');
    
    try {
      if (supabase) {
        const { data: existingMeetings, error } = await supabase
          .from('meetings')
          .select('meeting_id')
          .eq('meeting_date', selectedDate)
          .eq('meeting_time', selectedTime);

        if (error && error.code !== 'PGRST116') {
          console.error('Error checking availability:', error);
        }

        if (existingMeetings && existingMeetings.length > 0) {
          setTimeSlotError('Please select another time, this one is unavailable.');
          setLoading(false);
          // Refresh availability
          await fetchAvailability(selectedDate);
          setSelectedTime('');
          return;
        }
      }

      // If available, pass the data to parent component
      if (onComplete) {
        onComplete({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          date: selectedDate,
          time: selectedTime,
          meeting_date: selectedDate,
          meeting_time: selectedTime,
          notes: formData.message,
          timezone: 'EAT' // East Africa Time
        });
      }
    } catch (error) {
      console.error('Error validating time slot:', error);
      setTimeSlotError('Error checking availability. Please try again.');
      setLoading(false);
    }
  };

  const handleSkip = () => {
    if (onComplete) {
      onComplete({
        name: bookingData?.personalName || '',
        email: bookingData?.personalEmail || '',
        phone: bookingData?.personalPhone || '',
        message: '',
        date: 'To be scheduled via email',
        time: 'To be scheduled via email',
        bookingId: 'SKIPPED-' + Date.now(),
        skipped: true
      });
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="content-stretch flex flex-col gap-[24px] sm:gap-[32px] items-start relative w-full">
      <div className="content-stretch flex flex-col gap-[16px] sm:gap-[24px] items-start w-full">
        <p className="font-['Volkhov:Bold',sans-serif] leading-tight sm:leading-[45px] not-italic text-[28px] sm:text-[36px] text-gray-950">
          Schedule a Virtual Meeting
        </p>
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[#5e6282] text-[16px] sm:text-[18px]">
          Book a consultation with Samuel to discuss your Tanzanian adventure plans.
        </p>
        <div className="bg-blue-50 rounded-[10px] p-4 border border-blue-200 w-full">
          <p className="font-['Inter:Regular',sans-serif] text-[13px] sm:text-[14px] text-[#1E1D4C]">
            💡 <span className="font-medium">Optional:</span> This meeting is recommended but not required. You can skip this step and we'll reach out via email instead.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="content-stretch flex flex-col gap-[24px] sm:gap-[32px] items-start w-full">
        {/* Date Selection */}
        <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
          <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] sm:text-[16px] text-black flex items-center gap-[8px]">
            <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
            Select Date
          </label>
          <p className="text-[13px] text-[#5e6282]">
            Please select a date at least 2 days in advance to ensure availability.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-7 gap-[8px] w-full">
            {dates.slice(0, 14).map((date) => (
              <button
                key={date}
                type="button"
                onClick={() => setSelectedDate(date)}
                className={`p-[8px] sm:p-[12px] rounded-[8px] border transition-colors ${
                  selectedDate === date
                    ? 'bg-[#181e4b] text-white border-[#181e4b]'
                    : 'bg-white text-black border-gray-300 hover:border-[#181e4b]'
                }`}
              >
                <div className="flex flex-col items-center gap-[2px] sm:gap-[4px]">
                  <span className="text-[10px] sm:text-[12px]">{formatDate(date).split(' ')[0]}</span>
                  <span className="font-medium text-[12px] sm:text-base">{formatDate(date).split(' ')[2]}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Time Selection */}
        {selectedDate && (
          <div className="content-stretch flex flex-col gap-[12px] items-start w-full">
            <label className="font-['Inter:Medium',sans-serif] font-medium text-[15px] sm:text-[16px] text-black flex items-center gap-[8px]">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              Select Time
            </label>
            
            {/* Error Message */}
            {timeSlotError && (
              <div className="bg-red-50 border border-red-200 rounded-[8px] p-[12px] flex items-start gap-[8px] w-full">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-[2px]" />
                <p className="text-[13px] sm:text-[14px] text-red-800 font-medium">
                  {timeSlotError}
                </p>
              </div>
            )}
            
            {loading ? (
              <p className="text-[14px] sm:text-base text-[#5e6282]">Loading available times...</p>
            ) : availableSlots.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-[8px] sm:gap-[12px] w-full">
                {availableSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => slot.available && setSelectedTime(slot.time)}
                    disabled={!slot.available}
                    className={`p-[10px] sm:p-[12px] rounded-[8px] border transition-colors text-[14px] sm:text-base ${
                      !slot.available
                        ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                        : selectedTime === slot.time
                        ? 'bg-[#181e4b] text-white border-[#181e4b]'
                        : 'bg-white text-black border-gray-300 hover:border-[#181e4b]'
                    }`}
                  >
                    {slot.time}
                    {!slot.available && <span className="text-[10px] block mt-1">Booked</span>}
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-[14px] sm:text-base text-[#5e6282]">No available time slots for this date.</p>
            )}
          </div>
        )}

        {/* Contact Information */}
        {selectedTime && (
          <div className="content-stretch flex flex-col gap-[20px] sm:gap-[24px] items-start w-full">
            <p className="font-['Inter:Medium',sans-serif] font-medium text-[16px] sm:text-[18px] text-black">
              Your Information
            </p>
            
            <div className="content-stretch flex flex-col sm:flex-row gap-[16px] items-start w-full">
              <div className="content-stretch flex flex-col gap-[8px] items-start flex-1 w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[13px] sm:text-[14px] text-black flex items-center gap-[8px]">
                  <User className="w-3 h-3 sm:w-4 sm:h-4" />
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-[14px] sm:px-[16px] py-[10px] sm:py-[12px] rounded-[8px] border border-[#e0e0e0] focus:outline-none focus:border-[#181e4b] text-[14px] sm:text-base"
                  placeholder="John Doe"
                />
              </div>

              <div className="content-stretch flex flex-col gap-[8px] items-start flex-1 w-full">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[13px] sm:text-[14px] text-black flex items-center gap-[8px]">
                  <Mail className="w-3 h-3 sm:w-4 sm:h-4" />
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-[14px] sm:px-[16px] py-[10px] sm:py-[12px] rounded-[8px] border border-[#e0e0e0] focus:outline-none focus:border-[#181e4b] text-[14px] sm:text-base"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
              <label className="font-['Inter:Medium',sans-serif] font-medium text-[13px] sm:text-[14px] text-black flex items-center gap-[8px]">
                <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-[14px] sm:px-[16px] py-[10px] sm:py-[12px] rounded-[8px] border border-[#e0e0e0] focus:outline-none focus:border-[#181e4b] text-[14px] sm:text-base"
                placeholder="+255 766 437 358"
              />
            </div>

            <div className="content-stretch flex flex-col gap-[8px] items-start w-full">
              <label className="font-['Inter:Medium',sans-serif] font-medium text-[13px] sm:text-[14px] text-black flex items-center gap-[8px]">
                <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4" />
                Message or Questions
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-[14px] sm:px-[16px] py-[10px] sm:py-[12px] rounded-[8px] border border-[#e0e0e0] focus:outline-none focus:border-[#181e4b] min-h-[100px] text-[14px] sm:text-base"
                placeholder="Tell us about your travel plans or any questions you have..."
              />
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {selectedTime && (
          <div className="content-stretch flex flex-col sm:flex-row gap-[12px] sm:gap-[16px] items-stretch sm:items-center justify-between w-full">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                className="px-[24px] sm:px-[32px] py-[12px] sm:py-[16px] rounded-[8px] border-2 border-gray-300 text-black hover:bg-gray-50 transition-colors font-['Inter:Medium',sans-serif] font-medium text-[14px] sm:text-[16px] w-full sm:w-auto"
                disabled={loading}
              >
                Back
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              className="px-[24px] sm:px-[32px] py-[12px] sm:py-[16px] rounded-[8px] bg-[#DF6951] text-white hover:bg-[#c85a43] transition-colors disabled:opacity-50 sm:ml-auto font-['Inter:Medium',sans-serif] font-medium text-[14px] sm:text-[16px] w-full sm:w-[220px]"
            >
              {loading ? 'Scheduling...' : 'Schedule Meeting'}
            </button>
          </div>
        )}
      </form>

      {/* Skip/Back Button - Shows at bottom if no time selected */}
      {!selectedTime && (
        <div className="content-stretch flex flex-col sm:flex-row gap-[12px] sm:gap-[16px] items-stretch sm:items-center justify-between w-full">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="px-[24px] sm:px-[32px] py-[12px] sm:py-[16px] rounded-[8px] border-2 border-gray-300 text-black hover:bg-gray-50 transition-colors font-['Inter:Medium',sans-serif] font-medium text-[14px] sm:text-[16px] w-full sm:w-auto"
            >
              Back
            </button>
          )}
          <button
            type="button"
            onClick={handleSkip}
            className="px-[24px] sm:px-[32px] py-[12px] sm:py-[16px] rounded-[8px] bg-[#DF6951] text-white hover:bg-[#c85a43] transition-colors font-['Inter:Medium',sans-serif] font-medium text-[14px] sm:text-[16px] w-full sm:w-[220px] sm:ml-auto"
          >
            Skip Meeting
          </button>
        </div>
      )}
    </div>
  );
}