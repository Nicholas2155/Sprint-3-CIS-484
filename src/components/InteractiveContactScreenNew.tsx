import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from './NavigationHeader';
import svgPaths from "../imports/svg-uxust3o17j";

function ContactFormSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you shortly.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="box-border content-stretch flex gap-[65px] items-start justify-center pb-[30px] pt-[69px] px-0 relative w-full">
      {/* Google Map */}
      <div className="h-[360px] relative rounded-[8.296px] shrink-0 w-[555px]">
        <div className="h-[360px] overflow-clip relative rounded-[inherit] w-[555px]">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d127240.07087484638!2d36.6830!3d-3.3869!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x18371449b8b3b7ed%3A0x8c9f7b5b6b5b6b5b!2sArusha%2C%20Tanzania!5e0!3m2!1sen!2sus!4v1234567890"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[0.593px] border-solid inset-0 pointer-events-none rounded-[8.296px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]" />
      </div>

      {/* Contact Form */}
      <form onSubmit={handleSubmit} className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
        {/* Contact Us Heading */}
        <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col gap-[5.926px] h-[42.667px] items-center justify-center ml-[0.47px] mt-0 not-italic relative text-black w-[381.718px]">
          <div className="basis-0 flex flex-col font-['Volkhov:Bold',sans-serif] grow justify-center min-h-px min-w-px relative shrink-0 text-[24px] w-full">
            <p className="leading-[normal]">Contact Us</p>
          </div>
          <div className="basis-0 flex flex-col font-['Volkhov:Regular',sans-serif] grow justify-center min-h-px min-w-px relative shrink-0 text-[15px] w-full">
            <p className="leading-[normal]">How can we help?</p>
          </div>
        </div>

        {/* Name Field */}
        <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[56.89px] place-items-start relative">
          <div className="[grid-area:1_/_1] flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] ml-0 mt-[6px] not-italic relative text-[9.481px] text-black translate-y-[-50%] w-[34.122px]">
            <p className="leading-[normal]">Name</p>
          </div>
          <div className="[grid-area:1_/_1] h-[29.63px] ml-0 mt-[17.19px] relative rounded-[4.741px] w-[469.559px]">
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="absolute inset-0 w-full h-full px-3 rounded-[4.741px] border-[#9c9c9c] border-[0.593px] border-solid shadow-[0px_0px_0.593px_0px_rgba(0,0,0,0.25)] outline-none focus:border-[#97756e] transition-colors"
            />
          </div>
        </div>

        {/* Email Field */}
        <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[114.37px] place-items-start relative">
          <div className="[grid-area:1_/_1] flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] ml-0 mt-[6px] not-italic relative text-[9.481px] text-black translate-y-[-50%] w-[31.594px]">
            <p className="leading-[normal]">Email</p>
          </div>
          <div className="[grid-area:1_/_1] h-[29.63px] ml-0 mt-[17.19px] relative rounded-[4.741px] w-[469.559px]">
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="absolute inset-0 w-full h-full px-3 rounded-[4.741px] border-[#9c9c9c] border-[0.593px] border-solid shadow-[0px_0px_0.593px_0px_rgba(0,0,0,0.25)] outline-none focus:border-[#97756e] transition-colors"
            />
          </div>
        </div>

        {/* Message Field */}
        <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[171.85px] place-items-start relative">
          <div className="[grid-area:1_/_1] flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] ml-0 mt-[6px] not-italic relative text-[9.481px] text-black translate-y-[-50%] w-[51.814px]">
            <p className="leading-[normal]">Message</p>
          </div>
          <div className="[grid-area:1_/_1] h-[65.185px] ml-0 mt-[17.19px] relative rounded-[4.741px] w-[469.559px]">
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              className="absolute inset-0 w-full h-full px-3 py-2 rounded-[4.741px] border-[#9c9c9c] border-[0.593px] border-solid shadow-[0px_0px_0.593px_0px_rgba(0,0,0,0.25)] outline-none focus:border-[#97756e] transition-colors resize-none"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="[grid-area:1_/_1] bg-[#97756e] box-border content-stretch flex gap-[5.926px] h-[41px] items-center justify-center ml-0 mt-[268.56px] p-[8.889px] relative rounded-[161.778px] w-[470.121px] cursor-pointer hover:bg-[#8a6961] transition-colors"
        >
          <div className="flex flex-col font-['Onest:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[11.852px] text-center text-nowrap text-white">
            <p className="leading-[normal] whitespace-pre">Submit</p>
          </div>
        </button>
      </form>
    </div>
  );
}

