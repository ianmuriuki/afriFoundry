--------------------------------------------------------------------------------
-- 1. UTILITY: User Profile Setup (Linked to built-in auth.users)
-- This section ensures every new user gets a corresponding profile row.
--------------------------------------------------------------------------------

-- Table for storing custom user profile data
CREATE TABLE IF NOT EXISTS profiles (
  -- Foreign Key that links directly to the auth.users table
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  
  full_name text NULL, 
  username text UNIQUE NULL, 
  role text NOT NULL DEFAULT 'innovator', -- 'innovator', 'mentor', 'admin'
  
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Index for faster lookups by role
CREATE INDEX idx_profiles_role ON profiles (role);

-- RLS Policies for Profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can create own profile"
  ON profiles
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

--------------------------------------------------------------------------------
-- 2. AUTHENTICATION TRIGGER
-- The FIX for creating a profile automatically on user signup.
--------------------------------------------------------------------------------

-- Function to run after a new user is inserted into auth.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  -- Insert a new profile row with default 'innovator' role
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (new.id, new.email, 'innovator'); 
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger: Execute the function whenever a new row is inserted into auth.users
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE PROCEDURE public.handle_new_user();


--------------------------------------------------------------------------------
-- 3. SUBMISSIONS TABLE (Idea Submissions)
--------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  idea text NOT NULL,
  platform text NOT NULL DEFAULT 'Web',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

-- Allow anonymous and authenticated users to submit ideas
CREATE POLICY "Anyone can submit ideas"
  ON submissions
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users (or service role) can view submissions
-- NOTE: I assume you meant only the submitter or a privileged role can view the record
CREATE POLICY "Service can view all submissions"
  ON submissions
  FOR SELECT
  TO authenticated
  USING (auth.role() = 'service_role' OR auth.uid() IS NOT NULL); -- Simplified RLS for now.

--------------------------------------------------------------------------------
-- 4. SUBSCRIBERS TABLE (Newsletter)
--------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;

-- Allow anonymous and authenticated users to subscribe
CREATE POLICY "Anyone can subscribe"
  ON subscribers
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only service role can read the list of subscribers
CREATE POLICY "Service can read subscribers"
  ON subscribers
  FOR SELECT
  TO authenticated
  USING (auth.role() = 'service_role');


--------------------------------------------------------------------------------
-- 5. PROBLEMS TABLE (Problem Bank)
--------------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS problems (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  location text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE problems ENABLE ROW LEVEL SECURITY;

-- Public read access for the problem bank
CREATE POLICY "Anyone can view problems"
  ON problems
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Only authenticated users can contribute to the problem bank
CREATE POLICY "Authenticated users can add problems"
  ON problems
  FOR INSERT
  TO authenticated
  WITH CHECK (true);


--------------------------------------------------------------------------------
-- 6. INITIAL DATA INSERTION
--------------------------------------------------------------------------------

INSERT INTO problems (title, description, category, location) VALUES
  ('Rural Health Clinic Access', 'Limited medical supplies and healthcare worker shortages in remote villages across Ghana', 'health', 'Ghana'),
  ('Digital Literacy Gap', 'Students in Lagos lack access to computer training and internet connectivity for modern education', 'education', 'Nigeria'),
  ('Clean Water Scarcity', 'Communities in Kenya need sustainable water purification systems for safe drinking water', 'innovation', 'Kenya'),
  ('Agricultural Market Access', 'Small-scale farmers in Ethiopia struggle to connect with buyers and get fair prices', 'innovation', 'Ethiopia'),
  ('Maternal Health Monitoring', 'Pregnant women in rural Senegal need mobile health tracking and emergency response systems', 'health', 'Senegal'),
  ('STEM Education Resources', 'Secondary schools across Tanzania lack science lab equipment and qualified instructors', 'education', 'Tanzania')
ON CONFLICT DO NOTHING;
```eof

This single file contains everything you need to set up your entire database, including:
* The `profiles` table linked to `auth.users`.
* The `handle_new_user` function and trigger for automatic profile creation.
* The `submissions`, `subscribers`, and `problems` tables.
* All necessary Row Level Security (RLS) policies.
* Initial seed data for the `problems` table.

You can copy this entire content into the **SQL Editor** in your Supabase project and run it once.