import { useNavigate } from 'react-router-dom';
import NavigationHeader from './NavigationHeader';
import svgPaths from "../imports/svg-vr1cb6eo8l";
import imgPhoto42 from "figma:asset/0554616567fa22c452e185876bd27880e49a2a01.png";
import imgWorldMapPng285 from "figma:asset/d4f4995237c462a1c541b7a812220d9a0ad0c7ce.png";
import imgFrame7553 from "figma:asset/823ebcc0f4928705b9ac19339c4858609b8f8709.png";
import imgImage from "figma:asset/65d68f724f70b8f021d5f479cd5eb6004696c267.png";
import imgImage1 from "figma:asset/2cedbceb2c4761b8b7b8eea02e4cc436be8c7665.png";
import imgImage3 from "figma:asset/4d2730773799ce135443224594fe67ab1dfbc744.png";
import imgImage4 from "figma:asset/9a0154895809409582149187c740a95165677d36.png";

function Frame1() {
  return (
    <div className="bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[50px] shrink-0 w-[186px] cursor-pointer hover:bg-[#8a6961] transition-colors">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-nowrap text-white">
        <p className="leading-[28px] whitespace-pre">More About Us</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[587px]">
      <div className="flex flex-col font-['Volkhov:Bold',sans-serif] h-[142.333px] justify-center leading-[0] not-italic relative shrink-0 text-[48px] text-white w-full">
        <p className="leading-[45px]">About Grant Expedition</p>
      </div>
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] h-[139px] justify-center leading-[32px] not-italic relative shrink-0 text-[20px] text-white tracking-[0.5px] w-[550px]">
        <p className="mb-0">Grant Expedition is built on trust, professionalism, and a personal touch. Every trip is designed as if we're guiding family.</p>
        <p>&nbsp;</p>
      </div>
      <Frame1 />
    </div>
  );
}

function AboutUs() {
  return (
    <div className="bg-gradient-to-b from-[#97756e] from-[3.365%] h-[623px] relative shrink-0 to-[#ffffff] w-full" data-name="About Us">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-start flex flex-wrap gap-[42px] h-[623px] items-start pl-[66px] pr-[70px] py-[68px] relative w-full">
          <div className="h-[454px] relative rounded-[63px] shrink-0 w-[590px]" data-name="Photo4 2">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[63px] size-full" src={imgPhoto42} />
          </div>
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[20px] items-center leading-[0] not-italic pb-0 pt-[30px] px-0 relative shrink-0 text-[#1a202c] text-center w-[630px]" data-name="Heading">
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[48px] tracking-[-0.96px] w-[min-content]">
        <p className="leading-[1.5]">Our Destinations</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[18px] w-[529.478px]">
        <p className="leading-[1.5] whitespace-pre-wrap">{`We travel to 5 primary locations on our safaris, but check out our trip customization features to  build your own package!`}</p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#5e6282] text-[18px] text-center w-[450px]">Home to the Great Migration</p>
    </div>
  );
}

function DestinationCard() {
  return (
    <div className="[grid-area:1_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#1a202c] text-[32px] text-center tracking-[-0.64px] w-full">Serengeti National Park</p>
      <Component />
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#5e6282] text-[18px] text-center w-[450px]">UNESCO World Heritage Site</p>
    </div>
  );
}

function DestinationCard1() {
  return (
    <div className="[grid-area:2_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#1a202c] text-[32px] text-center tracking-[-0.64px] w-full">Ngorongoro Crater</p>
      <Component1 />
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#5e6282] text-[18px] text-center w-[450px]">A quieter, more intimate safari experience</p>
    </div>
  );
}

function DestinationCard2() {
  return (
    <div className="[grid-area:3_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#1a202c] text-[32px] text-center tracking-[-0.64px] w-full">Tarangire National Park</p>
      <Component3 />
    </div>
  );
}

function Component4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#5e6282] text-[18px] text-center w-[450px]">Spot rare tree-climbing lions</p>
    </div>
  );
}

function DestinationCard3() {
  return (
    <div className="[grid-area:4_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#1a202c] text-[32px] text-center tracking-[-0.64px] w-full">Lake Manyara National Park</p>
      <Component4 />
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#5e6282] text-[18px] text-center w-[450px]">Home to Meru Meru, Tanzania's second largest mountain</p>
    </div>
  );
}

function DestinationCard4() {
  return (
    <div className="[grid-area:5_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#1a202c] text-[32px] text-center tracking-[-0.64px] w-full">Arusha National Park</p>
      <Component5 />
    </div>
  );
}

