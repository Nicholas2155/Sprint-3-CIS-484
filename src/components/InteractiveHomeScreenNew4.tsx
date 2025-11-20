import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import SharedHeader from './SharedHeader';
import imgHeroLions from "figma:asset/5bfe621b3684bb1aad284dfadcb49a89631c37b9.png";
import imgPlaceholderImage from "figma:asset/2882f55db0986f66aced00aca6418913ae7f89e9.png";
import imgPlaceholderImage1 from "figma:asset/e54b036d9aebd21ca2abc9003e667681cc1ab93b.png";
import imgAvatar from "figma:asset/5824acacb3b76175bc84084ec18597109498f96d.png";
import imgAvatar1 from "figma:asset/13d1f8e83dbc0f34bfd2aed999007fa6b98dad04.png";
import imgAvatar2 from "figma:asset/3e7e13469f9936fa68f41c17b224a071bea60ef2.png";
import svgPaths from "../imports/svg-hgyswdi8yz";
import { Star } from 'lucide-react';

function HeroSection({ onBookNow }: { onBookNow: () => void }) {
  return (
    <div className="bg-[#f7f7f7] h-[781px] overflow-clip relative shrink-0 w-full">
      <div className="absolute h-[762.541px] left-0 rounded-[10px] top-0 w-full">
        <div className="absolute inset-0 opacity-90 overflow-hidden pointer-events-none rounded-[10px]">
          <img alt="Tanzania Lions" className="absolute h-full w-full object-cover" src={imgHeroLions} />
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[40px] items-center left-1/2 top-[284px] translate-x-[-50%] w-[844px]">
        <div className="content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 text-center text-white w-full">
          <p className="font-['Volkhov:Bold',sans-serif] leading-[normal] relative shrink-0 text-[75.6px] w-full">Experience Tanzania</p>
          <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[18.9px] w-full">
            <p className="leading-[normal]">Discover the beauty of Tanzania through expertly crafted safaris and cultural experiences.</p>
          </div>
        </div>
        <button
          onClick={onBookNow}
          className="bg-[#97756e] relative rounded-[50px] shrink-0 cursor-pointer hover:bg-[#8a6961] transition-colors"
        >
          <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
            <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[20px] text-nowrap text-white tracking-[0.5px] whitespace-pre">Book Now</p>
          </div>
        </button>
      </div>
    </div>
  );
}

function PersonalizedToursSection() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col items-center pb-[93px] pt-0 px-0 relative shrink-0 w-full">
      <div className="box-border content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[20px] items-center leading-[0] mb-[-93px] not-italic pb-0 pt-[30px] px-0 relative shrink-0 text-center w-[1040px]">
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#97756e] text-[48px] tracking-[-0.96px] w-[min-content]">
          <p className="leading-[1.5]">We Provide You Personalized Tours</p>
        </div>
        <div className="flex flex-col justify-center leading-[1.5] relative shrink-0 text-[#694c46] text-[18px] w-[529.478px]">
          <p className="mb-0">Grant Expedition is built on trust, professionalism, and a personal touch. Every trip is designed as if we're guiding family.</p>
          <p>&nbsp;</p>
        </div>
      </div>
      <div className="h-[350px] mb-[-93px] relative shrink-0 w-[1298px]">
        {/* Ticket Icon */}
        <div className="absolute left-[135px] overflow-clip size-[60px] top-[145px]">
          <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <g>
                <path clipRule="evenodd" d={svgPaths.p16713380} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p33271d80} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.pb5bc280} fill="#97756E" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p1b68f980} fill="#97756E" fillRule="evenodd" />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[165px] not-italic text-[20px] text-black text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[204px]">
          <p className="leading-[1.5]">Tailored Itineraries</p>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[76.25px] justify-center leading-[0] left-[164.76px] not-italic text-[14px] text-black text-center top-[300.13px] translate-x-[-50%] translate-y-[-50%] w-[255.53px]">
          <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
        </div>

        {/* Hot Air Balloon Icon */}
        <div className="absolute left-[465px] overflow-clip size-[60px] top-[145px]">
          <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <g>
                <path clipRule="evenodd" d={svgPaths.p161a5800} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p1330a700} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p1e7f4100} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p2e733480} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p282dee00} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p19ed0b00} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p63f9a00} fill="#97756E" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p222e9700} fill="#97756E" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p3cdc0600} fill="#97756E" fillRule="evenodd" />
                <path d={svgPaths.p7985800} fill="#97756E" />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[495.09px] not-italic text-[20px] text-black text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[204.4px]">
          <p className="leading-[1.5]">Sustainable Travel</p>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[76.25px] justify-center leading-[0] left-[495.48px] not-italic text-[14px] text-black text-center top-[300.13px] translate-x-[-50%] translate-y-[-50%] w-[256.95px]">
          <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
        </div>

        {/* Diamond Icon */}
        <div className="absolute left-[795px] overflow-clip size-[60px] top-[145px]">
          <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <g>
                <path clipRule="evenodd" d={svgPaths.p98d3600} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p1868a700} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p1c0ef900} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p351dfc80} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p8bcfcf0} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p399fa1c0} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p258eab00} fill="#FDF0EA" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p29c35780} fill="#FDF0EA" fillRule="evenodd" />
                <path d={svgPaths.p36196200} fill="#97756E" />
                <path clipRule="evenodd" d={svgPaths.p64d76f0} fill="#97756E" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p328b82c0} fill="#97756E" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p3ce06780} fill="#97756E" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p20f23400} fill="#97756E" fillRule="evenodd" />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[825.09px] not-italic text-[#101010] text-[20px] text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[158.56px]">
          <p className="leading-[1.5]">Secure Booking</p>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[48.12px] justify-center leading-[0] left-[825.1px] not-italic text-[14px] text-black text-center top-[300.06px] translate-x-[-50%] translate-y-[-50%] w-[236.54px]">
          <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
        </div>

        {/* Medal Icon */}
        <div className="absolute left-[1125px] overflow-clip size-[60px] top-[145px]">
          <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <g>
                <path d={svgPaths.p3532ff00} fill="white" />
                <path d={svgPaths.p179c0d30} fill="#FDF0EA" />
                <path d={svgPaths.pc070200} fill="white" />
                <path d={svgPaths.p22df5df0} fill="#97756E" />
                <path clipRule="evenodd" d={svgPaths.p2e64ab00} fill="#97756E" fillRule="evenodd" />
              </g>
            </svg>
          </div>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[1155.1px] not-italic text-[#101010] text-[20px] text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[200.7px]">
          <p className="leading-[1.5]">Secure Booking</p>
        </div>
        <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[48.12px] justify-center leading-[0] left-[1155.09px] not-italic text-[14px] text-black text-center top-[300.06px] translate-x-[-50%] translate-y-[-50%] w-[241.18px]">
          <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
        </div>
      </div>
    </div>
  );
}

