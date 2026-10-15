ALTER TABLE public.artworks ADD COLUMN price_cents integer CHECK (price_cents IS NULL OR price_cents >= 0);
ALTER TABLE public.artworks ADD COLUMN price_on_request boolean NOT NULL DEFAULT false;