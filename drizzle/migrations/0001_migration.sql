create policy "owner uploads artwork" on storage.objects for insert to authenticated
  with check (bucket_id = 'artworks' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "owner reads own artwork" on storage.objects for select to authenticated
  using (bucket_id = 'artworks' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "admin reads artwork" on storage.objects for select to authenticated
  using (bucket_id = 'artworks' and public.has_role(auth.uid(),'admin'));
create policy "public reads accepted artwork" on storage.objects for select to anon, authenticated
  using (bucket_id = 'artworks' and exists (select 1 from public.artworks a where a.image_path = storage.objects.name and a.accepted));

create or replace function public.recalc_submission_price()
returns trigger language plpgsql security definer set search_path = public as $$
declare sid uuid; n int;
begin
  sid := coalesce(new.submission_id, old.submission_id);
  select count(*) into n from public.artworks where submission_id = sid;
  update public.submissions set image_count = n, amount_cents = public.submission_price_cents(n) where id = sid;
  return null;
end $$;
create trigger artworks_recalc after insert or delete on public.artworks
for each row execute function public.recalc_submission_price();

create or replace function public.guard_submission_insert()
returns trigger language plpgsql as $$
begin
  new.image_count := 0; new.amount_cents := 0; new.payment_status := 'pending'; new.paid_at := null;
  return new;
end $$;
create trigger submissions_guard before insert on public.submissions
for each row execute function public.guard_submission_insert();

create policy "owner inserts art only into own sub" on public.artworks as restrictive for insert to authenticated
  with check (exists (select 1 from public.submissions s where s.id = submission_id and s.user_id = auth.uid() and s.payment_status = 'pending'));