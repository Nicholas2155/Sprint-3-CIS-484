# Contact Form Testing Plan

## Pre-Testing Setup

### 1. Database Setup
- [ ] Run `/CONTACT_MESSAGE_MIGRATION.sql` in Supabase SQL Editor
- [ ] Verify `ContactMessage` table exists in Supabase
- [ ] Verify table has correct columns:
  - contact_id (integer, primary key)
  - first_name (varchar)
  - last_name (varchar)
  - email (varchar)
  - phone (varchar)
  - message (text)
  - created_at (timestamp)
  - handled_status (boolean)

### 2. Environment Configuration
- [ ] `.env` file exists in project root
- [ ] `VITE_SUPABASE_URL` is set correctly
- [ ] `VITE_SUPABASE_ANON_KEY` is set correctly
- [ ] Restart development server after setting environment variables

## Test Cases

### Test 1: Basic Form Submission (All Required Fields)

**Steps:**
1. Navigate to `/contact`
2. Fill in form:
   - First Name: "John"
   - Last Name: "Doe"
   - Email: "john.doe@example.com"
   - Message: "I would like information about safari packages"
3. Click "Send Message"

**Expected Results:**
- ✅ Success toast appears: "Message sent successfully! We'll get back to you soon."
- ✅ Form fields are cleared
- ✅ No console errors
- ✅ Data appears in Supabase `ContactMessage` table with:
  ```
  first_name: "John"
  last_name: "Doe"
  email: "john.doe@example.com"
  phone: ""
  message: "I would like information about safari packages"
  handled_status: false
  ```

### Test 2: Full Form Submission (All Fields)

**Steps:**
1. Navigate to `/contact`
2. Fill in form:
   - First Name: "Jane"
   - Last Name: "Smith"
   - Email: "jane.smith@example.com"
   - Phone: "+1 234 567 8900"
   - Country: "United States"
   - Interests: "Wildlife Safari"
   - Message: "I'm interested in a 7-day wildlife safari in Tanzania"
3. Click "Send Message"

**Expected Results:**
- ✅ Success toast appears
- ✅ Form cleared
- ✅ Data in Supabase with message formatted as:
  ```
  message: "Country: United States
  Interests: Wildlife Safari
  
  Message:
  I'm interested in a 7-day wildlife safari in Tanzania"
  ```

### Test 3: Validation - Missing Required Fields

**Steps:**
1. Navigate to `/contact`
2. Leave First Name empty
3. Click "Send Message"

**Expected Results:**
- ✅ Browser validation prevents submission
- ✅ Field highlighted as required
- ✅ No database entry created

**Repeat for other required fields:**
- [ ] Last Name
- [ ] Email
- [ ] Message

### Test 4: Email Validation

**Steps:**
1. Navigate to `/contact`
2. Enter invalid email: "notanemail"
3. Fill other required fields
4. Click "Send Message"

**Expected Results:**
- ✅ Browser validation prevents submission
- ✅ Email field shows validation error
- ✅ No database entry created

### Test 5: Optional Fields

**Steps:**
1. Navigate to `/contact`
2. Fill only required fields (skip phone, country, interests)
3. Click "Send Message"

**Expected Results:**
- ✅ Submission succeeds
- ✅ Database entry created with empty/null optional fields
- ✅ Message doesn't include country/interests prefix

### Test 6: Admin Dashboard View

**Steps:**
1. Submit 2-3 test contact forms
2. Navigate to `/admin`
3. Click "Contact Submissions" tab

**Expected Results:**
- ✅ All submitted contacts appear in list
- ✅ Shows full name (first + last)
- ✅ Email is clickable (opens email client)
- ✅ Phone number displays correctly
- ✅ Message shows complete text
- ✅ Timestamp displays correctly
- ✅ "Handled" badge NOT showing (handled_status = false)

### Test 7: Multiple Rapid Submissions

**Steps:**
1. Fill out form
2. Click "Send Message"
3. Immediately click "Send Message" again (before form clears)

**Expected Results:**
- ✅ Only one submission occurs
- ✅ Button disabled during submission
- ✅ No duplicate entries in database

### Test 8: Mock Data Fallback (No Supabase)

**Steps:**
1. Temporarily rename `.env` file to `.env.backup`
2. Restart development server
3. Navigate to `/contact`
4. Fill and submit form

**Expected Results:**
- ✅ Console shows warning: "Supabase not configured. Using mock data."
- ✅ Success toast still appears
- ✅ Form still clears
- ✅ No actual database entry (mock mode)
- ✅ Admin dashboard shows mock contact data

**Cleanup:**
- Rename `.env.backup` back to `.env`
- Restart server

### Test 9: Special Characters in Message

**Steps:**
1. Fill form with message containing:
   ```
   Special chars: @#$%^&*()
   Line breaks
   Multiple spaces    test
   Quotes: "test" and 'test'
   ```
