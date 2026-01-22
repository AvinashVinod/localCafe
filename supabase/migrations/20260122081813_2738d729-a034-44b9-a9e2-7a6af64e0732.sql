-- Lead capture: inquiries and newsletter subscribers

CREATE TABLE IF NOT EXISTS public.inquiries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  business_name TEXT,
  city TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Anyone can submit an inquiry (public website lead form)
CREATE POLICY "Anyone can submit inquiries"
ON public.inquiries
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- No direct read/update/delete from the client
CREATE POLICY "No direct read of inquiries"
ON public.inquiries
FOR SELECT
TO anon, authenticated
USING (false);

CREATE POLICY "No direct update of inquiries"
ON public.inquiries
FOR UPDATE
TO anon, authenticated
USING (false);

CREATE POLICY "No direct delete of inquiries"
ON public.inquiries
FOR DELETE
TO anon, authenticated
USING (false);


CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (email)
);

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Anyone can subscribe
CREATE POLICY "Anyone can subscribe"
ON public.newsletter_subscribers
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- No direct read/update/delete from the client
CREATE POLICY "No direct read of newsletter subscribers"
ON public.newsletter_subscribers
FOR SELECT
TO anon, authenticated
USING (false);

CREATE POLICY "No direct update of newsletter subscribers"
ON public.newsletter_subscribers
FOR UPDATE
TO anon, authenticated
USING (false);

CREATE POLICY "No direct delete of newsletter subscribers"
ON public.newsletter_subscribers
FOR DELETE
TO anon, authenticated
USING (false);
