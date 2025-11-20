import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import svgPaths from "../imports/svg-on73za4qlp";
import svgPathsAbout from "../imports/svg-jrwsjdengt";
import imgLion from "figma:asset/5bfe621b3684bb1aad284dfadcb49a89631c37b9.png";
import imgWorldMap from "figma:asset/d4f4995237c462a1c541b7a812220d9a0ad0c7ce.png";
import MedalSvg1 from "../imports/MedalSvg";
import Frame6 from "../imports/Frame7649";
import ResponsiveFooter from "./ResponsiveFooter";
import GoogleReviews from "./GoogleReviews";
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

export default function ToursPageNew() {
  const navigate = useNavigate();
  const { currentLanguage } = useTranslation();

  const destinations = [
    {
      title: "Serengeti National Park",
      description: "Home to the Great Migration",
    },
    {
      title: "Ngorongoro Crater",
      description: "UNESCO World Heritage Site",
    },
    {
      title: "Tarangire National Park",
      description: "A quieter, more intimate safari experience",
    },
    {
      title: "Lake Manyara National Park",
      description: "Spot rare tree-climbing lions",
    },
    {
      title: "Arusha National Park",
      description: "Home to Meru Meru, Tanzania's second largest mountain",
    },
  ];

  return (
    <div className="bg-white min-h-screen w-full flex flex-col">
      <SharedHeader />

      {/* Hero Section */}
      <div className="bg-[#f7f7f7] h-[781px] overflow-hidden relative">
        <div className="absolute inset-0 opacity-90 rounded-[10px] overflow-hidden">
          <img 
            alt="Lions in Tanzania" 
            className="w-full h-full object-cover"
            src={imgLion}
          />
        </div>

        {/* Hero Content */}
        <div className="absolute left-1/2 top-[50%] translate-x-[-50%] translate-y-[-50%] w-full max-w-[844px] px-4">
          <div className="flex flex-col gap-[40px] items-center text-center text-white">
            {/* Title */}
            <div className="flex flex-col gap-[16px]">
              <p className="font-['Volkhov:Bold',sans-serif] text-[32px] sm:text-[48px] md:text-[60px] lg:text-[75.6px] leading-[1.2]">
                {translate('Experience Tanzania', currentLanguage)}
              </p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[14px] sm:text-[16px] md:text-[18.9px] leading-[normal] px-4">
                {translate('Discover the beauty of Tanzania through expertly crafted safaris and cultural experiences.', currentLanguage)}
              </p>
            </div>

            {/* Book Now Button */}
            <button
              onClick={() => navigate('/book')}
              className="bg-[#97756e] px-[20px] py-[12px] rounded-[50px] border border-[#97756e] hover:bg-[#8a6961] transition-colors cursor-pointer"
            >
              <p className="font-['Volkhov:Regular',sans-serif] text-[18px] sm:text-[20px] text-white tracking-[0.5px] leading-[24px]">
                {translate('Book Now', currentLanguage)}
              </p>
            </button>
          </div>
        </div>
      </div>

      {/* Our Destinations, Services, and Footer */}
      <Frame6 />
      
      {/* Google Reviews Section */}
      <GoogleReviews />
      
      {/* Footer at the bottom */}
      <ResponsiveFooter className="bg-gray-200 relative overflow-hidden w-full" />
    </div>
  );
}