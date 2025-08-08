import { createClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

// Define types for our database
type Database = {
  public: {
    Tables: {
      contact_submissions: {
        Row: ContactSubmission
        Insert: Omit<ContactSubmission, 'id' | 'created_at'>
        Update: Partial<Omit<ContactSubmission, 'id' | 'created_at'>>
      }
      newsletter_subscriptions: {
        Row: NewsletterSubscription
        Insert: Omit<NewsletterSubscription, 'id' | 'created_at'>
        Update: Partial<Omit<NewsletterSubscription, 'id' | 'created_at'>>
      }
    }
  }
}

// Create a mock client if environment variables are not set
const createSupabaseClient = (): SupabaseClient<Database> => {
  if (supabaseUrl === 'https://placeholder.supabase.co' || supabaseAnonKey === 'placeholder-key') {
    if (process.env.NODE_ENV === 'development') {
      console.warn('⚠️  Supabase environment variables not configured. Using mock client.');
      console.warn('   Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local');
    }
    // Return a mock client for development/build purposes
    const mockClient = {
      from: (tableName: string) => ({
        insert: (data: unknown) => {
          if (process.env.NODE_ENV === 'development') {
            console.log(`🔄 Mock Supabase: Would insert into ${tableName}:`, data);
          }
          return Promise.resolve({ 
            data: [{ id: 'mock-id', ...(data as Record<string, unknown>) }], 
            error: null 
          });
        },
        select: () => Promise.resolve({ data: null, error: null })
      })
    } as unknown as SupabaseClient<Database>;
    return mockClient;
  }
  return createClient<Database>(supabaseUrl, supabaseAnonKey);
};

export const supabase = createSupabaseClient();

// Types for our database tables
export interface ContactSubmission {
  id?: string
  name: string
  email: string
  company: string
  message: string
  created_at?: string
}

export interface NewsletterSubscription {
  id?: string
  email: string
  created_at?: string
}