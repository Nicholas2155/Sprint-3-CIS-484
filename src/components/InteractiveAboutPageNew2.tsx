import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import svgPaths from "../imports/svg-x0v8w3jv84";
import imgPhoto1 from "figma:asset/de5863810f356ad74c5a8fcf54e053bd0ad1ffad.png";
import imgPhoto7 from "figma:asset/f9ff39f96890edbf2b788465061bd59b21972ad6.png";
import imgPhoto3 from "figma:asset/5ffc91fa1e1961cc297cba5d1553c845d144986f.png";
import imgWorldMapPng285 from "figma:asset/d4f4995237c462a1c541b7a812220d9a0ad0c7ce.png";
import imgFrame7553 from "figma:asset/823ebcc0f4928705b9ac19339c4858609b8f8709.png";
import imgImage from "figma:asset/65d68f724f70b8f021d5f479cd5eb6004696c267.png";
import imgImage1 from "figma:asset/2cedbceb2c4761b8b7b8eea02e4cc436be8c7665.png";
import imgImage3 from "figma:asset/4d2730773799ce135443224594fe67ab1dfbc744.png";
import imgImage4 from "figma:asset/9a0154895809409582149187c740a95165677d36.png";

function Header({ onBookNow, onNavigate }: { onBookNow: () => void; onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[#97756e] h-[97px] overflow-clip relative shrink-0 w-[1512px]">
      <div className="absolute content-stretch flex gap-[333px] h-[49px] items-start left-[94px] top-[24px] w-[1229px]">
        {/* Logo */}
        <div className="h-[49px] relative shrink-0 w-[61px] cursor-pointer" onClick={() => onNavigate('/')}>
          <img alt="Grant Expedition Logo" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgImage2} />
        </div>

        {/* Navigation */}
        <div className="content-stretch flex gap-[82px] items-center relative shrink-0 w-[835px]">
          <div className="content-stretch flex gap-[82px] items-center relative shrink-0">
            {/* Home with yellow underline */}
            <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0 cursor-pointer" onClick={() => onNavigate('/')}>
              <div className="[grid-area:1_/_1] bg-[#fee373] h-[2px] ml-px mt-[22.5px] w-[49px]" />
              <p className="[grid-area:1_/_1] font-['Volkhov:Regular',sans-serif] h-[31px] leading-[normal] ml-0 mt-0 text-[#fee373] text-[16px] w-[55px]">Home</p>
            </div>

            {/* About Us */}
            <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] text-[16px] text-white w-[94px] cursor-pointer hover:text-[#fee373] transition-colors" onClick={() => onNavigate('/about')}>About Us</p>

            {/* Tours */}
            <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] text-[16px] text-white w-[55px] cursor-pointer hover:text-[#fee373] transition-colors" onClick={() => onNavigate('/tours')}>Tours</p>

            {/* Contact */}
            <p className="font-['Volkhov:Regular',sans-serif] h-[19px] leading-[normal] text-[16px] text-white w-[74px] cursor-pointer hover:text-[#fee373] transition-colors" onClick={() => onNavigate('/contact')}>Contact</p>

            {/* Book Now Button */}
            <div 
              className="bg-white box-border content-stretch flex gap-[10px] items-center justify-center px-0 py-[10px] relative rounded-[40px] shrink-0 w-[131px] cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={onBookNow}
            >
              <p className="font-['Volkhov:Regular',sans-serif] leading-[normal] text-[20px] text-black text-nowrap whitespace-pre">Book Now</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroSection({ onBookNow, onNavigate }: { onBookNow: () => void; onNavigate: (page: string) => void }) {
  return (
    <div className="bg-gradient-to-b from-[#97756e] from-[52.885%] h-[568px] relative shrink-0 to-[#ffffff] w-full">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex h-[568px] items-center justify-center pl-[80px] pr-0 py-0 relative w-full">
          {/* Photo Gallery */}
          <div className="content-start flex flex-wrap gap-[37px] items-start relative shrink-0 w-[449px]">
            <div className="h-[228px] relative rounded-[20px] shrink-0 w-[171px]">
              <img alt="Safari wildlife" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto1} />
            </div>
            <div className="h-[228px] relative rounded-[20px] shrink-0 w-[205px]">
              <img alt="Safari landscape" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto7} />
            </div>
            <div className="h-[232px] relative rounded-[20px] shrink-0 w-[413px]">
              <img alt="Tanzania scenery" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto3} />
            </div>
          </div>

          {/* Text Content */}
          <div className="content-stretch flex flex-col gap-[2px] items-start relative shrink-0 w-[624px]">
            <div className="flex flex-col font-['Volkhov:Bold',sans-serif] h-[142.333px] justify-center leading-[0] relative shrink-0 text-[48px] text-white w-full">
              <p className="leading-[45px]">About Grant Expedition</p>
            </div>
            <div className="flex flex-col font-['Volkhov:Regular',sans-serif] h-[165px] justify-center leading-[32px] relative shrink-0 text-[20px] text-white tracking-[0.5px] w-[550px]">
              <p className="mb-0">Based in Usa River, Arusha, Grant Expedition designs personalized Tanzania adventures—from Serengeti wildlife to Kilimanjaro climbs and Zanzibar escapes—guided by a passionate local team.</p>
              <p>&nbsp;</p>
            </div>

            {/* Learn More Button */}
            <div className="bg-[#97756e] box-border content-stretch flex gap-[10px] items-center justify-center p-[10px] relative rounded-[50px] shrink-0 w-[186px] cursor-pointer hover:bg-[#8a6961] transition-colors">
              <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center leading-[0] relative shrink-0 text-[20px] text-center text-nowrap text-white">
                <p className="leading-[28px] whitespace-pre">Learn More</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DestinationsSection() {
  const destinations = [
    {
      name: "Serengeti National Park",
      description: "Home to the Great Migration",
    },
    {
      name: "Ngorongoro Crater",
      description: "UNESCO World Heritage Site",
    },
    {
      name: "Tarangire National Park",
      description: "A quieter, more intimate safari experience",
    },
    {
      name: "Lake Manyara National Park",
      description: "Spot rare tree-climbing lions",
    },
    {
      name: "Arusha National Park",
      description: "Home to Meru Meru, Tanzania's second largest mountain",
    },
  ];

  return (
    <div className="box-border content-stretch flex flex-col gap-[73px] h-[1373px] items-center pb-[120px] pt-[20px] px-[120px] relative shrink-0 w-[1402px]">
      {/* Heading */}
      <div className="box-border content-stretch flex flex-col font-['Volkhov:Regular',sans-serif] gap-[20px] items-center leading-[0] pb-0 pt-[30px] px-0 relative shrink-0 text-center w-[630px]">
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#97756e] text-[48px] tracking-[-0.96px] w-[min-content]">
          <p className="leading-[1.5]">Our Destinations</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#694c46] text-[18px] w-[529.478px]">
          <p className="leading-[1.5] whitespace-pre-wrap">{`We travel to 5 primary locations on our safaris, but check out our trip customization features to  build your own package!`}</p>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="gap-[26px] grid grid-cols-[repeat(2,_minmax(0px,_1fr))] grid-rows-[repeat(5,_minmax(0px,_1fr))] h-[963px] relative shrink-0 w-full">
        {/* Map Background */}
        <div className="[grid-area:1_/_1] h-[963px] opacity-60 relative shrink-0 w-[854.25px]">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img alt="World map" className="absolute h-[115.06%] left-[-111.44%] max-w-none top-[-1.81%] w-[288.68%]" src={imgWorldMapPng285} />
          </div>
        </div>

        {/* Destination Cards */}
        {destinations.map((destination, index) => (
          <div
            key={index}
            className={`[grid-area:${index + 1}_/_2] bg-white box-border content-stretch flex flex-col gap-[18px] h-[149px] items-start px-[20px] py-[15px] relative rounded-[30px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] shrink-0 w-[522px]`}
          >
            <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[#97756e] text-[32px] text-center tracking-[-0.64px] w-full">
              {destination.name}
            </p>
            <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0 w-full">
              <p className="font-['Inter:Regular',sans-serif] font-normal h-[78px] leading-[normal] relative shrink-0 text-[#97756e] text-[18px] text-center w-[450px]">
                {destination.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MissionSection() {
  return (
    <div className="bg-[#97756e] h-[798px] relative shrink-0 w-full">
      <div className="flex flex-row items-end size-full">
        <div className="box-border content-stretch flex gap-[100px] h-[798px] items-end pb-[50px] pl-[187px] pr-[30px] pt-0 relative w-full">
          {/* Three Cards */}
          <div className="box-border content-stretch flex flex-col gap-[30px] h-[682px] items-start pb-[27px] pt-0 px-[20px] relative shrink-0 w-[418px]">
            {/* Who We Are */}
            <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[30px] shrink-0 w-full">
              <div className="size-full">
                <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
                  <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[#694c46] text-[32px] text-center tracking-[-0.64px] w-full">
                    Who We Are
                  </p>
                  <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full">
                    <p className="font-['Volkhov:Regular',sans-serif] h-[78px] leading-[normal] relative shrink-0 text-[#694c46] text-[18px] text-center w-full">
                      Grant Expedition is a locally owned tour company based in Arusha, Tanzania.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* What We Do */}
            <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[30px] shrink-0 w-full">
              <div className="size-full">
                <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
                  <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[#694c46] text-[32px] text-center tracking-[-0.64px] w-full">
                    What We Do
                  </p>
                  <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full">
                    <p className="font-['Volkhov:Regular',sans-serif] h-[78px] leading-[normal] relative shrink-0 text-[#694c46] text-[18px] text-center w-full">
                      We organize tailor-made safaris, mountain treks, and beach holidays across Tanzania.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Our Mission */}
            <div className="basis-0 bg-white grow min-h-px min-w-px relative rounded-[30px] shrink-0 w-full">
              <div className="size-full">
                <div className="box-border content-stretch flex flex-col gap-[9px] items-start p-[32px] relative size-full">
                  <p className="font-['Volkhov:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[#694c46] text-[32px] text-center tracking-[-0.64px] w-full">
                    Our Mission
                  </p>
                  <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-center min-h-px min-w-px relative shrink-0 w-full">
                    <p className="basis-0 font-['Volkhov:Regular',sans-serif] grow leading-[normal] min-h-px min-w-px relative shrink-0 text-[#694c46] text-[18px] text-center w-full">
                      Our mission is to share Tanzania's natural beauty and heritage with travelers through responsible tourism.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="h-[678px] relative rounded-[20px] shrink-0 w-[619px] overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4061726.3864173405!2d31.66209645!3d-6.369028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184b51314869a111%3A0x885a17c0719d1!2sTanzania!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tanzania Map"
              className="rounded-[20px]"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamSection() {
  const teamMembers = [
    { name: "Grant", role: "Founder & CEO", image: imgImage },
    { name: "Samuel", role: "Lead Safari Guide", image: imgImage1 },
    { name: "Maria", role: "Operations Manager", image: imgImage3 },
    { name: "Joseph", role: "Senior Guide", image: imgImage4 },
  ];

  return (
    <div className="box-border content-stretch flex flex-col gap-[73px] items-center pb-[120px] pt-[20px] px-[120px] relative shrink-0 w-full">
      {/* Heading */}
      <div className="box-border content-stretch flex flex-col items-center leading-[0] pb-0 pt-[30px] px-0 relative shrink-0 text-[#101010] text-center w-[630px]">
        <div className="flex flex-col font-['Volkhov:Regular',sans-serif] justify-center min-w-full relative shrink-0 text-[48px] tracking-[-0.96px] w-[min-content]">
          <p className="leading-[1.5]">Our Team</p>
        </div>
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[18px] w-[529.478px]">
          <p className="leading-[1.5]">&nbsp;</p>
        </div>
      </div>

      {/* Team Grid */}
      <div className="grid grid-cols-4 gap-[40px] w-full max-w-[1200px]">
        {teamMembers.map((member, index) => (
          <div key={index} className="flex flex-col items-center gap-[16px]">
            <div className="h-[200px] w-[200px] rounded-full overflow-hidden">
              <img 
                alt={member.name}
                className="w-full h-full object-cover"
                src={member.image}
              />
            </div>
            <div className="flex flex-col items-center">
              <p className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e]">
                {member.name}
              </p>
              <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[16px] text-[#694c46]">
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Footer({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-gray-200 h-[264px] overflow-clip relative shrink-0 w-full">
      {/* Social Icons */}
      <div className="absolute flex gap-[8px] items-start left-[80px] top-[176px]">
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p132b8500} fill="#828282" />
            </svg>
          </div>
        </div>
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p3a800a00} fill="#828282" />
            </svg>
          </div>
        </div>
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p3b619c00} fill="#828282" />
            </svg>
          </div>
        </div>
        <div className="relative rounded-[4px] shrink-0 size-[40px] cursor-pointer hover:opacity-70 transition-opacity">
          <div className="absolute left-[8px] size-[24px] top-[8px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
              <path d={svgPaths.p1f140b00} fill="#828282" />
            </svg>
          </div>
        </div>
      </div>

      {/* Logo */}
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] left-[80px] text-[24px] text-black top-[70px] -translate-y-1/2">
        <p className="leading-[1.5] whitespace-pre">Grant Expedition</p>
      </div>

      {/* Contact Information */}
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-start justify-center leading-[0] right-1/2 top-[42px]">
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[16px] text-black w-[min-content]">
          <p className="leading-[1.5]">Contact Us</p>
        </div>
        <div className="flex flex-col justify-center relative shrink-0 text-[#454545] text-[0px]">
          <a className="block cursor-pointer font-['Inter:Medium',sans-serif] leading-[1.5] text-[16px] underline hover:text-[#97756e] transition-colors" href="mailto:info@grantexpedition.com">
            info@grantexpedition.com
          </a>
        </div>
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[0px]">
          <a className="block cursor-pointer font-['Inter:Medium',sans-serif] leading-[1.5] text-[16px] underline hover:text-[#97756e] transition-colors" href="tel:255766437358">
            +255 766 437 358
          </a>
        </div>
        <div className="flex flex-col justify-center min-w-full relative shrink-0 text-[#454545] text-[16px] w-[min-content]">
          <p className="leading-[1.5]">Arusha, Tanzania</p>
        </div>
      </div>

      {/* Navigation Links - Right Column 1 */}
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] right-[calc(25%+119px)] text-[16px] top-[48px]">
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

      {/* Navigation Links - Right Column 2 */}
      <div className="absolute flex flex-col font-['Inter:Medium',sans-serif] font-medium gap-[24px] items-end justify-center leading-[0] right-[151px] text-[16px] top-[48px]">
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
          <p className="leading-[1.5]">Terms & Conditions</p>
        </div>
      </div>

      {/* Divider */}
      <div className="absolute h-0 left-[80px] top-px w-[1280px]">
        <div className="absolute bottom-0 left-0 right-0 top-[-1px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1280 1">
            <line stroke="#E6E6E6" x2="1280" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function InteractiveAboutPageNew2() {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book');
  };

  const handleNavigate = (page: string) => {
    navigate(page);
  };

  return (
    <div className="bg-white content-stretch flex flex-col items-center relative size-full min-h-screen">
      <SharedHeader />
      <HeroSection onBookNow={handleBookNow} onNavigate={handleNavigate} />
      <DestinationsSection />
      <MissionSection />
      <TeamSection />
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}