# 🔧 Fix: Preferred Payment Method Column Error

## ❌ Error
```
Could not find the 'preferred_payment_method' column of 'booking_requests' in the schema cache
```

## ✅ Solution

The `booking_requests` table is missing the `preferred_payment_method` column. Follow these steps to fix it:

### Step 1: Open Supabase SQL Editor

1. Go to your Supabase project dashboard
2. Click on **SQL Editor** in the left sidebar
3. Click **New Query**

### Step 2: Run the Migration

Copy and paste this SQL code:

```sql
-- Add preferred_payment_method column to booking_requests table
ALTER TABLE booking_requests 
ADD COLUMN IF NOT EXISTS preferred_payment_method TEXT;

-- Add a comment for documentation
COMMENT ON COLUMN booking_requests.preferred_payment_method 
IS 'User preferred payment method: credit-card, paypal, mobile-money, or bank-transfer';
```

### Step 3: Click "Run" or press `Ctrl/Cmd + Enter`

### Step 4: Verify the Fix

Run this query to verify the column was added:

```sql
SELECT column_name, data_type 
FROM information_schema.columns
WHERE table_name = 'booking_requests'
AND column_name = 'preferred_payment_method';
```

You should see:
```
column_name                  | data_type
----------------------------|-----------
preferred_payment_method    | text
```

### Step 5: Test the Booking Flow

1. Go to your booking page
2. Fill out the booking form
3. Select a payment method
4. Submit the booking

The error should be gone! ✅

## 📝 What This Column Stores

The `preferred_payment_method` column stores one of these values:
- `credit-card` - Credit/Debit Card
- `paypal` - PayPal
- `mobile-money` - M-Pesa, Tigo Pesa, Airtel Money
- `bank-transfer` - Bank Transfer

## 🎯 Alternative: Use the Provided SQL File

Instead of copying the SQL, you can:

1. Open `/ADD_PAYMENT_METHOD_COLUMN.sql` in your code editor
2. Copy the entire content
3. Paste it into Supabase SQL Editor
4. Click "Run"

## ✅ Done!

Your booking system will now properly store the user's preferred payment method.
