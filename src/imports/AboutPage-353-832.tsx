import svgPaths from "./svg-8t9xddy955";
import imgImage2 from "figma:asset/bf8bc585f22ec4b78c4dce94735ae537b827d118.png";
import imgPhoto1 from "figma:asset/de5863810f356ad74c5a8fcf54e053bd0ad1ffad.png";
import imgPhoto7 from "figma:asset/f9ff39f96890edbf2b788465061bd59b21972ad6.png";
import imgPhoto3 from "figma:asset/5ffc91fa1e1961cc297cba5d1553c845d144986f.png";
import imgWorldMapPng285 from "figma:asset/d4f4995237c462a1c541b7a812220d9a0ad0c7ce.png";
import imgFrame7553 from "figma:asset/823ebcc0f4928705b9ac19339c4858609b8f8709.png";

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] bg-[#fee373] h-[2px] ml-px mt-[22.5px] w-[49px]" />
      <p className="[grid-area:1_/_1] font-['Volkhov:Regular',sans-serif] h-[31px] leading-[normal] ml-0 mt-0 not-italic relative text-[#fee373] text-[16px] w-[55px]">Home</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[10px] items-center justify-center px-0 py-[10px] relative rounded-[40px] shrink-0 w-[131px]">
      <p className="font-['Volkhov:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">Book Now</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[82px] items-center relative shrink-0">
      <Group />
      <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-[94px]">About Us</p>
      <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-[55px]">Tours</p>
      <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-[74px]">Contact</p>
      <Frame6 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[82px] items-center relative shrink-0 w-[835px]">
      <Frame5 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute content-stretch flex gap-[333px] h-[49px] items-start left-[94px] top-[24px] w-[1229px]">
      <div className="h-[49px] relative shrink-0 w-[61px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgImage2} />
      </div>
      <Frame3 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[#97756e] h-[143px] overflow-clip relative shrink-0 w-[1512px]">
      <Frame7 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-start flex flex-wrap gap-[37px] items-start relative shrink-0 w-[449px]">
      <div className="h-[228px] relative rounded-[20px] shrink-0 w-[171px]" data-name="Photo1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto1} />
      </div>
      <div className="h-[228px] relative rounded-[20px] shrink-0 w-[205px]" data-name="Photo7">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto7} />
      </div>
      <div className="h-[232px] relative rounded-[20px] shrink-0 w-[413px]" data-name="Photo3">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto3} />
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[50px] shrink-0 w-[186px]">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-center text-nowrap text-white">
        <p className="leading-[28px] whitespace-pre">Learn More</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[624px]">
      <div className="flex flex-col font-['Volkhov:Bold',sans-serif] h-[142.333px] justify-center leading-[0] not-italic relative shrink-0 text-[48px] text-white w-full">
        <p className="leading-[45px]">About Grant Expedition</p>
      </div>
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] h-[165px] justify-center leading-[32px] not-italic relative shrink-0 text-[20px] text-white tracking-[0.5px] w-[550px]">
        <p className="mb-0">Based in Usa River, Arusha, Grant Expedition designs personalized Tanzania adventures—from Serengeti wildlife to Kilimanjaro climbs and Zanzibar escapes—guided by a passionate local team.</p>
        <p>&nbsp;</p>
      </div>
      <Frame />
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-gradient-to-b from-[#97756e] from-[52.885%] h-[542px] relative shrink-0 to-[#ffffff] w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[542px] items-center justify-center pl-[80px] pr-0 py-0 relative w-full">
          <Frame8 />
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[20px] items-center leading-[0] not-italic pb-0 pt-[30px] px-0 relative shrink-0 text-center w-[630px]" data-name="Heading">
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#97756e] text-[48px] tracking-[-0.96px] w-[min-content]">
        <p className="leading-[1.5]">Our Destinations</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#694c46] text-[18px] w-[529.478px]">
        <p className="leading-[1.5] whitespace-pre-wrap">{`We travel to 5 primary locations on our safaris, but check out our trip customization features to  build your own package!`}</p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[18px] text-center w-[450px]">Home to the Great Migration</p>
    </div>
  );
}

function DestinationCard() {
  return (
    <div className="[grid-area:1_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[32px] text-center tracking-[-0.64px] w-full">Serengeti National Park</p>
      <Component />
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[18px] text-center w-[450px]">UNESCO World Heritage Site</p>
    </div>
  );
}

