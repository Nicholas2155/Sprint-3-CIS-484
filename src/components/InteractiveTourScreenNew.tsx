import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import imgImage2 from "figma:asset/bf8bc585f22ec4b78c4dce94735ae537b827d118.png";
import imgTourCard from "figma:asset/be5202d13c05478c718a7e99a8e6a72ae4115841.png";
import imgTourCard1 from "figma:asset/af77a47d4ac69cf98191e786948166554bedb1fe.png";
import imgImage from "figma:asset/78fa2bbe5a10d668316ebebb6a30b057437a9c75.png";
import imgImage1 from "figma:asset/7c8f5c3dc1eda73284e85a510e2a73fff29eaac7.png";
import imgTourCard2 from "figma:asset/9bef6d4702c54bc3b244eb20b6567ff7ce180324.png";
import imgImage3 from "figma:asset/413df7a999b52b411353e91053d372ca2baa933e.png";
import imgTourCard3 from "figma:asset/e5ea5692e87042545373b2ad6233d21efcb3cca0.png";
import imgTourCard4 from "figma:asset/643d2b5b4f38d8a04bf0fb56c356a93623cbb72a.png";
import imgImage4 from "figma:asset/b4ddd9e7685259e7969a7741f3d21092eff33b8b.png";
import imgImage5 from "figma:asset/5959f6b44025715d714f19e38b39ce231f5f8f17.png";
import imgTourCard5 from "figma:asset/df2b6d52c510b5307088457ab47ff6bbae4367e7.png";
import imgImage6 from "figma:asset/189516250f3a7c05fef51172b392be75830b9d56.png";
import imgTourCard6 from "figma:asset/de5863810f356ad74c5a8fcf54e053bd0ad1ffad.png";
import imgTourCard7 from "figma:asset/610ada7d9afc6fe48e5b3903e52f15abee500f1c.png";
import imgTourCard8 from "figma:asset/9e79fdbdf7566ce8a067e9ce2989c12556366f68.png";
import imgTourCard9 from "figma:asset/e54b036d9aebd21ca2abc9003e667681cc1ab93b.png";
import imgTourCard10 from "figma:asset/87f237b2e16905a2ab0976b291fc1c7c44bc9338.png";
import imgTourCard11 from "figma:asset/88da8e749ba2719628d88a7e4595e24cbf7869a4.png";
import imgTourCard12 from "figma:asset/ff0025ea0c12e3a88a41557728fad3f6a7e082c5.png";

