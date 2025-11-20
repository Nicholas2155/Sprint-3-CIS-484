# ⚡ QUICK FIX: Payment Method Column Missing

## 🎯 DO THIS NOW (Takes 30 seconds)

### 1️⃣ Open Supabase
- Go to: https://supabase.com/dashboard
- Select your project: **Grant Expedition**

### 2️⃣ Open SQL Editor
- Click **SQL Editor** in left sidebar
- Click **+ New Query** button

### 3️⃣ Copy & Paste This Code

```sql
ALTER TABLE booking_requests 
ADD COLUMN IF NOT EXISTS preferred_payment_method TEXT;
```

### 4️⃣ Click "RUN" Button
- Or press `Ctrl + Enter` (Windows/Linux)
- Or press `Cmd + Return` (Mac)

### 5️⃣ Done! ✅

You should see:
```
Success. No rows returned
```

## 🧪 Test It Now

1. Go to your booking page: `/book`
2. Fill out the booking form completely
3. Choose a payment method (e.g., Credit Card)
4. Click "Submit Booking Request"

**Expected Result:** ✅ Booking submitted successfully!

**No more errors!** 🎉

---

## 📊 What Just Happened?

You added a new column to store the user's preferred payment method:

| Column Name                | Type  | Purpose                              |
|---------------------------|-------|--------------------------------------|
| preferred_payment_method  | TEXT  | Stores: credit-card, paypal, etc.   |

This allows the booking system to save which payment method the user selected, so your team can process the payment correctly.

---

## 🆘 Still Getting Errors?

### Error: "permission denied"
**Fix:** Make sure you're logged in as the project owner

### Error: "column already exists"
**Great!** The column is already there. The error might be from caching. Try:
1. Refresh your browser
2. Clear cache (Ctrl+Shift+Delete)
3. Try booking again

### Other Errors?
Check these files:
- `/FIX_PAYMENT_METHOD_ERROR.md` - Detailed troubleshooting
- `/ADD_PAYMENT_METHOD_COLUMN.sql` - Complete SQL migration
