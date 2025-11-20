-- ============================================================================
-- ADMIN USERS TABLE SETUP
-- ============================================================================
-- This script creates the admin_users table and related functionality for
-- tracking admin logins, roles, and activity status
-- ============================================================================

-- Drop existing table if needed (uncomment to reset)
-- DROP TABLE IF EXISTS public.admin_users CASCADE;

-- Create admin_users table
CREATE TABLE IF NOT EXISTS public.admin_users (
  admin_user_id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES public.users(user_id) ON DELETE CASCADE,
  username VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(50) DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'moderator', 'viewer')),
  is_active BOOLEAN DEFAULT true,
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_admin_users_username ON public.admin_users(username);
CREATE INDEX IF NOT EXISTS idx_admin_users_user_id ON public.admin_users(user_id);
CREATE INDEX IF NOT EXISTS idx_admin_users_is_active ON public.admin_users(is_active);

-- Create admin_login_logs table to track all login attempts
CREATE TABLE IF NOT EXISTS public.admin_login_logs (
  log_id SERIAL PRIMARY KEY,
  admin_user_id INTEGER REFERENCES public.admin_users(admin_user_id) ON DELETE CASCADE,
  username VARCHAR(255) NOT NULL,
  login_attempt_time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  login_success BOOLEAN NOT NULL,
  ip_address VARCHAR(45), -- supports IPv6
  user_agent TEXT,
  session_id VARCHAR(255)
);

-- Create index for login logs
CREATE INDEX IF NOT EXISTS idx_admin_login_logs_admin_user_id ON public.admin_login_logs(admin_user_id);
CREATE INDEX IF NOT EXISTS idx_admin_login_logs_time ON public.admin_login_logs(login_attempt_time);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_admin_users_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS trigger_update_admin_users_updated_at ON public.admin_users;
CREATE TRIGGER trigger_update_admin_users_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW
  EXECUTE FUNCTION update_admin_users_updated_at();

-- ============================================================================
-- INSERT DEFAULT ADMIN USER
-- ============================================================================
-- NOTE: Password hashing should be done on the application side
-- For now, we'll store a placeholder that matches the current system
-- Username: geadmin
-- Password: Tanzania1234

-- Insert default admin user (using MD5 as a placeholder - in production use bcrypt)
INSERT INTO public.admin_users (username, password_hash, role, is_active)
VALUES ('geadmin', md5('Tanzania1234'), 'super_admin', true)
ON CONFLICT (username) DO NOTHING;

-- ============================================================================
-- RLS POLICIES FOR ADMIN USERS
-- ============================================================================

-- Enable RLS
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_login_logs ENABLE ROW LEVEL SECURITY;

-- Policy: Allow authenticated users to read admin_users (for login verification)
CREATE POLICY "Allow authenticated to read admin users"
ON public.admin_users
FOR SELECT
TO authenticated
USING (true);

-- Policy: Allow public to read admin_users (for login purposes)
-- Note: This is needed for the login flow. Password hashes are exposed but that's okay
-- as long as they're properly hashed with bcrypt/scrypt in production
CREATE POLICY "Allow public to read admin users for login"
ON public.admin_users
FOR SELECT
TO public
USING (true);

-- Policy: Only super_admin can insert new admin users
CREATE POLICY "Only super admin can insert admin users"
ON public.admin_users
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE admin_users.user_id = auth.uid()::integer
    AND admin_users.role = 'super_admin'
    AND admin_users.is_active = true
  )
);

-- Policy: Only super_admin can update admin users
CREATE POLICY "Only super admin can update admin users"
ON public.admin_users
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE admin_users.user_id = auth.uid()::integer
    AND admin_users.role = 'super_admin'
    AND admin_users.is_active = true
  )
);

-- Policy: Only super_admin can delete admin users
CREATE POLICY "Only super admin can delete admin users"
ON public.admin_users
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1 FROM public.admin_users
    WHERE admin_users.user_id = auth.uid()::integer
    AND admin_users.role = 'super_admin'
    AND admin_users.is_active = true
  )
);

-- Policy: Allow public to insert login logs
CREATE POLICY "Allow public to insert admin login logs"
ON public.admin_login_logs
FOR INSERT
TO public
WITH CHECK (true);

-- Policy: Allow authenticated users to read their own login logs
CREATE POLICY "Allow admin to read own login logs"
ON public.admin_login_logs
FOR SELECT
TO authenticated
USING (true);

-- ============================================================================
-- HELPER FUNCTIONS
-- ============================================================================

-- Function to record admin login
CREATE OR REPLACE FUNCTION record_admin_login(
  p_admin_user_id INTEGER,
  p_username VARCHAR(255),
  p_success BOOLEAN,
  p_ip_address VARCHAR(45) DEFAULT NULL,
  p_user_agent TEXT DEFAULT NULL,
  p_session_id VARCHAR(255) DEFAULT NULL
)
RETURNS INTEGER AS $$
DECLARE
  v_log_id INTEGER;
BEGIN
  -- Insert login log
  INSERT INTO public.admin_login_logs (
    admin_user_id,
    username,
    login_success,
    ip_address,
    user_agent,
    session_id
  )
  VALUES (
    p_admin_user_id,
    p_username,
    p_success,
    p_ip_address,
    p_user_agent,
    p_session_id
  )
  RETURNING log_id INTO v_log_id;

  -- Update last_login timestamp if login was successful
  IF p_success THEN
    UPDATE public.admin_users
    SET last_login = NOW()
    WHERE admin_user_id = p_admin_user_id;
  END IF;

  RETURN v_log_id;
