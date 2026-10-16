-- Entry fee: $20 covers up to 4 images; each additional image is $5.
create or replace function public.submission_price_cents(n int)
returns int language sql immutable as $$ select 2000 + greatest(0, n - 4) * 500 $$;
