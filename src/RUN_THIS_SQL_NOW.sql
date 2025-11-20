-- ============================================================================
-- COPY THIS ENTIRE FILE AND RUN IN SUPABASE SQL EDITOR
-- ============================================================================
-- This will fix the RLS error: "new row violates row-level security policy"
-- ============================================================================

-- FIX CONTACT MESSAGES TABLE
ALTER TABLE public.contact_messages DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Enable insert for all users" ON public.contact_messages;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON public.contact_messages;
DROP POLICY IF EXISTS "Enable update for authenticated users" ON public.contact_messages;
DROP POLICY IF EXISTS "allow_all_inserts" ON public.contact_messages;
DROP POLICY IF EXISTS "allow_authenticated_select" ON public.contact_messages;
DROP POLICY IF EXISTS "allow_authenticated_update" ON public.contact_messages;

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_inserts" ON public.contact_messages
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_authenticated_select" ON public.contact_messages
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "allow_authenticated_update" ON public.contact_messages
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;
GRANT USAGE, SELECT ON SEQUENCE contact_messages_contact_id_seq TO anon, authenticated, service_role;

-- FIX TESTIMONIALS TABLE
ALTER TABLE public.testimonials DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_all_inserts" ON public.testimonials;
DROP POLICY IF EXISTS "allow_all_select" ON public.testimonials;
DROP POLICY IF EXISTS "allow_authenticated_update" ON public.testimonials;

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_inserts" ON public.testimonials
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_all_select" ON public.testimonials
  FOR SELECT USING (true);

CREATE POLICY "allow_authenticated_update" ON public.testimonials
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

GRANT INSERT ON public.testimonials TO anon, authenticated;
GRANT SELECT ON public.testimonials TO anon, authenticated;
GRANT UPDATE, DELETE ON public.testimonials TO authenticated;
GRANT ALL ON public.testimonials TO service_role;
GRANT USAGE, SELECT ON SEQUENCE testimonials_testimonial_id_seq TO anon, authenticated, service_role;

-- FIX USERS TABLE
ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_all_inserts" ON public.users;
DROP POLICY IF EXISTS "allow_all_select" ON public.users;
DROP POLICY IF EXISTS "allow_authenticated_update" ON public.users;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_inserts" ON public.users
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_all_select" ON public.users
  FOR SELECT USING (true);

CREATE POLICY "allow_authenticated_update" ON public.users
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

GRANT INSERT, SELECT ON public.users TO anon, authenticated;
GRANT UPDATE, DELETE ON public.users TO authenticated;
GRANT ALL ON public.users TO service_role;
GRANT USAGE, SELECT ON SEQUENCE users_user_id_seq TO anon, authenticated, service_role;

-- FIX CLIENT_USERS TABLE
ALTER TABLE public.client_users DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_all_inserts" ON public.client_users;
DROP POLICY IF EXISTS "allow_all_select" ON public.client_users;
DROP POLICY IF EXISTS "allow_authenticated_update" ON public.client_users;

ALTER TABLE public.client_users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_inserts" ON public.client_users
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_all_select" ON public.client_users
  FOR SELECT USING (true);

CREATE POLICY "allow_authenticated_update" ON public.client_users
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

GRANT INSERT, SELECT ON public.client_users TO anon, authenticated;
GRANT UPDATE, DELETE ON public.client_users TO authenticated;
GRANT ALL ON public.client_users TO service_role;
GRANT USAGE, SELECT ON SEQUENCE client_users_client_id_seq TO anon, authenticated, service_role;

-- FIX BOOKING_REQUESTS TABLE
ALTER TABLE public.booking_requests DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_all_inserts" ON public.booking_requests;
DROP POLICY IF EXISTS "allow_authenticated_select" ON public.booking_requests;
DROP POLICY IF EXISTS "allow_authenticated_update" ON public.booking_requests;

ALTER TABLE public.booking_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_inserts" ON public.booking_requests
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_authenticated_select" ON public.booking_requests
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "allow_authenticated_update" ON public.booking_requests
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

GRANT INSERT ON public.booking_requests TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.booking_requests TO authenticated;
GRANT ALL ON public.booking_requests TO service_role;
GRANT USAGE, SELECT ON SEQUENCE booking_requests_booking_id_seq TO anon, authenticated, service_role;

-- FIX INQUIRIES TABLE
ALTER TABLE public.inquiries DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_all_inserts" ON public.inquiries;
DROP POLICY IF EXISTS "allow_authenticated_select" ON public.inquiries;
DROP POLICY IF EXISTS "allow_authenticated_update" ON public.inquiries;

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_inserts" ON public.inquiries
  FOR INSERT WITH CHECK (true);

CREATE POLICY "allow_authenticated_select" ON public.inquiries
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "allow_authenticated_update" ON public.inquiries
  FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

GRANT INSERT ON public.inquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.inquiries TO authenticated;
GRANT ALL ON public.inquiries TO service_role;
GRANT USAGE, SELECT ON SEQUENCE inquiries_inquiry_id_seq TO anon, authenticated, service_role;

-- FIX TOURS TABLE
ALTER TABLE public.tours DISABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "allow_all_select" ON public.tours;
DROP POLICY IF EXISTS "allow_authenticated_all" ON public.tours;

ALTER TABLE public.tours ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_select" ON public.tours
  FOR SELECT USING (true);

CREATE POLICY "allow_authenticated_all" ON public.tours
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

GRANT SELECT ON public.tours TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.tours TO authenticated;
GRANT ALL ON public.tours TO service_role;

-- TEST THAT IT WORKED
DO $$
DECLARE test_id INTEGER;
BEGIN
    SET LOCAL ROLE anon;
    INSERT INTO public.contact_messages (first_name, last_name, email, phone, message, handled_status)
    VALUES ('RLS', 'Test', 'rls-test@example.com', '+1234567890', 'Testing RLS policies', false)
    RETURNING contact_id INTO test_id;
    RESET ROLE;
    DELETE FROM public.contact_messages WHERE contact_id = test_id;
    RAISE NOTICE '✅ SUCCESS! Contact form RLS is now fixed and working!';
EXCEPTION WHEN OTHERS THEN
    RESET ROLE;
    RAISE NOTICE '❌ ERROR: % - Contact support if you see this', SQLERRM;
END $$;
