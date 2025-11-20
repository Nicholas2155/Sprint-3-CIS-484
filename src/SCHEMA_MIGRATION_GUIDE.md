# Schema Migration Guide - Grant Expedition

## Overview

This guide documents the migration from the old database schema to your new restructured schema. All application code has been updated to work with the new table names and structure.

## What Changed

### ✅ Code Updates Completed

The following files have been updated to work with your new database schema:

1. **`/lib/supabase.ts`** - Updated TypeScript types to match new schema
2. **`/utils/supabase/client.ts`** - Updated all database queries and functions
3. **`/DATABASE_SETUP.md`** - Updated documentation

### 📊 Table Name Mappings

| Old Table | New Table | Status | Notes |
|-----------|-----------|--------|-------|
| `ContactMessage` | `contact_messages` | ✅ Updated | Working |
| `bookings` | `booking_requests` | ✅ Updated | Working with auto user creation |
| `reviews` | `testimonials` | ✅ Updated | Schema simplified |
| `booking_inquiries` | `inquiries` | ✅ Updated | Working with auto user creation |
| `meetings` | `meetings` | ⚠️ Missing | Need to create table |
| `newsletter_subscriptions` | `newsletter_subscriptions` | ⚠️ Missing | Need to create table |

## Required Actions

### Step 1: Create Missing Tables

Run the SQL in `/MISSING_TABLES.sql` to create the two missing tables:
- `meetings`
- `newsletter_subscriptions`

### Step 2: Add Sample Tour Data

Your new schema requires tours. Add at least one tour:

```sql
INSERT INTO public.tours (name, summary, description, base_price, duration_days, is_active, is_featured)
VALUES 
  ('Serengeti Safari Adventure', 
   'Experience the best of Tanzania wildlife', 
   'An unforgettable 7-day journey through the Serengeti National Park...',
   2500.00,
   7,
   true,
   true);
```

### Step 3: Verify Environment Variables

Ensure your `.env` file has:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Step 4: Test Each Feature

Test the following features to ensure they work:

1. ✅ **Contact Form** (`/contact`)
   - Submit a contact form
   - Check `contact_messages` table

2. ✅ **Reviews** (`/reviews`)
   - Submit a review
   - Check `testimonials` table

3. ✅ **Booking Inquiry** (`/book`)
   - Start booking flow
   - Submit inquiry
   - Check `inquiries` table and verify user/client_user were created

4. ✅ **Full Booking** (`/book`)
   - Complete full booking flow
   - Check `booking_requests` table

5. ⚠️ **Meeting Scheduler** (`/book`)
   - Schedule a meeting
   - Check `meetings` table (after creating it)

6. ⚠️ **Newsletter Subscription** (Footer)
   - Subscribe to newsletter
   - Check `newsletter_subscriptions` table (after creating it)

7. ✅ **Admin Dashboard** (`/admin`)
   - View all bookings
   - View all inquiries
   - View all contact messages
   - View all meetings

## Schema Differences

### Contact Messages
```
OLD: ContactMessage                  NEW: contact_messages
- id (uuid)                         - contact_id (integer)
- created_at                        - created_at
- first_name                        - first_name
- last_name                         - last_name
- email                             - email
- phone                             - phone
- message                           - message
- handled_status                    - handled_status
```

### Bookings
```
OLD: bookings                       NEW: booking_requests + users + client_users
- id (uuid)                         - booking_id (integer)
- name                              → Split into users.first_name, users.last_name
- email                             → users.email
- phone                             → users.phone
- tour_package                      → tours.tour_id (FK)
- participants                      → num_adults, num_children
- start_date                        - start_date
- end_date                          → travel_end_date
- special_requests                  - special_requests
- status                            → booking_status
- payment_status                    (removed)
- total_price                       (removed, use tours.base_price)
- (new) client_id                   → FK to client_users
- (new) accommodation_pref          - accommodation preferences
- (new) notified                    - notification status
```

### Reviews
```
OLD: reviews                        NEW: testimonials
- id (uuid)                         - testimonial_id (integer)
- created_at                        (removed)
- name                              → author_name
- email                             (removed)
- rating                            - rating
- tour_name                         → source
- review_text                       → text
- approved                          (removed - all shown)
```

### Inquiries
```
OLD: booking_inquiries              NEW: inquiries + users + client_users
- id (uuid)                         - inquiry_id (integer)
- name                              → first_name, last_name
- email                             → users.email via client_users
- website                           (removed)
- message                           - message
- experience                        (removed)
- travelers                         (removed)
- preferred_month                   → travel_date
- (new) tour_id                     - FK to tours
- (new) client_id                   - FK to client_users
- (new) country                     - country
- (new) status                      - 'new', 'contacted', 'converted'
- (new) source_page                 - where inquiry came from
```