function DestinationCard5() {
  return (
    <div className="gap-[26px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[repeat(5,_minmax(0px,_1fr))] h-[963px] relative shrink-0 w-full" data-name="Destination Card">
      <div className="[grid-area:1_/_1] h-[963px] opacity-60 relative shrink-0 w-[854.25px]" data-name="world_map_PNG28 5">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[115.06%] left-[-111.44%] max-w-none top-[-1.81%] w-[288.68%]" src={imgWorldMapPng285} />
        </div>
      </div>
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
    <div className="box-border content-stretch flex flex-col gap-[73px] h-[1373px] items-center pb-[120px] pt-[20px] px-[120px] relative shrink-0 w-[1402px]" data-name="Content/image/Destinations">
      <Heading />
      <DestinationCard5 />
    </div>
  );
}

function Component6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Volkhov:Regular',sans-serif] h-[78px] leading-[normal] not-italic relative shrink-0 text-[#694c46] text-[18px] text-center w-full">Grant Expedition is a locally owned tour company based in Arusha, Tanzania.</p>
    </div>
  );
}

function CustomerQuote() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[30px] shrink-0 w-full" data-name="Customer Quote">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
          <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#694c46] text-[32px] text-center tracking-[-0.64px] w-full">Who We Are</p>
          <Component6 />
        </div>
      </div>
    </div>
  );
}

function Component7() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Volkhov:Regular',sans-serif] h-[78px] leading-[normal] not-italic relative shrink-0 text-[#694c46] text-[18px] text-center w-full">We organize tailor-made safaris, mountain treks, and beach holidays across Tanzania.</p>
    </div>
  );
}

function CustomerQuote1() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[30px] shrink-0 w-full" data-name="Customer Quote">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
          <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#694c46] text-[32px] text-center tracking-[-0.64px] w-full">What We Do</p>
          <Component7 />
        </div>
      </div>
    </div>
  );
}

function Component8() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full" data-name="Component 6">
      <p className="basis-0 font-['Volkhov:Regular',sans-serif] grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#694c46] text-[18px] text-center w-full">Our mission is to share Tanzania's natural beauty and heritage with travelers through responsible tourism.</p>
    </div>
  );
}

function CustomerQuote2() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[30px] shrink-0 w-full" data-name="Customer Quote">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
          <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#694c46] text-[32px] text-center tracking-[-0.64px] w-full">Our Mission</p>
          <Component8 />
        </div>
      </div>
    </div>
  );
}

function Component2() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[30px] h-[650px] items-start pb-[27px] pt-0 px-[20px] relative shrink-0 w-[418px]" data-name="Component 8">
      <CustomerQuote />
      <CustomerQuote1 />
      <CustomerQuote2 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[678px] relative rounded-[20px] shrink-0 w-[619px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
        <img alt="" className="absolute h-[125.22%] left-[-59.72%] max-w-none top-[-2.15%] w-[180.3%]" src={imgFrame7553} />
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#97756e] h-[798px] relative shrink-0 w-full">
      <div className="flex flex-row items-end size-full">
        <div className="box-border content-stretch flex gap-[100px] h-[798px] items-end pb-[50px] pl-[187px] pr-[30px] pt-0 relative w-full">
          <Component2 />
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="box-border content-stretch flex flex-col items-center leading-[0] pb-0 pt-[30px] px-0 relative shrink-0 text-[#101010] text-center w-[630px]" data-name="Heading">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center min-w-full not-italic relative shrink-0 text-[48px] tracking-[-0.96px] w-[min-content]">
        <p className="leading-[1.5]">Our Team</p>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[18px] w-[529.478px]">
        <p className="leading-[1.5]">&nbsp;</p>
      </div>
    </div>
  );
}

function Image() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full" data-name="Image">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[8px]">
        <div className="absolute bg-[#f7f7f7] inset-0 rounded-[8px]" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[8px] size-full" src={imgImage} />
      </div>
    </div>
  );
}

function Copy() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[4px] items-start justify-center not-italic relative shrink-0 text-[#101010] text-center w-full" data-name="Copy">
      <p className="leading-[1.5] relative shrink-0 text-[24px] w-full">Samwel</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[20px] w-full">
        <p className="leading-[1.5]">{`Founder & Entrepreneur`}</p>
      </div>
    </div>
  );
}

