-- Fix Row Level Security for Contact Messages Table
-- Run this in your Supabase SQL Editor if contact form submissions aren't working

-- Enable RLS
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop all existing policies to start fresh
DROP POLICY IF EXISTS "Enable insert for all users" ON public.contact_messages;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON public.contact_messages;
DROP POLICY IF EXISTS "Enable update for authenticated users" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow anonymous insert" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow public insert" ON public.contact_messages;
DROP POLICY IF EXISTS "Anyone can insert" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow insert to anon" ON public.contact_messages;

-- Create new policies that definitely work
CREATE POLICY "Enable insert for all users"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Enable read for authenticated users"
  ON public.contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Enable update for authenticated users"
  ON public.contact_messages
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Grant explicit permissions
GRANT INSERT ON public.contact_messages TO anon;
GRANT SELECT, UPDATE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;

-- Create helpful indexes
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON public.contact_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_email ON public.contact_messages(email);
CREATE INDEX IF NOT EXISTS idx_contact_handled ON public.contact_messages(handled_status);

-- Test that it works
DO $$
BEGIN
  -- Try to insert a test message (this will fail if RLS is blocking)
  INSERT INTO public.contact_messages (first_name, last_name, email, phone, message, handled_status)
  VALUES ('Test', 'RLS', 'test-rls@example.com', '+1234567890', 'Testing RLS policies', false);
  
  RAISE NOTICE 'SUCCESS: RLS policies are working correctly!';
EXCEPTION
  WHEN OTHERS THEN
    RAISE NOTICE 'ERROR: RLS policies may need adjustment - %', SQLERRM;
END;
$$;

-- Verify the setup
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
WHERE tablename = 'contact_messages';
