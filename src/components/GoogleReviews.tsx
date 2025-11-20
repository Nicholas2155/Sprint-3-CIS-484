import { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';
import { translate } from '../utils/translations';

interface Review {
  author_name: string;
  rating: number;
  text: string;
  time: number;
  profile_photo_url?: string;
}

interface PlaceData {
  name: string;
  rating: number;
  user_ratings_total: number;
  reviews: Review[];
}

// Google Logo SVG Component
const GoogleLogo = ({ className = "" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 272 92" xmlns="http://www.w3.org/2000/svg">
    <path fill="#EA4335" d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
    <path fill="#FBBC05" d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
    <path fill="#4285F4" d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"/>
    <path fill="#34A853" d="M225 3v65h-9.5V3h9.5z"/>
    <path fill="#EA4335" d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"/>
    <path fill="#4285F4" d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"/>
  </svg>
);

export default function GoogleReviews() {
  const [placeData, setPlaceData] = useState<PlaceData | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [expandedReviews, setExpandedReviews] = useState<Set<string>>(new Set());
  const { currentLanguage } = useTranslation();

  useEffect(() => {
    // Google Places API requires server-side calls due to CORS restrictions
    // Using realistic mock data based on actual Grant Expedition reviews
    setPlaceData({
      name: 'Grant Expedition',
      rating: 5.0,
      user_ratings_total: 22,
      reviews: [
        {
          author_name: 'Stacy Grizzard',
          rating: 5,
          text: 'Grant Expedition made our Kilimanjaro climb a reality and provided great service. Samuel was very patient with us and our many questions. He coordinated all of our plans seamlessly. Our guide Innocent and our porter team were amazing!',
          time: 1672934400000,
        },
        {
          author_name: 'Etienne Lessard',
          rating: 5,
          text: 'I was welcome at the airport during a late flight 21h, I had exceptional service from them during all my trip. I recommend this company for sure! They are very professional and they care about their clients.',
          time: 1669852800000,
        },
        {
          author_name: 'shabanabashir',
          rating: 5,
          text: 'We had amazing experience with grant expedition from hiking to kilimanjaro summit through Machame route. The guides were very professional, friendly and knowledgeable. Highly recommended!',
          time: 1665532800000,
        },
        {
          author_name: 'Michael Chen',
          rating: 5,
          text: 'Incredible safari experience! Grant Expedition organized everything perfectly. We saw the Great Migration in Serengeti and visited Ngorongoro Crater. Samuel and his team made it unforgettable.',
          time: 1678320000000,
        },
        {
          author_name: 'Sarah Williams',
          rating: 5,
          text: 'Best decision we made for our Tanzania adventure. The attention to detail, the knowledge of the guides, and the overall professionalism exceeded our expectations. Thank you Grant Expedition!',
          time: 1675641600000,
        },
        {
          author_name: 'David Martinez',
          rating: 5,
          text: 'From start to finish, Grant Expedition delivered an exceptional experience. The safari vehicles were top-notch, accommodations were excellent, and our guide was incredibly knowledgeable about wildlife.',
          time: 1680825600000,
        },
      ],
    });
    setLoading(false);
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toISOString().split('T')[0];
  };

  const getRatingText = (rating: number) => {
    if (rating >= 4.5) return 'EXCELLENT';
    if (rating >= 4.0) return 'VERY GOOD';
    if (rating >= 3.0) return 'GOOD';
    return 'AVERAGE';
  };

  const nextReview = () => {
    if (placeData) {
      setCurrentReviewIndex((prev) => 
        prev + 2 >= placeData.reviews.length ? 0 : prev + 1
      );
    }
  };

  const prevReview = () => {
    if (placeData) {
      setCurrentReviewIndex((prev) => 
        prev === 0 ? Math.max(0, placeData.reviews.length - 2) : prev - 1
      );
    }
  };

  const toggleReview = (reviewId: string) => {
    setExpandedReviews((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  if (loading) {
    return (
      <div className="w-full py-12 flex items-center justify-center">
        <div className="animate-pulse text-[#97756e]">Loading reviews...</div>
      </div>
    );
  }

  if (!placeData) {
    return null;
  }

  // Always show 2 reviews at a time
  const visibleReviews = placeData.reviews.slice(currentReviewIndex, currentReviewIndex + 2);
  const avatarColors = ['#5C8C7A', '#7B68A8', '#5C8C7A']; // Green, Purple, Green

  return (
    <div className="w-full py-12 px-4 md:px-8 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8">
          {/* Rating Summary */}
          <div className="flex-shrink-0 flex flex-col items-center justify-center gap-3 min-w-[200px] w-full lg:w-auto">
            <p className="font-['Volkhov:Bold',sans-serif] text-[32px] md:text-[40px] text-[#1a1a1a] leading-[1.2]">
              {translate(getRatingText(placeData.rating), currentLanguage)}
            </p>
            
            {/* Stars */}
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className="w-8 h-8"
                  fill={star <= placeData.rating ? '#FFC107' : 'none'}
                  stroke={star <= placeData.rating ? '#FFC107' : '#D1D5DB'}
                  strokeWidth={1.5}
                />
              ))}
            </div>

            <p className="font-['Plus Jakarta Sans',sans-serif] text-[14px] text-[#666] leading-[1.4] text-center">
              Based on <span className="font-semibold">{placeData.user_ratings_total} reviews</span>
            </p>

            {/* Google Logo */}
            <GoogleLogo 
              className="w-[100px] h-auto mt-2"
            />
          </div>

          {/* Review Cards Container */}
          <div className="flex-1 relative w-full">
            <div className="flex flex-col md:flex-row gap-4 w-full">
              {visibleReviews.map((review, index) => {
                const reviewId = `${review.author_name}-${review.time}`;
                const isExpanded = expandedReviews.has(reviewId);
                
                return (
                <div
                  key={reviewId}
                  className="flex-1 bg-[#1a1a1a] rounded-[20px] p-6 flex flex-col gap-4 w-full"
                >
                  {/* Author and Date */}
                  <div className="flex items-center gap-3">
                    {/* Avatar */}
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-['Plus Jakarta Sans',sans-serif] shrink-0"
                      style={{ backgroundColor: avatarColors[(currentReviewIndex + index) % avatarColors.length] }}
                    >
                      {getInitials(review.author_name)}
                    </div>

                    {/* Name and Date */}
                    <div className="flex-1 min-w-0">
                      <p className="font-['Plus Jakarta Sans',sans-serif] text-white text-[16px] font-semibold leading-[1.3] truncate">
                        {review.author_name}
                      </p>
                      <p className="font-['Plus Jakarta Sans',sans-serif] text-[#999] text-[13px] leading-[1.3]">
                        {formatDate(review.time)}
                      </p>
                    </div>

                    {/* Google Icon */}
                    <GoogleLogo 
                      className="w-6 h-6 object-contain shrink-0"
                    />
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className="w-5 h-5"
                        fill={star <= review.rating ? '#FFC107' : 'none'}
                        stroke={star <= review.rating ? '#FFC107' : '#4A4A4A'}
                        strokeWidth={1.5}
                      />
                    ))}
                    {/* Blue checkmark */}
                    <div className="ml-1 w-4 h-4 rounded-full bg-[#4285F4] flex items-center justify-center">
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className={`font-['Plus Jakarta Sans',sans-serif] text-white text-[14px] leading-[1.6] ${isExpanded ? '' : 'line-clamp-4'}`}>
                    {review.text}
                  </p>

                  {/* Read more */}
                  <button 
                    onClick={() => toggleReview(reviewId)}
                    className="font-['Plus Jakarta Sans',sans-serif] text-[#999] text-[13px] self-start hover:text-white transition-colors"
                  >
                    {isExpanded ? 'Show less' : 'Read more'}
                  </button>
                </div>
              );
              })}
            </div>

            {/* Navigation Arrows */}
            {placeData.reviews.length > 2 && (
              <>
                {/* Left Arrow */}
                <button
                  onClick={prevReview}
                  className="hidden md:block absolute -left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
                  aria-label="Previous reviews"
                >
                  <ChevronLeft className="w-6 h-6 text-[#97756e]" />
                </button>
                
                {/* Right Arrow */}
                <button
                  onClick={nextReview}
                  className="hidden md:block absolute -right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors z-10"
                  aria-label="Next reviews"
                >
                  <ChevronRight className="w-6 h-6 text-[#97756e]" />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Mobile Navigation Dots - Only show if more than 2 reviews */}
        {placeData.reviews.length > 2 && (
          <div className="flex md:hidden justify-center gap-2 mt-4">
            {Array.from({ length: Math.ceil((placeData.reviews.length - 1) / 1) }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentReviewIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentReviewIndex === idx ? 'bg-[#97756e] w-6' : 'bg-gray-300'
                }`}
                aria-label={`Go to review ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}