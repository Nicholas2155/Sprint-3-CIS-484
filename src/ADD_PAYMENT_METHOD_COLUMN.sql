-- ============================================================================
-- ADD PREFERRED_PAYMENT_METHOD COLUMN TO BOOKING_REQUESTS TABLE
-- ============================================================================
-- This migration adds the preferred_payment_method column to store user's
-- preferred payment method for booking requests.
-- Run this in your Supabase SQL Editor
-- ============================================================================

-- Add preferred_payment_method column to booking_requests table
ALTER TABLE booking_requests 
ADD COLUMN IF NOT EXISTS preferred_payment_method TEXT;

-- Add a comment to the column for documentation
COMMENT ON COLUMN booking_requests.preferred_payment_method IS 'User preferred payment method: credit-card, paypal, mobile-money, or bank-transfer';

-- Verify the column was added
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'booking_requests'
AND column_name = 'preferred_payment_method';

-- ============================================================================
-- VERIFICATION
-- ============================================================================
-- After running this, you should see the new column in the booking_requests table
-- You can verify by running:
-- SELECT * FROM booking_requests LIMIT 1;