function DestinationCard1() {
  return (
    <div className="[grid-area:2_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[32px] text-center tracking-[-0.64px] w-full">Ngorongoro Crater</p>
      <Component1 />
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[18px] text-center w-[450px]">A quieter, more intimate safari experience</p>
    </div>
  );
}

function DestinationCard2() {
  return (
    <div className="[grid-area:3_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[32px] text-center tracking-[-0.64px] w-full">Tarangire National Park</p>
      <Component3 />
    </div>
  );
}

function Component4() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[18px] text-center w-[450px]">Spot rare tree-climbing lions</p>
    </div>
  );
}

function DestinationCard3() {
  return (
    <div className="[grid-area:4_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[32px] text-center tracking-[-0.64px] w-full">Lake Manyara National Park</p>
      <Component4 />
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[18px] text-center w-[450px]">Home to Meru Meru, Tanzania’s second largest mountain</p>
    </div>
  );
}

function DestinationCard4() {
  return (
    <div className="[grid-area:5_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]" data-name="Destination Card">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#97756e] text-[32px] text-center tracking-[-0.64px] w-full">Arusha National Park</p>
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
    <div className="box-border content-stretch flex flex-col gap-[73px] h-[1505px] items-center pb-[120px] pt-[20px] px-[120px] relative shrink-0 w-[1402px]" data-name="Content/image/Destinations">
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
      <p className="basis-0 font-['Volkhov:Regular',sans-serif] grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#694c46] text-[18px] text-center w-full">Our mission is to share Tanzania’s natural beauty and heritage with travelers through responsible tourism.</p>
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
    <div className="box-border content-stretch flex flex-col gap-[30px] h-[682px] items-start pb-[27px] pt-0 px-[20px] relative shrink-0 w-[418px]" data-name="Component 8">
      <CustomerQuote />
      <CustomerQuote1 />
      <CustomerQuote2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[678px] relative rounded-[20px] shrink-0 w-[619px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
        <img alt="" className="absolute h-[125.22%] left-[-59.72%] max-w-none top-[-2.15%] w-[180.3%]" src={imgFrame7553} />
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="basis-0 content-stretch flex gap-[100px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
      <Component2 />
      <Frame2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#97756e] h-[798px] relative shrink-0 w-full">
      <div className="flex flex-row items-end size-full">
        <div className="box-border content-stretch flex gap-[100px] h-[798px] items-end pb-[50px] pl-0 pr-[30px] pt-0 relative w-full">
          <Frame10 />
        </div>
      </div>
    </div>
  );
}

function AutoLayoutVertical() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Auto Layout Vertical">
      <div aria-hidden="true" className="absolute border border-[#694c46] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center leading-[0] p-[32px] relative text-center tracking-[0.5px] w-full">
          <div className="flex flex-col font-['DM_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#97756e] text-[60px] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
            <p className="leading-[76px]">2012</p>
          </div>
          <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center not-italic relative shrink-0 text-[#181e4b] text-[20px] w-full">
            <p className="leading-[32px]">Founding Year</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutoLayoutVertical1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Auto Layout Vertical">
      <div aria-hidden="true" className="absolute border border-[#694c46] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center leading-[0] p-[32px] relative text-center tracking-[0.5px] w-full">
          <div className="flex flex-col font-['DM_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#97756e] text-[60px] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
            <p className="leading-[76px]">1000+</p>
          </div>
          <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center not-italic relative shrink-0 text-[#181e4b] text-[20px] w-full">
            <p className="leading-[32px]">Satisfied Guests</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutoLayoutVertical2() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Auto Layout Vertical">
      <div aria-hidden="true" className="absolute border border-[#694c46] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-center leading-[0] p-[32px] relative text-center tracking-[0.5px] w-full">
          <div className="flex flex-col font-['DM_Sans:Bold',sans-serif] font-bold justify-center relative shrink-0 text-[#97756e] text-[60px] w-full" style={{ fontVariationSettings: "'opsz' 14" }}>
            <p className="leading-[76px]">24/7</p>
          </div>
          <div className="flex flex-col font-['Volkhov:Bold',sans-serif] justify-center not-italic relative shrink-0 text-[#181e4b] text-[20px] w-full">
            <p className="leading-[32px]">Local Support</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AutoLayoutHorizontal() {
  return (
    <div className="basis-0 content-stretch flex gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutVertical />
      <AutoLayoutVertical1 />
      <AutoLayoutVertical2 />
    </div>
  );
}

function AboutPageInfoCards() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[120px] h-[414px] items-center overflow-clip p-[120px] relative shrink-0 w-[1440px]" data-name="About page info cards">
      <AutoLayoutHorizontal />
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
  return <div className="bg-zinc-200 h-[205px] rounded-[100px] shrink-0 w-[231px]" data-name="Image" />;
}

function Copy() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[4px] items-start justify-center not-italic relative shrink-0 text-center w-full" data-name="Copy">
      <p className="leading-[1.5] relative shrink-0 text-[#101010] text-[24px] w-full">Samwel</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#828282] text-[20px] w-full">
        <p className="leading-[1.5]">{`Founder & Entrepreneur`}</p>
      </div>
    </div>
  );
}

