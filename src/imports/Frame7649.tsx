import svgPaths from "./svg-0ufki2tzdy";
import imgWorldMapPng282 from "figma:asset/d4f4995237c462a1c541b7a812220d9a0ad0c7ce.png";
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

function Heading() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="box-border content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[20px] items-center leading-[0] not-italic pb-0 pt-[30px] px-4 md:px-0 relative shrink-0 text-center w-full" data-name="Heading">
      <div className="flex flex-col justify-center relative shrink-0 text-[#97756e] text-[32px] md:text-[48px] tracking-[-0.96px]">
        <p className="leading-[1.5]">{translate('Our Destinations', currentLanguage)}</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#694c46] text-[16px] md:text-[18px] max-w-[630px] px-4">
        <p className="leading-[1.5]">{translate('We travel to 5 primary locations on our safaris, but check out our trip customization features to  build your own package!', currentLanguage)}</p>
      </div>
    </div>
  );
}

function Component() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[14px] sm:text-[16px] md:text-[18px] text-center max-w-full px-2">{translate('Home to the Great Migration', currentLanguage)}</p>
    </div>
  );
}

function DestinationCard() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="[grid-area:1_/_1] bg-white box-border content-stretch flex flex-col gap-[12px] md:gap-[18px] min-h-[120px] md:h-[149px] items-start px-[16px] md:px-[20px] py-[12px] md:py-[15px] relative rounded-[20px] md:rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.3] md:leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[20px] sm:text-[24px] md:text-[32px] text-center tracking-[-0.64px] w-full">{translate('Serengeti National Park', currentLanguage)}</p>
      <Component />
    </div>
  );
}

function Component1() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[14px] sm:text-[16px] md:text-[18px] text-center max-w-full px-2">{translate('UNESCO World Heritage Site', currentLanguage)}</p>
    </div>
  );
}

function DestinationCard1() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="[grid-area:2_/_1] bg-white box-border content-stretch flex flex-col gap-[12px] md:gap-[18px] min-h-[120px] md:h-[149px] items-start px-[16px] md:px-[20px] py-[12px] md:py-[15px] relative rounded-[20px] md:rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.3] md:leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[20px] sm:text-[24px] md:text-[32px] text-center tracking-[-0.64px] w-full">{translate('Ngorongoro Crater', currentLanguage)}</p>
      <Component1 />
    </div>
  );
}

function Component2() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[14px] sm:text-[16px] md:text-[18px] text-center max-w-full px-2">{translate('A quieter, more intimate safari experience', currentLanguage)}</p>
    </div>
  );
}

function DestinationCard2() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="[grid-area:3_/_1] bg-white box-border content-stretch flex flex-col gap-[12px] md:gap-[18px] min-h-[120px] md:h-[149px] items-start px-[16px] md:px-[20px] py-[12px] md:py-[15px] relative rounded-[20px] md:rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.3] md:leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[20px] sm:text-[24px] md:text-[32px] text-center tracking-[-0.64px] w-full">{translate('Tarangire National Park', currentLanguage)}</p>
      <Component2 />
    </div>
  );
}

function Component3() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[14px] sm:text-[16px] md:text-[18px] text-center max-w-full px-2">{translate('Spot rare tree-climbing lions', currentLanguage)}</p>
    </div>
  );
}

function DestinationCard3() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="[grid-area:4_/_1] bg-white box-border content-stretch flex flex-col gap-[12px] md:gap-[18px] min-h-[120px] md:h-[149px] items-start px-[16px] md:px-[20px] py-[12px] md:py-[15px] relative rounded-[20px] md:rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.3] md:leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[20px] sm:text-[24px] md:text-[32px] text-center tracking-[-0.64px] w-full">{translate('Lake Manyara National Park', currentLanguage)}</p>
      <Component3 />
    </div>
  );
}

function Component4() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[14px] sm:text-[16px] md:text-[18px] text-center max-w-full px-2">{translate('Home to Meru Meru, Tanzania\'s second largest mountain', currentLanguage)}</p>
    </div>
  );
}

function DestinationCard4() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="[grid-area:5_/_1] bg-white box-border content-stretch flex flex-col gap-[12px] md:gap-[18px] min-h-[120px] md:h-[149px] items-start px-[16px] md:px-[20px] py-[12px] md:py-[15px] relative rounded-[20px] md:rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-full" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.3] md:leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[20px] sm:text-[24px] md:text-[32px] text-center tracking-[-0.64px] w-full">{translate('Arusha National Park', currentLanguage)}</p>
      <Component4 />
    </div>
  );
}

