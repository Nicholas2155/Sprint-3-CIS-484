import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import svgPaths from "../imports/svg-h3j049qxnr";
import imgLion10872871280Jpg2 from "figma:asset/5bfe621b3684bb1aad284dfadcb49a89631c37b9.png";
import imgPlaceholderImage from "figma:asset/2882f55db0986f66aced00aca6418913ae7f89e9.png";
import imgPlaceholderImage1 from "figma:asset/e54b036d9aebd21ca2abc9003e667681cc1ab93b.png";
import imgShape from "figma:asset/11dbcb982f9ba115c7d5cc790cc48a457815fb67.png";
import { useState } from 'react';

function Dimmer() {
  return (
    <div className="absolute bg-[rgba(0,0,0,0.24)] h-[720px] left-0 top-0 w-full" data-name="Dimmer">
      <div className="absolute bg-gradient-to-b from-[7.203%] from-[rgba(74,96,116,0.8)] h-[98px] left-0 overflow-clip to-75% to-[rgba(33,31,31,0)] top-0 w-full">
        <SharedHeader activePage="home" />
      </div>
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

function StyleOutlined({ onClick }: { onClick?: () => void }) {
  return (
    <div className="bg-[#97756e] relative rounded-[50px] shrink-0 cursor-pointer hover:bg-[#8a6961] transition-colors" data-name="Style=Outlined" onClick={onClick}>
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
        <p className="font-['Volkhov:Regular',sans-serif] leading-[24px] not-italic relative shrink-0 text-[20px] text-nowrap text-white tracking-[0.5px] whitespace-pre">Book Now</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-0 pointer-events-none rounded-[50px]" />
    </div>
  );
}

function Copy({ onBookNow }: { onBookNow: () => void }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] items-center left-1/2 top-[284px] translate-x-[-50%] w-[844px]" data-name="Copy">
      <PageTitle />
      <StyleOutlined onClick={onBookNow} />
    </div>
  );
}

function HeaderWithImage({ onBookNow }: { onBookNow: () => void }) {
  return (
    <div className="bg-[#f7f7f7] h-[720px] overflow-clip relative shrink-0 w-full" data-name="Header with image">
      <div className="absolute h-[762.541px] left-0 rounded-[10px] top-0 w-full" data-name="lion-1087287_1280.jpg 2">
        <div className="absolute inset-0 opacity-90 overflow-hidden pointer-events-none rounded-[10px]">
          <img alt="" className="absolute h-[157.57%] left-[-9%] max-w-none top-[-8.76%] w-[119.26%]" src={imgLion10872871280Jpg2} />
        </div>
      </div>
      <Dimmer />
      <Copy onBookNow={onBookNow} />
    </div>
  );
}

function Heading() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[20px] items-center leading-[0] pb-0 pt-[30px] px-0 relative shrink-0 text-[#1a202c] text-center w-full" data-name="Heading">
      <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center min-w-full not-italic relative shrink-0 text-[48px] tracking-[-0.96px] w-[min-content]">
        <p className="leading-[1.5]">We Provide You Personalized Tours</p>
      </div>
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center leading-[1.5] relative shrink-0 text-[18px] w-[529.478px]">
        <p className="mb-0">{` Grant Expedition is built on trust, professionalism, and a personal touch. Every trip is designed as if we're guiding family.`}</p>
        <p>&nbsp;</p>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Volkhov:Regular',sans-serif] h-[78px] leading-[normal] not-italic relative shrink-0 text-[18px] text-center text-white w-[243px]">Plan confidently with transparent pricing and safety assurance.</p>
    </div>
  );
}

function CustomerQuote() {
  return (
    <div className="basis-0 bg-gradient-to-b from-[#97756e] from-[39.904%] grow h-full min-h-px min-w-px relative rounded-[12px] shrink-0 to-[#312624]" data-name="Customer Quote">
      <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
          <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[24px] text-center text-white tracking-[-0.48px] w-full">Tailored Itineraries</p>
          <Component />
        </div>
      </div>
    </div>
  );
}

