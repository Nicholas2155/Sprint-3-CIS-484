# 🧪 Test Supabase Contact Insert

## Quick Diagnostic Test

This will help us figure out EXACTLY what's wrong with the contact form.

---

## Test 1: Check Supabase Connection (Browser Console)

1. Open your website
2. Press **F12** to open DevTools
3. Go to **Console** tab
4. Paste this code and press Enter:

```javascript
// Test if Supabase is connected
import { supabase } from './lib/supabase';

console.log('Supabase client:', supabase);
console.log('Supabase URL:', supabase?.supabaseUrl);

// Try to select from contact_messages
const testSelect = await supabase?.from('contact_messages').select('count');
console.log('Select test:', testSelect);
```

**Expected Result:**
- ✅ Supabase client should be defined
- ✅ URL should be: `https://wgieatdyualifsjxvipl.supabase.co`
- ❌ Select might fail (that's OK - we only need INSERT to work)

---

## Test 2: Try Direct Insert (Browser Console)

```javascript
// Try inserting a test contact message
const { data, error } = await supabase
  .from('contact_messages')
  .insert([{
    first_name: 'Test',
    last_name: 'User',
    email: 'test@example.com',
    phone: '+1234567890',
    message: 'This is a test message from browser console',
    handled_status: false
  }])
  .select();

console.log('Insert result:', { data, error });
```

### Possible Results:

#### ✅ Success!
```
Insert result: {
  data: [{ contact_id: 123, first_name: 'Test', ... }],
  error: null
}
```
**Meaning:** Database works! Problem is in the React component.

#### ❌ RLS Policy Error
```
Insert result: {
  data: null,
  error: {
    code: "42501",
    message: "new row violates row-level security policy for table \"contact_messages\""
  }
}
```
**Meaning:** RLS policies still blocking. Run `/QUICK_FIX.sql` or `/FINAL_RLS_FIX.sql` in Supabase SQL Editor.

#### ❌ Table Doesn't Exist
```
Insert result: {
  data: null,
  error: {
    code: "42P01",
    message: "relation \"public.contact_messages\" does not exist"
  }
}
```
**Meaning:** Table not created. Run `/MISSING_TABLES.sql` in Supabase SQL Editor.

#### ❌ Column Doesn't Exist
```
Insert result: {
  data: null,
  error: {
    code: "42703",
    message: "column \"first_name\" of relation \"contact_messages\" does not exist"
  }
}
```
**Meaning:** Table structure wrong. Check column names in Supabase Table Editor.

---

## Test 3: Check Current RLS Policies (Supabase SQL Editor)

Run this in **Supabase Dashboard → SQL Editor**:

```sql
-- Check all policies on contact_messages table
SELECT 
  policyname AS "Policy Name",
  cmd AS "Command (INSERT/SELECT/etc)",
  roles AS "Allowed Roles",
  qual AS "USING Expression",
  with_check AS "WITH CHECK Expression"
FROM pg_policies 
WHERE tablename = 'contact_messages';
```

### What You Should See:

**✅ Good Policy (allows anonymous insert):**
```
Policy Name: allow_anonymous_contact_insert
Command: INSERT
Allowed Roles: {public}
WITH CHECK: true
```

**❌ Bad Policy (blocks anonymous):**
```
Policy Name: some_restrictive_policy
Command: INSERT  
Allowed Roles: {authenticated}  <-- PROBLEM! Should be "public"
```

If you see bad policies, run `/FINAL_RLS_FIX.sql` to fix them.

---

## Test 4: Check Table Structure (Supabase SQL Editor)

```sql
-- Check contact_messages table structure
SELECT 
  column_name,
  data_type,
  is_nullable,
  column_default
FROM information_schema.columns
WHERE table_name = 'contact_messages'
ORDER BY ordinal_position;
```

### Expected Columns:

- ✅ contact_id (integer, not null, auto-increment)
- ✅ first_name (text or varchar, nullable)
- ✅ last_name (text or varchar, nullable)
- ✅ email (text or varchar, nullable)
- ✅ phone (text or varchar, nullable)
- ✅ message (text, nullable)
- ✅ created_at (timestamp, default now())
- ✅ handled_status (boolean, default false)

If columns are missing or named differently, that's the problem!

---

## Test 5: Manual Insert Test (Supabase SQL Editor)

```sql
-- Try inserting directly with SQL
INSERT INTO contact_messages (
  first_name,
  last_name,
  email,
  phone,
  message,
  handled_status
) VALUES (
  'SQL',
  'Test',
  'sqltest@example.com',
  '+1234567890',
  'Test message from SQL Editor',
  false
)
RETURNING *;
```

### Results:

**✅ Success:**
```
contact_id | first_name | last_name | email | ...
-----------|------------|-----------|-------|----
1          | SQL        | Test      | sql...| ...
```
**Meaning:** Database table works! Problem is RLS policy blocking anonymous JavaScript inserts.

**❌ Error:**
```
ERROR: relation "contact_messages" does not exist
```
**Meaning:** Table doesn't exist. Run `/MISSING_TABLES.sql`.

---

## Common Issues & Solutions

### Issue 1: RLS Policy Error (Code 42501)
**Solution:** Run `/QUICK_FIX.sql` or `/FINAL_RLS_FIX.sql`

### Issue 2: Table Doesn't Exist (Code 42P01)
**Solution:** Run `/MISSING_TABLES.sql`

### Issue 3: Column Name Mismatch
**Solution:** Check exact column names in Supabase Table Editor, update code to match

### Issue 4: Supabase Client Not Initialized
**Solution:** Check `/lib/supabase.ts` and `/utils/supabase/info.tsx` have correct credentials

### Issue 5: Network Error
**Solution:** Check internet connection, Supabase project is active, API keys are correct

---

## Step-by-Step Debugging

### If Insert Test (Test 2) Fails with RLS Error:

1. ✅ **Confirmed:** It's an RLS policy issue
2. 🔧 **Fix:** Run `/QUICK_FIX.sql` in Supabase SQL Editor:
   ```sql
   DROP POLICY IF EXISTS "allow_anonymous_contact_insert" ON contact_messages;
   
   CREATE POLICY "allow_anonymous_contact_insert"
   ON contact_messages
   FOR INSERT
   TO public
   WITH CHECK (true);
   ```
3. ✅ **Verify:** Run Test 2 again - should work now!

### If Insert Test Works But Contact Form Still Fails:

1. ✅ **Confirmed:** Database works, problem is in React code
2. 🔧 **Check:** Browser console for specific error
3. 🔧 **Check:** Network tab to see actual API request
4. 🔧 **Check:** That form data is formatted correctly

### If Table Doesn't Exist:

1. ✅ **Confirmed:** Database schema incomplete
2. 🔧 **Fix:** Run `/MISSING_TABLES.sql` in Supabase SQL Editor
3. ✅ **Verify:** Run Test 4 to confirm table structure

---

## Full Diagnostic Checklist

Run through these in order:

- [ ] Test 1: Supabase client connected ✅/❌
- [ ] Test 2: Direct insert works ✅/❌
- [ ] Test 3: RLS policies exist and correct ✅/❌
- [ ] Test 4: Table structure matches expected ✅/❌
- [ ] Test 5: Manual SQL insert works ✅/❌

**If all pass:** Problem is in React component code (unlikely after my fixes)

**If any fail:** Note which one, that tells us exactly what to fix!

---

## After All Tests Pass

Your contact form should work:

1. Navigate to `/contact`
2. Fill out form
3. Click "Send Message"
4. See success toast
5. Check Supabase Table Editor - message appears! ✅

---

## Still Stuck?

Share these results:
- Which test failed?
- Exact error message
- Screenshot of browser console
- Screenshot of Supabase SQL query results

This will pinpoint the exact issue!
