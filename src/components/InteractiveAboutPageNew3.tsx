import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import imgPhoto1 from "figma:asset/de5863810f356ad74c5a8fcf54e053bd0ad1ffad.png";
import imgPhoto7 from "figma:asset/f9ff39f96890edbf2b788465061bd59b21972ad6.png";
import imgPhoto3 from "figma:asset/5ffc91fa1e1961cc297cba5d1553c845d144986f.png";
import imgWorldMapPng from "figma:asset/d4f4995237c462a1c541b7a812220d9a0ad0c7ce.png";
import imgFrame7553 from "figma:asset/823ebcc0f4928705b9ac19339c4858609b8f8709.png";

function HeroSection({ onLearnMore }: { onLearnMore: () => void }) {
  return (
    <div className="bg-gradient-to-b from-[#97756e] from-[52.885%] h-[542px] relative shrink-0 to-[#ffffff] w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[542px] items-center justify-center pl-[80px] pr-0 py-0 relative w-full">
          {/* Image Grid */}
          <div className="content-start flex flex-wrap gap-[37px] items-start relative shrink-0 w-[449px]">
            <div className="h-[228px] relative rounded-[20px] shrink-0 w-[171px]">
              <img alt="Safari Experience" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto1} />
            </div>
            <div className="h-[228px] relative rounded-[20px] shrink-0 w-[205px]">
              <img alt="Tanzania Wildlife" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto7} />
            </div>
            <div className="h-[232px] relative rounded-[20px] shrink-0 w-[413px]">
              <img alt="Safari Jeep" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto3} />
            </div>
          </div>

          {/* Text Content */}
          <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[624px]">
            <div className="flex flex-col font-['Volkhov:Bold',sans-serif] h-[142.333px] justify-center leading-[0] not-italic relative shrink-0 text-[48px] text-white w-full">
              <p className="leading-[45px]">About Grant Expedition</p>
            </div>
            <div className="flex flex-col font-['Volkhov:Regular',sans-serif] h-[165px] justify-center leading-[32px] not-italic relative shrink-0 text-[20px] text-white tracking-[0.5px] w-[550px]">
              <p className="mb-0">Based in Usa River, Arusha, Grant Expedition designs personalized Tanzania adventures—from Serengeti wildlife to Kilimanjaro climbs and Zanzibar escapes—guided by a passionate local team.</p>
              <p>&nbsp;</p>
            </div>
            <button
              onClick={onLearnMore}
              className="bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[50px] shrink-0 w-[186px] cursor-pointer hover:bg-[#8a6961] transition-colors"
            >
              <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-nowrap text-white">
                <p className="leading-[28px] whitespace-pre">Learn More</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DestinationsSection() {
  const destinations = [
    {
      name: "Serengeti National Park",
      description: "Home to the Great Migration"
    },
    {
      name: "Ngorongoro Crater",
      description: "UNESCO World Heritage Site"
    },
    {
      name: "Tarangire National Park",
      description: "A quieter, more intimate safari experience"
    },
    {
      name: "Lake Manyara National Park",
      description: "Spot rare tree-climbing lions"
    },
    {
      name: "Arusha National Park",
      description: "Close to Usa River, Tanzania's second-tallest peak"
    }
  ];

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-[1200px] mx-auto">
        {/* Heading */}
        <div className="box-border content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[20px] items-center leading-[0] not-italic pb-0 pt-[30px] px-0 relative shrink-0 text-center w-full mb-16">
          <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#97756e] text-[48px] tracking-[-0.96px] w-[min-content]">
            <p className="leading-[1.5]">Our Destinations</p>
          </div>
          <div className="flex flex-col justify-center relative shrink-0 text-[#694c46] text-[18px] w-[529.478px]">
            <p className="leading-[1.5] whitespace-pre-wrap">We travel to 5 primary locations on our safaris, but check out our trip customization features to  build your own package!</p>
          </div>
        </div>

        {/* Map and Destinations Grid */}
        <div className="relative flex justify-center items-center">
          {/* Map Background */}
          <div className="relative w-[500px] h-[600px]">
            <img src={imgWorldMapPng} alt="Tanzania Map" className="w-full h-full object-contain opacity-20" />
          </div>

          {/* Destination Cards Positioned Around Map */}
          <div className="absolute grid grid-cols-2 gap-[30px] left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[1100px]">
            {destinations.map((destination, index) => (
              <div 
                key={index}
                className="bg-white box-border content-stretch flex flex-col gap-[18px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 cursor-pointer hover:shadow-lg transition-shadow"
                style={{
                  gridColumn: index === destinations.length - 1 ? 'span 2' : 'auto',
                  justifySelf: index === destinations.length - 1 ? 'center' : 'auto',
                  width: index === destinations.length - 1 ? '522px' : 'auto'
                }}
              >
                <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[32px] text-center tracking-[-0.64px] w-full">
                  {destination.name}
                </p>
                <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full">
                  <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[18px] text-center">
                    {destination.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function MissionSection() {
  return (
    <div className="bg-[#97756e] py-20 px-4">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left - Mission Cards */}
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-[20px] p-8 shadow-md">
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e] mb-3">Who We Are</h3>
            <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-gray-700 leading-relaxed">
              We're a Tanzanian-owned safari company led by Samuel Grant, offering authentic adventures rooted in local expertise.
            </p>
          </div>
          <div className="bg-white rounded-[20px] p-8 shadow-md">
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e] mb-3">What We Do</h3>
            <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-gray-700 leading-relaxed">
              We organize tailor-made safaris, cultural tours, mountain treks, and beach getaways across Tanzania.
            </p>
          </div>
          <div className="bg-white rounded-[20px] p-8 shadow-md">
            <h3 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e] mb-3">Our Mission</h3>
            <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-gray-700 leading-relaxed">
              Our mission is to create unforgettable Tanzania experiences that respect wildlife, support local communities, and inspire conservation.
            </p>
          </div>
        </div>

        {/* Right - Safari Jeep Image */}
        <div className="w-full h-[500px] rounded-[20px] overflow-hidden shadow-lg">
          <img 
            src={imgFrame7553}
            alt="Safari Jeep"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}

function StatsSection() {
  const stats = [
    { number: "2012", label: "Founding Year" },
    { number: "1000+", label: "Successful Guests" },
    { number: "24/7", label: "Local Support" }
  ];

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <div 
            key={index}
            className="bg-white border-2 border-gray-200 rounded-[20px] p-8 text-center shadow-md hover:shadow-lg transition-shadow"
          >
            <p className="font-['Volkhov:Bold',sans-serif] text-[48px] text-[#97756e] mb-2">
              {stat.number}
            </p>
            <p className="font-['Volkhov:Regular',sans-serif] text-[18px] text-gray-600">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamSection() {
  const team = [
    {
      name: "Samuel",
      role: "Founder & Lead Guide",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
    },
    {
      name: "Kevin",
      role: "Tour Designer",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop"
    },
    {
      name: "Joseph",
      role: "Driver Safari Guide",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop"
    },
    {
      name: "Peter",
      role: "Operations Manager",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
    }
  ];

  return (
    <div className="bg-white py-16 px-4">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="font-['Volkhov:Bold',sans-serif] text-[48px] text-[#97756e] text-center mb-12">
          Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-4 bg-gray-300">
                <img 
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-black mb-1">
                {member.name}
              </h3>
              <p className="font-['Volkhov:Regular',sans-serif] text-[14px] text-gray-600">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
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
              <a href="mailto:booking@grantexpedition.com" className="hover:text-[#97756e] transition-colors">
                booking@grantexpedition.com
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
              <button onClick={() => onNavigate('/contact')} className="text-left hover:text-[#97756e] transition-colors cursor-pointer">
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

export default function InteractiveAboutPageNew3() {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate('/tours');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white min-h-screen">
      <SharedHeader />
      <HeroSection onLearnMore={handleLearnMore} />
      <DestinationsSection />
      <MissionSection />
      <StatsSection />
      <TeamSection />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
