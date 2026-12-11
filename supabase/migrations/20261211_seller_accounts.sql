-- ПОКУПАЙ: аккаунты продавцов и управление собственными объявлениями.
-- Безопасное расширение: существующие объявления остаются гостевыми (seller_id IS NULL).
alter table public.listings
  add column if not exists seller_id uuid references auth.users(id) on delete set null;

create index if not exists listings_seller_created_idx
  on public.listings(seller_id, created_at desc)
  where seller_id is not null;

alter table public.listings enable row level security;

drop policy if exists "Sellers can read own listings" on public.listings;
drop policy if exists "Authenticated can read published listings" on public.listings;
create policy "Authenticated can read published listings"
on public.listings for select to authenticated
using (status = 'published');

create policy "Sellers can read own listings"
on public.listings for select to authenticated
using (seller_id = auth.uid());

drop policy if exists "Sellers can create own listings" on public.listings;
create policy "Sellers can create own listings"
on public.listings for insert to authenticated
with check (seller_id = auth.uid() and status = 'pending');

drop policy if exists "Sellers can update own listings" on public.listings;
create policy "Sellers can update own listings"
on public.listings for update to authenticated
using (seller_id = auth.uid())
with check (seller_id = auth.uid() and status = 'pending');

drop policy if exists "Sellers can delete own listings" on public.listings;
create policy "Sellers can delete own listings"
on public.listings for delete to authenticated
using (seller_id = auth.uid());

grant usage on schema public to authenticated;
revoke select on public.listings from authenticated;
revoke select (contact_name, phone) on public.listings from authenticated;
grant select (
  id, title, category, subcategory, offer_type, description, price, price_note,
  condition, region, district, city, photo_url, attributes, status, created_at, seller_id
) on public.listings to authenticated;

grant insert (
  title, category, subcategory, offer_type, description, price, price_note,
  condition, region, district, city, contact_name, phone, photo_url, attributes,
  status, seller_id
) on public.listings to authenticated;

grant update (
  title, category, subcategory, offer_type, description, price, price_note,
  condition, region, district, city, contact_name, phone, photo_url, attributes,
  status
) on public.listings to authenticated;

grant delete on public.listings to authenticated;
