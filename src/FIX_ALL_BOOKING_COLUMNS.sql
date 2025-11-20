-- ============================================================================
-- COMPREHENSIVE FIX FOR BOOKING_REQUESTS TABLE
-- ============================================================================
-- This script ensures all required columns exist in the booking_requests table
-- Run this in your Supabase SQL Editor to fix all booking-related errors
-- ============================================================================

-- Step 1: Check current table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable,
    column_default
FROM information_schema.columns
WHERE table_name = 'booking_requests'
ORDER BY ordinal_position;

-- Step 2: Add missing columns if they don't exist

-- Add preferred_payment_method column
ALTER TABLE booking_requests 
ADD COLUMN IF NOT EXISTS preferred_payment_method TEXT;

-- Add accommodation_pref column (if missing)
ALTER TABLE booking_requests 
ADD COLUMN IF NOT EXISTS accommodation_pref TEXT;

-- Add special_requests column (if missing)
ALTER TABLE booking_requests 
ADD COLUMN IF NOT EXISTS special_requests TEXT;

-- Add travel_end_date column (if missing)
ALTER TABLE booking_requests 
ADD COLUMN IF NOT EXISTS travel_end_date DATE;

-- Step 3: Add helpful comments to columns
COMMENT ON COLUMN booking_requests.preferred_payment_method 
IS 'User preferred payment method: credit-card, paypal, mobile-money, or bank-transfer';

COMMENT ON COLUMN booking_requests.accommodation_pref 
IS 'Preferred accommodation level: Budget / Economy, Mid-Range, or Luxury / Premium';

COMMENT ON COLUMN booking_requests.special_requests 
IS 'Any special requests or requirements from the customer';

COMMENT ON COLUMN booking_requests.travel_end_date 
IS 'End date of the travel/tour';

-- Step 4: Verify all columns are now present
SELECT 
    column_name, 
    data_type,
    CASE 
        WHEN column_name IN ('preferred_payment_method', 'accommodation_pref', 'special_requests', 'travel_end_date') 
        THEN '✅ Added/Verified'
        ELSE '📋 Existing'
    END as status
FROM information_schema.columns
WHERE table_name = 'booking_requests'
ORDER BY ordinal_position;

-- Step 5: Display summary
SELECT 
    '✅ Migration Complete!' as status,
    COUNT(*) as total_columns
FROM information_schema.columns
WHERE table_name = 'booking_requests';

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Check if any bookings exist
SELECT 
    COUNT(*) as total_bookings,
    COUNT(CASE WHEN booking_status = 'pending' THEN 1 END) as pending_bookings,
    COUNT(CASE WHEN booking_status = 'confirmed' THEN 1 END) as confirmed_bookings
FROM booking_requests;

-- Show recent bookings with payment methods
SELECT 
    booking_id,
    num_adults,
    num_children,
    preferred_payment_method,
    accommodation_pref,
    booking_status,
    created_at
FROM booking_requests
ORDER BY created_at DESC
LIMIT 5;

-- ============================================================================
-- SUCCESS!
-- ============================================================================
-- All columns have been added to the booking_requests table.
-- You can now use the booking flow without errors.
-- 
-- Next steps:
-- 1. Test the booking flow on your website
-- 2. Submit a test booking
-- 3. Check the admin dashboard to see the booking request
-- ============================================================================