function Component1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Volkhov:Regular',sans-serif] h-[78px] leading-[normal] not-italic relative shrink-0 text-[18px] text-center text-white w-[243px]">Plan confidently with transparent pricing and safety assurance.</p>
    </div>
  );
}

function CustomerQuote1() {
  return (
    <div className="basis-0 bg-gradient-to-b from-[#97756e] from-[39.904%] grow h-full min-h-px min-w-px relative rounded-[12px] shrink-0 to-[#312624]" data-name="Customer Quote">
      <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
          <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[24px] text-center text-white tracking-[-0.48px] w-full">Sustainable Travel</p>
          <Component1 />
        </div>
      </div>
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full" data-name="Component 6">
      <p className="font-['Volkhov:Regular',sans-serif] h-[78px] leading-[normal] not-italic relative shrink-0 text-[18px] text-center text-white w-[243px]">Plan confidently with transparent pricing and safety assurance.</p>
    </div>
  );
}

function CustomerQuote2() {
  return (
    <div className="basis-0 bg-gradient-to-b from-[#97756e] from-[39.904%] grow h-full min-h-px min-w-px relative rounded-[12px] shrink-0 to-[#312624]" data-name="Customer Quote">
      <div aria-hidden="true" className="absolute border border-[#e6e6e6] border-solid inset-[-0.5px] pointer-events-none rounded-[12.5px]" />
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
          <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[24px] text-center text-white tracking-[-0.48px] w-full">Secure Online Booking</p>
          <Component3 />
        </div>
      </div>
    </div>
  );
}

function Component2() {
  return (
    <div className="basis-0 content-stretch flex gap-[32px] grow items-start min-h-px min-w-px relative shrink-0 w-[1204px]" data-name="Component 8">
      <CustomerQuote />
      <CustomerQuote1 />
      <CustomerQuote2 />
    </div>
  );
}

function AboutTopContent() {
  return (
    <div className="bg-white box-border content-stretch flex flex-col gap-[77px] h-[629px] items-center pb-[120px] pt-[20px] px-[120px] relative rounded-[12px] shrink-0 w-full" data-name="About top content">
      <Heading />
      <Component2 />
    </div>
  );
}

function AutoLayoutVertical() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start leading-[32px] relative shrink-0" data-name="Auto Layout Vertical">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium relative shrink-0 text-[#486284] text-[28px] w-[612px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Best burger in town
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[#8ca2c0] text-[20px] tracking-[0.5px] w-[612px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Welcome to Burger Bliss, where we take your cravings to a whole new level! Our mouthwatering burgers are made from 100% beef and are served on freshly baked buns.
      </p>
    </div>
  );
}

function StyleOutlined1() {
  return (
    <div className="bg-[#97756e] relative rounded-[50px] shrink-0 cursor-pointer hover:bg-[#8a6961] transition-colors" data-name="Style=Outlined">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
        <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Do something
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-0 pointer-events-none rounded-[50px]" />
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
    <div className="content-stretch flex flex-col gap-[16px] items-start leading-[32px] relative shrink-0" data-name="Auto Layout Vertical">
      <p className="font-['DM_Sans:Medium',sans-serif] font-medium relative shrink-0 text-[#486284] text-[28px] w-[612px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Best burger in town
      </p>
      <p className="font-['DM_Sans:Regular',sans-serif] font-normal relative shrink-0 text-[#8ca2c0] text-[20px] tracking-[0.5px] w-[612px]" style={{ fontVariationSettings: "'opsz' 14" }}>
        Welcome to Burger Bliss, where we take your cravings to a whole new level! Our mouthwatering burgers are made from 100% beef and are served on freshly baked buns.
      </p>
    </div>
  );
}

