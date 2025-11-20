import { useState } from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { signUpUser, loginUser, recordLoginActivity } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';

interface AccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (email: string, password: string, isAdmin: boolean) => void;
}

export default function AccountModal({ isOpen, onClose, onLogin }: AccountModalProps) {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate email format and domain
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid email address');
      return;
    }
    
    // Check for common test/invalid domains
    const invalidDomains = ['blah.com', 'test.com', 'example.com', 'fake.com'];
    const emailDomain = email.split('@')[1]?.toLowerCase();
    if (invalidDomains.includes(emailDomain)) {
      toast.error('Please use a real email address (e.g., gmail.com, yahoo.com, etc.)');
      return;
    }
    
    // Check for obviously fake email usernames
    const emailUsername = email.split('@')[0]?.toLowerCase();
    const fakeUsernames = ['blah', 'test', 'fake', 'asdf', 'qwerty', 'demo'];
    if (fakeUsernames.includes(emailUsername)) {
      toast.error('Please use a real email address that you can access');
      return;
    }
    
    if (activeTab === 'signup') {
      // Validate password length
      if (password.length < 6) {
        toast.error('Password must be at least 6 characters long');
        return;
      }
      
      // Check if passwords match
      if (password !== confirmPassword) {
        toast.error('Passwords do not match');
        return;
      }
    }

    setIsLoading(true);
    
    try {
      if (activeTab === 'signup') {
        // Sign up new user
        const result = await signUpUser(email, password, firstName, lastName);
        toast.success('Account created successfully! Please check your email to verify your account.');
        
        // Switch to sign in tab after successful signup
        setActiveTab('signin');
        setPassword('');
        setConfirmPassword('');
        setFirstName('');
        setLastName('');
      } else {
        // Login existing user
        const result = await loginUser(email, password);
        
        if (result && result.user_id) {
          // Record login activity
          await recordLoginActivity(result.user_id);
        }
        
        toast.success('Login successful!');
        onLogin(email, password, false);
        onClose();
      }
    } catch (error: any) {
      // Only log non-authentication errors to console
      if (!error.message?.includes('Invalid login credentials') && !error.message?.includes('Email not confirmed')) {
        console.error('Authentication error:', error);
      }
      
      if (error.message?.includes('Invalid login credentials')) {
        if (activeTab === 'signin') {
          toast.error('Invalid email or password. Please check your credentials or sign up for a new account.');
        } else {
          toast.error('Invalid email or password');
        }
      } else if (error.message?.includes('Email not confirmed')) {
        toast.error('Please check your email and confirm your account before signing in.');
      } else if (error.message?.includes('User already registered')) {
        toast.error('An account with this email already exists. Please sign in instead.');
        setActiveTab('signin');
        setPassword('');
      } else if (error.message?.includes('Password should be at least')) {
        toast.error('Password must be at least 6 characters long');
      } else if (error.message?.includes('invalid') && error.message?.includes('Email')) {
        toast.error('Please use a real email address that you can access');
      } else if (error.message?.includes('auth_user_id') || error.code === 'PGRST204') {
        toast.success('Account created! Please check your email to verify your account, then sign in.');
        // Switch to signin tab
        setActiveTab('signin');
        setPassword('');
      } else {
        toast.error(activeTab === 'signup' ? 'Failed to create account. Please try again.' : 'Failed to login. Please check your credentials or sign up.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdminLogin = () => {
    onClose();
    navigate('/admin/login');
  };

  const handleGuestContinue = () => {
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-white bg-opacity-30 backdrop-blur-sm flex items-center justify-center z-[100]" onClick={onClose}>
      <div className="bg-white rounded-[16px] w-full max-w-[480px] mx-4" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="font-['Volkhov:Bold',sans-serif] text-[24px] text-black">
            Account
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Tabs */}
          <div className="flex gap-2 mb-6 bg-gray-100 rounded-[8px] p-1">
            <button
              onClick={() => setActiveTab('signin')}
              className={`flex-1 py-2 px-4 rounded-[6px] font-['Inter:Medium',sans-serif] font-medium text-[14px] transition-colors ${
                activeTab === 'signin' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setActiveTab('signup')}
              className={`flex-1 py-2 px-4 rounded-[6px] font-['Inter:Medium',sans-serif] font-medium text-[14px] transition-colors ${
                activeTab === 'signup' 
                  ? 'bg-white text-black shadow-sm' 
                  : 'text-gray-600 hover:text-black'
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {activeTab === 'signup' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-black">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] border border-gray-300 focus:outline-none focus:border-[#97756e]"
                    placeholder="John"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-black">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 py-3 rounded-[8px] border border-gray-300 focus:outline-none focus:border-[#97756e]"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <label className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-black">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-[8px] border border-gray-300 focus:outline-none focus:border-[#97756e]"
                placeholder="yourname@gmail.com"
                required
              />
              {activeTab === 'signup' && (
                <p className="text-[12px] text-gray-500">
                  Use your real email address - you'll need to access it for verification
                </p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-black">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-[8px] border border-gray-300 focus:outline-none focus:border-[#97756e]"
                placeholder="••••••••"
                required
                minLength={6}
              />
              {activeTab === 'signup' && (
                <p className="text-[12px] text-gray-500">
                  Password must be at least 6 characters long
                </p>
              )}
            </div>

            {activeTab === 'signup' && (
              <div className="flex flex-col gap-2">
                <label className="font-['Inter:Medium',sans-serif] font-medium text-[14px] text-black">
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-[8px] border border-gray-300 focus:outline-none focus:border-[#97756e]"
                  placeholder="••••••••"
                  required
                  minLength={6}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#97756e] text-white py-3 px-6 rounded-[8px] font-['Inter:Medium',sans-serif] font-medium text-[16px] hover:bg-[#8a6961] transition-colors mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Processing...' : (activeTab === 'signin' ? 'Sign In' : 'Create Account')}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[1px] bg-gray-200"></div>
            <span className="text-[14px] text-gray-500">or</span>
            <div className="flex-1 h-[1px] bg-gray-200"></div>
          </div>

          {/* Alternative Options */}
          <div className="flex flex-col gap-3">
            <button
              onClick={handleGuestContinue}
              className="w-full bg-white border-2 border-gray-300 text-black py-3 px-6 rounded-[8px] font-['Inter:Medium',sans-serif] font-medium text-[16px] hover:bg-gray-50 transition-colors"
            >
              Continue as Guest
            </button>

            <button
              onClick={handleAdminLogin}
              className="w-full bg-white border-2 border-[#97756e] text-[#97756e] py-3 px-6 rounded-[8px] font-['Inter:Medium',sans-serif] font-medium text-[14px] hover:bg-gray-50 transition-colors"
            >
              Admin Login
            </button>
          </div>

          {activeTab === 'signin' && (
            <p className="text-center text-[12px] text-gray-500 mt-4">
              <a href="#" className="text-[#97756e] hover:underline">Forgot password?</a>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}