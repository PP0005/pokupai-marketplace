-- ПОКУПАЙ.BY — Supabase schema for GitHub Pages frontend
create extension if not exists pgcrypto;

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 4 and 100),
  category text not null,
  subcategory text,
  description text not null check (char_length(description) between 10 and 3000),
  price numeric(12,2),
  price_note text,
  condition text,
  region text not null,
  district text,
  city text not null,
  contact_name text not null,
  phone text not null,
  photo_url text,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

create index if not exists listings_public_created_idx on public.listings(status, created_at desc);
create index if not exists listings_region_city_idx on public.listings(region, district, city);
create index if not exists listings_category_idx on public.listings(category);

alter table public.listings enable row level security;

drop policy if exists "Public can read published listings" on public.listings;
create policy "Public can read published listings"
on public.listings for select to anon
using (status = 'published');

drop policy if exists "Visitors can submit pending listings" on public.listings;
create policy "Visitors can submit pending listings"
on public.listings for insert to anon
with check (status = 'pending');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-photos','listing-photos',true,4194304,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true,file_size_limit=4194304,allowed_mime_types=array['image/jpeg','image/png','image/webp'];

drop policy if exists "Public can view listing photos" on storage.objects;
create policy "Public can view listing photos"
on storage.objects for select to anon
using (bucket_id = 'listing-photos');

drop policy if exists "Visitors can upload listing photos" on storage.objects;
create policy "Visitors can upload listing photos"
on storage.objects for insert to anon
with check (bucket_id = 'listing-photos' and (storage.foldername(name))[1] = 'pending');
