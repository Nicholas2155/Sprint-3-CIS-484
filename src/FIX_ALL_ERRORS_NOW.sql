-- ============================================================================
-- COMPLETE FIX FOR BOOKING ERRORS
-- ============================================================================
-- This fixes:
-- 1. RLS policy violation for inquiries table
-- 2. Missing tour records causing foreign key constraint errors
-- 
-- INSTRUCTIONS:
-- 1. Go to Supabase Dashboard → SQL Editor
-- 2. Create New Query
-- 3. Copy and paste this ENTIRE file
-- 4. Click RUN
-- ============================================================================

-- ============================================================================
-- PART 1: FIX INQUIRIES TABLE RLS POLICIES
-- ============================================================================

-- Drop existing policies on inquiries
DROP POLICY IF EXISTS "Allow anonymous insert on inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Allow authenticated insert on inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Allow public insert on inquiries" ON public.inquiries;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.inquiries;

-- Enable RLS on inquiries
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to INSERT inquiries
CREATE POLICY "Allow all users to create inquiries"
ON public.inquiries
FOR INSERT
TO public
WITH CHECK (true);

-- Create policy to allow viewing inquiries
CREATE POLICY "Allow all users to view inquiries"
ON public.inquiries
FOR SELECT
TO public
USING (true);

-- Create policy to allow authenticated users to UPDATE inquiries
CREATE POLICY "Allow authenticated users to update inquiries"
ON public.inquiries
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Grant permissions for inquiries
GRANT INSERT ON public.inquiries TO anon;
GRANT INSERT ON public.inquiries TO authenticated;
GRANT SELECT ON public.inquiries TO anon;
GRANT SELECT ON public.inquiries TO authenticated;
GRANT UPDATE ON public.inquiries TO authenticated;

-- ============================================================================
-- PART 2: CREATE TOUR RECORDS
-- ============================================================================

-- Insert tours if they don't exist (using ON CONFLICT to avoid duplicates)
INSERT INTO public.tours (tour_id, name, description, duration_days, base_price, is_active)
VALUES
  (1, 'Taste of Tanzania', '7 Days / 6 Nights - Experience the essence of Tanzania with this carefully curated safari adventure', 7, 2850, true),
  (2, 'Wilderness Tanzania', '10 Days / 9 Nights - Venture deep into Tanzania''s untamed wilderness on this immersive safari experience', 10, 4200, true),
  (3, 'Best of Tanzania', '14 Days / 13 Nights - Comprehensive tour showcasing the very best of Tanzania''s natural wonders and cultural heritage', 14, 5800, true),
  (4, 'Highlights of Tanzania', '8 Days / 7 Nights - Discover Tanzania''s most iconic destinations on this highlights tour', 8, 3400, true),
  (5, 'Epic Adventure', '16 Days / 15 Nights - Ultimate thrill-seekers adventure combining wildlife experiences with adrenaline activities', 16, 7200, true),
  (6, 'Ndutu Migration Footsteps', '6 Days / 5 Nights - Follow the Great Migration and witness the dramatic calving season', 6, 3200, true),
  (7, 'Wildebeest Mara River', '5 Days / 4 Nights - Experience the dramatic Mara River crossing during the Great Migration', 5, 3800, true),
  (8, 'Wildebeest Migration', '12 Days / 11 Nights - Follow the complete migration cycle tracking the herds throughout their journey', 12, 6400, true),
  (9, 'Zanzibar Beach', '5 Days / 4 Nights - Escape to tropical paradise with cultural exploration and beach relaxation', 5, 1800, true),
  (10, 'Mt. Kilimanjaro Trek', '8 Days / 7 Nights - Conquer Africa''s highest peak on this challenging trek to the Roof of Africa', 8, 2400, true),
  (11, 'Birds of Tanzania', '10 Days / 9 Nights - Specialized birding safari for enthusiasts seeking Tanzania''s incredible avian diversity', 10, 4600, true),
  (12, 'Tanzania Culture', '9 Days / 8 Nights - Immerse yourself in Tanzania''s rich cultural tapestry with community visits', 9, 3100, true)
ON CONFLICT (tour_id) 
DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  duration_days = EXCLUDED.duration_days,
  base_price = EXCLUDED.base_price,
  is_active = EXCLUDED.is_active;

