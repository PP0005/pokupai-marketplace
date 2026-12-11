-- ПОКУПАЙ.BY: расширяемая иерархия населённых пунктов Беларуси.
-- Безопасная подготовка схемы: объявления и их текстовые поля не меняются.
-- Новые типы отделяют города, ПГТ и агрогородки; район может отсутствовать
-- у населённого пункта областного/республиканского подчинения.

alter table public.market_locations
  drop constraint if exists market_locations_location_type_check;

alter table public.market_locations
  add constraint market_locations_location_type_check
  check (location_type in ('country','region','district','village_council','city','urban_settlement','agro_town'));

alter table public.market_locations
  add column if not exists administrative_subordination text,
  add column if not exists settlement_subtype text,
  add column if not exists soato_code text,
  add column if not exists official_name_be text,
  add column if not exists catalog_source text,
  add column if not exists source_record_id text,
  add column if not exists is_verified boolean not null default false,
  add column if not exists verified_at timestamptz;

alter table public.market_locations
  drop constraint if exists market_locations_administrative_subordination_check;

alter table public.market_locations
  add constraint market_locations_administrative_subordination_check
  check (
    administrative_subordination is null
    or administrative_subordination in ('republican','regional','district')
  );

alter table public.market_locations
  drop constraint if exists market_locations_settlement_subtype_check;

alter table public.market_locations
  add constraint market_locations_settlement_subtype_check
  check (
    settlement_subtype is null
    or (location_type='urban_settlement' and settlement_subtype in ('urban','resort','working'))
  );

create unique index if not exists market_locations_soato_code_uidx
  on public.market_locations(soato_code)
  where soato_code is not null;

-- Единый корень позволяет корректно хранить столицу вне областей.
insert into public.market_locations (code,name,location_type,parent_code,sort_order,is_active)
values ('BY','Беларусь','country',null,0,true)
on conflict (code) do update
set name=excluded.name, location_type='country', is_active=true;

-- Области становятся дочерними элементами страны.
update public.market_locations
set parent_code='BY'
where location_type='region'
  and parent_code is null;

-- Минск — город республиканского подчинения, а не искусственный район.
update public.market_locations
set parent_code='BY',
    administrative_subordination='republican',
    is_active=true
where code='BY-MI-MINSK';

-- Города областного подчинения являются узлами базового уровня рядом с районами.
-- Они не должны искусственно вкладываться в район, даже если являются его центрами.
update public.market_locations as city
set parent_code=mapping.region_code,
    administrative_subordination='regional',
    is_active=true
from (values
  ('BY-BR-BREST','BY-BR'),
  ('BY-BR-BARANOVICHI','BY-BR'),
  ('BY-BR-PINSK','BY-BR'),
  ('BY-VI-VITEBSK','BY-VI'),
  ('BY-VI-NOVOPOLOTSK','BY-VI'),
  ('BY-HO-GOMEL','BY-HO'),
  ('BY-HR-GRODNO','BY-HR'),
  ('BY-MO-MOGILEV','BY-MO'),
  ('BY-MO-BOBRUISK','BY-MO'),
  ('BY-MI-ZHODINO','BY-MI')
) as mapping(city_code,region_code)
where city.code=mapping.city_code
  and city.location_type='city';

-- Старый технический узел Жодино оставляем для ссылочной совместимости, но отключаем.
-- BY-MI-MINSK-D — настоящий Минский район; его не отключаем.
update public.market_locations
set is_active=false
where code='BY-MI-ZHODINO-D';

create index if not exists market_locations_parent_active_idx
  on public.market_locations(parent_code,is_active,sort_order);

create index if not exists market_locations_settlement_type_idx
  on public.market_locations(location_type,is_active,sort_order);

create index if not exists market_locations_council_parent_idx
  on public.market_locations(parent_code,is_active)
  where location_type='village_council';

create index if not exists market_locations_verified_idx
  on public.market_locations(is_verified,location_type)
  where is_active=true;

-- Контрольная выборка: после миграции проверить типы и иерархию.
select location_type,count(*) as rows
from public.market_locations
where is_active=true
group by location_type
order by location_type;

select code,name,location_type,parent_code,administrative_subordination,is_verified
from public.market_locations
where code in ('BY','BY-MI','BY-MI-MINSK','BY-MI-ZHODINO','BY-MI-MINSK-D','BY-MI-ZHODINO-D')
order by code;
