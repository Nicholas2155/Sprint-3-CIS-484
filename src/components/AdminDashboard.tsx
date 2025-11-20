import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, MessageSquare, Calendar, User, Globe, Clock, AlertCircle, FileText, Eye, CheckCircle, XCircle, LogOut, Home, Send } from 'lucide-react';
import { getAllBookings, getContactSubmissions, getBookingInquiries, getAllMeetings, updateBookingStatus, getPendingBookings, getConfirmedBookingsWithUserInfo } from '../utils/supabase/client';
import invoiceImage from 'figma:asset/3b62c6e4c28d48ed478ffd2d86c3fbcdcd377999.png';
import { toast } from 'sonner@2.0.3';

type TabType = 'inquiries' | 'meetings' | 'bookings' | 'confirmed-bookings';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('inquiries');
  const [contacts, setContacts] = useState<any[]>([]);
  const [inquiries, setInquiries] = useState<any[]>([]);
  const [meetings, setMeetings] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [confirmedBookings, setConfirmedBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [respondingTo, setRespondingTo] = useState<string | null>(null);
  const [responseMessage, setResponseMessage] = useState('');

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [contactsData, inquiriesData, meetingsData, pendingBookingsData, confirmedBookingsData] = await Promise.all([
        getContactSubmissions().catch(() => []),
        getBookingInquiries().catch(() => []),
        getAllMeetings().catch(() => []),
        getPendingBookings().catch(() => []),
        getConfirmedBookingsWithUserInfo().catch(() => [])
      ]);
      
      setContacts(contactsData || []);
      setInquiries(inquiriesData || []);
      setMeetings(meetingsData || []);
      setBookings(pendingBookingsData || []);
      setConfirmedBookings(confirmedBookingsData || []);
    } catch (err) {
      console.error('Error fetching data:', err);
      // Don't show error - we have mock data fallback
      setContacts([]);
      setInquiries([]);
      setMeetings([]);
      setBookings([]);
      setConfirmedBookings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleConfirmBooking = async (bookingId: string) => {
    try {
      await updateBookingStatus(bookingId, 'confirmed');
      toast.success('Booking confirmed successfully!');
      // Refresh data
      await fetchAllData();
    } catch (error) {
      console.error('Error confirming booking:', error);
      toast.error('Failed to confirm booking');
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleLogout = () => {
    // Clear admin session data
    sessionStorage.removeItem('adminAuthenticated');
    navigate('/admin/login');
  };

  const handleRespond = (contactId: string) => {
    setRespondingTo(contactId);
    setResponseMessage('');
  };

  const handleResponseChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setResponseMessage(e.target.value);
  };

  const handleSendResponse = async () => {
    if (!respondingTo || !responseMessage) return;
    // Add logic to send response via email or API
    console.log(`Sending response to ${respondingTo}: ${responseMessage}`);
    // Reset after sending
    setRespondingTo(null);
    setResponseMessage('');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-[1400px] mx-auto px-[16px] md:px-[24px] py-[20px] md:py-[24px]">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="font-['Volkhov:Bold',sans-serif] text-[24px] md:text-[28px] text-[#181e4b]">
                Admin Dashboard
              </h1>
              <p className="text-[12px] md:text-[14px] text-[#5e6282] mt-[4px]">
                Grant Expedition - Manage submissions and bookings
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={fetchAllData}
                className="px-[14px] md:px-[16px] py-[8px] rounded-[8px] bg-[#181e4b] text-white hover:bg-[#0f1435] transition-colors text-[14px] whitespace-nowrap"
              >
                Refresh Data
              </button>
              <button 
                onClick={() => navigate('/')}
                className="px-[14px] md:px-[16px] py-[8px] rounded-[8px] bg-[#97756e] text-white hover:bg-[#8a6961] transition-colors flex items-center gap-2 text-[14px] whitespace-nowrap"
              >
                <Home className="w-[16px] h-[16px]" />
                <span className="hidden sm:inline">Main Site</span>
              </button>
              <button 
                onClick={handleLogout}
                className="px-[14px] md:px-[16px] py-[8px] rounded-[8px] bg-red-600 text-white hover:bg-red-700 transition-colors flex items-center gap-2 text-[14px] whitespace-nowrap"
              >
                <LogOut className="w-[16px] h-[16px]" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-[16px] md:px-[24px] py-[24px] md:py-[32px]">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px] md:gap-[24px] mb-[24px] md:mb-[32px]">
          <div className="bg-white p-[16px] md:p-[24px] rounded-[12px] border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] md:text-[14px] text-[#5e6282] mb-[4px] md:mb-[8px]">Contact Submissions</p>
                <p className="font-['Volkhov:Bold',sans-serif] text-[24px] md:text-[32px] text-gray-950">{contacts.length}</p>
              </div>
              <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-full bg-blue-100 flex items-center justify-center">
                <Mail className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] text-[#181e4b]" />
              </div>
            </div>
          </div>

          <div className="bg-white p-[16px] md:p-[24px] rounded-[12px] border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] md:text-[14px] text-[#5e6282] mb-[4px] md:mb-[8px]">Booking Requests</p>
                <p className="font-['Volkhov:Bold',sans-serif] text-[24px] md:text-[32px] text-gray-950">{inquiries.length + meetings.length}</p>
              </div>
              <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-full bg-purple-100 flex items-center justify-center">
                <MessageSquare className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white p-[16px] md:p-[24px] rounded-[12px] border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[12px] md:text-[14px] text-[#5e6282] mb-[4px] md:mb-[8px]">Pending Bookings</p>
                <p className="font-['Volkhov:Bold',sans-serif] text-[24px] md:text-[32px] text-gray-950">{bookings.length}</p>
              </div>
              <div className="w-[40px] h-[40px] md:w-[48px] md:h-[48px] rounded-full bg-green-100 flex items-center justify-center">
                <Calendar className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-[12px] p-[16px] mb-[32px] flex items-start gap-[12px]">
            <AlertCircle className="w-[20px] h-[20px] text-yellow-600 flex-shrink-0 mt-[2px]" />
            <div>
              <p className="font-medium text-yellow-900 mb-[4px]">Database Setup Required</p>
              <p className="text-[14px] text-yellow-800">{error}</p>
              <p className="text-[14px] text-yellow-800 mt-[8px]">
                Please check the <strong>SUPABASE_SETUP.md</strong> file for instructions on creating the required tables.
              </p>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-[12px] border border-gray-200 shadow-sm overflow-hidden">
          <div className="border-b border-gray-200 flex flex-col sm:flex-row overflow-x-auto">
            <button
              onClick={() => setActiveTab('inquiries')}
              className={`px-[16px] md:px-[24px] py-[12px] md:py-[16px] font-['Inter:Medium',sans-serif] font-medium text-[14px] md:text-[16px] transition-colors whitespace-nowrap ${
                activeTab === 'inquiries'
                  ? 'bg-[#181e4b] text-white'
                  : 'bg-white text-[#5e6282] hover:bg-gray-50'
              }`}
            >
              Inquiries ({contacts.length + inquiries.length})
            </button>
            <button
              onClick={() => setActiveTab('meetings')}
              className={`px-[16px] md:px-[24px] py-[12px] md:py-[16px] font-['Inter:Medium',sans-serif] font-medium text-[14px] md:text-[16px] transition-colors whitespace-nowrap ${
                activeTab === 'meetings'
                  ? 'bg-[#181e4b] text-white'
                  : 'bg-white text-[#5e6282] hover:bg-gray-50'
              }`}
            >
              Scheduled Meetings ({meetings.length})
            </button>
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-[16px] md:px-[24px] py-[12px] md:py-[16px] font-['Inter:Medium',sans-serif] font-medium text-[14px] md:text-[16px] transition-colors whitespace-nowrap ${
                activeTab === 'bookings'
                  ? 'bg-[#181e4b] text-white'
                  : 'bg-white text-[#5e6282] hover:bg-gray-50'
              }`}
            >
              Bookings ({bookings.length})
            </button>
            <button
              onClick={() => setActiveTab('confirmed-bookings')}
              className={`px-[16px] md:px-[24px] py-[12px] md:py-[16px] font-['Inter:Medium',sans-serif] font-medium text-[14px] md:text-[16px] transition-colors whitespace-nowrap ${
                activeTab === 'confirmed-bookings'
                  ? 'bg-[#181e4b] text-white'
                  : 'bg-white text-[#5e6282] hover:bg-gray-50'
              }`}
            >
              Confirmed Bookings ({confirmedBookings.length})
            </button>
          </div>

          <div className="p-[16px] md:p-[24px]">
            {loading ? (
              <div className="text-center py-[48px]">
                <div className="inline-block w-[48px] h-[48px] border-4 border-gray-200 border-t-[#181e4b] rounded-full animate-spin mb-[16px]"></div>
                <p className="text-[#5e6282]">Loading data...</p>
              </div>
            ) : (
              <>
                {/* Booking Inquiries Tab */}
                {activeTab === 'inquiries' && (
                  <div className="space-y-[16px]">
                    {inquiries.length === 0 && contacts.length === 0 ? (
                      <div className="text-center py-[48px]">
                        <MessageSquare className="w-[48px] h-[48px] text-gray-300 mx-auto mb-[16px]" />
                        <p className="text-[#5e6282]">No inquiries yet</p>
                        <p className="text-[14px] text-gray-400 mt-[8px]">
                          Contact messages will appear here
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Contact Messages */}
                        {contacts.map((contact) => (
                          <div key={contact.contact_id || contact.id} className="bg-gray-50 rounded-[8px] p-[16px] md:p-[20px] border border-gray-200">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-[12px] gap-2">
                              <div className="flex items-center gap-[12px] flex-wrap">
                                <Mail className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] text-[#181e4b]" />
                                <h3 className="font-['Inter:Medium',sans-serif] font-medium text-[16px] md:text-[18px] text-black break-words">
                                  Contact Message: {contact.first_name} {contact.last_name}
                                </h3>
                                <span className="px-[8px] py-[2px] bg-gray-600 text-white rounded-full text-[11px] md:text-[12px] whitespace-nowrap">
                                  Contact
                                </span>
                                {contact.handled_status && (
                                  <span className="px-[8px] py-[2px] bg-green-100 text-green-700 rounded-full text-[11px] md:text-[12px] whitespace-nowrap">
                                    Handled
                                  </span>
                                )}
                              </div>
                              <span className="text-[11px] md:text-[12px] text-[#5e6282] flex items-center gap-1 whitespace-nowrap">
                                <Clock className="w-[12px] h-[12px]" />
                                {formatDate(contact.created_at)}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] mb-[12px]">
                              <div className="flex items-center gap-[8px] overflow-hidden">
                                <Mail className="w-[16px] h-[16px] text-gray-400 flex-shrink-0" />
                                <a href={`mailto:${contact.email}`} className="text-[13px] md:text-[14px] text-[#181e4b] hover:underline truncate">
                                  {contact.email}
                                </a>
                              </div>
                              {contact.phone && (
                                <div className="flex items-center gap-[8px]">
                                  <Globe className="w-[16px] h-[16px] text-gray-400 flex-shrink-0" />
                                  <span className="text-[13px] md:text-[14px] text-gray-700 truncate">
                                    {contact.phone}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="bg-white rounded-[6px] p-[12px] border border-gray-200">
                              <p className="text-[13px] md:text-[14px] text-gray-700 whitespace-pre-wrap break-words">{contact.message}</p>
                            </div>
                            {!contact.handled_status && (
                              <div className="mt-[12px]">
                                <button
                                  onClick={() => handleRespond(contact.contact_id || contact.id)}
                                  className="px-[14px] md:px-[16px] py-[8px] rounded-[8px] bg-[#181e4b] text-white hover:bg-[#0f1435] transition-colors text-[13px] md:text-[14px] whitespace-nowrap"
                                >
                                  Respond
                                </button>
                              </div>
                            )}
                            {respondingTo === (contact.contact_id || contact.id) && (
                              <div className="mt-[12px]">
                                <textarea
                                  value={responseMessage}
                                  onChange={handleResponseChange}
                                  className="w-full p-[12px] rounded-[8px] border border-gray-300 text-[13px] md:text-[14px]"
                                  placeholder="Type your response here..."
                                ></textarea>
                                <button
                                  onClick={handleSendResponse}
                                  className="mt-[12px] px-[14px] md:px-[16px] py-[8px] rounded-[8px] bg-[#181e4b] text-white hover:bg-[#0f1435] transition-colors text-[13px] md:text-[14px] whitespace-nowrap flex items-center gap-2"
                                >
                                  <Send className="w-[14px] h-[14px] md:w-[16px] md:h-[16px]" />
                                  Send Response
                                </button>
                              </div>
                            )}
                          </div>
                        ))}
                        
                        {/* Meeting Requests */}
                        {meetings.map((meeting) => (
                          <div key={meeting.meeting_id} className="bg-blue-50 rounded-[8px] p-[16px] md:p-[20px] border-2 border-blue-200">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-[12px] gap-2">
                              <div className="flex items-center gap-[12px] flex-wrap">
                                <Calendar className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] text-blue-600" />
                                <h3 className="font-['Inter:Medium',sans-serif] font-medium text-[16px] md:text-[18px] text-black break-words">
                                  Scheduled Meeting: {meeting.name}
                                </h3>
                                <span className="px-[8px] py-[2px] bg-blue-600 text-white rounded-full text-[11px] md:text-[12px] whitespace-nowrap">
                                  Scheduled Meeting
                                </span>
                              </div>
                              <span className="text-[11px] md:text-[12px] text-[#5e6282] flex items-center gap-1 whitespace-nowrap">
                                <Clock className="w-[12px] h-[12px]" />
                                {formatDate(meeting.created_at)}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] mb-[12px]">
                              <div className="flex items-center gap-[8px] overflow-hidden">
                                <Mail className="w-[16px] h-[16px] text-blue-400 flex-shrink-0" />
                                <a href={`mailto:${meeting.email}`} className="text-[13px] md:text-[14px] text-blue-700 hover:underline truncate">
                                  {meeting.email}
                                </a>
                              </div>
                              {meeting.phone && (
                                <div className="flex items-center gap-[8px]">
                                  <Globe className="w-[16px] h-[16px] text-blue-400 flex-shrink-0" />
                                  <span className="text-[13px] md:text-[14px] text-gray-700 truncate">
                                    {meeting.phone}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="bg-white rounded-[6px] p-[12px] border border-blue-200 mb-[12px]">
                              <p className="text-[13px] md:text-[14px] font-medium text-blue-900 mb-[8px]">
                                📅 {meeting.meeting_date} at {meeting.meeting_time}
                              </p>
                              {meeting.notes && (
                                <p className="text-[13px] md:text-[14px] text-gray-700 whitespace-pre-wrap break-words">
                                  {meeting.notes}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}

                {/* Scheduled Meetings Tab */}
                {activeTab === 'meetings' && (
                  <div className="space-y-[16px]">
                    {meetings.length === 0 ? (
                      <div className="text-center py-[48px]">
                        <Calendar className="w-[48px] h-[48px] text-gray-300 mx-auto mb-[16px]" />
                        <p className="text-[#5e6282]">No scheduled meetings yet</p>
                        <p className="text-[14px] text-gray-400 mt-[8px]">
                          Scheduled meetings will appear here
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Sort meetings by date and display */}
                        {[...meetings]
                          .sort((a, b) => {
                            const dateA = new Date(a.meeting_date + ' ' + a.meeting_time);
                            const dateB = new Date(b.meeting_date + ' ' + b.meeting_time);
                            return dateA.getTime() - dateB.getTime();
                          })
                          .map((meeting) => (
                          <div key={meeting.meeting_id} className="bg-blue-50 rounded-[8px] p-[16px] md:p-[20px] border-2 border-blue-200">
                            <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-[12px] gap-2">
                              <div className="flex items-center gap-[12px] flex-wrap">
                                <Calendar className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] text-blue-600" />
                                <h3 className="font-['Inter:Medium',sans-serif] font-medium text-[16px] md:text-[18px] text-black break-words">
                                  Scheduled Meeting: {meeting.name}
                                </h3>
                                <span className="px-[8px] py-[2px] bg-blue-600 text-white rounded-full text-[11px] md:text-[12px] whitespace-nowrap">
                                  Meeting
                                </span>
                              </div>
                              <span className="text-[11px] md:text-[12px] text-[#5e6282] flex items-center gap-1 whitespace-nowrap">
                                <Clock className="w-[12px] h-[12px]" />
                                {formatDate(meeting.created_at)}
                              </span>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-[12px] mb-[12px]">
                              <div className="flex items-center gap-[8px] overflow-hidden">
                                <Mail className="w-[16px] h-[16px] text-blue-400 flex-shrink-0" />
                                <a href={`mailto:${meeting.email}`} className="text-[13px] md:text-[14px] text-blue-700 hover:underline truncate">
                                  {meeting.email}
                                </a>
                              </div>
                              {meeting.phone && (
                                <div className="flex items-center gap-[8px]">
                                  <Globe className="w-[16px] h-[16px] text-blue-400 flex-shrink-0" />
                                  <span className="text-[13px] md:text-[14px] text-gray-700 truncate">
                                    {meeting.phone}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="bg-white rounded-[6px] p-[12px] border border-blue-200 mb-[12px]">
                              <p className="text-[13px] md:text-[14px] font-medium text-blue-900 mb-[8px]">
                                📅 {meeting.meeting_date} at {meeting.meeting_time}
                              </p>
                              {meeting.notes && (
                                <p className="text-[13px] md:text-[14px] text-gray-700 whitespace-pre-wrap break-words">
                                  {meeting.notes}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                )}

                {/* Complete Bookings Tab */}
                {activeTab === 'bookings' && (
                  <div className="space-y-[16px]">
                    {bookings.length === 0 ? (
                      <div className="text-center py-[48px]">
                        <FileText className="w-[48px] h-[48px] text-gray-300 mx-auto mb-[16px]" />
                        <p className="text-[#5e6282]">No pending bookings</p>
                        <p className="text-[14px] text-gray-400 mt-[8px]">
                          New booking requests will appear here
                        </p>
                      </div>
                    ) : (
                      bookings.map((booking) => (
                        <div key={booking.booking_id} className="bg-gray-50 rounded-[8px] p-[16px] md:p-[20px] border border-gray-200">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-[12px] gap-2">
                            <div className="flex items-center gap-[12px] flex-wrap">
                              <FileText className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] text-[#181e4b]" />
                              <h3 className="font-['Inter:Medium',sans-serif] font-medium text-[16px] md:text-[18px] text-black break-words">
                                Booking #{booking.booking_id}
                              </h3>
                              <span className="px-[8px] py-[2px] bg-yellow-100 text-yellow-700 rounded-full text-[11px] md:text-[12px] whitespace-nowrap">
                                Pending Approval
                              </span>
                            </div>
                            <span className="text-[11px] md:text-[12px] text-[#5e6282] flex items-center gap-1 whitespace-nowrap">
                              <Clock className="w-[12px] h-[12px]" />
                              {formatDate(booking.created_at)}
                            </span>
                          </div>
                          
                          {/* Customer Information Section */}
                          <div className="bg-blue-50 rounded-[8px] p-[12px] md:p-[16px] mb-[12px] border border-blue-200">
                            <h4 className="font-['Inter:SemiBold',sans-serif] text-[14px] md:text-[15px] text-blue-900 mb-[8px] flex items-center gap-2">
                              <User className="w-[16px] h-[16px]" />
                              Customer Information
                            </h4>
                            <div className="grid grid-cols-1 gap-[8px]">
                              <div className="flex items-start gap-[8px]">
                                <span className="font-['Inter:Medium',sans-serif] text-[13px] md:text-[14px] text-blue-800 min-w-[80px]">
                                  Real Name:
                                </span>
                                <span className="font-['Inter:Regular',sans-serif] text-[13px] md:text-[14px] text-gray-900">
                                  {booking.client_users?.users?.first_name} {booking.client_users?.users?.last_name}
                                </span>
                              </div>
                              <div className="flex items-start gap-[8px]">
                                <span className="font-['Inter:Medium',sans-serif] text-[13px] md:text-[14px] text-blue-800 min-w-[80px]">
                                  Username:
                                </span>
                                <span className="font-['Inter:Regular',sans-serif] text-[13px] md:text-[14px] text-gray-900">
                                  {booking.client_users?.users?.email?.split('@')[0]}
                                </span>
                              </div>
                              <div className="flex items-start gap-[8px] overflow-hidden">
                                <span className="font-['Inter:Medium',sans-serif] text-[13px] md:text-[14px] text-blue-800 min-w-[80px]">
                                  Email:
                                </span>
                                <a 
                                  href={`mailto:${booking.client_users?.users?.email}`} 
                                  className="font-['Inter:Regular',sans-serif] text-[13px] md:text-[14px] text-[#181e4b] hover:underline truncate"
                                >
                                  {booking.client_users?.users?.email}
                                </a>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-white rounded-[6px] p-[12px] border border-gray-200 mb-[12px]">
                            <div className="grid grid-cols-2 gap-[8px] text-[13px] md:text-[14px]">
                              <p><strong>Adults:</strong> {booking.num_adults}</p>
                              <p><strong>Children:</strong> {booking.num_children}</p>
                              <p><strong>Start:</strong> {booking.start_date}</p>
                              <p><strong>End:</strong> {booking.travel_end_date}</p>
                            </div>
                            {booking.preferred_payment_method && (
                              <p className="mt-[8px] text-[13px] md:text-[14px] text-gray-700">
                                <strong>Preferred Payment:</strong> <span className="capitalize">{booking.preferred_payment_method.replace('-', ' ')}</span>
                              </p>
                            )}
                            {booking.special_requests && (
                              <p className="mt-[8px] text-[13px] md:text-[14px] text-gray-700">
                                <strong>Special Requests:</strong> {booking.special_requests}
                              </p>
                            )}
                          </div>
                          <button
                            onClick={() => handleConfirmBooking(booking.booking_id)}
                            className="px-[14px] md:px-[16px] py-[8px] rounded-[8px] bg-green-600 text-white hover:bg-green-700 transition-colors text-[13px] md:text-[14px] whitespace-nowrap flex items-center gap-2"
                          >
                            <CheckCircle className="w-[14px] h-[14px] md:w-[16px] md:h-[16px]" />
                            Confirm Booking
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {/* Confirmed Bookings Tab */}
                {activeTab === 'confirmed-bookings' && (
                  <div className="space-y-[16px]">
                    {confirmedBookings.length === 0 ? (
                      <div className="text-center py-[48px]">
                        <CheckCircle className="w-[48px] h-[48px] text-gray-300 mx-auto mb-[16px]" />
                        <p className="text-[#5e6282]">No confirmed bookings yet</p>
                        <p className="text-[14px] text-gray-400 mt-[8px]">
                          Confirmed bookings will appear here
                        </p>
                      </div>
                    ) : (
                      confirmedBookings.map((booking) => (
                        <div key={booking.booking_id} className="bg-green-50 rounded-[8px] p-[16px] md:p-[20px] border-2 border-green-200">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-[12px] gap-2">
                            <div className="flex items-center gap-[12px] flex-wrap">
                              <CheckCircle className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] text-green-600" />
                              <h3 className="font-['Inter:Medium',sans-serif] font-medium text-[16px] md:text-[18px] text-black break-words">
                                Booking #{booking.booking_id}
                              </h3>
                              <span className="px-[8px] py-[2px] bg-green-600 text-white rounded-full text-[11px] md:text-[12px] whitespace-nowrap">
                                Confirmed
                              </span>
                            </div>
                            <span className="text-[11px] md:text-[12px] text-[#5e6282] flex items-center gap-1 whitespace-nowrap">
                              <Clock className="w-[12px] h-[12px]" />
                              {formatDate(booking.created_at)}
                            </span>
                          </div>
                          
                          {/* Customer Information Section */}
                          <div className="bg-white rounded-[8px] p-[12px] md:p-[16px] mb-[12px] border border-green-300">
                            <h4 className="font-['Inter:SemiBold',sans-serif] text-[14px] md:text-[15px] text-green-900 mb-[8px] flex items-center gap-2">
                              <User className="w-[16px] h-[16px]" />
                              Customer Information
                            </h4>
                            <div className="grid grid-cols-1 gap-[8px]">
                              <div className="flex items-start gap-[8px]">
                                <span className="font-['Inter:Medium',sans-serif] text-[13px] md:text-[14px] text-green-800 min-w-[80px]">
                                  Real Name:
                                </span>
                                <span className="font-['Inter:Regular',sans-serif] text-[13px] md:text-[14px] text-gray-900">
                                  {booking.client_users?.users?.first_name} {booking.client_users?.users?.last_name}
                                </span>
                              </div>
                              <div className="flex items-start gap-[8px]">
                                <span className="font-['Inter:Medium',sans-serif] text-[13px] md:text-[14px] text-green-800 min-w-[80px]">
                                  Username:
                                </span>
                                <span className="font-['Inter:Regular',sans-serif] text-[13px] md:text-[14px] text-gray-900">
                                  {booking.client_users?.users?.email?.split('@')[0]}
                                </span>
                              </div>
                              <div className="flex items-start gap-[8px] overflow-hidden">
                                <span className="font-['Inter:Medium',sans-serif] text-[13px] md:text-[14px] text-green-800 min-w-[80px]">
                                  Email:
                                </span>
                                <a 
                                  href={`mailto:${booking.client_users?.users?.email}`} 
                                  className="font-['Inter:Regular',sans-serif] text-[13px] md:text-[14px] text-green-700 hover:underline truncate"
                                >
                                  {booking.client_users?.users?.email}
                                </a>
                              </div>
                            </div>
                          </div>
                          
                          <div className="bg-white rounded-[6px] p-[12px] border border-green-200 mb-[12px]">
                            <div className="grid grid-cols-2 gap-[8px] text-[13px] md:text-[14px]">
                              <p><strong>Adults:</strong> {booking.num_adults}</p>
                              <p><strong>Children:</strong> {booking.num_children}</p>
                              <p><strong>Start:</strong> {booking.start_date}</p>
                              <p><strong>End:</strong> {booking.travel_end_date}</p>
                            </div>
                            {booking.special_requests && (
                              <p className="mt-[8px] text-[13px] md:text-[14px] text-gray-700">
                                <strong>Special Requests:</strong> {booking.special_requests}
                              </p>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}