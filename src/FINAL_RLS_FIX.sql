-- ============================================================================
-- FINAL RLS FIX FOR CONTACT MESSAGES
-- ============================================================================
-- This script fixes Row Level Security policies to allow anonymous users
-- to submit contact forms and complete bookings.
--
-- INSTRUCTIONS:
-- 1. Go to your Supabase Dashboard
-- 2. Click "SQL Editor" in the left sidebar
-- 3. Click "New Query"
-- 4. Copy and paste this ENTIRE file
-- 5. Click "Run" button
-- 6. Wait for success message
-- ============================================================================

-- Step 1: Drop ALL existing policies on contact_messages
-- (This removes any conflicting or broken policies)
DROP POLICY IF EXISTS "Allow anonymous insert contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Allow insert contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Enable insert for all users" ON contact_messages;
DROP POLICY IF EXISTS "Enable read access for all users" ON contact_messages;
DROP POLICY IF EXISTS "Allow public insert" ON contact_messages;
DROP POLICY IF EXISTS "Public can insert contact messages" ON contact_messages;
DROP POLICY IF EXISTS "Anyone can insert contact messages" ON contact_messages;

-- Step 2: Make sure RLS is enabled on the table
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Step 3: Create a single, permissive INSERT policy for everyone (including anonymous)
CREATE POLICY "allow_anonymous_contact_insert"
ON contact_messages
FOR INSERT
TO public
WITH CHECK (true);

-- Step 4: Create SELECT policy so authenticated users can read (for admin dashboard)
CREATE POLICY "allow_authenticated_contact_select"
ON contact_messages
FOR SELECT
TO authenticated
USING (true);

-- Step 5: Create UPDATE policy for authenticated users (admin can mark as handled)
CREATE POLICY "allow_authenticated_contact_update"
ON contact_messages
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- ============================================================================
-- FIX OTHER TABLES THAT MIGHT HAVE RLS ISSUES
-- ============================================================================

-- FIX TESTIMONIALS (Reviews)
DROP POLICY IF EXISTS "Allow anonymous insert testimonials" ON testimonials;
DROP POLICY IF EXISTS "Public can insert testimonials" ON testimonials;

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_testimonial_insert"
ON testimonials
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "allow_public_testimonial_select"
ON testimonials
FOR SELECT
TO public
USING (true);

CREATE POLICY "allow_authenticated_testimonial_update"
ON testimonials
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- FIX NEWSLETTER_SUBSCRIPTIONS
DROP POLICY IF EXISTS "Allow anonymous insert newsletter" ON newsletter_subscriptions;
DROP POLICY IF EXISTS "Public can insert newsletter" ON newsletter_subscriptions;

ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_newsletter_insert"
ON newsletter_subscriptions
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "allow_anonymous_newsletter_update"
ON newsletter_subscriptions
FOR UPDATE
TO public
USING (true)
WITH CHECK (true);

CREATE POLICY "allow_authenticated_newsletter_select"
ON newsletter_subscriptions
FOR SELECT
TO authenticated
USING (true);

-- FIX USERS TABLE (needed for booking flow)
DROP POLICY IF EXISTS "Allow anonymous insert users" ON users;
DROP POLICY IF EXISTS "Public can insert users" ON users;

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_user_insert"
ON users
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "allow_anonymous_user_select"
ON users
FOR SELECT
TO public
USING (true);

CREATE POLICY "allow_authenticated_user_update"
ON users
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- FIX CLIENT_USERS TABLE (needed for booking flow)
DROP POLICY IF EXISTS "Allow anonymous insert client_users" ON client_users;
DROP POLICY IF EXISTS "Public can insert client_users" ON client_users;

ALTER TABLE client_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_client_user_insert"
ON client_users
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "allow_anonymous_client_user_select"
ON client_users
FOR SELECT
TO public
USING (true);

CREATE POLICY "allow_authenticated_client_user_update"
ON client_users
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- FIX BOOKING_REQUESTS TABLE (needed for booking flow)
DROP POLICY IF EXISTS "Allow anonymous insert booking_requests" ON booking_requests;
DROP POLICY IF EXISTS "Public can insert booking_requests" ON booking_requests;

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_booking_insert"
ON booking_requests
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "allow_authenticated_booking_select"
ON booking_requests
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "allow_authenticated_booking_update"
ON booking_requests
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- FIX INQUIRIES TABLE (needed for booking flow)
DROP POLICY IF EXISTS "Allow anonymous insert inquiries" ON inquiries;
DROP POLICY IF EXISTS "Public can insert inquiries" ON inquiries;

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_inquiry_insert"
ON inquiries
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "allow_authenticated_inquiry_select"
ON inquiries
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "allow_authenticated_inquiry_update"
ON inquiries
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- FIX MEETINGS TABLE (needed for scheduling)
DROP POLICY IF EXISTS "Allow anonymous insert meetings" ON meetings;
DROP POLICY IF EXISTS "Public can insert meetings" ON meetings;

ALTER TABLE meetings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_anonymous_meeting_insert"
ON meetings
FOR INSERT
TO public
WITH CHECK (true);

CREATE POLICY "allow_authenticated_meeting_select"
ON meetings
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "allow_authenticated_meeting_update"
ON meetings
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- FIX TOURS TABLE (public needs to read tours)
DROP POLICY IF EXISTS "Public can select tours" ON tours;

ALTER TABLE tours ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_public_tour_select"
ON tours
FOR SELECT
TO public
USING (is_active = true);

CREATE POLICY "allow_authenticated_tour_all"
ON tours
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);

-- ============================================================================
-- VERIFICATION
-- ============================================================================

-- Check that policies were created successfully
SELECT 
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- If you see the query results above, the policies were created successfully.
-- Now refresh your website and try submitting the contact form.
-- ============================================================================
