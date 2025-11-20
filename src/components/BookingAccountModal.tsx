import { useState } from 'react';
import { X, User, Mail, Lock, AlertCircle } from 'lucide-react';
import { signUpUser, loginUser } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';

interface BookingAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userData: { user_id: number; email: string; username: string; name: string }) => void;
}

export default function BookingAccountModal({ isOpen, onClose, onSuccess }: BookingAccountModalProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signup');
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return false;
    }

    if (mode === 'signup') {
      // Name validation
      if (!formData.name.trim()) {
        toast.error('Please enter your full name');
        return false;
      }

      // Username validation
      if (!formData.username.trim()) {
        toast.error('Please enter a username');
        return false;
      }

      if (formData.username.length < 3) {
        toast.error('Username must be at least 3 characters long');
        return false;
      }

      // Password validation
      if (formData.password.length < 6) {
        toast.error('Password must be at least 6 characters long');
        return false;
      }

      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match');
        return false;
      }
    } else {
      // Sign in validation
      if (!formData.password) {
        toast.error('Please enter your password');
        return false;
      }
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      if (mode === 'signup') {
        // Create new account
        const [firstName, ...lastNameParts] = formData.name.trim().split(' ');
        const lastName = lastNameParts.join(' ');

        const result = await signUpUser(
          formData.email,
          formData.password,
          firstName,
          lastName,
          formData.username
        );

        if (result && result.user_id) {
          toast.success('Account created successfully!');
          
          // Pass user data to parent
          onSuccess({
            user_id: result.user_id,
            email: formData.email,
            username: formData.username,
            name: formData.name
          });
          
          onClose();
        }
      } else {
        // Sign in to existing account
        const result = await loginUser(formData.email, formData.password);

        if (result && result.user_id) {
          toast.success('Login successful!');
          
          // Pass user data to parent
          onSuccess({
            user_id: result.user_id,
            email: result.email,
            username: result.username || formData.email.split('@')[0],
            name: `${result.first_name || ''} ${result.last_name || ''}`.trim() || formData.email
          });
          
          onClose();
        }
      }
    } catch (error: any) {
      console.error('Authentication error:', error);
      
      if (error.message?.includes('User already registered')) {
        toast.error('An account with this email already exists. Please sign in instead.');
        setMode('signin');
      } else if (error.message?.includes('Invalid login credentials')) {
        toast.error('Invalid email or password. Please try again.');
      } else {
        toast.error(error.message || 'An error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleContinueAsGuest = () => {
    toast.info('Account required to track your booking. Please create an account or sign in.');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-[16px] max-w-[500px] w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-[24px] py-[20px] flex items-center justify-between rounded-t-[16px]">
          <div>
            <h2 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-gray-950">
              {mode === 'signup' ? 'Create Account to Book' : 'Sign In to Continue'}
            </h2>
            <p className="text-[14px] text-[#5e6282] mt-[4px]">
              {mode === 'signup' 
                ? 'Create an account to manage your bookings' 
                : 'Sign in to your existing account'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-[32px] h-[32px] rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors flex-shrink-0"
          >
            <X className="w-[20px] h-[20px] text-gray-500" />
          </button>
        </div>

        {/* Alert */}
        <div className="px-[24px] pt-[20px]">
          <div className="bg-blue-50 border border-blue-200 rounded-[8px] p-[16px] flex items-start gap-[12px]">
            <AlertCircle className="w-[20px] h-[20px] text-blue-600 flex-shrink-0 mt-[2px]" />
            <div>
              <p className="text-[14px] text-blue-900 font-medium">Account Required</p>
              <p className="text-[13px] text-blue-800 mt-[4px]">
                You need an account to submit booking requests and track your reservations.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-[24px] py-[24px] space-y-[20px]">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-[14px] font-medium text-gray-700 mb-[8px]">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-[12px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="John Doe"
                    className="w-full pl-[40px] pr-[16px] py-[12px] border border-gray-300 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#181e4b] focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[14px] font-medium text-gray-700 mb-[8px]">
                  Username
                </label>
                <div className="relative">
                  <User className="absolute left-[12px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-400" />
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    placeholder="johndoe"
                    className="w-full pl-[40px] pr-[16px] py-[12px] border border-gray-300 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#181e4b] focus:border-transparent"
                    required
                  />
                </div>
                <p className="text-[12px] text-gray-500 mt-[4px]">
                  Choose a unique username for your account
                </p>
              </div>
            </>
          )}

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[8px]">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-[12px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-400" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="john@example.com"
                className="w-full pl-[40px] pr-[16px] py-[12px] border border-gray-300 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#181e4b] focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-[8px]">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-[12px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-400" />
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="••••••••"
                className="w-full pl-[40px] pr-[16px] py-[12px] border border-gray-300 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#181e4b] focus:border-transparent"
                required
              />
            </div>
            {mode === 'signup' && (
              <p className="text-[12px] text-gray-500 mt-[4px]">
                Must be at least 6 characters
              </p>
            )}
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-[14px] font-medium text-gray-700 mb-[8px]">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-[12px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-gray-400" />
                <input
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-[40px] pr-[16px] py-[12px] border border-gray-300 rounded-[8px] focus:outline-none focus:ring-2 focus:ring-[#181e4b] focus:border-transparent"
                  required
                />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-[14px] bg-[#181e4b] text-white rounded-[8px] font-medium hover:bg-[#0f1435] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-[8px]">
                <div className="w-[16px] h-[16px] border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </div>
            ) : (
              mode === 'signup' ? 'Create Account & Continue' : 'Sign In & Continue'
            )}
          </button>

          {/* Toggle Mode */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')}
              className="text-[14px] text-[#181e4b] hover:underline"
            >
              {mode === 'signup' 
                ? 'Already have an account? Sign in' 
                : "Don't have an account? Sign up"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
