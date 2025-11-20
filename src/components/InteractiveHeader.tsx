import { useNavigate } from 'react-router-dom';
import imgImage2 from "figma:asset/bf8bc585f22ec4b78c4dce94735ae537b827d118.png";

interface InteractiveHeaderProps {
  activePage?: 'home' | 'about' | 'tours' | 'contact' | 'book';
}

export default function InteractiveHeader({ activePage = 'home' }: InteractiveHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="relative w-full h-full pointer-events-auto">
        {/* Logo */}
        <div 
          className="absolute h-[49px] left-[33px] top-[19px] w-[61px] cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img 
            alt="Grant Expedition Logo" 
            className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" 
            src={imgImage2} 
          />
        </div>

        {/* Navigation */}
        <div className="absolute content-stretch flex gap-[82px] items-center left-[406px] top-[19px]">
          <p 
            className={`font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic text-[16px] cursor-pointer hover:opacity-80 transition-opacity ${
              activePage === 'home' ? 'text-[#fee373]' : 'text-white'
            }`}
            onClick={() => navigate('/')}
          >
            Home
          </p>
          <p 
            className={`font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic text-[16px] cursor-pointer hover:opacity-80 transition-opacity ${
              activePage === 'about' ? 'text-[#fee373]' : 'text-white'
            }`}
            onClick={() => navigate('/about')}
          >
            About Us
          </p>
          <p 
            className={`font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic text-[16px] cursor-pointer hover:opacity-80 transition-opacity ${
              activePage === 'tours' ? 'text-[#fee373]' : 'text-white'
            }`}
            onClick={() => navigate('/tours')}
          >
            Tours
          </p>
          <p 
            className={`font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic text-[16px] cursor-pointer hover:opacity-80 transition-opacity ${
              activePage === 'contact' ? 'text-[#fee373]' : 'text-white'
            }`}
            onClick={() => navigate('/contact')}
          >
            Contact
          </p>
          <p 
            className={`font-['Inter:Light',sans-serif] font-light leading-[normal] not-italic text-[16px] cursor-pointer hover:opacity-80 transition-opacity ${
              activePage === 'book' ? 'text-[#fee373]' : 'text-white'
            }`}
            onClick={() => navigate('/book')}
          >
            Book Now
          </p>
        </div>
      </div>
    </div>
  );
}
