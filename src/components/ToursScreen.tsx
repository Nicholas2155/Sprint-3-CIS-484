import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import { X, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import ResponsiveFooter from './ResponsiveFooter';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';
import TourCategoryModal from './TourCategoryModal';

interface Tour {
  id: string;
  title: string;
  image: string;
  rating: number;
  duration: string;
  price: number;
  description: string;
  highlights: string[];
  includesAccommodation: boolean;
  includesTransport: boolean;
  includedMeals: string[];
  experienceType: string;
  destination: string[];
  budgetLevel: string;
  durationDays: number;
  isFamilyFriendly: boolean;
  availableDates: string[];
  detailedDescription: string;
  dayByDay: { day: number; title: string; description: string }[];
  exclusions: string[];
  optionalAddons: { name: string; price: number; description: string }[];
}

export default function ToursScreen() {
  const navigate = useNavigate();
  const { currentLanguage } = useTranslation();
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [filters, setFilters] = useState({
    experienceType: [] as string[],
    duration: [] as string[],
    budget: [] as string[],
    destination: [] as string[],
    showAvailableOnly: false,
    showFamilyFriendly: false,
    includeBeachExtension: false,
  });

  const tourCategories = [
    {
      name: translate("Cultural & Community Tours", currentLanguage),
      image: "https://images.unsplash.com/photo-1632215865645-3efa9af21424?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdWx0dXJhbCUyMGNvbW11bml0eSUyMGFmcmljYXxlbnwxfHx8fDE3NjMwMDc5ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "Cultural Tour"
    },
    {
      name: translate("Birding Safaris", currentLanguage),
      image: "https://images.unsplash.com/photo-1724254873570-e90271f5ca1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwYmlyZCUyMHNhZmFyaXxlbnwxfHx8fDE3NjMwMDc5ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "Birding Safari"
    },
    {
      name: translate("Great Migration Safaris", currentLanguage),
      image: "https://images.unsplash.com/photo-1580145575237-75fec2a0320b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkZWJlZXN0JTIwbWlncmF0aW9uJTIwc2VyZW5nZXRpfGVufDF8fHx8MTc2MzAwNzk4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      type: "Great Migration"
    },
    {
      name: translate("Mountain Trekking & Climbing", currentLanguage),
      image: "https://images.unsplash.com/photo-1635865897833-38bc0f8aee44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGtpbGltYW5qYXJvJTIwY2xpbWJpbmd8ZW58MXx8fHwxNzYzMDA3OTg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "Mountain Trekking"
    },
    {
      name: translate("Wildlife Safaris", currentLanguage),
      image: "https://images.unsplash.com/photo-1681139504760-4c17f2c8b380?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YW56YW5pYSUyMHdpbGRsaWZlJTIwc2FmYXJpfGVufDF8fHx8MTc2MzAwNzk4Nnww&ixlib=rb-4.1.0&q=80&w=1080",
      type: "Wildlife Safari"
    },
    {
      name: translate("Beach Holidays", currentLanguage),
      image: "https://images.unsplash.com/photo-1646667642307-e2bf4541284e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNoJTIwdHJvcGljYWx8ZW58MXx8fHwxNzYzMDA3OTg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      type: "Beach Holiday"
    },
    {
      name: translate("Tailor Made & Luxury Safaris", currentLanguage),
      image: "https://images.unsplash.com/photo-1667987566780-3b31fa5485c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWZhcmklMjBsb2RnZSUyMHRhbnphbmlhfGVufDF8fHx8MTc2MzAwNzk4N3ww&ixlib=rb-4.1.0&q=80&w=1080",
      type: "Luxury / Tailor-Made Safari"
    },
  ];

  const categoryDetails: { [key: string]: any } = {
    "Cultural & Community Tours": {
      title: translate("Cultural & Community Tours", currentLanguage),
      description: "Experience the soul of Tanzania through immersive cultural encounters with some of the country’s most iconic communities. Grant Expedition connects you with the Maasai, Hadzabe, Chagga, Iraqw, and more—inviting you into their villages, traditions, and daily lives. Enjoy hands-on activities like beading, pottery, and weaving while learning the stories and customs that make each culture unique. Every tour is crafted with respect, sustainability, and genuine community connection.",
      highlights: [
        "Authentic visits to traditional communities across Tanzania",
        "Hands-on cultural activities led by local artisans and guides",
        "Sustainable, respectful tourism that supports local livelihoods",
        "Customizable tour options"
      ],
      details: "Spend time inside real villages, explore traditional homes, learn about local crafts, and observe age-old customs firsthand. Each experience is guided by community members who share their traditions proudly and respectfully. Tours can be tailored to your interests, whether you want a half-day cultural visit or a deeper multi-day experience."
    },
    "Birding Safaris": {
      title: translate("Birding Safaris", currentLanguage),
      description: "Discover Tanzania’s extraordinary birdlife with expertly guided birdwatching adventures. Grants Expeditions takes you through rainforests, savannas, wetlands, and world-famous parks like Serengeti and Ngorongoro—each chosen for exceptional bird diversity. Our small-group tours are perfect for all skill levels and led by passionate guides who help you spot rare and remarkable species while sharing insights into their habitats and behaviors.",
      highlights: [
        "Expert birding guides and small-group, photography-friendly tours",
        "Routes through top birding hotspots and diverse habitats",
        "Opportunities to spot rare, endemic, and migratory species"
      ],
      details: "Itineraries include early-morning bird walks, habitat-specific viewing spots, and relaxed pacing for observation and photography. Guides assist with species identification and offer insights about behavior, migration, and ecosystems. Tours can be customized based on skill level, target species, or preferred regions of Tanzania."
    },
    "Great Migration Safaris": {
      title: translate("Great Migration Safaris", currentLanguage),
      description: "Grant Expedition delivers unforgettable safari experiences centered around the world-famous Great Migration—one of Earth’s most extraordinary wildlife spectacles. Each year, over 1.5 million wildebeest, along with vast herds of zebras and gazelles, journey across the Serengeti-Mara ecosystem. Our tailored Great Migration programs give you the rare chance to witness dramatic river crossings, mass movements across the plains, and the incredible calving season in the southern Serengeti.",
      highlights: [
        "Expert-guided safaris focused on the major Great Migration events",
        "Tailored packages designed for different budgets and interests",
        "Premium lodges and mobile camps near key migration routes"
      ],
      details: "Our itineraries are crafted to place you in the right place at the right time—whether that’s the Mara River for heart-pounding crossings or Ndutu for newborn calves and predator action. You’ll travel with knowledgeable Serengeti guides who provide deep insight into wildlife behavior and the ecology of the migration. Accommodations range from luxury lodges to mobile camps that follow the herds, blending comfort with an authentic wilderness experience. Every detail is handled for you, ensuring a seamless, enriching safari adventure."
    },
    "Mountain Trekking & Climbing": {
      title: translate("Mountain Trekking & Climbing", currentLanguage),
      description: "Grant Expedition offers unforgettable mountain-climbing adventures on both Mount Kilimanjaro and Mount Meru. Our programs are carefully crafted for all experience levels—from first-time trekkers to seasoned climbers. Each climb includes expert guides, high-quality gear, and thoughtful itineraries designed to support proper acclimatization and a safe, successful ascent. With a strong commitment to sustainability, we ensure every expedition respects the environment and supports local communities.",
      highlights: [
        "Expert-guided climbs on Kilimanjaro & Mount Meru",
        "Routes for all levels, with well-structured acclimatization plans",
        "Sustainable, community-supportive expeditions"
      ],
      details: "Climbing with Grant Expedition is not just about reaching the summit—it’s about the journey, the culture, and the memories made along the way. Our Kilimanjaro programs explore iconic routes like Machame, Marangu, and Lemosho, each offering unique scenery and challenges. On Mount Meru, climbers enjoy a quieter, less-crowded trek with stunning views, wildlife encounters, and the perfect acclimatization climb before tackling Kilimanjaro. Along the foothills, guests can engage with the Chagga people, learning about their traditions, farming practices, and connection to the mountain. Every climb is designed to leave you with a deep sense of achievement, connection, and adventure."
    },
    "Wildlife Safaris": {
      title: translate("Wildlife Safaris", currentLanguage),
      description: "Grant Expedition offers unforgettable Tanzania Safaris that showcase the country’s incredible wildlife, breathtaking coastlines, and iconic mountain landscapes. Whether you’re exploring world-famous national parks, relaxing on pristine beaches, or trekking towering peaks, our safaris are crafted to deliver meaningful, memorable experiences led by expert guides.",
      highlights: [
        "See the Big Five: lion, elephant, buffalo, leopard, and rhino",
        "Relaxing Beach Safaris across Zanzibar, Mafia Island & the Swahili Coast",
        "Mountain Trekking Safaris on Kilimanjaro & Mount Meru"
      ],
      details: "Our Wildlife Safaris take you deep into Tanzania’s legendary parks and reserves, offering close-up encounters with lions, elephants, rhinos, and more—all guided by knowledgeable experts who bring the ecosystem to life. For a slower pace, our Beach Safaris blend relaxation and adventure with white-sand beaches, turquoise waters, and activities like snorkeling, diving, and cultural tours along the coast. Adventure seekers can join our Mountain Trekking Safaris to take on the peaks of Mount Kilimanjaro or Mount Meru, with full support from experienced guides and staff. Each safari—whether on land, coast, or mountain—is designed with care, comfort, and discovery in mind."
    },
    "Beach Holidays": {
      title: translate("Beach Holidays", currentLanguage),
      description: "Grant Expedition invites you to experience the breathtaking beauty of Zanzibar - an island paradise known for its white-sand beaches, turquoise waters, and rich cultural heritage. Just off the coast of Tanzania, the Zanzibar archipelago offers travelers the perfect blend of relaxation, marine adventure, and tropical charm. From Unguja to Pemba, each island delivers its own unique mix of sun, sand, wildlife, and culture.",
      highlights: [
        "Crystal-clear waters, pristine beaches & vibrant coral reefs",
        "Diverse wildlife, including dolphins, sea turtles & red colobus monkeys",
        "Perfect year-round climate with ideal seasons for snorkeling, diving & beach escapes"
      ],
      details: "Zanzibar’s ecosystem is as captivating as its beaches, with colorful coral reefs, mangrove forests, and an array of marine life such as tropical fish, dolphins, and sea turtles. On land, visitors can encounter endemic species like the Zanzibar red colobus monkey and rare birds such as the Pemba scops owl. The islands enjoy warm tropical weather all year, with the dry season (June–October) offering the best conditions for water activities, while the wet season (November–May) brings lush landscapes and a quieter, more immersive cultural experience. Travelers can time their visit around festivals like the Zanzibar International Film Festival for added cultural depth. Grant Expedition’s Zanzibar beach holidays combine relaxation and discovery, offering curated excursions that include snorkeling, spice tours, seaside dining, and cultural exploration. Every trip is designed to exceed expectations and leave guests with unforgettable memories of this Indian Ocean paradise."
    },
    "Tailor Made & Luxury Safaris": {
      title: translate("Tailor Made & Luxury Safaris", currentLanguage),
      description: "Experience Tanzania in ultimate comfort and style. Our luxury safaris feature premium accommodations, private guides, exclusive experiences, and personalized itineraries designed around your specific interests and preferences.",
      highlights: [
        "Private safari vehicles and personal guides",
        "Luxury lodges and exclusive tented camps",
        "Customized itineraries based on your interests",
        "Premium amenities and gourmet dining",
        "Special experiences like hot air balloon safaris and private bush dinners"
      ],
      details: "Every aspect of your luxury safari is tailored to your preferences. From accommodation choices to special experiences, we create bespoke journeys that exceed expectations. Perfect for honeymoons, special celebrations, or those seeking the finest safari experience."
    }
  };

  const allTours: Tour[] = [
    {
      id: "10",
      title: "3-Day Taste of Tanzania Safari",
      image: "https://images.unsplash.com/photo-1627394679177-7e00e6c87ec8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YXJhbmdpcmUlMjBlbGVwaGFudHMlMjBiYW9iYWJ8ZW58MXx8fHwxNzYzNTcyNDkwfDA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "3 days / 2 nights",
      price: 2299,
      description: "A three day Tanzania Safari package designed to offer our clients an intense taster of what Tanzania has to offer. You will experience all the excitement of an African Wildlife Safari in the most spectacular of landscapes. On this Safari we take in Tarangire National Park, renowned for its elephant families and iconic Baobab trees. Roaming onwards we experience the jewel that is Ngorongoro Crater, breathtakingly beautiful, and the best place in Tanzania to see the big five.",
      highlights: ["Park fees included", "Professional driver/guide", "Round trip airport transfer", "All activities included"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast", "Lunch", "Dinner"],
      experienceType: "Wildlife Safari",
      destination: ["Tarangire National Park", "Ngorongoro Crater"],
      budgetLevel: "Mid-Range",
      durationDays: 3,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "A three day Tanzania Safari package designed to offer our clients an intense taster of what Tanzania has to offer. You will experience all the excitement of an African Wildlife Safari in the most spectacular of landscapes. On this Safari we take in Tarangire National Park, renowned for its elephant families and iconic Baobab trees. Roaming onwards we experience the jewel that is Ngorongoro Crater, breathtakingly beautiful, and the best place in Tanzania to see the big five.",
      dayByDay: [
        { day: 1, title: "Day 1 Arrival in Arusha", description: "You will be picked up from the airport by a Grant Expeditions representative and conveyed to your accommodation in Arusha where you will overnight, relax, and prepare in anticipation of the adventures to come." },
        { day: 2, title: "Day: 2 Tarangire National Park", description: "In the morning you will be collected from your lodge in Arusha by our personal safari guide. We set out for Tarangire National Park on a good tarmac road across gently rolling Masai plains with scattered acacia trees. As we zip along we pass many Masai in their colorful dress walking on the roadside, riding bicycles, herding cattle, and driving donkey’s carts. Tarangire National Park, well known for its large elephant herds, is also host to a multitude of other creatures. From the open roof of our state of the art safari jeep, we experience the seasonal swamps, savanna, and life-giving Tarangire River endeavoring to encounter a multitude of creatures from zebra to wildebeest, buffalo, elephant, and giraffe, to name but a few. It is possible we will glimpse lion stalking prey or leopards watching, relaxing in the trees above. After a full day in the park we will drive to the excellently appointed lodge where we enjoy dinner in the aesthetically delightful restaurant, relax, and spend the night in her capacious rooms." },
        { day: 3, title: "Day: 3 Ngorongoro Crater", description: "Rise and shine! It is an early departure to the lush highlands of the Ngorongoro Conservation Area, a UNESCO World Heritage Site. Once you have reached the crater rim, you will drive down a steep track into the 600 m deep caldera to see a range of animals and birds. The caldera (collapsed volcano) is home to over 25,000 mammals ranging from the Big Five (lion, elephant, buffalo, rhino, leopard) and more than 500 species of birds. After an extensive game drive and a picnic lunch in the crater, you will return to Arusha, where you will arrive in the early evening." },
        
      ],
      exclusions: ["International flights (From/to home)", "Additional accommodation before and at the end of the tour", "Tips (Tipping guideline US$15.00 pp per day)", "Personal items (Souvenirs, travel insurance, visa fees, etc.)"],
      optionalAddons: [
        { name: "Balloon Safari", price: 500, description: "500USD per person" },
        { name: "Maasai Village Visit", price: 50, description: "50USD per vehicle" },
        { name: "Night Game Drive Tarangire or Lake Manyara", price: 120, description: "120USD per person"},
        { name: "Ngorongoro Crater Rim Walk", price: 30, description: "30USD per person" },
        { name: "Visit to the Olduvai Gorge and museum", price: 40, description: "40USD per person" }
      ]
    },
    {
      id: "11",
      title: "4-Day Mid-Range Wilderness Tanzania Safari",
      image: "https://images.unsplash.com/photo-1532017201189-87395e311df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZ29yb25nb3JvJTIwY3JhdGVyJTIwdGFuemFuaWF8ZW58MXx8fHwxNzYzNTcyNDkwfDA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "4 days / 3 nights",
      price: 2299,
      description: "The 4-Day Mid-Range Wilderness Tanzania Safari offers an immersive exploration of Tanzania's breathtaking wilderness, encompassing the iconic landscapes of the Serengeti and Ngorongoro Crater. This 4-day mid-range safari allows you to experience some of the highlights of the Northern Safari Circuit. You will have the chance to experience breathtaking wildlife in the midst of some of the most diverse landscapes; monkeys in the forest, lions in trees, elephants traveling through the bush, and a huge variety of animals inside a collapsed volcano.",
      highlights: ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast", "Lunch", "Dinner"],
      experienceType: "Wildlife Safari",
      destination: ["Arusha / Northern Circuit"],
      budgetLevel: "Mid-Range",
      durationDays: 4,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "The 4-Day Mid-Range Wilderness Tanzania Safari offers an immersive exploration of Tanzania's breathtaking wilderness, encompassing the iconic landscapes of the Serengeti and Ngorongoro Crater. This 4-day mid-range safari allows you to experience some of the highlights of the Northern Safari Circuit. You will have the chance to experience breathtaking wildlife in the midst of some of the most diverse landscapes; monkeys in the forest, lions in trees, elephants traveling through the bush, and a huge variety of animals inside a collapsed volcano.",
      dayByDay: [
        { day: 1, title: "Day 1 Arrival in Arusha", description: "You will be picked up from the airport by a Grant Expedition representative and driven to your accommodation in Arusha. Depending on your arrival time, you will hopefully have time to relax and prepare for the adventure of a lifetime. Busy Arusha is an essential part of safari life here in northern Tanzania and most travellers pass through at some stage." },
        { day: 2, title: "Day: 2 Tarangire National Park", description: "Your Grant Expeditions Safari guide will collect you from your accommodation after breakfast. You will then drive to Tarangire National Park. This transit drive is approximately two and a half hours on good tarmac roads. The Park is named after the Tarangire River which runs through it. This 'river of warthogs' is the only source of water for wildlife in the region during the dry season. The Park is well known for its elephant families, which can often be seen congregating by the river. You may also see giraffes, bushbuck, and hartebeest. These animals are closely followed by a range of predators, including lions and leopards. There are more breeding species of birds found in Tarangire than anywhere else on the planet! The huge and ancient Baobab trees can be seen here. Some of them are said to have lived for more than a thousand years. Lunch will be at a picnic site inside the Park. After your game drive, you will transit to your accommodation in Karatu." },
        { day: 3, title: "Day 3 Ngorongoro Crater", description: "After breakfast, you will drive up into the cooler regions of the Ngorongoro Conservation Area. When you first see Ngorongoro Crater, it looks like a forgotten world. Concealed by the steep volcanic walls is a pristine wilderness including sweeping savannah, pockets of acacia woodland, and glistening lakes and swamps. The Crater was created when a large volcano exploded and collapsed in on itself two to three million years ago and it covers an area of 260 km². The Crater is famous for both its geological delights and for being a natural reserve that is home to some of the densest large mammal populations in the whole of the African continent. After you descend into the Crater, you quickly find yourself amongst large numbers of wildebeest, zebra, gazelle, and more than 500 bird species. The Crater provides you with the best chance of seeing the endangered black rhino. Lunch will be at a picnic site on the Crater Floor. After your game drive, you will return to your accommodation in Karatu." },
        { day: 4, title: "Day 4 Lake Manyara National Park to Arusha", description: "After breakfast, you will drive to Lake Manyara National Park, a small but diverse park 120km west of Arusha. Everything you'll see here is on a different scale. It is both compact (this is one of the narrowest parks in Africa) and epic (the Great Rift Escarpment towers over Lake Manyara's western boundary). The park's namesake is a shallow, salt lake. It covers a large area of the park, flooding and drying with the seasons and is home to thousands of wading birds (including flamingos and over 500 other bird species. You may see baboon and elephant in the park's thick evergreen forest, and watch for the tree-climbing lions that have become famous throughout Africa. Picnic lunch in the park. After your game drive, you will say farewell to your Guide and will be dropped off at a place of your choosing e.g. Arusha, Kilimanjaro Airport or Arusha Airport. We hope you have enjoyed your adventure with Grant Expeditions!" }
      ],
      exclusions: ["International flights (From/to home)", "Additional accommodation before and at the end of the tour", "Tips (Tipping guideline US$15.00 pp per day)", "Personal items (Souvenirs, travel insurance, visa fees, etc.)"],
      optionalAddons: [
        { name: "Balloon Safari", price: 500, description: "500USD per person" },
        { name: "Maasai Village Visit", price: 50, description: "50USD per vehicle" },
        { name: "Night Game Drive Tarangire or Lake Manyara", price: 120, description: "120USD per person"},
        { name: "Ngorongoro Crater Rim Walk", price: 30, description: "30USD per person" },
        { name: "Visit to the Olduvai Gorge and museum", price: 40, description: "40USD per person" }
      ]
    },
    {
      id: "12",
      title: "5-Day Midrange Best of Tanzania Safari",
      image: "https://images.unsplash.com/photo-1756554379613-67ae6fd618df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJlbmdldGklMjBwbGFpbnMlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NjM1NzI0OTB8MA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "5 days / 4 nights",
      price: 2599,
      description: "On this 5-day safari, you will experience the best Tanzania has to offer. You will experience breathtaking wildlife in the midst of some of the most diverse landscapes; monkeys in the forest, lions in trees, elephants travelling through the bush, and a huge variety of animals inside a collapsed volcano. You will visit the iconic Serengeti National Park which is home to 3 million animals. Wow moments will be countless and with a bit of luck, you will see the Big 5. Spectacular Tanzania.",
      highlights: ["Park fees included", "Professional driver/guide", "Round trip airport transfer", "All activities included"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast", "Lunch", "Dinner"],
      experienceType: "Wildlife Safari",
      destination: ["Serengeti National Park", "Ngorongoro Crater", "Lake Manyara"],
      budgetLevel: "Mid-Range",
      durationDays: 5,
      isFamilyFriendly: false,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "On this 5-day safari, you will experience the best Tanzania has to offer. You will experience breathtaking wildlife in the midst of some of the most diverse landscapes; monkeys in the forest, lions in trees, elephants travelling through the bush, and a huge variety of animals inside a collapsed volcano. You will visit the iconic Serengeti National Park which is home to 3 million animals. Wow moments will be countless and with a bit of luck, you will see the Big 5. Spectacular Tanzania.",
      dayByDay: [
        { day: 1, title: "Day 1 Arrival in Arusha", description: "You will be picked up from the airport by a Grant Expedition representative and driven to your accommodation in Arusha. Depending on your arrival time, you will hopefully have time to relax and prepare for the adventure of a lifetime. Busy Arusha is an essential part of safari life here in northern Tanzania and most travellers pass through at some stage." },
        { day: 2, title: "Day 2 Tarangire National Park", description: "Your Grant Expedition Safari guide will collect you from your accommodation after breakfast. You will then drive to Tarangire National Park. This transit drive is approximately two and a half hours on good tarmac roads. The Park is named after the Tarangire River which runs through it. This 'river of warthogs' is the only source of water for wildlife in the region during the dry season. The Park is well known for its elephant families, which can often be seen congregating by the river. You may also see giraffe, bushbuck, and hartebeest. These animals are closely followed by a range of predators, including lions and leopards. There are more breeding species of birds found in Tarangire than anywhere else on the planet! The huge and ancient Baobab trees can be seen here. Some of them are said to have lived for more than a thousand years. Lunch will be at a picnic site inside the Park. After your game drive, you will transit to your accommodation in Karatu." },
        { day: 3, title: "Day 3 Ngorongoro Crater to Serengeti", description: "After breakfast, you will drive up into the cooler regions of Ngorongoro Conservation Area. When you first see Ngorongoro Crater, it looks like a forgotten world. Concealed by the steep volcanic walls is a pristine wilderness including sweeping savannah, pockets of acacia woodland, and glistening lakes and swamps. The Crater was created when a large volcano exploded and collapsed in on itself two to three million years ago and it covers an area of 260 km². The Crater is famous for both its geological delights and for being a natural reserve that is home to some of the densest large mammal populations in the whole of the African continent. After you descend into the Crater, you quickly find yourself amongst large numbers of wildebeest, zebra, gazelle, and more than 500 bird species. The Crater provides you with the best chance of seeing the endangered black rhino. You will then transit through Ngorongoro Conservation Area, to the Serengeti, entering at the South of the Park." },
        { day: 4, title: "Day 4 Serengeti to Karatu", description: "The Serengeti is truly spectacular. It is famous for its vast open grasslands which allow for excellent sightings of wildlife. The Serengeti's climate and vegetation have remained largely untouched for millions of years. Whilst it boasts abundant wildlife, it is perhaps best known for the annual Great Migration. Vast numbers of wildebeest; accompanied by large numbers of zebra and antelope move in an annual pattern, constantly seeking fresh grazing. The migration can be found during any given month; you just need to know where to look! The question should really be about the 'best places' to see the animals during a certain time of year. In addition to the iconic landscapes, you have a good chance of encountering predators and you may see lion, cheetah and leopard. It is a truly life-changing experience. In the afternoon, you will start your journey back to Karatu, hopefully enjoying more wonder on the way!" },
        { day: 5, title: "Day 5 Lake Manyara National Park to Arusha", description: "After breakfast, you will drive to Lake Manyara National Park, a small but diverse park 120km west of Arusha. Everything you'll see here is on a different scale. It is both compact (this is one of the narrowest parks in Africa) and epic (the Great Rift Escarpment towers over Lake Manyara's western boundary). The park's namesake is a shallow, salt lake. It covers a large area of the park, flooding and drying with the seasons and is home to thousands of wading birds (including flamingos and over 500 other bird species). You may see baboon and elephant in the park's thick evergreen forest, and watch for the tree-climbing lions that have become famous throughout Africa. Picnic lunch in the park. After your game drive, you will say farewell to your Guide and will be dropped off at a place of your choosing e.g. Arusha, Kilimanjaro Airport or Arusha Airport. We hope you have enjoyed your adventure with Grant Expedition!" }
      ],
      exclusions: ["International flights (From/to home)", "Additional accommodation before and at the end of the tour", "Tips (Tipping guideline US$15.00 pp per day)", "Personal items (Souvenirs, travel insurance, visa fees, etc.)"],
      optionalAddons: [
        { name: "Balloon Safari", price: 500, description: "500USD per person" },
        { name: "Maasai Village Visit", price: 50, description: "50USD per vehicle" },
        { name: "Night Game Drive Tarangire or Lake Manyara", price: 120, description: "120USD per person"},
        { name: "Ngorongoro Crater Rim Walk", price: 30, description: "30USD per person" },
        { name: "Visit to the Olduvai Gorge and museum", price: 40, description: "40USD per person" }
      ]
    },
    {
      id: "1",
      title: translate("6-Day Mid-Range Highlights of Tanzania Safari", currentLanguage),
      image: "https://images.unsplash.com/photo-1623540550760-8a9b0659d6da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYWtlJTIwbWFueWFyYSUyMGZsYW1pbmdvc3xlbnwxfHx8fDE3NjM1NzI0OTF8MA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: translate("6 days / 5 nights", currentLanguage),
      price: 1899,
      description: translate("On this 6-day safari, you will experience the best Tanzania has to offer, including 2 nights in the Serengeti (home to 3 million animals). You will experience breathtaking wildlife in the midst of some of the most diverse landscapes.", currentLanguage),
      highlights: [
        translate("2 nights in Serengeti National Park", currentLanguage), 
        translate("Visit Ngorongoro Crater", currentLanguage), 
        translate("Tarangire National Park game drives", currentLanguage), 
        translate("Expert wildlife guides", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage), translate("Dinner", currentLanguage)],
      experienceType: "Wildlife Safari",
      destination: ["Serengeti National Park", "Ngorongoro Crater", "Tarangire National Park"],
      budgetLevel: "Mid-Range",
      durationDays: 6,
      isFamilyFriendly: true,
      availableDates: ["2024-01-15", "2024-02-20", "2024-03-10"],
      detailedDescription: translate("Experience the best of Tanzania on this comprehensive 6-day safari. Witness incredible wildlife including the Big Five, explore the vast Serengeti plains, descend into the Ngorongoro Crater, and discover the elephant herds of Tarangire. This mid-range safari offers comfortable accommodations and expert guides.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Arusha", description: "Transfer from the airport to your hotel in Arusha. Relax and acclimatize to the altitude." },
        { day: 2, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 3, title: "Ngorongoro Crater", description: "Descend into the Ngorongoro Crater for a full-day exploration. Witness the diverse wildlife and stunning landscapes." },
        { day: 4, title: "Tarangire National Park", description: "Morning game drive in Tarangire National Park. Observe elephants, giraffes, and other wildlife." },
        { day: 5, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 6, title: "Departure from Arusha", description: "Transfer to the airport for your departure." }
      ],
      exclusions: ["International flights", "Travel insurance", "Personal expenses"],
      optionalAddons: [
        { name: "Beach Extension", price: 500, description: "Add a 2-day beach extension in Zanzibar to relax on the beach and enjoy water sports." },
        { name: "Private Guide", price: 300, description: "Enjoy a private guide for the entire duration of your safari." }
      ]
    },
    {
      id: "2",
      title: translate("7-Day Mid-Range Epic Adventure", currentLanguage),
      image: "https://images.unsplash.com/photo-1534177616072-ef7dc120449d?w=400",
      rating: 5,
      duration: translate("7 days / 6 nights", currentLanguage),
      price: 2499,
      description: translate("On this 7-day safari, you will experience the best Tanzania has to offer, including 3 nights in the Serengeti. You will experience breathtaking wildlife in the midst of some of the most diverse landscapes.", currentLanguage),
      highlights: [
        translate("3 nights in the Serengeti", currentLanguage), 
        translate("Stay on the Crater Rim", currentLanguage), 
        translate("Ngorongoro Crater floor exploration", currentLanguage), 
        translate("Lake Manyara wildlife viewing", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage), translate("Dinner", currentLanguage)],
      experienceType: "Wildlife Safari",
      destination: ["Serengeti National Park", "Ngorongoro Crater", "Lake Manyara"],
      budgetLevel: "Mid-Range",
      durationDays: 7,
      isFamilyFriendly: true,
      availableDates: ["2024-01-10", "2024-02-15", "2024-03-05"],
      detailedDescription: translate("Embark on an epic 7-day adventure through Tanzania's most iconic wildlife destinations. Spend three nights in the legendary Serengeti, stay on the rim of Ngorongoro Crater, and explore the diverse ecosystems of Lake Manyara. Perfect for wildlife enthusiasts seeking an immersive safari experience.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Arusha", description: "Transfer from the airport to your hotel in Arusha. Relax and acclimatize to the altitude." },
        { day: 2, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 3, title: "Ngorongoro Crater", description: "Descend into the Ngorongoro Crater for a full-day exploration. Witness the diverse wildlife and stunning landscapes." },
        { day: 4, title: "Lake Manyara", description: "Morning game drive in Lake Manyara. Observe elephants, giraffes, and other wildlife." },
        { day: 5, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 6, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 7, title: "Departure from Arusha", description: "Transfer to the airport for your departure." }
      ],
      exclusions: ["International flights", "Travel insurance", "Personal expenses"],
      optionalAddons: [
        { name: "Beach Extension", price: 500, description: "Add a 2-day beach extension in Zanzibar to relax on the beach and enjoy water sports." },
        { name: "Private Guide", price: 300, description: "Enjoy a private guide for the entire duration of your safari." }
      ]
    },
    {
      id: "3",
      title: translate("8-Day Mid-Range Ndutu Migration Footsteps (Dec to April)", currentLanguage),
      image: "https://images.unsplash.com/photo-1580145575237-75fec2a0320b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkZWJlZXN0JTIwbWlncmF0aW9uJTIwc2VyZW5nZXRpfGVufDF8fHx8MTc2MzU3MjQ5M3ww&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: translate("8 days / 7 nights", currentLanguage),
      price: 1699,
      description: translate("This 8-day safari includes an opportunity to see the Great Migration. At this time of year (December to April), the Migration is in Ndutu (part of Ngorongoro Conservation Area) and Southern Serengeti.", currentLanguage),
      highlights: [
        translate("Witness the Great Migration", currentLanguage), 
        translate("Calving season in Ndutu", currentLanguage), 
        translate("Predator-prey interactions", currentLanguage), 
        translate("Southern Serengeti exploration", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage), translate("Dinner", currentLanguage)],
      experienceType: "Great Migration",
      destination: ["Serengeti National Park", "Ngorongoro Conservation Area"],
      budgetLevel: "Mid-Range",
      durationDays: 8,
      isFamilyFriendly: true,
      availableDates: ["2024-01-20", "2024-02-25", "2024-03-15"],
      detailedDescription: translate("Follow the Great Migration during calving season in this spectacular 8-day safari. Witness thousands of wildebeest giving birth in the Ndutu region while predators circle nearby. This is one of nature's most dramatic spectacles, available only from December to April.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Arusha", description: "Transfer from the airport to your hotel in Arusha. Relax and acclimatize to the altitude." },
        { day: 2, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 3, title: "Ngorongoro Crater", description: "Descend into the Ngorongoro Crater for a full-day exploration. Witness the diverse wildlife and stunning landscapes." },
        { day: 4, title: "Ndutu Migration Footsteps", description: "Witness the Great Migration in Ndutu during calving season. Observe predator-prey interactions and the birth of wildebeest." },
        { day: 5, title: "Southern Serengeti", description: "Morning game drive in Southern Serengeti. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 6, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 7, title: "Serengeti National Park", description: "Morning game drive in Serengeti National Park. Enjoy sightings of lions, elephants, and other wildlife." },
        { day: 8, title: "Departure from Arusha", description: "Transfer to the airport for your departure." }
      ],
      exclusions: ["International flights", "Travel insurance", "Personal expenses"],
      optionalAddons: [
        { name: "Beach Extension", price: 500, description: "Add a 2-day beach extension in Zanzibar to relax on the beach and enjoy water sports." },
        { name: "Private Guide", price: 300, description: "Enjoy a private guide for the entire duration of your safari." }
      ]
    },
    {
      id: "4",
      title: translate("5 Days Mount Kilimanjaro Marangu Route", currentLanguage),
      image: "https://images.unsplash.com/photo-1690558026670-af8b444dea2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWxpbWFuamFybyUyMG1hcmFuZ3UlMjByb3V0ZXxlbnwxfHx8fDE3NjM1NzI0OTF8MA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: translate("5 days / 4 nights", currentLanguage),
      price: 1599,
      description: translate("Marangu Route, commonly known as the Coca Cola route is more popular because it can be done in fewer days and has permanent sleep huts at the campsites.", currentLanguage),
      highlights: [
        translate("Summit Africa's highest peak", currentLanguage), 
        translate("Hut accommodations", currentLanguage), 
        translate("Experienced mountain guides", currentLanguage), 
        translate("Gradual ascent profile", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage), translate("Dinner", currentLanguage)],
      experienceType: "Mountain Trekking",
      destination: ["Mount Kilimanjaro"],
      budgetLevel: "Mid-Range",
      durationDays: 5,
      isFamilyFriendly: false,
      availableDates: ["2024-01-12", "2024-02-18", "2024-03-08"],
      detailedDescription: translate("Climb Kilimanjaro via the popular Marangu Route, the only route with hut accommodations. Known as the 'Coca-Cola Route', this 5-day trek offers a more comfortable climbing experience with sleeping huts instead of tents. Reach the summit of Africa's highest mountain at 5,895 meters.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Moshi", description: "Transfer from the airport to your hotel in Moshi. Relax and acclimatize to the altitude." },
        { day: 2, title: "Day 1: Marangu Gate to Mandara Hut", description: "Start your trek at Marangu Gate and hike to Mandara Hut (3,050m). Enjoy the views of Mount Kilimanjaro." },
        { day: 3, title: "Day 2: Mandara Hut to Horombo Hut", description: "Hike from Mandara Hut to Horombo Hut (3,700m). Enjoy the stunning views of the surrounding mountains." },
        { day: 4, title: "Day 3: Horombo Hut to Kibo Hut", description: "Hike from Horombo Hut to Kibo Hut (4,700m). Enjoy the acclimatization process and the stunning views of the summit." },
        { day: 5, title: "Day 4: Kibo Hut to Uhuru Peak", description: "Hike from Kibo Hut to Uhuru Peak (5,895m). Enjoy the summit and the views of the surrounding landscape." },
        { day: 6, title: "Day 5: Descent to Marangu Gate", description: "Descend from Uhuru Peak to Marangu Gate. Enjoy the views of the surrounding landscape and the descent." }
      ],
      exclusions: ["CONTACT_FOR_INFO"],
      optionalAddons: [
        { name: "CONTACT_FOR_INFO", price: 0, description: "" }
      ],
      contactForDetails: true
    },
    {
      id: "5",
      title: translate("6 Days Mount Kilimanjaro Machame Route", currentLanguage),
      image: "https://images.unsplash.com/photo-1668693303265-ee8d1066e4f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWxpbWFuamFybyUyMG1hY2hhbWUlMjByb3V0ZXxlbnwxfHx8fDE3NjM1NzI0OTJ8MA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: translate("6 days / 5 nights", currentLanguage),
      price: 2199,
      description: translate("The Machame route, also known as the Whisky Route is one of the most scenic and recommended routes on Kilimanjaro.", currentLanguage),
      highlights: [
        translate("Scenic Whisky Route", currentLanguage), 
        translate("Better acclimatization", currentLanguage), 
        translate("Stunning mountain vistas", currentLanguage), 
        translate("High summit success rate", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage), translate("Dinner", currentLanguage)],
      experienceType: "Mountain Trekking",
      destination: ["Mount Kilimanjaro"],
      budgetLevel: "Mid-Range",
      durationDays: 6,
      isFamilyFriendly: false,
      availableDates: ["2024-01-08", "2024-02-12", "2024-03-03"],
      detailedDescription: translate("Conquer Kilimanjaro via the stunning Machame Route, known as the 'Whisky Route'. This 6-day trek offers spectacular scenery and better acclimatization than shorter routes, resulting in higher summit success rates. Experience diverse climate zones from rainforest to arctic conditions.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Moshi", description: "Transfer from the airport to your hotel in Moshi. Relax and acclimatize to the altitude." },
        { day: 2, title: "Day 1: Machame Gate to Shira 1 Camp", description: "Start your trek at Machame Gate and hike to Shira 1 Camp (3,840m). Enjoy the views of Mount Kilimanjaro." },
        { day: 3, title: "Day 2: Shira 1 Camp to Shira 2 Camp", description: "Hike from Shira 1 Camp to Shira 2 Camp (4,000m). Enjoy the stunning views of the surrounding mountains." },
        { day: 4, title: "Day 3: Shira 2 Camp to Lava Tower Camp", description: "Hike from Shira 2 Camp to Lava Tower Camp (4,630m). Enjoy the acclimatization process and the stunning views of the summit." },
        { day: 5, title: "Day 4: Lava Tower Camp to Uhuru Peak", description: "Hike from Lava Tower Camp to Uhuru Peak (5,895m). Enjoy the summit and the views of the surrounding landscape." },
        { day: 6, title: "Day 5: Descent to Machame Gate", description: "Descend from Uhuru Peak to Machame Gate. Enjoy the views of the surrounding landscape and the descent." }
      ],
      exclusions: ["CONTACT_FOR_INFO"],
      optionalAddons: [
        { name: "CONTACT_FOR_INFO", price: 0, description: "" }
      ],
      contactForDetails: true
    },
    {
      id: "6",
      title: translate("8 Days Mount Kilimanjaro Lemosho Route", currentLanguage),
      image: "https://images.unsplash.com/photo-1703874567931-ab49447588cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWxpbWFuamFybyUyMGxlbW9zaG8lMjB0cmVrfGVufDF8fHx8MTc2MzU3MjQ5Mnww&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: translate("8 days / 7 nights", currentLanguage),
      price: 2799,
      description: translate("As a newer route, it is more remote and arguably more beautiful, but a bit longer and slightly more expensive.", currentLanguage),
      highlights: [
        translate("Most scenic Kilimanjaro route", currentLanguage), 
        translate("Remote wilderness experience", currentLanguage), 
        translate("Excellent acclimatization", currentLanguage), 
        translate("Highest success rate", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage), translate("Dinner", currentLanguage)],
      experienceType: "Mountain Trekking",
      destination: ["Mount Kilimanjaro"],
      budgetLevel: "Luxury / Premium",
      durationDays: 8,
      isFamilyFriendly: false,
      availableDates: ["2024-07-15", "2024-08-20", "2024-09-10"],
      detailedDescription: translate("Experience the most beautiful and remote route up Kilimanjaro. The 8-day Lemosho Route offers the best acclimatization and highest summit success rates. Trek through pristine wilderness with fewer crowds and breathtaking panoramic views.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Moshi", description: "Transfer from the airport to your hotel in Moshi. Relax and acclimatize to the altitude." },
        { day: 2, title: "Day 1: Lemosho Gate to Shira 1 Camp", description: "Start your trek at Lemosho Gate and hike to Shira 1 Camp (3,840m). Enjoy the views of Mount Kilimanjaro." },
        { day: 3, title: "Day 2: Shira 1 Camp to Shira 2 Camp", description: "Hike from Shira 1 Camp to Shira 2 Camp (4,000m). Enjoy the stunning views of the surrounding mountains." },
        { day: 4, title: "Day 3: Shira 2 Camp to Lava Tower Camp", description: "Hike from Shira 2 Camp to Lava Tower Camp (4,630m). Enjoy the acclimatization process and the stunning views of the summit." },
        { day: 5, title: "Day 4: Lava Tower Camp to Uhuru Peak", description: "Hike from Lava Tower Camp to Uhuru Peak (5,895m). Enjoy the summit and the views of the surrounding landscape." },
        { day: 6, title: "Day 5: Descent to Machame Gate", description: "Descend from Uhuru Peak to Machame Gate. Enjoy the views of the surrounding landscape and the descent." }
      ],
      exclusions: ["CONTACT_FOR_INFO"],
      optionalAddons: [
        { name: "CONTACT_FOR_INFO", price: 0, description: "" }
      ],
      contactForDetails: true
    },
    {
      id: "7",
      title: translate("Zanzibar 2 Days 1 Night Package", currentLanguage),
      image: "https://images.unsplash.com/photo-1699955376108-9274ed93d1d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMHN0b25lJTIwdG93bnxlbnwxfHx8fDE3NjM1NzI0OTN8MA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: translate("2 days / 1 night", currentLanguage),
      price: 1999,
      description: translate("This package is for you if you only have 2 days and want to know and explore Zanzibar. Package includes Hotel, round trip Airport transfers, and adventurous activities.", currentLanguage),
      highlights: [
        translate("Beach relaxation", currentLanguage), 
        translate("Stone Town tour", currentLanguage), 
        translate("Spice plantation visit", currentLanguage), 
        translate("Airport transfers included", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage)],
      experienceType: "Beach Holiday",
      destination: ["Zanzibar"],
      budgetLevel: "Mid-Range",
      durationDays: 2,
      isFamilyFriendly: true,
      availableDates: ["2024-01-05", "2024-02-10", "2024-03-01"],
      detailedDescription: translate("Perfect for travelers with limited time, this 2-day Zanzibar package offers a taste of the Spice Islands. Explore historic Stone Town, relax on pristine beaches, and visit aromatic spice plantations. Includes hotel accommodation and all transfers.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Zanzibar", description: "Transfer from the airport to your hotel in Zanzibar. Relax and acclimatize to the island." },
        { day: 2, title: "Stone Town Tour", description: "Explore historic Stone Town, visit spice plantations, and relax on the beach." },
        { day: 3, title: "Departure from Zanzibar", description: "Transfer to the airport for your departure." }
      ],
      exclusions: ["International flights", "Travel insurance", "Personal expenses"],
      optionalAddons: [
        { name: "Beach Extension", price: 500, description: "Add a 2-day beach extension in Zanzibar to relax on the beach and enjoy water sports." },
        { name: "Private Guide", price: 300, description: "Enjoy a private guide for the entire duration of your stay." }
      ]
    },
    {
      id: "8",
      title: translate("Zanzibar 3 Days 2 Nights Package", currentLanguage),
      image: "https://images.unsplash.com/photo-1665448714182-21df43995ebc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGRpdmluZyUyMHNub3JrZWxpbmd8ZW58MXx8fHwxNzYzNTcyNDkzfDA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: translate("3 days / 2 nights", currentLanguage),
      price: 3499,
      description: translate("The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 3 days.", currentLanguage),
      highlights: [
        translate("Snorkeling & diving", currentLanguage), 
        translate("Prison Island excursion", currentLanguage), 
        translate("Sunset dhow cruise", currentLanguage), 
        translate("Water sports activities", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage)],
      experienceType: "Beach Holiday",
      destination: ["Zanzibar"],
      budgetLevel: "Luxury / Premium",
      durationDays: 3,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: translate("Enjoy a comprehensive Zanzibar beach experience with this 3-day package. Snorkel in crystal-clear waters, visit Prison Island to see giant tortoises, sail on a traditional dhow at sunset, and enjoy various water sports. All activities, accommodation, and transfers included.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Zanzibar", description: "Transfer from the airport to your hotel in Zanzibar. Relax and acclimatize to the island." },
        { day: 2, title: "Snorkeling & Diving", description: "Snorkel in crystal-clear waters and explore the underwater world of Zanzibar." },
        { day: 3, title: "Prison Island Excursion", description: "Visit Prison Island to see giant tortoises and enjoy the natural beauty of the island." },
        { day: 4, title: "Sunset Dhow Cruise", description: "Sail on a traditional dhow at sunset and enjoy the views of the Indian Ocean." },
        { day: 5, title: "Departure from Zanzibar", description: "Transfer to the airport for your departure." }
      ],
      exclusions: ["International flights", "Travel insurance", "Personal expenses"],
      optionalAddons: [
        { name: "Beach Extension", price: 500, description: "Add a 2-day beach extension in Zanzibar to relax on the beach and enjoy water sports." },
        { name: "Private Guide", price: 300, description: "Enjoy a private guide for the entire duration of your stay." }
      ]
    },
    {
      id: "9",
      title: translate("Zanzibar 4 Days 3 Nights Package", currentLanguage),
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400",
      rating: 5,
      duration: translate("4 days / 3 nights", currentLanguage),
      price: 2999,
      description: translate("The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 4 days.", currentLanguage),
      highlights: [
        translate("Fully customizable itinerary", currentLanguage), 
        translate("Choose your destinations", currentLanguage), 
        translate("Flexible accommodation options", currentLanguage), 
        translate("Private or group tours available", currentLanguage)
      ],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: [translate("Breakfast", currentLanguage), translate("Lunch", currentLanguage), translate("Dinner", currentLanguage)],
      experienceType: "Beach Holiday",
      destination: ["Zanzibar"],
      budgetLevel: "Luxury / Premium",
      durationDays: 4,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: translate("The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 4 days.", currentLanguage),
      dayByDay: [
        { day: 1, title: "Arrival in Zanzibar", description: "Transfer from the airport to your hotel in Zanzibar. Relax and acclimatize to the island." },
        { day: 2, title: "Stone Town Tour", description: "Explore historic Stone Town, visit spice plantations, and relax on the beach." },
        { day: 3, title: "Snorkeling & Diving", description: "Snorkel in crystal-clear waters and explore the underwater world of Zanzibar." },
        { day: 4, title: "Prison Island Excursion", description: "Visit Prison Island to see giant tortoises and enjoy the natural beauty of the island." },
        { day: 5, title: "Sunset Dhow Cruise", description: "Sail on a traditional dhow at sunset and enjoy the views of the Indian Ocean." },
        { day: 6, title: "Departure from Zanzibar", description: "Transfer to the airport for your departure." }
      ],
      exclusions: ["International flights", "Travel insurance", "Personal expenses"],
      optionalAddons: [
        { name: "Beach Extension", price: 500, description: "Add a 2-day beach extension in Zanzibar to relax on the beach and enjoy water sports." },
        { name: "Private Guide", price: 300, description: "Enjoy a private guide for the entire duration of your stay." }
      ]
    },
    {
      id: "14",
      title: "7 Day Western corridor Wildebeest Migration Safari",
      image: "https://images.unsplash.com/photo-1741850820274-5457a736b23a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncnVtZXRpJTIwcml2ZXIlMjBzZXJlbmdldGl8ZW58MXx8fHwxNzYzNTcyNDk1fDA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "7 days / 6 nights",
      price: 1799,
      description: "This expedition will take you to a part of the Serengeti known as the Western Corridor. The main feature of this area is the two Rivers: the Grumeti and the Mbalageti.This area sustains a very good permanent wildlife population, including all the predators, zebra and wildebeest. There is also a wide variety of birdlife. The migration passes roughly between May and July, pausing to gather momentum before crossing the crocodile-rich waters of the Grumeti River.",
      highlights: ["Park fees included", "Professional driver/guide", "Round trip airport transfer", "All activities included"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast", "Lunch", "Dinner"],
      experienceType: "Great Migration",
      destination: ["Serengeti National Park"],
      budgetLevel: "Mid-Range",
      durationDays: 7,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "This expedition will take you to a part of the Serengeti known as the Western Corridor. The main feature of this area is the two Rivers: the Grumeti and the Mbalageti.This area sustains a very good permanent wildlife population, including all the predators, zebra and wildebeest. There is also a wide variety of birdlife. The migration passes roughly between May and July, pausing to gather momentum before crossing the crocodile-rich waters of the Grumeti River.",
      dayByDay: [
        { day: 1, title: "Day 1 Arrival in Arusha", description: "You will be picked up from the airport by a Grant Expeditions representative and conveyed to your accommodation in Arusha where you will overnight, relax, and prepare in anticipation of the adventures to come." },
        { day: 2, title: "Day: 2 Tarangire National Park", description: "In the morning you will be collected from your lodge in Arusha by our personal safari guide. We set out for Tarangire National Park on a good tarmac road across gently rolling Masai plains with scattered acacia trees. As we zip along we pass many Masai in their colorful dress walking on the roadside, riding bicycles, herding cattle, and driving donkey’s carts. Tarangire National Park, well known for its large elephant herds, is also host to a multitude of other creatures. From the open roof of our state of the art safari jeep, we experience the seasonal swamps, savanna, and life-giving Tarangire River endeavoring to encounter a multitude of creatures from zebra to wildebeest, buffalo, elephant, and giraffe, to name but a few. It is possible we will glimpse lion stalking prey or leopards watching, relaxing in the trees above. After a full day in the park we will drive to the excellently appointed lodge where we enjoy dinner in the aesthetically delightful restaurant, relax, and spend the night in her capacious rooms." },
        { day: 3, title: "Day: 3 Ngorongoro Crater", description: "Rise and shine! It is an early departure to the lush highlands of the Ngorongoro Conservation Area, a UNESCO World Heritage Site. Once you have reached the crater rim, you will drive down a steep track into the 600 m deep caldera to see a range of animals and birds. The caldera (collapsed volcano) is home to over 25,000 mammals ranging from the “Big Five” (lion, elephant, buffalo, rhino, leopard) and more than 500 species of birds. After an extensive game drive and a picnic lunch in the crater, you will return to Arusha, where you will arrive in the early evening." },
        
      ],
      exclusions: ["International flights (From/to home)", "Additional accommodation before and at the end of the tour", "Tips (Tipping guideline US$15.00 pp per day)", "Personal items (Souvenirs, travel insurance, visa fees, etc.)"],
      optionalAddons: [
        { name: "Balloon Safari", price: 500, description: "500USD per person" },
        { name: "Maasai Village Visit", price: 50, description: "50USD per vehicle" },
        { name: "Night Game Drive Tarangire or Lake Manyara", price: 120, description: "120USD per person"},
        { name: "Ngorongoro Crater Rim Walk", price: 30, description: "30USD per person" },
        { name: "Visit to the Olduvai Gorge and museum", price: 40, description: "40USD per person" }
      ]
    },
    {
      id: "15",
      title: "10 days great wildebeest Mara river crossing",
      image: "https://images.unsplash.com/photo-1536798479686-92e5fb2586d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJhJTIwcml2ZXIlMjBjcm9zc2luZ3xlbnwxfHx8fDE3NjM1NzI0OTR8MA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "10 days / 9 nights",
      price: 1899,
      description: "This dream itinerary, specially designed to follow the great migration, takes us to the heart of this majestical Earthly event. With four nights on The Serengeti we are afforded the opportunity to take in the vast Serengeti plains and also to spend some days witnessing the great migration, found in the region of northern tip of the Serengeti from August to october.",
      highlights: ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast", "Lunch", "Dinner"],
      experienceType: "Great Migration",
      destination: ["Serengeti National Park"],
      budgetLevel: "Mid-Range",
      durationDays: 10,
      isFamilyFriendly: false,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "This dream itinerary, specially designed to follow the great migration, takes us to the heart of this majestical Earthly event. With four nights on The Serengeti we are afforded the opportunity to take in the vast Serengeti plains and also to spend some days witnessing the great migration, found in the region of northern tip of the Serengeti from August to October.",
      dayByDay: [
        { day: 1, title: "Day 1 Arrival in Arusha", description: "You will be picked up from the airport by a Grant Expedition representative and driven to your accommodation in Arusha. Depending on your arrival time, you will hopefully have time to relax and prepare for the adventure of a lifetime. Busy Arusha is an essential part of safari life here in northern Tanzania and most travellers pass through at some stage." },
        { day: 2, title: "Day 2 Tarangire National Park", description: "Your Grant Expedition Safari guide will collect you from your accommodation after breakfast. You will then drive to Tarangire National Park. This transit drive is approximately two and a half hours on good tarmac roads. The Park is named after the Tarangire River which runs through it. This ‘river of warthogs’ is the only source of water for wildlife in the region during the dry season. The Park is well known for its elephant families, which can often be seen congregating by the river. You may also see giraffe, bushbuck, and hartebeest. These animals are closely followed by a range of predators, including lions and leopards. There are more breeding species of birds found in Tarangire than anywhere else on the planet! The huge and ancient Baobab trees can be seen here. Some of them are said to have lived for more than a thousand years. Lunch will be at a picnic site inside the Park. After your game drive, you will transit to your accommodation in Karatu." },
        { day: 3, title: "Day 3 Ngorongoro Crater to Serengeti", description: "After breakfast, you will drive up into the cooler regions of Ngorongoro Conservation Area. When you first see Ngorongoro Crater, it looks like a forgotten world. Concealed by the steep volcanic walls is a pristine wilderness including sweeping savannah, pockets of acacia woodland, and glistening lakes and swamps. The Crater was created when a large volcano exploded and collapsed in on itself two to three million years ago and it covers an area of 260 km². The Crater is famous for both its geological delights and for being a natural reserve that is home to some of the densest large mammal populations in the whole of the African continent. After you descend into the Crater, you quickly find yourself amongst large numbers of wildebeest, zebra, gazelle, and more than 500 bird species. The Crater provides you with the best chance of seeing the endangered black rhino. You will then transit through Ngorongoro Conservation Area, to the Serengeti, entering at the South of the Park." },
        { day: 4, title: "Day 4 Serengeti to Karatu", description: "The Serengeti is truly spectacular. It is famous for its vast open grasslands which allow for excellent sightings of wildlife. The Serengeti’s climate and vegetation have remained largely untouched for millions of years. Whilst it boasts abundant wildlife, it is perhaps best known for the annual Great Migration. Vast numbers of wildebeest; accompanied by large numbers of zebra and antelope move in an annual pattern, constantly seeking fresh grazing. The migration can be found during any given month; you just need to know where to look! The question should really be about the ‘best places’ to see the animals during a certain time of year. In addition to the iconic landscapes, you have a good chance of encountering predators and you may see lion, cheetah and leopard. It is a truly life-changing experience. In the afternoon, you will start your journey back to Karatu, hopefully enjoying more wonder on the way!" },
        { day: 5, title: "Day 5 Lake Manyara National Park to Arusha", description: "After breakfast, you will drive to Lake Manyara National Park, a small but diverse park 120km west of Arusha. Everything you’ll see here is on a different scale. It is both compact (this is one of the narrowest parks in Africa) and epic (the Great Rift Escarpment towers over Lake Manyara’s western boundary). The park’s namesake is a shallow, salt lake. It covers a large area of the park, flooding and drying with the seasons and is home to thousands of wading birds (including flamingos and over 500 other bird species). You may see baboon and elephant in the park’s thick evergreen forest, and watch for the tree-climbing lions that have become famous throughout Africa. Picnic lunch in the park. After your game drive, you will say farewell to your Guide and will be dropped off at a place of your choosing e.g. Arusha, Kilimanjaro Airport or Arusha Airport. We hope you have enjoyed your adventure with Grant Expedition!" }
      ],
      exclusions: ["International flights (From/to home)", "Additional accommodation before and at the end of the tour", "Tips (Tipping guideline US$15.00 pp per day)", "Personal items (Souvenirs, travel insurance, visa fees, etc.)"],
      optionalAddons: [
        { name: "Balloon Safari", price: 500, description: "500USD per person" },
        { name: "Maasai Village Visit", price: 50, description: "50USD per vehicle" },
        { name: "Night Game Drive Tarangire or Lake Manyara", price: 120, description: "120USD per person"},
        { name: "Ngorongoro Crater Rim Walk", price: 30, description: "30USD per person" },
        { name: "Visit to the Olduvai Gorge and museum", price: 40, description: "40USD per person" }
      ]
    },
    {
      id: "16",
      title: "Zanzibar 5 Days 4 Nights Package",
      image: "https://images.unsplash.com/photo-1577455486223-089171b4572f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzYzNDc5NTY1fDA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "5 days / 4 nights",
      price: 1799,
      description: "This package suits you if you will visit Zanzibar for 5 days. The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 5 days. Also, you can contact us on Whatsapp or Email to customize the package to meet your interests!",
      highlights: ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast", "Lunch"],
      experienceType: "Beach Holiday",
      destination: ["Zanzibar"],
      budgetLevel: "Luxury / Premium",
      durationDays: 5,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "This package suits you if you will visit Zanzibar for 5 days. The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 5 days. Also, you can contact us on Whatsapp or Email to customize the package to meet your interests!",
      dayByDay: [
        { day: 1, title: "Day 1 Title", description: "Day 1 description. Content to be added." },
        { day: 2, title: "Day 2 Title", description: "Day 2 description. Content to be added." },
        { day: 3, title: "Day 3 Title", description: "Day 3 description. Content to be added." },
        { day: 4, title: "Day 4 Title", description: "Day 4 description. Content to be added." }
      ],
      exclusions: ["Item 1", "Item 2", "Item 3"],
      optionalAddons: [
        { name: "Optional Add-on 1", price: 100, description: "Description for add-on 1. Content to be added." },
        { name: "Optional Add-on 2", price: 200, description: "Description for add-on 2. Content to be added." }
      ]
    },
    {
      id: "17",
      title: "Zanzibar 6 Days 5 Nights Package",
      image: "https://images.unsplash.com/photo-1707296450219-2d9cc08bdef0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMHN1bnNldCUyMGRob3d8ZW58MXx8fHwxNzYzNTcyNDk0fDA&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "6 days / 5 nights",
      price: 3299,
      description: "This package suits you if you will visit Zanzibar for 6 days. The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 6 days. Also, you can contact us on Whatsapp or Email to customize the package to meet your interests!",
      highlights: ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast", "Lunch", "Dinner"],
      experienceType: "Beach Holiday",
      destination: ["Zanzibar"],
      budgetLevel: "Luxury / Premium",
      durationDays: 6,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "This package suits you if you will visit Zanzibar for 6 days. The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 6 days. Also, you can contact us on Whatsapp or Email to customize the package to meet your interests!",
      dayByDay: [
        { day: 1, title: "Day 1 Title", description: "Day 1 description. Content to be added." },
        { day: 2, title: "Day 2 Title", description: "Day 2 description. Content to be added." },
        { day: 3, title: "Day 3 Title", description: "Day 3 description. Content to be added." },
        { day: 4, title: "Day 4 Title", description: "Day 4 description. Content to be added." },
        { day: 5, title: "Day 5 Title", description: "Day 5 description. Content to be added." },
        { day: 6, title: "Day 6 Title", description: "Day 6 description. Content to be added." },
        { day: 7, title: "Day 7 Title", description: "Day 7 description. Content to be added." },
        { day: 8, title: "Day 8 Title", description: "Day 8 description. Content to be added." },
        { day: 9, title: "Day 9 Title", description: "Day 9 description. Content to be added." }
      ],
      exclusions: ["Item 1", "Item 2", "Item 3"],
      optionalAddons: [
        { name: "Optional Add-on 1", price: 100, description: "Description for add-on 1. Content to be added." },
        { name: "Optional Add-on 2", price: 200, description: "Description for add-on 2. Content to be added." }
      ]
    },
    {
      id: "18",
      title: "Zanzibar 7 Days 6 Nights Package",
      image: "https://images.unsplash.com/photo-1688904851329-c41d0a57f536?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6YW56aWJhciUyMHdhdGVyJTIwc3BvcnRzfGVufDF8fHx8MTc2MzU3MjQ5NHww&ixlib=rb-4.1.0&q=80&w=400",
      rating: 5,
      duration: "7 days / 6 nights",
      price: 1399,
      description: "This package suits you if you will visit Zanzibar for 7 days. The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 7 days. Also, you can contact us on Whatsapp or Email to customize the package to meet your interests!",
      highlights: ["Highlight 1", "Highlight 2", "Highlight 3", "Highlight 4"],
      includesAccommodation: true,
      includesTransport: true,
      includedMeals: ["Breakfast"],
      experienceType: "Beach Holiday",
      destination: ["Zanzibar"],
      budgetLevel: "Budget / Economy",
      durationDays: 7,
      isFamilyFriendly: true,
      availableDates: ["2024-01-01", "2024-02-01", "2024-03-01"],
      detailedDescription: "This package suits you if you will visit Zanzibar for 7 days. The package includes Hotels, Airport transfers, adventurous activities. We make sure you are stress-free to plan your Zanzibar vacation in terms of tours and activities for your 7 days. Also, you can contact us on Whatsapp or Email to customize the package to meet your interests!",
      dayByDay: [
        { day: 1, title: "Day 1 Title", description: "Day 1 description. Content to be added." },
        { day: 2, title: "Day 2 Title", description: "Day 2 description. Content to be added." },
        { day: 3, title: "Day 3 Title", description: "Day 3 description. Content to be added." }
      ],
      exclusions: ["Item 1", "Item 2", "Item 3"],
      optionalAddons: [
        { name: "Optional Add-on 1", price: 100, description: "Description for add-on 1. Content to be added." },
        { name: "Optional Add-on 2", price: 200, description: "Description for add-on 2. Content to be added." }
      ]
    },
  ];

  const [tours, setTours] = useState(allTours);

  const applyFilters = () => {
    let filtered = [...allTours];

    if (filters.experienceType.length > 0) {
      filtered = filtered.filter(tour => filters.experienceType.includes(tour.experienceType));
    }

    if (filters.duration.length > 0) {
      filtered = filtered.filter(tour => {
        if (filters.duration.includes("1–3 days") && tour.durationDays <= 3) return true;
        if (filters.duration.includes("4–6 days") && tour.durationDays >= 4 && tour.durationDays <= 6) return true;
        if (filters.duration.includes("7–9 days") && tour.durationDays >= 7 && tour.durationDays <= 9) return true;
        if (filters.duration.includes("10+ days") && tour.durationDays >= 10) return true;
        return false;
      });
    }

    if (filters.budget.length > 0) {
      filtered = filtered.filter(tour => filters.budget.includes(tour.budgetLevel));
    }

    if (filters.destination.length > 0) {
      filtered = filtered.filter(tour => 
        tour.destination.some(dest => filters.destination.includes(dest))
      );
    }

    if (filters.showFamilyFriendly) {
      filtered = filtered.filter(tour => tour.isFamilyFriendly);
    }

    setTours(filtered);
    setShowFilterModal(false);
  };

  const resetFilters = () => {
    setFilters({
      experienceType: [],
      duration: [],
      budget: [],
      destination: [],
      showAvailableOnly: false,
      showFamilyFriendly: false,
      includeBeachExtension: false,
    });
    setTours(allTours);
  };

  const toggleFilter = (category: keyof typeof filters, value: string) => {
    setFilters(prev => {
      const currentValues = prev[category] as string[];
      if (currentValues.includes(value)) {
        return { ...prev, [category]: currentValues.filter(v => v !== value) };
      } else {
        return { ...prev, [category]: [...currentValues, value] };
      }
    });
  };

  return (
    <div className="bg-white min-h-screen w-full">
      <SharedHeader />

      {/* Hero Section */}
      <div className="py-8 md:py-16 px-4 md:px-8 lg:px-[75px]">
        <div className="max-w-[1200px] mx-auto text-center">
          <h1 className="font-['Volkhov:Regular',sans-serif] text-[32px] md:text-[40px] lg:text-[48px] text-[#97756e] mb-4 px-2">
            Our Tour Packages
          </h1>
          <p className="font-['Inter:Regular',sans-serif] text-[14px] md:text-[16px] lg:text-[18px] text-[#5E6282] max-w-[700px] mx-auto px-4">
            Experience safaris designed by those who call Tanzania home—crafted with care, cultural insight, and a passion for sharing the country's untamed beauty.
          </p>
        </div>

        {/* Tour Categories */}
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 lg:gap-8 mt-8 md:mt-12 mb-6 md:mb-8">
          {tourCategories.map((category, index) => (
            <div 
              key={index} 
              className="flex flex-col items-center gap-2 cursor-pointer group w-[80px] md:w-[90px]"
              onClick={() => {
                const categoryKey = category.name.replace(translate("", currentLanguage), "").trim();
                const englishKey = Object.keys(categoryDetails).find(key => 
                  translate(key, currentLanguage) === category.name || key === category.type
                );
                if (englishKey && categoryDetails[englishKey]) {
                  setSelectedCategory(categoryDetails[englishKey]);
                  setShowCategoryModal(true);
                }
              }}
            >
              <div className="w-[70px] h-[70px] md:w-[90px] md:h-[90px] rounded-full overflow-hidden border-4 border-gray-200 group-hover:border-[#97756e] transition-colors">
                <ImageWithFallback
                  alt={category.name}
                  className="w-full h-full object-cover"
                  src={category.image}
                />
              </div>
              <p className="font-['Inter:Regular',sans-serif] text-[10px] md:text-[12px] text-center text-[#5E6282] max-w-[100px] group-hover:text-[#97756e] transition-colors">
                {category.name}
              </p>
            </div>
          ))}
        </div>

        {/* Filter Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setShowFilterModal(true)}
            className="bg-[#97756e] hover:bg-[#8a6961] text-white px-8 py-3 rounded-full flex items-center gap-2 transition-colors"
          >
            <Filter size={20} />
            <span className="font-['Volkhov:Regular',sans-serif] text-[18px]">Filter Tours</span>
          </button>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-12">
          {tours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-[20px] shadow-md overflow-hidden hover:shadow-xl transition-shadow flex flex-col"
            >
              <div className="h-[200px] overflow-hidden">
                <ImageWithFallback
                  alt={tour.title}
                  className="w-full h-full object-cover"
                  src={tour.image}
                />
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-['Volkhov:Regular',sans-serif] text-[20px] text-[#1E1D4C] mb-2">
                  {tour.title}
                </h3>
                
                {/* Rating */}
                <div className="flex gap-1 mb-3">
                  {[...Array(tour.rating)].map((_, i) => (
                    <svg key={i} className="w-4 h-4" fill="#FFC107" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282] mb-4 line-clamp-3 flex-grow">
                  {tour.duration}<br/>
                  {tour.description}
                </p>

                <div className="flex gap-2 mt-auto">
                  <button
                    onClick={() => navigate('/book/start')}
                    className="flex-1 bg-[#97756e] hover:bg-[#8a6961] text-white py-2 px-4 rounded-full font-['Volkhov:Regular',sans-serif] text-[14px] transition-colors"
                  >
                    Book Now
                  </button>
                  <button
                    onClick={() => setSelectedTour(tour)}
                    className="flex-1 bg-white hover:bg-gray-100 text-[#97756e] border border-[#97756e] py-2 px-4 rounded-full font-['Volkhov:Regular',sans-serif] text-[14px] transition-colors"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[20px] max-w-[900px] w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-['Volkhov:Bold',sans-serif] text-[32px] text-[#1E1D4C]">
                Filter Tours
              </h2>
              <button
                onClick={() => setShowFilterModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Experience Type */}
            <div className="mb-6">
              <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#1E1D4C] mb-3">
                Experience Type
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {["Wildlife Safari", "Beach Holiday", "Mountain Trekking", "Great Migration", "Birding Safari", "Cultural Tour", "Luxury / Tailor-Made Safari", "Short & Day Trips"].map((type) => (
                  <label key={type} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.experienceType.includes(type)}
                      onChange={() => toggleFilter('experienceType', type)}
                      className="w-5 h-5 accent-[#97756e]"
                    />
                    <span className="font-['Inter:Regular',sans-serif] text-[16px]">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div className="mb-6">
              <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#1E1D4C] mb-3">
                Duration
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {["1–3 days", "4–6 days", "7–9 days", "10+ days"].map((duration) => (
                  <label key={duration} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.duration.includes(duration)}
                      onChange={() => toggleFilter('duration', duration)}
                      className="w-5 h-5 accent-[#97756e]"
                    />
                    <span className="font-['Inter:Regular',sans-serif] text-[16px]">{duration}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div className="mb-6">
              <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#1E1D4C] mb-3">
                Budget / Price Range
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {["Budget / Economy", "Mid-Range", "Luxury / Premium", "Custom"].map((budget) => (
                  <label key={budget} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.budget.includes(budget)}
                      onChange={() => toggleFilter('budget', budget)}
                      className="w-5 h-5 accent-[#97756e]"
                    />
                    <span className="font-['Inter:Regular',sans-serif] text-[16px]">{budget}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Destination */}
            <div className="mb-6">
              <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#1E1D4C] mb-3">
                Destination / Region
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {["Serengeti National Park", "Ngorongoro Crater", "Ngorongoro Conservation Area", "Tarangire National Park", "Lake Manyara", "Zanzibar", "Mount Kilimanjaro", "Mount Meru", "Mafia Island", "Arusha / Northern Circuit"].map((dest) => (
                  <label key={dest} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.destination.includes(dest)}
                      onChange={() => toggleFilter('destination', dest)}
                      className="w-5 h-5 accent-[#97756e]"
                    />
                    <span className="font-['Inter:Regular',sans-serif] text-[16px]">{dest}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Additional Options */}
            <div className="mb-6">
              <h3 className="font-['Volkhov:Bold',sans-serif] text-[20px] text-[#1E1D4C] mb-3">
                Additional Options
              </h3>
              <div className="flex flex-col gap-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.showAvailableOnly}
                    onChange={() => setFilters(prev => ({ ...prev, showAvailableOnly: !prev.showAvailableOnly }))}
                    className="w-5 h-5 accent-[#97756e]"
                  />
                  <span className="font-['Inter:Regular',sans-serif] text-[16px]">Show only available dates</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.showFamilyFriendly}
                    onChange={() => setFilters(prev => ({ ...prev, showFamilyFriendly: !prev.showFamilyFriendly }))}
                    className="w-5 h-5 accent-[#97756e]"
                  />
                  <span className="font-['Inter:Regular',sans-serif] text-[16px]">Show family-friendly only</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.includeBeachExtension}
                    onChange={() => setFilters(prev => ({ ...prev, includeBeachExtension: !prev.includeBeachExtension }))}
                    className="w-5 h-5 accent-[#97756e]"
                  />
                  <span className="font-['Inter:Regular',sans-serif] text-[16px]">Include beach extension</span>
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4 border-t">
              <button
                onClick={resetFilters}
                className="flex-1 bg-white hover:bg-gray-100 text-[#97756e] border border-[#97756e] py-3 px-6 rounded-full font-['Volkhov:Bold',sans-serif] text-[18px] transition-colors"
              >
                Reset Filters
              </button>
              <button
                onClick={applyFilters}
                className="flex-1 bg-[#97756e] hover:bg-[#8a6961] text-white py-3 px-6 rounded-full font-['Volkhov:Bold',sans-serif] text-[18px] transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tour Details Modal */}
      {selectedTour && (
        <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[20px] max-w-[800px] w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative h-[300px]">
              <ImageWithFallback
                alt={selectedTour.title}
                className="w-full h-full object-cover rounded-t-[20px]"
                src={selectedTour.image}
              />
              <button
                onClick={() => setSelectedTour(null)}
                className="absolute top-4 right-4 bg-white p-2 rounded-full hover:bg-gray-100 transition-colors shadow-md"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8">
              <h2 className="font-['Volkhov:Bold',sans-serif] text-[36px] text-[#1E1D4C] mb-2">
                {selectedTour.title}
              </h2>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(selectedTour.rating)].map((_, i) => (
                  <svg key={i} className="w-6 h-6" fill="#FFC107" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="font-['Inter:Bold',sans-serif] text-[14px] text-[#5E6282] mb-1">Duration</p>
                  <p className="font-['Inter:Regular',sans-serif] text-[16px]">{selectedTour.duration}</p>
                </div>
                <div>
                  <p className="font-['Inter:Bold',sans-serif] text-[14px] text-[#5E6282] mb-1">Price</p>
                  <p className="font-['Volkhov:Bold',sans-serif] text-[24px] text-[#97756e]">${selectedTour.price}</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="font-['Inter:Bold',sans-serif] text-[18px] text-[#1E1D4C] mb-2">About This Tour</p>
                <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#5E6282] leading-relaxed">
                  {selectedTour.detailedDescription}
                </p>
              </div>

              {selectedTour.highlights && selectedTour.highlights.length > 0 && (
                <div className="mb-6">
                  <p className="font-['Inter:Bold',sans-serif] text-[18px] text-[#1E1D4C] mb-2">Highlights</p>
                  <ul className="list-disc list-inside space-y-2">
                    {selectedTour.highlights.map((highlight, index) => (
                      <li key={index} className="font-['Inter:Regular',sans-serif] text-[16px] text-[#5E6282]">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mb-6">
                <p className="font-['Inter:Bold',sans-serif] text-[18px] text-[#1E1D4C] mb-3">What's Included</p>
                {selectedTour.contactForDetails ? (
                  <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#5E6282] italic">
                    Contact for more info
                  </p>
                ) : (
                  <div className="space-y-3">
                    {selectedTour.includesAccommodation && (
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#DF6951] flex items-center justify-center mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-['Inter:SemiBold',sans-serif] text-[16px] text-[#1E1D4C]">
                            Accommodation
                          </p>
                          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">
                            Comfortable lodging throughout your journey
                          </p>
                        </div>
                      </div>
                    )}
                    {selectedTour.includesTransport && (
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#DF6951] flex items-center justify-center mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-['Inter:SemiBold',sans-serif] text-[16px] text-[#1E1D4C]">
                            Transportation
                          </p>
                          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">
                            All transfers and transport included
                          </p>
                        </div>
                      </div>
                    )}
                    {selectedTour.includedMeals && selectedTour.includedMeals.length > 0 && (
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#DF6951] flex items-center justify-center mt-0.5">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <div>
                          <p className="font-['Inter:SemiBold',sans-serif] text-[16px] text-[#1E1D4C]">
                            Meals
                          </p>
                          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">
                            {selectedTour.includedMeals.join(", ")}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Day by Day Breakdown */}
              {selectedTour.dayByDay && selectedTour.dayByDay.length > 0 && (
                <div className="mb-6">
                  <p className="font-['Inter:Bold',sans-serif] text-[18px] text-[#1E1D4C] mb-4">Day by Day Itinerary</p>
                  <div className="space-y-4">
                    {selectedTour.dayByDay.map((day) => (
                      <div key={day.day} className="border-l-4 border-[#DF6951] pl-4 py-2">
                        <p className="font-['Inter:Bold',sans-serif] text-[16px] text-[#1E1D4C] mb-1">
                          Day {day.day}: {day.title}
                        </p>
                        <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">
                          {day.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Exclusions */}
              {selectedTour.exclusions && selectedTour.exclusions.length > 0 && (
                <div className="mb-6">
                  <p className="font-['Inter:Bold',sans-serif] text-[18px] text-[#1E1D4C] mb-2">Not Included</p>
                  {selectedTour.exclusions[0] === "CONTACT_FOR_INFO" ? (
                    <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#5E6282] italic">
                      Contact for more info
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {selectedTour.exclusions.map((exclusion, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-red-500 mt-1">✗</span>
                          <span className="font-['Inter:Regular',sans-serif] text-[16px] text-[#5E6282]">
                            {exclusion}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              {/* Optional Add-ons */}
              {selectedTour.optionalAddons && selectedTour.optionalAddons.length > 0 && (
                <div className="mb-6">
                  <p className="font-['Inter:Bold',sans-serif] text-[18px] text-[#1E1D4C] mb-3">Optional Add-ons</p>
                  {selectedTour.optionalAddons[0].name === "CONTACT_FOR_INFO" ? (
                    <p className="font-['Inter:Regular',sans-serif] text-[16px] text-[#5E6282] italic">
                      Contact for more info
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {selectedTour.optionalAddons.map((addon, index) => (
                        <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                          <div className="flex justify-between items-start mb-2">
                            <p className="font-['Inter:Bold',sans-serif] text-[16px] text-[#1E1D4C]">
                              {addon.name}
                            </p>
                            <p className="font-['Volkhov:Bold',sans-serif] text-[18px] text-[#DF6951]">
                              +${addon.price}
                            </p>
                          </div>
                          <p className="font-['Inter:Regular',sans-serif] text-[14px] text-[#5E6282]">
                            {addon.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <button
                onClick={() => {
                  setSelectedTour(null);
                  navigate('/book/start');
                }}
                className="w-full bg-[#97756e] hover:bg-[#8a6961] text-white py-4 px-6 rounded-full font-['Volkhov:Bold',sans-serif] text-[20px] transition-colors"
              >
                Book This Tour Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tour Category Modal */}
      <TourCategoryModal
        isOpen={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        category={selectedCategory}
      />

      {/* Footer */}
      <ResponsiveFooter className="bg-gray-200 overflow-clip relative shrink-0 w-full" />
    </div>
  );
}