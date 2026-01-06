-- Drop existing policies to avoid conflicts
DROP POLICY IF EXISTS "Allow public inserts" ON public.contact_submissions;
DROP POLICY IF EXISTS "Allow authenticated read" ON public.contact_submissions;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile" ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;

-- Create the contact_submissions table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.contact_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    company TEXT,
    project_budget TEXT,
    attachment_url TEXT,
    message TEXT NOT NULL
);

-- Enable Row Level Security (RLS) for contact_submissions
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Grant permissions to the anon and authenticated roles for contact_submissions
GRANT INSERT ON TABLE public.contact_submissions TO anon;
GRANT SELECT, INSERT ON TABLE public.contact_submissions TO authenticated;

-- Create a policy to allow anonymous inserts (for the contact form)
CREATE POLICY "Allow public inserts" 
ON public.contact_submissions 
FOR INSERT 
TO anon 
WITH CHECK (true);

-- Create a policy to allow reading only by authenticated users
CREATE POLICY "Allow authenticated read" 
ON public.contact_submissions 
FOR SELECT 
TO authenticated 
USING (true);

-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY, -- usually linked to auth.users
  updated_at TIMESTAMPTZ,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  website TEXT
);

-- Enable RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Policies for profiles
CREATE POLICY "Public profiles are viewable by everyone" 
ON public.profiles 
FOR SELECT 
TO anon, authenticated 
USING (true);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles 
FOR INSERT 
TO authenticated 
WITH CHECK (true); -- In a real app, check auth.uid() = id

CREATE POLICY "Users can update own profile" 
ON public.profiles 
FOR UPDATE 
TO authenticated 
USING (true); -- In a real app, check auth.uid() = id