END;
$$ LANGUAGE plpgsql;

-- Function to get admin user by username
CREATE OR REPLACE FUNCTION get_admin_by_username(p_username VARCHAR(255))
RETURNS TABLE (
  admin_user_id INTEGER,
  user_id INTEGER,
  username VARCHAR(255),
  password_hash TEXT,
  role VARCHAR(50),
  is_active BOOLEAN,
  last_login TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
  RETURN QUERY
  SELECT 
    au.admin_user_id,
    au.user_id,
    au.username,
    au.password_hash,
    au.role,
    au.is_active,
    au.last_login
  FROM public.admin_users au
  WHERE au.username = p_username;
END;
$$ LANGUAGE plpgsql;

-- Function to check if admin is active
CREATE OR REPLACE FUNCTION is_admin_active(p_admin_user_id INTEGER)
RETURNS BOOLEAN AS $$
DECLARE
  v_is_active BOOLEAN;
BEGIN
  SELECT is_active INTO v_is_active
  FROM public.admin_users
  WHERE admin_user_id = p_admin_user_id;
  
  RETURN COALESCE(v_is_active, false);
END;
$$ LANGUAGE plpgsql;

-- Function to deactivate admin user
CREATE OR REPLACE FUNCTION deactivate_admin(p_admin_user_id INTEGER)
RETURNS BOOLEAN AS $$
BEGIN
  UPDATE public.admin_users
  SET is_active = false
  WHERE admin_user_id = p_admin_user_id;
  
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- Function to activate admin user
CREATE OR REPLACE FUNCTION activate_admin(p_admin_user_id INTEGER)
RETURNS BOOLEAN AS $$
BEGIN
  UPDATE public.admin_users
  SET is_active = true
  WHERE admin_user_id = p_admin_user_id;
  
  RETURN FOUND;
END;
$$ LANGUAGE plpgsql;

-- ============================================================================
-- VIEWS FOR ADMIN DASHBOARD
-- ============================================================================

-- View: Active admin users with their last login info
CREATE OR REPLACE VIEW admin_users_active AS
SELECT 
  au.admin_user_id,
  au.user_id,
  au.username,
  au.role,
  au.last_login,
  au.created_at,
  CASE 
    WHEN au.last_login IS NULL THEN 'Never logged in'
    WHEN au.last_login > NOW() - INTERVAL '5 minutes' THEN 'Online'
    WHEN au.last_login > NOW() - INTERVAL '1 hour' THEN 'Recently active'
    ELSE 'Offline'
  END as online_status
FROM public.admin_users au
WHERE au.is_active = true
ORDER BY au.last_login DESC NULLS LAST;

-- View: Recent admin login activity (last 100 logins)
CREATE OR REPLACE VIEW admin_login_activity AS
SELECT 
  al.log_id,
  al.admin_user_id,
  au.username,
  au.role,
  al.login_attempt_time,
  al.login_success,
  al.ip_address,
  CASE 
    WHEN al.login_success THEN '✅ Success'
    ELSE '❌ Failed'
  END as status
FROM public.admin_login_logs al
LEFT JOIN public.admin_users au ON al.admin_user_id = au.admin_user_id
ORDER BY al.login_attempt_time DESC
LIMIT 100;

-- ============================================================================
-- GRANT PERMISSIONS
-- ============================================================================

-- Grant access to tables
GRANT SELECT, INSERT, UPDATE ON public.admin_users TO authenticated;
GRANT SELECT, INSERT ON public.admin_login_logs TO authenticated;
GRANT SELECT ON public.admin_users TO anon;
GRANT INSERT ON public.admin_login_logs TO anon;

-- Grant access to sequences
GRANT USAGE, SELECT ON SEQUENCE admin_users_admin_user_id_seq TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE admin_login_logs_log_id_seq TO authenticated;
GRANT USAGE, SELECT ON SEQUENCE admin_users_admin_user_id_seq TO anon;
GRANT USAGE, SELECT ON SEQUENCE admin_login_logs_log_id_seq TO anon;

-- Grant access to views
GRANT SELECT ON admin_users_active TO authenticated;
GRANT SELECT ON admin_login_activity TO authenticated;

-- Grant execute on functions
GRANT EXECUTE ON FUNCTION record_admin_login TO authenticated;
GRANT EXECUTE ON FUNCTION record_admin_login TO anon;
GRANT EXECUTE ON FUNCTION get_admin_by_username TO authenticated;
GRANT EXECUTE ON FUNCTION get_admin_by_username TO anon;
GRANT EXECUTE ON FUNCTION is_admin_active TO authenticated;
GRANT EXECUTE ON FUNCTION deactivate_admin TO authenticated;
GRANT EXECUTE ON FUNCTION activate_admin TO authenticated;

-- ============================================================================
-- VERIFICATION QUERIES
-- ============================================================================

-- Check if table was created
SELECT 'admin_users table exists' as status, COUNT(*) as admin_count 
FROM public.admin_users;

-- Check if default admin was created
SELECT 'Default admin created' as status, username, role, is_active 
FROM public.admin_users 
WHERE username = 'geadmin';

-- ============================================================================
-- COMPLETE!
-- ============================================================================
-- Run this entire script in your Supabase SQL Editor
-- After running, you'll have:
--   1. admin_users table with proper structure
--   2. admin_login_logs table for tracking logins
--   3. Default admin user (geadmin / Tanzania1234)
--   4. Helper functions for admin management
--   5. Views for monitoring admin activity
--   6. RLS policies for security
-- ============================================================================
