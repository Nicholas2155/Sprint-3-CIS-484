# 🔧 Fix Booking Errors - Quick Instructions

## Errors You're Seeing

```
❌ Error: "new row violates row-level security policy for table inquiries"
❌ Error: "tour_id not present in table tours" (Foreign key constraint)
```

## The Fix (ONE FILE)

### Run This SQL Script ⚡

1. **Open Supabase Dashboard**
   - Go to https://supabase.com/dashboard
   - Select your project

2. **Open SQL Editor**
   - Click "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Run the Fix**
   - Open the file: `/FIX_ALL_ERRORS_NOW.sql`
   - Copy **ALL** the contents
   - Paste into Supabase SQL Editor
   - Click **"Run"** or press Cmd/Ctrl + Enter

4. **Verify Success**
   - Scroll to the bottom of the results
   - You should see:
     - ✅ 12 tours listed (tour_id 1-12)
     - ✅ Policies for inquiries
     - ✅ Policies for booking_requests
     - ✅ Permissions granted

## What This Fixes

### 1. Inquiries RLS Policy Error
- **Problem**: Inquiry form cannot insert due to Row Level Security
- **Fix**: Creates RLS policies allowing anonymous users to submit inquiries
- **Result**: Inquiry step (Step 3) will work without errors

### 2. Missing Tours Error
- **Problem**: tour_id references don't exist in the tours table
- **Fix**: Creates all 12 tour records with proper IDs
- **Result**: Booking will save with correct tour reference

### 3. Booking Requests RLS
- **Problem**: Cannot insert booking requests
- **Fix**: Creates RLS policies for booking_requests table
- **Result**: Bookings save successfully to database

### 4. Supporting Tables
- **Fix**: Ensures users and client_users tables have proper policies
- **Result**: User and client records created automatically

## After Running the SQL

Test the booking flow:

1. Go to `/book` on your website
2. Select **"Wilderness Tanzania"** (or any tour)
3. Fill in travel details:
   - Start date: Any future date
   - End date: Any future date after start
   - Adults: 2
   - Children: 0
   - Accommodation: "Mid-Range"
4. **Submit inquiry** (Step 3) - Should work now ✅
5. Enter personal info
6. Complete payment
7. Check browser console - should see "✅ Booking created successfully"
8. Check Supabase → Table Editor → `booking_requests` - booking should be there!

## Verify in Database

Run this in Supabase SQL Editor after testing:

```sql
-- See all bookings
SELECT 
  br.booking_id,
  br.booking_status,
  u.first_name,
  u.last_name,
  u.email,
  t.name as tour_name,
  br.num_adults,
  br.num_children,
  br.start_date,
  br.created_at
FROM booking_requests br
LEFT JOIN client_users cu ON br.client_id = cu.client_id
LEFT JOIN users u ON cu.user_id = u.user_id
LEFT JOIN tours t ON br.tour_id = t.tour_id
ORDER BY br.created_at DESC
LIMIT 10;
```

## Still Getting Errors?

### Check Console Messages
The updated code now shows helpful messages:

- **"Tour not found in database"** → Run the SQL script
- **"Database permission error"** → Run the SQL script
- **"SOLUTION: Run /FIX_ALL_ERRORS_NOW.sql"** → Follow the instructions above

### Verify Tables Exist
```sql
-- Check if tables exist
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public' 
  AND table_name IN ('tours', 'inquiries', 'booking_requests', 'users', 'client_users');
```

All 5 tables should be listed.

## Summary

**ONE FILE to run: `/FIX_ALL_ERRORS_NOW.sql`**

This single SQL script:
- ✅ Fixes inquiries RLS policies
- ✅ Creates all 12 tours
- ✅ Fixes booking_requests RLS policies  
- ✅ Fixes users and client_users RLS policies
- ✅ Grants all necessary permissions

**Run it once, and all errors disappear!** 🎉
