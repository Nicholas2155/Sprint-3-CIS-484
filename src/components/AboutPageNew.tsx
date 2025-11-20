import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import SharedHeader from './SharedHeader';
import CertificateModal from './CertificateModal';
import svgPaths from "../imports/svg-jrwsjdengt";
import imgLeopard from "figma:asset/0554616567fa22c452e185876bd27880e49a2a01.png";
import ResponsiveFooter from './ResponsiveFooter';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

export default function AboutPageNew() {
  const navigate = useNavigate();
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);
  const { currentLanguage } = useTranslation();

  return (
    <div className="bg-white min-h-screen w-full">
      <SharedHeader />

      {/* Our Story Section */}
      <div className="bg-white h-auto px-4 md:px-8 lg:px-[75px] py-8 md:py-12">
        <div className="max-w-[1412px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] md:gap-[48px] items-center">
            {/* Interactive Google Map of Tanzania */}
            <div className="relative rounded-[10px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)] overflow-hidden h-[300px] md:h-[400px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4061726.3864173405!2d31.66209645!3d-6.369028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x184b51314869a111%3A0x885a17c0719d1!2sTanzania!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tanzania Map"
                className="rounded-[10px]"
              ></iframe>
            </div>

            {/* Our Story Text */}
            <div className="flex flex-col gap-[16px] items-start justify-center">
              <h3 className="font-['Volkhov:Bold',sans-serif] text-[#97756e] text-[30px] tracking-[0.3955px] leading-[36px]">
                {translate('Our Story', currentLanguage)}
              </h3>
              <p className="font-['Volkhov:Regular',sans-serif] text-[#4a5565] text-[16px] leading-[24px] tracking-[-0.3125px]">
                {translate('Grant Expedition was founded with a passion for showcasing the incredible wildlife and natural beauty of East Africa. Led by experienced guides and conservation enthusiasts, we specialize in creating personalized safari experiences that connect travelers with nature while supporting local communities.', currentLanguage)}
              </p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[#4a5565] text-[16px] leading-[24px] tracking-[-0.3125px]">
                {translate('From the misty mountains where gorillas roam to the vast savannas teeming with wildlife, we curate every journey to ensure safety, comfort, and unforgettable encounters with Africa\'s magnificent creatures.', currentLanguage)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Who We Are Section */}
      <div className="bg-[#97756e] py-8 md:py-16 px-4 md:px-8 lg:px-[75px]">
        <div className="max-w-[1412px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] md:gap-[48px] items-center">
            {/* Text Sections */}
            <div className="flex flex-col gap-[32px]">
              {/* Who We Are */}
              <div className="bg-white rounded-[20px] p-6">
                <h3 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e] mb-2">
                  {translate('Who We Are', currentLanguage)}
                </h3>
                <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#4a5565] leading-[24px]">
                  {translate('Grant Expedition is a locally owned safari company passionate about creating unforgettable experiences in East Africa.', currentLanguage)}
                </p>
              </div>

              {/* What We Do */}
              <div className="bg-white rounded-[20px] p-6">
                <h3 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e] mb-2">
                  {translate('What We Do', currentLanguage)}
                </h3>
                <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#4a5565] leading-[24px]">
                  {translate('We organize safari circuits across Tanzania, Kenya, Uganda, and Rwanda, specializing in wildlife tours, gorilla trekking, and beach getaways.', currentLanguage)}
                </p>
              </div>

              {/* Our Mission */}
              <div className="bg-white rounded-[20px] p-6">
                <h3 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e] mb-2">
                  {translate('Our Mission', currentLanguage)}
                </h3>
                <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#4a5565] leading-[24px]">
                  {translate('Our mission is to deliver Tanzania\'s rich wildlife heritage to the world, while fostering sustainable tourism and supporting communities.', currentLanguage)}
                </p>
              </div>
            </div>

            {/* Leopard Image */}
            <div className="relative rounded-[20px] overflow-hidden h-[300px] md:h-[500px] shadow-lg order-first lg:order-last">
              <img 
                alt="Leopard in Tanzania"
                className="w-full h-full object-cover rounded-[20px]" 
                src={imgLeopard}
              />
            </div>
          </div>

          {/* Licensed & Registered Badge - Full Width Below */}
          <div className="mt-6 md:mt-8 bg-green-50 border-2 border-green-200 rounded-[12px] p-4 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-green-600 text-[32px]">✓</div>
              <div>
                <p className="font-['Volkhov:Bold',sans-serif] text-[18px] text-green-800 mb-1">
                  {translate('Licensed & Registered Tour Operator in Tanzania', currentLanguage)}
                </p>
                <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] text-[14px] text-green-700">
                  Grant Expedition Limited — Company No: 144895266 • Registered since November 2020
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsCertificateOpen(true)}
              className="bg-[#97756e] text-white px-6 py-3 rounded-[8px] font-['Plus_Jakarta_Sans:Medium',sans-serif] text-[14px] hover:bg-[#8a6961] transition-colors whitespace-nowrap"
            >
              {translate('View Certificate', currentLanguage)}
            </button>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-8 md:py-16 px-4 md:px-8 lg:px-[75px]">
        <div className="max-w-[1412px] mx-auto flex flex-col sm:flex-row justify-center gap-[24px] md:gap-[48px] lg:gap-[64px]">
          {/* 2012 */}
          <div className="bg-white border-2 border-[#97756e] rounded-[12px] p-6 md:p-8 text-center w-full sm:w-[280px]">
            <p className="font-['Volkhov:Bold',sans-serif] text-[48px] text-[#97756e] mb-2">2012</p>
            <p className="font-['Volkhov:Regular',sans-serif] text-[18px] text-[#4a5565]">{translate('Founding Year', currentLanguage)}</p>
          </div>

          {/* 1000+ */}
          <div className="bg-white border-2 border-[#97756e] rounded-[12px] p-6 md:p-8 text-center w-full sm:w-[280px]">
            <p className="font-['Volkhov:Bold',sans-serif] text-[48px] text-[#97756e] mb-2">1000+</p>
            <p className="font-['Volkhov:Regular',sans-serif] text-[18px] text-[#4a5565]">{translate('Satisfied Guests', currentLanguage)}</p>
          </div>

          {/* 24/7 */}
          <div className="bg-white border-2 border-[#97756e] rounded-[12px] p-6 md:p-8 text-center w-full sm:w-[280px]">
            <p className="font-['Volkhov:Bold',sans-serif] text-[48px] text-[#97756e] mb-2">24/7</p>
            <p className="font-['Volkhov:Regular',sans-serif] text-[18px] text-[#4a5565]">{translate('Local Support', currentLanguage)}</p>
          </div>
        </div>
      </div>

      {/* Our Team Section */}
      <div className="bg-white py-8 md:py-16 px-4 md:px-8 lg:px-[75px]">
        <div className="max-w-[1412px] mx-auto">
          <h2 className="font-['Volkhov:Bold',sans-serif] text-[32px] md:text-[40px] text-[#97756e] text-center mb-8 md:mb-12">
            {translate('Our Team', currentLanguage)}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-[24px] md:gap-[48px] justify-items-center">
            {/* Team Member 1 */}
            <div className="text-center">
              <div className="bg-gray-200 rounded-full size-[120px] mx-auto mb-4"></div>
              <p className="font-['Volkhov:Bold',sans-serif] text-[20px] text-black">Samuel</p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#4a5565]">{translate('Founder & Co-organizer', currentLanguage)}</p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <div className="bg-gray-200 rounded-full size-[120px] mx-auto mb-4"></div>
              <p className="font-['Volkhov:Bold',sans-serif] text-[20px] text-black">Anna</p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#4a5565]">{translate('Tour Designer', currentLanguage)}</p>
            </div>

            {/* Team Member 3 */}
            <div className="text-center">
              <div className="bg-gray-200 rounded-full size-[120px] mx-auto mb-4"></div>
              <p className="font-['Volkhov:Bold',sans-serif] text-[20px] text-black">Joseph</p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#4a5565]">{translate('Safari Expert / Guide', currentLanguage)}</p>
            </div>

            {/* Team Member 4 */}
            <div className="text-center">
              <div className="bg-gray-200 rounded-full size-[120px] mx-auto mb-4"></div>
              <p className="font-['Volkhov:Bold',sans-serif] text-[20px] text-black">Peter</p>
              <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#4a5565]">{translate('Operations Manager', currentLanguage)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <ResponsiveFooter className="bg-gray-200 overflow-clip relative shrink-0 w-full" />

      {/* Certificate Modal */}
      <CertificateModal isOpen={isCertificateOpen} onClose={() => setIsCertificateOpen(false)} />
    </div>
  );
}