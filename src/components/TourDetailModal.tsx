import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface TourDetail {
  id: number;
  name: string;
  description: string;
  duration: string;
  included: string[];
  accommodations: string;
  highlights: string[];
  price: string;
  image: string;
}

interface TourDetailModalProps {
  tour: TourDetail;
  onClose: () => void;
}

export default function TourDetailModal({ tour, onClose }: TourDetailModalProps) {
  const navigate = useNavigate();

  const handleBookNow = () => {
    navigate('/book');
  };

  const handleInquireNow = () => {
    navigate('/contact');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={onClose}>
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-[20px] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white rounded-full transition-colors shadow-lg"
        >
          <X className="w-6 h-6 text-gray-800" />
        </button>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[90vh]">
          {/* Hero Image */}
          <div className="relative h-[300px] w-full overflow-hidden">
            <img 
              src={tour.image} 
              alt={tour.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <h2 className="absolute bottom-6 left-6 font-['Volkhov',serif] text-white text-[42px] leading-tight">
              {tour.name}
            </h2>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Quick Info Bar */}
            <div className="flex flex-wrap gap-4 mb-8 pb-6 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#DF6951] rounded-full flex items-center justify-center">
                  <span className="text-white text-[18px]">⏱️</span>
                </div>
                <div>
                  <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-500 text-[12px]">Duration</p>
                  <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-900">{tour.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-[#DF6951] rounded-full flex items-center justify-center">
                  <span className="text-white text-[18px]">💰</span>
                </div>
                <div>
                  <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-500 text-[12px]">Starting From</p>
                  <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-900">{tour.price}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-['Volkhov',serif] text-[28px] text-gray-900 mb-4">Overview</h3>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-700 text-[16px] leading-relaxed">
                {tour.description}
              </p>
            </div>

            {/* Tour Highlights */}
            <div className="mb-8">
              <h3 className="font-['Volkhov',serif] text-[28px] text-gray-900 mb-4">Tour Highlights</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tour.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-[#DF6951] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[12px]">✓</span>
                    </div>
                    <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-700 text-[15px]">{highlight}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What's Included */}
            <div className="mb-8">
              <h3 className="font-['Volkhov',serif] text-[28px] text-gray-900 mb-4">What's Included</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tour.included.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 rounded-full bg-[#DF6951] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-[12px]">✓</span>
                    </div>
                    <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-700 text-[15px]">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accommodations */}
            <div className="mb-8">
              <h3 className="font-['Volkhov',serif] text-[28px] text-gray-900 mb-4">Accommodations</h3>
              <p className="font-['Plus_Jakarta_Sans',sans-serif] text-gray-700 text-[16px] leading-relaxed">
                {tour.accommodations}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-200">
              <button
                onClick={handleBookNow}
                className="flex-1 min-w-[200px] bg-[#DF6951] hover:bg-[#c85a43] text-white font-['Plus_Jakarta_Sans',sans-serif] py-4 px-8 rounded-[30px] transition-colors"
              >
                Book Now
              </button>
              <button
                onClick={handleInquireNow}
                className="flex-1 min-w-[200px] bg-[#97756e] hover:bg-[#8a6961] text-white font-['Plus_Jakarta_Sans',sans-serif] py-4 px-8 rounded-[30px] transition-colors border border-white"
              >
                Inquire Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Tour Data
export const tourData: TourDetail[] = [
  {
    id: 1,
    name: 'Taste of Tanzania',
    description: 'Experience the essence of Tanzania with this carefully curated safari adventure. Journey through iconic national parks and witness the incredible diversity of African wildlife in their natural habitat. This tour is perfect for first-time visitors seeking an authentic taste of what makes Tanzania one of the world\'s premier safari destinations.',
    duration: '7 Days / 6 Nights',
    price: '$2,850 per person',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800',
    included: [
      'Airport transfers',
      'Professional safari guide',
      'All park fees and permits',
      'Daily game drives',
      'Full board accommodation',
      'Bottled water during safari'
    ],
    accommodations: 'Stay in comfortable mid-range lodges and tented camps strategically located near prime wildlife viewing areas. Each accommodation offers modern amenities, ensuite bathrooms, and stunning views of the surrounding landscapes.',
    highlights: [
      'Explore Tarangire National Park',
      'Game drives in Serengeti National Park',
      'Visit Ngorongoro Crater',
      'Witness the Great Migration (seasonal)',
      'Cultural visit to Maasai village',
      'Sunset game drives'
    ]
  },
  {
    id: 2,
    name: 'Wilderness Tanzania',
    description: 'Venture deep into Tanzania\'s untamed wilderness on this immersive safari experience. Perfect for adventure seekers and nature enthusiasts, this tour takes you off the beaten path to discover remote parks and hidden gems where wildlife roams freely and untouched landscapes stretch to the horizon.',
    duration: '10 Days / 9 Nights',
    price: '$4,200 per person',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800',
    included: [
      'Internal flights between parks',
      'Expert wilderness guide',
      'All park and conservation fees',
      'Bush camping experience',
      'Walking safaris',
      'Photography workshops',
      'Full board meals'
    ],
    accommodations: 'Experience authentic bush camping under canvas in remote wilderness areas, complemented by stays in exclusive eco-lodges that blend seamlessly with their natural surroundings. All camps provide comfortable beds, private facilities, and delicious cuisine.',
    highlights: [
      'Remote Selous Game Reserve',
      'Walking safaris with armed rangers',
      'Night game drives',
      'Boat safari on Rufiji River',
      'Bird watching expeditions',
      'Visits to lesser-known parks',
      'Stargazing in the wilderness'
    ]
  },
  {
    id: 3,
    name: 'Best of Tanzania',
    description: 'This comprehensive tour showcases the very best of Tanzania\'s natural wonders and cultural heritage. From the snow-capped peaks of Kilimanjaro to the pristine beaches of Zanzibar, experience the full spectrum of Tanzania\'s extraordinary diversity in one unforgettable journey.',
    duration: '14 Days / 13 Nights',
    price: '$5,800 per person',
    image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800',
    included: [
      'All domestic flights',
      'Private 4x4 safari vehicle',
      'Professional guide throughout',
      'Luxury accommodations',
      'All meals and beverages',
      'Beach resort stay in Zanzibar',
      'Cultural experiences',
      'Spice tour'
    ],
    accommodations: 'Indulge in luxury lodges and boutique hotels throughout your journey, from elegant safari camps with infinity pools overlooking the savannah to beachfront resorts in Zanzibar offering world-class amenities and service.',
    highlights: [
      'Extended Serengeti safari',
      'Ngorongoro Crater exploration',
      'Lake Manyara canopy walk',
      'Olduvai Gorge archaeological site',
      'Stone Town cultural tour',
      'Zanzibar beach relaxation',
      'Dhow cruise at sunset',
      'Swimming with dolphins'
    ]
  },
  {
    id: 4,
    name: 'Highlights of Tanzania',
    description: 'Discover Tanzania\'s most iconic destinations on this highlights tour that captures the essence of East African safari adventure. Perfectly balanced between wildlife viewing and cultural immersion, this journey offers incredible value and unforgettable experiences.',
    duration: '8 Days / 7 Nights',
    price: '$3,400 per person',
    image: 'https://images.unsplash.com/photo-1535083783855-76ae62b2914e?w=800',
    included: [
      'Airport pickup and drop-off',
      'Extended game drives',
      'Experienced safari guide',
      'Mid-range lodge accommodation',
      'Three meals daily',
      'Park entrance fees',
      'Crater tour fees'
    ],
    accommodations: 'Comfortable lodges and tented camps located in prime positions for wildlife viewing. Each property offers authentic safari atmosphere with modern comforts, great food, and friendly service.',
    highlights: [
      'Serengeti plains game viewing',
      'Big Five safari experience',
      'Ngorongoro Crater descent',
      'Lake Manyara flamingo viewing',
      'Traditional boma dinner',
      'Sunrise hot air balloon (optional)',
      'Photography opportunities'
    ]
  },
  {
    id: 5,
    name: 'Epic Adventure',
    description: 'For the ultimate thrill-seekers, this epic adventure combines Tanzania\'s best wildlife experiences with adrenaline-pumping activities. From scaling Africa\'s highest peak to diving with marine life, this tour pushes boundaries and creates memories that last a lifetime.',
    duration: '16 Days / 15 Nights',
    price: '$7,200 per person',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800',
    included: [
      'Kilimanjaro climbing permits',
      'Mountain guides and porters',
      'Safari in multiple parks',
      'Diving certification course',
      'All equipment rentals',
      'Full board throughout',
      'Professional photography'
    ],
    accommodations: 'From mountain huts on Kilimanjaro to luxury safari lodges and beachfront dive resorts, experience diverse accommodation that matches each adventure phase while maintaining comfort and quality.',
    highlights: [
      'Mount Kilimanjaro summit attempt',
      'Multi-park safari adventure',
      'Scuba diving in Zanzibar',
      'Hot air balloon safari',
      'Zip-lining through forest canopy',
      'White water rafting',
      'Cultural immersion experiences',
      'Beach relaxation'
    ]
  },
  {
    id: 6,
    name: 'Ndutu Migration Footsteps',
    description: 'Follow the greatest wildlife spectacle on Earth - the Great Migration. This specialized tour times your visit to witness the dramatic calving season in the southern Serengeti\'s Ndutu region, where predators gather and new life begins on the endless plains.',
    duration: '6 Days / 5 Nights',
    price: '$3,200 per person',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
    included: [
      'Migration tracking updates',
      'Expert naturalist guide',
      'Mobile tented camp stays',
      'Unlimited game drives',
      'All meals and drinks',
      'Park fees and permits',
      'Photographic guidance'
    ],
    accommodations: 'Stay in authentic mobile tented camps that move with the migration, positioned in the heart of the action. These comfortable camps offer ensuite facilities and exceptional wildlife viewing right from your tent.',
    highlights: [
      'Witness wildebeest calving',
      'Predator action and hunts',
      'Ndutu plains exploration',
      'Lake Ndutu bird watching',
      'Photography workshops',
      'Sunrise and sunset drives',
      'Bush breakfast experience'
    ]
  },
  {
    id: 7,
    name: 'Wildebeest Mara River',
    description: 'Experience the most dramatic moment of the Great Migration - the perilous Mara River crossing. This tour positions you at the best vantage points to witness thousands of wildebeest and zebras plunge into crocodile-infested waters in their instinctive journey north.',
    duration: '5 Days / 4 Nights',
    price: '$3,800 per person',
    image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=800',
    included: [
      'River crossing predictions',
      'Multiple crossing viewpoints',
      'Professional wildlife guide',
      'Luxury mobile camp',
      'All meals and premium drinks',
      'Park and crossing fees',
      'Binoculars provided'
    ],
    accommodations: 'Exclusive mobile camps positioned near prime river crossing points in the northern Serengeti. These upscale camps offer luxury amenities, gourmet dining, and prime wildlife viewing locations.',
    highlights: [
      'Mara River crossing spectacle',
      'Crocodile and predator viewing',
      'Northern Serengeti exploration',
      'Full day at the river',
      'Big cat encounters',
      'Hot air balloon option',
      'Champagne bush breakfast'
    ]
  },
  {
    id: 8,
    name: 'Wildebeest Migration',
    description: 'Follow the complete migration cycle on this comprehensive tour that tracks the herds throughout their ancient journey. Experience different phases of the migration across varied landscapes, from the southern plains to the northern woodlands.',
    duration: '12 Days / 11 Nights',
    price: '$6,400 per person',
    image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800',
    included: [
      'Multiple park locations',
      'Mobile and permanent camps',
      'Migration expert guide',
      'Daily game drives',
      'Bush meals and picnics',
      'Sundowners in the bush',
      'Conservation talk'
    ],
    accommodations: 'A mix of mobile camps that follow the migration and permanent lodges strategically placed along the migration route. All accommodations offer comfort, great food, and excellent wildlife viewing opportunities.',
    highlights: [
      'Track migration movements',
      'River crossing attempts',
      'Calving season witnessing',
      'Predator-prey interactions',
      'Multiple ecosystem exploration',
      'Maasai cultural visit',
      'Night game drives',
      'Walking safaris'
    ]
  },
  {
    id: 9,
    name: 'Zanzibar Beach',
    description: 'Escape to tropical paradise on this relaxing beach getaway to Zanzibar. Combine cultural exploration of historic Stone Town with pure relaxation on pristine white-sand beaches, snorkeling in crystal-clear waters, and indulging in fresh seafood.',
    duration: '5 Days / 4 Nights',
    price: '$1,800 per person',
    image: 'https://images.unsplash.com/photo-1505881502353-a1986add3762?w=800',
    included: [
      'Airport transfers',
      'Stone Town guided tour',
      'Spice plantation visit',
      'Beach resort accommodation',
      'Half board meals',
      'Snorkeling equipment',
      'Dhow cruise'
    ],
    accommodations: 'Beachfront resort with ocean views, private beach access, infinity pool, and spa facilities. Choose from garden or sea-view rooms, all with modern amenities and island-inspired decor.',
    highlights: [
      'Stone Town UNESCO site',
      'Spice tour experience',
      'Pristine beach relaxation',
      'Snorkeling coral reefs',
      'Sunset dhow cruise',
      'Fresh seafood dining',
      'Water sports activities',
      'Island culture immersion'
    ]
  },
  {
    id: 10,
    name: 'Mt. Kilimanjaro Trek',
    description: 'Conquer Africa\'s highest peak on this challenging but rewarding trek to the Roof of Africa. The Machame Route offers stunning scenery, excellent acclimatization, and a high summit success rate for properly prepared trekkers.',
    duration: '8 Days / 7 Nights',
    price: '$2,400 per person',
    image: 'https://images.unsplash.com/photo-1650668302197-7f556c34cb91?w=800',
    included: [
      'Kilimanjaro park fees',
      'Professional mountain guides',
      'Porters and cook crew',
      'All camping equipment',
      'Three meals daily on mountain',
      'Emergency oxygen',
      'Summit certificate'
    ],
    accommodations: 'Mountain camping throughout the trek in weather-proof tents. All camping gear provided including sleeping mats. Pre and post-trek nights in comfortable Moshi hotel included.',
    highlights: [
      'Machame Route scenic trail',
      'Rainforest to alpine desert',
      'Lava Tower acclimatization',
      'Barranco Wall challenge',
      'Uhuru Peak summit at sunrise',
      'Glacier viewing',
      'Certificate of achievement',
      'Cultural celebration'
    ]
  },
  {
    id: 11,
    name: 'Birds of Tanzania',
    description: 'A specialized birding safari for enthusiasts and photographers seeking Tanzania\'s incredible avian diversity. With over 1,100 bird species recorded, Tanzania offers some of Africa\'s finest birding opportunities across varied habitats.',
    duration: '10 Days / 9 Nights',
    price: '$4,600 per person',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=800',
    included: [
      'Expert ornithologist guide',
      'Bird identification books',
      'Prime birding locations',
      'Photography hides',
      'All park fees',
      'Binoculars and scopes',
      'Bird checklist compilation'
    ],
    accommodations: 'Lodges selected for their proximity to prime birding habitats, from wetlands to forests. Many properties have feeding stations and hides for optimal bird photography.',
    highlights: [
      'Lake Manyara flamingos',
      'Tarangire bird paradise',
      'Endemic species spotting',
      'Crater Highlands species',
      'Wetland birding',
      'Forest canopy birds',
      'Over 400 species possible',
      'Photography workshops'
    ]
  },
  {
    id: 12,
    name: 'Tanzania Culture',
    description: 'Immerse yourself in Tanzania\'s rich cultural tapestry on this unique journey that prioritizes cultural encounters and community visits. Meet different tribes, learn ancient traditions, and gain deep insights into East African cultures.',
    duration: '9 Days / 8 Nights',
    price: '$3,100 per person',
    image: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=800',
    included: [
      'Cultural guide and translator',
      'Village homestay experience',
      'Traditional ceremony attendance',
      'Craft workshop participation',
      'Community project visit',
      'All meals with local families',
      'Cultural gifts and donations'
    ],
    accommodations: 'Mix of eco-lodges, community-run guesthouses, and authentic homestays. Experience genuine hospitality while supporting local communities directly through responsible tourism.',
    highlights: [
      'Maasai boma immersion',
      'Hadzabe hunting experience',
      'Datoga metalworking visit',
      'Traditional dancing and music',
      'Local market exploration',
      'Cooking classes',
      'Artisan craft workshops',
      'School visits'
    ]
  }
];
