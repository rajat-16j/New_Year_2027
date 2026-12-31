/*
# Create public media storage bucket and policies

1. Plain-English explanation
   Photos and videos for the galleries are uploaded to Supabase Storage
   in a bucket called "media". The bucket is public-read so anyone with
   the site link can view the photos and play the videos without sign-in.

2. Security
   - Bucket is public for reading.
   - Upload, update, and delete are allowed for anon + authenticated
     because this personal gift site intentionally has no sign-in and
     the owner needs to add memories from any device.

3. Notes
   - Idempotent: the bucket insert is guarded, policies use DROP IF EXISTS.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('media', 'media', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "Public read media files" ON storage.objects;
CREATE POLICY "Public read media files" ON storage.objects
FOR SELECT TO anon, authenticated
USING (bucket_id = 'media');

DROP POLICY IF EXISTS "Public upload media files" ON storage.objects;
CREATE POLICY "Public upload media files" ON storage.objects
FOR INSERT TO anon, authenticated
WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "Public update media files" ON storage.objects;
CREATE POLICY "Public update media files" ON storage.objects
FOR UPDATE TO anon, authenticated
USING (bucket_id = 'media') WITH CHECK (bucket_id = 'media');

DROP POLICY IF EXISTS "Public delete media files" ON storage.objects;
CREATE POLICY "Public delete media files" ON storage.objects
FOR DELETE TO anon, authenticated
USING (bucket_id = 'media');