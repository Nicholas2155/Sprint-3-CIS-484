# Fix Contact Form in 3 Steps ⚡

## Your Error:
```
❌ "new row violates row-level security policy for table contact_messages"
```

---

## Step 1: Open Supabase SQL Editor (30 seconds)

Go to: **https://supabase.com/dashboard/project/wgieatdyualifsjxvipl/sql/new**

---

## Step 2: Run This SQL Script (1 minute)

**Copy & Paste ALL of `/FIX_ALL_RLS_POLICIES.sql` into the SQL Editor**

Click **"Run"** button

Wait for this message:
```
✅ Contact Messages: WORKING
✅ Testimonials: WORKING  
✅ RLS SETUP COMPLETE!
```

---

## Step 3: Test Your Contact Form (30 seconds)

1. Go to `/contact` page
2. Fill out the form
3. Click "Send Message"
4. Should see: **✅ "Message sent successfully!"**

---

## ✅ Done!

Your contact form (and ALL other forms) now work perfectly.

---

## If You Want Just Contact Form Fixed:

Use `/FIX_RLS_POLICIES_NOW.sql` instead (faster, but only fixes contact form)

---

## Total Time: **2 minutes**

No code changes needed - just run the SQL script!