function DestinationCard5() {
  return (
    <div className="gap-[16px] md:gap-[26px] grid grid-cols-1 auto-rows-auto relative shrink-0 w-full max-w-[515px]" data-name="Destination Card">
      <DestinationCard />
      <DestinationCard1 />
      <DestinationCard2 />
      <DestinationCard3 />
      <DestinationCard4 />
    </div>
  );
}

function ContentImageDestinations() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[40px] md:gap-[73px] items-start pb-[60px] md:pb-[120px] px-4 md:px-0 md:ml-[-100px] pt-[20px] relative shrink-0 w-full md:w-auto" data-name="Content/image/Destinations">
      <DestinationCard5 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="box-border content-stretch flex flex-col md:flex-row items-center md:items-start justify-start px-4 md:px-0 md:pl-8 py-0 relative shrink-0 w-full overflow-hidden">
      <div className="hidden md:block h-[1335px] mr-[-23px] opacity-60 relative shrink-0 w-[886px] ml-[-250px]" data-name="world_map_PNG28 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgWorldMapPng282} />
      </div>
      <div className="hidden md:block absolute left-[476px] size-[23px] top-[910px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 23">
          <g id="Ellipse 24">
            <circle cx="11.5" cy="11.5" fill="#97756E" r="11.5" />
            <circle cx="11.5" cy="11.5" fill="#97756E" r="11.5" />
          </g>
        </svg>
      </div>
      <ContentImageDestinations />
    </div>
  );
}

function HotAirBalloonSvg() {
  return (
    <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="hot-air-balloon.svg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
        <g id="hot-air-balloon.svg">
          <path clipRule="evenodd" d={svgPaths.p161a5800} fill="#FDF0EA" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1330a700} fill="white" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p1e7f4100} fill="#FDF0EA" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p2e733480} fill="white" fillRule="evenodd" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p282dee00} fill="#FDF0EA" fillRule="evenodd" id="Vector_5" />
          <path clipRule="evenodd" d={svgPaths.p19ed0b00} fill="white" fillRule="evenodd" id="Vector_6" />
          <path clipRule="evenodd" d={svgPaths.p63f9a00} fill="#97756E" fillRule="evenodd" id="Vector_7" />
          <path clipRule="evenodd" d={svgPaths.p222e9700} fill="#97756E" fillRule="evenodd" id="Vector_8" />
          <path clipRule="evenodd" d={svgPaths.p3cdc0600} fill="#97756E" fillRule="evenodd" id="Vector_9" />
          <path d={svgPaths.p7985800} fill="#97756E" id="Vector_10" />
        </g>
      </svg>
    </div>
  );
}

function HotAirBalloonSvgFill() {
  return (
    <div className="absolute bottom-0 left-[-0.19%] overflow-clip right-[0.19%] top-0" data-name="hot-air-balloon.svg fill">
      <HotAirBalloonSvg />
    </div>
  );
}

function MedalSvg() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="medal.svg">
      <div className="absolute inset-[52.91%_35.39%_6.14%_35.52%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 25">
          <path d={svgPaths.pb87ed00} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[6.38%_20.84%_35.44%_20.97%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
          <path d={svgPaths.p2d7d2880} fill="#FDF0EA" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[19.93%_34.92%_51.63%_35.47%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <path d={svgPaths.p1bd863f0} fill="white" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[41.68%_75.76%_54.15%_20.07%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3 3">
          <path d={svgPaths.p30bb6c80} fill="#97756E" id="Vector" />
        </svg>
      </div>
      <div className="absolute inset-[4.6%_18.4%_3.67%_19.2%]" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 38 56">
          <path clipRule="evenodd" d={svgPaths.p18411f00} fill="#97756E" fillRule="evenodd" id="Vector" />
        </svg>
      </div>
      <HotAirBalloonSvgFill />
    </div>
  );
}

function MedalSvgFill() {
  return (
    <div className="absolute left-0 overflow-clip size-[60px] top-0" data-name="medal.svg fill">
      <MedalSvg />
    </div>
  );
}

function MedalSvg1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[60px]" data-name="medal.svg">
      <MedalSvgFill />
    </div>
  );
}

