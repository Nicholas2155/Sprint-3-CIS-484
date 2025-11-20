import svgPaths from "./svg-hgyswdi8yz";
import imgImage2 from "figma:asset/bf8bc585f22ec4b78c4dce94735ae537b827d118.png";
import imgLion10872871280Jpg2 from "figma:asset/5bfe621b3684bb1aad284dfadcb49a89631c37b9.png";
import imgPlaceholderImage from "figma:asset/2882f55db0986f66aced00aca6418913ae7f89e9.png";
import imgPlaceholderImage1 from "figma:asset/e54b036d9aebd21ca2abc9003e667681cc1ab93b.png";
import imgAvatar from "figma:asset/5824acacb3b76175bc84084ec18597109498f96d.png";
import imgAvatar1 from "figma:asset/13d1f8e83dbc0f34bfd2aed999007fa6b98dad04.png";
import imgAvatar2 from "figma:asset/3e7e13469f9936fa68f41c17b224a071bea60ef2.png";

function Group() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] bg-[#fee373] h-[2px] ml-px mt-[22.5px] w-[49px]" />
      <p className="[grid-area:1_/_1] font-['Volkhov:Regular',sans-serif] h-[31px] leading-[normal] ml-0 mt-0 not-italic relative text-[#fee373] text-[16px] w-[55px]">Home</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[10px] items-center justify-center px-0 py-[10px] relative rounded-[40px] shrink-0 w-[131px]">
      <p className="font-['Volkhov:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black text-nowrap whitespace-pre">Book Now</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[82px] items-center relative shrink-0">
      <Group />
      <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-[94px]">About Us</p>
      <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-[55px]">Tours</p>
      <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] not-italic relative shrink-0 text-[16px] text-white w-[74px]">Contact</p>
      <Frame2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[82px] items-center relative shrink-0 w-[835px]">
      <Frame1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex gap-[333px] h-[49px] items-start left-[94px] top-[24px] w-[1229px]">
      <div className="h-[49px] relative shrink-0 w-[61px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-contain pointer-events-none size-full" src={imgImage2} />
      </div>
      <Frame />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[#97756e] h-[97px] overflow-clip relative shrink-0 w-[1512px]">
      <Frame3 />
    </div>
  );
}

function PageTitle() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start not-italic relative shrink-0 text-center text-white w-full" data-name="Page Title">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[normal] relative shrink-0 text-[75.6px] w-full">{`Experience Tanzania `}</p>
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[18.9px] w-full">
        <p className="leading-[normal]">{`Discover the beauty of Tanzania through expertly crafted safaris and cultural experiences. `}</p>
      </div>
    </div>
  );
}

function StyleOutlined() {
  return (
    <div className="bg-[#97756e] relative rounded-[50px] shrink-0" data-name="Style=Outlined">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
        <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[20px] text-nowrap text-white tracking-[0.5px] whitespace-pre">Book Now</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Copy() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-center left-1/2 top-[284px] translate-x-[-50%] w-[844px]" data-name="Copy">
      <PageTitle />
      <StyleOutlined />
    </div>
  );
}

function HeaderWithImage() {
  return (
    <div className="bg-[#f7f7f7] h-[781px] overflow-clip relative shrink-0 w-full" data-name="Header with image">
      <div className="absolute h-[762.541px] left-0 rounded-[10px] top-0 w-[1512px]" data-name="lion-1087287_1280.jpg 2">
        <div className="absolute inset-0 opacity-90 overflow-hidden pointer-events-none rounded-[10px]">
          <img alt="" className="absolute h-[157.57%] left-[-9%] max-w-none top-[-8.76%] w-[119.26%]" src={imgLion10872871280Jpg2} />
        </div>
      </div>
      <Copy />
    </div>
  );
}

function Heading() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[20px] h-[203px] items-center leading-[0] mb-[-93px] not-italic pb-0 pt-[30px] px-0 relative shrink-0 text-center w-[1040px]" data-name="Heading">
      <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#97756e] text-[48px] tracking-[-0.96px] w-[min-content]">
        <p className="leading-[1.5]">We Provide You Personalized Tours</p>
      </div>
      <div className="flex flex-col justify-center leading-[1.5] relative shrink-0 text-[#694c46] text-[18px] w-[529.478px]">
        <p className="mb-0">{` Grant Expedition is built on trust, professionalism, and a personal touch. Every trip is designed as if we’re guiding family.`}</p>
        <p>&nbsp;</p>
      </div>
    </div>
  );
}

