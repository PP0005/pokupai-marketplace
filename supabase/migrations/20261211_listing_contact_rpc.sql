-- ПОКУПАЙ: безопасное получение контакта продавца для одного опубликованного объявления.
-- Телефоны и имена не включаются в публичную выдачу объявлений; покупатель запрашивает контакт отдельно.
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
