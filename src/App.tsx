import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner@2.0.3';
import { TranslationProvider } from './contexts/TranslationContext';
import ToursPageNew from './components/ToursPageNew';
import AboutPageNew from './components/AboutPageNew';
import ToursScreen from './components/ToursScreen';
import ReviewsPage from './components/ReviewsPage';
import ContactPageNew from './components/ContactPageNew';
import InteractiveBookingIntro from './components/InteractiveBookingIntro';
import InteractiveLoading from './components/InteractiveLoading';
import InteractiveConfirmation from './components/InteractiveConfirmation';
import BookingFlowComplete from './components/BookingFlowComplete';
import AdminDashboard from './components/AdminDashboard';
import AdminLogin from './components/AdminLogin';
import ProtectedRoute from './components/ProtectedRoute';
import ScheduleMeetingPage from './components/ScheduleMeetingPage';

export default function App() {
  return (
    <TranslationProvider>
      <Router>
        <Toaster position="top-right" richColors />
        <Routes>
          <Route path="/" element={<ToursPageNew />} />
          <Route path="/about" element={<AboutPageNew />} />
          <Route path="/tours" element={<ToursScreen />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPageNew />} />
          <Route path="/book" element={<BookingFlowComplete />} />
          <Route path="/book/start" element={<BookingFlowComplete />} />
          <Route path="/schedule-meeting" element={<ScheduleMeetingPage />} />
          <Route path="/loading" element={<InteractiveLoading />} />
          <Route path="/confirmation" element={<InteractiveConfirmation />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </TranslationProvider>
  );
}