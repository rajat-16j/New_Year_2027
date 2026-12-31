/*
# Create countdown_settings and media tables (single-tenant, no auth)

1. Plain-English explanation
   This is a personal New Year wishes website for one special person.
   There are no accounts and no sign-in. Two things need to be saved:
   - The countdown target date/time that the site owner sets manually
     (so the countdown hits exactly midnight and triggers the celebration).
   - The photos and videos shown in the galleries. Media files themselves
     live in Supabase Storage; the table stores the URL and metadata.

2. New Tables
   - `countdown_settings`
     - `id` (integer, primary key, always exactly one row with id = 1)
     - `target_at` (timestamptz, the moment to wish Happy New Year)
     - `partner_name` (text, the girl's name shown on the site)
     - `signature` (text, the sender's name in the letter)
     - `celebrated_at` (timestamptz, null until the celebration fires once)
     - `updated_at` (timestamptz, auto-updated on change)
   - `media`
     - `id` (uuid, primary key)
     - `kind` (text, either 'photo' or 'video')
     - `title` (text, optional caption)
     - `url` (text, public URL of the file or external image)
     - `sort_order` (integer, for ordering in the gallery)
     - `created_at` (timestamptz)

3. Security
   - RLS enabled on both tables.
   - This is intentionally a public, shared single-tenant site with no
     sign-in, so policies target anon + authenticated. Anyone with the
     link can read the settings and media and can set the countdown or
     add/remove photos (this is by design for this personal gift site).
   - Grants to anon + authenticated for all CRUD on both tables.

4. Important notes
   - `countdown_settings` seeds exactly one row (id = 1) targeting the
     next Jan 1 midnight in the site's timezone.
*/

CREATE TABLE IF NOT EXISTS countdown_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  target_at timestamptz NOT NULL,
  partner_name text NOT NULL DEFAULT 'Beautiful',
  signature text NOT NULL DEFAULT 'Yours, forever',
  celebrated_at timestamptz,
  updated_at timestamptz NOT NULL DEFAULT now()
);

INSERT INTO countdown_settings (id, target_at)
VALUES (1, '2027-01-01T00:00:00Z')
ON CONFLICT (id) DO NOTHING;

CREATE TABLE IF NOT EXISTS media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('photo', 'video')),
  title text NOT NULL DEFAULT '',
  url text NOT NULL,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE countdown_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE media ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON countdown_settings TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON media TO anon, authenticated;

DROP POLICY IF EXISTS "Public read settings" ON countdown_settings;
CREATE POLICY "Public read settings" ON countdown_settings
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public update settings" ON countdown_settings;
CREATE POLICY "Public update settings" ON countdown_settings
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read media" ON media;
CREATE POLICY "Public read media" ON media
FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public insert media" ON media;
CREATE POLICY "Public insert media" ON media
FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Public update media" ON media;
CREATE POLICY "Public update media" ON media
FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public delete media" ON media;
CREATE POLICY "Public delete media" ON media
FOR DELETE TO anon, authenticated USING (true);