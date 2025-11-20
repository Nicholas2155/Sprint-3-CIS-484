-- SQL to update your existing BookingRequest table
-- Copy and paste this into your Supabase SQL Editor
-- This will add all the columns needed for your booking system

-- Add ALL missing columns to BookingRequest table (one at a time to avoid errors)
DO $$ 
BEGIN
  -- Core identification columns
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS id UUID DEFAULT gen_random_uuid();
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS name TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS email TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS message TEXT;
  
  -- Type identifier
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS type TEXT DEFAULT 'booking_inquiry';
  
  -- Booking specific columns
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS experience TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS travelers INTEGER DEFAULT 1;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS preferred_month TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS website TEXT;
  
  -- Inquiry details
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS inquiry_name TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS inquiry_email TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS inquiry_message TEXT;
  
  -- Meeting details
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS meeting_date DATE;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS meeting_time TEXT;
  
  -- Payment details
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS payment_method TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS payment_status TEXT;
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS amount NUMERIC(10, 2);
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS transaction_id TEXT;
  
  -- Status tracking
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'pending';
  
  -- Timestamps
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();
  ALTER TABLE "BookingRequest" ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();
  
END $$;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_bookingrequest_type ON "BookingRequest"(type);
CREATE INDEX IF NOT EXISTS idx_bookingrequest_created_at ON "BookingRequest"(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookingrequest_email ON "BookingRequest"(email);
CREATE INDEX IF NOT EXISTS idx_bookingrequest_status ON "BookingRequest"(status);

-- Enable Row Level Security
ALTER TABLE "BookingRequest" ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if they exist (to avoid conflicts)
DROP POLICY IF EXISTS "Allow public insert" ON "BookingRequest";
DROP POLICY IF EXISTS "Allow public update" ON "BookingRequest";
DROP POLICY IF EXISTS "Allow public read" ON "BookingRequest";
DROP POLICY IF EXISTS "Allow authenticated read" ON "BookingRequest";

-- Create new policies that allow public access for booking
CREATE POLICY "Allow public insert" ON "BookingRequest"
  FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public update" ON "BookingRequest"
  FOR UPDATE TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read" ON "BookingRequest"
  FOR SELECT TO anon, authenticated
  USING (true);

-- Grant necessary permissions
GRANT ALL ON "BookingRequest" TO anon;
GRANT ALL ON "BookingRequest" TO authenticated;
