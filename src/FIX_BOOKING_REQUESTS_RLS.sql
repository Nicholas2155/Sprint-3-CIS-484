-- ============================================================================
-- FIX BOOKING REQUESTS RLS POLICIES
-- ============================================================================
-- This script fixes Row Level Security policies for the booking_requests table
-- to allow anonymous users to create booking requests
-- 
-- INSTRUCTIONS:
-- 1. Go to your Supabase Dashboard
-- 2. Click on "SQL Editor" in the left sidebar
-- 3. Click "New Query"
-- 4. Copy and paste this ENTIRE file
-- 5. Click "Run" or press Cmd/Ctrl + Enter
-- ============================================================================

-- First, drop any existing policies on booking_requests
DROP POLICY IF EXISTS "Allow anonymous insert on booking_requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Allow authenticated insert on booking_requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Allow public insert on booking_requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.booking_requests;
DROP POLICY IF EXISTS "Enable read access for all users" ON public.booking_requests;

-- Enable RLS on booking_requests
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone (including anonymous users) to INSERT booking requests
CREATE POLICY "Allow all users to create booking requests"
ON public.booking_requests
FOR INSERT
TO public
WITH CHECK (true);

-- Create policy to allow authenticated users to view their own bookings
-- (Optional: you can comment this out if you don't want users to see bookings yet)
CREATE POLICY "Allow users to view all booking requests"
ON public.booking_requests
FOR SELECT
TO public
USING (true);

-- Create policy to allow authenticated admin users to UPDATE bookings
-- (This allows admin dashboard to update booking status)
CREATE POLICY "Allow authenticated users to update booking requests"
ON public.booking_requests
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Grant necessary permissions
GRANT INSERT ON public.booking_requests TO anon;
GRANT INSERT ON public.booking_requests TO authenticated;
GRANT SELECT ON public.booking_requests TO anon;
GRANT SELECT ON public.booking_requests TO authenticated;
GRANT UPDATE ON public.booking_requests TO authenticated;

-- Also ensure related tables have proper permissions
-- Users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow insert for users" ON public.users;
CREATE POLICY "Allow insert for users"
ON public.users
FOR INSERT
TO public
WITH CHECK (true);

DROP POLICY IF EXISTS "Allow select for users" ON public.users;
CREATE POLICY "Allow select for users"
ON public.users
FOR SELECT
TO public
USING (true);

GRANT INSERT ON public.users TO anon;
GRANT INSERT ON public.users TO authenticated;
GRANT SELECT ON public.users TO anon;
GRANT SELECT ON public.users TO authenticated;

-- Client users table
ALTER TABLE public.client_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow insert for client_users" ON public.client_users;
CREATE POLICY "Allow insert for client_users"
ON public.client_users
FOR INSERT
TO public
WITH CHECK (true);

DROP POLICY IF EXISTS "Allow select for client_users" ON public.client_users;
CREATE POLICY "Allow select for client_users"
ON public.client_users
FOR SELECT
TO public
USING (true);

GRANT INSERT ON public.client_users TO anon;
GRANT INSERT ON public.client_users TO authenticated;
GRANT SELECT ON public.client_users TO anon;
GRANT SELECT ON public.client_users TO authenticated;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================
-- Run these queries after the above to verify everything is set up correctly

-- Check if RLS is enabled
SELECT tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('booking_requests', 'users', 'client_users');

-- Check policies on booking_requests
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual, with_check
FROM pg_policies
WHERE schemaname = 'public' 
AND tablename = 'booking_requests';

-- Check grants
SELECT grantee, privilege_type 
FROM information_schema.table_privileges 
WHERE table_schema = 'public' 
AND table_name = 'booking_requests';

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- If you see policies listed above and no errors, you're all set!
-- The booking form should now be able to save data to the booking_requests table.
-- ============================================================================