function TeamMemberCard() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[231px]" data-name="Team member Card">
      <Image />
      <Copy />
    </div>
  );
}

function Image1() {
  return <div className="bg-zinc-200 h-[205px] rounded-[100px] shrink-0 w-[231px]" data-name="Image" />;
}

function Copy1() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[4px] items-start justify-center not-italic relative shrink-0 text-center w-full" data-name="Copy">
      <p className="leading-[1.5] relative shrink-0 text-[24px] text-black w-full">Anna</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#828282] text-[20px] w-full">
        <p className="leading-[1.5]">Trip Designer</p>
      </div>
    </div>
  );
}

function TeamMemberCard1() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[289px] items-start relative shrink-0 w-[231px]" data-name="Team member Card">
      <Image1 />
      <Copy1 />
    </div>
  );
}

function Image2() {
  return <div className="bg-zinc-200 h-[205px] rounded-[100px] shrink-0 w-[231px]" data-name="Image" />;
}

function Copy2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start justify-center not-italic relative shrink-0 text-center w-full" data-name="Copy">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.5] relative shrink-0 text-[24px] text-black w-full">Joseph</p>
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#828282] text-[20px] w-full">
        <p className="leading-[1.5]">Head Safari Guide</p>
      </div>
    </div>
  );
}

function TeamMemberCard2() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[289px] items-start relative shrink-0 w-[231px]" data-name="Team member Card">
      <Image2 />
      <Copy2 />
    </div>
  );
}

function Image3() {
  return <div className="bg-zinc-200 h-[205px] rounded-[100px] shrink-0 w-[231px]" data-name="Image" />;
}

function Copy3() {
  return (
    <div className="content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[4px] items-start justify-center not-italic relative shrink-0 text-center w-full" data-name="Copy">
      <p className="leading-[1.5] relative shrink-0 text-[24px] text-black w-full">Peter</p>
      <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-[#828282] text-[20px] w-full">
        <p className="leading-[1.5]">Operations Manager</p>
      </div>
    </div>
  );
}

function TeamMemberCard3() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[289px] items-start relative shrink-0 w-[231px]" data-name="Team member Card">
      <Image3 />
      <Copy3 />
    </div>
  );
}

function TeamMembers() {
  return (
    <div className="content-stretch flex gap-[56px] items-center justify-center relative shrink-0 w-full" data-name="Team members">
      <TeamMemberCard />
      <TeamMemberCard1 />
      <TeamMemberCard2 />
      <TeamMemberCard3 />
    </div>
  );
}

function Team() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[20px] h-[687px] items-center pb-[120px] pt-[60px] px-[120px] relative shrink-0 w-[1512px]" data-name="Team">
      <Heading1 />
      <TeamMembers />
    </div>
  );
}