-- ============================================================================
-- PART 3: ADD MISSING COLUMNS TO BOOKING_REQUESTS
-- ============================================================================

-- Add preferred_payment_method column if it doesn't exist
ALTER TABLE public.booking_requests 
ADD COLUMN IF NOT EXISTS preferred_payment_method TEXT;

-- Add other potentially missing columns
ALTER TABLE public.booking_requests 
ADD COLUMN IF NOT EXISTS accommodation_pref TEXT;

ALTER TABLE public.booking_requests 
ADD COLUMN IF NOT EXISTS special_requests TEXT;

ALTER TABLE public.booking_requests 
ADD COLUMN IF NOT EXISTS travel_end_date DATE;

-- Add helpful comments
COMMENT ON COLUMN public.booking_requests.preferred_payment_method 
IS 'User preferred payment method: credit-card, paypal, mobile-money, or bank-transfer';

COMMENT ON COLUMN public.booking_requests.accommodation_pref 
IS 'Preferred accommodation level: Budget / Economy, Mid-Range, or Luxury / Premium';

-- ============================================================================
-- PART 4: FIX BOOKING_REQUESTS RLS (if not already done)
-- ============================================================================

-- Drop existing policies on booking_requests
DROP POLICY IF EXISTS "Allow anonymous insert on booking_requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Allow authenticated insert on booking_requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Allow public insert on booking_requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Enable insert for all users" ON public.booking_requests;
DROP POLICY IF EXISTS "Allow all users to create booking requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Allow users to view all booking requests" ON public.booking_requests;
DROP POLICY IF EXISTS "Allow authenticated users to update booking requests" ON public.booking_requests;

-- Enable RLS on booking_requests
ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to INSERT booking requests
CREATE POLICY "Allow all users to create booking requests"
ON public.booking_requests
FOR INSERT
TO public
WITH CHECK (true);

-- Create policy to allow viewing booking requests
CREATE POLICY "Allow all users to view booking requests"
ON public.booking_requests
FOR SELECT
TO public
USING (true);

-- Create policy to allow authenticated users to UPDATE bookings
CREATE POLICY "Allow authenticated users to update booking requests"
ON public.booking_requests
FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

-- Grant permissions for booking_requests
GRANT INSERT ON public.booking_requests TO anon;
GRANT INSERT ON public.booking_requests TO authenticated;
GRANT SELECT ON public.booking_requests TO anon;
GRANT SELECT ON public.booking_requests TO authenticated;
GRANT UPDATE ON public.booking_requests TO authenticated;

-- ============================================================================
-- PART 5: FIX USERS AND CLIENT_USERS RLS (if not already done)
-- ============================================================================

-- Users table
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow insert for users" ON public.users;
DROP POLICY IF EXISTS "Allow select for users" ON public.users;

CREATE POLICY "Allow insert for users"
ON public.users
FOR INSERT
TO public
WITH CHECK (true);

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
DROP POLICY IF EXISTS "Allow select for client_users" ON public.client_users;

CREATE POLICY "Allow insert for client_users"
ON public.client_users
FOR INSERT
TO public
WITH CHECK (true);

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

-- Check tours were created
SELECT tour_id, name, base_price, is_active FROM public.tours ORDER BY tour_id;

-- Check RLS policies on inquiries
SELECT tablename, policyname, cmd
FROM pg_policies
WHERE schemaname = 'public' AND tablename = 'inquiries';

-- Check RLS policies on booking_requests
SELECT tablename, policyname, cmd
FROM pg_policies
WHERE schemaname = 'public' AND tablename = 'booking_requests';

-- Check table permissions
SELECT 
  grantee, 
  table_name, 
  privilege_type 
FROM information_schema.table_privileges 
WHERE table_schema = 'public' 
  AND table_name IN ('inquiries', 'booking_requests', 'users', 'client_users', 'tours')
  AND grantee IN ('anon', 'authenticated')
ORDER BY table_name, grantee;

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- If you see:
-- - 12 tours listed (tour_id 1-12)
-- - Policies for inquiries and booking_requests
-- - Permissions granted to anon and authenticated
-- 
-- Then you're ALL SET! ✅
-- The booking form should now work without any errors.
-- ============================================================================
