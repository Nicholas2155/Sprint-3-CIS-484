# Quick Start - Supabase Integration

## ✅ What's Been Done

All your application code has been updated to work with your renamed Supabase tables. The integration is **ready to use** once you complete the setup steps below.

## 🚀 3-Step Setup

### Step 1: Add Missing Tables (2 minutes)

Run `/MISSING_TABLES.sql` in your Supabase SQL Editor to create:
- `meetings` table (for meeting scheduler)
- `newsletter_subscriptions` table (for newsletter signups)

### Step 2: Add Sample Tour Data (1 minute)

You need at least one tour. Run this in Supabase SQL Editor:

```sql
INSERT INTO public.tours (name, summary, description, base_price, duration_days, is_active, is_featured)
VALUES 
  ('Serengeti Safari Adventure', 
   'Experience the best of Tanzania wildlife', 
   'An unforgettable 7-day journey through the Serengeti National Park.',
   2500.00,
   7,
   true,
   true);
```

### Step 3: Verify Setup (1 minute)

Run `/VERIFY_SETUP.sql` in Supabase SQL Editor to check everything is configured correctly.

## 📊 Table Mappings

Your application now uses these tables:

| Feature | Database Table | Status |
|---------|----------------|--------|
| Contact Form | `contact_messages` | ✅ Ready |
| Reviews | `testimonials` | ✅ Ready |
| Booking Inquiries | `inquiries` + `users` + `client_users` | ✅ Ready |
| Full Bookings | `booking_requests` + `users` + `client_users` | ✅ Ready |
| Meeting Scheduler | `meetings` | ⚠️ Create table first |
| Newsletter | `newsletter_subscriptions` | ⚠️ Create table first |
| Admin Dashboard | All tables | ✅ Ready |
| Tour Data | `tours` | ✅ Ready |

## 🔧 Environment Setup

Make sure your `.env` file has:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Get these from: Supabase Dashboard → Settings → API

## ✨ Key Features

### 🤖 Automatic User Management

When someone submits a booking or inquiry, the system automatically:
1. Creates (or finds) their record in `users` table
2. Creates (or finds) their record in `client_users` table
3. Creates the booking/inquiry linked to their client record

**Benefit**: No duplicate users, easy customer tracking!

### 📝 What Each Form Does

**Contact Form** (`/contact`):
- Saves directly to `contact_messages`
- Fields: first_name, last_name, email, phone, message
- Admin sees in dashboard under "Contact Messages"

**Review Form** (`/reviews`):
- Saves to `testimonials`
- Fields: author_name, rating, text, source
- Appears on reviews page immediately

**Booking Inquiry** (`/book` - first step):
- Creates user + client + inquiry
- Saves to `inquiries` table
- Links to tour_id

**Full Booking** (`/book` - complete):
- Creates user + client + booking
- Saves to `booking_requests` table
- Includes: dates, participants, special requests

**Meeting Scheduler** (`/book`):
- Saves to `meetings` table (create it first!)
- Fields: name, email, date, time, timezone

**Newsletter Signup** (Footer):
- Saves to `newsletter_subscriptions` (create it first!)
- Handles subscribe/unsubscribe

## 🎯 Testing Checklist

After setup, test these features:

- [ ] Submit contact form → Check `contact_messages` table
- [ ] Submit review → Check `testimonials` table
- [ ] Start booking inquiry → Check `inquiries` + `users` + `client_users` tables
- [ ] Complete booking → Check `booking_requests` table
- [ ] Schedule meeting → Check `meetings` table
- [ ] Subscribe to newsletter → Check `newsletter_subscriptions` table
- [ ] Open admin dashboard → See all data

## 🔍 How to Check Data

### In Supabase Dashboard:

1. Go to Table Editor
2. Select a table
3. See all records

### In Admin Dashboard:

1. Go to `/admin` on your website
2. Click "View All Bookings", "View All Inquiries", etc.
3. See formatted data with customer info

## ⚠️ Common Issues

### "Tour ID not found"
**Solution**: Make sure you have tours in the `tours` table with `is_active = true`

### "Foreign key constraint violated"
**Solution**: The app handles this automatically. If you're inserting manually, create user → client → booking in that order.

### "Permission denied for table"
**Solution**: Check RLS policies. Public tables need INSERT policies for anonymous users.

### Forms not saving
**Solution**: 
1. Check browser console for errors
2. Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY are set
3. Run `/VERIFY_SETUP.sql` to check configuration

## 📚 Documentation

- **Full Schema**: See `/DATABASE_SETUP.md`
- **Migration Details**: See `/SCHEMA_MIGRATION_GUIDE.md`
- **Table Verification**: Run `/VERIFY_SETUP.sql`
- **Missing Tables**: Run `/MISSING_TABLES.sql`

## 🎉 You're Ready!

Once you complete the 3 setup steps above:

1. ✅ Created missing tables (`meetings`, `newsletter_subscriptions`)
2. ✅ Added at least one tour
3. ✅ Verified setup with SQL script

Your website will be fully connected to Supabase and ready to accept real bookings!

## 📞 Support

Questions? Check the documentation files or contact: info@grantexpedition.com
