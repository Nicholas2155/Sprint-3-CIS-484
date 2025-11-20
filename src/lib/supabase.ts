import { createClient } from '@supabase/supabase-js';
import { projectId, publicAnonKey } from '../utils/supabase/info';

// Initialize Supabase client
// First try environment variables, then fall back to info.tsx
const supabaseUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) 
  || `https://${projectId}.supabase.co`;
const supabaseAnonKey = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY) 
  || publicAnonKey;

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Database types matching the new schema

export type User = {
  user_id?: number;
  first_name?: string;
  last_name?: string;
  email: string;
  phone?: string;
  auth_user_id?: string;
  last_login?: string;
  created_at?: string;
  updated_at?: string;
};

export type ClientUser = {
  client_id?: number;
  user_id: number;
  country?: string;
  preferred_contact_method?: string;
};

export type ContactMessage = {
  contact_id?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  phone?: string;
  message?: string;
  created_at?: string;
  handled_status?: boolean;
};

export type Testimonial = {
  testimonial_id?: number;
  author_name?: string;
  rating?: number;
  text?: string;
  source?: string;
};

export type Tour = {
  tour_id?: number;
  name: string;
  summary?: string;
  description?: string;
  base_price?: number;
  duration_days?: number;
  is_active?: boolean;
  is_featured?: boolean;
  created_at?: string;
  updated_at?: string;
};

export type BookingRequest = {
  booking_id?: number;
  tour_id: number;
  client_id: number;
  num_adults?: number;
  num_children?: number;
  start_date?: string;
  travel_end_date?: string;
  special_requests?: string;
  accommodation_pref?: string;
  booking_status?: string;
  notified?: boolean;
  created_at?: string;
};

export type Inquiry = {
  inquiry_id?: number;
  tour_id: number;
  client_id: number;
  first_name?: string;
  last_name?: string;
  country?: string;
  message?: string;
  travel_date?: string;
  source_page?: string;
  status?: string;
  created_at?: string;
};

export type Meeting = {
  meeting_id?: number;
  client_id?: number;
  name: string;
  email: string;
  phone?: string;
  meeting_date: string;
  meeting_time: string;
  timezone?: string;
  notes?: string;
  status?: string;
  created_at?: string;
};

export type NewsletterSubscription = {
  subscription_id?: number;
  email: string;
  subscribed?: boolean;
  created_at?: string;
};

// Legacy types for backward compatibility
export type Booking = BookingRequest;
export type Review = Testimonial;
export type ContactSubmission = ContactMessage;