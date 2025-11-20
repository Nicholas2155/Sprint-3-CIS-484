-- ============================================================================
-- DEFINITIVE FIX FOR CONTACT MESSAGES RLS ERROR
-- ============================================================================
-- Run this entire script in your Supabase SQL Editor
-- This will completely fix the "row-level security policy" error
-- ============================================================================

-- Step 1: Disable RLS temporarily to clean up
ALTER TABLE public.contact_messages DISABLE ROW LEVEL SECURITY;

-- Step 2: Drop ALL existing policies (clean slate)
DO $$ 
DECLARE
    policy_record RECORD;
BEGIN
    FOR policy_record IN 
        SELECT policyname 
        FROM pg_policies 
        WHERE tablename = 'contact_messages'
    LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.contact_messages', policy_record.policyname);
    END LOOP;
END $$;

-- Step 3: Re-enable RLS
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Step 4: Create simple, permissive policies that WILL work

-- Policy 1: Allow EVERYONE (anonymous and authenticated) to INSERT
CREATE POLICY "allow_all_inserts"
  ON public.contact_messages
  FOR INSERT
  WITH CHECK (true);

-- Policy 2: Allow authenticated users to SELECT
CREATE POLICY "allow_authenticated_select"
  ON public.contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

-- Policy 3: Allow authenticated users to UPDATE
CREATE POLICY "allow_authenticated_update"
  ON public.contact_messages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Step 5: Grant explicit table-level permissions
GRANT INSERT ON public.contact_messages TO anon;
GRANT INSERT ON public.contact_messages TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;

-- Step 6: Grant sequence permissions (for auto-incrementing contact_id)
GRANT USAGE, SELECT ON SEQUENCE contact_messages_contact_id_seq TO anon;
GRANT USAGE, SELECT ON SEQUENCE contact_messages_contact_id_seq TO authenticated;
GRANT ALL ON SEQUENCE contact_messages_contact_id_seq TO service_role;

-- Step 7: Verify the setup
DO $$
DECLARE
    test_id INTEGER;
BEGIN
    -- Try to insert a test record as anonymous user
    SET LOCAL ROLE anon;
    
    INSERT INTO public.contact_messages (first_name, last_name, email, phone, message, handled_status)
    VALUES ('Test', 'User', 'test@example.com', '+1234567890', 'RLS Test Message', false)
    RETURNING contact_id INTO test_id;
    
    -- Clean up test record
    RESET ROLE;
    DELETE FROM public.contact_messages WHERE contact_id = test_id;
    
    RAISE NOTICE '✅ SUCCESS! RLS policies are working correctly. Contact form will now work!';
EXCEPTION
    WHEN OTHERS THEN
        RESET ROLE;
        RAISE NOTICE '❌ ERROR: % - Please contact support', SQLERRM;
END $$;

-- Step 8: Show current policies for verification
SELECT 
    schemaname,
    tablename,
    policyname,
    permissive,
    roles,
    cmd,
    qual,
    with_check
FROM pg_policies 
WHERE tablename = 'contact_messages'
ORDER BY policyname;