function ContactUsCard() {
  return (
    <div className="h-[517px] overflow-clip relative rounded-[12px] shrink-0 w-full">
      <div className="absolute contents left-[3px] top-[1.18px]">
        <div className="absolute bg-white bottom-[-2.74%] left-[0.2%] right-0 rounded-[8.296px] top-[0.23%]">
          <div aria-hidden="true" className="absolute border-[#e9e9e9] border-[0.593px] border-solid inset-0 pointer-events-none rounded-[8.296px] shadow-[0px_6.514px_26.055px_0px_rgba(0,0,0,0.05)]" />
        </div>
        <div className="absolute box-border left-[156px] top-[28px] w-[1153px]">
          <ContactFormSection />
        </div>
      </div>
    </div>
  );
}

function FaqHeading() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[53px] items-center px-0 py-[30px] relative shrink-0 w-[786px]">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a202c] text-[46px] text-center tracking-[-0.92px] w-full">
        <p className="leading-[1.5]">Frequently Asked Questions</p>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <div className="content-stretch flex flex-col gap-[152px] h-[129px] items-center relative shrink-0 w-full">
      <FaqHeading />
    </div>
  );
}

function Icon({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="relative shrink-0 size-[56px] transition-transform" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 56 56">
        <g id="icon">
          <path d={svgPaths.p265e3180} fill="var(--fill-0, #6B7280)" id="add" />
        </g>
      </svg>
    </div>
  );
}

function Faq({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="bg-white relative rounded-[10px] shrink-0 w-full cursor-pointer" onClick={onClick}>
      <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.3)] border-solid inset-[-1px] pointer-events-none rounded-[11px]" />
      <div className="flex flex-col size-full">
        <div className="box-border content-stretch flex gap-[599px] items-center justify-center p-[40px] relative w-full">
          <p className="basis-0 font-['Volkhov:Bold',sans-serif] grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[30px] text-black">{question}</p>
          <Icon isOpen={isOpen} />
        </div>
        {isOpen && (
          <div className="box-border px-[40px] pb-[40px] pt-0">
            <p className="font-['Volkhov:Regular',sans-serif] text-[20px] text-[#494949] leading-[1.6]">{answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FaQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What types of tours do you offer?",
      answer: "We offer a variety of safari tours including wildlife safaris, cultural experiences, mountain treks (Kilimanjaro and Mount Meru), and beach holidays in Zanzibar. All tours can be customized to fit your preferences and schedule."
    },
    {
      question: "How do I book a tour?",
      answer: "You can book a tour by clicking the 'Book Now' button on any tour page, or by contacting us directly via email or phone. We'll work with you to create a personalized itinerary and handle all the logistics."
    },
    {
      question: "What is included in the tour price?",
      answer: "Tour prices typically include accommodation, meals, park fees, professional guide services, and transportation in a safari vehicle. Specific inclusions vary by tour package - please check individual tour details or contact us for clarification."
    },
    {
      question: "Do you offer private tours?",
      answer: "Yes! We specialize in private, customized tours designed specifically for your group. This allows for a more personalized experience and flexibility in your itinerary."
    },
    {
      question: "What is your cancellation policy?",
      answer: "Our cancellation policy varies depending on how far in advance you cancel. Generally, cancellations made 30+ days before departure receive a full refund minus a small processing fee. Please contact us for our complete cancellation policy."
    }
  ];

  return (
    <div className="relative shrink-0 w-full">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[27px] items-start pb-[120px] pt-[20px] px-[120px] relative w-full">
          {faqs.map((faq, i) => (
            <Faq
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Items({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] not-italic right-[calc(25%+119px)] text-[16px] top-[48px]">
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
  );
}

function Items1() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] not-italic right-[151px] text-[16px] top-[48px]">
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
        <p className="leading-[1.5]">{`Terms & Conditions`}</p>
      </div>
    </div>
  );
}

function Items2() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-start justify-center leading-[0] not-italic right-1/2 top-[42px]">
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[16px] text-black w-[min-content]">
        <p className="leading-[1.5]">Contact Us</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#454545] text-[0px] text-nowrap">
        <a className="[text-decoration-skip-ink:none] [text-underline-position:from-font] block cursor-pointer decoration-solid font-['Inter:Medium',sans-serif] leading-[1.5] not-italic text-[16px] underline whitespace-pre hover:text-[#97756e] transition-colors" href="mailto:info@grantexpedition.com">
          info@grantexpedition.com
        </a>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[0px] w-[min-content]">
        <a className="[text-decoration-skip-ink:none] [text-underline-position:from-font] block cursor-pointer decoration-solid font-['Inter:Medium',sans-serif] leading-[1.5] not-italic text-[16px] underline hover:text-[#97756e] transition-colors" href="tel:255766437358">
          +255 766 437 358
        </a>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[16px] w-[min-content]">
        <p className="leading-[1.5]">Arusha, Tanzania</p>
      </div>
    </div>
  );
}

