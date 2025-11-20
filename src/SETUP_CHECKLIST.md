# Grant Expedition - Supabase Setup Checklist

Use this checklist to ensure your Supabase integration is fully functional.

## Pre-Setup Verification

- [ ] Supabase project created
- [ ] Project URL and anon key obtained
- [ ] `.env` file exists with correct credentials:
  ```
  VITE_SUPABASE_URL=https://xxxxx.supabase.co
  VITE_SUPABASE_ANON_KEY=eyJhbGc...
  ```

## Database Setup (15 minutes)

### Step 1: Verify Existing Tables (5 min)
- [ ] Open Supabase Dashboard → Table Editor
- [ ] Verify these tables exist:
  - [ ] `users`
  - [ ] `client_users`
  - [ ] `admin_users`
  - [ ] `tours`
  - [ ] `destinations`
  - [ ] `tour_destinations`
  - [ ] `testimonials`
  - [ ] `contact_messages`
  - [ ] `inquiries`
  - [ ] `booking_requests`
  - [ ] `submission_notes`
  - [ ] `team_members`
  - [ ] `media_assets`
  - [ ] `site_settings`
  - [ ] `faqs`

### Step 2: Create Missing Tables (2 min)
- [ ] Open Supabase Dashboard → SQL Editor
- [ ] Copy contents of `/MISSING_TABLES.sql`
- [ ] Paste and run in SQL Editor
- [ ] Verify success message
- [ ] Check that these tables now exist:
  - [ ] `meetings`
  - [ ] `newsletter_subscriptions`

### Step 3: Add Sample Tour Data (3 min)
- [ ] Open Supabase Dashboard → SQL Editor
- [ ] Run this query:
  ```sql
  INSERT INTO public.tours (name, summary, description, base_price, duration_days, is_active, is_featured)
  VALUES 
    ('Serengeti Safari Adventure', 
     'Experience the best of Tanzania wildlife', 
     'An unforgettable 7-day journey through the Serengeti National Park, witnessing the great migration and encountering the Big Five in their natural habitat.',
     2500.00,
     7,
     true,
     true);
  ```
- [ ] Verify tour appears in `tours` table
- [ ] Note the `tour_id` (should be 1)

### Step 4: Verify RLS Policies (5 min)
- [ ] Open Supabase Dashboard → Authentication → Policies
- [ ] For each public table, verify INSERT policy exists:
  - [ ] `contact_messages` - "Anyone can submit contact form"
  - [ ] `testimonials` - INSERT allowed for anonymous
  - [ ] `inquiries` - INSERT allowed for anonymous
  - [ ] `booking_requests` - INSERT allowed for anonymous
  - [ ] `meetings` - "Anyone can create meetings"
  - [ ] `newsletter_subscriptions` - "Anyone can subscribe to newsletter"

### Step 5: Run Verification Script (2 min)
- [ ] Open Supabase Dashboard → SQL Editor
- [ ] Copy contents of `/VERIFY_SETUP.sql`
- [ ] Paste and run
- [ ] Review results:
  - [ ] All core tables exist (✅ Core Table)
  - [ ] At least one active tour exists (✅ Tours exist)
  - [ ] RLS enabled on all tables (✅ Enabled)
  - [ ] Insert policies exist (✅ Can Insert)
  - [ ] Status shows "✅ READY TO USE"

## Application Testing (20 minutes)

### Test 1: Contact Form (3 min)
- [ ] Open your website at `/contact`
- [ ] Fill in the contact form:
  - First Name: "Test"
  - Last Name: "User"
  - Email: "test@example.com"
  - Message: "Testing contact form"
- [ ] Click Submit
- [ ] See success message
- [ ] Open Supabase → `contact_messages` table
- [ ] Verify new record exists with:
  - [ ] `first_name` = "Test"
  - [ ] `last_name` = "User"
  - [ ] `email` = "test@example.com"
  - [ ] `handled_status` = false
  - [ ] `created_at` = recent timestamp

**If this fails:**
- Check browser console for errors
- Verify `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`
- Check RLS policy on `contact_messages`

### Test 2: Review Submission (3 min)
- [ ] Open your website at `/reviews`
- [ ] Fill in the review form:
  - Name: "Happy Customer"
  - Rating: 5 stars
  - Tour: "Serengeti Safari"
  - Review: "Amazing experience!"
