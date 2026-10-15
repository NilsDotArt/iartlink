ALTER TABLE public.artist_profiles ADD COLUMN portrait_path text NOT NULL DEFAULT '';
CREATE POLICY "public reads approved portraits" ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'artworks' AND EXISTS (SELECT 1 FROM public.artist_profiles p WHERE p.portrait_path = objects.name AND p.status = 'approved'));