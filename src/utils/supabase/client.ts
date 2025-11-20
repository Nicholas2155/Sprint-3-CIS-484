import { supabase } from '../../lib/supabase';
import type { 
  BookingRequest, 
  Testimonial, 
  ContactMessage, 
  NewsletterSubscription, 
  Meeting,
  Inquiry,
  User,
  ClientUser,
  Tour
} from '../../lib/supabase';
import { md5 } from '../md5-hash';

// Helper function to check if Supabase is initialized
const checkSupabase = () => {
  if (!supabase) {
    return null; // Return null instead of throwing error
  }
  return supabase;
};

// Helper to show warning only once
let warningShown = false;
const showSupabaseWarning = () => {
  if (!warningShown) {
    console.warn('ℹ️ Supabase not configured. Using mock data. To enable real database, add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.');
    warningShown = true;
  }
};

// ============================================================================
// ADMIN AUTHENTICATION
// ============================================================================

export const loginAdmin = async (username: string, password: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    // Mock admin login for development
    if (username === 'admin' && password === 'admin') {
      return {
        admin_id: 1,
        user_id: 1,
        email: 'admin@example.com',
        role: 'super_admin',
        active: true,
        message: 'Mock admin login successful'
      };
    }
    throw new Error('Invalid username or password');
  }
  
  try {
    console.log('Attempting Supabase Auth login for:', username);
    
    // Use Supabase Auth to sign in
    const { data: authData, error: authError } = await client.auth.signInWithPassword({
      email: username,
      password: password,
    });
    
    if (authError) {
      console.error('Supabase Auth error:', authError);
      throw new Error('Invalid email or password');
    }
    
    if (!authData.user) {
      console.error('No user returned from Supabase Auth');
      throw new Error('Authentication failed');
    }
    
    console.log('Supabase Auth successful, user ID:', authData.user.id);
    console.log('Looking up user in users table by email:', authData.user.email);
    
    // Find the user in the users table by email
    const { data: user, error: userError } = await client
      .from('users')
      .select('user_id, email, first_name, last_name')
      .eq('email', authData.user.email)
      .single();
    
    if (userError) {
      console.error('Error fetching user from users table:', userError);
      await client.auth.signOut();
      throw new Error('User account not found in database. Please contact administrator.');
    }
    
    if (!user) {
      console.error('User not found in users table');
      await client.auth.signOut();
      throw new Error('User account not found. Please contact administrator.');
    }
    
    console.log('User found in database, user_id:', user.user_id);
    console.log('Checking admin privileges...');
    
    // Check if user is an admin
    const { data: adminUser, error: adminError } = await client
      .from('admin_users')
      .select('admin_id, user_id, role, active, last_login')
      .eq('user_id', user.user_id)
      .single();
    
    if (adminError) {
      console.error('Error fetching admin_users:', adminError);
      await client.auth.signOut();
      throw new Error('Access denied. You do not have admin privileges.');
    }
    
    if (!adminUser) {
      console.error('No admin record found for user');
      await client.auth.signOut();
      throw new Error('Access denied. You do not have admin privileges.');
    }
    
    console.log('Admin record found, admin_id:', adminUser.admin_id, 'role:', adminUser.role);
    
    // Check if admin account is active
    if (!adminUser.active) {
      console.error('Admin account is inactive');
      await client.auth.signOut();
      throw new Error('Account is deactivated. Please contact system administrator.');
    }
    
    console.log('Admin account is active, updating last login...');
    
    // Update last login timestamp
    await client
      .from('admin_users')
      .update({ last_login: new Date().toISOString() })
      .eq('admin_id', adminUser.admin_id);
    
    console.log('Login successful!');
    
    return {
      admin_id: adminUser.admin_id,
      user_id: adminUser.user_id,
      email: user.email,
      first_name: user.first_name,
      last_name: user.last_name,
      role: adminUser.role,
      active: adminUser.active,
      message: 'Login successful'
    };
  } catch (error: any) {
    console.error('Error logging in admin:', error);
    throw error;
  }
};

