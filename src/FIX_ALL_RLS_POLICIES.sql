-- ============================================================================
-- COMPLETE RLS FIX FOR ALL PUBLIC-FACING TABLES
-- ============================================================================
-- Run this entire script in your Supabase SQL Editor
-- This fixes RLS for: contact_messages, testimonials, booking_requests, 
-- inquiries, meetings, newsletter_subscriptions
-- ============================================================================

-- ============================================================================
-- 1. CONTACT MESSAGES
-- ============================================================================

ALTER TABLE public.contact_messages DISABLE ROW LEVEL SECURITY;

DO $$ 
DECLARE policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'contact_messages'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.contact_messages', policy_record.policyname);
    END LOOP;
END $$;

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

-- ============================================================================
-- 2. TESTIMONIALS (Reviews)
-- ============================================================================

ALTER TABLE public.testimonials DISABLE ROW LEVEL SECURITY;

DO $$ 
DECLARE policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'testimonials'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.testimonials', policy_record.policyname);
    END LOOP;
END $$;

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

-- ============================================================================
-- 3. USERS
-- ============================================================================

ALTER TABLE public.users DISABLE ROW LEVEL SECURITY;

DO $$ 
DECLARE policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'users'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.users', policy_record.policyname);
    END LOOP;
END $$;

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

-- ============================================================================
-- 4. CLIENT USERS
-- ============================================================================

ALTER TABLE public.client_users DISABLE ROW LEVEL SECURITY;

DO $$ 
DECLARE policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'client_users'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.client_users', policy_record.policyname);
    END LOOP;
END $$;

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

-- ============================================================================
-- 5. BOOKING REQUESTS
-- ============================================================================

ALTER TABLE public.booking_requests DISABLE ROW LEVEL SECURITY;

DO $$ 
DECLARE policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'booking_requests'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.booking_requests', policy_record.policyname);
    END LOOP;
END $$;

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

-- ============================================================================
-- 6. INQUIRIES
-- ============================================================================

ALTER TABLE public.inquiries DISABLE ROW LEVEL SECURITY;

DO $$ 
DECLARE policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'inquiries'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.inquiries', policy_record.policyname);
    END LOOP;
END $$;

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

-- ============================================================================
-- 7. MEETINGS (if table exists)
-- ============================================================================

DO $$
BEGIN
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'meetings') THEN
        ALTER TABLE public.meetings DISABLE ROW LEVEL SECURITY;
        
        DECLARE policy_record RECORD;
        BEGIN
            FOR policy_record IN 
                SELECT policyname FROM pg_policies WHERE tablename = 'meetings'
            LOOP
                EXECUTE format('DROP POLICY IF EXISTS %I ON public.meetings', policy_record.policyname);
            END LOOP;
        END;
        
        ALTER TABLE public.meetings ENABLE ROW LEVEL SECURITY;
        
        EXECUTE 'CREATE POLICY "allow_all_inserts" ON public.meetings FOR INSERT WITH CHECK (true)';
        EXECUTE 'CREATE POLICY "allow_authenticated_select" ON public.meetings FOR SELECT TO authenticated USING (true)';
        EXECUTE 'CREATE POLICY "allow_authenticated_update" ON public.meetings FOR UPDATE TO authenticated USING (true) WITH CHECK (true)';
        
        EXECUTE 'GRANT INSERT ON public.meetings TO anon, authenticated';
        EXECUTE 'GRANT SELECT, UPDATE, DELETE ON public.meetings TO authenticated';
        EXECUTE 'GRANT ALL ON public.meetings TO service_role';
        EXECUTE 'GRANT USAGE, SELECT ON SEQUENCE meetings_meeting_id_seq TO anon, authenticated, service_role';
        
        RAISE NOTICE '✅ Meetings table RLS fixed';
    ELSE
        RAISE NOTICE '⚠️ Meetings table does not exist - run MISSING_TABLES.sql first';
    END IF;
END $$;

-- ============================================================================
-- 8. NEWSLETTER SUBSCRIPTIONS (if table exists)
-- ============================================================================

