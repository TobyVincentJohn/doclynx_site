# Supabase Setup Instructions

This project uses Supabase for data storage. Follow these steps to set up your Supabase instance:

## 1. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create an account
2. Create a new project
3. Wait for the project to be provisioned

## 2. Environment Variables
Create a `.env.local` file in your project root with your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

You can find these values in your Supabase project dashboard under Settings > API.

## 3. Database Schema
Create the following tables in your Supabase project:

### Contact Submissions Table
```sql
CREATE TABLE contact_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### Newsletter Subscriptions Table
```sql
CREATE TABLE newsletter_subscriptions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 4. Row Level Security (REQUIRED for Forms to Work)
⚠️ **IMPORTANT**: You must set up these RLS policies or forms will fail!

### Option A: Enable RLS with Public Insert Policies (Recommended)
```sql
-- Enable RLS on both tables
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscriptions ENABLE ROW LEVEL SECURITY;

-- Allow inserts for all users (since these are public forms)
CREATE POLICY "Allow public insert contact" ON contact_submissions 
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public insert newsletter" ON newsletter_subscriptions 
  FOR INSERT WITH CHECK (true);

-- Optional: Allow reading for authenticated users only
CREATE POLICY "Allow authenticated read contact" ON contact_submissions 
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated read newsletter" ON newsletter_subscriptions 
  FOR SELECT USING (auth.role() = 'authenticated');
```

### Option B: Disable RLS (Less Secure but Simpler)
```sql
-- Only use this for development/testing
ALTER TABLE contact_submissions DISABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscriptions DISABLE ROW LEVEL SECURITY;
```

## 5. Features Implemented

### Contact Form (`/contact`)
- Full contact form with validation
- Stores submissions in `contact_submissions` table
- Error handling and success states
- All "Request Early Access" buttons redirect to this page

### Newsletter Signup (Footer)
- Email validation
- Duplicate email handling
- Stores subscriptions in `newsletter_subscriptions` table
- Visual feedback for success/error states

## 6. Development Mode
The application will work without Supabase configured (using a mock client) but form submissions won't be saved. You'll see a warning in the console: "Supabase environment variables not configured. Using mock client."

## 7. Production Deployment
Make sure to set the environment variables in your production deployment platform (Vercel, Netlify, etc.).