2. Submit

**Expected Results:**
- ✅ Submission succeeds
- ✅ All special characters preserved in database
- ✅ Line breaks preserved
- ✅ Displays correctly in admin dashboard

### Test 10: Long Form Data

**Steps:**
1. Fill form with very long inputs:
   - First Name: 100 characters
   - Last Name: 100 characters
   - Email: Valid but long email
   - Message: 5000+ characters
2. Submit

**Expected Results:**
- ✅ Submission succeeds (or shows appropriate error if limits enforced)
- ✅ Data stored correctly
- ✅ Admin dashboard displays data properly (may truncate for display)

## Database Verification Tests

### Direct SQL Queries in Supabase

**Query 1: Count total submissions**
```sql
SELECT COUNT(*) FROM "ContactMessage";
```
Expected: Should match number of test submissions

**Query 2: View recent submissions**
```sql
SELECT * FROM "ContactMessage" 
ORDER BY created_at DESC 
LIMIT 10;
```
Expected: Should show all test submissions in correct order

**Query 3: Verify handled_status default**
```sql
SELECT contact_id, handled_status 
FROM "ContactMessage" 
WHERE handled_status = true;
```
Expected: Should return 0 rows (all new submissions are false)

**Query 4: Test update functionality**
```sql
UPDATE "ContactMessage" 
SET handled_status = true 
WHERE contact_id = 1;
```
Expected: Should update successfully

## Performance Tests

### Test 11: Form Response Time
- [ ] Form loads in under 1 second
- [ ] Submission completes in under 2 seconds
- [ ] No UI freezing during submission

### Test 12: Admin Dashboard Load Time
- [ ] Dashboard loads in under 2 seconds
- [ ] Contact list displays in under 1 second
- [ ] No lag when switching tabs

## Security Tests

### Test 13: SQL Injection Prevention
Submit form with SQL injection attempts in message field:
```
'; DROP TABLE ContactMessage; --
```
Expected: Stored as plain text, no SQL execution

### Test 14: XSS Prevention
Submit form with script tags in message:
```html
<script>alert('XSS')</script>
```
Expected: Stored as plain text, not executed in admin view

### Test 15: RLS Policy Verification
Try to view ContactMessage table from anonymous context:
- ✅ Insert should work (public can submit)
- ✅ Select should fail (only authenticated users can view)

## Integration Tests

### Test 16: Email Client Integration
1. View contact in admin dashboard
2. Click email address
Expected: Opens default email client with "to" field populated

### Test 17: Refresh Data Function
1. Submit new contact form
2. In admin dashboard, click "Refresh Data"
Expected: New submission appears immediately

## Regression Tests

### Test 18: Other Pages Still Work
- [ ] Home page loads correctly
- [ ] Tours page loads correctly
- [ ] About page loads correctly
- [ ] Reviews page loads correctly
- [ ] Booking flow works correctly

### Test 19: Other Database Operations
- [ ] Can still submit bookings
- [ ] Can still submit reviews
- [ ] Can still schedule meetings
- [ ] Admin dashboard shows all other tabs correctly

## Sign-Off Checklist

- [ ] All basic tests passing
- [ ] All validation tests passing
- [ ] Admin dashboard displays data correctly
- [ ] Database structure verified
- [ ] RLS policies working
- [ ] No console errors
- [ ] No breaking changes to other features
- [ ] Mock data fallback working
- [ ] Documentation updated
- [ ] Migration script tested

## Common Issues & Solutions

**Issue: "relation ContactMessage does not exist"**
Solution: Run the migration SQL script in Supabase

**Issue: Form submits but no data in database**
Solution: Check environment variables and Supabase connection

**Issue: Admin dashboard shows empty list**
Solution: 
1. Verify data exists in Supabase table
2. Check table name is correct (case-sensitive)
3. Try "Refresh Data" button

**Issue: Mock data showing instead of real data**
Solution: Verify VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env

**Issue: Permission denied errors**
Solution: Verify RLS policies were created by migration script

## Test Results Log

Date: ________________
Tester: ________________

| Test # | Test Name | Status | Notes |
|--------|-----------|--------|-------|
| 1 | Basic Submission | ⬜ Pass ⬜ Fail | |
| 2 | Full Form | ⬜ Pass ⬜ Fail | |
| 3 | Validation | ⬜ Pass ⬜ Fail | |
| 4 | Email Validation | ⬜ Pass ⬜ Fail | |
| 5 | Optional Fields | ⬜ Pass ⬜ Fail | |
| 6 | Admin View | ⬜ Pass ⬜ Fail | |
| 7 | Rapid Submissions | ⬜ Pass ⬜ Fail | |
| 8 | Mock Fallback | ⬜ Pass ⬜ Fail | |
| 9 | Special Chars | ⬜ Pass ⬜ Fail | |
| 10 | Long Data | ⬜ Pass ⬜ Fail | |
