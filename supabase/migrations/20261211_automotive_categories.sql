-- ПОКУПАЙ.BY: уточнение автомобильного каталога
-- Идемпотентная миграция: безопасно запускать повторно.

update public.market_categories
set
  description = 'Легковые, грузовые и коммерческие автомобили, мотоциклы и спецтехника',
  subcategories = '["Легковые автомобили","Электромобили и гибриды","Мотоциклы и скутеры","Грузовые автомобили","Микроавтобусы","Прицепы и полуприцепы","Спецтехника","Автодома и кемперы","Коммерческий транспорт"]'::jsonb,
  is_active = true
where slug = 'automobiles';

insert into public.market_categories
  (slug, name, description, icon, subcategories, sort_order, is_active)
values
  ('auto-parts',
   'Автозапчасти и аксессуары',
   'Запчасти, шины, диски, автоэлектроника и автомобильные товары',
   '🧰',
   '["Запчасти","Шины и диски","Аксессуары","Автоэлектроника","Масла и жидкости"]'::jsonb,
   19,
   true)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  icon = excluded.icon,
  subcategories = excluded.subcategories,
  sort_order = excluded.sort_order,
  is_active = true;

-- Контроль результата
select slug, name, subcategories
from public.market_categories
where slug in ('automobiles', 'auto-parts')
order by sort_order;