- [ ] Click Submit
- [ ] See success message
- [ ] Open Supabase → `testimonials` table
- [ ] Verify new record exists with:
  - [ ] `author_name` = "Happy Customer"
  - [ ] `rating` = 5
  - [ ] `text` = "Amazing experience!"
  - [ ] `source` = "Serengeti Safari"

**If this fails:**
- Check RLS policy on `testimonials`

### Test 3: Booking Inquiry (5 min)
- [ ] Open your website at `/book`
- [ ] Fill in the inquiry form (first step):
  - Name: "John Smith"
  - Email: "john@example.com"
  - Country: "USA"
  - Message: "Interested in safari"
- [ ] Click Next/Submit
- [ ] See progress or success message
- [ ] Open Supabase and check **three tables**:

**Check 1: users table**
- [ ] New record exists with:
  - [ ] `email` = "john@example.com"
  - [ ] `first_name` = "John"
  - [ ] `last_name` = "Smith"
  - [ ] Note the `user_id`

**Check 2: client_users table**
- [ ] New record exists with:
  - [ ] `user_id` = (matches above)
  - [ ] `country` = "USA"
  - [ ] Note the `client_id`

**Check 3: inquiries table**
- [ ] New record exists with:
  - [ ] `client_id` = (matches above)
  - [ ] `tour_id` = 1
  - [ ] `first_name` = "John"
  - [ ] `last_name` = "Smith"
  - [ ] `message` = "Interested in safari"
  - [ ] `status` = "new"

**If this fails:**
- Check that tour with ID 1 exists
- Check RLS policies on all three tables
- Check browser console for errors

### Test 4: Full Booking (5 min)
- [ ] Open your website at `/book`
- [ ] Complete the full booking flow:
  - Personal info
  - Tour selection
  - Dates: Start and end dates
  - Participants: 2 adults, 1 child
  - Special requests: "Window seats please"
- [ ] Complete all steps
- [ ] See booking confirmation
- [ ] Open Supabase → `booking_requests` table
- [ ] Verify new record exists with:
  - [ ] `client_id` = valid client ID
  - [ ] `tour_id` = 1
  - [ ] `num_adults` = 2
  - [ ] `num_children` = 1
  - [ ] `special_requests` = "Window seats please"
  - [ ] `booking_status` = "pending"

**If this fails:**
- Check that inquiry test passed (same flow)
- Verify tour exists
- Check RLS policies

### Test 5: Meeting Scheduler (3 min)
- [ ] Open your website at `/book` (or wherever meeting scheduler is)
- [ ] Fill in meeting form:
  - Name: "Sarah Johnson"
  - Email: "sarah@example.com"
  - Date: Future date
  - Time: "10:00 AM"
  - Notes: "Want to discuss safari options"
- [ ] Click Schedule
- [ ] See confirmation
- [ ] Open Supabase → `meetings` table
- [ ] Verify new record exists with correct data

**If this fails:**
- Check that `meetings` table was created (from MISSING_TABLES.sql)
- Check RLS policy

### Test 6: Newsletter Subscription (1 min)
- [ ] Scroll to footer on any page
- [ ] Enter email: "newsletter@example.com"
- [ ] Click Subscribe
- [ ] See success message
- [ ] Open Supabase → `newsletter_subscriptions` table
- [ ] Verify new record exists with:
  - [ ] `email` = "newsletter@example.com"
  - [ ] `subscribed` = true

**If this fails:**
- Check that `newsletter_subscriptions` table was created
- Check RLS policy

## Admin Dashboard Testing (10 minutes)

### Test 7: View All Data (10 min)
- [ ] Open your website at `/admin`
- [ ] Click "View All Bookings"
  - [ ] See list of bookings
  - [ ] Each booking shows customer name, email
  - [ ] Shows tour name
  - [ ] Shows dates and participants
- [ ] Click "View All Inquiries"
  - [ ] See list of inquiries
  - [ ] Shows customer info
  - [ ] Shows tour and message
- [ ] Click "View All Contact Messages"
  - [ ] See list of contact submissions
  - [ ] Shows name, email, message
  - [ ] Can mark as handled
