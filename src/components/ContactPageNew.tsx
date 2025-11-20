import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import CalendarScheduling from './CalendarScheduling';
import ContactSuccessModal from './ContactSuccessModal';
import MeetingSuccessModal from './MeetingSuccessModal';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Send, Calendar } from 'lucide-react';
import ResponsiveFooter from './ResponsiveFooter';
import { createContactSubmission, createMeeting } from '../utils/supabase/client';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

export default function ContactPageNew() {
  const navigate = useNavigate();
  const { currentLanguage } = useTranslation();
  const [showScheduler, setShowScheduler] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showMeetingSuccessModal, setShowMeetingSuccessModal] = useState(false);
  const [meetingEmail, setMeetingEmail] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    interests: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    // Validate phone number if provided
    if (formData.phone) {
      const phoneDigits = formData.phone.replace(/\D/g, ''); // Remove all non-digit characters
      if (phoneDigits.length < 10 || phoneDigits.length > 11) {
        toast.error('Phone number must be 10-11 digits');
        return;
      }
    }
    
    setIsSubmitting(true);
    
    try {
      // Build message with country and interests if provided
      let fullMessage = formData.message;
      if (formData.country || formData.interests) {
        const additionalInfo = [];
        if (formData.country) additionalInfo.push(`Country: ${formData.country}`);
        if (formData.interests) additionalInfo.push(`Interests: ${formData.interests}`);
        fullMessage = `${additionalInfo.join('\n')}\n\nMessage:\n${formData.message}`;
      }
      
      await createContactSubmission({
        first_name: formData.firstName,
        last_name: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        message: fullMessage,
      });
      
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      
      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        country: '',
        interests: '',
        message: '',
      });
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error('Failed to send message. Please try again or contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Special handling for phone number - only allow digits, spaces, hyphens, parentheses, and plus sign
    if (name === 'phone') {
      const sanitized = value.replace(/[^0-9\s\-\(\)\+]/g, '');
      setFormData({
        ...formData,
        [name]: sanitized,
      });
      return;
    }
    
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const faqs = [
    {
      question: "What types of tours do you offer?",
      answer: "We offer wildlife safaris, cultural tours, mountain trekking, beach holidays, and custom tailor-made experiences."
    },
    {
      question: "What is included in the tour price?",
      answer: "Most tours include accommodation, transport, park fees, and meals as specified. Details vary by package."
    },
    {
      question: "How do I book a tour?",
      answer: "You can book through our website or contact us directly via email or phone."
    },
    {
      question: "What's the cancellation policy?",
      answer: "Cancellation policies vary by tour. Please contact us for specific details."
    },
    {
      question: "Do you offer private tours?",
      answer: "Yes! We specialize in private, tailor-made safaris customized to your preferences."
    },
    {
      question: "What should I pack for a safari?",
      answer: "Light, neutral-colored clothing, sunscreen, hat, binoculars, and camera. We'll send a detailed packing list upon booking."
    },
    {
      question: "Is Tanzania safe for tourists?",
      answer: "Yes, Tanzania is generally very safe for tourists, especially on organized tours with experienced guides."
    },
    {
      question: "What is the best time to visit?",
      answer: "June to October for the Great Migration, December to March for calving season. Year-round safaris are excellent."
    },
    {
      question: "Do I need vaccinations?",
      answer: "Yellow fever vaccination is required. Consult your doctor about malaria prophylaxis and other recommended vaccines."
    },
    {
      question: "What currency is used in Tanzania?",
      answer: "Tanzanian Shilling (TZS), but US Dollars are widely accepted for tourism services."
    },
  ];

  const handleMeetingScheduled = async (data: any) => {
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
      
      setShowScheduler(false);
      setMeetingEmail(data.email);
      setShowMeetingSuccessModal(true);
      setIsSubmitting(false);
    } catch (error) {
      console.error('Error scheduling meeting:', error);
      toast.error('Failed to schedule meeting. Please try again.');
      setIsSubmitting(false);
    }
  };

  const handleScheduleMeetingClick = () => {
    setShowSuccessModal(false);
    setShowScheduler(true);
    // Scroll to meeting scheduler section
    setTimeout(() => {
      const element = document.getElementById('meeting-scheduler');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  return (
    <div className="bg-white min-h-screen w-full">
      <SharedHeader />

      {/* Contact Form Section */}
      <div className="bg-gray-50 py-8 sm:py-16 px-4 sm:px-8 lg:px-[75px]">
        <div className="max-w-[1280px] mx-auto">
          {/* Header */}
          <div className="mb-8 sm:mb-16 text-center">
            <h1 className="font-['Inter:Regular',sans-serif] text-[28px] sm:text-[36px] text-[#101828] mb-4 tracking-[0.3691px] font-[Volkhov]">
              Send us an inquiry!
            </h1>
            <p className="font-['Inter:Regular',sans-serif] text-[16px] sm:text-[20px] text-[rgb(0,0,0)] max-w-[768px] mx-auto tracking-[-0.4492px] font-[Volkhov] px-4">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          {/* Contact Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-8 sm:mb-16">
            {/* Left Column - Get In Touch */}
            <div className="flex flex-col gap-6">
              <h2 className="font-['Inter:Regular',sans-serif] text-[24px] text-[#101828] tracking-[0.0703px]">
                Get In Touch
              </h2>

              {/* Email */}
              <div className="flex gap-4 items-start">
                <div className="bg-white rounded-[10px] size-[48px] flex items-center justify-center">
                  <Mail className="size-[24px] text-[#97756e]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-['Inter:Regular',sans-serif] text-[18px] text-[#101828] tracking-[-0.4395px]">
                    Email
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] tracking-[-0.3125px]">
                    info@grantexpedition.com
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] tracking-[-0.3125px]">
                    bookings@grantexpedition.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4 items-start">
                <div className="bg-white rounded-[10px] size-[48px] flex items-center justify-center">
                  <Phone className="size-[24px] text-[#97756e]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-['Inter:Regular',sans-serif] text-[18px] text-[#101828] tracking-[-0.4395px]">
                    Phone
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] tracking-[-0.3125px]">
                    +255 766 437 358
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] tracking-[-0.3125px]">
                    Available 24/7
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4 items-start">
                <div className="bg-white rounded-[10px] size-[48px] flex items-center justify-center">
                  <MapPin className="size-[24px] text-[#97756e]" />
                </div>
                <div className="flex flex-col gap-1">
                  <p className="font-['Inter:Regular',sans-serif] text-[18px] text-[#101828] tracking-[-0.4395px]">
                    Location
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] tracking-[-0.3125px]">
                    Arusha, Tanzania
                  </p>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] tracking-[-0.3125px]">
                    East Africa
                  </p>
                </div>
              </div>

              {/* Office Hours */}
              <div className="bg-amber-50 rounded-[10px] p-6 border border-[#fee685]">
                <p className="font-['Inter:Regular',sans-serif] text-[18px] text-[#101828] mb-2 tracking-[-0.4395px]">
                  Office Hours
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] mb-1 tracking-[-0.3125px]">
                  Monday - Friday: 8:00 AM - 6:00 PM EAT
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] mb-1 tracking-[-0.3125px]">
                  Saturday: 9:00 AM - 4:00 PM EAT
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#4a5565] tracking-[-0.3125px]">
                  Sunday: Emergency calls only
                </p>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="bg-white rounded-[10px] p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col">
                    <label className="font-['Inter:Medium',sans-serif] text-[14px] text-neutral-950 mb-1 tracking-[-0.1504px]">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="John"
                      required
                      className="bg-[#f3f3f5] h-[36px] rounded-[8px] px-3 font-['Inter:Regular',sans-serif] text-[14px] text-[#717182] tracking-[-0.1504px]"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="font-['Inter:Medium',sans-serif] text-[14px] text-neutral-950 mb-1 tracking-[-0.1504px]">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Doe"
                      required
                      className="bg-[#f3f3f5] h-[36px] rounded-[8px] px-3 font-['Inter:Regular',sans-serif] text-[14px] text-[#717182] tracking-[-0.1504px]"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label className="font-['Inter:Medium',sans-serif] text-[14px] text-neutral-950 mb-1 tracking-[-0.1504px]">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john.doe@example.com"
                    required
                    className="bg-[#f3f3f5] h-[36px] rounded-[8px] px-3 font-['Inter:Regular',sans-serif] text-[14px] text-[#717182] tracking-[-0.1504px]"
                  />
                </div>

                {/* Phone */}
                <div className="flex flex-col">
                  <label className="font-['Inter:Medium',sans-serif] text-[14px] text-neutral-950 mb-1 tracking-[-0.1504px]">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 234 567 8900"
                    className="bg-[#f3f3f5] h-[36px] rounded-[8px] px-3 font-['Inter:Regular',sans-serif] text-[14px] text-[#717182] tracking-[-0.1504px]"
                  />
                </div>

                {/* Country */}
                <div className="flex flex-col">
                  <label className="font-['Inter:Medium',sans-serif] text-[14px] text-neutral-950 mb-1 tracking-[-0.1504px]">
                    Country
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    className="bg-[#f3f3f5] h-[36px] rounded-[8px] px-3 font-['Inter:Regular',sans-serif] text-[14px] text-[#717182] tracking-[-0.1504px]"
                  >
                    <option value="">Select your country</option>
                    <option value="Afghanistan">Afghanistan</option>
                    <option value="Albania">Albania</option>
                    <option value="Algeria">Algeria</option>
                    <option value="Andorra">Andorra</option>
                    <option value="Angola">Angola</option>
                    <option value="Antigua and Barbuda">Antigua and Barbuda</option>
                    <option value="Argentina">Argentina</option>
                    <option value="Armenia">Armenia</option>
                    <option value="Australia">Australia</option>
                    <option value="Austria">Austria</option>
                    <option value="Azerbaijan">Azerbaijan</option>
                    <option value="Bahamas">Bahamas</option>
                    <option value="Bahrain">Bahrain</option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="Barbados">Barbados</option>
                    <option value="Belarus">Belarus</option>
                    <option value="Belgium">Belgium</option>
                    <option value="Belize">Belize</option>
                    <option value="Benin">Benin</option>
                    <option value="Bhutan">Bhutan</option>
                    <option value="Bolivia">Bolivia</option>
                    <option value="Bosnia and Herzegovina">Bosnia and Herzegovina</option>
                    <option value="Botswana">Botswana</option>
                    <option value="Brazil">Brazil</option>
                    <option value="Brunei">Brunei</option>
                    <option value="Bulgaria">Bulgaria</option>
                    <option value="Burkina Faso">Burkina Faso</option>
                    <option value="Burundi">Burundi</option>
                    <option value="Cabo Verde">Cabo Verde</option>
                    <option value="Cambodia">Cambodia</option>
                    <option value="Cameroon">Cameroon</option>
                    <option value="Canada">Canada</option>
                    <option value="Central African Republic">Central African Republic</option>
                    <option value="Chad">Chad</option>
                    <option value="Chile">Chile</option>
                    <option value="China">China</option>
                    <option value="Colombia">Colombia</option>
                    <option value="Comoros">Comoros</option>
                    <option value="Congo">Congo</option>
                    <option value="Costa Rica">Costa Rica</option>
                    <option value="Croatia">Croatia</option>
                    <option value="Cuba">Cuba</option>
                    <option value="Cyprus">Cyprus</option>
                    <option value="Czech Republic">Czech Republic</option>
                    <option value="Denmark">Denmark</option>
                    <option value="Djibouti">Djibouti</option>
                    <option value="Dominica">Dominica</option>
                    <option value="Dominican Republic">Dominican Republic</option>
                    <option value="Ecuador">Ecuador</option>
                    <option value="Egypt">Egypt</option>
                    <option value="El Salvador">El Salvador</option>
                    <option value="Equatorial Guinea">Equatorial Guinea</option>
                    <option value="Eritrea">Eritrea</option>
                    <option value="Estonia">Estonia</option>
                    <option value="Eswatini">Eswatini</option>
                    <option value="Ethiopia">Ethiopia</option>
                    <option value="Fiji">Fiji</option>
                    <option value="Finland">Finland</option>
                    <option value="France">France</option>
                    <option value="Gabon">Gabon</option>
                    <option value="Gambia">Gambia</option>
                    <option value="Georgia">Georgia</option>
                    <option value="Germany">Germany</option>
                    <option value="Ghana">Ghana</option>
                    <option value="Greece">Greece</option>
                    <option value="Grenada">Grenada</option>
                    <option value="Guatemala">Guatemala</option>
                    <option value="Guinea">Guinea</option>
                    <option value="Guinea-Bissau">Guinea-Bissau</option>
                    <option value="Guyana">Guyana</option>
                    <option value="Haiti">Haiti</option>
                    <option value="Honduras">Honduras</option>
                    <option value="Hungary">Hungary</option>
                    <option value="Iceland">Iceland</option>
                    <option value="India">India</option>
                    <option value="Indonesia">Indonesia</option>
                    <option value="Iran">Iran</option>
                    <option value="Iraq">Iraq</option>
                    <option value="Ireland">Ireland</option>
                    <option value="Israel">Israel</option>
                    <option value="Italy">Italy</option>
                    <option value="Jamaica">Jamaica</option>
                    <option value="Japan">Japan</option>
                    <option value="Jordan">Jordan</option>
                    <option value="Kazakhstan">Kazakhstan</option>
                    <option value="Kenya">Kenya</option>
                    <option value="Kiribati">Kiribati</option>
                    <option value="Korea, North">Korea, North</option>
                    <option value="Korea, South">Korea, South</option>
                    <option value="Kosovo">Kosovo</option>
                    <option value="Kuwait">Kuwait</option>
                    <option value="Kyrgyzstan">Kyrgyzstan</option>
                    <option value="Laos">Laos</option>
                    <option value="Latvia">Latvia</option>
                    <option value="Lebanon">Lebanon</option>
                    <option value="Lesotho">Lesotho</option>
                    <option value="Liberia">Liberia</option>
                    <option value="Libya">Libya</option>
                    <option value="Liechtenstein">Liechtenstein</option>
                    <option value="Lithuania">Lithuania</option>
                    <option value="Luxembourg">Luxembourg</option>
                    <option value="Madagascar">Madagascar</option>
                    <option value="Malawi">Malawi</option>
                    <option value="Malaysia">Malaysia</option>
                    <option value="Maldives">Maldives</option>
                    <option value="Mali">Mali</option>
                    <option value="Malta">Malta</option>
                    <option value="Marshall Islands">Marshall Islands</option>
                    <option value="Mauritania">Mauritania</option>
                    <option value="Mauritius">Mauritius</option>
                    <option value="Mexico">Mexico</option>
                    <option value="Micronesia">Micronesia</option>
                    <option value="Moldova">Moldova</option>
                    <option value="Monaco">Monaco</option>
                    <option value="Mongolia">Mongolia</option>
                    <option value="Montenegro">Montenegro</option>
                    <option value="Morocco">Morocco</option>
                    <option value="Mozambique">Mozambique</option>
                    <option value="Myanmar">Myanmar</option>
                    <option value="Namibia">Namibia</option>
                    <option value="Nauru">Nauru</option>
                    <option value="Nepal">Nepal</option>
                    <option value="Netherlands">Netherlands</option>
                    <option value="New Zealand">New Zealand</option>
                    <option value="Nicaragua">Nicaragua</option>
                    <option value="Niger">Niger</option>
                    <option value="Nigeria">Nigeria</option>
                    <option value="North Macedonia">North Macedonia</option>
                    <option value="Norway">Norway</option>
                    <option value="Oman">Oman</option>
                    <option value="Pakistan">Pakistan</option>
                    <option value="Palau">Palau</option>
                    <option value="Palestine">Palestine</option>
                    <option value="Panama">Panama</option>
                    <option value="Papua New Guinea">Papua New Guinea</option>
                    <option value="Paraguay">Paraguay</option>
                    <option value="Peru">Peru</option>
                    <option value="Philippines">Philippines</option>
                    <option value="Poland">Poland</option>
                    <option value="Portugal">Portugal</option>
                    <option value="Qatar">Qatar</option>
                    <option value="Romania">Romania</option>
                    <option value="Russia">Russia</option>
                    <option value="Rwanda">Rwanda</option>
                    <option value="Saint Kitts and Nevis">Saint Kitts and Nevis</option>
                    <option value="Saint Lucia">Saint Lucia</option>
                    <option value="Saint Vincent and the Grenadines">Saint Vincent and the Grenadines</option>
                    <option value="Samoa">Samoa</option>
                    <option value="San Marino">San Marino</option>
                    <option value="Sao Tome and Principe">Sao Tome and Principe</option>
                    <option value="Saudi Arabia">Saudi Arabia</option>
                    <option value="Senegal">Senegal</option>
                    <option value="Serbia">Serbia</option>
                    <option value="Seychelles">Seychelles</option>
                    <option value="Sierra Leone">Sierra Leone</option>
                    <option value="Singapore">Singapore</option>
                    <option value="Slovakia">Slovakia</option>
                    <option value="Slovenia">Slovenia</option>
                    <option value="Solomon Islands">Solomon Islands</option>
                    <option value="Somalia">Somalia</option>
                    <option value="South Africa">South Africa</option>
                    <option value="South Sudan">South Sudan</option>
                    <option value="Spain">Spain</option>
                    <option value="Sri Lanka">Sri Lanka</option>
                    <option value="Sudan">Sudan</option>
                    <option value="Suriname">Suriname</option>
                    <option value="Sweden">Sweden</option>
                    <option value="Switzerland">Switzerland</option>
                    <option value="Syria">Syria</option>
                    <option value="Taiwan">Taiwan</option>
                    <option value="Tajikistan">Tajikistan</option>
                    <option value="Tanzania">Tanzania</option>
                    <option value="Thailand">Thailand</option>
                    <option value="Timor-Leste">Timor-Leste</option>
                    <option value="Togo">Togo</option>
                    <option value="Tonga">Tonga</option>
                    <option value="Trinidad and Tobago">Trinidad and Tobago</option>
                    <option value="Tunisia">Tunisia</option>
                    <option value="Turkey">Turkey</option>
                    <option value="Turkmenistan">Turkmenistan</option>
                    <option value="Tuvalu">Tuvalu</option>
                    <option value="Uganda">Uganda</option>
                    <option value="Ukraine">Ukraine</option>
                    <option value="United Arab Emirates">United Arab Emirates</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="United States">United States</option>
                    <option value="Uruguay">Uruguay</option>
                    <option value="Uzbekistan">Uzbekistan</option>
                    <option value="Vanuatu">Vanuatu</option>
                    <option value="Vatican City">Vatican City</option>
                    <option value="Venezuela">Venezuela</option>
                    <option value="Vietnam">Vietnam</option>
                    <option value="Yemen">Yemen</option>
                    <option value="Zambia">Zambia</option>
                    <option value="Zimbabwe">Zimbabwe</option>
                  </select>
                </div>

                {/* Interests */}
                <div className="flex flex-col">
                  <label className="font-['Inter:Medium',sans-serif] text-[14px] text-neutral-950 mb-1 tracking-[-0.1504px]">
                    Interests
                  </label>
                  <select
                    name="interests"
                    value={formData.interests}
                    onChange={handleInputChange}
                    className="bg-[#f3f3f5] h-[36px] rounded-[8px] px-3 font-['Inter:Regular',sans-serif] text-[14px] text-[#717182] tracking-[-0.1504px]"
                  >
                    <option value="">Select your interests</option>
                    <option value="Wildlife Safari">Wildlife Safari</option>
                    <option value="Cultural Tour">Cultural Tour</option>
                    <option value="Beach Holiday">Beach Holiday</option>
                    <option value="Mountain Trekking">Mountain Trekking</option>
                    <option value="Great Migration">Great Migration</option>
                    <option value="Luxury Safari">Luxury Safari</option>
                  </select>
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label className="font-['Inter:Medium',sans-serif] text-[14px] text-neutral-950 mb-1 tracking-[-0.1504px]">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your dream safari experience..."
                    required
                    rows={3}
                    className="bg-[#f3f3f5] rounded-[8px] px-3 py-2 font-['Inter:Regular',sans-serif] text-[14px] text-[#717182] tracking-[-0.1504px] resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#97756e] h-[40px] rounded-[8px] hover:bg-[#8a6961] transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="size-[16px] text-white" />
                  <span className="font-['Inter:Medium',sans-serif] text-[14px] text-white tracking-[-0.1504px]">
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </span>
                </button>

                {/* Privacy Notice */}
                <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#6a7282] text-center tracking-[-0.1504px]">
                  * Required fields. We respect your privacy and will never share your information.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Meeting Scheduler Section */}
      <div id="meeting-scheduler" className="py-8 sm:py-16 px-4 sm:px-8 lg:px-[75px] bg-white border-t border-gray-200">
        <div className="max-w-[1280px] mx-auto">
          {!showScheduler ? (
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <div className="bg-[#97756e] rounded-full p-4">
                  <Calendar className="w-8 h-8 text-white" />
                </div>
              </div>
              <h2 className="font-['Volkhov:Bold',sans-serif] text-[28px] sm:text-[32px] text-[#101828] mb-4">
                Schedule a Meeting with Samwel
              </h2>
              <p className="font-['Inter:Regular',sans-serif] text-[16px] sm:text-[18px] text-[#5e6282] max-w-[600px] mx-auto mb-8 px-4">
                Book a virtual consultation to discuss your Tanzanian adventure plans in detail.
              </p>
              <button
                onClick={() => setShowScheduler(true)}
                className="bg-[#97756e] px-8 py-3 rounded-[8px] hover:bg-[#8a6961] transition-colors flex items-center justify-center gap-2 mx-auto"
              >
                <Calendar className="w-5 h-5 text-white" />
                <span className="font-['Inter:Medium',sans-serif] text-[16px] text-white">
                  Schedule Meeting
                </span>
              </button>
            </div>
          ) : (
            <div className="max-w-[900px] mx-auto">
              <CalendarScheduling
                onComplete={handleMeetingScheduled}
                onBack={() => setShowScheduler(false)}
              />
            </div>
          )}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-8 sm:py-16 px-4 sm:px-8 lg:px-[75px] bg-white">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <p className="font-['Volkhov:Bold',sans-serif] text-[28px] sm:text-[38px] text-[#97756e] uppercase px-4">
              Frequently Asked Questions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-[10px] border border-[#97756e] p-6 hover:bg-[#f5f5f5] transition-colors cursor-pointer"
              >
                <p className="font-['Volkhov:Regular',sans-serif] text-[18px] text-black mb-3">
                  {faq.question}
                </p>
                <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <ResponsiveFooter className="bg-gray-200 overflow-clip relative shrink-0 w-full" />
      
      {/* Contact Success Modal */}
      <ContactSuccessModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        onScheduleMeeting={handleScheduleMeetingClick}
      />
      
      {/* Meeting Success Modal */}
      <MeetingSuccessModal
        isOpen={showMeetingSuccessModal}
        onClose={() => setShowMeetingSuccessModal(false)}
        email={meetingEmail}
      />
    </div>
  );
}