function StyleOutlined2() {
  return (
    <div className="bg-[#97756e] relative rounded-[50px] shrink-0 cursor-pointer hover:bg-[#8a6961] transition-colors" data-name="Style=Outlined">
      <div className="box-border content-stretch flex gap-[10px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[inherit]">
        <p className="font-['DM_Sans:Regular',sans-serif] font-normal leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white tracking-[0.5px] whitespace-pre" style={{ fontVariationSettings: "'opsz' 14" }}>
          Do something
        </p>
      </div>
      <div aria-hidden="true" className="absolute border border-[#97756e] border-solid inset-0 pointer-events-none rounded-[50px]" />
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
    <div className="box-border content-stretch flex flex-col gap-[54px] items-center pb-[120px] pt-[20px] px-[120px] relative shrink-0 w-full" data-name="double sections">
      <AutoLayoutHorizontal />
      <AutoLayoutHorizontal1 />
    </div>
  );
}

function AutoLayoutVertical4() {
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

function AutoLayoutVertical5() {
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

function AutoLayoutVertical6() {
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

function AutoLayoutHorizontal2() {
  return (
    <div className="basis-0 content-stretch flex gap-[24px] grow items-start min-h-px min-w-px relative shrink-0" data-name="Auto Layout Horizontal">
      <AutoLayoutVertical4 />
      <AutoLayoutVertical5 />
      <AutoLayoutVertical6 />
    </div>
  );
}

function AboutPageInfoCards() {
  return (
    <div className="bg-white box-border content-stretch flex gap-[120px] h-[308px] items-center overflow-clip p-[120px] relative shrink-0 w-full" data-name="About page info cards">
      <AutoLayoutHorizontal2 />
    </div>
  );
}

function UserReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      avatar: imgPlaceholderImage,
      name: "Sarah Johnson",
      title: "Wildlife Photographer",
      text: "An absolutely incredible experience! Grant Expedition took us on a journey through Tanzania that exceeded all expectations. The guides were knowledgeable, the wildlife sightings were spectacular, and the entire trip was flawlessly organized. I captured some of the best photos of my career!",
    },
    {
      avatar: imgPlaceholderImage1,
      name: "Michael Chen",
      title: "Travel Blogger",
      text: "From the moment we arrived in Tanzania, Grant Expedition made us feel like family. The personalized safari itinerary was perfect for our group, and we saw the Big Five in their natural habitat. The cultural experiences and interactions with local communities made this trip truly unforgettable.",
    },
    {
      avatar: imgShape,
      name: "Emma Williams",
      title: "Adventure Enthusiast",
      text: "This was my third safari, and by far the best one! Grant Expedition's attention to detail and commitment to sustainable tourism really stood out. Our guide Samuel was exceptional - his passion for wildlife and conservation was infectious. I'm already planning my next trip with them!",
    },
    {
      avatar: imgPlaceholderImage,
      name: "David Martinez",
      title: "Photographer & Filmmaker",
      text: "I've traveled to over 40 countries, and this safari ranks in my top 3 experiences ever. The logistics were seamless, accommodations were fantastic, and seeing the Great Migration in person was absolutely breathtaking. Grant Expedition delivered on every promise and then some.",
    },
    {
      avatar: imgPlaceholderImage1,
      name: "Jennifer Thompson",
      title: "Marketing Executive",
      text: "As a solo female traveler, I felt completely safe and well-cared for throughout my journey. The team went above and beyond to ensure I had an amazing experience. From sunrise game drives to sundowners in the Serengeti, every moment was magical. Highly recommended!",
    },
    {
      avatar: imgShape,
      name: "Robert Anderson",
      title: "Retired Teacher",
      text: "My wife and I celebrated our 30th anniversary with Grant Expedition, and it was the trip of a lifetime. The attention to detail, the knowledge of our guide, and the stunning landscapes of Tanzania created memories we'll cherish forever. Thank you for making our dream safari a reality!",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 2 >= reviews.length ? 0 : prev + 2));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 2 < 0 ? Math.max(0, reviews.length - 2) : prev - 2));
  };

  const visibleReviews = reviews.slice(currentIndex, currentIndex + 2);

  return (
    <div className="relative w-full bg-white" data-name="User Reviews">
      <div className="flex flex-col items-end justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[160px] items-end justify-center pb-[120px] pt-[140px] px-[120px] relative w-full">
          {/* Title Section */}
          <div className="basis-0 content-stretch flex flex-col gap-[32px] grow items-start min-h-px min-w-px relative shrink-0 w-full">
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full">
              <p className="font-['Volkhov:Regular',sans-serif] font-normal leading-[normal] min-w-full relative shrink-0 text-[#1a202c] text-[48px] w-[min-content] text-center font-[Volkhov]">
                Traveler's Experiences
              </p>
              <div className="h-0 relative shrink-0 w-[347px]">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-screen top-[-3px]">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 347 3">
                    <line stroke="#DF6951" strokeWidth="3" x2="347" y1="1.5" y2="1.5" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] leading-[normal] relative shrink-0 text-[rgb(0,0,0)] text-[24px] w-full font-[Volkhov] text-center not-italic font-normal">
              Here's some awesome feedback from our travelers
            </p>
          </div>

          {/* Review Cards */}
          <div className="h-[479px] relative shrink-0 w-full overflow-visible">
            <div className="flex flex-row items-center size-full">
              <div className="box-border content-stretch flex gap-[32px] items-center pl-0 pr-0 py-0 relative w-full overflow-visible">
                {visibleReviews.map((review, index) => (
                  <div
                    key={currentIndex + index}
                    className="bg-[#f5f6f7] box-border content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[60px] px-[40px] relative rounded-[12px] shrink-0 w-[663px] overflow-visible"
                  >
                    {/* Avatar */}
                    <div className="absolute left-[40px] rounded-[100px] size-[100px] top-[-50px]">
                      <img
                        alt={review.name}
                        className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[100px] size-full border-4 border-white"
                        src={review.avatar}
                      />
                    </div>

                    {/* Review Text */}
                    <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#767e86] text-[18px] w-[min-content]">
                      {review.text}
                    </p>

                    {/* Rating */}
                    <div className="content-stretch flex gap-[4px] items-start relative shrink-0">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="relative shrink-0 size-[24px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                            <path
                              d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                              fill="#FFC107"
                            />
                          </svg>
                        </div>
                      ))}
                    </div>

                    {/* Name */}
                    <div className="content-stretch flex flex-col font-normal gap-[4px] items-start leading-[normal] relative shrink-0 text-[#767e86]">
                      <p className="font-['Volkhov:Regular',sans-serif] relative shrink-0 text-[24px] text-[#172432]">
                        {review.name}
                      </p>
                      <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] relative shrink-0 text-[18px]">
                        {review.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <div className="content-stretch flex gap-[40px] items-start relative shrink-0">
            <div
              className="h-[66px] w-[60px] cursor-pointer hover:opacity-80 transition-opacity"
              onClick={handlePrev}
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 66">
                <rect fill="#172432" height="66" rx="12" width="60" />
                <path
                  d="M40 28L30 38L20 28"
                  stroke="white"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  transform="rotate(90 30 33)"
                />
              </svg>
            </div>
            <div
              className="h-[66px] w-[60px] cursor-pointer hover:opacity-80 transition-opacity"
              onClick={handleNext}
            >
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 66">
                <rect fill="#DF6951" height="66" rx="12" width="60" />
                <path
                  d="M40 28L30 38L20 28"
                  stroke="white"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  transform="rotate(270 30 33)"
                />
              </svg>
            </div>
          </div>
        </div>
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

export default function InteractiveHomeScreenNew() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full" data-name="Tour Screen">
      <HeaderWithImage onBookNow={handleBookNow} />
      <AboutTopContent />
      <DoubleSections />
      <AboutPageInfoCards />
      <UserReviews />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}