import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import SharedHeader from './SharedHeader';
import svgPaths from "../imports/svg-x9jiyr4n62";
import imgRegionMap from "figma:asset/b93364c702b4c54d4a5c889928994e377aa8261d.png";

interface FAQItem {
  question: string;
  answer: string;
}

function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <div className="bg-gradient-to-b from-[#97756e] to-white h-[517px] overflow-clip relative shrink-0 w-full">
      <div className="absolute bottom-0 from-[#97756e] left-0 right-0 shadow-[0px_6.514px_26.055px_0px_rgba(0,0,0,0.05)] to-0% to-[#ffffff] top-0 bg-gradient-to-b" />
      <div className="absolute box-border content-stretch flex gap-[65px] h-[456px] items-start justify-center left-[156px] pb-[30px] pt-[69px] px-0 top-[28px] w-[1153px]">
        {/* Map Section */}
        <div className="bg-white h-[360px] relative rounded-[8.296px] shrink-0 w-[555px]">
          <div className="h-[360px] overflow-hidden relative rounded-inherit w-[555px]">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <img 
                alt="Tanzania Location Map" 
                className="w-full h-full object-cover" 
                src={imgRegionMap}
              />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[0.593px] border-solid inset-0 pointer-events-none rounded-[8.296px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
        </div>

        {/* Contact Form */}
        <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
          <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-[5.926px] h-[42.667px] items-center justify-center ml-[2.59px] mt-0 relative w-[381.718px]">
            <div className="basis-0 flex flex-col font-['Volkhov:Bold',sans-serif] grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[40px] text-black w-full">
              <p className="leading-[normal]">Contact Us</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-[19px] items-start ml-0 mt-[57px] relative w-[472.154px]">
            {/* Name Field */}
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full">
              <div className="[grid-area:1_/_1] flex flex-col font-['Volkhov:Bold',sans-serif] justify-center ml-[0.09px] mt-[9px] relative text-[14px] text-black translate-y-[-50%] w-[70px]">
                <p className="leading-[normal]">Name</p>
              </div>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="[grid-area:1_/_1] h-[29.63px] ml-0 mt-[22px] relative rounded-[4.741px] w-[469.559px] px-3 border-[0.593px] border-black shadow-[0px_0px_0.593px_0px_rgba(0,0,0,0.25)]"
              />
            </div>

            {/* Email Field */}
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full">
              <div className="[grid-area:1_/_1] flex flex-col font-['Volkhov:Bold',sans-serif] h-[12px] justify-center ml-0 mt-[6px] relative text-[12px] text-black translate-y-[-50%] w-[61px]">
                <p className="leading-[normal]">Email</p>
              </div>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="[grid-area:1_/_1] h-[28px] ml-0 mt-[19px] relative rounded-[4.741px] w-[469px] px-3 border-[0.593px] border-black shadow-[0px_0px_0.593px_0px_rgba(0,0,0,0.25)]"
              />
            </div>

            {/* Message Field */}
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 w-full">
              <div className="[grid-area:1_/_1] flex flex-col font-['Volkhov:Bold',sans-serif] justify-center ml-0 mt-[7.5px] relative text-[12px] text-black translate-y-[-50%] w-[51.814px]">
                <p className="leading-[normal]">Message</p>
              </div>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="[grid-area:1_/_1] h-[65.185px] ml-0 mt-[18.19px] relative rounded-[4.741px] w-[469.559px] px-3 py-2 border-[0.593px] border-black shadow-[0px_0px_0.593px_0px_rgba(0,0,0,0.25)] resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="bg-[#97756e] h-[41px] relative rounded-[161.778px] shrink-0 w-full hover:bg-[#8a6961] transition-colors cursor-pointer"
            >
              <div className="flex flex-row items-center justify-center size-full">
                <div className="box-border content-stretch flex gap-[5.926px] h-[41px] items-center justify-center p-[8.889px] relative w-full">
                  <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] relative shrink-0 text-[11.852px] text-center text-nowrap text-white">
                    <p className="leading-[normal] whitespace-pre">Submit</p>
                  </div>
                </div>
              </div>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "What types of tours do you offer?",
      answer: "We offer a wide variety of tours including wildlife safaris, mountain trekking (Mount Kilimanjaro and Mount Meru), cultural experiences, beach holidays in Zanzibar, and custom-tailored adventures across Tanzania."
    },
    {
      question: "What is included in the tour price?",
      answer: "Tour prices typically include accommodation, meals, park fees, professional guides, transportation in 4x4 safari vehicles, and airport transfers. Specific inclusions vary by package - check individual tour details for complete information."
    },
    {
      question: "How do I book a tour?",
      answer: "You can book a tour by clicking the 'Book Now' button on our website, contacting us directly via email or phone, or scheduling a virtual meeting with our team to discuss your custom itinerary."
    },
    {
      question: "What's the cancellation policy?",
      answer: "Cancellations made 30+ days before departure receive a full refund minus 10% administrative fee. Cancellations 15-29 days before receive 50% refund. Cancellations within 14 days are non-refundable. Travel insurance is recommended."
    },
    {
      question: "Do you offer private tours?",
      answer: "Yes! We specialize in private, personalized tours tailored to your interests, schedule, and budget. Private tours offer more flexibility and intimate wildlife viewing experiences."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[55px] items-center pb-[120px] pt-[40px] px-[120px] relative shrink-0 w-full">
      {/* FAQ Title */}
      <div className="content-stretch flex flex-col gap-[53px] items-start relative shrink-0 w-full">
        <div className="flex flex-col font-['Volkhov:Bold',sans-serif] h-[66px] justify-center leading-[0] relative shrink-0 text-[#151515] text-[48px] text-center uppercase w-full">
          <p className="leading-[66px]">Frequently Asked Questions</p>
        </div>
      </div>

      {/* FAQ Grid */}
      <div className="content-stretch flex gap-[55px] items-start justify-center relative shrink-0 w-full">
        {/* Left Column */}
        <div className="content-stretch flex flex-col gap-[31px] items-start relative shrink-0 w-[450px]">
          {faqs.slice(0, 3).map((faq, index) => (
            <div 
              key={index}
              className="relative rounded-[10px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleFAQ(index)}
            >
              <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-0 pointer-events-none rounded-[10px]" />
              <div className="flex flex-col size-full">
                <div className="box-border content-stretch flex gap-[10px] items-center justify-between p-[20px] relative w-full">
                  <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] relative text-[20px] text-black uppercase flex-1">
                    <p className="leading-[1.5]">{faq.question}</p>
                  </div>
                  <div className="text-[#97756e] text-[24px] shrink-0">
                    {openFAQ === index ? '−' : '+'}
                  </div>
                </div>
                {openFAQ === index && (
                  <div className="box-border px-[20px] pb-[20px] pt-0">
                    <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[16px] text-[#454545] leading-[1.6]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="content-stretch flex flex-col gap-[31px] items-start relative shrink-0 w-[450px]">
          {faqs.slice(3, 5).map((faq, index) => (
            <div 
              key={index + 3}
              className="relative rounded-[10px] shrink-0 w-full cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => toggleFAQ(index + 3)}
            >
              <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-0 pointer-events-none rounded-[10px]" />
              <div className="flex flex-col size-full">
                <div className="box-border content-stretch flex gap-[10px] items-center justify-between p-[20px] relative w-full">
                  <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] relative text-[20px] text-black uppercase flex-1">
                    <p className="leading-[1.5]">{faq.question}</p>
                  </div>
                  <div className="text-[#97756e] text-[24px] shrink-0">
                    {openFAQ === index + 3 ? '−' : '+'}
                  </div>
                </div>
                {openFAQ === index + 3 && (
                  <div className="box-border px-[20px] pb-[20px] pt-0">
                    <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[16px] text-[#454545] leading-[1.6]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-gray-200 h-[264px] overflow-clip relative shrink-0 w-full">
      {/* Social Icons */}
      <div className="absolute flex gap-[8px] items-start left-[80px] top-[176px]">
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p132b8500} fill="#828282" />
            </svg>
          </div>
        </div>
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p3a800a00} fill="#828282" />
            </svg>
          </div>
        </div>
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p3b619c00} fill="#828282" />
            </svg>
          </div>
        </div>
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p1f140b00} fill="#828282" />
            </svg>
          </div>
        </div>
      </div>

      {/* Logo */}
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] justify-center leading-[0] left-[80px] text-[24px] text-black top-[70px] -translate-y-1/2">
        <p className="leading-[1.5] whitespace-pre">Grant Expedition</p>
      </div>

      {/* Contact Information */}
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-start justify-center leading-[0] right-1/2 top-[42px]">
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[16px] text-black w-[min-content]">
          <p className="leading-[1.5]">Contact Us</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] text-[0px]">
          <a className="block cursor-pointer font-['Inter:Medium',sans-serif] leading-[1.5] text-[16px] underline hover:text-[#97756e] transition-colors" href="mailto:info@grantexpedition.com">
            info@grantexpedition.com
          </a>
        </div>
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[0px]">
          <a className="block cursor-pointer font-['Inter:Medium',sans-serif] leading-[1.5] text-[16px] underline hover:text-[#97756e] transition-colors" href="tel:255766437358">
            +255 766 437 358
          </a>
        </div>
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[16px] w-[min-content]">
          <p className="leading-[1.5]">Arusha, Tanzania</p>
        </div>
      </div>

      {/* Navigation Links - Right Column 1 */}
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] right-[calc(25%+119px)] text-[16px] top-[48px]">
        <div className="flex flex-col justify-center relative shrink-0 text-black w-full cursor-pointer hover:text-[#97756e] transition-colors" onClick={() => onNavigate('/')}>
          <p className="leading-[1.5]">Home</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full cursor-pointer hover:text-[#97756e] transition-colors" onClick={() => onNavigate('/tours')}>
          <p className="leading-[1.5]">Tours</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full cursor-pointer hover:text-[#97756e] transition-colors">
          <p className="leading-[1.5]">Blog</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full cursor-pointer hover:text-[#97756e] transition-colors" onClick={() => onNavigate('/contact')}>
          <p className="leading-[1.5]">Contact</p>
        </div>
      </div>

      {/* Navigation Links - Right Column 2 */}
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] right-[151px] text-[16px] top-[48px]">
        <div className="flex flex-col justify-center relative shrink-0 text-black w-full">
          <p className="leading-[1.5]">FAQ</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full">
          <p className="leading-[1.5]">Newsletter</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full">
          <p className="leading-[1.5]">Privacy Policy</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full">
          <p className="leading-[1.5]">Terms & Conditions</p>
        </div>
      </div>

      {/* Divider */}
      <div className="absolute h-0 left-[80px] top-px w-[1280px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1280 1">
            <line stroke="#E6E6E6" x2="1280" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveContactScreenNew2() {
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-start relative size-full min-h-screen">
      <SharedHeader />
      <ContactFormSection />
      <FAQSection />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
