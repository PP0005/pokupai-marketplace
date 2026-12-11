let categories = [
["Автомобили","Легковые, грузовые и коммерческие автомобили, мотоциклы и спецтехника","🚘","#e8e5df",["Легковые автомобили","Электромобили и гибриды","Мотоциклы и скутеры","Грузовые автомобили","Микроавтобусы","Прицепы и полуприцепы","Спецтехника","Автодома и кемперы","Коммерческий транспорт"]],
["Автозапчасти и аксессуары","Запчасти, шины, диски и автоэлектроника","🛞","#e8e5df",["Запчасти","Шины и диски","Аксессуары","Автоэлектроника","Масла и жидкости"]],
["Электроника","Телефоны, ТВ, компьютеры","🎧","#e3edf0",["Мобильные телефоны","Компьютеры","Ноутбуки","Телевизоры","Аудиотехника","Игровые приставки","Планшеты","Бытовая техника"]],
["Одежда и обувь","Одежда, обувь, сумки","👟","#f1e7e5",["Женская одежда","Мужская одежда","Детская одежда","Обувь для женщин","Обувь для мужчин","Обувь для детей","Сумки и аксессуары","Верхняя одежда","Спортивная одежда","Бельё и домашняя одежда","Аксессуары","Спецодежда"]],
["Недвижимость","Квартиры, дома, участки","🏡","#e6eee5",["Квартиры на продажу","Квартиры в аренду","Комнаты","Дома и коттеджи","Дачи","Земельные участки","Коммерческая недвижимость","Гаражи и парковки"]],
["Мебель","Диваны, шкафы, столы","🛋️","#eee8df",["Диваны и кресла","Кровати и матрасы","Шкафы и гардеробы","Столы и стулья","Кухонная мебель","Детская мебель","Мебель для офиса","Полки и стеллажи","Прихожие","Мебель для ванной","Комплекты мебели"]],
["Детские товары","Игрушки, коляски, одежда","🧸","#f2e9dc",["Коляски","Автокресла","Игрушки","Детская одежда","Детская обувь","Кроватки и мебель","Школьные товары","Товары для кормления","Велосипеды и самокаты","Товары для новорождённых","Детские коляски и переноски"]],
["Инструменты","Строительство и ремонт","🛠️","#e9e9e2",["Электроинструмент","Ручной инструмент","Строительное оборудование","Сантехника","Электрика","Отделочные материалы","Измерительные приборы","Сварочное оборудование","Крепёж и метизы","Лестницы и стремянки","Средства защиты"]],
["Сад и огород","Дача, растения, техника","🪴","#e3eee2",["Садовая техника","Растения и саженцы","Семена и рассада","Теплицы и парники","Садовая мебель","Инвентарь для огорода","Удобрения и грунты","Полив и насосы","Мангал и барбекю","Товары для дачи"]],
["Животные","Питомцы и товары для них","🐾","#f1e8dc",["Собаки","Кошки","Птицы","Аквариумистика","Грызуны и кролики","Сельскохозяйственные животные","Корма","Аксессуары и уход","Ветеринарные товары","Отдам даром"]],
["Спорт и отдых","Велосипеды, спортинвентарь","🚲","#e4ebf0",["Велосипеды","Самокаты","Фитнес и тренажёры","Туризм и кемпинг","Зимний спорт","Рыбалка","Охота","Спортивная одежда и обувь","Командные виды спорта","Ролики и скейтборды"]],
["Украшения","Часы, золото, аксессуары","💍","#f0e8ed",["Ювелирные украшения","Часы","Бижутерия","Серебро","Аксессуары"]],
["Музыка","Инструменты и оборудование","🎸","#e9e5f0",["Гитары","Клавишные","Ударные","Студийное оборудование","Акустика","Музыкальные аксессуары"]],
["Книги","Книги, учебники, журналы","📚","#eee9df",["Художественная литература","Учебники","Детские книги","Научная литература","Журналы","Комиксы"]],
["Коллекционирование","Антиквариат, монеты, редкости","🏺","#eee6dc",["Монеты","Марки","Антиквариат","Модели и миниатюры","Открытки","Значки и медали"]],
["Путешествия","Туристические товары и отдых","🎒","#e2eceb",["Чемоданы","Рюкзаки","Палатки","Туристическое снаряжение","Аксессуары для путешествий"]],
["Фото и видео","Камеры, объективы, аксессуары","📷","#e8e8ed",["Фотоаппараты","Объективы","Видеокамеры","Освещение","Штативы","Аксессуары"]],
["Услуги","Ремонт, мастера, перевозки","🧰","#e8ece3",["Ремонт квартир","Ремонт техники","Перевозки","Красота и здоровье","Обучение","Уборка","Компьютерная помощь"]],
["Работа","Вакансии и поиск сотрудников","💼","#e9e8e2",["Вакансии","Работа без опыта","Подработка","Удалённая работа","Работа за границей","Резюме"]]
];

