import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import SharedHeader from './SharedHeader';
import svgPaths from "../imports/svg-2kockmanjw";
import imgAvatar from "figma:asset/5824acacb3b76175bc84084ec18597109498f96d.png";
import imgAvatar1 from "figma:asset/13d1f8e83dbc0f34bfd2aed999007fa6b98dad04.png";
import imgAvatar2 from "figma:asset/3e7e13469f9936fa68f41c17b224a071bea60ef2.png";
import imgImage3 from "figma:asset/58a1b570ee5770fd69a5226ca18d95441f13b144.png";

function HeroSection({ onBookNow }: { onBookNow: () => void }) {
  return (
    <div className="relative w-full h-[457px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          alt="Tanzania Safari Scene" 
          className="absolute h-[224.4%] left-[-0.12%] max-w-none top-[-46.56%] w-[102.2%]" 
          src={imgImage3} 
        />
      </div>

      {/* Hero Title - Centered */}
      <div className="absolute flex flex-col h-[121px] justify-center leading-[0] left-1/2 text-center text-white top-[221.5px] -translate-x-1/2 -translate-y-1/2 uppercase w-[821px]">
        <p className="font-['Volkhov:Bold',sans-serif] text-[60px] tracking-[-1.2px] leading-[normal]">
          Book your tanzanian adventure now
        </p>
      </div>

      {/* Book Now Button - Centered */}
      <div 
        className="absolute bg-[#97756e] box-border flex gap-[10px] items-center justify-center left-1/2 -translate-x-1/2 p-[10px] rounded-[30px] top-[371px] w-[150px] cursor-pointer hover:bg-[#8a6961] transition-colors"
        onClick={onBookNow}
      >
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
        <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] text-[20px] text-white tracking-[-0.6px]">
          Book Now
        </p>
      </div>
    </div>
  );
}

function Star() {
  return (
    <div className="relative shrink-0 size-[24px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <path d={svgPaths.p1f285800} fill="#FFC107" />
      </svg>
    </div>
  );
}

function Rating() {
  return (
    <div className="flex gap-[4px] items-start">
      {[...Array(5)].map((_, i) => (
        <Star key={i} />
      ))}
    </div>
  );
}

interface TestimonialCardProps {
  avatar: string;
  text: string;
  name: string;
  title: string;
}

function TestimonialCard({ avatar, text, name, title }: TestimonialCardProps) {
  return (
    <div className="bg-[#f5f6f7] box-border flex flex-col gap-[20px] items-start pb-[40px] pt-[60px] px-[40px] relative rounded-[12px] shrink-0 w-[663px]">
      {/* Avatar */}
      <div className="absolute left-[40px] rounded-[100px] size-[100px] top-[-65px]">
        <img 
          alt={name}
          className="absolute inset-0 max-w-none object-cover rounded-[100px] size-full" 
          src={avatar} 
        />
      </div>

      {/* Review Text */}
      <p className="font-['Rubik:Regular',sans-serif] font-normal leading-[23px] min-w-full text-[#767e86] text-[18px] w-[min-content]">
        {text}
      </p>

      {/* Rating */}
      <Rating />

      {/* Name and Title */}
      <div className="flex flex-col font-normal gap-[4px] items-start leading-[normal] text-[#767e86]">
        <p className="font-['Playfair_Display:Regular',sans-serif] text-[24px]">{name}</p>
        <p className="font-['Rubik:Regular',sans-serif] text-[18px]">{title}</p>
      </div>
    </div>
  );
}