function SocialIcons() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-[80px] top-[176px]">
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
        <div className="absolute left-[8px] size-[24px] top-[8px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d={svgPaths.p132b8500} fill="var(--fill-0, #828282)" id="Icon_2" />
            </g>
          </svg>
        </div>
      </div>
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
        <div className="absolute left-[8px] size-[24px] top-[8px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d={svgPaths.p3a800a00} fill="var(--fill-0, #828282)" id="Icon_2" />
            </g>
          </svg>
        </div>
      </div>
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
        <div className="absolute left-[8px] size-[24px] top-[8px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d={svgPaths.p3b619c00} fill="var(--fill-0, #828282)" id="Icon_2" />
            </g>
          </svg>
        </div>
      </div>
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
        <div className="absolute left-[8px] size-[24px] top-[8px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d={svgPaths.p1f140b00} fill="var(--fill-0, #828282)" id="Icon_2" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-gray-200 h-[264px] overflow-clip relative w-full">
      <Items onNavigate={onNavigate} />
      <Items1 />
      <Items2 />
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[80px] not-italic text-[24px] text-black text-nowrap top-[70px] translate-y-[-50%]">
        <p className="leading-[1.5] whitespace-pre">Grant Expedition</p>
      </div>
      <SocialIcons />
      <div className="absolute h-0 left-[80px] top-px w-[1280px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1280 1">
            <line id="Divider" stroke="var(--stroke-0, #E6E6E6)" x2="1280" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveContactScreenNew() {
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white relative min-h-screen w-full">
      {/* Header with transparent background */}
      <div className="absolute h-[98px] left-0 top-0 w-full z-50 bg-[#c9b5b2]">
        <NavigationHeader activePage="contact" />
      </div>

      {/* Main content container */}
      <div className="pt-[98px] flex flex-col items-center w-full">
        {/* Contact Us Card */}
        <div className="w-full px-[120px] py-[40px]">
          <ContactUsCard />
        </div>

        {/* FAQ Section */}
        <div className="w-full">
          <FaqSection />
          <FaQs />
        </div>

        {/* Footer */}
        <div className="w-full">
          <Footer onNavigate={handleNavigate} />
        </div>
      </div>
    </div>
  );
}