export const createAdminUser = async (username: string, password: string, role: string = 'admin') => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return {
      admin_id: Date.now(),
      user_id: Date.now(),
      email: username,
      role,
      active: true,
      message: 'Mock admin user created'
    };
  }
  
  try {
    console.log('Creating admin user:', username);
    
    // Create user in Supabase Auth with email confirmation disabled
    const { data: authData, error: authError } = await client.auth.signUp({
      email: username,
      password: password,
      options: {
        emailRedirectTo: undefined,
        data: {
          email_confirmed: true
        }
      }
    });
    
    if (authError) {
      console.error('Supabase Auth signup error:', authError);
      if (authError.message.includes('already registered')) {
        throw new Error('A user with this email already exists');
      }
      throw authError;
    }
    
    if (!authData.user) {
      throw new Error('Failed to create user account');
    }
    
    console.log('Supabase Auth user created:', authData.user.id);
    
    // Create user in users table
    const { data: newUser, error: userError } = await client
      .from('users')
      .insert([{
        email: username,
        first_name: 'Admin',
        last_name: 'User'
      }])
      .select()
      .single();
    
    if (userError) {
      console.error('Error creating user in users table:', userError);
      // If user table insert fails, we should clean up the auth user
      // Note: This requires admin privileges
      throw userError;
    }
    
    console.log('User created in users table:', newUser.user_id);
    
    // Create admin user record
    const { data: adminUser, error: adminError } = await client
      .from('admin_users')
      .insert([{
        user_id: newUser.user_id,
        role,
        active: true
      }])
      .select()
      .single();
    
    if (adminError) {
      console.error('Error creating admin user record:', adminError);
      throw adminError;
    }
    
    console.log('Admin user created successfully:', adminUser.admin_id);
    
    return {
      admin_id: adminUser.admin_id,
      user_id: adminUser.user_id,
      email: newUser.email,
      role: adminUser.role,
      active: adminUser.active,
      message: 'Admin user created successfully'
    };
  } catch (error: any) {
    console.error('Error creating admin user:', error);
    throw error;
  }
};

export const getAllAdminUsers = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('admin_users')
      .select(`
        admin_id,
        user_id,
        role,
        active,
        last_login,
        users (
          email,
          first_name,
          last_name
        )
      `)
      .order('admin_id', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching admin users:', error);
    throw error;
  }
};

export const updateAdminUserStatus = async (adminId: number, isActive: boolean) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return { admin_id: adminId, active: isActive };
  }
  
  try {
    const { data, error } = await client
      .from('admin_users')
      .update({ active: isActive })
      .eq('admin_id', adminId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  } catch (error: any) {
    console.error('Error updating admin user status:', error);
    throw error;
  }
};

export const getAdminLoginLogs = async (limit: number = 50) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('admin_login_logs')
      .select(`
        *,
        admin_users (
          username,
          role
        )
      `)
      .order('login_at', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching admin login logs:', error);
    throw error;
  }
};

// ============================================================================
// CLIENT USER AUTHENTICATION
// ============================================================================

export const signUpUser = async (email: string, password: string, fullName: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return {
      client_user_id: Date.now(),
      email,
      full_name: fullName,
      message: 'Mock user created'
    };
  }
  
  try {
    // Hash the password
    const passwordHash = md5(password);
    
    // Create client user
    const { data, error } = await client
      .from('client_users')
      .insert([{
        email,
        password_hash: passwordHash,
        full_name: fullName
      }])
      .select()
      .single();
    
    if (error) {
      if (error.code === '23505') { // Unique violation
        throw new Error('An account with this email already exists');
      }
      throw error;
    }
    
    return data;
  } catch (error: any) {
    console.error('Error signing up user:', error);
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    // Mock user login for development
    return {
      client_user_id: 1,
      email,
      full_name: 'Mock User',
      message: 'Mock user login successful'
    };
  }
  
  try {
    // Get user by email
    const { data: user, error: userError } = await client
      .from('client_users')
      .select('*')
      .eq('email', email)
      .single();
    
    if (userError || !user) {
      throw new Error('Invalid email or password');
    }
    
    // Verify password
    const passwordHash = md5(password);
    
    if (user.password_hash !== passwordHash) {
      throw new Error('Invalid email or password');
    }
    
    // Update last login
    await client
      .from('client_users')
      .update({ last_login: new Date().toISOString() })
      .eq('client_user_id', user.client_user_id);
    
    return {
      client_user_id: user.client_user_id,
      email: user.email,
      full_name: user.full_name,
      message: 'Login successful'
    };
  } catch (error: any) {
    console.error('Error logging in user:', error);
    throw error;
  }
};