function Items() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] not-italic right-[calc(25%+119px)] text-[16px] top-[48px]" data-name="Items">
      <div className="flex flex-col justify-center relative shrink-0 text-black w-full">
        <p className="leading-[1.5]">Home</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full">
        <p className="leading-[1.5]">Tours</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full">
        <p className="leading-[1.5]">Blog</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#454545] w-full">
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
        <a className="[text-decoration-skip-ink:none] [text-underline-position:from-font] block cursor-pointer decoration-solid font-['Inter:Medium',sans-serif] leading-[1.5] not-italic text-[16px] underline whitespace-pre" href="mailto:info@grantexpedition.com">
          info@grantexpedition.com
        </a>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[0px] w-[min-content]">
        <a className="[text-decoration-skip-ink:none] [text-underline-position:from-font] block cursor-pointer decoration-solid font-['Inter:Medium',sans-serif] leading-[1.5] not-italic text-[16px] underline" href="tel:255766437358">
          +255 766 437 358
        </a>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[16px] w-[min-content]">
        <p className="leading-[1.5]">Arusha, Tanzania</p>
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p132b8500} fill="var(--fill-0, #828282)" id="Icon_2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonsIcon() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[40px]" data-name="Buttons / Icon">
      <Icon />
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3a800a00} fill="var(--fill-0, #828282)" id="Icon_2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonsIcon1() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[40px]" data-name="Buttons / Icon">
      <Icon1 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3b619c00} fill="var(--fill-0, #828282)" id="Icon_2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonsIcon2() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[40px]" data-name="Buttons / Icon">
      <Icon2 />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[8px] size-[24px] top-[8px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p1f140b00} fill="var(--fill-0, #828282)" id="Icon_2" />
        </g>
      </svg>
    </div>
  );
}

function ButtonsIcon3() {
  return (
    <div className="relative rounded-[4px] shrink-0 size-[40px]" data-name="Buttons / Icon">
      <Icon3 />
    </div>
  );
}

function SocialIcons() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-start left-[80px] top-[176px]" data-name="Social Icons">
      <ButtonsIcon />
      <ButtonsIcon1 />
      <ButtonsIcon2 />
      <ButtonsIcon3 />
    </div>
  );
}

function Field() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start px-[16px] py-[12px] relative size-full">
          <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px not-italic relative shrink-0 text-[#828282] text-[16px]">Jane</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[80px] items-start relative shrink-0 w-[295px]" data-name="Input">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[16px] text-black w-full">First name</p>
      <Field />
    </div>
  );
}

function Field1() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start px-[16px] py-[12px] relative size-full">
          <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px not-italic relative shrink-0 text-[#828282] text-[16px]">Smitherton</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[80px] items-start relative shrink-0 w-[297px]" data-name="Input">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[16px] text-black w-full">Last name</p>
      <Field1 />
    </div>
  );
}

function Field2() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start px-[16px] py-[12px] relative size-full">
          <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px not-italic relative shrink-0 text-[#828282] text-[16px]">email@janesfakedomain.net</p>
        </div>
      </div>
    </div>
  );
}

function Input2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[80px] items-start relative shrink-0 w-[626px]" data-name="Input">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[16px] text-black w-full">Email address</p>
      <Field2 />
    </div>
  );
}

function Field3() {
  return (
    <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[8px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="size-full">
        <div className="box-border content-stretch flex gap-[8px] items-start px-[16px] py-[12px] relative size-full">
          <p className="basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[1.5] min-h-px min-w-px not-italic relative shrink-0 text-[#828282] text-[16px]">Enter your question or message</p>
        </div>
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] h-[194px] items-start relative shrink-0 w-[626px]" data-name="Input">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[1.5] not-italic relative shrink-0 text-[16px] text-black w-full">Your message</p>
      <Field3 />
    </div>
  );
}

function Button() {
  return (
    <div className="basis-0 bg-black grow min-h-px min-w-px relative rounded-[8px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[8px] items-center justify-center px-[32px] py-[16px] relative w-full">
          <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-nowrap text-white">
            <p className="leading-[1.5] whitespace-pre">Submit</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="absolute content-start flex flex-wrap gap-[32px] items-start left-[56.53%] right-0 top-[2327px]" data-name="Form">
      <Input />
      <Input1 />
      <Input2 />
      <Input3 />
      <Button />
    </div>
  );
}

function Footer() {
  return (
    <div className="bg-gray-200 h-[264px] overflow-clip relative shrink-0 w-full" data-name="footer">
      <Items />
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
      <Form />
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="About Page">
      <Frame11 />
      <Frame9 />
      <ContentImageDestinations />
      <Frame4 />
      <AboutPageInfoCards />
      <Team />
      <Footer />
    </div>
  );
}