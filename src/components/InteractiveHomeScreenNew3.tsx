import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import SharedHeader from './SharedHeader';
import imgHeroLions from "figma:asset/5bfe621b3684bb1aad284dfadcb49a89631c37b9.png";
import { Star, MapPin, Calendar, Shield } from 'lucide-react';

function HeroSection({ onBookNow }: { onBookNow: () => void }) {
  return (
    <div className="relative w-full h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          alt="Tanzania Lions" 
          className="w-full h-full object-cover" 
          src={imgHeroLions}
        />
        <div className="absolute inset-0 bg-black bg-opacity-30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4 bg-[rgba(0,0,0,0)]">
        <h1 className="font-['Volkhov:Bold',sans-serif] text-[60px] text-white mb-4 leading-tight">
          Experience Tanzania
        </h1>
        <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[18px] text-white max-w-[700px] mb-8 leading-relaxed">
          Discover the beauty of Tanzania through expertly crafted safaris and cultural experiences.
        </p>
        <button 
          onClick={onBookNow}
          className="bg-white px-8 py-3 rounded-full font-['Volkhov:Regular',sans-serif] text-[18px] text-[#97756e] hover:bg-gray-100 transition-colors cursor-pointer"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}

function PersonalizedToursSection() {
  const services = [
    {
      icon: MapPin,
      title: "Tailored Itineraries",
      description: "Plan confidently with transparent pricing and tailor-made experiences"
    },
    {
      icon: Calendar,
      title: "Sustainable Travel",
      description: "Plan confidently with sustainable pricing and tailor-made tours"
    },
    {
      icon: Shield,
      title: "Secure Booking",
      description: "Plan confidently with transparent pricing and tailor-made journeys"
    },
    {
      icon: Star,
      title: "Secure Booking",
      description: "Plan confidently with transparent pricing and tailor-made trips"
    }
  ];

  return (
    <div className="bg-white py-20 px-4">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-['Volkhov:Regular',sans-serif] text-[40px] text-[#97756e] text-center mb-6">
          We Provide You Personalized Tours
        </h2>
        <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[16px] text-center text-gray-600 max-w-[600px] mx-auto mb-16">
          Grant Expedition is built on trust, professionalism, and a personal touch. Every trip is designed as if we're guiding family.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="flex flex-col items-center text-center group hover:transform hover:scale-105 transition-all">
                <div className="w-20 h-20 bg-[#97756e] bg-opacity-10 rounded-full flex items-center justify-center mb-4 group-hover:bg-opacity-20 transition-all">
                  <IconComponent className="w-10 h-10 text-[#97756e]" />
                </div>
                <h3 className="font-['Volkhov:Bold',sans-serif] text-[18px] text-black mb-3">
                  {service.title}
                </h3>
                <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function AboutSection({ onLearnMore }: { onLearnMore: () => void }) {
  return (
    <div className="bg-[#97756e] py-20 px-4">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <h2 className="font-['Volkhov:Bold',sans-serif] text-[48px] mb-6 leading-tight">
              Your Gateway to Tanzania
            </h2>
            <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[16px] mb-4 leading-relaxed">
              Founded in 2015 by Samuel, a former safari guide with a deep love for Tanzania's wild places, Grant Expedition is built on the belief that every adventure, whether epic or intimate, every trip is designed as if we're guiding family.
            </p>
            <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[16px] mb-8 leading-relaxed">
              Welcome to Tanzania. Here, we take your cravings to a whole new level! Our mouthwatering safaris are made from 100% beef and are served on freshly baked experience.
            </p>
            <button 
              onClick={onLearnMore}
              className="bg-white px-8 py-3 rounded-full font-['Volkhov:Regular',sans-serif] text-[16px] text-[#97756e] hover:bg-gray-100 transition-colors cursor-pointer"
            >
              Learn More
            </button>
          </div>

          {/* Right Images */}
          <div className="grid grid-cols-1 gap-4">
            <div className="w-full h-[250px] bg-gray-300 rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80" 
                alt="Tanzania Safari Road"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full h-[250px] bg-gray-300 rounded-lg overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80" 
                alt="Tanzania Wildlife"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "John Doe",
      location: "Amsterdam",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
      rating: 5,
      text: "What I most impacted by you have all that redundant ideas of structuring and planning and planning you were from the actual heart and soul of the best explanations of the brain that we generated. Samuel is a Dutch happiness."
    },
    {
      name: "John Smith",
      location: "Amsterdam, 1000 House",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
      rating: 5,
      text: "But I would impacted by you have all that redundant ideas of structuring planning and planning and you were from the actual heart and soul of the best explanations of the brain that we generated. Samuel is Zanzibar happiness."
    },
    {
      name: "Jane Wilson",
      location: "London, UK",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
      rating: 5,
      text: "The safari experience was absolutely breathtaking. Samuel and his team took care of every detail, making our Tanzanian adventure truly unforgettable. The wildlife, the landscapes, everything was perfect!"
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-white py-20 px-4">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-['Volkhov:Regular',sans-serif] text-[40px] text-[#97756e] text-center mb-16">
          Traveler's Experiences
        </h2>

        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => {
              const isActive = index === currentIndex;
              const isPrev = index === (currentIndex - 1 + testimonials.length) % testimonials.length;
              const isNext = index === (currentIndex + 1) % testimonials.length;
              const isVisible = isActive || isPrev || isNext;

              return (
                <div 
                  key={index}
                  className={`bg-white p-6 rounded-lg shadow-md border border-gray-200 transition-all duration-300 ${
                    isVisible ? 'opacity-100' : 'opacity-0 hidden md:block'
                  } ${isActive ? 'scale-105' : 'scale-100'}`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-['Volkhov:Bold',sans-serif] text-[16px] text-black">
                        {testimonial.name}
                      </h4>
                      <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-gray-500">
                        {testimonial.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#FFC107] text-[#FFC107]" />
                    ))}
                  </div>

                  <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-gray-600 leading-relaxed">
                    {testimonial.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prevTestimonial}
              className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors"
            >
              ←
            </button>
            <button 
              onClick={nextTestimonial}
              className="w-12 h-12 bg-[#97756e] text-white rounded-full flex items-center justify-center hover:bg-[#8a6961] transition-colors"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-gray-100 py-16 px-4">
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
              <a href="mailto:booking@grantexpedition.com" className="hover:text-[#97756e] transition-colors">
                booking@grantexpedition.com
              </a>
              <a href="tel:+255765485328" className="hover:text-[#97756e] transition-colors">
                +255 765 485 328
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
              <button onClick={() => onNavigate('/')} className="text-left hover:text-[#97756e] transition-colors">
                Home
              </button>
              <button onClick={() => onNavigate('/tours')} className="text-left hover:text-[#97756e] transition-colors">
                Tours
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors">
                Blog
              </button>
              <button onClick={() => onNavigate('/contact')} className="text-left hover:text-[#97756e] transition-colors">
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
              <button className="text-left hover:text-[#97756e] transition-colors">
                FAQ
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors">
                Newsletter
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors">
                Privacy Policy
              </button>
              <button className="text-left hover:text-[#97756e] transition-colors">
                Terms & Conditions
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveHomeScreenNew3() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book');
  };

  const handleLearnMore = () => {
    navigate('/about');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white min-h-screen">
      <SharedHeader />
      <HeroSection onBookNow={handleBookNow} />
      <PersonalizedToursSection />
      <AboutSection onLearnMore={handleLearnMore} />
      <TestimonialsSection />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}