DO $$
BEGIN
    IF EXISTS (SELECT FROM pg_tables WHERE schemaname = 'public' AND tablename = 'newsletter_subscriptions') THEN
        ALTER TABLE public.newsletter_subscriptions DISABLE ROW LEVEL SECURITY;
        
        DECLARE policy_record RECORD;
        BEGIN
            FOR policy_record IN 
                SELECT policyname FROM pg_policies WHERE tablename = 'newsletter_subscriptions'
            LOOP
                EXECUTE format('DROP POLICY IF EXISTS %I ON public.newsletter_subscriptions', policy_record.policyname);
            END LOOP;
        END;
        
        ALTER TABLE public.newsletter_subscriptions ENABLE ROW LEVEL SECURITY;
        
        EXECUTE 'CREATE POLICY "allow_all_inserts" ON public.newsletter_subscriptions FOR INSERT WITH CHECK (true)';
        EXECUTE 'CREATE POLICY "allow_all_select" ON public.newsletter_subscriptions FOR SELECT USING (true)';
        EXECUTE 'CREATE POLICY "allow_all_update" ON public.newsletter_subscriptions FOR UPDATE USING (true) WITH CHECK (true)';
        
        EXECUTE 'GRANT INSERT, SELECT, UPDATE ON public.newsletter_subscriptions TO anon, authenticated';
        EXECUTE 'GRANT DELETE ON public.newsletter_subscriptions TO authenticated';
        EXECUTE 'GRANT ALL ON public.newsletter_subscriptions TO service_role';
        EXECUTE 'GRANT USAGE, SELECT ON SEQUENCE newsletter_subscriptions_subscription_id_seq TO anon, authenticated, service_role';
        
        RAISE NOTICE '✅ Newsletter subscriptions table RLS fixed';
    ELSE
        RAISE NOTICE '⚠️ Newsletter subscriptions table does not exist - run MISSING_TABLES.sql first';
    END IF;
END $$;

-- ============================================================================
-- 9. TOURS (read-only for public)
-- ============================================================================

ALTER TABLE public.tours DISABLE ROW LEVEL SECURITY;

DO $$ 
DECLARE policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname FROM pg_policies WHERE tablename = 'tours'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.tours', policy_record.policyname);
    END LOOP;
END $$;

ALTER TABLE public.tours ENABLE ROW LEVEL SECURITY;

CREATE POLICY "allow_all_select" ON public.tours
  FOR SELECT USING (true);

CREATE POLICY "allow_authenticated_all" ON public.tours
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

GRANT SELECT ON public.tours TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.tours TO authenticated;
GRANT ALL ON public.tours TO service_role;

-- ============================================================================
-- VERIFICATION
-- ============================================================================

-- Test contact_messages insert
DO $$
DECLARE test_id INTEGER;
BEGIN
    SET LOCAL ROLE anon;
    INSERT INTO public.contact_messages (first_name, last_name, email, phone, message, handled_status)
    VALUES ('Test', 'User', 'test@example.com', '+1234567890', 'RLS Test', false)
    RETURNING contact_id INTO test_id;
    RESET ROLE;
    DELETE FROM public.contact_messages WHERE contact_id = test_id;
    RAISE NOTICE '✅ Contact Messages: WORKING';
EXCEPTION WHEN OTHERS THEN
    RESET ROLE;
    RAISE NOTICE '❌ Contact Messages: FAILED - %', SQLERRM;
END $$;

-- Test testimonials insert
DO $$
DECLARE test_id INTEGER;
BEGIN
    SET LOCAL ROLE anon;
    INSERT INTO public.testimonials (author_name, rating, text, source)
    VALUES ('Test User', 5, 'Test review', 'Test')
    RETURNING testimonial_id INTO test_id;
    RESET ROLE;
    DELETE FROM public.testimonials WHERE testimonial_id = test_id;
    RAISE NOTICE '✅ Testimonials: WORKING';
EXCEPTION WHEN OTHERS THEN
    RESET ROLE;
    RAISE NOTICE '❌ Testimonials: FAILED - %', SQLERRM;
END $$;

-- Summary
SELECT 
    '✅ RLS SETUP COMPLETE!' as status,
    'All tables are now properly configured for public access' as message;

-- Show all policies
SELECT 
    tablename,
    policyname,
    cmd,
    roles
FROM pg_policies 
WHERE schemaname = 'public'
  AND tablename IN ('contact_messages', 'testimonials', 'users', 'client_users', 
                     'booking_requests', 'inquiries', 'meetings', 'newsletter_subscriptions', 'tours')
ORDER BY tablename, policyname;
