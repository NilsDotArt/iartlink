create type public.app_role as enum ('admin','user');
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role app_role not null,
  unique(user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.user_roles where user_id=_user_id and role=_role)
$$;

-- first user to sign up becomes admin
create or replace function public.handle_new_user_role()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.user_roles where role='admin') then
    insert into public.user_roles(user_id, role) values (new.id, 'admin');
  end if;
  return new;
end $$;
create trigger on_auth_user_created_role after insert on auth.users
for each row execute function public.handle_new_user_role();

create table public.submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  artist_name text not null,
  artist_statement text not null default '',
  biography text not null default '',
  image_count int not null default 0,
  amount_cents int not null default 0,
  payment_status text not null default 'pending',
  paid_at timestamptz,
  created_at timestamptz not null default now()
);
grant select, insert, update, delete on public.submissions to authenticated;
grant select on public.submissions to anon;
grant all on public.submissions to service_role;
alter table public.submissions enable row level security;

create table public.artworks (
  id uuid primary key default gen_random_uuid(),
  submission_id uuid not null references public.submissions(id) on delete cascade,
  user_id uuid not null,
  title text not null,
  year int,
  media text not null default '',
  dimensions text not null default '',
  image_path text not null,
  accepted boolean not null default false,
  placement int check (placement in (1,2,3)),
  created_at timestamptz not null default now()
);
create unique index artworks_placement_unique on public.artworks(placement) where placement is not null;
grant select, insert, update, delete on public.artworks to authenticated;
grant select on public.artworks to anon;
grant all on public.artworks to service_role;
alter table public.artworks enable row level security;

-- artworks policies
create policy "public sees accepted" on public.artworks for select to anon, authenticated using (accepted = true);
create policy "owner sees own" on public.artworks for select to authenticated using (user_id = auth.uid());
create policy "admin sees all" on public.artworks for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "owner inserts" on public.artworks for insert to authenticated with check (user_id = auth.uid() and accepted = false and placement is null);
create policy "admin updates" on public.artworks for update to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "admin deletes" on public.artworks for delete to authenticated using (public.has_role(auth.uid(),'admin'));

-- submissions policies
create policy "public sees accepted artists" on public.submissions for select to anon, authenticated
  using (exists (select 1 from public.artworks a where a.submission_id = submissions.id and a.accepted));
create policy "owner sees own sub" on public.submissions for select to authenticated using (user_id = auth.uid());
create policy "admin sees all subs" on public.submissions for select to authenticated using (public.has_role(auth.uid(),'admin'));
create policy "owner inserts sub" on public.submissions for insert to authenticated with check (user_id = auth.uid() and payment_status = 'pending' and paid_at is null);
create policy "admin updates sub" on public.submissions for update to authenticated using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));
create policy "admin deletes sub" on public.submissions for delete to authenticated using (public.has_role(auth.uid(),'admin'));

-- price enforced server-side
create or replace function public.submission_price_cents(n int)
returns int language sql immutable as $$ select 2000 + greatest(0, n - 3) * 500 $$;