function TicketSvg() {
  return (
    <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="ticket.svg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
        <g id="ticket.svg">
          <path clipRule="evenodd" d={svgPaths.p16713380} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p33271d80} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.pb5bc280} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p1b68f980} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_4" />
        </g>
      </svg>
    </div>
  );
}

function TicketSvgFill() {
  return (
    <div className="absolute left-0 overflow-clip size-[60px] top-0" data-name="ticket.svg fill">
      <TicketSvg />
    </div>
  );
}

function TicketSvg1() {
  return (
    <div className="absolute left-[135px] overflow-clip size-[60px] top-[145px]" data-name="ticket.svg">
      <TicketSvgFill />
    </div>
  );
}

function HotAirBalloonSvg() {
  return (
    <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="hot-air-balloon.svg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
        <g id="hot-air-balloon.svg">
          <path clipRule="evenodd" d={svgPaths.p161a5800} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1330a700} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p1e7f4100} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p2e733480} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p282dee00} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector_5" />
          <path clipRule="evenodd" d={svgPaths.p19ed0b00} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_6" />
          <path clipRule="evenodd" d={svgPaths.p63f9a00} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_7" />
          <path clipRule="evenodd" d={svgPaths.p222e9700} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_8" />
          <path clipRule="evenodd" d={svgPaths.p3cdc0600} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_9" />
          <path d={svgPaths.p7985800} fill="var(--fill-0, #97756E)" id="Vector_10" />
        </g>
      </svg>
    </div>
  );
}

function HotAirBalloonSvgFill() {
  return (
    <div className="absolute left-0 overflow-clip size-[60px] top-0" data-name="hot-air-balloon.svg fill">
      <HotAirBalloonSvg />
    </div>
  );
}

function HotAirBalloonSvg1() {
  return (
    <div className="absolute left-[465px] overflow-clip size-[60px] top-[145px]" data-name="hot-air-balloon.svg">
      <HotAirBalloonSvgFill />
    </div>
  );
}

function DiamondSvg() {
  return (
    <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="diamond.svg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
        <g id="diamond.svg">
          <path clipRule="evenodd" d={svgPaths.p98d3600} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p1868a700} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_2" />
          <path clipRule="evenodd" d={svgPaths.p1c0ef900} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector_3" />
          <path clipRule="evenodd" d={svgPaths.p351dfc80} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p8bcfcf0} fill="var(--fill-0, white)" fillRule="evenodd" id="Vector_5" />
          <path clipRule="evenodd" d={svgPaths.p399fa1c0} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector_6" />
          <path clipRule="evenodd" d={svgPaths.p258eab00} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector_7" />
          <path clipRule="evenodd" d={svgPaths.p29c35780} fill="var(--fill-0, #FDF0EA)" fillRule="evenodd" id="Vector_8" />
          <path d={svgPaths.p36196200} fill="var(--fill-0, #97756E)" id="Vector_9" />
          <path clipRule="evenodd" d={svgPaths.p64d76f0} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_10" />
          <path clipRule="evenodd" d={svgPaths.p328b82c0} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_11" />
          <path clipRule="evenodd" d={svgPaths.p3ce06780} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_12" />
          <path clipRule="evenodd" d={svgPaths.p20f23400} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_13" />
        </g>
      </svg>
    </div>
  );
}

function DiamondSvgFill() {
  return (
    <div className="absolute left-0 overflow-clip size-[60px] top-0" data-name="diamond.svg fill">
      <DiamondSvg />
    </div>
  );
}

function DiamondSvg1() {
  return (
    <div className="absolute left-[795px] overflow-clip size-[60px] top-[145px]" data-name="diamond.svg">
      <DiamondSvgFill />
    </div>
  );
}

