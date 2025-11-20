import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NavigationHeader from './NavigationHeader';
import svgPaths from "../imports/svg-t5rprtv91z";
import imgPhoto31 from "figma:asset/5ffc91fa1e1961cc297cba5d1553c845d144986f.png";

function FaqHeading() {
  return (
    <div className="content-stretch flex flex-col gap-[53px] items-center relative shrink-0 w-[786px]" data-name="FAQ heading">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a202c] text-[46px] text-center tracking-[-0.92px] w-full">
        <p className="leading-[1.5]">Frequently Asked Questions</p>
      </div>
    </div>
  );
}

function FaqSection() {
  return (
    <div className="content-stretch flex flex-col gap-[152px] h-[69px] items-center relative shrink-0 w-full" data-name="FAQ section">
      <FaqHeading />
    </div>
  );
}

function Icon({ isOpen }: { isOpen: boolean }) {
  return (
    <div className="relative shrink-0 size-[56px] transition-transform" data-name="icon" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>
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
    <div className="bg-white relative rounded-[10px] shrink-0 w-full cursor-pointer" data-name="FAQ" onClick={onClick}>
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
    <div className="relative shrink-0 w-full" data-name="FAQs">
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

function FaqSection1() {
  return (
    <div className="absolute bg-[#e3e3e3] box-border content-stretch flex flex-col gap-[20px] h-[1146px] items-start left-0 pb-[79px] pt-[40px] px-0 top-[663px] w-full" data-name="FAQ section">
      <FaqSection />
      <FaQs />
    </div>
  );
}

function Heading() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[53px] items-center px-0 py-[20px] relative shrink-0 w-[786px]" data-name="Heading">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#1a202c] text-[46px] text-center tracking-[-0.92px] w-full">
        <p className="leading-[1.5]">View us on the map!</p>
      </div>
    </div>
  );
}

function MapSection() {
  return (
    <div className="absolute box-border content-stretch flex flex-col items-center left-0 pb-[120px] pt-0 px-[120px] top-[1809px] w-full" data-name="map section">
      <Heading />
      <div className="bg-[#d9d9d9] h-[543px] shrink-0 w-full flex items-center justify-center">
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
    </div>
  );
}