function Header({ onBookNow, onNavigate }: { onBookNow: () => void; onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[#97756e] h-[97px] w-full flex items-center justify-center">
      <div className="flex items-center justify-between w-full max-w-[1440px] px-[80px]">
        {/* Logo */}
        <div className="h-[49px] w-[61px] cursor-pointer" onClick={() => onNavigate('/')}>
          <img alt="Grant Expedition Logo" className="w-full h-full object-contain" src={imgImage2} />
        </div>

        {/* Navigation */}
        <div className="flex gap-[40px] items-center">
          <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-white cursor-pointer hover:text-[#fee373] transition-colors" onClick={() => onNavigate('/')}>
            Home
          </p>
          <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-white cursor-pointer hover:text-[#fee373] transition-colors" onClick={() => onNavigate('/about')}>
            About Us
          </p>
          <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-white cursor-pointer hover:text-[#fee373] transition-colors" onClick={() => onNavigate('/tours')}>
            Tours
          </p>
          <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-white cursor-pointer hover:text-[#fee373] transition-colors" onClick={() => onNavigate('/contact')}>
            Contact
          </p>

          {/* Book Now Button */}
          <div 
            className="bg-white px-[24px] py-[10px] rounded-[40px] cursor-pointer hover:bg-gray-100 transition-colors"
            onClick={onBookNow}
          >
            <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-black">Book Now</p>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CategoryCardProps {
  image: string;
  title: string;
}

function CategoryCard({ image, title }: CategoryCardProps) {
  return (
    <div className="flex flex-col items-center gap-[12px]">
      <div className="w-[80px] h-[80px] rounded-full overflow-hidden">
        <img alt={title} className="w-full h-full object-cover" src={image} />
      </div>
      <p className="font-['Volkhov:Regular',sans-serif] text-[14px] text-black text-center max-w-[120px] leading-tight">
        {title}
      </p>
    </div>
  );
}

interface TourCardProps {
  image: string;
  title: string;
  description: string;
  onBookNow: () => void;
}

function TourCard({ image, title, description, onBookNow }: TourCardProps) {
  return (
    <div className="bg-white rounded-[20px] overflow-hidden shadow-md flex flex-col">
      {/* Image */}
      <div className="h-[240px] w-full overflow-hidden">
        <img alt={title} className="w-full h-full object-cover" src={image} />
      </div>

      {/* Content */}
      <div className="p-[24px] flex flex-col gap-[16px]">
        <p className="font-['Volkhov:Regular',sans-serif] text-[20px] text-black">
          {title}
        </p>

        {/* Star Rating */}
        <div className="flex gap-[4px]">
          {[...Array(5)].map((_, i) => (
            <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#FFC107">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          ))}
        </div>

        <p className="font-['Volkhov:Regular',sans-serif] text-[14px] text-gray-600 leading-relaxed">
          {description}
        </p>

        {/* Buttons */}
        <div className="flex gap-[12px] mt-[8px]">
          <button 
            className="flex-1 bg-[#97756e] text-white py-[10px] px-[20px] rounded-[30px] font-['Volkhov:Regular',sans-serif] text-[14px] hover:bg-[#8a6961] transition-colors"
            onClick={onBookNow}
          >
            Book Now
          </button>
          <button className="flex-1 bg-[#97756e] text-white py-[10px] px-[20px] rounded-[30px] font-['Volkhov:Regular',sans-serif] text-[14px] hover:bg-[#8a6961] transition-colors">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[#f5f5f5] py-[60px] mt-[80px]">
      <div className="max-w-[1440px] mx-auto px-[80px]">
        <div className="grid grid-cols-4 gap-[60px]">
          {/* Column 1 - Company */}
          <div>
            <p className="font-['Volkhov:Bold',sans-serif] text-[16px] text-black mb-[20px]">
              Grant Expedition
            </p>
            <div className="flex gap-[12px]">
              <div className="w-[32px] h-[32px] bg-gray-300 rounded-full"></div>
              <div className="w-[32px] h-[32px] bg-gray-300 rounded-full"></div>
              <div className="w-[32px] h-[32px] bg-gray-300 rounded-full"></div>
              <div className="w-[32px] h-[32px] bg-gray-300 rounded-full"></div>
            </div>
          </div>

          {/* Column 2 - Contact */}
          <div>
            <p className="font-['Volkhov:Bold',sans-serif] text-[14px] text-black mb-[16px]">
              Contact Us
            </p>
            <div className="flex flex-col gap-[8px]">
              <a href="mailto:info@grantexpedition.com" className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 hover:text-[#97756e]">
                info@grantexpedition.com
              </a>
              <a href="tel:+255766437358" className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 hover:text-[#97756e]">
                +255 766 437 358
              </a>
              <p className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600">
                Arusha, Tanzania
              </p>
            </div>
          </div>

          {/* Column 3 - Navigation */}
          <div>
            <p className="font-['Volkhov:Bold',sans-serif] text-[14px] text-black mb-[16px]">
              Home
            </p>
            <div className="flex flex-col gap-[8px]">
              <p className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 cursor-pointer hover:text-[#97756e]" onClick={() => onNavigate('/tours')}>
                Tours
              </p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 cursor-pointer hover:text-[#97756e]">
                Blog
              </p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 cursor-pointer hover:text-[#97756e]" onClick={() => onNavigate('/contact')}>
                Contact
              </p>
            </div>
          </div>

          {/* Column 4 - Legal */}
          <div>
            <p className="font-['Volkhov:Bold',sans-serif] text-[14px] text-black mb-[16px]">
              FAQ
            </p>
            <div className="flex flex-col gap-[8px]">
              <p className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 cursor-pointer hover:text-[#97756e]">
                Newsletter
              </p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 cursor-pointer hover:text-[#97756e]">
                Privacy Policy
              </p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[12px] text-gray-600 cursor-pointer hover:text-[#97756e]">
                Terms & Conditions
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveTourScreenNew() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  const categories = [
    { image: imgImage, title: "Cultural & Community Tours" },
    { image: imgImage1, title: "Birding Safaris" },
    { image: imgImage3, title: "Great Migration Safaris" },
    { image: imgImage4, title: "Mountain Trekking & Climbing" },
    { image: imgImage5, title: "Wildlife Safaris" },
    { image: imgImage6, title: "Beach Holidays" },
    { image: imgTourCard6, title: "Tailor-Made & Luxury Safaris" },
  ];

  const tours = [
    {
      image: imgTourCard,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
    {
      image: imgTourCard7,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
    {
      image: imgTourCard5,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
    {
      image: imgTourCard8,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
    {
      image: imgTourCard9,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
    {
      image: imgTourCard10,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
    {
      image: imgTourCard11,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
    {
      image: imgTourCard12,
      title: "Taste Of Tanzania",
      description: "5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.",
    },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <SharedHeader />

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-[80px] py-[60px]">
        {/* Title Section */}
        <div className="text-center mb-[40px]">
          <h1 className="font-['Volkhov:Regular',sans-serif] text-[48px] text-[#97756e] mb-[16px]">
            Our Tour Packages
          </h1>
          <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-black max-w-[700px] mx-auto leading-relaxed">
            Experience safaris designed by those who call Tanzania home—crafted with care, cultural insight, and a passion for sharing the country's untamed beauty.
          </p>
        </div>

        {/* Category Circles */}
        <div className="flex justify-center gap-[40px] mb-[40px]">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              image={category.image}
              title={category.title}
            />
          ))}
        </div>

        {/* Filter Button */}
        <div className="flex justify-center mb-[60px]">
          <button className="bg-[#97756e] text-white px-[32px] py-[12px] rounded-[30px] font-['Volkhov:Regular',sans-serif] text-[16px] hover:bg-[#8a6961] transition-colors">
            Filter Tours
          </button>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid grid-cols-4 gap-[24px]">
          {tours.map((tour, index) => (
            <TourCard
              key={index}
              image={tour.image}
              title={tour.title}
              description={tour.description}
              onBookNow={handleBookNow}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}