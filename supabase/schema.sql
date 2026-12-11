-- ПОКУПАЙ.BY — Supabase schema for GitHub Pages frontend
create extension if not exists pgcrypto;

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references auth.users(id) on delete set null,
  title text not null check (char_length(title) between 4 and 100),
  category text not null,
  subcategory text,
  offer_type text not null default 'sale' check (offer_type in ('sale','free','swap','discount','urgent')),
  description text not null check (char_length(description) between 10 and 3000),
  price numeric(12,2),
  price_note text,
  condition text,
  region text not null,
  district text,
  city text not null check (char_length(city) between 2 and 80),
  contact_name text not null check (char_length(contact_name) between 2 and 60),
  phone text not null check (char_length(phone) between 6 and 30),
  photo_url text,
  attributes jsonb not null default '{}'::jsonb,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  created_at timestamptz not null default now()
);

create index if not exists listings_public_created_idx on public.listings(status, created_at desc);
create index if not exists listings_region_city_idx on public.listings(region, district, city);
create index if not exists listings_category_idx on public.listings(category);
alter table public.listings add column if not exists offer_type text not null default 'sale';
alter table public.listings add column if not exists attributes jsonb not null default '{}'::jsonb;
alter table public.listings alter column price type numeric(12,2)
using case when price is null or trim(price::text) = '' then null
else nullif(regexp_replace(price::text, '[^0-9.]', '', 'g'), '')::numeric end;
alter table public.listings drop constraint if exists listings_offer_type_check;
alter table public.listings add constraint listings_offer_type_check check (offer_type in ('sale','free','swap','discount','urgent'));
create index if not exists listings_offer_type_idx on public.listings(offer_type);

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

-- SQL grants are required in addition to RLS policies.
-- Remove earlier table-wide SELECT grants so seller contact details cannot be read via REST.
grant usage on schema public to anon;
revoke select, insert on public.listings from anon;
revoke select (contact_name, phone) on public.listings from anon;
grant select (
  id, title, category, subcategory, offer_type, description, price, price_note,
  condition, region, district, city, photo_url, attributes, status, created_at
) on public.listings to anon;
grant insert (
  title, category, subcategory, offer_type, description, price, price_note,
  condition, region, district, city, contact_name, phone, photo_url, attributes, status
) on public.listings to anon;
grant select, insert on storage.objects to anon;


-- Seller accounts: private access to the owner's own listings.
alter table public.listings add column if not exists seller_id uuid references auth.users(id) on delete set null;
create index if not exists listings_seller_created_idx on public.listings(seller_id,created_at desc) where seller_id is not null;
drop policy if exists "Sellers can read own listings" on public.listings;
drop policy if exists "Authenticated can read published listings" on public.listings;
create policy "Authenticated can read published listings"
on public.listings for select to authenticated
using (status = 'published');

create policy "Sellers can read own listings" on public.listings for select to authenticated using (seller_id=auth.uid());
drop policy if exists "Sellers can create own listings" on public.listings;
create policy "Sellers can create own listings" on public.listings for insert to authenticated with check (seller_id=auth.uid() and status='pending');
drop policy if exists "Sellers can update own listings" on public.listings;
create policy "Sellers can update own listings" on public.listings for update to authenticated using (seller_id=auth.uid()) with check (seller_id=auth.uid() and status='pending');
drop policy if exists "Sellers can delete own listings" on public.listings;
create policy "Sellers can delete own listings" on public.listings for delete to authenticated using (seller_id=auth.uid());
grant usage on schema public to authenticated;
revoke select on public.listings from authenticated;
revoke select (contact_name, phone) on public.listings from authenticated;
grant select (id,title,category,subcategory,offer_type,description,price,price_note,condition,region,district,city,photo_url,attributes,status,created_at,seller_id) on public.listings to authenticated;
grant insert (title,category,subcategory,offer_type,description,price,price_note,condition,region,district,city,contact_name,phone,photo_url,attributes,status,seller_id) on public.listings to authenticated;
grant update (title,category,subcategory,offer_type,description,price,price_note,condition,region,district,city,contact_name,phone,photo_url,attributes,status) on public.listings to authenticated;
grant delete on public.listings to authenticated;


-- Contact reveal: return seller contact only for one published listing after an explicit request.
create or replace function public.get_listing_contact(p_listing_id uuid)
returns table (contact_name text, phone text)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select l.contact_name, l.phone
  from public.listings as l
  where l.id = p_listing_id
    and l.status = 'published'
  limit 1;
$$;
revoke all on function public.get_listing_contact(uuid) from public;
grant execute on function public.get_listing_contact(uuid) to anon, authenticated;
