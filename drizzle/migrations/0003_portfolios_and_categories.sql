alter table public.artworks
  add column medium_category text not null default '',
  add column subject text not null default '',
  add column style text not null default '',
  add column size_class text not null default '',
  add column orientation text not null default '';

create table public.artist_profiles (
  user_id uuid primary key,
  display_name text not null,
  statement text not null default '',
  biography text not null default '',
  location text not null default '',
  website text not null default '',
  contact_email text not null default '',
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
grant select on public.artist_profiles to anon;
grant select, insert, update, delete on public.artist_profiles to authenticated;
grant all on public.artist_profiles to service_role;
alter table public.artist_profiles enable row level security;
create policy "public sees approved artists" on public.artist_profiles for select to anon, authenticated using (status = 'approved');
create policy "owner sees own profile" on public.artist_profiles for select to authenticated using (user_id = auth.uid());
create policy "admin sees profiles" on public.artist_profiles for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "owner creates profile" on public.artist_profiles for insert to authenticated with check (user_id = auth.uid() and status = 'pending');
create policy "owner updates profile" on public.artist_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "admin updates profiles" on public.artist_profiles for update to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

create or replace function public.guard_profile_status()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not public.has_role(auth.uid(),'admin') then
    new.status := old.status;
  end if;
  return new;
end $$;
create trigger guard_profile_status before update on public.artist_profiles
  for each row execute function public.guard_profile_status();

create table public.portfolio_works (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.artist_profiles(user_id) on delete cascade,
  title text not null,
  year integer,
  media text not null default '',
  dimensions text not null default '',
  price_cents integer,
  price_on_request boolean not null default false,
  medium_category text not null default '',
  subject text not null default '',
  style text not null default '',
  size_class text not null default '',
  orientation text not null default '',
  image_path text not null,
  created_at timestamptz not null default now()
);
grant select on public.portfolio_works to anon;
grant select, insert, update, delete on public.portfolio_works to authenticated;
grant all on public.portfolio_works to service_role;
alter table public.portfolio_works enable row level security;
create policy "public sees approved works" on public.portfolio_works for select to anon, authenticated
  using (exists (select 1 from public.artist_profiles p where p.user_id = portfolio_works.user_id and p.status = 'approved'));
create policy "owner sees own works" on public.portfolio_works for select to authenticated using (user_id = auth.uid());
create policy "admin sees works" on public.portfolio_works for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "owner adds works" on public.portfolio_works for insert to authenticated with check (user_id = auth.uid());
create policy "owner edits works" on public.portfolio_works for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "owner deletes works" on public.portfolio_works for delete to authenticated using (user_id = auth.uid());
create policy "admin deletes works" on public.portfolio_works for delete to authenticated using (public.has_role(auth.uid(),'admin'));

create policy "public reads approved portfolio art" on storage.objects for select to anon, authenticated
  using (bucket_id = 'artworks' and exists (
    select 1 from public.portfolio_works w join public.artist_profiles p on p.user_id = w.user_id
    where w.image_path = storage.objects.name and p.status = 'approved'));
create policy "owner deletes own artwork file" on storage.objects for delete to authenticated
  using (bucket_id = 'artworks' and (storage.foldername(name))[1] = auth.uid()::text);