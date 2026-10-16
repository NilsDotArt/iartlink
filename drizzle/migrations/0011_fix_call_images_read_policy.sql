DROP POLICY "Public reads published call images" ON storage.objects;
CREATE POLICY "Public reads published call images" ON storage.objects
FOR SELECT
USING (
  bucket_id = 'artworks'
  AND EXISTS (
    SELECT 1
    FROM public.exhibition_calls c
    WHERE c.image_path = name
      AND c.is_published
  )
);