## Automatic User Management

The application now automatically manages users:

### When a Contact Form is Submitted:
1. Record is created directly in `contact_messages`
2. No user creation needed

### When a Booking Inquiry is Submitted:
1. User is created/found in `users` table
2. Client record is created/found in `client_users` table
3. Inquiry is created in `inquiries` with `client_id` and `tour_id`

### When a Booking Request is Created:
1. User is created/found in `users` table
2. Client record is created/found in `client_users` table  
3. Booking is created in `booking_requests` with `client_id` and `tour_id`

### Benefits:
- No duplicate emails (users table has unique constraint)
- Easy to track customer history
- Can link multiple bookings to same client
- Admin can see all interactions per customer

## API Function Updates

All database functions in `/utils/supabase/client.ts` have been updated:

### Contact Messages
- ✅ `createContactSubmission()` - Uses `contact_messages`
- ✅ `getContactSubmissions()` - Uses `contact_messages`
- ✅ `updateContactStatus()` - Uses `contact_messages`

### Bookings
- ✅ `createBooking()` - Creates user → client → booking_request
- ✅ `getAllBookings()` - Fetches from `booking_requests` with joins
- ✅ `updateBookingStatus()` - Updates `booking_status` field

### Reviews
- ✅ `createReview()` - Maps to `testimonials` schema
- ✅ `getApprovedReviews()` - Gets all testimonials
- ✅ `getAllReviews()` - Gets all testimonials
- ✅ `approveReview()` - Compatibility function

### Inquiries
- ✅ `createBookingInquiry()` - Creates user → client → inquiry
- ✅ `submitBookingInquiry()` - Alias for above
- ✅ `getBookingInquiries()` - Fetches from `inquiries` with joins

### Meetings
- ⚠️ `createMeeting()` - Ready, needs table creation
- ⚠️ `getAllMeetings()` - Ready, needs table creation
- ⚠️ `updateMeetingStatus()` - Ready, needs table creation

### Newsletter
- ⚠️ `createNewsletterSubscription()` - Ready, needs table creation
- ⚠️ `unsubscribeNewsletter()` - Ready, needs table creation

### Tours
- ✅ `getAllTours()` - Fetches active tours
- ✅ `getTourById()` - Fetches specific tour

## Field Mapping Reference

When the application receives data from forms, it automatically maps fields:

```javascript
// Booking creation
{
  name: "John Doe"              → first_name: "John", last_name: "Doe"
  email: "john@example.com"     → users.email
  phone: "+1234567890"          → users.phone
  participants: 2               → num_adults: 2
  end_date: "2025-12-31"        → travel_end_date: "2025-12-31"
  tour_package: "Safari"        → tour_id: 1 (or default)
}

// Review creation
{
  name: "Jane Smith"            → author_name: "Jane Smith"
  email: "jane@example.com"     → (not stored)
  rating: 5                     → rating: 5
  tour_name: "Serengeti Safari" → source: "Serengeti Safari"
  review_text: "Amazing!"       → text: "Amazing!"
}
```

## Rollback Plan

If you need to rollback to the old schema:

1. Keep the old schema tables (don't drop them)
2. Revert `/lib/supabase.ts` from git history
3. Revert `/utils/supabase/client.ts` from git history
4. Test all features

## Testing Checklist

- [ ] Contact form saves to `contact_messages`
- [ ] Reviews save to `testimonials`
- [ ] Booking inquiry creates user + client + inquiry
- [ ] Full booking creates user + client + booking_request
- [ ] Admin dashboard shows all data
- [ ] No duplicate users created on multiple submissions
- [ ] Missing tables SQL runs without errors
- [ ] At least one tour exists in database
- [ ] RLS policies allow public inserts
- [ ] Environment variables are set correctly

## Known Issues & Limitations

1. **Payment Status Removed**: The old `payment_status` field is not in the new schema. If you need this, add it to `booking_requests`.

2. **Review Approval Removed**: The new `testimonials` table doesn't have an `approved` field. All testimonials are shown. Add this field if you need approval workflow.

3. **Tour ID Required**: All bookings and inquiries need a `tour_id`. The system defaults to ID 1 if not provided. Ensure tour 1 exists.

4. **No Meeting/Newsletter Tables**: These need to be created using `MISSING_TABLES.sql`.

## Support

If you encounter issues:
1. Check browser console for errors
2. Check Supabase logs in dashboard
3. Verify RLS policies are correct
4. Ensure environment variables are set
5. Check that tours table has data

Contact: info@grantexpedition.com