- [ ] Click "View All Reviews"
  - [ ] See list of testimonials
  - [ ] Shows ratings and text
- [ ] Click "View All Meetings"
  - [ ] See list of scheduled meetings
  - [ ] Shows date, time, customer info

**If this fails:**
- Check browser console for errors
- Verify data exists in tables (from previous tests)
- Check that SELECT policies exist for authenticated users

## Performance & Security Check (5 minutes)

### Test 8: Duplicate Prevention (2 min)
- [ ] Go back to `/book`
- [ ] Submit another inquiry with same email as Test 3
- [ ] Check Supabase → `users` table
- [ ] Verify NO duplicate user was created
- [ ] Check `inquiries` table
- [ ] Verify new inquiry links to SAME `client_id`

**Expected**: System reuses existing user/client

### Test 9: Error Handling (2 min)
- [ ] Temporarily break Supabase connection (change anon key in .env to wrong value)
- [ ] Restart dev server
- [ ] Try to submit contact form
- [ ] Should see console warning about Supabase not configured
- [ ] Should use mock data (check console)
- [ ] Restore correct anon key
- [ ] Restart dev server
- [ ] Verify forms work again

### Test 10: RLS Security (1 min)
- [ ] Try to access Supabase directly without auth
- [ ] Should NOT be able to view admin-only data
- [ ] Public endpoints (INSERT) should work
- [ ] Admin endpoints (SELECT/UPDATE) should require auth

## Final Verification

### Data Integrity Check
- [ ] All test data is in correct tables
- [ ] No duplicate users created
- [ ] Foreign key relationships are correct
- [ ] Timestamps are accurate

### User Experience Check
- [ ] All forms show success messages
- [ ] No errors in browser console
- [ ] Page doesn't freeze or crash
- [ ] Admin dashboard loads quickly

### Documentation Check
- [ ] Read `/QUICK_START_SUPABASE.md` - everything makes sense
- [ ] Read `/SCHEMA_MIGRATION_GUIDE.md` - understand the changes
- [ ] Read `/DATABASE_SETUP.md` - know the full schema

## Cleanup (Optional)

### Remove Test Data
- [ ] Open Supabase → Table Editor
- [ ] Delete test records from:
  - [ ] `contact_messages`
  - [ ] `testimonials`
  - [ ] `inquiries`
  - [ ] `booking_requests`
  - [ ] `meetings`
  - [ ] `newsletter_subscriptions`
  - [ ] `users` (test users)
  - [ ] `client_users` (test clients)

OR keep test data for reference!

## Success Criteria

✅ **Your setup is COMPLETE when all of these are true:**

- [ ] All 17 database tables exist
- [ ] At least one active tour exists
- [ ] All forms save data to Supabase successfully
- [ ] Admin dashboard displays all data
- [ ] No console errors when using the application
- [ ] Duplicate submissions reuse existing users
- [ ] RLS policies protect admin data
- [ ] `/VERIFY_SETUP.sql` shows "✅ READY TO USE"

## Troubleshooting Quick Reference

| Problem | Solution |
|---------|----------|
| "Tour not found" | Add tour to `tours` table |
| "Permission denied" | Check RLS policies |
| "User not created" | Check `users` table has INSERT policy |
| "Foreign key violation" | Ensure tour exists before booking |
| Forms not saving | Verify `.env` has correct Supabase credentials |
| Admin dashboard empty | Check authenticated SELECT policies |
| Console errors | Check browser console, Supabase logs |

## Next Steps After Completion

1. **Add More Tours**
   - Create realistic tour packages
   - Add descriptions and pricing
   - Link to destinations

2. **Customize Admin Dashboard**
   - Add filtering
   - Add search
   - Add export functionality

3. **Set Up Email Notifications**
   - Configure Supabase Edge Functions
   - Send confirmation emails
   - Notify admins of new submissions

4. **Add Authentication**
   - Set up Supabase Auth
   - Create admin users
   - Protect admin routes

5. **Monitor Usage**
   - Check Supabase Dashboard → Logs
   - Monitor API usage
   - Review RLS policy performance

---

**Need Help?**
- Review documentation files in project root
- Check Supabase documentation: https://supabase.com/docs
- Contact: info@grantexpedition.com

**Last Updated**: November 17, 2025