function MedalSvg() {
  return (
    <div className="absolute left-1/2 size-[60px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="medal.svg">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
        <g id="medal.svg">
          <path d={svgPaths.p3532ff00} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p179c0d30} fill="var(--fill-0, #FDF0EA)" id="Vector_2" />
          <path d={svgPaths.pc070200} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p22df5df0} fill="var(--fill-0, #97756E)" id="Vector_4" />
          <path clipRule="evenodd" d={svgPaths.p2e64ab00} fill="var(--fill-0, #97756E)" fillRule="evenodd" id="Vector_5" />
        </g>
      </svg>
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
    <div className="absolute left-[1125px] overflow-clip size-[60px] top-[145px]" data-name="medal.svg">
      <MedalSvgFill />
    </div>
  );
}

function Section() {
  return (
    <div className="h-[350px] mb-[-93px] relative shrink-0 w-[1298px]" data-name="Section">
      <TicketSvg1 />
      <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[165px] not-italic text-[20px] text-black text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[204px]">
        <p className="leading-[1.5]">Tailored Itineraries</p>
      </div>
      <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[76.25px] justify-center leading-[0] left-[164.76px] not-italic text-[14px] text-black text-center top-[300.13px] translate-x-[-50%] translate-y-[-50%] w-[255.53px]">
        <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
      </div>
      <HotAirBalloonSvg1 />
      <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[495.09px] not-italic text-[20px] text-black text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[204.4px]">
        <p className="leading-[1.5]">Sustainable Travel</p>
      </div>
      <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[76.25px] justify-center leading-[0] left-[495.48px] not-italic text-[14px] text-black text-center top-[300.13px] translate-x-[-50%] translate-y-[-50%] w-[256.95px]">
        <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
      </div>
      <DiamondSvg1 />
      <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[825.09px] not-italic text-[#101010] text-[20px] text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[158.56px]">
        <p className="leading-[1.5]">Secure Booking</p>
      </div>
      <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[48.12px] justify-center leading-[0] left-[825.1px] not-italic text-[14px] text-black text-center top-[300.06px] translate-x-[-50%] translate-y-[-50%] w-[236.54px]">
        <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
      </div>
      <MedalSvg1 />
      <div className="absolute flex flex-col font-['Volkhov:Bold',sans-serif] h-[27px] justify-center leading-[0] left-[1155.1px] not-italic text-[#101010] text-[20px] text-center top-[248.5px] tracking-[-0.4px] translate-x-[-50%] translate-y-[-50%] w-[200.7px]">
        <p className="leading-[1.5]">Secure Booking</p>
      </div>
      <div className="absolute flex flex-col font-['Volkhov:Regular',sans-serif] h-[48.12px] justify-center leading-[0] left-[1155.09px] not-italic text-[14px] text-black text-center top-[300.06px] translate-x-[-50%] translate-y-[-50%] w-[241.18px]">
        <p className="leading-[normal]">Plan confidently with transparent pricing and safety assurance.</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col h-[531px] items-center pb-[93px] pt-0 px-0 relative shrink-0 w-full">
      <Heading />
      <Section />
    </div>
  );
}

function AutoLayoutVertical() {
  return (
    <div className="content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[16px] items-start leading-[32px] not-italic relative shrink-0 text-white" data-name="Auto Layout Vertical">
      <p className="relative shrink-0 text-[28px] w-[612px]">Best burger in town</p>
      <p className="relative shrink-0 text-[20px] tracking-[0.5px] w-[612px]">Founded in 2012 by Samwel, a former safari guide with a deep love for Tanzania’s wild places, Grant Expedition is built on trust, professionalism, and a personal touch. Every trip is designed as if we’re guiding family.</p>
    </div>
  );
}

function StyleOutlined1() {
  return (
    <div className="bg-white relative rounded-[50px] shrink-0" data-name="Style=Outlined">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
        <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-black text-nowrap tracking-[0.5px] whitespace-pre">Learn More</p>
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function AutoLayoutVertical1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Auto Layout Vertical">
      <AutoLayoutVertical />
      <StyleOutlined1 />
    </div>
  );
}

function PlaceholderImage() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Placeholder image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[24px] size-full" src={imgPlaceholderImage} />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] size-full" />
      </div>
    </div>
  );
}

function AutoLayoutHorizontal() {
  return (
    <div className="content-stretch flex gap-[64px] h-[216px] items-start relative shrink-0 w-[1216px]" data-name="Auto Layout Horizontal">
      <AutoLayoutVertical1 />
      <PlaceholderImage />
    </div>
  );
}