function DoubleSectionsComponent({ onLearnMore, onExploreSafaris }: { onLearnMore: () => void; onExploreSafaris: () => void }) {
  return (
    <div className="bg-[#97756e] h-[584px] relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[54px] h-[584px] items-center pb-[120px] pt-[50px] px-[120px] relative w-full">
          {/* First Section */}
          <div className="content-stretch flex gap-[64px] h-[216px] items-start relative shrink-0 w-[1216px]">
            <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0">
              <div className="content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[16px] items-start leading-[32px] not-italic relative shrink-0 text-white">
                <p className="relative shrink-0 text-[28px] w-[612px]">Your Gateway to Tanzania</p>
                <p className="relative shrink-0 text-[20px] tracking-[0.5px] w-[612px]">Founded in 2012 by Samwel, a former safari guide with a deep love for Tanzania's wild places, Grant Expedition is built on trust, professionalism, and a personal touch. Every trip is designed as if we're guiding family.</p>
              </div>
              <button
                onClick={onLearnMore}
                className="bg-white relative rounded-[50px] shrink-0 cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
                  <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-black text-nowrap tracking-[0.5px] whitespace-pre">Learn More</p>
                </div>
              </button>
            </div>
            <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[24px] shrink-0">
              <img alt="Tanzania Safari" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[24px] size-full" src={imgPlaceholderImage} />
            </div>
          </div>

          {/* Second Section */}
          <div className="content-stretch flex gap-[64px] h-[216px] items-start relative shrink-0 w-[1216px]">
            <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[24px] shrink-0">
              <img alt="Serengeti Landscape" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[24px] size-full" src={imgPlaceholderImage1} />
            </div>
            <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0">
              <div className="content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[16px] items-start leading-[32px] not-italic relative shrink-0 text-white">
                <p className="relative shrink-0 text-[28px] w-[612px]">Experience Wild Tanzania</p>
                <p className="relative shrink-0 text-[20px] tracking-[0.5px] w-[612px]">Welcome to Tanzania where we take your cravings for adventure to a whole new level! Our expertly crafted safaris bring you face to face with Africa's most iconic wildlife.</p>
              </div>
              <button
                onClick={onExploreSafaris}
                className="bg-white relative rounded-[50px] shrink-0 cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
                  <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-black text-nowrap tracking-[0.5px] whitespace-pre">Explore Safaris</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    role: '',
    text: '',
    rating: 5
  });

  const testimonials = [
    {
      name: "John Doe",
      role: "Accountant",
      image: imgAvatar,
      rating: 5,
      text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness."
    },
    {
      name: "John Smith",
      role: "Journalist, Daily News",
      image: imgAvatar1,
      rating: 5,
      text: "But I would impacted by you have all that redundant ideas of structuring planning and planning and you were from the actual heart and soul of the best explanations of the brain that we generated. Samuel is Zanzibar happiness."
    },
    {
      name: "Thomas Woods",
      role: "Pilot",
      image: imgAvatar2,
      rating: 5,
      text: "The safari experience was absolutely breathtaking. Samuel and his team took care of every detail, making our Tanzanian adventure truly unforgettable. The wildlife, the landscapes, everything was perfect!"
    },
    {
      name: "Sarah Johnson",
      role: "Wildlife Photographer",
      image: imgAvatar,
      rating: 5,
      text: "An absolutely incredible experience! Grant Expedition took us on a journey through Tanzania that exceeded all expectations. The guides were knowledgeable, the wildlife sightings were spectacular."
    },
    {
      name: "Michael Chen",
      role: "Travel Blogger",
      image: imgAvatar1,
      rating: 5,
      text: "From the moment we arrived in Tanzania, Grant Expedition made us feel like family. The personalized safari itinerary was perfect for our group, and we saw the Big Five in their natural habitat."
    },
    {
      name: "Emma Williams",
      role: "Adventure Enthusiast",
      image: imgAvatar2,
      rating: 5,
      text: "This was my third safari, and by far the best one! Grant Expedition's attention to detail and commitment to sustainable tourism really stood out. Our guide Samuel was exceptional."
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => {
      const newIndex = prev + 3;
      return newIndex >= testimonials.length ? 0 : newIndex;
    });
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => {
      const newIndex = prev - 3;
      return newIndex < 0 ? Math.max(0, testimonials.length - 3) : newIndex;
    });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('New review submitted:', newReview);
    setShowReviewModal(false);
    setNewReview({ name: '', role: '', text: '', rating: 5 });
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + 3);

  return (
    <div className="bg-white py-16 px-4">
      {/* Header with Title and Add Review Button */}
      <div className="max-w-[1600px] mx-auto mb-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex-1 flex justify-center">
            <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] not-italic text-[#97756e] text-[40px] text-center tracking-[-0.8px]">
              <p className="leading-[1.5]">Traveler Reviews</p>
            </div>
          </div>
          <button
            onClick={() => setShowReviewModal(true)}
            className="bg-[#97756e] text-white px-6 py-3 rounded-full font-['Volkhov:Regular',sans-serif] text-[16px] hover:bg-[#8a6961] transition-colors cursor-pointer shadow-md"
          >
            + Add Review
          </button>
        </div>

        {/* Testimonial Cards */}
        <div className="flex gap-[43px] items-stretch justify-center">
          {visibleTestimonials.map((testimonial, index) => (
            <div 
              key={currentIndex + index}
              className="bg-[#f5f6f7] box-border flex flex-col gap-[20px] h-[428px] items-start pb-[40px] pt-[24px] px-[40px] rounded-[12px] shrink-0 w-[493px] transition-all hover:shadow-lg"
            >
              {/* Avatar */}
              <div className="relative shrink-0 size-[100px]">
                <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
                  <img 
                    alt={testimonial.name}
                    className="absolute left-0 max-w-none object-cover size-full top-0" 
                    src={testimonial.image} 
                  />
                </div>
              </div>

              {/* Review Text */}
              <p className="font-['Rubik:Regular',sans-serif] font-normal leading-[23px] min-w-full relative shrink-0 text-[#767e86] text-[18px] w-[min-content]">
                {testimonial.text}
              </p>

              {/* Rating */}
              <div className="flex gap-[4px] items-start relative shrink-0">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <div key={i} className="relative shrink-0 size-[24px]">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                      <path d={svgPaths.p1f285800} fill="#FFC107" />
                    </svg>
                  </div>
                ))}
              </div>

              {/* Name and Role */}
              <div className="flex flex-col font-normal gap-[4px] items-start leading-[normal] relative shrink-0 text-[#767e86]">
                <p className="font-['Playfair_Display:Regular',sans-serif] relative shrink-0 text-[24px]">{testimonial.name}</p>
                <p className="font-['Rubik:Regular',sans-serif] relative shrink-0 text-[18px]">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-12">
          <button 
            onClick={prevTestimonial}
            className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer"
            aria-label="Previous testimonials"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button 
            onClick={nextTestimonial}
            className="w-12 h-12 bg-[#97756e] text-white rounded-full flex items-center justify-center hover:bg-[#8a6961] transition-colors cursor-pointer"
            aria-label="Next testimonials"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[20px] p-8 max-w-[600px] w-full shadow-2xl relative">
            <button
              onClick={() => setShowReviewModal(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-[30px] cursor-pointer leading-none"
              aria-label="Close modal"
            >
              ×
            </button>
            
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[32px] text-[#97756e] mb-2">
              Share Your Experience
            </h3>
            <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-gray-600 mb-6">
              Help others discover the magic of Tanzania
            </p>

            <form onSubmit={handleSubmitReview} className="flex flex-col gap-4">
              <div>
                <label className="font-['Volkhov:Regular',sans-serif] text-[14px] text-gray-700 mb-2 block">
                  Your Name
                </label>
                <input
                  type="text"
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#97756e] font-['Volkhov:Regular',sans-serif]"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="font-['Volkhov:Regular',sans-serif] text-[14px] text-gray-700 mb-2 block">
                  Your Role/Title
                </label>
                <input
                  type="text"
                  value={newReview.role}
                  onChange={(e) => setNewReview({ ...newReview, role: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#97756e] font-['Volkhov:Regular',sans-serif]"
                  placeholder="Travel Enthusiast"
                  required
                />
              </div>

              <div>
                <label className="font-['Volkhov:Regular',sans-serif] text-[14px] text-gray-700 mb-2 block">
                  Your Rating
                </label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className="cursor-pointer transition-transform hover:scale-110"
                    >
                      <svg width="32" height="32" viewBox="0 0 24 24" fill={star <= newReview.rating ? "#FFC107" : "#E0E0E0"}>
                        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-['Volkhov:Regular',sans-serif] text-[14px] text-gray-700 mb-2 block">
                  Your Review
                </label>
                <textarea
                  value={newReview.text}
                  onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#97756e] font-['Volkhov:Regular',sans-serif] h-32 resize-none"
                  placeholder="Tell us about your amazing experience..."
                  required
                />
              </div>

              <div className="flex gap-4 mt-4">
                <button
                  type="button"
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 rounded-full font-['Volkhov:Regular',sans-serif] text-[16px] text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-[#97756e] text-white rounded-full font-['Volkhov:Regular',sans-serif] text-[16px] hover:bg-[#8a6961] transition-colors cursor-pointer shadow-lg"
                >
                  Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-gray-200 py-16 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Column 1 - Brand */}
          <div>
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-black mb-4">
              Grant Expedition
            </h3>
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors">
                <span className="text-gray-700">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors">
                <span className="text-gray-700">in</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors">
                <span className="text-gray-700">tw</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center hover:bg-gray-400 transition-colors">
                <span className="text-gray-700">yt</span>
              </a>
            </div>
          </div>

          {/* Column 2 - Contact */}
          <div>
            <h4 className="font-['Volkhov:Bold',sans-serif] text-[18px] text-black mb-4">
              Contact Us
            </h4>
            <div className="flex flex-col gap-3 font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-gray-600">
              <a href="mailto:info@grantexpedition.com" className="hover:text-[#97756e] transition-colors">
                info@grantexpedition.com
              </a>
              <a href="tel:+255766437358" className="hover:text-[#97756e] transition-colors">
                +255 766 437 358
              </a>
              <p>Arusha, Tanzania</p>
            </div>
          </div>

          {/* Column 3 - Home */}
          <div>
            <h4 className="font-['Volkhov:Bold',sans-serif] text-[18px] text-black mb-4">
              Home
            </h4>
            <div className="flex flex-col gap-3 font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-gray-600">
              <button onClick={() => onNavigate('/')} className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                Home
              </button>
              <button onClick={() => onNavigate('/tours')} className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                Tours
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                Blog
              </button>
              <button onClick={() => onNavigate('/contact')} className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                Contact
              </button>
            </div>
          </div>

          {/* Column 4 - FAQ */}
          <div>
            <h4 className="font-['Volkhov:Bold',sans-serif] text-[18px] text-black mb-4">
              FAQ
            </h4>
            <div className="flex flex-col gap-3 font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-gray-600">
              <button className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                FAQ
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                Newsletter
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                Privacy Policy
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveHomeScreenNew4() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book');
  };

  const handleLearnMore = () => {
    navigate('/about');
  };

  const handleExploreSafaris = () => {
    navigate('/tours');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white min-h-screen">
      <SharedHeader />
      <HeroSection onBookNow={handleBookNow} />
      <PersonalizedToursSection />
      <DoubleSectionsComponent onLearnMore={handleLearnMore} onExploreSafaris={handleExploreSafaris} />
      <TestimonialsSection />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}