import { useNavigate } from 'react-router-dom';
import NavigationHeader from './NavigationHeader';
import svgPaths from "../imports/svg-3akyrndfl4";
import imgTourCard from "figma:asset/ff0025ea0c12e3a88a41557728fad3f6a7e082c5.png";
import imgTourCard1 from "figma:asset/e54b036d9aebd21ca2abc9003e667681cc1ab93b.png";
import imgTourCard2 from "figma:asset/87f237b2e16905a2ab0976b291fc1c7c44bc9338.png";
import imgTourCard3 from "figma:asset/88da8e749ba2719628d88a7e4595e24cbf7869a4.png";
import imgTourCard4 from "figma:asset/af77a47d4ac69cf98191e786948166554bedb1fe.png";
import imgTourCard5 from "figma:asset/9bef6d4702c54bc3b244eb20b6567ff7ce180324.png";
import imgTourCard6 from "figma:asset/e5ea5692e87042545373b2ad6233d21efcb3cca0.png";
import imgTourCard7 from "figma:asset/643d2b5b4f38d8a04bf0fb56c356a93623cbb72a.png";
import imgTourCard8 from "figma:asset/df2b6d52c510b5307088457ab47ff6bbae4367e7.png";
import imgTourCard9 from "figma:asset/de5863810f356ad74c5a8fcf54e053bd0ad1ffad.png";
import imgTourCard10 from "figma:asset/9e79fdbdf7566ce8a067e9ce2989c12556366f68.png";
import imgTourCard11 from "figma:asset/be5202d13c05478c718a7e99a8e6a72ae4115841.png";

interface TourCardProps {
  title: string;
  image: string;
  onBookNow: () => void;
  onLearnMore?: () => void;
}

function TourCard({ title, image, onBookNow, onLearnMore }: TourCardProps) {
  return (
    <div className="box-border content-stretch flex flex-col gap-[76px] h-[462px] items-start opacity-90 overflow-clip pb-[24px] pt-[35px] px-[20px] relative rounded-[10px] shrink-0 w-[304px]" data-name="tour card">
      <img alt={title} className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={image} />
      <div className="bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[30px] shrink-0 z-10">
        <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-center text-white tracking-[-0.6px]">
          <p className="leading-[1.5]">{title}</p>
        </div>
      </div>
      <div className="h-[100px] shrink-0 w-[224px] z-10" data-name="Car" />
      <div className="content-stretch flex gap-[26px] h-[125px] items-center relative shrink-0 w-[280px] z-10">
        <div className="bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[30px] shrink-0 w-[112px] cursor-pointer hover:bg-[#8a6961] transition-colors" onClick={onBookNow}>
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
          <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap text-white tracking-[-0.48px]">
            <p className="leading-[1.5] whitespace-pre">Book Now</p>
          </div>
        </div>
        <div className="bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[30px] shrink-0 w-[115px] cursor-pointer hover:bg-[#8a6961] transition-colors" onClick={onLearnMore}>
          <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
          <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[16px] text-nowrap text-white tracking-[-0.48px]">
            <p className="leading-[1.5] whitespace-pre">Learn More</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-center left-[228px] top-[93px] w-[1086px]" data-name="Heading">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] min-w-full not-italic relative shrink-0 text-[48px] text-center text-white tracking-[-0.96px] w-[min-content]">
        <p className="leading-[1.5]">Our Tour Packages</p>
      </div>
    </div>
  );
}

function FilterToursButton() {
  return (
    <div className="absolute bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center left-[681px] p-[10px] rounded-[30px] top-[305px] w-[150px] cursor-pointer hover:bg-[#8a6961] transition-colors">
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[30px]" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold justify-center leading-[0] relative shrink-0 text-[20px] text-nowrap text-white tracking-[-0.6px]">
        <p className="leading-[1.5] whitespace-pre">Filter Tours</p>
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
    <div className="absolute bg-gray-200 h-[264px] left-0 overflow-clip top-[2197px] w-full" data-name="footer">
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

export default function InteractiveTourScreen() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book');
  };

  const handleLearnMore = () => {
    console.log('Learn more clicked');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  const tours = [
    { title: "Taste of Tanzania", image: imgTourCard },
    { title: "Wilderness Tanzania", image: imgTourCard1 },
    { title: "Best of Tanzania", image: imgTourCard2 },
    { title: "Highlights of Tanzania", image: imgTourCard3 },
    { title: "Epic Adventure", image: imgTourCard4 },
    { title: "Ndutu Migration Footsteps", image: imgTourCard5 },
    { title: "Wildebeest Mara River", image: imgTourCard6 },
    { title: "Wildebeest Migration", image: imgTourCard7 },
    { title: "Zanzibar Beach", image: imgTourCard8 },
    { title: "Mt. Kilimanjaro Trek", image: imgTourCard9 },
    { title: "Birds of Tanzania", image: imgTourCard10 },
    { title: "Tanzania Culture", image: imgTourCard11 },
  ];

  return (
    <div className="bg-[#97756e] relative min-h-screen w-full" data-name="Section">
      {/* Header */}
      <div className="absolute bg-gradient-to-b from-[rgba(64,64,64,0.8)] h-[98px] left-0 overflow-clip to-75% to-[rgba(33,31,31,0)] top-0 w-full z-50">
        <NavigationHeader activePage="tours" />
      </div>

      {/* Heading */}
      <Heading />

      {/* Description */}
      <div className="absolute font-['Volkhov:Regular',sans-serif] leading-[normal] left-1/2 not-italic text-[20px] text-center text-white top-[183px] translate-x-[-50%] w-[545.737px]">
        <p className="mb-0">Experience safaris designed by those who call Tanzania home—crafted with care, cultural insight, and a passion for sharing the country's untamed beauty.</p>
        <p>&nbsp;</p>
      </div>

      {/* Filter Tours Button */}
      <FilterToursButton />

      {/* Tour Cards Row 1 */}
      <div className="absolute content-stretch flex gap-[54px] items-start left-[67px] top-[441px]">
        {tours.slice(0, 4).map((tour, index) => (
          <TourCard
            key={index}
            title={tour.title}
            image={tour.image}
            onBookNow={handleBookNow}
            onLearnMore={handleLearnMore}
          />
        ))}
      </div>

      {/* Tour Cards Row 2 */}
      <div className="absolute content-stretch flex gap-[54px] items-start left-[67px] top-[1045px]">
        {tours.slice(4, 8).map((tour, index) => (
          <TourCard
            key={index + 4}
            title={tour.title}
            image={tour.image}
            onBookNow={handleBookNow}
            onLearnMore={handleLearnMore}
          />
        ))}
      </div>

      {/* Tour Cards Row 3 */}
      <div className="absolute content-stretch flex gap-[54px] items-start left-[67px] top-[1649px]">
        {tours.slice(8, 12).map((tour, index) => (
          <TourCard
            key={index + 8}
            title={tour.title}
            image={tour.image}
            onBookNow={handleBookNow}
            onLearnMore={handleLearnMore}
          />
        ))}
      </div>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