export const recordLoginActivity = async (clientUserId: number, email: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return;
  }
  
  try {
    await client.from('client_login_logs').insert([{
      client_user_id: clientUserId,
      email,
      login_success: true
    }]);
  } catch (error: any) {
    console.error('Error recording login activity:', error);
  }
};

// ============================================================================
// CONTACT SUBMISSIONS
// ============================================================================

export const submitContactForm = async (data: Omit<ContactMessage, 'message_id' | 'created_at' | 'status'>) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    console.log('📝 Contact form submission (mock):', data);
    return { message_id: Date.now(), ...data, status: 'new' };
  }
  
  try {
    const { data: result, error } = await client
      .from('contact_messages')
      .insert([data])
      .select()
      .single();
    
    if (error) throw error;
    return result;
  } catch (error: any) {
    console.error('Error submitting contact form:', error);
    throw error;
  }
};

export const getContactSubmissions = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching contact submissions:', error);
    throw error;
  }
};

export const updateContactStatus = async (messageId: number, status: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return;
  }
  
  try {
    const { error } = await client
      .from('contact_messages')
      .update({ status })
      .eq('message_id', messageId);
    
    if (error) throw error;
  } catch (error: any) {
    console.error('Error updating contact status:', error);
    throw error;
  }
};

// ============================================================================
// BOOKING INQUIRIES
// ============================================================================

export const submitBookingRequest = async (data: Omit<BookingRequest, 'booking_id' | 'created_at' | 'status'>) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    console.log('📝 Booking request submission (mock):', data);
    return { booking_id: Date.now(), ...data, status: 'pending' };
  }
  
  try {
    const { data: result, error } = await client
      .from('booking_requests')
      .insert([data])
      .select()
      .single();
    
    if (error) throw error;
    return result;
  } catch (error: any) {
    console.error('Error submitting booking request:', error);
    throw error;
  }
};

export const getBookingInquiries = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('booking_requests')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching booking inquiries:', error);
    throw error;
  }
};

export const updateBookingStatus = async (bookingId: number, status: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return;
  }
  
  try {
    const { error } = await client
      .from('booking_requests')
      .update({ booking_status: status })
      .eq('booking_id', bookingId);
    
    if (error) throw error;
  } catch (error: any) {
    console.error('Error updating booking status:', error);
    throw error;
  }
};

// ============================================================================
// TESTIMONIALS
// ============================================================================

export const getTestimonials = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('testimonials')
      .select('*')
      .eq('is_approved', true)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching testimonials:', error);
    throw error;
  }
};

export const submitTestimonial = async (data: Omit<Testimonial, 'testimonial_id' | 'created_at' | 'is_approved'>) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    console.log('📝 Testimonial submission (mock):', data);
    return { testimonial_id: Date.now(), ...data, is_approved: false };
  }
  
  try {
    const { data: result, error } = await client
      .from('testimonials')
      .insert([{ ...data, is_approved: false }])
      .select()
      .single();
    
    if (error) throw error;
    return result;
  } catch (error: any) {
    console.error('Error submitting testimonial:', error);
    throw error;
  }
};

export const getPendingTestimonials = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('testimonials')
      .select('*')
      .eq('is_approved', false)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching pending testimonials:', error);
    throw error;
  }
};

export const approveTestimonial = async (testimonialId: number) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return;
  }
  
  try {
    const { error } = await client
      .from('testimonials')
      .update({ is_approved: true })
      .eq('testimonial_id', testimonialId);
    
    if (error) throw error;
  } catch (error: any) {
    console.error('Error approving testimonial:', error);
    throw error;
  }
};

export const deleteTestimonial = async (testimonialId: number) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return;
  }
  
  try {
    const { error } = await client
      .from('testimonials')
      .delete()
      .eq('testimonial_id', testimonialId);
    
    if (error) throw error;
  } catch (error: any) {
    console.error('Error deleting testimonial:', error);
    throw error;
  }
};

// ============================================================================
// NEWSLETTER SUBSCRIPTIONS
// ============================================================================

