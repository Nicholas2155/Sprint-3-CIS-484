-- ============================================================================
-- QUICK FIX FOR CONTACT FORM RLS ERROR
-- ============================================================================
-- Just copy this entire file and paste into Supabase SQL Editor, then click Run
-- ============================================================================

-- Remove any existing policies that might conflict
DROP POLICY IF EXISTS "allow_anonymous_contact_insert" ON contact_messages;
DROP POLICY IF EXISTS "Allow anonymous insert contact_messages" ON contact_messages;
DROP POLICY IF EXISTS "Public can insert contact messages" ON contact_messages;

-- Create the policy that allows ANYONE (including anonymous) to insert
CREATE POLICY "allow_anonymous_contact_insert"
ON contact_messages
FOR INSERT
TO public
WITH CHECK (true);

-- Done! Now try the contact form again.