const grid=document.querySelector("#categoryGrid");
const extra=document.querySelector("#allCategories");
const categoryView=document.querySelector("#categoryView");
const toast=document.querySelector("#toast");
const marketCatalogConfig=window.POKUPAI_CONFIG||{};
let marketLocations=[];
let marketRegions=[];
let marketDistricts=[];
let marketCities=[];
const regionalCityCodes=new Set(["BY-BR-BREST","BY-BR-BARANOVICHI","BY-BR-PINSK","BY-VI-VITEBSK","BY-VI-NOVOPOLOTSK","BY-HO-GOMEL","BY-HR-GRODNO","BY-MO-MOGILEV","BY-MO-BOBRUISK","BY-MI-ZHODINO","BY-MI-MINSK"]);
const DEFAULT_VEHICLE_MAKES=[
  ["audi","Audi"],["aito","AITO"],["aiways","Aiways"],["baic","BAIC"],["baojun","Baojun"],["bestune","Bestune"],["bmw","BMW"],["byd","BYD"],["changan","Changan"],["chery","Chery"],["dongfeng","Dongfeng"],["exeed","Exeed"],["faw","FAW"],["gac","GAC"],["geely","Geely"],["great-wall","Great Wall"],["haval","Haval"],["hongqi","Hongqi"],["jac","JAC"],["jetour","Jetour"],["leapmotor","Leapmotor"],["li-auto","Li Auto"],["lynk-co","Lynk & Co"],["maxus","Maxus"],["nio","NIO"],["omoda","Omoda"],["seres","Seres"],["tank","Tank"],["voyah","Voyah"],["wuling","Wuling"],["xpeng","XPeng"],["zeekr","Zeekr"],["chevrolet","Chevrolet"],["citroen","Citroën"],["daewoo","Daewoo"],["dacia","Dacia"],["dodge","Dodge"],["fiat","Fiat"],["ford","Ford"],["geely","Geely"],["great-wall","Great Wall"],["haval","Haval"],["honda","Honda"],["hyundai","Hyundai"],["infiniti","Infiniti"],["isuzu","Isuzu"],["jaguar","Jaguar"],["jeep","Jeep"],["kia","Kia"],["lada","LADA (ВАЗ)"],["land-rover","Land Rover"],["lexus","Lexus"],["mazda","Mazda"],["mercedes-benz","Mercedes-Benz"],["mitsubishi","Mitsubishi"],["nissan","Nissan"],["opel","Opel"],["peugeot","Peugeot"],["porsche","Porsche"],["renault","Renault"],["rover","Rover"],["seat","SEAT"],["skoda","Škoda"],["subaru","Subaru"],["suzuki","Suzuki"],["tesla","Tesla"],["toyota","Toyota"],["volkswagen","Volkswagen"],["volvo","Volvo"],["газ","ГАЗ"],["заз","ЗАЗ"],["зил","ЗИЛ"],["камаз","КАМАЗ"],["маз","МАЗ"],["москвич","Москвич"],["уаз","УАЗ"],["мото-другие","Другие марки"]
].map(([slug,name],sort_order)=>({slug,name,sort_order}));
const DEFAULT_VEHICLE_MODELS=[
  ["audi","A1 A3 A4 A5 A6 A7 A8 Q2 Q3 Q5 Q7 Q8 e-tron"],["bmw","1 серия 2 серия 3 серия 4 серия 5 серия 6 серия 7 серия X1 X2 X3 X4 X5 X6 X7 Z4"],["aito","M5 M7 M9"],["aiways","U5 U6"],["baic","BJ40 X35 X55 X7"],["baojun","510 530 KiWi Yep"],["bestune","B70 T55 T77 T90"],["byd","Atto 3 Dolphin Han Qin Seal Song Tang Yuan"],["changan","Alsvin CS35 CS55 CS75 CS85 CS95 UNI-K UNI-T"],["chery","Arrizo 5 Arrizo 8 Tiggo 4 Tiggo 7 Tiggo 8"],["dongfeng","580 Aeolus Box Huge Mage Rich 6"],["exeed","LX TXL RX VX"],["faw","Besturn B30 B50 T55 T77"],["gac","GS3 GS4 GS5 GS8 Emkoo Empow Aion"],["geely","Atlas Coolray Emgrand Geometry Monjaro Okavango Tugella"],["great-wall","Hover Poer Wingle"],["haval","Dargo F7 F7x H2 H6 Jolion M6"],["hongqi","E-HS9 H5 H9 HS3 HS5 HS7"],["jac","J7 JS3 JS4 JS6 T6 T8"],["jetour","Dashing X70 X90 T2"],["leapmotor","C10 C11 C16 T03"],["li-auto","L6 L7 L8 L9 Mega"],["lynk-co","01 02 03 05 06 09"],["maxus","D60 D90 G10 T60 T90"],["nio","ET5 ET7 ES6 ES7 ES8 EC6 EC7"],["omoda","C5 C7 E5"],["seres","3 5 7"],["tank","300 400 500 700"],["voyah","Free Dreamer Passion Courage"],["wuling","Air EV Bingo Hongguang Mini EV"],["xpeng","G6 G9 P5 P7 X9"],["zeekr","001 007 009 X 7X"],["chevrolet","Aveo Cruze Captiva Equinox Malibu Orlando Spark Tahoe"],["citroen","C3 C4 C5 Aircross Berlingo Jumpy"],["dacia","Duster Logan Sandero Spring"],["fiat","500 Doblo Ducato Panda Tipo"],["ford","C-Max EcoSport Fiesta Focus Kuga Mondeo Ranger Transit"],["geely","Atlas Coolray Emgrand Geometry Monjaro Okavango Tugella"],["great-wall","Hover Poer Wingle"],["haval","Dargo F7 F7x H2 H6 Jolion M6"],["honda","Accord Civic CR-V HR-V Jazz Pilot"],["hyundai","Accent Creta Elantra i30 Santa Fe Solaris Tucson"],["infiniti","FX35 FX37 Q50 QX50 QX60 QX70"],["jaguar","E-Pace F-Pace F-Type I-Pace XE XF XJ"],["jeep","Cherokee Compass Grand Cherokee Renegade Wrangler"],["kia","Ceed Cerato K5 Rio Sorento Soul Sportage Stinger"],["lada","Granta Kalina Niva Priora Vesta XRAY"],["land-rover","Defender Discovery Discovery Sport Freelander Range Rover Range Rover Sport"],["lexus","ES GS GX IS LX NX RX UX"],["mazda","2 3 6 CX-3 CX-5 CX-7 CX-9 CX-30 MX-5"],["mercedes-benz","A-Класс B-Класс C-Класс E-Класс S-Класс GLA GLB GLC GLE GLS G-Класс Vito Sprinter"],["mitsubishi","ASX Eclipse Cross L200 Lancer Outlander Pajero"],["nissan","Almera Juke Leaf Murano Qashqai X-Trail Pathfinder Patrol"],["opel","Astra Corsa Crossland Insignia Mokka Zafira"],["peugeot","208 2008 3008 308 408 508 5008 Partner"],["porsche","911 Cayenne Macan Panamera Taycan"],["renault","Arkana Captur Clio Duster Fluence Kadjar Kaptur Logan Megane Sandero"],["skoda","Fabia Karoq Kodiaq Octavia Rapid Roomster Superb Yeti"],["subaru","Forester Impreza Legacy Outback XV"],["suzuki","Grand Vitara Jimny SX4 Swift Vitara"],["tesla","Model 3 Model S Model X Model Y Cybertruck"],["toyota","Auris Avensis Camry Corolla Highlander Land Cruiser Prius RAV4 Yaris"],["volkswagen","Amarok Arteon Caddy Golf Jetta Passat Polo Tiguan Touareg Touran Transporter"],["volvo","C30 S40 S60 S80 S90 V40 V60 V90 XC40 XC60 XC90"],["газ","3302 Газель Соболь"],["камаз","4310 5320 5490 65115"],["маз","4370 5336 5440 5551 6312"],["уаз","469 Буханка Патриот Пикап Хантер"]
].flatMap(([make_slug,names])=>names.split(" ").map((name,sort_order)=>({make_slug,name,sort_order})));
window.POKUPAI_VEHICLE_MAKES=DEFAULT_VEHICLE_MAKES;
let marketVehicleModels=DEFAULT_VEHICLE_MODELS;
let marketElectronicsModels=[];
let marketElectronicsBrands=[];
let marketClothingBrands=[];
let marketClothingSizes=[];
async function readMarketCatalog(table,query){
  if(!marketCatalogConfig.supabaseUrl||!marketCatalogConfig.supabaseAnonKey)return [];
  const url=marketCatalogConfig.supabaseUrl.replace(/\/$/,"")+"/rest/v1/"+table+"?"+query;
  const response=await fetch(url,{headers:{apikey:marketCatalogConfig.supabaseAnonKey,Authorization:"Bearer "+marketCatalogConfig.supabaseAnonKey}});
  if(!response.ok)throw new Error("Не удалось загрузить справочник "+table);
  return response.json();
}
function locationTypeLabel(item){
  return item.location_type==="urban_settlement"?" (ПГТ)":item.location_type==="agro_town"?" (агрогородок)":"";
}
function fillCityOptions(select){
  if(!select)return;
  const current=select.value;
  select.replaceChildren(new Option("Вся Беларусь",""));
  marketCities.forEach(city=>select.add(new Option(city.name+locationTypeLabel(city),city.name)));
  if(current)select.value=current;
}
function fillListingRegionOptions(select){
  if(!select)return;
  const current=select.value;
  select.replaceChildren(new Option("Выберите область или город",""));
  marketRegions.forEach(region=>select.add(new Option(region.name+(region.administrative_subordination==="republican"?" (город республиканского подчинения)":""),region.name)));
  if(current)select.value=current;
}
function fillListingDistrictOptions(select,regionName){
  if(!select)return;
  const current=select.value;
  const region=marketRegions.find(item=>item.name===regionName);
  const rows=region&&region.location_type==="region"?marketDistricts.filter(item=>item.parent_code===region.code):[];
  select.replaceChildren(new Option(regionName?"Выберите район":"Сначала выберите область",""));
  rows.forEach(item=>select.add(new Option(item.name,item.name)));
  select.disabled=!region||!rows.length;
  if(current&&rows.some(item=>item.name===current))select.value=current;
}
function getLocationAncestor(item,type){
  let current=item;
  for(let depth=0;depth<8&&current?.parent_code;depth++){
    current=marketLocations.find(row=>row.code===current.parent_code);
    if(current?.location_type===type)return current;
  }
  return null;
}
function fillListingCityOptions(select,regionName,districtName=""){
  if(!select)return;
  const current=select.value;
  const region=marketRegions.find(item=>item.name===regionName);
  const district=marketDistricts.find(item=>item.name===districtName&&item.parent_code===region?.code);
  let rows=[];
  if(region?.administrative_subordination==="republican")rows=[region];
  else if(region&&district)rows=marketCities.filter(item=>!regionalCityCodes.has(item.code)&&getLocationAncestor(item,"district")?.code===district.code);
  else if(region)rows=marketCities.filter(item=>item.parent_code===region.code||(regionalCityCodes.has(item.code)&&getLocationAncestor(item,"region")?.code===region.code));
  select.replaceChildren(new Option(!region?"Сначала выберите область или город":districtName?"Выберите населённый пункт":"Выберите населённый пункт (район можно не выбирать)",""));
  rows.forEach(city=>select.add(new Option(city.name+locationTypeLabel(city),city.name)));
  select.disabled=!region||!rows.length;
  if(current&&rows.some(item=>item.name===current))select.value=current;
}
function refreshListingLocationOptions(){
  const region=document.querySelector("#listingRegion");
  const district=document.querySelector("#listingDistrict");
  fillListingDistrictOptions(district,region?.value||"");
  fillListingCityOptions(document.querySelector("#listingCity"),region?.value||"",district?.value||"");
}
async function loadMarketCatalogs(){
  try{
    const [categoryRows,locationRows,makeRows,modelRows,electronicsBrandRows,electronicsModelRows,clothingBrandRows,clothingSizeRows]=await Promise.all([
      readMarketCatalog("market_categories","select=slug,name,description,icon,subcategories,sort_order&is_active=eq.true&order=sort_order.asc"),
      readMarketCatalog("market_locations","select=code,name,location_type,parent_code,sort_order,administrative_subordination,is_verified&is_active=eq.true&order=name.asc").catch(error=>{console.warn("Новая схема географии пока не применена; используем совместимый набор:",error);return readMarketCatalog("market_locations","select=code,name,location_type,parent_code,sort_order&is_active=eq.true&order=name.asc");}),
      readMarketCatalog("vehicle_makes","select=slug,name,sort_order&is_active=eq.true&order=sort_order.asc").catch(error=>{console.warn("Справочник марок автомобилей пока недоступен; используем встроенный список:",error);return [];}),
      readMarketCatalog("vehicle_models","select=make_slug,name,sort_order&is_active=eq.true&order=sort_order.asc").catch(error=>{console.warn("Справочник моделей пока недоступен; используем встроенный список:",error);return [];}),
      readMarketCatalog("electronics_brands","select=slug,name,sort_order&is_active=eq.true&order=sort_order.asc").catch(error=>{console.warn("Справочник брендов электроники пока недоступен:",error);return [];}),
      readMarketCatalog("electronics_models","select=brand_slug,device_type,name,sort_order&is_active=eq.true&order=sort_order.asc").catch(error=>{console.warn("Справочник моделей электроники пока недоступен:",error);return [] ;}),
      readMarketCatalog("clothing_brands","select=slug,name,sort_order&is_active=eq.true&order=sort_order.asc").catch(error=>{console.warn("Справочник брендов одежды пока недоступен:",error);return []; }),
      readMarketCatalog("clothing_sizes","select=size_group,size,sort_order&is_active=eq.true&order=sort_order.asc").catch(error=>{console.warn("Справочник размеров одежды пока недоступен:",error);return []; })
    ]);
    // Марки и модели назначаем сразу: ошибки географии или других справочников
    // не должны оставлять автомобильные фильтры пустыми.
    const mergedMakes=new Map(DEFAULT_VEHICLE_MAKES.map(item=>[item.slug,item]));
    makeRows.forEach(item=>{if(item&&item.slug)mergedMakes.set(item.slug,item);});
    window.POKUPAI_VEHICLE_MAKES=[...mergedMakes.values()].sort((a,b)=>(a.sort_order??9999)-(b.sort_order??9999)||a.name.localeCompare(b.name,"ru"));
    const mergedModels=new Map(DEFAULT_VEHICLE_MODELS.map(item=>[`${item.make_slug}::${item.name}`,item]));
    modelRows.forEach(item=>{if(item&&item.make_slug&&item.name)mergedModels.set(`${item.make_slug}::${item.name}`,item);});
    marketVehicleModels=[...mergedModels.values()];
    refreshListingAttributeOptions();
    if(categoryRows.length){
      categories=categoryRows.map(row=>{
        const old=categories.find(item=>item[0]===row.name)||[];
        return [row.name,row.description||old[1]||"",row.icon||old[2]||"📦",old[3]||"#e8ece3",Array.isArray(row.subcategories)?row.subcategories:old[4]||[]];
      });
      refreshListingCategoryOptions();
    }
    marketLocations=locationRows;
    marketRegions=locationRows.filter(item=>item.location_type==="region"||(item.location_type==="city"&&item.parent_code==="BY"&&item.administrative_subordination==="republican")).sort((a,b)=>a.sort_order-b.sort_order||a.name.localeCompare(b.name,"ru"));
    marketDistricts=locationRows.filter(item=>item.location_type==="district"&&item.code!=="BY-MI-ZHODINO-D").sort((a,b)=>a.name.localeCompare(b.name,"ru"));
    marketCities=locationRows.filter(item=>["city","urban_settlement","agro_town"].includes(item.location_type)).sort((a,b)=>a.name.localeCompare(b.name,"ru"));
    fillCityOptions(document.querySelector("#citySelect"));
    const initialCity=initialFilters.city||"";
    const cityFilter=document.querySelector("#citySelect");
    if(cityFilter&&initialCity)cityFilter.value=initialCity;
    fillListingRegionOptions(document.querySelector("#listingRegion"));
    refreshListingLocationOptions();
    document.querySelectorAll("#categoryCity,#electronicsCity").forEach(fillCityOptions);
    marketElectronicsBrands=electronicsBrandRows;
    marketElectronicsModels=electronicsModelRows;
    marketClothingBrands=clothingBrandRows;
    marketClothingSizes=clothingSizeRows;
     refreshListingAttributeOptions();
    const electronicsBrandSelect=document.querySelector("#electronicsBrand");
    if(electronicsBrandSelect)fillElectronicsBrandOptions(electronicsBrandSelect);
    const electronicsModelSelect=document.querySelector("#electronicsModel");
    if(electronicsModelSelect)fillElectronicsModelOptions(electronicsModelSelect,electronicsBrandSelect?.value||"",document.querySelector("#electronicsType")?.value||"");
    const autoMake=document.querySelector("#autoMake");
    if(autoMake)fillVehicleMakeOptions(autoMake);
    const autoModel=document.querySelector("#autoModel");
    if(autoModel)fillVehicleModelOptions(autoModel,autoMake?.value||"");
  }catch(error){console.warn("Справочники ПОКУПАЙ не загружены:",error);}
}
function fillVehicleModelOptions(select,makeName){
  if(!select)return;
  const current=select.value;
  const make=(window.POKUPAI_VEHICLE_MAKES||[]).find(item=>item.name===makeName);
  select.replaceChildren(new Option(makeName?"Выберите модель":"Сначала выберите марку",""));
  if(make)marketVehicleModels.filter(model=>model.make_slug===make.slug).forEach(model=>select.add(new Option(model.name,model.name)));
  select.disabled=!make||!marketVehicleModels.some(model=>model.make_slug===make.slug);
  if(current)select.value=current;
}
function fillVehicleMakeOptions(select){
  if(!select)return;
  const current=select.value;
  const makes=Array.isArray(window.POKUPAI_VEHICLE_MAKES)&&window.POKUPAI_VEHICLE_MAKES.length
    ?window.POKUPAI_VEHICLE_MAKES:DEFAULT_VEHICLE_MAKES;
  window.POKUPAI_VEHICLE_MAKES=makes;
  select.replaceChildren(new Option("Любая марка",""));
  makes.forEach(make=>{
    if(make&&make.name)select.add(new Option(make.name,make.name));
  });
  if(current)select.value=current;
}

