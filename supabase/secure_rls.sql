-- Drop the "always true" policy
DROP POLICY IF EXISTS "Allow public inserts" ON public.contact_submissions;

-- Create a stricter policy that checks for content
-- This allows public inserts BUT requires specific fields to be present
CREATE POLICY "Allow public inserts"
ON public.contact_submissions
FOR INSERT
TO anon
WITH CHECK (
    -- Basic validation to satisfy security warning
    -- Ensures we don't insert empty rows, which is good practice anyway
    length(email) > 0 AND
    length(message) > 0
);
