# Test Database Connection

## How to Test if Supabase is Connected

### 1. Open Browser Console

1. Navigate to your Contact page (`/contact`)
2. Open browser DevTools (F12 or right-click → Inspect)
3. Go to the **Console** tab
4. Fill out and submit the contact form

### 2. What to Look For

**✅ Successful Connection:**
```
Message sent successfully! We'll get back to you soon.
```

**❌ If Not Connected:**
```
ℹ️ Supabase not configured. Using mock data. To enable real database, add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.
```

### 3. Check Supabase Initialization

In the browser console, type:
```javascript
// Check if Supabase is initialized
console.log('Supabase URL:', 'https://wgieatdyualifsjxvipl.supabase.co');
console.log('Supabase initialized:', !!window.supabase);
```

### 4. Verify Table Access

Go to your Supabase dashboard:
1. Open https://supabase.com/dashboard/project/wgieatdyualifsjxvipl
2. Click **Table Editor** in the left sidebar
3. Check if `contact_messages` table exists
4. Try to view the data

### 5. Check RLS Policies

In Supabase dashboard:
1. Go to **Authentication** → **Policies**
2. Find the `contact_messages` table
3. Verify these policies exist:
   - **Allow anonymous INSERT** - so users can submit forms
   - **Allow authenticated SELECT** - so admins can view submissions

### 6. Manual SQL Test

Run this in Supabase SQL Editor to test INSERT:

```sql
-- Test INSERT into contact_messages
INSERT INTO public.contact_messages (first_name, last_name, email, phone, message, handled_status)
VALUES ('Test', 'User', 'test@example.com', '+1234567890', 'This is a test message', false);

-- Check if it worked
SELECT * FROM public.contact_messages ORDER BY created_at DESC LIMIT 5;
```

## Common Issues & Solutions

### Issue 1: RLS Blocking Anonymous Inserts

**Symptom:** Contact form submits but no data appears in table

**Solution:** Run this SQL in Supabase SQL Editor:
```sql
-- Enable RLS
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop existing policies
DROP POLICY IF EXISTS "Allow anonymous insert" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow public insert" ON public.contact_messages;

-- Create policy to allow anyone to insert
CREATE POLICY "Enable insert for all users"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create policy to allow authenticated users to read
CREATE POLICY "Enable read for authenticated users"
  ON public.contact_messages
  FOR SELECT
  TO authenticated
  USING (true);

-- Grant permissions
GRANT INSERT ON public.contact_messages TO anon;
GRANT SELECT, UPDATE ON public.contact_messages TO authenticated;
```

### Issue 2: Supabase Client Not Initialized

**Symptom:** Console shows "Supabase not configured" warning

**Check:** 
- The file `/utils/supabase/info.tsx` should contain your credentials
- The file `/lib/supabase.ts` should import from info.tsx

### Issue 3: Network Errors

**Symptom:** CORS errors or network failures in console

**Solution:**
- Check your Supabase project is active
- Verify the project URL: https://wgieatdyualifsjxvipl.supabase.co
- Check your internet connection

## Testing Checklist

- [ ] Contact form submits without errors
- [ ] Success toast appears after submission
- [ ] Data appears in `contact_messages` table in Supabase
- [ ] Console shows no errors
- [ ] Form resets after successful submission
- [ ] Can view submissions in Admin Dashboard (`/admin`)

## Quick Fix Script

If contact messages still aren't working, run this complete SQL script in Supabase:

```sql
-- Complete Contact Messages Table Setup
-- Run this entire script in Supabase SQL Editor

-- Ensure table exists
CREATE TABLE IF NOT EXISTS public.contact_messages (
  contact_id          integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  first_name          varchar(255),
  last_name           varchar(255),
  email               varchar(255),
  phone               varchar(50),
  message             text,
  created_at          timestamptz NOT NULL DEFAULT now(),
  handled_status      boolean NOT NULL DEFAULT false
);

-- Enable RLS
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Drop all existing policies
DROP POLICY IF EXISTS "Enable insert for all users" ON public.contact_messages;
DROP POLICY IF EXISTS "Enable read for authenticated users" ON public.contact_messages;
DROP POLICY IF EXISTS "Enable update for authenticated users" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow anonymous insert" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow public insert" ON public.contact_messages;

-- Create new policies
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

-- Grant permissions
GRANT INSERT ON public.contact_messages TO anon;
GRANT SELECT, UPDATE ON public.contact_messages TO authenticated;
GRANT ALL ON public.contact_messages TO service_role;

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_contact_created_at ON public.contact_messages(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_email ON public.contact_messages(email);
CREATE INDEX IF NOT EXISTS idx_contact_handled ON public.contact_messages(handled_status);

-- Verify setup
SELECT 
  'contact_messages table is ready!' as status,
  count(*) as existing_messages
FROM public.contact_messages;
```

## Expected Behavior

### Contact Form Flow:
1. User fills out form on `/contact` page
2. User clicks "Send Message" button
3. `createContactSubmission()` function is called
4. Data is inserted into `contact_messages` table
5. Success toast appears: "Message sent successfully!"
6. Form resets to empty state
7. Admin can view message in Admin Dashboard

### Booking Form Flow:
1. User completes booking steps
2. User reaches payment page
3. User fills payment details
4. Payment is processed (simulated)
5. `createBooking()` function is called
6. Creates user → client → booking_request
7. Success confirmation shown
8. Admin can view booking in Admin Dashboard

## Support

If issues persist:
1. Check browser console for specific error messages
2. Check Supabase logs in dashboard
3. Verify all tables exist in database
4. Confirm RLS policies are correct
5. Test manual SQL INSERT to isolate issue