function Items({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] not-italic right-[calc(25%+119px)] text-[16px] top-[48px]" data-name="Items">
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
    <div className="absolute content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] not-italic right-[151px] text-[16px] top-[48px]" data-name="Items">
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
    <div className="absolute content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-start justify-center leading-[0] not-italic right-1/2 top-[42px]" data-name="Items">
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
    <div className="absolute content-stretch flex gap-[8px] items-start left-[80px] top-[176px]" data-name="Social Icons">
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity" data-name="Buttons / Icon">
        <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d={svgPaths.p132b8500} fill="var(--fill-0, #828282)" id="Icon_2" />
            </g>
          </svg>
        </div>
      </div>
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity" data-name="Buttons / Icon">
        <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d={svgPaths.p3a800a00} fill="var(--fill-0, #828282)" id="Icon_2" />
            </g>
          </svg>
        </div>
      </div>
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity" data-name="Buttons / Icon">
        <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
            <g id="Icon">
              <path d={svgPaths.p3b619c00} fill="var(--fill-0, #828282)" id="Icon_2" />
            </g>
          </svg>
        </div>
      </div>
      <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity" data-name="Buttons / Icon">
        <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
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
    <div className="absolute bg-gray-200 h-[264px] left-0 overflow-clip top-[2624px] w-full" data-name="footer">
      <Items onNavigate={onNavigate} />
      <Items1 />
      <Items2 />
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[80px] not-italic text-[24px] text-black text-nowrap top-[70px] translate-y-[-50%]">
        <p className="leading-[1.5] whitespace-pre">Grant Expedition</p>
      </div>
      <SocialIcons />
      <div className="absolute h-0 left-[80px] top-px w-[1280px]" data-name="Divider">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1280 1">
            <line id="Divider" stroke="var(--stroke-0, #E6E6E6)" x2="1280" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame({ onBookMeeting }: { onBookMeeting: () => void }) {
  return (
    <div className="bg-[#97756e] box-border content-stretch flex gap-[10px] h-[64px] items-center justify-center p-[10px] relative rounded-[50px] shrink-0 w-[415px] cursor-pointer hover:bg-[#8a6961] transition-colors" onClick={onBookMeeting}>
      <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-0 pointer-events-none rounded-[50px]" />
      <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-nowrap text-white tracking-[-0.6px]">
        <p className="leading-[1.5] whitespace-pre">Book Meeting</p>
      </div>
    </div>
  );
}

function Frame1({ onBookMeeting }: { onBookMeeting: () => void }) {
  return (
    <div className="content-stretch flex flex-col gap-[32px] items-center relative shrink-0 w-[535px] z-10">
      <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[48px] text-center text-white tracking-[-0.96px] w-[min-content]">
        <p className="leading-[1.5]">Contact Us</p>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-['Volkhov:Regular',sans-serif] font-normal justify-center leading-[1.5] min-w-full not-italic relative shrink-0 text-[0px] text-[24px] text-center text-white w-[min-content]">
        <p className="mb-0">Address: Usa River, Arusha, Tanzania</p>
        <p className="mb-0">Phone: +255 766 437 358</p>
        <p className="mb-0">
          <span>{`Email: `}</span>
          <a className="[text-decoration-skip-ink:none] [text-underline-position:from-font] cursor-pointer decoration-solid underline hover:opacity-80 transition-opacity" href="mailto:info@grantexpedition.com">
            <span className="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-solid font-['Volkhov:Regular',sans-serif] leading-[1.5] not-italic text-[24px] text-white">
              info@grantexpedition.com
            </span>
          </a>
        </p>
        <p>Office Hours: Mon–Sat: 8:00 AM – 6:00 PM</p>
      </div>
      <Frame onBookMeeting={onBookMeeting} />
    </div>
  );
}

function Form1({ onSubmit }: { onSubmit: (e: React.FormEvent) => void }) {
  return (
    <form className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 z-10" data-name="Form" onSubmit={onSubmit}>
      <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-0 place-items-start relative" data-name="Name">
        <div className="[grid-area:1_/_1] bg-white h-[64px] ml-0 mt-0 relative rounded-[8px] w-[470px]" data-name="text-box-bg">
          <div aria-hidden="true" className="absolute border border-[#d8d8d8] border-solid inset-0 pointer-events-none rounded-[8px]" />
        </div>
        <input
          type="text"
          placeholder="Name"
          className="[grid-area:1_/_1] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] ml-[20px] mt-[21px] relative text-[#494949] text-[16px] bg-transparent border-none outline-none w-[430px]"
          required
        />
      </div>

      <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[79px] place-items-start relative" data-name="Email">
        <div className="[grid-area:1_/_1] bg-white h-[64px] ml-0 mt-0 relative rounded-[8px] w-[470px]" data-name="text-box-bg">
          <div aria-hidden="true" className="absolute border border-[#d8d8d8] border-solid inset-0 pointer-events-none rounded-[8px]" />
        </div>
        <input
          type="email"
          placeholder="Email"
          className="[grid-area:1_/_1] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] ml-[20px] mt-[21px] relative text-[#494949] text-[16px] bg-transparent border-none outline-none w-[430px]"
          required
        />
      </div>

      <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[158px] place-items-start relative" data-name="Website">
        <div className="[grid-area:1_/_1] bg-white h-[64px] ml-0 mt-0 relative rounded-[8px] w-[470px]" data-name="text-box-bg">
          <div aria-hidden="true" className="absolute border border-[#d8d8d8] border-solid inset-0 pointer-events-none rounded-[8px]" />
        </div>
        <input
          type="text"
          placeholder="Website"
          className="[grid-area:1_/_1] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] ml-[20px] mt-[21px] relative text-[#494949] text-[16px] bg-transparent border-none outline-none w-[430px]"
        />
      </div>

      <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[237px] place-items-start relative" data-name="Message">
        <div className="[grid-area:1_/_1] bg-white h-[146px] ml-0 mt-0 relative rounded-[8px] w-[470px]" data-name="text-box-bg">
          <div aria-hidden="true" className="absolute border border-[#d8d8d8] border-solid inset-0 pointer-events-none rounded-[8px]" />
        </div>
        <textarea
          placeholder="Message"
          className="[grid-area:1_/_1] font-['Montserrat:Regular',sans-serif] font-normal leading-[normal] ml-[20px] mt-[20px] relative text-[#494949] text-[16px] bg-transparent border-none outline-none w-[430px] h-[106px] resize-none"
          required
        />
      </div>

      <button
        type="submit"
        className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-0 mt-[398px] place-items-start relative cursor-pointer hover:opacity-90 transition-opacity"
        data-name="Button Submit"
      >
        <div className="[grid-area:1_/_1] bg-[#97756e] h-[64px] ml-0 mt-0 rounded-[50px] w-[470px]" data-name="bg" />
        <p className="[grid-area:1_/_1] font-['Volkhov:Bold',sans-serif] leading-[normal] ml-[241.5px] mt-[19px] not-italic relative text-[20px] text-center text-nowrap text-white translate-x-[-50%] whitespace-pre pointer-events-none">Submit</p>
      </button>
    </form>
  );
}

function Frame2({ onBookMeeting, onSubmit }: { onBookMeeting: () => void; onSubmit: (e: React.FormEvent) => void }) {
  return (
    <div className="absolute content-stretch flex gap-[162px] items-start left-[130px] top-[119px]">
      <Frame1 onBookMeeting={onBookMeeting} />
      <Form1 onSubmit={onSubmit} />
    </div>
  );
}

export default function InteractiveContactScreen() {
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  const handleBookMeeting = () => {
    navigate('/schedule-meeting');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted');
    alert('Thank you for contacting us! We will get back to you shortly.');
  };

  return (
    <div className="bg-white relative min-h-screen w-full" data-name="Contact Screen">
      {/* Hero Section with Safari Vehicle */}
      <div className="absolute h-[663px] left-0 opacity-90 top-0 w-full" data-name="Photo3 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[128.28%] left-[-0.79%] max-w-none top-[-12.37%] w-full" src={imgPhoto31} />
        </div>
      </div>

      {/* Header - positioned above the hero */}
      <div className="absolute h-[98px] left-0 top-0 w-full z-50">
        <NavigationHeader activePage="contact" />
      </div>

      {/* Contact Info and Form Overlay */}
      <Frame2 onBookMeeting={handleBookMeeting} onSubmit={handleSubmit} />

      {/* FAQ Section */}
      <FaqSection1 />

      {/* Map Section */}
      <MapSection />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
