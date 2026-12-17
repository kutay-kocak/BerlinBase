-- CityBase Centralized Anonymous City Voting Schema (Supabase Free Tier)
-- Paste and run this once inside: Supabase Dashboard -> SQL Editor -> New Query

CREATE TABLE IF NOT EXISTS public.city_votes (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  city_id TEXT NOT NULL CHECK (char_length(city_id) BETWEEN 2 AND 40),
  city_name TEXT NOT NULL CHECK (char_length(city_name) BETWEEN 2 AND 80),
  brand_name TEXT NOT NULL CHECK (char_length(brand_name) BETWEEN 2 AND 80),
  country TEXT NOT NULL CHECK (char_length(country) BETWEEN 2 AND 80),
  region TEXT NOT NULL DEFAULT 'Europe',
  source TEXT NOT NULL DEFAULT 'web' CHECK (source IN ('web', 'android_app', 'ios_app')),
  voted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for fast demand grouping by city
CREATE INDEX IF NOT EXISTS idx_city_votes_city_id ON public.city_votes (city_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.city_votes ENABLE ROW LEVEL SECURITY;

-- Ensure anon role has explicit schema & insert privileges regardless of project default Data Access toggles
GRANT USAGE ON SCHEMA public TO anon;
GRANT INSERT ON TABLE public.city_votes TO anon;

-- Allow anonymous app/web visitors to INSERT a vote (no read/update/delete of raw rows)
DROP POLICY IF EXISTS "Allow anonymous city vote inserts" ON public.city_votes;
CREATE POLICY "Allow anonymous city vote inserts"
  ON public.city_votes
  FOR INSERT
  TO anon
  WITH CHECK (
    char_length(city_id) BETWEEN 2 AND 40
    AND source IN ('web', 'android_app', 'ios_app')
  );

-- Convenient owner view to check real-time demand ranking in Supabase Table Editor
CREATE OR REPLACE VIEW public.city_vote_totals AS
SELECT
  city_id,
  city_name,
  brand_name,
  country,
  COUNT(*)::INT AS total_votes,
  MAX(voted_at) AS latest_vote_at
FROM public.city_votes
GROUP BY city_id, city_name, brand_name, country
ORDER BY total_votes DESC;
