# Supabase Authentication Setup Guide

## Database Schema Updates Required

To enable full user authentication with login tracking, you need to add the following columns to your `users` table in Supabase:

### 1. Add Authentication Columns to Users Table

Run this SQL in your Supabase SQL Editor:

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

### 2. Enable Email Auth in Supabase

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **Providers**
3. Enable **Email** provider
4. Configure email templates (optional but recommended)

### 3. Configure Email Confirmation (Optional)

If you want to require email verification:

1. Go to **Authentication** → **Settings**
2. Under **Email Auth**, enable **Confirm email**
3. Customize the confirmation email template

## How It Works

### Sign Up Flow

1. User fills in: First Name, Last Name, Email, Password
2. `signUpUser()` function:
   - Creates auth user in Supabase Auth system
   - Creates user record in `users` table with `auth_user_id` link
   - Creates client_user record in `client_users` table
   - Returns user data with confirmation message

### Login Flow

1. User enters Email and Password
2. `loginUser()` function:
   - Authenticates with Supabase Auth
   - Fetches user record from `users` table
   - Records login activity by updating `last_login` timestamp
   - Returns user data with session token

### User Data Storage

**users table** stores:
- user_id (primary key)
- email
- first_name
- last_name
- phone (optional)
- auth_user_id (links to Supabase Auth)
- last_login (timestamp of last successful login)
- created_at (account creation timestamp)
- updated_at (last record update timestamp)

**client_users table** stores:
- client_id (primary key)
- user_id (foreign key to users)
- country (optional)
- preferred_contact_method (optional)

## Authentication Functions Available

All these functions are in `/utils/supabase/client.ts`:

### `signUpUser(email, password, firstName?, lastName?)`
Creates a new user account with Supabase Auth and database records.

### `loginUser(email, password)`
Authenticates user and returns their profile data.

### `logoutUser()`
Signs out the current user from Supabase Auth.

### `getCurrentUser()`
Returns the currently logged-in user's data.

### `recordLoginActivity(userId)`
Updates the last_login timestamp for a user.

## Testing the Implementation

1. **Sign Up Test:**
   - Click Account button in header
   - Go to Sign Up tab
   - Fill in all fields
   - Click "Create Account"
   - Check your email for verification (if enabled)

2. **Login Test:**
   - Click Account button
   - Go to Sign In tab
   - Enter email and password
   - Click "Sign In"
   - Should see success message

3. **Database Verification:**
   - Go to Supabase dashboard
   - Check **Authentication** → **Users** (Supabase Auth users)
   - Check **Table Editor** → **users** (your users table with all data)
   - Verify `auth_user_id` links properly
   - Check `last_login` updates on each login

## Security Considerations

1. **Row Level Security (RLS):** Enable RLS on users table for production
2. **Email Verification:** Require email confirmation for security
3. **Password Requirements:** Supabase enforces minimum 6 characters
4. **Session Management:** Sessions automatically expire (configurable in Supabase settings)

## Common Issues & Solutions

**Issue:** "Email address is invalid" error
- **Solution:** Supabase validates that email domains are real. Use a valid email like yourname@gmail.com, not test@test.com or fake@blah.com

**Issue:** "User already registered" error
- **Solution:** User with that email exists in Supabase Auth. Try logging in instead.

**Issue:** Login fails but signup worked
- **Solution:** Check if email confirmation is required but user hasn't verified email yet.

**Issue:** `auth_user_id` is null in users table
- **Solution:** Run the ALTER TABLE command above to add the column.

## Production Checklist

- [ ] Add `auth_user_id` column to users table
- [ ] Add `last_login` column to users table
- [ ] Add `updated_at` column to users table
- [ ] Enable Email auth provider in Supabase
- [ ] Configure email templates
- [ ] Enable RLS policies on users table
- [ ] Test signup flow
- [ ] Test login flow
- [ ] Test logout flow
- [ ] Verify data is saved correctly in both Auth and database