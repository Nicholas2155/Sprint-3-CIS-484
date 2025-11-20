import { useNavigate } from 'react-router-dom';
import imgImage2 from "figma:asset/bf8bc585f22ec4b78c4dce94735ae537b827d118.png";

interface NavigationHeaderProps {
  activePage?: 'home' | 'about' | 'tours' | 'contact' | 'book';
  textColor?: 'white' | 'black';
}

function ActivePageIndicator({ label, isActive, onClick }: { label: string; isActive: boolean; onClick: () => void }) {
  if (!isActive) return null;
  
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 cursor-pointer" onClick={onClick}>
      <div className="[grid-area:1_/_1] bg-[#fee373] h-[2px] ml-px mt-[22.5px] w-[49px]" />
      <p className="[grid-area:1_/_1] font-['Volkhov:Regular',sans-serif] h-[31px] leading-[normal] ml-0 mt-0 not-italic relative text-[#fee373] text-[16px]">{label}</p>
    </div>
  );
}

export default function NavigationHeader({ activePage = 'home', textColor = 'white' }: NavigationHeaderProps) {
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
        <div className="absolute content-stretch flex gap-[82px] items-center left-[631px] top-[19px]">
          {/* Home */}
          {activePage === 'home' ? (
            <ActivePageIndicator label="Home" isActive={true} onClick={() => navigate('/')} />
          ) : (
            <p 
              className="font-['Volkhov:Regular',sans-serif] leading-[normal] not-italic text-[16px] text-white cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate('/')}
            >
              Home
            </p>
          )}

          {/* About Us */}
          {activePage === 'about' ? (
            <ActivePageIndicator label="About Us" isActive={true} onClick={() => navigate('/about')} />
          ) : (
            <p 
              className="font-['Volkhov:Regular',sans-serif] leading-[normal] not-italic text-[16px] text-white cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate('/about')}
            >
              About Us
            </p>
          )}

          {/* Tours */}
          {activePage === 'tours' ? (
            <ActivePageIndicator label="Tours" isActive={true} onClick={() => navigate('/tours')} />
          ) : (
            <p 
              className="font-['Volkhov:Regular',sans-serif] leading-[normal] not-italic text-[16px] text-white cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate('/tours')}
            >
              Tours
            </p>
          )}

          {/* Contact */}
          {activePage === 'contact' ? (
            <ActivePageIndicator label="Contact" isActive={true} onClick={() => navigate('/contact')} />
          ) : (
            <p 
              className="font-['Volkhov:Regular',sans-serif] leading-[normal] not-italic text-[16px] text-white cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => navigate('/contact')}
            >
              Contact
            </p>
          )}

          {/* Book Now Button */}
          <div 
            className="bg-white box-border content-stretch flex gap-[10px] items-center justify-center px-0 py-[10px] relative rounded-[40px] shrink-0 w-[131px] cursor-pointer hover:opacity-90 transition-opacity"
            onClick={() => navigate('/book')}
          >
            <p className="font-['Volkhov:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">Book Now</p>
          </div>
        </div>
      </div>
    </div>
  );
}