import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import imgImage3 from "figma:asset/58a1b570ee5770fd69a5226ca18d95441f13b144.png";

export default function HomeScreenNew() {
  const navigate = useNavigate();

  const faqs = [
    "What types of tours do you offer?",
    "What is included in the tour price?",
    "How do I book a tour?",
    "What's the cancellation policy?",
    "Do you offer private tours?",
  ];

  return (
    <div className="bg-white min-h-screen w-full">
      <SharedHeader />

      {/* Hero Section */}
      <div className="relative h-[457px] w-full overflow-hidden">
        <div className="absolute inset-0">
          <img 
            alt="Travelers viewing Tanzanian landscape" 
            className="w-full h-full object-cover"
            src={imgImage3}
          />
        </div>
        
        {/* Hero Text */}
        <div className="absolute left-1/2 top-[221.5px] translate-x-[-50%] translate-y-[-50%] text-center w-[821px]">
          <p className="font-['Volkhov:Bold',sans-serif] text-[60px] text-white uppercase leading-[normal]">
            Book your tanzanian adventure now
          </p>
        </div>

        {/* Buttons */}
        <div className="absolute left-[559px] top-[348px] flex gap-[30px] items-center">
          <button
            onClick={() => navigate('/book')}
            className="bg-[#97756e] flex gap-[10px] items-center justify-center p-[10px] rounded-[30px] w-[150px] border border-white hover:bg-[#8a6961] transition-colors cursor-pointer"
          >
            <p className="font-['Volkhov:Bold',sans-serif] text-[20px] text-white tracking-[-0.6px] leading-[1.5]">
              Book Now
            </p>
          </button>

          <button
            onClick={() => navigate('/schedule-meeting')}
            className="bg-[#97756e] flex gap-[10px] items-center justify-center p-[10px] rounded-[30px] w-[220px] border border-white hover:bg-[#8a6961] transition-colors cursor-pointer"
          >
            <p className="font-['Volkhov:Bold',sans-serif] text-[20px] text-white tracking-[-0.6px] leading-[1.5]">
              Schedule Meeting
            </p>
          </button>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="py-16 px-[75px]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-[53px]">
            <p className="font-['Volkhov:Bold',sans-serif] text-[38px] text-[#97756e] uppercase leading-[66px]">
              Frequently Asked Questions
            </p>
          </div>

          {/* FAQ Grid */}
          <div className="flex gap-[55px] items-start justify-center">
            {/* Left Column */}
            <div className="flex flex-col gap-[31px] w-[450px]">
              {faqs.map((faq, index) => (
                <div
                  key={`left-${index}`}
                  className="relative rounded-[10px] border border-[#97756e] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-center p-[20px]">
                    <p className="font-['Volkhov:Regular',sans-serif] text-[20px] text-black text-center uppercase leading-[1.5]">
                      {faq}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column */}
            <div className="flex flex-col gap-[31px] w-[450px]">
              {faqs.map((faq, index) => (
                <div
                  key={`right-${index}`}
                  className="relative rounded-[10px] border border-[#97756e] hover:bg-[#f5f5f5] transition-colors cursor-pointer"
                >
                  <div className="flex items-center justify-center p-[20px]">
                    <p className="font-['Volkhov:Regular',sans-serif] text-[20px] text-black text-center uppercase leading-[1.5]">
                      {faq}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}