-- Enable RLS
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Grant permissions to anon role (for unauthenticated inserts)
GRANT INSERT ON TABLE public.contact_submissions TO anon;

-- Policy for anonymous inserts
CREATE POLICY "Allow public inserts"
ON public.contact_submissions
FOR INSERT
TO anon
WITH CHECK (true);

-- Policy for authenticated users to see submissions (optional, good for admin)
CREATE POLICY "Allow authenticated read"
ON public.contact_submissions
FOR SELECT
TO authenticated
USING (true);
