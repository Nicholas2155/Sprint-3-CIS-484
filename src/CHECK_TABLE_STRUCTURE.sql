-- Run this FIRST to see what columns exist in your BookingRequest table
-- Copy and paste into Supabase SQL Editor

SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'BookingRequest'
ORDER BY ordinal_position;