function TeamMemberCard() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[349px] items-start relative rounded-[20px] shrink-0 w-[299px]" data-name="Team member Card">
      <Image />
      <Copy />
    </div>
  );
}

function TeamMembers() {
  return (
    <div className="content-stretch flex gap-[56px] items-center justify-center relative shrink-0 w-full" data-name="Team members">
      <TeamMemberCard />
    </div>
  );
}

function Image1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[20px] shrink-0 w-full" data-name="Image">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[20px]">
        <div className="absolute bg-[#f7f7f7] inset-0 rounded-[20px]" />
        <div className="absolute inset-0 overflow-hidden rounded-[20px]">
          <img alt="" className="absolute h-[316.82%] left-[-46.67%] max-w-none top-[-5.73%] w-[216.16%]" src={imgImage1} />
        </div>
      </div>
    </div>
  );
}

function Copy1() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[4px] items-start justify-center not-italic relative shrink-0 text-[#101010] text-center w-full" data-name="Copy">
      <p className="leading-[1.5] relative shrink-0 text-[24px] w-full">Joseph</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[20px] w-full">
        <p className="leading-[1.5]">Head Safari Guide</p>
      </div>
    </div>
  );
}

function TeamMemberCard1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[349px] items-start relative rounded-[20px] shrink-0 w-[299px]" data-name="Team member Card">
      <Image1 />
      <Copy1 />
    </div>
  );
}

function Image2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[20px] shrink-0 w-full" data-name="Image">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[20px]">
        <div className="absolute bg-[#f7f7f7] inset-0 rounded-[20px]" />
        <div className="absolute inset-0 overflow-hidden rounded-[20px]">
          <img alt="" className="absolute h-[211.44%] left-[-12.13%] max-w-none top-[-30.91%] w-[120.23%]" src={imgImage3} />
        </div>
      </div>
    </div>
  );
}

function Copy2() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[4px] items-start justify-center not-italic relative shrink-0 text-[#101010] text-center w-full" data-name="Copy">
      <p className="leading-[1.5] relative shrink-0 text-[24px] w-full">Anna</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[20px] w-full">
        <p className="leading-[1.5]">Trip Designer</p>
      </div>
    </div>
  );
}

function TeamMemberCard2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[349px] items-start relative shrink-0 w-[299px]" data-name="Team member Card">
      <Image2 />
      <Copy2 />
    </div>
  );
}

function Image3() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[20px] shrink-0 w-full" data-name="Image">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[20px]">
        <div className="absolute bg-[#f7f7f7] inset-0 rounded-[20px]" />
        <div className="absolute inset-0 overflow-hidden rounded-[20px]">
          <img alt="" className="absolute h-[175.86%] left-[-1.35%] max-w-none top-[-8.36%] w-full" src={imgImage4} />
        </div>
      </div>
    </div>
  );
}

function Copy3() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[4px] items-start justify-center not-italic relative shrink-0 text-[#101010] text-center w-full" data-name="Copy">
      <p className="leading-[1.5] relative shrink-0 text-[24px] w-full">Peter</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[20px] w-full">
        <p className="leading-[1.5]">Operations Manager</p>
      </div>
    </div>
  );
}

function TeamMemberCard3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[349px] items-start relative shrink-0 w-[299px]" data-name="Team member Card">
      <Image3 />
      <Copy3 />
    </div>
  );
}

function TeamMembers1() {
  return (
    <div className="box-border content-stretch flex gap-[56px] items-center justify-center px-0 py-[20px] relative shrink-0 w-full" data-name="Team members">
      <TeamMemberCard1 />
      <TeamMemberCard2 />
      <TeamMemberCard3 />
    </div>
  );
}

function Team() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[20px] h-[1042px] items-center pb-[120px] pt-[60px] px-[120px] relative shrink-0 w-[1512px]" data-name="Team">
      <Heading1 />
      <TeamMembers />
      <TeamMembers1 />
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
    <div className="bg-gray-200 h-[264px] overflow-clip relative shrink-0 w-full" data-name="footer">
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

export default function InteractiveAboutPageNew() {
  const navigate = useNavigate();

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  const handleClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const text = target.textContent?.trim();

    if (text === 'More About Us') {
      navigate('/book');
    }
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="About Page" onClick={handleClick}>
      {/* Header with gradient background */}
      <div className="bg-[#97756e] h-[98px] overflow-clip relative shrink-0 w-full">
        <NavigationHeader activePage="about" />
      </div>
      
      <AboutUs />
      <ContentImageDestinations />
      <Frame5 />
      <Team />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
