import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, UserPlus } from 'lucide-react';
import imgLogo from "figma:asset/bf8bc585f22ec4b78c4dce94735ae537b827d118.png";
import { loginAdmin, createAdminUser } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSetup, setShowSetup] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Attempt to login with database authentication
      const result = await loginAdmin(email, password);
      
      // Store admin session with all details
      sessionStorage.setItem('adminAuthenticated', 'true');
      sessionStorage.setItem('adminUserId', result.user_id.toString());
      sessionStorage.setItem('adminEmail', result.email);
      sessionStorage.setItem('adminRole', result.role);
      sessionStorage.setItem('adminLoginTime', new Date().toISOString());
      
      const displayName = result.first_name || result.email.split('@')[0];
      toast.success(`Welcome back, ${displayName}!`);
      navigate('/admin');
    } catch (err: any) {
      console.error('Login error:', err);
      setError(err.message || 'Invalid email or password');
      toast.error(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      toast.error('Passwords do not match');
      return;
    }

    // Validate password strength
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      toast.error('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      // Create the first admin user
      const result = await createAdminUser(email, password, 'super_admin');
      
      toast.success('Admin account created successfully! Please log in.');
      
      // Reset form and switch back to login
      setShowSetup(false);
      setConfirmPassword('');
      setPassword('');
    } catch (err: any) {
      console.error('Setup error:', err);
      setError(err.message || 'Failed to create admin account');
      toast.error(err.message || 'Setup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f7f7] to-[#e8e8e8] flex items-center justify-center p-4">
      <div className="bg-white rounded-[16px] shadow-xl max-w-[450px] w-full p-8">
        {/* Logo and Title */}
        <div className="flex flex-col items-center mb-8">
          <img 
            alt="Grant Expedition Logo" 
            className="h-[60px] w-[75px] object-contain mb-4" 
            src={imgLogo} 
          />
          <h1 className="font-['Volkhov:Bold',sans-serif] text-[28px] text-[#181e4b] text-center">
            {showSetup ? 'Admin Setup' : 'Admin Login'}
          </h1>
          <p className="text-[14px] text-[#5e6282] mt-2 text-center">
            {showSetup ? 'Create your first admin account' : 'Grant Expedition Dashboard'}
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-[8px] p-3 mb-6 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-[14px] text-red-700">{error}</p>
          </div>
        )}

        {/* Login Form */}
        {!showSetup ? (
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Username Field */}
            <div>
              <label className="block text-[14px] text-[#181e4b] mb-2 font-['Plus_Jakarta_Sans:Medium',sans-serif]">
                Username
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5e6282]" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-[8px] focus:border-[#97756e] focus:outline-none transition-colors"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[14px] text-[#181e4b] mb-2 font-['Plus_Jakarta_Sans:Medium',sans-serif]">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5e6282]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-[8px] focus:border-[#97756e] focus:outline-none transition-colors"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#97756e] text-white py-3 px-6 rounded-[8px] font-['Plus_Jakarta_Sans:Medium',sans-serif] hover:bg-[#8a6961] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        ) : (
          /* Setup Form */
          <form onSubmit={handleSetup} className="space-y-5">
            {/* Username Field */}
            <div>
              <label className="block text-[14px] text-[#181e4b] mb-2 font-['Plus_Jakarta_Sans:Medium',sans-serif]">
                Username
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5e6282]" />
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-[8px] focus:border-[#97756e] focus:outline-none transition-colors"
                  placeholder="Choose a username"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[14px] text-[#181e4b] mb-2 font-['Plus_Jakarta_Sans:Medium',sans-serif]">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5e6282]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-[8px] focus:border-[#97756e] focus:outline-none transition-colors"
                  placeholder="Choose a password (min 6 characters)"
                  required
                />
              </div>
            </div>

            {/* Confirm Password Field */}
            <div>
              <label className="block text-[14px] text-[#181e4b] mb-2 font-['Plus_Jakarta_Sans:Medium',sans-serif]">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#5e6282]" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 border-2 border-gray-300 rounded-[8px] focus:border-[#97756e] focus:outline-none transition-colors"
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#97756e] text-white py-3 px-6 rounded-[8px] font-['Plus_Jakarta_Sans:Medium',sans-serif] hover:bg-[#8a6961] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating Account...' : 'Create Admin Account'}
            </button>
          </form>
        )}

        {/* Toggle Setup/Login */}
        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setShowSetup(!showSetup);
              setError('');
              setPassword('');
              setConfirmPassword('');
            }}
            className="text-[14px] text-[#97756e] hover:text-[#8a6961] transition-colors flex items-center justify-center gap-2 mx-auto"
          >
            {showSetup ? (
              <>← Back to Login</>
            ) : (
              <>
                <UserPlus className="w-4 h-4" />
                First time? Create admin account
              </>
            )}
          </button>
        </div>

        {/* Back to Home */}
        <div className="mt-4 text-center">
          <button
            onClick={() => navigate('/')}
            className="text-[14px] text-[#5e6282] hover:text-[#97756e] transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}