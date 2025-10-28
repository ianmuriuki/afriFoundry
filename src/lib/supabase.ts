import { createClient } from '@supabase/supabase-js';

// Supabase will use the environment variables VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
// which you set up in your .env file in the previous steps.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("Supabase environment variables not set. Check your .env file.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Interface matching the 'profiles' table (NEW)
export interface Profile {
  id: string; // MUST match auth.uid()
  full_name?: string | null;
  username?: string | null;
  // Using a union type for potential roles
  role: 'innovator' | 'mentor' | 'admin'; 
  created_at?: string;
  updated_at?: string;
}

// Interface matching the 'submissions' table
export interface Submission {
  id?: string;
  name: string;
  email: string;
  idea: string;
  platform: string;
  created_at?: string;
}

// Interface matching the 'subscribers' table
export interface Subscriber {
  id?: string;
  email: string;
  created_at?: string;
}

// Interface matching the 'problems' table for the problem bank
export interface Problem {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  created_at: string;
}