export const subscribeToNewsletter = async (email: string, source: string = 'website') => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    console.log('📧 Newsletter subscription (mock):', email);
    return { subscription_id: Date.now(), email, source };
  }
  
  try {
    const { data, error } = await client
      .from('newsletter_subscriptions')
      .insert([{ email, source }])
      .select()
      .single();
    
    if (error) {
      if (error.code === '23505') { // Unique violation
        throw new Error('This email is already subscribed to our newsletter');
      }
      throw error;
    }
    
    return data;
  } catch (error: any) {
    console.error('Error subscribing to newsletter:', error);
    throw error;
  }
};

export const getNewsletterSubscribers = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('newsletter_subscriptions')
      .select('*')
      .order('subscribed_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching newsletter subscribers:', error);
    throw error;
  }
};

// ============================================================================
// MEETINGS
// ============================================================================

export const scheduleMeeting = async (data: Omit<Meeting, 'meeting_id' | 'created_at' | 'status'>) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    console.log('📅 Meeting scheduled (mock):', data);
    return { meeting_id: Date.now(), ...data, status: 'scheduled' };
  }
  
  try {
    const { data: result, error } = await client
      .from('meetings')
      .insert([{ ...data, status: 'scheduled' }])
      .select()
      .single();
    
    if (error) throw error;
    return result;
  } catch (error: any) {
    console.error('Error scheduling meeting:', error);
    throw error;
  }
};

export const getMeetings = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('meetings')
      .select('*')
      .order('meeting_date', { ascending: true });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching meetings:', error);
    throw error;
  }
};

export const updateMeetingStatus = async (meetingId: number, status: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return;
  }
  
  try {
    const { error } = await client
      .from('meetings')
      .update({ status })
      .eq('meeting_id', meetingId);
    
    if (error) throw error;
  } catch (error: any) {
    console.error('Error updating meeting status:', error);
    throw error;
  }
};

// ============================================================================
// INQUIRIES
// ============================================================================

export const submitInquiry = async (data: Omit<Inquiry, 'inquiry_id' | 'created_at' | 'status'>) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    console.log('📝 Inquiry submitted (mock):', data);
    return { inquiry_id: Date.now(), ...data, status: 'new' };
  }
  
  try {
    const { data: result, error } = await client
      .from('inquiries')
      .insert([data])
      .select()
      .single();
    
    if (error) throw error;
    return result;
  } catch (error: any) {
    console.error('Error submitting inquiry:', error);
    throw error;
  }
};

export const getInquiries = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('inquiries')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching inquiries:', error);
    throw error;
  }
};

export const updateInquiryStatus = async (inquiryId: number, status: string) => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return;
  }
  
  try {
    const { error } = await client
      .from('inquiries')
      .update({ status })
      .eq('inquiry_id', inquiryId);
    
    if (error) throw error;
  } catch (error: any) {
    console.error('Error updating inquiry status:', error);
    throw error;
  }
};

// ============================================================================
// ADDITIONAL ALIASES AND HELPER FUNCTIONS
// ============================================================================

// Aliases for different naming conventions used across the app
export const createContactSubmission = submitContactForm;
export const createMeeting = scheduleMeeting;
export const createBooking = submitBookingRequest;
export const createReview = submitTestimonial;
export const getApprovedReviews = getTestimonials;
export const getAllMeetings = getMeetings;
export const getAllBookings = getBookingInquiries;

// Get pending bookings (status = 'pending')
export const getPendingBookings = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('booking_requests')
      .select('*')
      .eq('booking_status', 'pending')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching pending bookings:', error);
    throw error;
  }
};

// Get confirmed bookings with user information
export const getConfirmedBookingsWithUserInfo = async () => {
  const client = checkSupabase();
  
  if (!client) {
    showSupabaseWarning();
    return [];
  }
  
  try {
    const { data, error } = await client
      .from('booking_requests')
      .select(`
        *,
        client_users!inner (
          client_id,
          user_id,
          users!inner (
            email,
            first_name,
            last_name
          )
        )
      `)
      .eq('booking_status', 'confirmed')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data || [];
  } catch (error: any) {
    console.error('Error fetching confirmed bookings with user info:', error);
    throw error;
  }
};