function fillElectronicsBrandOptions(select){
  if(!select)return;
  const current=select.value;
  select.replaceChildren(new Option("Любой бренд",""));
  marketElectronicsBrands.forEach(brand=>select.add(new Option(brand.name,brand.name)));
  if(!marketElectronicsBrands.length){["Apple","Samsung","Xiaomi","Huawei","Lenovo","HP","ASUS","Acer","Sony","LG","Другой"].forEach(name=>select.add(new Option(name,name)));}
  if(current)select.value=current;
}
function fillElectronicsModelOptions(select,brandName,deviceType){
  if(!select)return;
  const current=select.value;
  const brand=marketElectronicsBrands.find(item=>item.name===brandName);
  select.replaceChildren(new Option(brandName?"Выберите модель":"Сначала выберите бренд",""));
  if(brand)marketElectronicsModels.filter(item=>item.brand_slug===brand.slug&&(!deviceType||item.device_type===deviceType)).forEach(item=>select.add(new Option(item.name,item.name)));
  select.disabled=!brand||!select.options.length||select.options.length===1;
  if(current)select.value=current;
}

function fillClothingBrandOptions(select){
  if(!select)return;
  const current=select.value;
  select.replaceChildren(new Option("Любой бренд",""));
  marketClothingBrands.forEach(brand=>select.add(new Option(brand.name,brand.name)));
  if(!marketClothingBrands.length)select.add(new Option("Другой бренд","Другой бренд"));
  if(current)select.value=current;
}
function fillClothingSizeOptions(select,audience,clothingType){
  if(!select)return;
  const current=select.value;
  const group=clothingType==="Обувь"?"shoes":(audience==="Детская"?"kids":"clothing");
  select.replaceChildren(new Option("Любой размер",""));
  marketClothingSizes.filter(item=>item.size_group===group).forEach(item=>select.add(new Option(item.size,item.size)));
  if(current)select.value=current;
}

