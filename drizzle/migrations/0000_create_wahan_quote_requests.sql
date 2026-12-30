CREATE TABLE public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  company text NOT NULL,
  email text,
  phone text,
  service_type text NOT NULL,
  origin text NOT NULL,
  destination text NOT NULL,
  cargo_weight text NOT NULL,
  notes text NOT NULL DEFAULT ''
);
GRANT ALL ON public.quote_requests TO service_role;
ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;
CREATE INDEX quote_requests_created_at_idx ON public.quote_requests (created_at DESC);