function Frame() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[22px] items-center p-[20px] relative rounded-[20px] shrink-0 w-full sm:w-[241.18px]">
      <MedalSvg1 />
      <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] md:text-[20px] text-black text-center tracking-[-0.4px] w-full">
        <p className="leading-[1.5]">{translate('Tailored Itinieraries', currentLanguage)}</p>
      </div>
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center w-full">
        <p className="leading-[normal]">{translate('Plan confidently with transparent pricing and safety assurance.', currentLanguage)}</p>
      </div>
    </div>
  );
}

function DiamondSvg() {
  return (
    <div className="relative shrink-0 size-[60px]" data-name="diamond.svg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
        <g id="diamond.svg">
          <path clipRule="evenodd" d={svgPaths.p98d3600} fill="#F0F5F1" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1868a700} fill="white" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p1c0ef900} fill="#F0F5F1" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p351dfc80} fill="white" fillRule="evenodd" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p8bcfcf0} fill="white" fillRule="evenodd" id="Vector_5" />
          <path clipRule="evenodd" d={svgPaths.p399fa1c0} fill="#F0F5F1" fillRule="evenodd" id="Vector_6" />
          <path clipRule="evenodd" d={svgPaths.p258eab00} fill="#F0F5F1" fillRule="evenodd" id="Vector_7" />
          <path clipRule="evenodd" d={svgPaths.p29c35780} fill="#F0F5F1" fillRule="evenodd" id="Vector_8" />
          <path d={svgPaths.p36196200} fill="#694C46" id="Vector_9" />
          <path clipRule="evenodd" d={svgPaths.p64d76f0} fill="#97756E" fillRule="evenodd" id="Vector_10" />
          <path clipRule="evenodd" d={svgPaths.p328b82c0} fill="#694C46" fillRule="evenodd" id="Vector_11" />
          <path clipRule="evenodd" d={svgPaths.p3ce06780} fill="#694C46" fillRule="evenodd" id="Vector_12" />
          <path clipRule="evenodd" d={svgPaths.p20f23400} fill="#694C46" fillRule="evenodd" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[22px] items-center p-[20px] relative rounded-[20px] shrink-0 w-full sm:w-[241.18px]">
      <DiamondSvg />
      <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] md:text-[20px] text-black text-center tracking-[-0.4px] w-full">
        <p className="leading-[1.5]">{translate('Sustainable Travel', currentLanguage)}</p>
      </div>
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center w-full">
        <p className="leading-[normal]">{translate('Plan confidently with transparent pricing and safety assurance.', currentLanguage)}</p>
      </div>
    </div>
  );
}

function TicketSvg() {
  return (
    <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="ticket.svg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
        <g id="ticket.svg">
          <path clipRule="evenodd" d={svgPaths.p16713380} fill="#FDF0EA" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p33271d80} fill="white" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.pb5bc280} fill="#97756E" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p1b68f980} fill="#97756E" fillRule="evenodd" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function TicketSvgFill() {
  return (
    <div className="overflow-clip relative shrink-0 size-[60px]" data-name="ticket.svg fill">
      <TicketSvg />
    </div>
  );
}

function Frame3() {
  const { currentLanguage } = useTranslation();
  
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[22px] items-center p-[20px] relative rounded-[20px] shrink-0 w-full sm:w-[241.18px]">
      <TicketSvgFill />
      <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] md:text-[20px] text-black text-center tracking-[-0.4px] w-full">
        <p className="leading-[1.5]">{translate('Secure Booking', currentLanguage)}</p>
      </div>
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-black text-center w-full">
        <p className="leading-[normal]">{translate('Plan confidently with transparent pricing and safety assurance.', currentLanguage)}</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="basis-0 content-stretch flex flex-col sm:flex-row gap-[32px] sm:gap-[64px] lg:gap-[132px] grow items-center justify-center min-h-px min-w-px relative shrink-0 w-full">
      <Frame />
      <Frame1 />
      <Frame3 />
    </div>
  );
}

function AboutUs() {
  return (
    <div className="bg-gradient-to-b box-border content-start flex flex-wrap from-[#97756e] from-[45.673%] gap-[42px] min-h-[400px] md:h-[556px] items-start overflow-clip pb-[55px] px-[20px] sm:px-[40px] md:pl-[66px] md:pr-[70px] pt-[68px] relative shrink-0 to-[#ffffff] w-full max-w-[1512px]" data-name="About Us">
      <Frame4 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-px items-center relative shrink-0 w-full max-w-[1512px] mx-auto overflow-hidden">
      <Heading />
      <Frame2 />
      <AboutUs />
    </div>
  );
}

export default function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-px items-center relative size-full">
      <Frame5 />
    </div>
  );
}