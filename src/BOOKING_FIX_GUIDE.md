# Booking Form Database Integration Fix

## Problem
The Book Now form was not saving data to the `booking_requests` table in Supabase.

## What Was Fixed

### 1. **Added Database Integration to PaymentGateway Component**
   - Updated `/components/PaymentGateway.tsx` to call `createBooking()` function after successful payment
   - Added tour name to tour_id mapping for all 12 tour experiences
   - Properly maps booking form data to database schema

### 2. **Data Mapping**
   The following fields are now properly saved to `booking_requests`:
   
   | Form Field | Database Column | Notes |
   |------------|----------------|-------|
   | personalName / name | → user.first_name, last_name | Automatically split |
   | personalEmail / email | → user.email | Creates/finds user record |
   | phone | → user.phone | Optional |
   | adults | → num_adults | Number of adult travelers |
   | children | → num_children | Number of child travelers |
   | startDate | → start_date | Trip start date |
   | endDate | → travel_end_date | Trip end date |
   | personalMessage / message | → special_requests | Special requests/notes |
   | accommodation | → accommodation_pref | Accommodation preference |
   | experience | → tour_id | Mapped to tour ID (1-12) |

### 3. **Tour ID Mapping**
   ```javascript
   'Taste of Tanzania' → tour_id: 1
   'Wilderness Tanzania' → tour_id: 2
   'Best of Tanzania' → tour_id: 3
   'Highlights of Tanzania' → tour_id: 4
   'Epic Adventure' → tour_id: 5
   'Ndutu Migration Footsteps' → tour_id: 6
   'Wildebeest Mara River' → tour_id: 7
   'Wildebeest Migration' → tour_id: 8
   'Zanzibar Beach' → tour_id: 9
   'Mt. Kilimanjaro Trek' → tour_id: 10
   'Birds of Tanzania' → tour_id: 11
   'Tanzania Culture' → tour_id: 12
   ```

## Required Database Setup

### **IMPORTANT: Run the RLS Policy Fix**

You must execute the SQL file to allow the booking form to save data:

1. **Open Supabase Dashboard**
   - Go to your project at https://supabase.com/dashboard

2. **Open SQL Editor**
   - Click "SQL Editor" in the left sidebar
   - Click "New Query"

3. **Run the Fix**
   - Open `/FIX_BOOKING_REQUESTS_RLS.sql`
   - Copy ALL the contents
   - Paste into Supabase SQL Editor
   - Click "Run" (or press Cmd/Ctrl + Enter)

4. **Verify Success**
   - You should see verification queries run at the end
   - Look for policies named "Allow all users to create booking requests"
   - No errors should appear

## How It Works Now

### User Flow:
1. **Choose Experience** → Selects tour package
2. **Travel Details** → Enters dates, adults, children, accommodation
3. **Submit Inquiry** → Optional message (saved to `inquiries` table)
4. **Personal Info** → Name, email, special requests
5. **Review** → Reviews all information
6. **Schedule Meeting** → Schedules meeting with Samuel
7. **Payment** → Processes payment **AND CREATES BOOKING RECORD**
8. **Confirmation** → Shows booking ID and confirmation

### Database Records Created:

1. **User Record** (`users` table)
   - Email, first name, last name, phone
   - Automatically created or found

2. **Client User Record** (`client_users` table)
   - Links user to client profile
   - Stores country information

3. **Booking Request** (`booking_requests` table)
   - **THIS IS THE MAIN BOOKING RECORD**
   - Contains tour_id, client_id, dates, travelers, preferences
   - Status automatically set to 'pending'

4. **Inquiry Record** (optional, `inquiries` table)
   - If user submits inquiry form
   - Saved during step 3

5. **Meeting Record** (`meetings` table)
   - Scheduled meeting with Samuel
   - Linked to client user

## Testing the Fix

### 1. Test Booking Creation
```javascript
// This should now work without errors:
1. Go to /book page
2. Select "Taste of Tanzania"
3. Enter travel dates (future dates)
4. Set adults: 2, children: 0
5. Select accommodation: "Mid-Range"
6. Enter personal info:
   - Name: "Test User"
   - Email: "test@example.com"
7. Add special requests: "Vegetarian meals"
8. Complete to payment step
9. Submit payment
```

### 2. Verify in Supabase
```sql
-- Check if booking was created
SELECT 
  br.*,
  u.first_name,
  u.last_name,
  u.email,
  t.name as tour_name
FROM booking_requests br
LEFT JOIN client_users cu ON br.client_id = cu.client_id
LEFT JOIN users u ON cu.user_id = u.user_id
LEFT JOIN tours t ON br.tour_id = t.tour_id
ORDER BY br.created_at DESC
LIMIT 5;
```

### 3. Check Browser Console
- Should see: "Booking created successfully: [booking object]"
- Should see toast: "Booking saved to database!"
- If error: Will show "Warning: Could not save booking to database"

## Troubleshooting

### Error: "new row violates row-level security policy"
**Solution:** Run `/FIX_BOOKING_REQUESTS_RLS.sql` in Supabase SQL Editor

### Error: "Failed to create user"
**Solution:** Check that users table has proper RLS policies (included in fix SQL)

### Error: "tour_id does not exist"
**Solution:** Make sure tours table has records with tour_id 1-12
```sql
-- Check tours
SELECT tour_id, name FROM tours ORDER BY tour_id;
```

### Bookings not appearing in admin dashboard
**Solution:** Admin dashboard already has proper queries to fetch bookings with joins

## Files Modified

1. `/components/PaymentGateway.tsx`
   - Added `createBooking()` call after payment success
   - Added tour name to ID mapping
   - Added error handling and user feedback

2. `/FIX_BOOKING_REQUESTS_RLS.sql` (NEW)
   - Complete RLS policy setup for booking_requests
   - Fixes for users and client_users tables
   - Grants necessary permissions

3. `/BOOKING_FIX_GUIDE.md` (NEW)
   - This comprehensive guide

## Already Working (No Changes Needed)

✅ `/utils/supabase/client.ts` - `createBooking()` function already exists and works correctly
✅ `/components/AdminDashboard.tsx` - Already queries booking_requests properly  
✅ Database schema - Tables already have correct structure
✅ Inquiry submission - Already working in step 3
✅ Meeting scheduling - Already working in step 6
✅ Contact form - Already working on Contact page

## Summary

The booking form now fully integrates with the Supabase backend! After running the RLS fix SQL, every booking submitted through the form will:
- Create a user record (or find existing)
- Create a client user record
- **Create a booking request record** with all details
- Show up in the admin dashboard
- Include all travel information for Samuel to review

The only required action is to **run the SQL fix in Supabase SQL Editor**.
