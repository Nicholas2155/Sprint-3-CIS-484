# Admin User System Guide

## Overview

The Grant Expedition website now has a comprehensive admin user management system that tracks admin logins, roles, activity status, and login history in the database.

## 🎯 What's New

### Database Tables
1. **admin_users** - Stores admin credentials, roles, and activity status
2. **admin_login_logs** - Tracks all login attempts (successful and failed)

### Tracked Information
- **Admin User ID**: Unique identifier for each admin
- **User ID**: Links to the main users table (optional)
- **Username**: Login username
- **Password Hash**: Securely hashed password (MD5 for now, upgrade to bcrypt recommended)
- **Role**: Admin role (super_admin, admin, moderator, viewer)
- **Is Active**: Whether the admin account is active
- **Last Login**: Timestamp of most recent login
- **Created At**: Account creation timestamp
- **Updated At**: Last account update timestamp

### Login Logs Track
- Login attempt time
- Success/failure status
- Username used
- IP address (optional)
- User agent (optional)
- Session ID (optional)

## 🚀 Setup Instructions

### Step 1: Run the SQL Setup Script

1. Open your Supabase Dashboard
2. Go to the **SQL Editor**
3. Open the file `/SETUP_ADMIN_USERS.sql`
4. Copy all contents and paste into the SQL Editor
5. Click **Run** to execute

This will:
- Create the `admin_users` table
- Create the `admin_login_logs` table
- Set up RLS (Row Level Security) policies
- Create helper functions for admin management
- Insert the default admin user (geadmin / Tanzania1234)
- Create views for monitoring admin activity

### Step 2: Verify Setup

Run this query in the SQL Editor to verify:

```sql
-- Check if tables exist
SELECT tablename FROM pg_tables 
WHERE schemaname = 'public' 
AND tablename IN ('admin_users', 'admin_login_logs');

-- Check default admin user
SELECT admin_user_id, username, role, is_active, created_at
FROM admin_users 
WHERE username = 'geadmin';
```

## 🔐 Default Admin Credentials

After running the setup script, you can login with:

- **Username**: `geadmin`
- **Password**: `Tanzania1234`

⚠️ **IMPORTANT**: Change this password in production!

## 📋 Admin Roles

The system supports 4 role types:

1. **super_admin** - Full access, can manage other admins
2. **admin** - Standard admin access
3. **moderator** - Limited admin access
4. **viewer** - Read-only access

## 🔧 Admin Management Functions

### Create New Admin User

```typescript
import { createAdminUser } from './utils/supabase/client';

// Create a new admin
const newAdmin = await createAdminUser('username', 'password', 'admin');
```

### Get All Admin Users

```typescript
import { getAllAdminUsers } from './utils/supabase/client';

const admins = await getAllAdminUsers();
```

### Update Admin Status (Activate/Deactivate)

```typescript
import { updateAdminStatus } from './utils/supabase/client';

// Deactivate admin
await updateAdminStatus(adminUserId, false);

// Activate admin
await updateAdminStatus(adminUserId, true);
```

### Get Login Logs

```typescript
import { getAdminLoginLogs } from './utils/supabase/client';

// Get last 100 login attempts
const logs = await getAdminLoginLogs(100);
```

### Check if Admin is Online

```typescript
import { isAdminOnline } from './utils/supabase/client';

const online = await isAdminOnline(adminUserId);
// Returns true if last login was within 5 minutes
```

### Update Admin Activity (Heartbeat)

```typescript
import { updateAdminActivity } from './utils/supabase/client';

// Call this every few minutes while admin is active
await updateAdminActivity(adminUserId);
```

## 💡 How It Works

### Login Process

1. User enters username and password on `/adminlogin`
2. System queries `admin_users` table for username
3. Verifies password hash matches
4. Checks if account is active
5. Records login attempt in `admin_login_logs`
6. Updates `last_login` timestamp
7. Stores admin session data in `sessionStorage`:
   - `adminAuthenticated`: 'true'
   - `adminUserId`: Admin user ID
   - `adminUsername`: Username
   - `adminRole`: Role level
   - `adminLoginTime`: Login timestamp

### Session Storage

Admin session data is stored in `sessionStorage` (not `localStorage`):
- Automatically cleared when browser tab closes
- More secure for admin sessions
- Can be manually cleared on logout

### Activity Tracking

The system tracks two types of admin activity:

1. **Last Login**: Updated on every successful login
2. **Online Status**: Admin considered "online" if last_login < 5 minutes ago

## 🎨 Database Views

The setup script creates useful views:

### admin_users_active
Shows all active admins with online status:
```sql
SELECT * FROM admin_users_active;
```

### admin_login_activity
Shows recent login activity (last 100):
```sql
SELECT * FROM admin_login_activity;
```

## 🔒 Security Features

