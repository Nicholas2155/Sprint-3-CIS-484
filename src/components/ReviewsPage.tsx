import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SharedHeader from './SharedHeader';
import { Star, MessageSquare, X } from 'lucide-react';
import { toast } from 'sonner';
import svgPaths from "../imports/svg-4x8odlxc65";
import imgAvatar from "figma:asset/5824acacb3b76175bc84084ec18597109498f96d.png";
import imgAvatar1 from "figma:asset/13d1f8e83dbc0f34bfd2aed999007fa6b98dad04.png";
import imgAvatar2 from "figma:asset/3e7e13469f9936fa68f41c17b224a071bea60ef2.png";
import ResponsiveFooter from './ResponsiveFooter';
import { getApprovedReviews, createReview } from '../utils/supabase/client';

export default function ReviewsPage() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(0);
  const [showWriteReview, setShowWriteReview] = useState(false);
  const [reviewForm, setReviewForm] = useState({
    name: '',
    email: '',
    rating: 5,
    tourName: '',
    reviewText: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dbReviews, setDbReviews] = useState<any[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const reviewsPerPage = 6;

  // Fetch reviews from Supabase on mount
  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const reviews = await getApprovedReviews();
      
      // Transform Supabase reviews to match the display format
      const transformedReviews = reviews.map((review, index) => ({
        name: review.author_name,
        role: review.source,
        text: review.text,
        rating: review.rating,
        image: [imgAvatar, imgAvatar1, imgAvatar2][index % 3], // Cycle through available avatars
      }));
      
      setDbReviews(transformedReviews);
    } catch (error) {
      console.error('Error fetching reviews:', error);
      // Don't show error toast - just use empty array
      setDbReviews([]);
    } finally {
      setLoadingReviews(false);
    }
  };

  const totalPages = Math.ceil(dbReviews.length / reviewsPerPage);
  const startIndex = currentPage * reviewsPerPage;
  const currentReviews = dbReviews.slice(startIndex, startIndex + reviewsPerPage);

  const handlePrevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleWriteReview = () => {
    setShowWriteReview(true);
  };

  const handleReviewFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setReviewForm({
      ...reviewForm,
      [name]: value,
    });
  };

  const handleReviewFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await createReview(reviewForm);
      toast.success('Review submitted successfully!');
      setShowWriteReview(false);
      fetchReviews(); // Refresh reviews after submission
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('Failed to submit review. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white min-h-screen w-full">
      <SharedHeader />

      {/* Reviews Section */}
      <div className="py-8 md:py-16 px-4 md:px-8 lg:px-[75px] bg-gradient-to-b from-[#faf8f7] to-white">
        <div className="max-w-[1600px] mx-auto">
          {/* Reviews Header Section - Enhanced Design */}
          <div className="mb-8 md:mb-16 bg-white rounded-[16px] md:rounded-[24px] shadow-[0px_10px_40px_rgba(151,117,110,0.1)] p-6 md:p-12 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-gradient-to-br from-[#97756e]/5 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-[250px] h-[250px] bg-gradient-to-tr from-[#fdf0ea]/30 to-transparent rounded-full blur-3xl" />
            
            <div className="relative z-10">
              {/* Top Quote Icon */}
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-br from-[#97756e] to-[#b8968c] rounded-full p-4 shadow-lg">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
                  </svg>
                </div>
              </div>

              {/* Title */}
              <div className="text-center mb-4">
                <p className="font-['Volkhov:Bold',sans-serif] text-[28px] md:text-[36px] lg:text-[42px] text-[#97756e] tracking-[-0.5px] leading-[1.2] mb-3 font-[Volkhov] font-bold font-normal px-2">
                  Client Reviews & Testimonials
                </p>
                <p className="font-['Plus Jakarta Sans',sans-serif] text-[14px] md:text-[16px] lg:text-[18px] text-[#4a5565] max-w-[600px] mx-auto leading-[1.6] font-[Volkhov] px-2">
                  Discover why travelers from around the world choose Grant Expedition for their safari adventures
                </p>
              </div>

              {/* Divider Line */}
              <div className="flex items-center justify-center my-8">
                <div className="h-[1px] w-[60px] bg-gradient-to-r from-transparent via-[#97756e] to-transparent"></div>
                <div className="mx-3 w-2 h-2 rounded-full bg-[#97756e]"></div>
                <div className="h-[1px] w-[60px] bg-gradient-to-r from-transparent via-[#97756e] to-transparent"></div>
              </div>

              {/* 5.0 Rating Section - Enhanced */}
              <div className="flex flex-col items-center mb-6 md:mb-10">
                <div className="bg-gradient-to-br from-[#fdf0ea] to-white rounded-[16px] md:rounded-[20px] p-4 md:p-8 shadow-md border border-[#97756e]/10">
                  <div className="flex flex-col gap-[12px] items-center">
                    <div className="flex items-baseline gap-2">
                      <p className="font-['Volkhov:Bold',sans-serif] text-[64px] text-[#97756e] tracking-[-1px] leading-[1]">
                        5.0
                      </p>
                      <p className="font-['Plus Jakarta Sans',sans-serif] text-[16px] text-[#4a5565] mb-2">
                        / 5.0
                      </p>
                    </div>

                    {/* Stars */}
                    <div className="flex gap-[6px] items-center">
                      {[...Array(5)].map((_, i) => (
                        <div key={i} className="size-[28px]">
                          <svg className="block size-full drop-shadow-sm" fill="none" viewBox="0 0 20 20">
                            <path d="M10 1.66667L12.575 6.88333L18.3333 7.725L14.1667 11.7833L15.15 17.5167L10 14.8083L4.85 17.5167L5.83333 11.7833L1.66667 7.725L7.425 6.88333L10 1.66667Z" fill="#FFB900" stroke="#FFB900" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66667" />
                          </svg>
                        </div>
                      ))}
                    </div>

                    {/* Based on reviews text */}
                    <p className="font-['Plus Jakarta Sans',sans-serif] text-[15px] text-[rgb(0,0,0)] tracking-[-0.2px]">
                      Based on <span className="font-semibold text-[#97756e]">{dbReviews.length}+ verified reviews</span>
                    </p>

                    {/* Trust Badge */}
                    <div className="mt-4 flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm border border-[#97756e]/20">
                      <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <p className="font-['Plus Jakarta Sans',sans-serif] text-[13px] text-[#4a5565] font-medium">
                        100% Verified Reviews
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Platform Buttons - Interactive & Styled */}
              <div className="flex flex-col sm:flex-row justify-center gap-[12px] md:gap-[20px] mb-6 px-2">
                <a 
                  href="https://g.page/r/YOUR_GOOGLE_BUSINESS_ID/review" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group bg-white h-[44px] rounded-[12px] px-[24px] border-2 border-[#97756e]/20 hover:border-[#97756e] hover:shadow-lg transition-all duration-300 flex items-center gap-[10px]"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <p className="font-['Plus Jakarta Sans',sans-serif] font-semibold text-[15px] text-[#97756e] group-hover:text-[#8a6961] transition-colors tracking-[-0.2px]">
                    View Google Reviews
                  </p>
                  <svg className="w-4 h-4 text-[#97756e] group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>

                <a 
                  href="https://www.tripadvisor.com/YOUR_TRIPADVISOR_PAGE" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group bg-white h-[44px] rounded-[12px] px-[24px] border-2 border-[#97756e]/20 hover:border-[#00AF87] hover:shadow-lg transition-all duration-300 flex items-center gap-[10px]"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" fill="#00AF87"/>
                    <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm-3.5 6c0-1.93 1.57-3.5 3.5-3.5s3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5-3.5-1.57-3.5-3.5z" fill="white"/>
                    <circle cx="12" cy="12" r="2" fill="#00AF87"/>
                  </svg>
                  <p className="font-['Plus Jakarta Sans',sans-serif] font-semibold text-[15px] text-[#97756e] group-hover:text-[#00AF87] transition-colors tracking-[-0.2px]">
                    View on TripAdvisor
                  </p>
                  <svg className="w-4 h-4 text-[#97756e] group-hover:translate-x-1 group-hover:text-[#00AF87] transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>

              {/* Write a Review Button - Enhanced */}
              <div className="flex justify-center">
                <button 
                  onClick={handleWriteReview}
                  className="group bg-gradient-to-r from-[#97756e] to-[#b8968c] h-[48px] rounded-[12px] px-[32px] hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex items-center gap-[10px] text-[rgb(35,12,12)]"
                >
                  <MessageSquare className="size-[18px] text-white group-hover:rotate-12 transition-transform" />
                  <p className="font-['Plus Jakarta Sans',sans-serif] font-bold text-[15px] text-white tracking-[-0.2px]">
                    Write a Review
                  </p>
                  <div className="w-2 h-2 rounded-full bg-white/80 group-hover:bg-white transition-colors"></div>
                </button>
              </div>

              {/* Stats Row */}
              <div className="mt-6 md:mt-10 pt-6 md:pt-8 border-t border-[#97756e]/10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-8 max-w-[800px] mx-auto">
                  <div className="text-center">
                    <p className="font-['Volkhov:Bold',sans-serif] text-[28px] md:text-[32px] text-[#97756e] mb-1">
                      100%
                    </p>
                    <p className="font-['Plus Jakarta Sans',sans-serif] text-[12px] md:text-[14px] text-[#4a5565]">
                      Satisfaction Rate
                    </p>
                  </div>
                  <div className="text-center sm:border-x border-[#97756e]/10">
                    <p className="font-['Volkhov:Bold',sans-serif] text-[28px] md:text-[32px] text-[#97756e] mb-1">
                      500+
                    </p>
                    <p className="font-['Plus Jakarta Sans',sans-serif] text-[12px] md:text-[14px] text-[#4a5565]">
                      Happy Travelers
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="font-['Volkhov:Bold',sans-serif] text-[28px] md:text-[32px] text-[#97756e] mb-1">
                      10+
                    </p>
                    <p className="font-['Plus Jakarta Sans',sans-serif] text-[12px] md:text-[14px] text-[#4a5565]">
                      Years Experience
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] md:gap-[32px] lg:gap-[43px] mb-8 md:mb-12">
            {currentReviews.map((review, index) => (
              <div 
                key={startIndex + index}
                className="bg-[#f5f6f7] flex flex-col gap-[16px] md:gap-[20px] min-h-[350px] md:h-[428px] pb-[24px] md:pb-[40px] pt-[20px] md:pt-[24px] px-[20px] md:px-[40px] rounded-[12px] transition-all hover:shadow-lg"
              >
                {/* Avatar */}
                <div className="relative shrink-0 size-[100px]">
                  <div className="absolute inset-0 overflow-hidden rounded-full">
                    <img 
                      alt={review.name}
                      className="w-full h-full object-cover" 
                      src={review.image} 
                    />
                  </div>
                </div>

                {/* Review Text */}
                <p className="font-['Rubik:Regular',sans-serif] font-normal leading-[23px] text-[#767e86] text-[18px] flex-1 overflow-hidden">
                  {review.text}
                </p>

                {/* Rating */}
                <div className="flex gap-[4px]">
                  {[...Array(review.rating)].map((_, i) => (
                    <div key={i} className="relative shrink-0 size-[24px]">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                        <path d={svgPaths.p1f285800} fill="#FFC107" />
                      </svg>
                    </div>
                  ))}
                </div>

                {/* Name and Role */}
                <div className="flex flex-col gap-[4px]">
                  <p className="font-['Playfair_Display:Regular',sans-serif] text-[24px] text-[#767e86]">
                    {review.name}
                  </p>
                  <p className="font-['Rubik:Regular',sans-serif] text-[18px] text-[#767e86]">
                    {review.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4">
            <button 
              onClick={handlePrevPage}
              disabled={currentPage === 0}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                currentPage === 0 
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                  : 'bg-black text-white hover:bg-gray-800 cursor-pointer'
              }`}
              aria-label="Previous page"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>

            {/* Page Indicators */}
            <div className="flex gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
                    i === currentPage ? 'bg-[#97756e]' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>

            <button 
              onClick={handleNextPage}
              disabled={currentPage === totalPages - 1}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                currentPage === totalPages - 1
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-[#97756e] text-white hover:bg-[#8a6961] cursor-pointer'
              }`}
              aria-label="Next page"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          {/* Page Info */}
          <div className="text-center mt-6">
            <p className="font-['Volkhov:Regular',sans-serif] text-[16px] text-[#767e86]">
              Page {currentPage + 1} of {totalPages} • Showing {currentReviews.length} of {dbReviews.length} reviews
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#97756e] py-8 md:py-16 px-4 md:px-8 lg:px-[75px]">
        <div className="max-w-[1200px] mx-auto text-center">
          <p className="font-['Volkhov:Bold',sans-serif] text-[28px] md:text-[36px] lg:text-[40px] text-white mb-4 md:mb-6 px-2">
            Ready for Your Own Adventure?
          </p>
          <button
            onClick={() => navigate('/book')}
            className="bg-white text-[#97756e] px-[24px] md:px-[40px] py-[12px] md:py-[16px] rounded-[50px] font-['Volkhov:Bold',sans-serif] text-[16px] md:text-[20px] hover:bg-gray-100 transition-colors cursor-pointer shadow-lg"
          >
            Book Your Safari Today
          </button>
        </div>
      </div>

      {/* Footer */}
      <ResponsiveFooter className="bg-gray-200 overflow-clip relative shrink-0 w-full" />

      {/* Write Review Modal */}
      {showWriteReview && (
        <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-[500px]">
            <div className="flex justify-between items-center mb-4">
              <p className="font-['Volkhov:Bold',sans-serif] text-[24px] text-black">Write a Review</p>
              <button onClick={() => setShowWriteReview(false)} className="text-black">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleReviewFormSubmit}>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                  Name
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="name"
                  type="text"
                  name="name"
                  value={reviewForm.name}
                  onChange={handleReviewFormChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                  Email
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="email"
                  type="email"
                  name="email"
                  value={reviewForm.email}
                  onChange={handleReviewFormChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="rating">
                  Rating
                </label>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      className={`cursor-pointer ${
                        i < reviewForm.rating ? 'text-yellow-500' : 'text-gray-300'
                      }`}
                      onClick={() => setReviewForm({ ...reviewForm, rating: i + 1 })}
                    />
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="tourName">
                  Tour Name
                </label>
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="tourName"
                  type="text"
                  name="tourName"
                  value={reviewForm.tourName}
                  onChange={handleReviewFormChange}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="reviewText">
                  Review Text
                </label>
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="reviewText"
                  name="reviewText"
                  value={reviewForm.reviewText}
                  onChange={handleReviewFormChange}
                  required
                />
              </div>
              <button
                type="submit"
                className="bg-[#97756e] text-white px-4 py-2 rounded-full font-['Volkhov:Bold',sans-serif] text-[16px] hover:bg-[#8a6961] transition-colors cursor-pointer shadow-lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}