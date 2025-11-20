-- Verification Script for Grant Expedition Database
-- Run this in Supabase SQL Editor to verify your setup

-- ============================================================================
-- 1. Check all required tables exist
-- ============================================================================
SELECT 
  'Table Check' as check_type,
  tablename as table_name,
  CASE 
    WHEN tablename IN (
      'users', 'client_users', 'admin_users', 
      'tours', 'destinations', 'tour_destinations',
      'testimonials', 'contact_messages', 'inquiries',
      'booking_requests', 'submission_notes',
      'team_members', 'media_assets', 'site_settings', 'faqs'
    ) THEN '✅ Core Table'
    WHEN tablename IN ('meetings', 'newsletter_subscriptions') THEN '⚠️ Optional Table'
    ELSE '❓ Unknown Table'
  END as status
FROM pg_tables 
WHERE schemaname = 'public'
ORDER BY tablename;

-- ============================================================================
-- 2. Check if you have any tours (REQUIRED)
-- ============================================================================
SELECT 
  '🎯 Tour Check' as check_type,
  COUNT(*) as total_tours,
  COUNT(*) FILTER (WHERE is_active = true) as active_tours,
  COUNT(*) FILTER (WHERE is_featured = true) as featured_tours,
  CASE 
    WHEN COUNT(*) = 0 THEN '❌ NO TOURS - Create at least one tour!'
    WHEN COUNT(*) FILTER (WHERE is_active = true) = 0 THEN '⚠️ No active tours'
    ELSE '✅ Tours exist'
  END as status
FROM tours;

-- ============================================================================
-- 3. Check RLS (Row Level Security) is enabled
-- ============================================================================
SELECT 
  '🔒 RLS Check' as check_type,
  tablename,
  CASE 
    WHEN rowsecurity THEN '✅ Enabled'
    ELSE '❌ Disabled - Enable RLS!'
  END as rls_status
FROM pg_tables t
JOIN pg_class c ON c.relname = t.tablename
WHERE schemaname = 'public' 
  AND tablename IN (
    'contact_messages', 'testimonials', 'booking_requests', 
    'inquiries', 'meetings', 'newsletter_subscriptions'
  )
ORDER BY tablename;

-- ============================================================================
-- 4. Check for insert policies on public tables
-- ============================================================================
SELECT 
  '📝 Policy Check' as check_type,
  tablename,
  COUNT(*) FILTER (WHERE cmd = 'INSERT') as insert_policies,
  CASE 
    WHEN COUNT(*) FILTER (WHERE cmd = 'INSERT') > 0 THEN '✅ Can Insert'
    ELSE '❌ No Insert Policy - Public forms won''t work!'
  END as status
FROM pg_policies
WHERE schemaname = 'public'
  AND tablename IN (
    'contact_messages', 'testimonials', 'booking_requests', 
    'inquiries', 'meetings', 'newsletter_subscriptions'
  )
GROUP BY tablename
ORDER BY tablename;

-- ============================================================================
-- 5. Sample tour data (if none exist)
-- ============================================================================
-- Run this if you need sample tour data:

/*
INSERT INTO public.tours (name, summary, description, base_price, duration_days, is_active, is_featured)
VALUES 
  (
    'Serengeti Safari Adventure', 
    'Experience the best of Tanzania wildlife', 
    'An unforgettable 7-day journey through the Serengeti National Park, witnessing the great migration and encountering the Big Five in their natural habitat.',
    2500.00,
    7,
    true,
    true
  ),
  (
    'Kilimanjaro Climbing Expedition',
    'Conquer Africa''s highest peak',
    'Challenge yourself with a 6-day climb to the summit of Mount Kilimanjaro via the Machame route.',
    3200.00,
    6,
    true,
    true
  ),
  (
    'Zanzibar Beach Retreat',
    'Relax on pristine beaches',
    'Unwind on the beautiful beaches of Zanzibar with optional water sports and cultural tours.',
    1800.00,
    5,
    true,
    false
  );
*/

-- ============================================================================
-- 6. Check for missing tables that need to be created
-- ============================================================================
SELECT 
  '⚠️ Missing Tables' as check_type,
  table_name,
  'Run MISSING_TABLES.sql to create' as action
FROM (
  VALUES 
    ('meetings'),
    ('newsletter_subscriptions')
) AS required_tables(table_name)
WHERE NOT EXISTS (
  SELECT 1 FROM pg_tables 
  WHERE schemaname = 'public' 
    AND tablename = required_tables.table_name
);

-- ============================================================================
-- 7. Check table record counts
-- ============================================================================
SELECT 
  '📊 Data Summary' as check_type,
  'users' as table_name,
  COUNT(*) as record_count
FROM users
UNION ALL
SELECT '📊 Data Summary', 'client_users', COUNT(*) FROM client_users
UNION ALL
SELECT '📊 Data Summary', 'tours', COUNT(*) FROM tours
UNION ALL
SELECT '📊 Data Summary', 'testimonials', COUNT(*) FROM testimonials
UNION ALL
SELECT '📊 Data Summary', 'contact_messages', COUNT(*) FROM contact_messages
UNION ALL
SELECT '📊 Data Summary', 'inquiries', COUNT(*) FROM inquiries
UNION ALL
SELECT '📊 Data Summary', 'booking_requests', COUNT(*) FROM booking_requests
ORDER BY table_name;

-- ============================================================================
-- 8. Summary Report
-- ============================================================================
SELECT 
  '📋 SETUP STATUS' as report_type,
  CASE 
    WHEN (SELECT COUNT(*) FROM tours WHERE is_active = true) > 0 
      AND (SELECT COUNT(*) FROM pg_tables WHERE schemaname = 'public' AND tablename = 'contact_messages') > 0
      AND (SELECT COUNT(*) FROM pg_tables WHERE schemaname = 'public' AND tablename = 'booking_requests') > 0
    THEN '✅ READY TO USE'
    ELSE '⚠️ SETUP INCOMPLETE - Check errors above'
  END as status,
  '1. Verify you have active tours' as step_1,
  '2. Run MISSING_TABLES.sql if needed' as step_2,
  '3. Check RLS policies are enabled' as step_3,
  '4. Test forms on website' as step_4;
