CREATE TABLE public.exhibition_calls (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 name text NOT NULL,
 description text NOT NULL DEFAULT '',
 image_path text NOT NULL DEFAULT '',
 submission_deadline timestamptz NOT NULL,
 starts_at timestamptz NOT NULL,
 is_published boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.exhibition_calls TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.exhibition_calls TO authenticated;
GRANT ALL ON public.exhibition_calls TO service_role;
ALTER TABLE public.exhibition_calls ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads published calls" ON public.exhibition_calls FOR SELECT TO anon, authenticated USING (is_published);
CREATE POLICY "Admins manage calls" ON public.exhibition_calls FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
ALTER TABLE public.submissions ADD COLUMN exhibition_call_id uuid REFERENCES public.exhibition_calls(id);
CREATE POLICY "Public reads published call images" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'artworks' AND EXISTS (SELECT 1 FROM public.exhibition_calls c WHERE c.image_path = name AND c.is_published));
CREATE POLICY "Admin uploads call images" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'artworks' AND (storage.foldername(name))[1] = 'exhibition-calls' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admin manages call images" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'artworks' AND (storage.foldername(name))[1] = 'exhibition-calls' AND public.has_role(auth.uid(), 'admin'));
INSERT INTO public.exhibition_calls (id, name, description, submission_deadline, starts_at, is_published) VALUES
('aefef491-5c37-4d02-93dd-c082f99aa001', 'Contemporary Abstraction', 'Give art lovers something they haven’t seen before. Share your abstract work with our jury for the opportunity to join an exhibition of emerging and established artists, and connect with collectors who value an original point of view.', '2026-11-30T23:59:59Z', '2026-12-01T00:00:00Z', true),
('aefef491-5c37-4d02-93dd-c082f99aa002', 'Contemporary Figurative', 'Explore the human figure in contemporary art. From intimate portraits to expressive scenes of everyday life, we invite paintings, drawings, sculpture and mixed-media work that offer a fresh perspective on the people around us. Selected artists will join our juried International Art Showcase exhibition and connect directly with art lovers and collectors.', '2026-12-14T23:59:59Z', '2026-12-15T00:00:00Z', true);