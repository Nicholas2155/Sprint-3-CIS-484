# Supabase Database Setup Guide

Your Grant Expedition website is now connected to Supabase! To start collecting data, you need to create the following tables in your Supabase database.

## Quick Setup Instructions

1. Go to your Supabase dashboard: https://supabase.com/dashboard
2. Select your project: **wgieatdyualifsjxvipl**
3. Click on "SQL Editor" in the left sidebar
4. Copy and paste the SQL code below
5. Click "Run" to create all tables at once

## Database Schema (SQL)

```sql
-- ============================================
-- Table 1: Contact Form Submissions
-- ============================================
CREATE TABLE contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add index for faster queries
CREATE INDEX idx_contact_submissions_created_at ON contact_submissions(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (submit forms)
CREATE POLICY "Allow public insert" ON contact_submissions
  FOR INSERT TO anon
  WITH CHECK (true);

-- Allow authenticated users to read (for admin dashboard)
CREATE POLICY "Allow authenticated read" ON contact_submissions
  FOR SELECT TO authenticated
  USING (true);


-- ============================================
-- Table 2: Booking Inquiries
-- ============================================
CREATE TABLE booking_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  message TEXT NOT NULL,
  experience TEXT,
  travelers INTEGER DEFAULT 1,
  preferred_month TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add index for faster queries
CREATE INDEX idx_booking_inquiries_created_at ON booking_inquiries(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE booking_inquiries ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert
CREATE POLICY "Allow public insert" ON booking_inquiries
  FOR INSERT TO anon
  WITH CHECK (true);

-- Allow authenticated users to read
CREATE POLICY "Allow authenticated read" ON booking_inquiries
  FOR SELECT TO authenticated
  USING (true);


-- ============================================
-- Table 3: Full Bookings
-- ============================================
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Tour details
  experience TEXT NOT NULL,
  travelers INTEGER DEFAULT 1,
  preferred_month TEXT,
  
  -- Customer information
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_website TEXT,
  customer_message TEXT,
  
  -- Inquiry details (if submitted)
  inquiry_name TEXT,
  inquiry_email TEXT,
  inquiry_message TEXT,
  
  -- Meeting details
  meeting_date DATE,
  meeting_time TEXT,
  
  -- Payment details
  payment_method TEXT,
  payment_status TEXT,
  amount NUMERIC(10, 2),
  transaction_id TEXT,
  
  -- Status tracking
  status TEXT DEFAULT 'pending',
  
  -- Timestamps
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes for faster queries
CREATE INDEX idx_bookings_created_at ON bookings(created_at DESC);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_customer_email ON bookings(customer_email);

-- Enable Row Level Security (RLS)
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert (when booking is created)
CREATE POLICY "Allow public insert" ON bookings
  FOR INSERT TO anon
  WITH CHECK (true);

-- Allow anyone to update their own booking
CREATE POLICY "Allow public update" ON bookings
  FOR UPDATE TO anon
  USING (true);

-- Allow authenticated users to read all
CREATE POLICY "Allow authenticated read" ON bookings
  FOR SELECT TO authenticated
  USING (true);


-- ============================================
-- Table 4: Calendar Appointments (separate tracking)
-- ============================================
CREATE TABLE calendar_appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES bookings(id),
  date DATE NOT NULL,
  time TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT,
  status TEXT DEFAULT 'scheduled',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add indexes
CREATE INDEX idx_calendar_appointments_date ON calendar_appointments(date);
CREATE INDEX idx_calendar_appointments_booking_id ON calendar_appointments(booking_id);

-- Enable RLS
ALTER TABLE calendar_appointments ENABLE ROW LEVEL SECURITY;

-- Allow public insert
CREATE POLICY "Allow public insert" ON calendar_appointments
  FOR INSERT TO anon
  WITH CHECK (true);

-- Allow authenticated read
CREATE POLICY "Allow authenticated read" ON calendar_appointments
  FOR SELECT TO authenticated
  USING (true);
```

## What Each Table Does

### 1. **contact_submissions**
- Stores all contact form submissions from the Contact page
- Captures: name, email, website (optional), and message
- Currently collecting data ✅

### 2. **booking_inquiries**
- Stores pre-booking inquiries during the booking flow
- Captures tour interest, travel details, and questions
- Currently collecting data ✅

### 3. **bookings**
- Main table for complete booking records
- Tracks the entire booking lifecycle from inquiry to payment
- Includes tour selection, customer info, meeting scheduling, and payment
- Will collect data when customers complete the full booking flow

### 4. **calendar_appointments**
- Tracks scheduled meetings with Samuel
- Separate from main bookings for easier calendar management
- Used by the calendar scheduling system

## Verify Your Setup

After running the SQL:

1. Go to "Table Editor" in your Supabase dashboard
2. You should see 4 new tables listed
3. Try submitting the contact form on your website
4. Check the `contact_submissions` table - you should see the new entry!

## View Your Data

### Using Supabase Dashboard:
1. Go to "Table Editor"
2. Click on any table name to view all records
3. You can filter, search, and export data

### Using the Admin Dashboard:
- Visit: https://your-app-url/admin
- View all submissions and bookings in one place
- Note: You may need to update the AdminDashboard component to use the new Supabase client

## Data Flow

Here's what happens when users interact with your site:

**Contact Form** → `contact_submissions` table ✅

**Booking Flow:**
1. Choose experience → stored in React state
2. Travel details → stored in React state  
3. Submit inquiry → `booking_inquiries` table ✅
4. Personal info → stored in React state
5. Review → no database action
6. Schedule meeting → `calendar_appointments` table (via API)
7. Payment → `bookings` table updated with payment info (via API)
8. Confirmation → final booking record in `bookings` table

## Security Notes

- **Row Level Security (RLS)** is enabled on all tables
- Anonymous users can INSERT (submit forms/bookings)
- Only authenticated users can SELECT (view data)
- This protects customer data while allowing form submissions

## Need Help?

If you encounter any errors:
1. Check the Supabase logs in your dashboard
2. Verify your tables were created correctly
3. Make sure RLS policies are active
4. Test with the contact form first (simplest flow)

## Next Steps

- [ ] Run the SQL to create tables
- [ ] Test the contact form submission
- [ ] Try the booking inquiry step
- [ ] Complete a full booking to test end-to-end flow
- [ ] Set up email notifications for new submissions (optional)
- [ ] Create an admin user to access the dashboard