function PlaceholderImage1() {
  return (
    <div className="basis-0 grow h-full min-h-px min-w-px relative rounded-[24px] shrink-0" data-name="Placeholder image">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[24px] size-full" src={imgPlaceholderImage1} />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] size-full" />
      </div>
    </div>
  );
}

function AutoLayoutVertical2() {
  return (
    <div className="content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[16px] items-start leading-[32px] not-italic relative shrink-0 text-white" data-name="Auto Layout Vertical">
      <p className="relative shrink-0 text-[28px] w-[612px]">Best burger in town</p>
      <p className="relative shrink-0 text-[20px] tracking-[0.5px] w-[612px]">Welcome to Burger Bliss, where we take your cravings to a whole new level! Our mouthwatering burgers are made from 100% beef and are served on freshly baked buns.</p>
    </div>
  );
}

function StyleOutlined2() {
  return (
    <div className="bg-white relative rounded-[50px] shrink-0" data-name="Style=Outlined">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
        <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[16px] text-black text-nowrap tracking-[0.5px] whitespace-pre">Explore Safaris</p>
      </div>
      <div aria-hidden="true" className="absolute border border-solid border-white inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function AutoLayoutVertical3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Auto Layout Vertical">
      <AutoLayoutVertical2 />
      <StyleOutlined2 />
    </div>
  );
}

function AutoLayoutHorizontal1() {
  return (
    <div className="content-stretch flex gap-[64px] h-[216px] items-start relative shrink-0 w-[1216px]" data-name="Auto Layout Horizontal">
      <PlaceholderImage1 />
      <AutoLayoutVertical3 />
    </div>
  );
}

function DoubleSections() {
  return (
    <div className="bg-[#97756e] h-[584px] relative shrink-0 w-full" data-name="double sections">
      <div className="flex flex-col items-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[54px] h-[584px] items-center pb-[120px] pt-[50px] px-[120px] relative w-full">
          <AutoLayoutHorizontal />
          <AutoLayoutHorizontal1 />
        </div>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="box-border content-stretch flex gap-[10px] h-[164px] items-center justify-center pb-[10px] pt-[37px] px-[10px] relative shrink-0">
      <p className="font-['Volkhov:Bold',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#97756e] text-[48px] text-center text-nowrap whitespace-pre">Traveler’s Experiences</p>
    </div>
  );
}

function Avatar() {
  return (
    <div className="absolute left-[40px] rounded-[100px] size-[100px] top-[-65px]" data-name="Avatar">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100px] size-full" src={imgAvatar} />
    </div>
  );
}

function Star() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="star">
          <path d={svgPaths.p1f285800} fill="var(--fill-0, #FFC107)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Rating() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Rating">
      {[...Array(5).keys()].map((_, i) => (
        <Star key={i} />
      ))}
    </div>
  );
}

function Name() {
  return (
    <div className="content-stretch flex flex-col font-normal gap-[4px] items-start leading-[normal] relative shrink-0 text-[#767e86] text-nowrap whitespace-pre" data-name="Name">
      <p className="font-['Playfair_Display:Regular',sans-serif] relative shrink-0 text-[24px]">John Doe</p>
      <p className="font-['Rubik:Regular',sans-serif] relative shrink-0 text-[18px]">Accountant</p>
    </div>
  );
}

function Client() {
  return (
    <div className="bg-[#f5f6f7] box-border content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[60px] px-[40px] relative rounded-[12px] shrink-0 w-[663px]" data-name="Client">
      <Avatar />
      <p className="font-['Rubik:Regular',sans-serif] font-normal leading-[23px] min-w-full relative shrink-0 text-[#767e86] text-[18px] w-[min-content]">But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.</p>
      <Rating />
      <Name />
    </div>
  );
}

function Avatar1() {
  return (
    <div className="absolute left-[40px] rounded-[100px] size-[100px] top-[-65px]" data-name="Avatar">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100px] size-full" src={imgAvatar1} />
    </div>
  );
}

function Star1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="star">
          <path d={svgPaths.p1f285800} fill="var(--fill-0, #FFC107)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Rating1() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Rating">
      {[...Array(5).keys()].map((_, i) => (
        <Star1 key={i} />
      ))}
    </div>
  );
}

