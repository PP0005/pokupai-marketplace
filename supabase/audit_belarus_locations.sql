-- ПОКУПАЙ.BY: безопасная диагностика справочника географии.
-- Только SELECT: этот файл НЕ меняет данные и подходит для запуска в Supabase SQL Editor.
-- Проверяет структуру Область -> Район -> Населённый пункт и выявляет ошибки текущих миграций.

-- 1. Количество активных записей по типам.
select location_type, count(*) as active_rows
from public.market_locations
where is_active = true
group by location_type
order by location_type;

-- 2. Количество районов по каждой области.
select
  region.name as region,
  count(district.code) as districts
from public.market_locations region
left join public.market_locations district
  on district.parent_code = region.code
 and district.location_type = 'district'
 and district.is_active = true
where region.location_type = 'region'
  and region.is_active = true
group by region.code, region.name, region.sort_order
order by region.sort_order, region.name;

-- 3. Районы, у которых родитель не является активной областью.
select district.code, district.name, district.parent_code
from public.market_locations district
left join public.market_locations region
  on region.code = district.parent_code
 and region.location_type = 'region'
 and region.is_active = true
where district.location_type = 'district'
  and district.is_active = true
  and region.code is null
order by district.name;

-- 4. Населённые пункты, у которых родитель не является активным районом.
select settlement.code, settlement.name, settlement.parent_code
from public.market_locations settlement
left join public.market_locations district
  on district.code = settlement.parent_code
 and district.location_type = 'district'
 and district.is_active = true
where settlement.location_type = 'city'
  and settlement.is_active = true
  and district.code is null
order by settlement.name;

-- 5. Повторяющиеся названия в пределах одного района.
select parent_code, lower(trim(name)) as normalized_name, count(*) as duplicates,
       array_agg(code order by code) as codes
from public.market_locations
where location_type = 'city'
  and is_active = true
group by parent_code, lower(trim(name))
having count(*) > 1
order by duplicates desc, normalized_name;

-- 6. Подозрительные записи: административные города, заведённые как районы.
-- Результат нужно проверить вручную: Минск и Жодино не являются районами.
select code, name, parent_code
from public.market_locations
where location_type = 'district'
  and is_active = true
  and code in ('BY-MI-MINSK-D', 'BY-MI-ZHODINO-D');

-- 7. Все населённые пункты с их районом и областью — для выборочной проверки.
select
  region.name as region,
  district.name as district,
  settlement.name as settlement,
  settlement.code
from public.market_locations settlement
join public.market_locations district
  on district.code = settlement.parent_code
 and district.location_type = 'district'
join public.market_locations region
  on region.code = district.parent_code
 and region.location_type = 'region'
where settlement.location_type = 'city'
  and settlement.is_active = true
order by region.sort_order, district.name, settlement.name;