function notify(message){
  toast.textContent=message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2800);
}
function showCategory(categoryName){
  const c=categories.find(item=>item[0]===categoryName);
  if(!c)return;
  categoryView.hidden=false;
  categoryView.innerHTML=`
    <div class="category-breadcrumb"><a href="#categories">Главная</a><span>›</span><strong>${c[0]}</strong></div>
    <div class="category-page-heading">
      <div class="category-view-head">
        <div class="category-view-icon" style="background:${c[3]}">${c[2]}</div>
        <div><h2>${c[0]}</h2><p>${c[1]}</p></div>
      </div>
      <button class="category-post-btn" type="button" id="postInCategory">＋ Подать объявление</button>
    </div>
    <div class="category-toolbar">
      <label class="category-search"><span>⌕</span><input id="categorySearch" type="search" placeholder="Что ищете в категории «${c[0]}»?"></label>
      <select id="categoryCity" aria-label="Город"><option value="">Вся Беларусь</option><option>Минск</option><option>Брест</option><option>Витебск</option><option>Гомель</option><option>Гродно</option><option>Могилёв</option></select>
      <select id="categorySort" aria-label="Сортировка"><option>Сначала новые</option><option>Сначала дешевле</option><option>Сначала дороже</option></select>
    </div>
    ${c[0]==="Автомобили"?`
    <section class="auto-filter-panel" aria-label="Подбор автомобиля">
      <div class="auto-filter-heading"><div><span class="eyebrow">УДОБНЫЙ ПОИСК</span><h3>Подберите автомобиль</h3><p>Укажите основные параметры, чтобы сузить выбор.</p></div><span class="auto-filter-badge">АВТО</span></div>
      <div class="auto-filter-grid">
        <label>Марка<select id="autoMake"><option value="">Любая марка</option></select></label>
        <label>Модель<select id="autoModel" disabled><option value="">Сначала выберите марку</option></select></label>
        <label>Цена от, BYN<input id="autoPriceMin" type="number" min="0" placeholder="Любая"></label>
        <label>Цена до, BYN<input id="autoPriceMax" type="number" min="0" placeholder="Любая"></label>
        <label>Год от<select id="autoYear"><option value="">Любой год</option>${Array.from({length:35},(_,i)=>2026-i).map(y=>`<option>${y}</option>`).join("")}</select></label>
        <label>Тип топлива<select id="autoFuel"><option value="">Любое</option><option>Бензин</option><option>Дизель</option><option>Гибрид</option><option>Электро</option><option>Газ</option></select></label>
        <label>Коробка передач<select id="autoGear"><option value="">Любая</option><option>Механика</option><option>Автомат</option><option>Робот</option><option>Вариатор</option></select></label>
        <label>Состояние<select id="autoCondition"><option value="">Любое</option><option>Новое</option><option>Как новое</option><option>Б/у</option><option>На запчасти</option></select></label>
      </div>
      <button type="button" class="auto-filter-submit" id="autoFilterSubmit">Показать подходящие объявления <span>→</span></button>
    </section>`:`${c[0]==="Недвижимость"?`
    <section class="property-filter-panel" aria-label="Подбор недвижимости">
      <div class="property-filter-heading"><div><span class="eyebrow">УДОБНЫЙ ПОИСК</span><h3>Найдите свою недвижимость</h3><p>Настройте параметры и выберите подходящий вариант.</p></div><span class="property-filter-badge">ДОМ</span></div>
      <div class="property-filter-grid">
        <label>Тип сделки<select id="propertyDeal"><option value="">Любая сделка</option><option>Продажа</option><option>Долгосрочная аренда</option><option>Посуточная аренда</option></select></label>
        <label>Тип недвижимости<select id="propertyType"><option value="">Любой тип</option><option>Квартира</option><option>Комната</option><option>Дом или коттедж</option><option>Дача</option><option>Земельный участок</option><option>Коммерческая недвижимость</option><option>Гараж или парковка</option></select></label>
        <label>Цена от, BYN<input id="propertyPriceMin" type="number" min="0" placeholder="Любая"></label>
        <label>Цена до, BYN<input id="propertyPriceMax" type="number" min="0" placeholder="Любая"></label>
        <label>Количество комнат<select id="propertyRooms"><option value="">Не важно</option><option>1</option><option>2</option><option>3</option><option>4</option><option>5 и более</option></select></label>
        <label>Площадь от, м²<input id="propertyAreaMin" type="number" min="0" placeholder="Не важно"></label>
        <label>Площадь до, м²<input id="propertyAreaMax" type="number" min="0" placeholder="Не важно"></label>
        <label>Состояние<select id="propertyCondition"><option value="">Любое</option><option>Новостройка</option><option>Вторичное жильё</option><option>С ремонтом</option><option>Без ремонта</option></select></label>
      </div>
      <button type="button" class="property-filter-submit" id="propertyFilterSubmit">Найти недвижимость <span>→</span></button>
    </section>`:``}`}
    <div class="category-subheading"><div><span class="eyebrow">НАВИГАЦИЯ ПО РАЗДЕЛУ</span><h3>Выберите подкатегорию</h3></div><span class="category-sub-count">${c[4].length} разделов</span></div>
    <div class="subcategory-list">${c[4].map(s=>`<button type="button" data-subcategory="${s}"><span>${s}</span><b>→</b></button>`).join("")}</div>
    <div class="category-result-panel" id="categoryResults">
      <div class="category-result-icon">⌕</div>
      <div><h3>Объявления в разделе «${c[0]}»</h3><p>Выберите подкатегорию или введите название товара, чтобы сузить поиск.</p></div>
    </div>
    <button class="category-view-back" type="button" id="backToCategories">← Все категории</button>`;
  if(c[0]==="Электроника"){
    const panel=document.createElement("section");
    panel.className="electronics-filter-panel";
    panel.setAttribute("aria-label","Подбор электроники");
    panel.innerHTML=`
      <div class="electronics-filter-heading"><div><span class="eyebrow">УДОБНЫЙ ПОИСК</span><h3>Найдите нужную технику</h3><p>Выберите устройство, бренд и подходящий ценовой диапазон.</p></div><span class="electronics-filter-badge">TECH</span></div>
      <div class="electronics-filter-grid">
        <label>Тип устройства<select id="electronicsType"><option value="">Любое устройство</option><option>Смартфон</option><option>Ноутбук</option><option>Компьютер</option><option>Планшет</option><option>Телевизор</option><option>Игровая приставка</option><option>Наушники</option><option>Фотоаппарат</option><option>Бытовая техника</option><option>Комплектующие</option></select></label>
        <label>Бренд<select id="electronicsBrand"><option value="">Любой бренд</option></select></label>
        <label>Модель<select id="electronicsModel" disabled><option value="">Сначала выберите бренд</option></select></label>
        <label>Цена от, BYN<input id="electronicsPriceMin" type="number" min="0" placeholder="Любая"></label>
        <label>Цена до, BYN<input id="electronicsPriceMax" type="number" min="0" placeholder="Любая"></label>
        <label>Состояние<select id="electronicsCondition"><option value="">Любое</option><option>Новое</option><option>Как новое</option><option>Б/у</option><option>На запчасти</option></select></label>
        <label>Гарантия<select id="electronicsWarranty"><option value="">Не важно</option><option value="Есть">Есть гарантия</option><option value="Нет">Без гарантии</option></select></label>
        <label>Город<select id="electronicsCity"><option value="">Вся Беларусь</option><option>Минск</option><option>Брест</option><option>Витебск</option><option>Гомель</option><option>Гродно</option><option>Могилёв</option></select></label>
      </div><button type="button" class="electronics-filter-submit" id="electronicsFilterSubmit">Найти электронику <span>→</span></button>`;
    categoryView.insertBefore(panel,categoryView.querySelector(".category-subheading"));
  }

  if(c[0]==="Одежда и обувь"){
    const panel=document.createElement("section");
    panel.className="extra-filter-panel clothing-filter-panel";
    panel.setAttribute("aria-label","Подбор одежды и обуви");
    panel.innerHTML=`
      <div class="extra-filter-heading"><div><span class="eyebrow">ТОЧНЫЙ ПОДБОР</span><h3>Найдите одежду и обувь</h3><p>Подберите размер, бренд и тип товара.</p></div><span class="extra-filter-badge">STYLE</span></div>
      <div class="extra-filter-grid">
        <label>Для кого<select id="clothingAudience"><option value="">Любая аудитория</option><option>Женская</option><option>Мужская</option><option>Детская</option><option>Унисекс</option></select></label>
        <label>Тип товара<select id="clothingType"><option value="">Любой тип</option><option>Одежда</option><option>Обувь</option><option>Верхняя одежда</option><option>Спортивная одежда</option><option>Бельё</option><option>Сумки и аксессуары</option><option>Спецодежда</option></select></label>
        <label>Бренд<select id="clothingBrand"><option value="">Любой бренд</option></select></label>
        <label>Размер<select id="clothingSize"><option value="">Любой размер</option></select></label>
        <label>Цена от, BYN<input id="clothingPriceMin" type="number" min="0" placeholder="Любая"></label>
        <label>Цена до, BYN<input id="clothingPriceMax" type="number" min="0" placeholder="Любая"></label>
        <label>Состояние<select id="clothingCondition"><option value="">Любое</option><option>Новое</option><option>Как новое</option><option>Б/у</option></select></label>
      </div><button type="button" class="extra-filter-submit" id="clothingFilterSubmit">Найти товары <span>→</span></button>`;
    categoryView.insertBefore(panel,categoryView.querySelector(".category-subheading"));
  }

  const extraFilters={
    "Мебель":[["Тип мебели","select","Диван|Кровать|Шкаф|Стол|Стул|Кухонная мебель|Офисная мебель"],["Материал","select","Дерево|Металл|МДФ|ДСП|Ткань|Кожа"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у|После ремонта"],["Цвет","text","Любой цвет"]],
    "Детские товары":[["Возраст ребёнка","select","0–1 год|1–3 года|3–6 лет|6–12 лет|12+ лет"],["Тип товара","select","Коляска|Автокресло|Игрушки|Одежда|Обувь|Мебель|Школьные товары"],["Бренд","text","Название бренда"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Инструменты":[["Тип инструмента","select","Электроинструмент|Ручной инструмент|Садовый инструмент|Строительное оборудование|Сантехника|Электрика"],["Бренд","text","Название бренда"],["Питание","select","Сеть|Аккумулятор|Бензин|Ручной"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Сад и огород":[["Тип товара","select","Техника|Растения|Семена|Теплицы|Мебель|Инвентарь|Полив"],["Сезон","select","Весна|Лето|Осень|Зима|Всесезонный"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Животные":[["Вид животного","select","Собаки|Кошки|Птицы|Грызуны|Рыбы|Сельскохозяйственные"],["Возраст","select","Малыш|Молодое|Взрослое"],["Пол","select","Самец|Самка|Не важно"],["Предложение","select","Продажа|Отдам даром|Вязка"],["Город","text","Город"]],
    "Спорт и отдых":[["Направление","select","Велоспорт|Фитнес|Туризм|Рыбалка|Зимний спорт|Командный спорт"],["Бренд","text","Название бренда"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Украшения":[["Вид","select","Кольца|Серьги|Цепочки|Браслеты|Часы|Бижутерия"],["Материал","select","Золото|Серебро|Сталь|Бижутерия"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Музыка":[["Инструмент","select","Гитара|Клавишные|Ударные|Струнные|Духовые|Звуковое оборудование"],["Бренд","text","Название бренда"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Книги":[["Жанр","select","Художественная|Детская|Учебная|Научная|Бизнес|Комиксы"],["Язык","select","Русский|Белорусский|Английский|Другой"],["Состояние","select","Новая|Хорошее|Есть отметки"],["Цена от, BYN","number",""],["Цена до, BYN","number",""]],
    "Коллекционирование":[["Категория","select","Монеты|Марки|Антиквариат|Модели|Открытки|Значки и медали"],["Период","text","Например, 1980-е"],["Цена от, BYN","number",""],["Цена до, BYN","number",""]],
    "Путешествия":[["Тип товара","select","Чемодан|Рюкзак|Палатка|Спальник|Туристическое снаряжение"],["Бренд","text","Название бренда"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Фото и видео":[["Тип техники","select","Фотоаппарат|Объектив|Видеокамера|Освещение|Штатив|Аксессуары"],["Бренд","text","Название бренда"],["Цена от, BYN","number",""],["Цена до, BYN","number",""],["Состояние","select","Новое|Б/у"]],
    "Услуги":[["Направление","select","Ремонт|Перевозки|Уборка|Обучение|Красота|Компьютерная помощь"],["Формат","select","На дому|В мастерской|Онлайн"],["Город","text","Город"],["Стоимость от, BYN","number",""],["Стоимость до, BYN","number",""]],
    "Работа":[["Сфера","select","Продажи|Строительство|Транспорт|IT|Производство|Образование|Медицина|Обслуживание"],["Занятость","select","Полная|Частичная|Подработка|Удалённая"],["Опыт","select","Без опыта|1–3 года|3–5 лет|5+ лет"],["Зарплата от, BYN","number",""],["Зарплата до, BYN","number",""]]
  };
  if(extraFilters[c[0]]){
    const panel=document.createElement("section");panel.className="extra-filter-panel";
    panel.innerHTML=`<div class="extra-filter-heading"><div><span class="eyebrow">ТОЧНЫЙ ПОДБОР</span><h3>Настройте параметры поиска</h3><p>Фильтры подобраны для раздела «${c[0]}».</p></div><span class="extra-filter-badge">ПОИСК</span></div><div class="extra-filter-grid">${extraFilters[c[0]].map((f,i)=>`<label>${f[0]}${f[1]==="select"?`<select data-extra-filter="${i}"><option value="">Не важно</option>${f[2].split("|").map(v=>`<option>${v}</option>`).join("")}</select>`:`<input data-extra-filter="${i}" type="${f[1]}" min="0" placeholder="${f[2]}">`}</label>`).join("")}</div><button type="button" class="extra-filter-submit" id="extraFilterSubmit">Применить фильтры <span>→</span></button>`;
    categoryView.insertBefore(panel,categoryView.querySelector(".category-subheading"));
  }
  if(extraFilters[c[0]])categoryView.querySelector("#extraFilterSubmit").addEventListener("click",()=>{
    const values=[...categoryView.querySelectorAll("[data-extra-filter]")].map((el)=>[el.closest("label").childNodes[0].textContent.trim(),el.value]).filter(v=>v[1]);
    if(!values.length){notify("Выберите хотя бы один параметр.");return;}
    const filters={category:c[0],q:values.filter(v=>!v[0].includes("Цена")).map(v=>v[1]).join(" ")};
    const min=values.find(v=>v[0]==="Цена от, BYN"),max=values.find(v=>v[0]==="Цена до, BYN");
    if(min)filters.priceMin=min[1];if(max)filters.priceMax=max[1];
    result.className="listing-grid category-listing-grid";loadListings(filters,result);result.scrollIntoView({behavior:"smooth",block:"center"});
  });
  const result=categoryView.querySelector("#categoryResults");

  if(c[0]==="Одежда и обувь"){
    const audience=categoryView.querySelector("#clothingAudience");
    const type=categoryView.querySelector("#clothingType");
    const brand=categoryView.querySelector("#clothingBrand");
    const size=categoryView.querySelector("#clothingSize");
    fillClothingBrandOptions(brand);
    fillClothingSizeOptions(size,audience.value,type.value);
    audience.addEventListener("change",()=>fillClothingSizeOptions(size,audience.value,type.value));
    type.addEventListener("change",()=>fillClothingSizeOptions(size,audience.value,type.value));
    categoryView.querySelector("#clothingFilterSubmit").addEventListener("click",()=>{
      const values={audience:audience.value,clothing_type:type.value,brand:brand.value,size:size.value,condition:categoryView.querySelector("#clothingCondition").value};
      const filters={category:c[0],attributes:{}};
      Object.entries(values).forEach(([key,value])=>{if(value)filters.attributes[key]=value;});
      const min=categoryView.querySelector("#clothingPriceMin").value;
      const max=categoryView.querySelector("#clothingPriceMax").value;
      if(min)filters.priceMin=min;if(max)filters.priceMax=max;
      if(!Object.keys(filters.attributes).length&&!min&&!max){notify("Выберите хотя бы один параметр для поиска.");return;}
      result.className="listing-grid category-listing-grid";loadListings(filters,result);result.scrollIntoView({behavior:"smooth",block:"center"});
    });
  }

  if(c[0]==="Электроника"){
    categoryView.querySelector("#electronicsFilterSubmit").addEventListener("click",()=>{
      const fields=[["Тип устройства","electronicsType"],["Бренд","electronicsBrand"],["Модель","electronicsModel"],["Цена от","electronicsPriceMin"],["Цена до","electronicsPriceMax"],["Состояние","electronicsCondition"],["Гарантия","electronicsWarranty"],["Город","electronicsCity"]];
      const values=fields.map(([label,id])=>[label,categoryView.querySelector("#"+id).value]).filter(item=>item[1]);
      if(values.length){
        const filters={category:c[0],attributes:{}};
        const map={"Тип устройства":"device_type","Бренд":"brand","Модель":"model","Состояние":"condition","Гарантия":"warranty"};
        values.forEach(item=>{if(map[item[0]])filters.attributes[map[item[0]]]=item[1];});
        const min=values.find(item=>item[0]==="Цена от"),max=values.find(item=>item[0]==="Цена до"),city=values.find(item=>item[0]==="Город");
        if(min)filters.priceMin=min[1];if(max)filters.priceMax=max[1];if(city)filters.city=city[1];
        result.className="listing-grid category-listing-grid";loadListings(filters,result);result.scrollIntoView({behavior:"smooth",block:"center"});
      }else notify("Выберите хотя бы один параметр для поиска электроники.");
    });
  }
  const showSelection=(label)=>{
    result.replaceChildren();
    const heading=document.createElement("h3");heading.textContent=label;
    const note=document.createElement("p");note.textContent="Опубликованные объявления в выбранном разделе.";
    result.append(heading,note);
    categoryView.querySelectorAll("[data-subcategory]").forEach(b=>b.classList.toggle("selected",b.dataset.subcategory===label));
    result.className="listing-grid category-listing-grid";loadListings({category:c[0],subcategory:label},result);
  };
  categoryView.querySelectorAll("[data-subcategory]").forEach(b=>b.addEventListener("click",()=>showSelection(b.dataset.subcategory)));
  categoryView.querySelector("#categorySearch").addEventListener("keydown",e=>{
    if(e.key==="Enter"&&e.target.value.trim()){
      result.className="listing-grid category-listing-grid";
      loadListings({category:c[0],q:e.target.value.trim()},result);
    }
  });
  categoryView.querySelector("#categoryCity").addEventListener("change",e=>{
    result.className="listing-grid category-listing-grid";loadListings({category:c[0],city:e.target.value},result);
  });
  categoryView.querySelector("#categorySort").addEventListener("change",e=>{
    result.className="listing-grid category-listing-grid";loadListings({category:c[0],sort:e.target.value},result);
  });
  if(c[0]==="Недвижимость"){
    categoryView.querySelector("#propertyFilterSubmit").addEventListener("click",()=>{
      const ids=["propertyDeal","propertyType","propertyPriceMin","propertyPriceMax","propertyRooms","propertyAreaMin","propertyAreaMax","propertyCondition"];
      const values=ids.map(id=>{const el=categoryView.querySelector("#"+id);return [el.closest("label").firstChild.textContent.trim(),el.value];}).filter(item=>item[1]);
      if(values.length){
        const filters={category:c[0],attributes:{}};
        const map={"Тип сделки":"deal","Тип недвижимости":"property_type","Количество комнат":"rooms","Состояние":"renovation"};
        values.forEach(item=>{if(map[item[0]])filters.attributes[map[item[0]]]=item[1];});
        const min=values.find(item=>item[0]==="Цена от, BYN"),max=values.find(item=>item[0]==="Цена до, BYN");
        if(min)filters.priceMin=min[1];if(max)filters.priceMax=max[1];
        result.className="listing-grid category-listing-grid";loadListings(filters,result);result.scrollIntoView({behavior:"smooth",block:"center"});
      }else notify("Выберите хотя бы один параметр для поиска недвижимости.");
    });
  }
  if(c[0]==="Автомобили"){
    categoryView.querySelector("#autoFilterSubmit").addEventListener("click",()=>{
      const values=[
        ["Марка",categoryView.querySelector("#autoMake").value],
        ["Модель",categoryView.querySelector("#autoModel").value.trim()],
        ["Цена от",categoryView.querySelector("#autoPriceMin").value],
        ["Цена до",categoryView.querySelector("#autoPriceMax").value],
        ["Год от",categoryView.querySelector("#autoYear").value],
        ["Топливо",categoryView.querySelector("#autoFuel").value],
        ["Коробка",categoryView.querySelector("#autoGear").value],
        ["Состояние",categoryView.querySelector("#autoCondition").value]
      ].filter(item=>item[1]).map(item=>item[0]+": "+item[1]);
      if(!values.length){notify("Выберите хотя бы один параметр для подбора автомобиля.");return;}
      const filters={category:c[0],attributes:{}};
      const map={ "Марка":"make","Модель":"model","Год от":"year","Топливо":"fuel","Коробка":"gearbox","Состояние":"condition" };
      values.forEach(item=>{if(map[item[0]])filters.attributes[map[item[0]]]=item[1];});
      const min=values.find(item=>item[0]==="Цена от"),max=values.find(item=>item[0]==="Цена до");
      if(min)filters.priceMin=min[1];if(max)filters.priceMax=max[1];
      result.className="listing-grid category-listing-grid";loadListings(filters,result);result.scrollIntoView({behavior:"smooth",block:"center"});
    });
  }
  categoryView.querySelector("#postInCategory").addEventListener("click",()=>openListingForm(c[0]));
  categoryView.querySelector("#backToCategories").addEventListener("click",()=>{
    categoryView.hidden=true;
    document.querySelector("#categories").scrollIntoView({behavior:"smooth"});
  });
  fillCityOptions(categoryView.querySelector("#categoryCity"));

  if(c[0]==="Одежда и обувь"){
    fillClothingBrandOptions(categoryView.querySelector("#clothingBrand"));
    fillClothingSizeOptions(categoryView.querySelector("#clothingSize"),categoryView.querySelector("#clothingAudience").value,categoryView.querySelector("#clothingType").value);
  }

  if(c[0]==="Электроника"){
    fillCityOptions(categoryView.querySelector("#electronicsCity"));
    const electronicsBrandSelect=categoryView.querySelector("#electronicsBrand");
    const electronicsModelSelect=categoryView.querySelector("#electronicsModel");
    fillElectronicsBrandOptions(electronicsBrandSelect);
    fillElectronicsModelOptions(electronicsModelSelect,electronicsBrandSelect.value,categoryView.querySelector("#electronicsType").value);
    electronicsBrandSelect.addEventListener("change",()=>fillElectronicsModelOptions(electronicsModelSelect,electronicsBrandSelect.value,categoryView.querySelector("#electronicsType").value));
    categoryView.querySelector("#electronicsType").addEventListener("change",()=>fillElectronicsModelOptions(electronicsModelSelect,electronicsBrandSelect.value,categoryView.querySelector("#electronicsType").value));
  }
  const autoMakeSelect=categoryView.querySelector("#autoMake");
  if(autoMakeSelect){
    fillVehicleMakeOptions(autoMakeSelect);
    const autoModelSelect=categoryView.querySelector("#autoModel");
    fillVehicleModelOptions(autoModelSelect,autoMakeSelect.value);
    autoMakeSelect.addEventListener("change",()=>fillVehicleModelOptions(autoModelSelect,autoMakeSelect.value));
  }
  categoryView.scrollIntoView({behavior:"smooth",block:"start"});
}
if(!grid.children.length) categories.forEach(c=>grid.insertAdjacentHTML("beforeend",`
  <button class="category-card" type="button" data-category="${c[0]}" aria-label="Открыть категорию ${c[0]}">
    <span class="category-visual" style="background:${c[3]}">${c[2]}</span>
    <span class="category-name">${c[0]}</span>
    <span class="category-count">${c[1]}</span>
  </button>`));
const specials=["Отдам бесплатно","Обмен","Распродажа","Срочно продаю"];
extra.innerHTML=specials.map((s,i)=>`<button type="button" data-special="${s}">${["🎁","🔄","🏷️","⚡"][i]} ${s}</button>`).join("");
grid.addEventListener("click",e=>{
  const button=e.target.closest("[data-category]");
  if(button)showCategory(button.dataset.category);
});
extra.addEventListener("click",e=>{
  const button=e.target.closest("[data-special]");
  if(button){const types={"Отдам бесплатно":"free","Обмен":"swap","Распродажа":"discount","Срочно продаю":"urgent"};document.querySelector("#featured").scrollIntoView({behavior:"smooth",block:"start"});loadListings({offer_type:types[button.dataset.special]||"sale"});}
});
function search(term,filters={}){
  document.querySelector("#searchInput").value=term||"";
  document.querySelector("#searchInput").focus();
  if(term||Object.keys(filters).length){
    document.querySelector("#featured").scrollIntoView({behavior:"smooth",block:"start"});
    loadListings({...filters,q:term||""});
  }else notify("Введите название товара или услуги.");
}
document.querySelectorAll("[data-region-search]").forEach(button=>button.addEventListener("click",()=>{
  const region=button.dataset.regionSearch;
  const select=document.querySelector('[data-region-select="'+region+'"]');
  const district=select?.value||"";
  const term=district||region;
  document.querySelector("#searchInput").value=term;
  document.querySelector("#featured").scrollIntoView({behavior:"smooth",block:"start"});
  loadListings({region:region,district:district||undefined});
}));
document.querySelectorAll("[data-region-city]").forEach(button=>button.addEventListener("click",()=>{
  const city=button.dataset.regionCity;
  const citySelect=document.querySelector("#citySelect");
  if(citySelect){citySelect.value=city;}
  document.querySelector("#searchInput").value="";
  if(citySelect)citySelect.value=city;
  search("",{city:city});
}));
document.querySelectorAll("[data-region-select]").forEach(select=>select.addEventListener("change",()=>{
  if(select.value){document.querySelector("#featured").scrollIntoView({behavior:"smooth",block:"start"});loadListings({region:select.dataset.regionSelect,district:select.value});}
}));
document.querySelector("#searchForm").addEventListener("submit",e=>{
  e.preventDefault();
  const city=document.querySelector("#citySelect").value;
  const locationFilters={...initialFilters};
  if(city)locationFilters.city=city;
  else delete locationFilters.city;
  search(document.querySelector("#searchInput").value.trim(),locationFilters);
});
document.querySelectorAll("[data-search]").forEach(b=>b.addEventListener("click",()=>search(b.dataset.search)));
const loginButton=document.querySelector("#loginBtn");
const authConfig=window.POKUPAI_CONFIG||{};
const AUTH_STORAGE_KEY="pokupai.auth.session.v1";
function getAuthSession(){try{return JSON.parse(localStorage.getItem(AUTH_STORAGE_KEY)||"null");}catch{return null;}}
async function getValidAuthSession(){
  let session=getAuthSession();if(!session?.refresh_token)return session;
  if(session.expires_at>Date.now()+60000)return session;
  const response=await fetch(authConfig.supabaseUrl.replace(/\/$/,"")+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{"apikey":authConfig.supabaseAnonKey,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:session.refresh_token})});
  const result=await response.json().catch(()=>({}));
  if(!response.ok||!result.access_token){setAuthSession(null);return null;}
  session={access_token:result.access_token,refresh_token:result.refresh_token,expires_at:Date.now()+(Number(result.expires_in)||3600)*1000,user:result.user||session.user};
  setAuthSession(session);return session;
}
function setAuthSession(session){if(session)localStorage.setItem(AUTH_STORAGE_KEY,JSON.stringify(session));else localStorage.removeItem(AUTH_STORAGE_KEY);updateAuthButton();}
function updateAuthButton(){
  if(!loginButton)return;
  const session=getAuthSession();
  loginButton.textContent=session?.user?.email?"Мой кабинет":"Войти";
  loginButton.setAttribute("aria-label",session?.user?.email?"Открыть личный кабинет":"Войти или зарегистрироваться");
}
function authDialog(){
  let dialog=document.querySelector("#authDialog");
  if(dialog)return dialog;
  dialog=document.createElement("dialog");dialog.id="authDialog";dialog.className="listing-dialog auth-dialog";
  dialog.innerHTML='<form class="listing-form" id="authForm"><div class="listing-form-head"><div><span class="eyebrow">АККАУНТ ПОКУПАЙ</span><h2 id="authTitle">Войти в аккаунт</h2><p id="authIntro">Войдите, чтобы управлять своими объявлениями.</p></div><button class="dialog-close" type="button" id="authClose" aria-label="Закрыть">×</button></div><div class="listing-form-grid"><label class="form-wide">Электронная почта<input type="email" name="email" autocomplete="email" required maxlength="254" placeholder="name@example.com"></label><label class="form-wide">Пароль<input type="password" name="password" autocomplete="current-password" required minlength="6" maxlength="72" placeholder="Не менее 6 символов"></label></div><p class="auth-status" id="authStatus" role="status" aria-live="polite"></p><div class="listing-form-foot auth-foot"><button class="sell-btn" type="submit" id="authSubmit">Войти</button><button type="button" class="auth-switch" id="authSwitch">Создать аккаунт</button></div></form>';
  document.body.append(dialog);
  dialog.querySelector("#authClose").addEventListener("click",()=>dialog.close());
  dialog.querySelector("#authSwitch").addEventListener("click",()=>{
    const register=dialog.dataset.mode!=="register";dialog.dataset.mode=register?"register":"login";
    dialog.querySelector("#authTitle").textContent=register?"Регистрация":"Войти в аккаунт";
    dialog.querySelector("#authIntro").textContent=register?"Создайте аккаунт, чтобы сохранять и контролировать свои объявления.":"Войдите, чтобы управлять своими объявлениями.";
    dialog.querySelector("#authSubmit").textContent=register?"Зарегистрироваться":"Войти";
    dialog.querySelector("#authSwitch").textContent=register?"У меня уже есть аккаунт":"Создать аккаунт";
    dialog.querySelector('[name="password"]').autocomplete=register?"new-password":"current-password";
    dialog.querySelector("#authStatus").textContent="";
  });
  dialog.querySelector("#authForm").addEventListener("submit",async event=>{
    event.preventDefault();const form=event.currentTarget,status=dialog.querySelector("#authStatus"),submit=dialog.querySelector("#authSubmit");
    status.textContent="";submit.disabled=true;submit.textContent="Подождите…";
    try{
      if(!authConfig.supabaseUrl||!authConfig.supabaseAnonKey)throw new Error("Сервис аккаунтов пока не настроен.");
      const register=dialog.dataset.mode==="register",email=form.elements.email.value.trim(),password=form.elements.password.value;
      const endpoint=register?"/auth/v1/signup":"/auth/v1/token?grant_type=password";
      const response=await fetch(authConfig.supabaseUrl.replace(/\/$/,"")+endpoint,{method:"POST",headers:{"apikey":authConfig.supabaseAnonKey,"Content-Type":"application/json"},body:JSON.stringify({email,password})});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result.msg||result.message||result.error_description||result.error||"Не удалось выполнить вход.");
      if(register&&!result.access_token){status.textContent="Аккаунт создан. Проверьте почту и подтвердите адрес, затем войдите.";return;}
      if(!result.access_token||!result.user)throw new Error("Сервис не вернул активную сессию. Проверьте подтверждение почты.");
      setAuthSession({access_token:result.access_token,refresh_token:result.refresh_token,expires_at:Date.now()+(Number(result.expires_in)||3600)*1000,user:result.user});
      dialog.close();notify(register?"Аккаунт создан. Добро пожаловать!":"Вы вошли в аккаунт.");if(register||loginButton)window.setTimeout(()=>{if(location.pathname.endsWith("account.html"))location.reload();},250);
    }catch(error){status.textContent=error.message||"Ошибка авторизации.";}
    finally{submit.disabled=false;submit.textContent=dialog.dataset.mode==="register"?"Зарегистрироваться":"Войти";}
  });
  return dialog;
}
if(loginButton)loginButton.addEventListener("click",()=>{
  if(getAuthSession()?.user?.email){location.href="account.html";return;}
  const dialog=authDialog();dialog.dataset.mode="login";dialog.querySelector("#authTitle").textContent="Войти в аккаунт";dialog.querySelector("#authSubmit").textContent="Войти";dialog.querySelector("#authSwitch").textContent="Создать аккаунт";dialog.showModal();
});
updateAuthButton();
if(new URLSearchParams(location.search).get("login")==="1"&&!getAuthSession()?.user?.email){
  const dialog=authDialog();dialog.dataset.mode="login";dialog.showModal();
}
const listingDialog=document.querySelector("#listingDialog");
function openListingForm(category=""){
  if(category){document.querySelector("#listingCategory").value=category;renderListingAttributes(category);refreshListingSubcategories();}
  listingDialog.showModal();
}
["sellBtn","sellBtn2"].forEach(id=>{
  const button=document.getElementById(id);
  if(button)button.addEventListener("click",()=>openListingForm());
});
document.querySelector("#closeListingDialog").addEventListener("click",()=>listingDialog.close());
listingDialog.addEventListener("click",event=>{
  if(event.target===listingDialog)listingDialog.close();
});
const listingForm=listingDialog.querySelector("form");
const listingRegionSelect=listingForm.querySelector("#listingRegion");
if(listingRegionSelect)listingRegionSelect.addEventListener("change",()=>{
  const district=listingForm.querySelector("#listingDistrict");
  if(district)district.value="";
  refreshListingLocationOptions();
});
const listingDistrictSelect=listingForm.querySelector("#listingDistrict");
if(listingDistrictSelect)listingDistrictSelect.addEventListener("change",()=>{
  const city=listingForm.querySelector("#listingCity");
  if(city)city.value="";
  refreshListingLocationOptions();
});
const listingAttributeDefinitions = {
"Автомобили":[["make","Марка","text"],["model","Модель","text"],["year","Год","number"],["mileage","Пробег, км","number"],["fuel","Топливо","select","Бензин|Дизель|Гибрид|Электро|Газ"],["gearbox","Коробка передач","select","Механика|Автомат|Робот|Вариатор"],["engine","Объём двигателя","text"]],
"Автозапчасти и аксессуары":[["part_type","Тип / название детали","text"],["vehicle_make","Марка автомобиля (если применимо)","text"],["vehicle_model","Модель автомобиля (если применимо)","text"],["part_number","Артикул / OEM (необязательно)","text"],["part_brand","Бренд детали (необязательно)","text"],["compatibility","Совместимость (необязательно)","text"]],
"Электроника":[["device_type","Тип устройства","text"],["brand","Бренд","text"],["model","Модель","text"],["warranty","Гарантия","select","Есть|Нет"],["memory","Память / объём","text"]],
"Одежда и обувь":[["audience","Для кого","select","Женская|Мужская|Детская|Унисекс"],["clothing_type","Тип товара","select","Одежда|Обувь|Верхняя одежда|Спортивная одежда|Бельё|Сумки и аксессуары|Спецодежда"],["size","Размер","text"],["brand","Бренд","text"],["material","Материал","text"],["color","Цвет","text"]],
"Недвижимость":[["deal","Тип сделки","select","Продажа|Долгосрочная аренда|Посуточная аренда"],["property_type","Тип недвижимости","select","Квартира|Комната|Дом или коттедж|Дача|Земельный участок|Коммерческая недвижимость|Гараж или парковка"],["rooms","Количество комнат","number"],["area","Площадь, м²","number"],["floor","Этаж","text"],["renovation","Ремонт","text"]],
"Мебель":[["furniture_type","Тип мебели","text"],["material","Материал","text"],["color","Цвет","text"],["width","Ширина, см","number"]],
"Детские товары":[["age","Возраст ребёнка","text"],["item_type","Тип товара","text"],["brand","Бренд","text"]],
"Инструменты":[["tool_type","Тип инструмента","text"],["brand","Бренд","text"],["power","Питание","select","Сеть|Аккумулятор|Бензин|Ручной"]],
"Сад и огород":[["item_type","Тип товара","text"],["season","Сезон","text"],["brand","Бренд","text"]],
"Животные":[["animal_type","Вид животного","text"],["breed","Порода","text"],["age","Возраст","text"],["sex","Пол","select","Самец|Самка"]],
"Спорт и отдых":[["sport_type","Направление","text"],["brand","Бренд","text"],["size","Размер","text"]],
"Украшения":[["jewelry_type","Вид","text"],["material","Материал","text"],["weight","Вес, г","number"]],
"Музыка":[["instrument","Инструмент","text"],["brand","Бренд","text"],["model","Модель","text"]],
"Книги":[["genre","Жанр","text"],["language","Язык","select","Русский|Белорусский|Английский|Другой"],["author","Автор","text"],["year","Год издания","number"]],
"Коллекционирование":[["collectible_type","Категория","text"],["year","Год","number"],["origin","Страна / происхождение","text"]],
"Путешествия":[["item_type","Тип снаряжения","text"],["brand","Бренд","text"],["capacity","Объём / вместимость","text"]],
"Фото и видео":[["device_type","Тип устройства","text"],["brand","Бренд","text"],["model","Модель","text"]],
"Услуги":[["service_type","Вид услуги","text"],["experience","Опыт","text"],["format","Формат оказания","select","На дому|В мастерской|Онлайн"]],
"Работа":[["job_type","Сфера / должность","text"],["employment","Занятость","select","Полная|Частичная|Подработка|Удалённая"],["experience","Опыт","text"],["salary_from","Зарплата от, BYN","number"],["salary_to","Зарплата до, BYN","number"]]
};

const attributeHost=document.createElement("div");
attributeHost.className="form-wide listing-attributes";
const subcategoryLabel=listingForm.querySelector('input[name="subcategory"]').closest("label");
subcategoryLabel.insertAdjacentElement("afterend",attributeHost);
function setListingSelectOptions(select,placeholder,values,disabled=false){
  if(!select)return;
  const current=select.value;
  select.replaceChildren(new Option(placeholder,""));
  [...new Set(values.filter(Boolean))].forEach(value=>select.add(new Option(value,value)));
  select.disabled=disabled;
  if(current)select.value=current;
}
function fillListingVehicleModelOptions(select,makeName){
  const make=(window.POKUPAI_VEHICLE_MAKES||[]).find(item=>item.name===makeName);
  const models=make?marketVehicleModels.filter(item=>item.make_slug===make.slug).map(item=>item.name):[];
  setListingSelectOptions(select,makeName?"Выберите модель":"Сначала выберите марку",models,!make||!models.length);
}
function fillListingElectronicsModelOptions(select,brandName,deviceType){
  const brand=marketElectronicsBrands.find(item=>item.name===brandName);
  const models=brand?marketElectronicsModels.filter(item=>item.brand_slug===brand.slug&&(!deviceType||item.device_type===deviceType)).map(item=>item.name):[];
  setListingSelectOptions(select,brandName?"Выберите модель":"Сначала выберите бренд",models,!brand||!models.length);
}
function fillListingClothingSizeOptions(select,audience,clothingType){
  const group=clothingType==="Обувь"?"shoes":(audience==="Детская"?"kids":"clothing");
  const sizes=marketClothingSizes.filter(item=>item.size_group===group).map(item=>item.size);
  setListingSelectOptions(select,"Выберите размер",sizes,!sizes.length);
}
function refreshListingAttributeOptions(){
  if(!attributeHost||attributeHost.hidden)return;
  const category=listingCategory.value;
  if(category==="Автомобили"){
    const make=attributeHost.querySelector('[data-listing-attribute="make"]');
    const model=attributeHost.querySelector('[data-listing-attribute="model"]');
    if(make)setListingSelectOptions(make,"Выберите марку",(window.POKUPAI_VEHICLE_MAKES||[]).map(item=>item.name),!(window.POKUPAI_VEHICLE_MAKES||[]).length);
    if(model)fillListingVehicleModelOptions(model,make?.value||"");
  }
  if(category==="Автозапчасти и аксессуары"){
    const make=attributeHost.querySelector('[data-listing-attribute="vehicle_make"]');
    const model=attributeHost.querySelector('[data-listing-attribute="vehicle_model"]');
    if(make)setListingSelectOptions(make,"Любая марка",(window.POKUPAI_VEHICLE_MAKES||[]).map(item=>item.name),false);
    if(model)fillListingVehicleModelOptions(model,make?.value||"");
  }
  if(category==="Электроника"){
    const type=attributeHost.querySelector('[data-listing-attribute="device_type"]');
    const brand=attributeHost.querySelector('[data-listing-attribute="brand"]');
    const model=attributeHost.querySelector('[data-listing-attribute="model"]');
    const types=[...new Set(marketElectronicsModels.map(item=>item.device_type))];
    if(type)setListingSelectOptions(type,"Выберите тип устройства",types,!types.length);
    if(brand)setListingSelectOptions(brand,"Выберите бренд",marketElectronicsBrands.map(item=>item.name),!marketElectronicsBrands.length);
    if(model)fillListingElectronicsModelOptions(model,brand?.value||"",type?.value||"");
  }
  if(category==="Одежда и обувь"){
    const audience=attributeHost.querySelector('[data-listing-attribute="audience"]');
    const clothingType=attributeHost.querySelector('[data-listing-attribute="clothing_type"]');
    const brand=attributeHost.querySelector('[data-listing-attribute="brand"]');
    const size=attributeHost.querySelector('[data-listing-attribute="size"]');
    if(brand)setListingSelectOptions(brand,"Выберите бренд",marketClothingBrands.map(item=>item.name),!marketClothingBrands.length);
    if(size)fillListingClothingSizeOptions(size,audience?.value||"",clothingType?.value||"");
  }
}
function renderListingAttributes(category){
  attributeHost.replaceChildren();
  const definitions=listingAttributeDefinitions[category]||[];
  if(!definitions.length){attributeHost.hidden=true;return;}
  attributeHost.hidden=false;
  const heading=document.createElement("strong");heading.textContent="Характеристики объявления";
  const grid=document.createElement("div");grid.className="listing-form-grid";
  definitions.forEach(([key,label,type,options])=>{
    const wrap=document.createElement("label");wrap.textContent=label;
    const catalogSelect=(category==="Автомобили"&&(key==="make"||key==="model"))||
      (category==="Автозапчасти и аксессуары"&&["vehicle_make","vehicle_model"].includes(key))||
      (category==="Электроника"&&["device_type","brand","model"].includes(key))||
      (category==="Одежда и обувь"&&["brand","size"].includes(key));
    const field=(type==="select"||catalogSelect)?document.createElement("select"):document.createElement("input");
    field.dataset.listingAttribute=key;field.name="attribute_"+key;
    if(type==="select"&&!catalogSelect){
      const empty=document.createElement("option");empty.value="";empty.textContent="Не указано";field.append(empty);
      options.split("|").forEach(value=>{const option=document.createElement("option");option.value=value;option.textContent=value;field.append(option);});
    }else if(!catalogSelect){
      field.type=type;if(type==="number")field.min="0";field.placeholder="Не указано";
    }
    wrap.append(field);grid.append(wrap);
  });
  attributeHost.append(heading,grid);
  if(category==="Автомобили"){
    const make=grid.querySelector('[data-listing-attribute="make"]');
    const model=grid.querySelector('[data-listing-attribute="model"]');
    setListingSelectOptions(make,"Выберите марку",(window.POKUPAI_VEHICLE_MAKES||[]).map(item=>item.name),!(window.POKUPAI_VEHICLE_MAKES||[]).length);
    fillListingVehicleModelOptions(model,"");
    make.addEventListener("change",()=>fillListingVehicleModelOptions(model,make.value));
  }
  if(category==="Автозапчасти и аксессуары"){
    const make=grid.querySelector('[data-listing-attribute="vehicle_make"]');
    const model=grid.querySelector('[data-listing-attribute="vehicle_model"]');
    setListingSelectOptions(make,"Любая марка",(window.POKUPAI_VEHICLE_MAKES||[]).map(item=>item.name),false);
    fillListingVehicleModelOptions(model,"");
    make.addEventListener("change",()=>fillListingVehicleModelOptions(model,make.value));
  }
  if(category==="Электроника"){
    const type=grid.querySelector('[data-listing-attribute="device_type"]');
    const brand=grid.querySelector('[data-listing-attribute="brand"]');
    const model=grid.querySelector('[data-listing-attribute="model"]');
    const types=[...new Set(marketElectronicsModels.map(item=>item.device_type))];
    setListingSelectOptions(type,"Выберите тип устройства",types,!types.length);
    setListingSelectOptions(brand,"Выберите бренд",marketElectronicsBrands.map(item=>item.name),!marketElectronicsBrands.length);
    fillListingElectronicsModelOptions(model,"","");
    const update=()=>fillListingElectronicsModelOptions(model,brand.value,type.value);
    brand.addEventListener("change",update);type.addEventListener("change",update);
  }
  if(category==="Одежда и обувь"){
    const audience=grid.querySelector('[data-listing-attribute="audience"]');
    const clothingType=grid.querySelector('[data-listing-attribute="clothing_type"]');
    const brand=grid.querySelector('[data-listing-attribute="brand"]');
    const size=grid.querySelector('[data-listing-attribute="size"]');
    setListingSelectOptions(brand,"Выберите бренд",marketClothingBrands.map(item=>item.name),!marketClothingBrands.length);
    fillListingClothingSizeOptions(size,audience.value,clothingType.value);
    const update=()=>fillListingClothingSizeOptions(size,audience.value,clothingType.value);
    audience.addEventListener("change",update);clothingType.addEventListener("change",update);
  }
}
const listingCategory=document.querySelector("#listingCategory");
const listingSubcategory=document.querySelector("#listingSubcategory");
function refreshListingCategoryOptions(){
  if(!listingCategory)return;
  const current=listingCategory.value;
  listingCategory.replaceChildren(new Option("Выберите категорию",""));
  categories.forEach(category=>listingCategory.add(new Option(category[0],category[0])));
  if(current)listingCategory.value=current;
  refreshListingSubcategories();
}
function refreshListingSubcategories(){
  if(!listingSubcategory)return;
  const current=listingSubcategory.value;
  const category=categories.find(item=>item[0]===listingCategory?.value);
  const values=category?.[4]||[];
  listingSubcategory.replaceChildren(new Option(values.length?"Выберите подкатегорию":"Сначала выберите категорию",""));
  values.forEach(value=>listingSubcategory.add(new Option(value,value)));
  listingSubcategory.disabled=!values.length;
  if(current&&values.includes(current))listingSubcategory.value=current;
}
listingCategory.addEventListener("change",()=>{
  renderListingAttributes(listingCategory.value);
  refreshListingSubcategories();
});
refreshListingCategoryOptions();
refreshListingLocationOptions();

const listingSubmitStatus=document.createElement("div");
listingSubmitStatus.setAttribute("role","status");
listingSubmitStatus.hidden=true;
listingSubmitStatus.style.cssText="margin-top:14px;padding:12px 14px;border-radius:10px;background:#fff3e8;color:#8a4b16;font-size:13px;line-height:1.45";
listingForm.querySelector(".listing-form-foot").insertAdjacentElement("beforebegin",listingSubmitStatus);

listingForm.addEventListener("submit",async event=>{
  event.preventDefault();
  listingSubmitStatus.hidden=true;
  listingSubmitStatus.textContent="";
  const config=window.POKUPAI_CONFIG||{};
  if(!config.supabaseUrl||!config.supabaseAnonKey){
    listingSubmitStatus.textContent="Не настроено подключение к базе данных. Обновите страницу и попробуйте ещё раз.";
    listingSubmitStatus.hidden=false;
    return;
  }
  const submit=listingForm.querySelector('button[type="submit"]');
  submit.disabled=true;submit.textContent="Отправляем…";
  try{
    const data=new FormData(listingForm);
    const photo=data.get("photo");
    let photoUrl=null;
    if(photo&&photo.size){
      if(photo.size>4*1024*1024)throw new Error("Фотография должна быть не больше 4 МБ.");
      if(!["image/jpeg","image/png","image/webp"].includes(photo.type))throw new Error("Допустимы JPG, PNG и WebP.");
      const ext=photo.type==="image/png"?"png":photo.type==="image/webp"?"webp":"jpg";
      const path="pending/"+crypto.randomUUID()+"."+ext;
      const upload=await fetch(config.supabaseUrl.replace(/\/$/,"")+"/storage/v1/object/listing-photos/"+path,{method:"POST",headers:{"apikey":config.supabaseAnonKey,"Authorization":"Bearer "+config.supabaseAnonKey,"Content-Type":photo.type,"x-upsert":"false"},body:photo});
      if(!upload.ok){
        const detail=await upload.text();
        throw new Error("Ошибка загрузки фотографии ("+upload.status+"): "+(detail||"проверьте права хранилища").slice(0,240));
      }
      photoUrl=config.supabaseUrl.replace(/\/$/,"")+"/storage/v1/object/public/listing-photos/"+path;
    }
    const attributes={};
    listingForm.querySelectorAll("[data-listing-attribute]").forEach(field=>{if(String(field.value).trim())attributes[field.dataset.listingAttribute]=field.type==="number"?Number(field.value):String(field.value).trim();});
    const rawPrice=String(data.get("price")||"").trim();
    const numericPrice=/^\d+(?:[.,]\d{1,2})?$/.test(rawPrice.replace(/\s/g,""));
    const activeSession=await getValidAuthSession();
    const listing={
      title:String(data.get("title")).trim(),category:data.get("category"),subcategory:String(data.get("subcategory")||"").trim()||null,offer_type:data.get("offer_type")||"sale",
      description:String(data.get("description")).trim(),price:numericPrice?Number(rawPrice.replace(/\s/g,"").replace(",",".")):null,price_note:rawPrice&&!numericPrice?rawPrice:null,
      condition:data.get("condition")||null,region:data.get("region"),district:String(data.get("district")||"").trim()||null,
      city:String(data.get("city")).trim(),contact_name:String(data.get("contact_name")).trim(),
      phone:String(data.get("phone")).trim(),...(activeSession?.user?.id?{seller_id:activeSession.user.id}:{}),photo_url:photoUrl,attributes:{...attributes,...(data.get("condition")?{condition:data.get("condition")}:{})},status:"pending"
    };
    const response=await fetch(config.supabaseUrl.replace(/\/$/,"")+"/rest/v1/listings",{method:"POST",headers:{"apikey":config.supabaseAnonKey,"Authorization":"Bearer "+(activeSession?.access_token||config.supabaseAnonKey),"Content-Type":"application/json","Prefer":"return=minimal"},body:JSON.stringify(listing)});
    if(!response.ok){
      const detail=await response.text();
      throw new Error("Ошибка сохранения ("+response.status+"): "+(detail||"проверьте настройки таблицы и доступ").slice(0,300));
    }
    listingForm.reset();
    refreshListingLocationOptions();
    refreshListingSubcategories();
    renderListingAttributes("");
    listingSubmitStatus.hidden=true;
    listingDialog.close();
    notify("Объявление отправлено на модерацию. Спасибо!");
  }catch(error){
    listingSubmitStatus.textContent=error.message||"Не удалось отправить объявление. Попробуйте ещё раз.";
    listingSubmitStatus.hidden=false;
  }finally{
    submit.disabled=false;
    submit.innerHTML='Отправить на проверку <span>→</span>';
  }
});

const menuButton=document.querySelector("#menuBtn");
const mainNav=document.querySelector("#mainNav");
menuButton.addEventListener("click",()=>{
  const isOpen=menuButton.getAttribute("aria-expanded")==="true";
  menuButton.setAttribute("aria-expanded",String(!isOpen));
  menuButton.setAttribute("aria-label",isOpen?"Открыть меню":"Закрыть меню");
  mainNav.classList.toggle("is-open",!isOpen);
});
mainNav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Открыть меню");
  mainNav.classList.remove("is-open");
}));


/* Supabase-backed public listings. The public feed never selects seller phone numbers. */
function escapeText(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function formatPrice(value,note){if(value===0)return "Бесплатно";if(value!==null&&value!==undefined&&value!=="")return new Intl.NumberFormat("ru-BY").format(Number(value))+" BYN";return note?escapeText(note):"Цена договорная";}
const listingById=new Map();
const listingPaging=new WeakMap();
const listingPagingControls=new WeakMap();
function renderListings(items,target=document.querySelector("#listingGrid"),append=false){
  if(!target)return;
  items.forEach(item=>listingById.set(String(item.id),item));
  if(!append)target.replaceChildren();
  if(!items.length&&!append){
    const empty=document.createElement("div");empty.className="listing-empty";
    empty.textContent="Пока нет опубликованных объявлений по этому запросу. Попробуйте изменить поиск или вернитесь позже.";
    target.append(empty);return;
  }
  items.forEach(item=>{
    const card=document.createElement("button");card.type="button";card.className="listing-card";card.dataset.listingId=String(item.id);card.setAttribute("aria-label","Открыть объявление: "+(item.title||"Объявление"));card.onclick=()=>{window.location.href="listing.html?listing="+encodeURIComponent(item.id);};
    const photo=document.createElement("div");photo.className="listing-photo";
    if(item.photo_url&&/^https:\/\//i.test(item.photo_url)){const img=document.createElement("img");img.src=item.photo_url;img.alt=item.title||"Фото объявления";img.loading="lazy";photo.append(img);}
    else{photo.classList.add("listing-photo-empty");photo.textContent="ПОКУПАЙ";}
    const info=document.createElement("div");info.className="listing-info";
    const price=document.createElement("div");price.className="listing-price";price.textContent=formatPrice(item.price,item.price_note);
    const title=document.createElement("h3");title.textContent=item.title||"Объявление";
    const meta=document.createElement("p");meta.textContent=[item.city,item.district,item.category].filter(Boolean).join(" · ");
    const details=document.createElement("p");details.className="listing-attributes-summary";details.textContent=Object.entries(item.attributes||{}).slice(0,3).map(([key,value])=>String(value)).join(" · ");
    info.append(price,title,meta);if(details.textContent)info.append(details);card.append(photo,info);target.append(card);
  });
}
function getListingPagingControl(target){
  let control=listingPagingControls.get(target);
  if(control)return control;
  const wrap=document.createElement("div");wrap.className="listing-load-more-wrap";wrap.hidden=true;
  const button=document.createElement("button");button.type="button";button.className="listing-load-more";button.textContent="Показать ещё объявления";
  const note=document.createElement("span");note.className="listing-load-more-note";note.setAttribute("aria-live","polite");
  wrap.append(button,note);target.insertAdjacentElement("afterend",wrap);
  control={wrap,button,note};listingPagingControls.set(target,control);
  button.addEventListener("click",()=>loadListings(listingPaging.get(target)?.filters||{},target,true));
  return control;
}
async function loadListings(filters={},target=document.querySelector("#listingGrid"),append=false){
  const config=window.POKUPAI_CONFIG||{};
  if(!target)return;
  let state=listingPaging.get(target);
  if(!append){
    state={filters:{...filters},offset:0,request:0,hasMore:false};
    listingPaging.set(target,state);
    target.replaceChildren();
    const loading=document.createElement("div");loading.className="listing-empty";loading.textContent="Загружаем объявления…";target.append(loading);
  }else if(!state||!state.hasMore||state.loading)return;
  const control=getListingPagingControl(target);
  const request=++state.request;
  state.loading=true;
  control.wrap.hidden=false;control.button.disabled=true;control.button.textContent="Загружаем…";control.note.textContent="";
  if(!config.supabaseUrl||!config.supabaseAnonKey){
    target.replaceChildren();const note=document.createElement("div");note.className="listing-empty";
    note.textContent="Объявления появятся здесь после подключения базы данных.";target.append(note);
    state.loading=false;control.wrap.hidden=true;return;
  }
  const params=new URLSearchParams({select:"id,title,category,subcategory,offer_type,description,price,price_note,city,district,region,condition,photo_url,attributes,created_at",status:"eq.published",order:"created_at.desc",limit:"49",offset:String(state.offset)});
  if(state.filters.q)params.set("or","(title.ilike.*"+state.filters.q.replace(/[,*()]/g," ")+"*,description.ilike.*"+state.filters.q.replace(/[,*()]/g," ")+"*)");
  ["category","region","district","city","subcategory","offer_type"].forEach(key=>{if(state.filters[key])params.set(key,"eq."+state.filters[key]);});
  if(state.filters.attributes)Object.entries(state.filters.attributes).forEach(([key,value])=>{if(value!==""&&value!==null&&value!==undefined)params.set("attributes->>"+key,"eq."+value);});
  const priceRules=[];
  if(state.filters.priceMin!==undefined&&state.filters.priceMin!==null&&state.filters.priceMin!=="")priceRules.push("price.gte."+Number(state.filters.priceMin));
  if(state.filters.priceMax!==undefined&&state.filters.priceMax!==null&&state.filters.priceMax!=="")priceRules.push("price.lte."+Number(state.filters.priceMax));
  if(priceRules.length)params.set("and","("+priceRules.join(",")+")");
  if(state.filters.sort==="Сначала дешевле")params.set("order","price.asc.nullslast");
  if(state.filters.sort==="Сначала дороже")params.set("order","price.desc.nullslast");
  try{
    const response=await fetch(config.supabaseUrl.replace(/\/$/,"")+"/rest/v1/listings?"+params.toString(),{headers:{apikey:config.supabaseAnonKey,Authorization:"Bearer "+config.supabaseAnonKey}});
    if(!response.ok)throw new Error("Не удалось загрузить объявления.");
    const data=await response.json();
    if(listingPaging.get(target)!==state||state.request!==request)return;
    const page=data.slice(0,48);
    state.hasMore=data.length>48;
    state.offset+=page.length;
    renderListings(page,target,append);
    control.wrap.hidden=!state.hasMore;
    control.button.disabled=false;
    control.button.textContent="Показать ещё объявления";
    control.note.textContent="";
  }catch(error){
    if(listingPaging.get(target)!==state||state.request!==request)return;
    if(!append){target.replaceChildren();const note=document.createElement("div");note.className="listing-empty";note.textContent=error.message||"Не удалось загрузить объявления.";target.append(note);}
    control.button.disabled=false;control.button.textContent="Повторить загрузку";
    control.note.textContent="Не удалось загрузить следующую страницу. Попробуйте ещё раз.";
    control.wrap.hidden=!append;
  }finally{
    if(listingPaging.get(target)===state)state.loading=false;
  }
}
const initialParams=new URLSearchParams(window.location.search);
const initialFilters={};
["region","district","city"].forEach(key=>{const value=initialParams.get(key);if(value)initialFilters[key]=value;});
if(initialFilters.city&&document.querySelector("#citySelect"))document.querySelector("#citySelect").value=initialFilters.city;
if(Object.keys(initialFilters).length){
  const searchInput=document.querySelector("#searchInput");
  if(searchInput)searchInput.value=initialFilters.district||initialFilters.city||initialFilters.region||"";
  loadListings(initialFilters);
  document.querySelector("#featured")?.scrollIntoView({behavior:"smooth",block:"start"});
}else loadListings();
loadMarketCatalogs();
