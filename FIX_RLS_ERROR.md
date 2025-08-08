# 🔐 Fix Row Level Security Error

## ❌ Current Error:
```
Failed to subscribe: new row violates row-level security policy for table "newsletter_subscriptions"
```

## ✅ Quick Fix - Run These SQL Commands in Supabase:

### 1. Go to Supabase SQL Editor
- Open your Supabase project dashboard
- Go to "SQL Editor" in the left sidebar
- Run the following commands:

### 2. Fix Newsletter Table (Quick Solution)
```sql
-- Create a policy to allow public inserts
CREATE POLICY "Allow public newsletter signup" ON newsletter_subscriptions 
  FOR INSERT WITH CHECK (true);
```

### 3. Fix Contact Table (While You're At It)
```sql
-- Create a policy to allow public contact form submissions
CREATE POLICY "Allow public contact submission" ON contact_submissions 
  FOR INSERT WITH CHECK (true);
```

### 4. Verify Policies Are Active
```sql
-- Check existing policies
SELECT schemaname, tablename, policyname, cmd, qual 
FROM pg_policies 
WHERE tablename IN ('newsletter_subscriptions', 'contact_submissions');
```

## 🔄 Alternative: Disable RLS (For Testing Only)
If you want to quickly test without setting up policies:

```sql
-- ONLY FOR DEVELOPMENT/TESTING
ALTER TABLE newsletter_subscriptions DISABLE ROW LEVEL SECURITY;
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;
```

## 🧪 Test After Fix:
1. Run the SQL commands above
2. Try subscribing to the newsletter again
3. Try submitting the contact form
4. Both should work without RLS errors

## 🔐 Understanding RLS:
- **Row Level Security** controls who can access what data
- **Public forms** need policies that allow anonymous inserts
- **WITH CHECK (true)** means "allow all inserts"
- You can make these more restrictive later if needed

Your forms will work immediately after running these SQL commands!