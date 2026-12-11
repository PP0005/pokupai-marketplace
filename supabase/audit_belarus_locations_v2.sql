-- ПОКУПАЙ.BY: аудит новой иерархии населённых пунктов.
-- Выполнять ПОСЛЕ 20261211_location_hierarchy_v2.sql.
-- Только SELECT: данные не изменяются.

-- 1. Активные записи по типам.
select location_type,count(*) as active_rows
from public.market_locations
where is_active=true
group by location_type
order by location_type;

-- 2. Районы должны быть дочерними элементами областей.
select d.code,d.name,d.parent_code,p.name as parent_name,p.location_type as parent_type
from public.market_locations d
left join public.market_locations p on p.code=d.parent_code
where d.is_active=true
  and d.location_type='district'
  and (p.code is null or p.location_type<>'region' or p.is_active=false)
order by d.name;

-- 2а. Сельсоветы должны быть дочерними элементами районов.
select c.code,c.name,c.parent_code,p.name as parent_name,p.location_type as parent_type
from public.market_locations c
left join public.market_locations p on p.code=c.parent_code
where c.is_active=true
  and c.location_type='village_council'
  and (p.code is null or p.location_type<>'district' or p.is_active=false);

-- 3. Населённые пункты должны находиться под районом, областью или страной.
select s.code,s.name,s.location_type,s.parent_code,p.name as parent_name,p.location_type as parent_type
from public.market_locations s
left join public.market_locations p on p.code=s.parent_code
where s.is_active=true
  and s.location_type in ('city','urban_settlement','agro_town')
  and (
    p.code is null
    or p.is_active=false
    or p.location_type not in ('country','region','district')
  )
order by s.location_type,s.name;

-- 4. Сводка городов, ПГТ и агрогородков.
select location_type,count(*) as active_rows,
       count(*) filter (where is_verified=true) as verified_rows,
       count(*) filter (where is_verified=false) as awaiting_verification
from public.market_locations
where is_active=true
  and location_type in ('city','urban_settlement','agro_town')
group by location_type
order by location_type;

-- 5. Повторяющиеся названия внутри одного родителя и одного типа.
select parent_code,location_type,lower(trim(name)) as normalized_name,
       count(*) as duplicates,array_agg(code order by code) as codes
from public.market_locations
where is_active=true
  and location_type in ('city','urban_settlement','agro_town')
group by parent_code,location_type,lower(trim(name))
having count(*)>1
order by duplicates desc,normalized_name;

-- 6. Административные узлы страны, областей и районов.
select code,name,location_type,parent_code,administrative_subordination,is_verified
from public.market_locations
where is_active=true
  and location_type in ('country','region','district')
order by case location_type when 'country' then 0 when 'region' then 1 else 2 end,
         sort_order,name;

-- 7. Минский район должен оставаться активным; технический узел Жодино — выключенным.
select code,name,location_type,parent_code,is_active
from public.market_locations
where code in ('BY-MI-MINSK-D','BY-MI-ZHODINO-D');

-- 8. Записи без источника/проверки — список для редакционной сверки.
select code,name,location_type,parent_code,soato_code,settlement_subtype,catalog_source,source_record_id
from public.market_locations
where is_active=true
  and location_type in ('city','urban_settlement','agro_town')
  and (is_verified=false or catalog_source is null or verified_at is null)
order by location_type,name;
