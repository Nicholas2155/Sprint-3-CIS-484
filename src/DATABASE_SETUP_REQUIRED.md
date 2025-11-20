# 🚨 DATABASE SETUP REQUIRED

## You're seeing errors because your database schema needs to be updated!

### ❌ Current Error:
```
"Could not find the 'auth_user_id' column of 'users' in the schema cache"
```

This means the `users` table is missing required columns for authentication.

---

## ✅ SOLUTION: Run This SQL in Supabase

### Step 1: Go to Supabase Dashboard
1. Open your Supabase project
2. Click **SQL Editor** in the left sidebar
3. Click **New Query**

### Step 2: Copy and Paste This SQL

```sql
-- Add auth_user_id column to link with Supabase Auth
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS auth_user_id UUID REFERENCES auth.users(id);

-- Add last_login column to track user login activity
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS last_login TIMESTAMPTZ;

-- Add updated_at column for tracking record updates
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();

-- Create index on auth_user_id for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_auth_user_id ON users(auth_user_id);

-- Create trigger to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### Step 3: Click "Run" Button

### Step 4: Verify Setup
1. Go to **Table Editor** → **users**
2. Check that these columns now exist:
   - ✅ auth_user_id
   - ✅ last_login
   - ✅ updated_at

---

## 🔐 Also Enable Email Authentication

### Step 1: Enable Email Provider
1. Go to **Authentication** → **Providers**
2. Find **Email** provider
3. Toggle it **ON** if not already enabled

### Step 2: Configure Settings (Optional)
1. Go to **Authentication** → **Settings**
2. Under **Email Auth**, you can:
   - Enable/disable email confirmation
   - Customize email templates
   - Set password requirements

---

## ✨ After Setup, Authentication Will Work!

Once you complete these steps:

✅ Users can sign up with email and password
✅ User data saves to database with unique user_id
✅ Login activity is tracked with timestamps
✅ Users are linked between Supabase Auth and your database
✅ All authentication functions work seamlessly

---

## 📧 Email Validation Requirements

Supabase validates that emails are real and deliverable. Use actual email addresses:

✅ **VALID EMAILS:**
- yourname@gmail.com
- email@yahoo.com
- contact@outlook.com
- user@protonmail.com

❌ **INVALID EMAILS:**
- blah@gmail.com (fake username)
- test@test.com (fake domain)
- fake@example.com (example domain)
- anything@blah.com (invalid domain)

**Pro Tip:** Use your actual email for testing so you can verify the confirmation emails!

---

## 🆘 Need Help?

If you're still seeing errors after running the SQL:

1. **Refresh Schema Cache:**
   - In Supabase dashboard, go to **API** → **API Settings**
   - Click **Reload Schema**

2. **Check Column Names:**
   - Make sure your `users` table exists
   - Verify column names match exactly (case-sensitive)

3. **Enable RLS (Optional for Production):**
   - Row Level Security policies may need to be configured
   - For development, you can disable RLS temporarily

---

## 📚 Full Documentation

See `/SUPABASE_AUTH_SETUP.md` for complete setup guide and troubleshooting.