function TestimonialSection() {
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
      avatar: imgAvatar,
      name: "John Doe",
      title: "Accountant",
      rating: 5,
      text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.",
    },
    {
      avatar: imgAvatar1,
      name: "John Smith",
      title: "Journalist, HWO News",
      rating: 5,
      text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.",
    },
    {
      avatar: imgAvatar2,
      name: "Tamara Bellis",
      title: "Managing Director, JTH",
      rating: 5,
      text: "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.",
    },
    {
      avatar: imgAvatar,
      name: "Sarah Johnson",
      title: "Wildlife Photographer",
      rating: 5,
      text: "An absolutely incredible experience! Grant Expedition took us on a journey through Tanzania that exceeded all expectations. The guides were knowledgeable, the wildlife sightings were spectacular.",
    },
    {
      avatar: imgAvatar1,
      name: "Michael Chen",
      title: "Travel Blogger",
      rating: 5,
      text: "From the moment we arrived in Tanzania, Grant Expedition made us feel like family. The personalized safari itinerary was perfect for our group, and we saw the Big Five in their natural habitat.",
    },
    {
      avatar: imgAvatar2,
      name: "Emma Williams",
      title: "Adventure Enthusiast",
      rating: 5,
      text: "This was my third safari, and by far the best one! Grant Expedition's attention to detail and commitment to sustainable tourism really stood out. Our guide Samuel was exceptional.",
    },
  ];

  const handlePrev = () => {
    setCurrentIndex((prev) => {
      const newIndex = prev - 3;
      return newIndex < 0 ? Math.max(0, testimonials.length - 3) : newIndex;
    });
  };

  const handleNext = () => {
    setCurrentIndex((prev) => {
      const newIndex = prev + 3;
      return newIndex >= testimonials.length ? 0 : newIndex;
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
    <div className="bg-white py-16 px-4 mt-12">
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
                    src={testimonial.avatar} 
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
                <p className="font-['Rubik:Regular',sans-serif] relative shrink-0 text-[18px]">{testimonial.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-12">
          <button 
            onClick={handlePrev}
            className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer"
            aria-label="Previous testimonials"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button 
            onClick={handleNext}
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

function ContactForm() {
  return (
    <div className="flex flex-wrap gap-[32px] items-start w-full">
      {/* First Name */}
      <div className="flex flex-col gap-[8px] h-[80px] items-start shrink-0 w-[295px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] text-[16px] text-black w-full">First name</p>
        <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
          <div className="size-full">
            <div className="box-border flex gap-[8px] items-start px-[16px] py-[12px] size-full">
              <input 
                type="text"
                placeholder="Jane"
                className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px text-[#828282] text-[16px] bg-transparent border-none outline-none w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Last Name */}
      <div className="flex flex-col gap-[8px] h-[80px] items-start shrink-0 w-[297px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] text-[16px] text-black w-full">Last name</p>
        <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
          <div className="size-full">
            <div className="box-border flex gap-[8px] items-start px-[16px] py-[12px] size-full">
              <input 
                type="text"
                placeholder="Smitherton"
                className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px text-[#828282] text-[16px] bg-transparent border-none outline-none w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-[8px] h-[80px] items-start shrink-0 w-[626px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] text-[16px] text-black w-full">Email address</p>
        <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
          <div className="size-full">
            <div className="box-border flex gap-[8px] items-start px-[16px] py-[12px] size-full">
              <input 
                type="email"
                placeholder="email@janesfakedomain.net"
                className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px text-[#828282] text-[16px] bg-transparent border-none outline-none w-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="flex flex-col gap-[8px] h-[194px] items-start shrink-0 w-[626px]">
        <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] text-[16px] text-black w-full">Your message</p>
        <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full">
          <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
          <div className="size-full">
            <div className="box-border flex gap-[8px] items-start px-[16px] py-[12px] size-full">
              <textarea 
                placeholder="Enter your question or message"
                className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px text-[#828282] text-[16px] bg-transparent border-none outline-none resize-none w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="basis-0 bg-black grow min-h-px min-w-px relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]shrink-0 cursor-pointer hover:bg-gray-800 transition-colors">
        <div className="flex items-center justify-center size-full">
          <div className="box-border flex gap-[8px] items-center justify-center px-[32px] py-[16px] w-full">
            <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] text-[20px] text-white">
              Submit
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="absolute bg-gray-200 h-[264px] left-0 overflow-clip top-[1226px] w-full">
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
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[0px] w-[min-content]">
          <a className="block cursor-pointer font-['Inter:Medium',sans-serif] leading-[1.5] text-[16px] underline hover:text-[#97756e] transition-colors" href="tel:255766437358">
            +255 766 437 358
          </a>
        </div>
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[16px] w-[min-content]">
          <p className="leading-[1.5]">Arusha, Tanzania</p>
        </div>
      </div>

      {/* Logo */}
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[80px] text-[24px] text-black top-[70px] -translate-y-1/2">
        <p className="leading-[1.5] whitespace-pre">Grant Expedition</p>
      </div>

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

      {/* Divider */}
      <div className="absolute h-0 left-[80px] top-px w-[1280px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1280 1">
            <line stroke="#E6E6E6" x2="1280" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>

      {/* Contact Form */}
      <div className="absolute left-[56.53%] right-0 top-[327px] px-[80px]">
        <ContactForm />
      </div>
    </div>
  );
}

export default function InteractiveBookingIntro() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book/start');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white relative size-full min-h-screen">
      <SharedHeader />
      <HeroSection onBookNow={handleBookNow} />
      
      {/* Section Title - Centered */}
      <div className="absolute box-border flex gap-[10px] items-center justify-center left-1/2 p-[10px] top-[499px] -translate-x-1/2">
        <p className="font-['Volkhov:Bold',sans-serif] leading-[normal] text-[#97756e] text-[48px] text-center">
          Traveler's Experiences
        </p>
      </div>

      <TestimonialSection />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}