function Name1() {
  return (
    <div className="content-stretch flex flex-col font-normal gap-[4px] items-start leading-[normal] relative shrink-0 text-[#767e86] text-nowrap whitespace-pre" data-name="Name">
      <p className="font-['Playfair_Display:Regular',sans-serif] relative shrink-0 text-[24px]">John Smith</p>
      <p className="font-['Rubik:Regular',sans-serif] relative shrink-0 text-[18px]">Journalist, HWO News</p>
    </div>
  );
}

function Client1() {
  return (
    <div className="bg-[#f5f6f7] box-border content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[60px] px-[40px] relative rounded-[12px] shrink-0 w-[663px]" data-name="Client">
      <Avatar1 />
      <p className="font-['Rubik:Regular',sans-serif] font-normal leading-[23px] min-w-full relative shrink-0 text-[#767e86] text-[18px] w-[min-content]">But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.</p>
      <Rating1 />
      <Name1 />
    </div>
  );
}

function Avatar2() {
  return (
    <div className="absolute left-[40px] rounded-[100px] size-[100px] top-[-65px]" data-name="Avatar">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100px] size-full" src={imgAvatar2} />
    </div>
  );
}

function Star2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="star">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="star">
          <path d={svgPaths.p1f285800} fill="var(--fill-0, #FFC107)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Rating2() {
  return (
    <div className="content-stretch flex gap-[4px] items-start relative shrink-0" data-name="Rating">
      {[...Array(5).keys()].map((_, i) => (
        <Star2 key={i} />
      ))}
    </div>
  );
}

function Name2() {
  return (
    <div className="content-stretch flex flex-col font-normal gap-[4px] items-start leading-[normal] relative shrink-0 text-[#767e86] text-nowrap whitespace-pre" data-name="Name">
      <p className="font-['Playfair_Display:Regular',sans-serif] relative shrink-0 text-[24px]">Tamara Bellis</p>
      <p className="font-['Rubik:Regular',sans-serif] relative shrink-0 text-[18px]">Managing Director, JTH</p>
    </div>
  );
}

function Client2() {
  return (
    <div className="bg-[#f5f6f7] box-border content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[60px] px-[40px] relative rounded-[12px] shrink-0 w-[663px]" data-name="Client">
      <Avatar2 />
      <p className="font-['Rubik:Regular',sans-serif] font-normal leading-[23px] min-w-full relative shrink-0 text-[#767e86] text-[18px] w-[min-content]">But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.</p>
      <Rating2 />
      <Name2 />
    </div>
  );
}

function Content() {
  return (
    <div className="h-[480px] relative shrink-0 w-full" data-name="Content">
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[32px] h-[480px] items-center pl-[47px] pr-0 py-0 relative w-full">
          <Client />
          <Client1 />
          <Client2 />
        </div>
      </div>
    </div>
  );
}

function ChevronDown() {
  return (
    <div className="h-[66px] relative w-[60px]" data-name="chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 66">
        <g id="chevron-down">
          <rect fill="var(--fill-0, black)" height="66" rx="12" width="60" />
          <path d="M20 28L30 38L40 28" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function ChevronDown1() {
  return (
    <div className="h-[66px] relative w-[60px]" data-name="chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 66">
        <g id="chevron-down">
          <rect fill="var(--fill-0, #97756E)" height="66" rx="12" width="60" />
          <path d="M20 28L30 38L40 28" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Arrow() {
  return (
    <div className="content-stretch flex gap-[40px] items-start relative shrink-0" data-name="Arrow">
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "60", "--transform-inner-height": "66" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <ChevronDown />
        </div>
      </div>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "60", "--transform-inner-height": "66" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <ChevronDown1 />
        </div>
      </div>
    </div>
  );
}

function Testimonial() {
  return (
    <div className="box-border content-stretch flex flex-col h-[574px] items-end justify-center overflow-clip pb-[21px] pl-px pr-[182px] pt-0 relative shrink-0 w-[1499px]" data-name="Testimonial">
      <Content />
      <Arrow />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col h-[759px] items-center relative shrink-0">
      <Frame7 />
      <Testimonial />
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
    <div className="bg-gray-200 h-[264px] overflow-clip relative shrink-0 w-[1512px]" data-name="footer">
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

export default function TourScreen() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="Tour Screen">
      <Frame5 />
      <HeaderWithImage />
      <Frame4 />
      <DoubleSections />
      <Frame6 />
      <Footer />
    </div>
  );
}