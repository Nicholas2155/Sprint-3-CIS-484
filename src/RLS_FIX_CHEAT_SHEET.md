# RLS Fix Cheat Sheet 📋

## ❌ Your Error
```
"new row violates row-level security policy for table \"contact_messages\""
```

---

## ✅ The Fix

### 🎯 RECOMMENDED: Fix Everything
```bash
File: /FIX_ALL_RLS_POLICIES.sql
Time: 2 minutes
Fixes: All forms on your site
```

### ⚡ QUICK: Fix Contact Form Only
```bash
File: /FIX_RLS_POLICIES_NOW.sql
Time: 1 minute
Fixes: Just contact form
```

---

## 🚀 How to Apply

### 1. Open Supabase
```
https://supabase.com/dashboard/project/wgieatdyualifsjxvipl/sql/new
```

### 2. Copy SQL Script
```
Open file in code editor → Ctrl+A → Ctrl+C
```

### 3. Run in Supabase
```
Paste → Click "Run" → Wait for ✅
```

### 4. Test
```
Go to /contact → Submit form → Should work! ✅
```

---

## ✅ Success Signs

| Where | What to See |
|-------|-------------|
| SQL Editor | `✅ Contact Messages: WORKING` |
| Website | `✅ "Message sent successfully!"` |
| Browser Console | No errors |
| Supabase Table | Data appears |

---

## 🔧 What It Does

```
Before: RLS blocks anonymous users ❌
After:  RLS allows form submissions ✅
```

---

## 🎯 Quick Test

```sql
-- Run in Supabase SQL Editor:
SET ROLE anon;
INSERT INTO contact_messages (first_name, last_name, email, message)
VALUES ('Test', 'User', 'test@test.com', 'Testing RLS');
RESET ROLE;

-- Should work without errors ✅
```

---

## 🆘 Still Broken?

1. **Clear browser cache** (Ctrl+Shift+Delete)
2. **Re-run SQL script** (might have missed something)
3. **Check console** (F12 → Console tab for errors)
4. **Test manual insert** (SQL above)

---

## 📚 More Help

- `/FIX_IN_3_STEPS.md` - Ultra-quick guide
- `/URGENT_FIX_INSTRUCTIONS.md` - Detailed walkthrough
- `/RLS_ERROR_COMPLETE_SOLUTION.md` - Full documentation

---

## ⏱️ Total Time: 2 Minutes

1 minute to run SQL  
1 minute to test  
= Fixed forever! ✅
