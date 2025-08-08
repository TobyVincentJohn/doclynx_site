# 🔧 Complete Fix for Both Tables

## 🚨 Current Issues:
1. New row creation failing in both `contact_submissions` and `newsletter_subscriptions`
2. Row Level Security blocking inserts

## 🎯 Complete SQL Fix (Run All Commands):

### Step 1: Check Current RLS Status
```sql
-- Check if RLS is enabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename IN ('contact_submissions', 'newsletter_subscriptions');
```

### Step 2: Check Existing Policies
```sql
-- See what policies exist
SELECT schemaname, tablename, policyname, cmd, qual 
FROM pg_policies 
WHERE tablename IN ('contact_submissions', 'newsletter_subscriptions');
```

### Step 3: Fix Both Tables (Complete Solution)
```sql
-- Drop any existing conflicting policies first
DROP POLICY IF EXISTS "Allow public insert" ON contact_submissions;
DROP POLICY IF EXISTS "Allow public insert" ON newsletter_subscriptions;
DROP POLICY IF EXISTS "Allow public insert contact" ON contact_submissions;
DROP POLICY IF EXISTS "Allow public insert newsletter" ON newsletter_subscriptions;

-- Enable RLS if not already enabled
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

-- Create proper policies for public access
CREATE POLICY "public_contact_insert" ON contact_submissions 
  FOR INSERT 
  TO public 
  WITH CHECK (true);

CREATE POLICY "public_newsletter_insert" ON newsletter_subscriptions 
  FOR INSERT 
  TO public 
  WITH CHECK (true);

-- Optional: Allow authenticated users to read
CREATE POLICY "authenticated_contact_read" ON contact_submissions 
  FOR SELECT 
  TO authenticated 
  USING (true);

CREATE POLICY "authenticated_newsletter_read" ON newsletter_subscriptions 
  FOR SELECT 
  TO authenticated 
  USING (true);
```

### Step 4: Alternative Nuclear Option (If Above Doesn't Work)
```sql
-- Completely disable RLS for testing
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscriptions DISABLE ROW LEVEL SECURITY;
```

### Step 5: Test Insert Directly
```sql
-- Test if you can insert directly
INSERT INTO newsletter_subscriptions (email) VALUES ('test@example.com');
INSERT INTO contact_submissions (name, email, company, message) 
VALUES ('Test User', 'test@example.com', 'Test Company', 'Test message');
```

## 🔍 Debugging Steps:
1. Run Step 1 to see RLS status
2. Run Step 2 to see existing policies
3. Run Step 3 to fix policies
4. Test your forms again
5. If still failing, run Step 4 (nuclear option)
6. Try Step 5 to test direct inserts