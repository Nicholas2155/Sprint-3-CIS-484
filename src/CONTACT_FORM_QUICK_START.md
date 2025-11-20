# Contact Form - Quick Start Guide

## ✅ What's Been Updated

Your Contact Us form now writes to the **`ContactMessage`** table in your restructured Supabase database.

## 🚀 Quick Setup (3 Steps)

### Step 1: Create the Database Table
1. Open [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Go to **SQL Editor** (left sidebar)
4. Copy & paste the entire `/CONTACT_MESSAGE_MIGRATION.sql` file
5. Click **Run** to create the table

### Step 2: Verify Your Environment Variables
Make sure your `.env` file has:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Step 3: Test the Contact Form
1. Visit `/contact` on your website
2. Fill out the form
3. Submit
4. Check the `ContactMessage` table in Supabase

## 📊 Database Table Structure

```sql
ContactMessage
├── contact_id (PK, auto-increment)
├── first_name (required)
├── last_name (required)
├── email (required)
├── phone (optional)
├── message (required)
├── created_at (auto-generated)
└── handled_status (boolean, default: false)
```

## 🔄 How Data Flows

1. **User fills form** → First Name, Last Name, Email, Phone, Country, Interests, Message
2. **Form submission** → Combines country & interests into message field
3. **Database insert** → Creates new row in `ContactMessage` table
4. **Admin views** → Data appears in Admin Dashboard at `/admin`

## 🎯 What Changed From Old Schema

| Old (contact_submissions) | New (ContactMessage) |
|---------------------------|---------------------|
| `id` | `contact_id` |
| `name` | `first_name` + `last_name` |
| `email` | `email` |
| `phone` | `phone` |
| `message` | `message` |
| `status` enum | `handled_status` boolean |
| `created_at` | `created_at` |

## 🛠️ Files Modified

- ✅ `/utils/supabase/client.ts` - Updated database functions
- ✅ `/components/ContactPageNew.tsx` - Updated form submission
- ✅ `/components/AdminDashboard.tsx` - Updated admin view
- ✅ `/lib/supabase.ts` - Updated TypeScript types
- ❌ Deleted `/utils/supabase/client.tsx` - Orphaned file

## 📝 Admin Dashboard Features

Visit `/admin` to see all contact submissions with:
- Full name (first + last)
- Email (clickable to send email)
- Phone number
- Complete message
- Submission timestamp
- Handled status indicator

## 🧪 Testing Checklist

- [ ] SQL migration ran successfully
- [ ] No errors in Supabase table editor
- [ ] Contact form loads without errors
- [ ] Form submits successfully
- [ ] Success message appears
- [ ] Data visible in Supabase table
- [ ] Data visible in Admin Dashboard
- [ ] All fields display correctly

## ⚠️ Troubleshooting

**Form submission fails?**
- Check browser console for errors
- Verify Supabase environment variables
- Check Supabase table exists
- Verify RLS policies are set up (migration script handles this)

**Data not appearing in Admin Dashboard?**
- Refresh the page
- Click "Refresh Data" button
- Check Supabase SQL Editor to verify data exists
- Verify you're reading from correct table name (case-sensitive: `ContactMessage`)

**Mock data showing instead of real data?**
- Environment variables not set correctly
- Supabase credentials missing from `.env`
- Check console for Supabase warning message

## 📚 Additional Documentation

- Full details: `/CONTACT_FORM_UPDATE_SUMMARY.md`
- SQL migration: `/CONTACT_MESSAGE_MIGRATION.sql`
- General Supabase setup: `/SUPABASE_SETUP.md`
- Database documentation: `/DATABASE_SETUP.md`

## 🎉 You're All Set!

Your Contact form is now integrated with the restructured database schema. Users can submit messages, and admins can view them in the dashboard.