1. **Password Hashing**: Passwords are hashed (currently MD5, upgrade to bcrypt recommended)
2. **RLS Policies**: Row Level Security controls data access
3. **Failed Login Tracking**: All failed attempts are logged
4. **Account Deactivation**: Inactive accounts cannot login
5. **Session Storage**: Admin sessions auto-expire on browser close

## 🛠️ Production Recommendations

### 1. Upgrade Password Hashing

The current implementation uses MD5 for simplicity. For production:

```typescript
// Install bcrypt
npm install bcrypt @types/bcrypt

// Update password hashing in loginAdmin function
import bcrypt from 'bcrypt';

// When creating user
const passwordHash = await bcrypt.hash(password, 10);

// When verifying
const isValid = await bcrypt.compare(password, adminUser.password_hash);
```

### 2. Add IP Address Tracking

Update the login function to capture IP:

```typescript
// In loginAdmin function
const ipAddress = // Get from request headers
await client.from('admin_login_logs').insert([{
  admin_user_id: adminUser.admin_user_id,
  username,
  login_success: true,
  ip_address: ipAddress
}]);
```

### 3. Implement Rate Limiting

Add protection against brute force attacks:
- Lock account after X failed attempts
- Add delay between login attempts
- Use CAPTCHA after multiple failures

### 4. Add Email Notifications

Notify admins of:
- New logins from unrecognized locations
- Failed login attempts
- Account changes

### 5. Session Management

Consider implementing:
- Session timeout after inactivity
- Forced logout after certain time
- Multi-device session tracking

## 📊 Monitoring Admin Activity

### Check Recent Logins

```sql
SELECT 
  username,
  login_success,
  login_attempt_time,
  ip_address
FROM admin_login_logs
ORDER BY login_attempt_time DESC
LIMIT 20;
```

### Check Failed Login Attempts

```sql
SELECT 
  username,
  COUNT(*) as failed_attempts,
  MAX(login_attempt_time) as last_attempt
FROM admin_login_logs
WHERE login_success = false
GROUP BY username
ORDER BY failed_attempts DESC;
```

### Check Currently Online Admins

```sql
SELECT 
  username,
  role,
  last_login,
  CASE 
    WHEN last_login > NOW() - INTERVAL '5 minutes' THEN 'Online'
    WHEN last_login > NOW() - INTERVAL '1 hour' THEN 'Recently Active'
    ELSE 'Offline'
  END as status
FROM admin_users
WHERE is_active = true
ORDER BY last_login DESC;
```

## 🎓 Usage Examples

### Example: Admin Dashboard Showing Online Status

```typescript
import { getAllAdminUsers, isAdminOnline } from './utils/supabase/client';

const AdminList = () => {
  const [admins, setAdmins] = useState([]);
  
  useEffect(() => {
    const fetchAdmins = async () => {
      const adminsList = await getAllAdminUsers();
      
      // Check online status for each
      const adminsWithStatus = await Promise.all(
        adminsList.map(async (admin) => ({
          ...admin,
          isOnline: await isAdminOnline(admin.admin_user_id)
        }))
      );
      
      setAdmins(adminsWithStatus);
    };
    
    fetchAdmins();
  }, []);
  
  return (
    <div>
      {admins.map(admin => (
        <div key={admin.admin_user_id}>
          {admin.username} - {admin.isOnline ? '🟢 Online' : '⚫ Offline'}
        </div>
      ))}
    </div>
  );
};
```

### Example: Keep Admin Session Alive

```typescript
import { updateAdminActivity } from './utils/supabase/client';

useEffect(() => {
  const adminUserId = sessionStorage.getItem('adminUserId');
  if (!adminUserId) return;
  
  // Update activity every 2 minutes
  const interval = setInterval(() => {
    updateAdminActivity(parseInt(adminUserId));
  }, 2 * 60 * 1000);
  
  return () => clearInterval(interval);
}, []);
```

## 🐛 Troubleshooting

### Issue: "Table admin_users does not exist"
**Solution**: Run the `/SETUP_ADMIN_USERS.sql` script in Supabase SQL Editor

### Issue: "Permission denied for table admin_users"
**Solution**: Check RLS policies are properly set up. Re-run the SQL script.

### Issue: "Login fails but credentials are correct"
**Solution**: Check if admin account is active:
```sql
SELECT username, is_active FROM admin_users WHERE username = 'your_username';
```

### Issue: "Password hash doesn't match"
**Solution**: The password may need to be reset. Update directly in database:
```sql
UPDATE admin_users 
SET password_hash = md5('new_password')
WHERE username = 'geadmin';
```

## 📝 Summary

The admin user system provides:
- ✅ Secure login with password hashing
- ✅ Role-based access control
- ✅ Login activity tracking
- ✅ Failed login attempt monitoring
- ✅ Online/offline status tracking
- ✅ Account activation/deactivation
- ✅ Comprehensive audit trail

All admin activity is now tracked in the database for security and compliance purposes.

---

**Need Help?** Check the SQL script comments or review the client function implementations in `/utils/supabase/client.ts`
