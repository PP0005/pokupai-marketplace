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
  ["aito","AITO",60],["aiways","Aiways",61],["baojun","Baojun",62],["chevrolet","Chevrolet",63],["daewoo","Daewoo",64],["dacia","Dacia",65],["dodge","Dodge",66],["isuzu","Isuzu",67],["infiniti","Infiniti",68],["jaguar","Jaguar",69],["rover","Rover",70],["seat","SEAT",71],["subaru","Subaru",72],["suzuki","Suzuki",73],["zaz","ЗАЗ",74],["zil","ЗИЛ",75],["kamaz","КАМАЗ",76],["maz","МАЗ",77],["москвич","Москвич",78],["мото-другие","Другой мотоцикл",79],
["byd","BYD",100],["geely","Geely",101],["chery","Chery",102],["haval","Haval",103],["great-wall","Great Wall",104],["tank","Tank",105],["zeekr","Zeekr",106],["li-auto","Li Auto",107],["nio","NIO",108],["xpeng","XPeng",109],["hongqi","Hongqi",110],["changan","Changan",111],["gac","GAC",112],["jac","JAC",113],["dongfeng","Dongfeng",114],["faw","FAW",115],["bestune","Bestune",116],["baic","BAIC",117],["jetour","Jetour",118],["exeed","Exeed",119],["omoda","Omoda",120],["jaecoo","Jaecoo",121],["leapmotor","Leapmotor",122],["lynk-co","Lynk & Co",123],["avatr","Avatr",124],["voyah","Voyah",125],["wuling","Wuling",126],["mg","MG",127],["maxus","Maxus",128],["foton","Foton",129],["seres","Seres",130],["polestar","Polestar",131],["audi","Audi",1],["bmw","BMW",2],["mercedes-benz","Mercedes-Benz",3],["volkswagen","Volkswagen",4],["opel","Opel",5],["toyota","Toyota",6],["renault","Renault",7],["ford","Ford",8],["skoda","Škoda",9],["volvo","Volvo",10],["peugeot","Peugeot",11],["citroen","Citroën",12],["kia","Kia",13],["hyundai","Hyundai",14],["nissan","Nissan",15],["mazda","Mazda",16],["honda","Honda",17],["lexus","Lexus",18],["tesla","Tesla",19],["porsche","Porsche",20],["land-rover","Land Rover",21],["jeep","Jeep",22],["fiat","Fiat",23],["mitsubishi","Mitsubishi",24],["lada","Lada",25],["gaz","ГАЗ",26],["uaz","УАЗ",27],["other","Другая марка",99]
].map(([slug,name,sort_order])=>({slug,name,sort_order}));
const DEFAULT_VEHICLE_MODELS=[
["audi","A1",1],["audi","A3",2],["audi","A4",3],["audi","A5",4],["audi","A6",5],["audi","A7",6],["audi","A8",7],["audi","Q3",8],["audi","Q5",9],["audi","Q7",10],["audi","Q8",11],["bmw","1 Series",1],["bmw","2 Series",2],["bmw","3 Series",3],["bmw","4 Series",4],["bmw","5 Series",5],["bmw","6 Series",6],["bmw","7 Series",7],["bmw","X1",8],["bmw","X3",9],["bmw","X5",10],["bmw","X6",11],["bmw","X7",12],["bmw","i3",13],["bmw","i4",14],["bmw","iX",15],["mercedes-benz","A-Class",1],["mercedes-benz","B-Class",2],["mercedes-benz","C-Class",3],["mercedes-benz","E-Class",4],["mercedes-benz","S-Class",5],["mercedes-benz","CLA",6],["mercedes-benz","CLS",7],["mercedes-benz","GLA",8],["mercedes-benz","GLC",9],["mercedes-benz","GLE",10],["mercedes-benz","GLS",11],["mercedes-benz","G-Class",12],["volkswagen","Polo",1],["volkswagen","Golf",2],["volkswagen","Jetta",3],["volkswagen","Passat",4],["volkswagen","Arteon",5],["volkswagen","Tiguan",6],["volkswagen","Touareg",7],["volkswagen","T-Roc",8],["volkswagen","ID.3",9],["volkswagen","ID.4",10],["opel","Corsa",1],["opel","Astra",2],["opel","Insignia",3],["opel","Mokka",4],["opel","Crossland",5],["opel","Grandland",6],["toyota","Yaris",1],["toyota","Corolla",2],["toyota","Camry",3],["toyota","Avensis",4],["toyota","RAV4",5],["toyota","C-HR",6],["toyota","Land Cruiser",7],["toyota","Prius",8],["toyota","Auris",9],["renault","Clio",1],["renault","Megane",2],["renault","Laguna",3],["renault","Fluence",4],["renault","Captur",5],["renault","Kadjar",6],["renault","Koleos",7],["renault","Duster",8],["ford","Fiesta",1],["ford","Focus",2],["ford","Mondeo",3],["ford","Kuga",4],["ford","Puma",5],["ford","EcoSport",6],["ford","Explorer",7],["skoda","Fabia",1],["skoda","Octavia",2],["skoda","Superb",3],["skoda","Rapid",4],["skoda","Scala",5],["skoda","Kamiq",6],["skoda","Karoq",7],["skoda","Kodiaq",8],["volvo","S60",1],["volvo","S90",2],["volvo","V40",3],["volvo","V60",4],["volvo","V90",5],["volvo","XC40",6],["volvo","XC60",7],["volvo","XC90",8],["peugeot","208",1],["peugeot","308",2],["peugeot","408",3],["peugeot","508",4],["peugeot","2008",5],["peugeot","3008",6],["peugeot","5008",7],["citroen","C3",1],["citroen","C4",2],["citroen","C5",3],["citroen","C4 Picasso",4],["citroen","Berlingo",5],["kia","Rio",1],["kia","Ceed",2],["kia","Cerato",3],["kia","Optima",4],["kia","K5",5],["kia","Sportage",6],["kia","Sorento",7],["kia","Seltos",8],["hyundai","i20",1],["hyundai","i30",2],["hyundai","Elantra",3],["hyundai","Sonata",4],["hyundai","Tucson",5],["hyundai","Santa Fe",6],["hyundai","Creta",7],["nissan","Micra",1],["nissan","Note",2],["nissan","Juke",3],["nissan","Qashqai",4],["nissan","X-Trail",5],["nissan","Pathfinder",6],["nissan","Leaf",7],["mazda","2",1],["mazda","3",2],["mazda","6",3],["mazda","CX-3",4],["mazda","CX-5",5],["mazda","CX-9",6],["honda","Jazz",1],["honda","Civic",2],["honda","Accord",3],["honda","CR-V",4],["honda","HR-V",5],["lexus","IS",1],["lexus","ES",2],["lexus","GS",3],["lexus","LS",4],["lexus","NX",5],["lexus","RX",6],["lexus","GX",7],["lexus","LX",8],["tesla","Model 3",1],["tesla","Model S",2],["tesla","Model X",3],["tesla","Model Y",4],["porsche","718",1],["porsche","911",2],["porsche","Panamera",3],["porsche","Macan",4],["porsche","Cayenne",5],["porsche","Taycan",6],["land-rover","Defender",1],["land-rover","Discovery",2],["land-rover","Discovery Sport",3],["land-rover","Range Rover",4],["land-rover","Range Rover Sport",5],["land-rover","Range Rover Evoque",6],["jeep","Renegade",1],["jeep","Compass",2],["jeep","Cherokee",3],["jeep","Grand Cherokee",4],["jeep","Wrangler",5],["fiat","500",1],["fiat","Panda",2],["fiat","Tipo",3],["fiat","Doblo",4],["mitsubishi","Lancer",1],["mitsubishi","ASX",2],["mitsubishi","Outlander",3],["mitsubishi","Pajero",4],["lada","Granta",1],["lada","Vesta",2],["lada","Niva",3],["lada","Largus",4],["gaz","ГАЗель",1],["gaz","Соболь",2],["uaz","Патриот",1],["uaz","Хантер",2],["uaz","Буханка",3],["audi","Q2",30],["audi","Q4 e-tron",31],["audi","Q6 e-tron",32],["audi","Q8 e-tron",33],["audi","e-tron GT",34],["audi","TT",35],["audi","R8",36],["audi","100",37],["audi","80",38],["bmw","Z3",30],["bmw","Z4",31],["bmw","X2",32],["bmw","X4",33],["bmw","XM",34],["bmw","i5",35],["bmw","i7",36],["bmw","iX1",37],["bmw","iX2",38],["bmw","iX3",39],["bmw","M2",40],["bmw","M3",41],["bmw","M4",42],["bmw","M5",43],["mercedes-benz","190",30],["mercedes-benz","EQA",31],["mercedes-benz","EQB",32],["mercedes-benz","EQC",33],["mercedes-benz","EQE",34],["mercedes-benz","EQS",35],["mercedes-benz","GLB",36],["mercedes-benz","GLC Coupe",37],["mercedes-benz","GLE Coupe",38],["mercedes-benz","GLK",39],["mercedes-benz","Vito",40],["mercedes-benz","V-Class",41],["mercedes-benz","Sprinter",42],["mercedes-benz","AMG GT",43],["volkswagen","T-Cross",30],["volkswagen","Tiguan Allspace",31],["volkswagen","Touran",32],["volkswagen","Sharan",33],["volkswagen","Caddy",34],["volkswagen","Transporter",35],["volkswagen","Multivan",36],["volkswagen","Crafter",37],["volkswagen","Amarok",38],["volkswagen","ID.5",39],["volkswagen","ID.6",40],["volkswagen","ID.7",41],["volkswagen","Passat CC",42],["toyota","Aygo",30],["toyota","Verso",33],["toyota","Prius+",34],["toyota","Highlander",35],["toyota","Hilux",36],["toyota","Proace",37],["toyota","Yaris Cross",38],["toyota","Corolla Cross",39],["toyota","bZ4X",40],["toyota","GR86",41],["toyota","Supra",42],["toyota","4Runner",43],["kia","Picanto",30],["kia","K8",33],["kia","Stonic",34],["kia","XCeed",35],["kia","Telluride",38],["kia","Niro",39],["kia","EV3",40],["kia","EV6",41],["kia","EV9",42],["kia","Carnival",43],["hyundai","i10",30],["hyundai","i40",33],["hyundai","Accent",36],["hyundai","Bayon",37],["hyundai","Kona",38],["hyundai","Palisade",41],["hyundai","Ioniq 5",42],["hyundai","Ioniq 6",43],["hyundai","Staria",44],["nissan","Murano",35],["nissan","Navara",37],["nissan","Ariya",39],["nissan","Almera",40],["nissan","Teana",41],["mazda","Mazda2",30],["mazda","Mazda3",31],["mazda","Mazda6",32],["mazda","CX-30",34],["mazda","CX-50",36],["mazda","CX-60",37],["mazda","MX-5",39],["honda","ZR-V",35],["honda","Pilot",36],["honda","Odyssey",37],["honda","e:Ny1",38],["skoda","Citigo",30],["skoda","Roomster",31],["skoda","Yeti",32],["skoda","Enyaq",33],["skoda","Elroq",34],["skoda","Superb Combi",35],["skoda","Octavia Combi",36],["renault","Twingo",30],["renault","Scenic",31],["renault","Grand Scenic",32],["renault","Arkana",33],["renault","Austral",34],["renault","Espace",35],["renault","Kangoo",36],["renault","Trafic",37],["renault","Master",38],["renault","Zoe",39],["renault","Rafale",40],["ford","Ka",30],["ford","B-Max",31],["ford","C-Max",32],["ford","S-Max",33],["ford","Galaxy",34],["ford","Edge",35],["ford","Bronco",36],["ford","Ranger",37],["ford","Transit",38],["ford","Mustang Mach-E",39],["ford","Tourneo Custom",40],["volvo","C30",30],["volvo","C40",31],["volvo","EX30",32],["volvo","EX40",33],["volvo","EX90",34],["volvo","V50",35],["volvo","V70",36],["volvo","XC70",37],["peugeot","107",30],["peugeot","108",31],["peugeot","4008",33],["peugeot","508 RXH",35],["peugeot","Rifter",36],["peugeot","Partner",37],["peugeot","Expert",38],["peugeot","Traveller",39],["citroen","C1",30],["citroen","C2",31],["citroen","C6",32],["citroen","Cactus",33],["citroen","C3 Aircross",34],["citroen","C5 Aircross",35],["citroen","C-Elysee",36],["citroen","Jumpy",37],["citroen","SpaceTourer",38],["opel","Adam",30],["opel","Agila",31],["opel","Antara",32],["opel","Combo",33],["opel","Crossland X",34],["opel","Frontera",35],["opel","Frontera Electric",36],["opel","Zafira",37],["opel","Zafira Life",38],["opel","Grandland X",39],["byd","Dolphin",30],["byd","Dolphin Surf",31],["byd","Atto 3",32],["byd","Atto 2",33],["byd","Seal",34],["byd","Seal U",35],["byd","Sealion 7",36],["byd","Han",37],["byd","Tang",38],["byd","Song Plus",39],["byd","Song Pro",40],["byd","Qin Plus",41],["byd","Destroyer 05",42],["byd","Seagull",43],["byd","Yuan Plus",44],["byd","e2",45],["byd","e6",46],["byd","F3",47],["byd","Shark",48],["geely","Emgrand",30],["geely","Coolray",31],["geely","Atlas",32],["geely","Atlas Pro",33],["geely","Monjaro",34],["geely","Tugella",35],["geely","Okavango",36],["geely","Geometry C",37],["geely","Geometry E",38],["geely","Galaxy E5",39],["geely","Galaxy L7",40],["geely","Galaxy Starship 7",41],["geely","Preface",42],["geely","Boyue",43],["chery","Tiggo 2",30],["chery","Tiggo 3",31],["chery","Tiggo 4",32],["chery","Tiggo 4 Pro",33],["chery","Tiggo 7",34],["chery","Tiggo 7 Pro",35],["chery","Tiggo 8",36],["chery","Tiggo 8 Pro",37],["chery","Tiggo 9",38],["chery","Arrizo 5",39],["chery","Arrizo 6",40],["chery","Arrizo 8",41],["chery","Exeed TXL",42],["haval","H2",30],["haval","H5",31],["haval","H6",32],["haval","H6 GT",33],["haval","H7",34],["haval","H9",35],["haval","Jolion",36],["haval","Dargo",37],["haval","Dargo X",38],["haval","F7",39],["haval","F7x",40],["haval","M6",41],["haval","Big Dog",42],["haval","Xiaolong Max",43],["great-wall","Wingle 5",30],["great-wall","Wingle 7",31],["great-wall","Poer",32],["great-wall","Poer KingKong",33],["great-wall","Cannon",34],["great-wall","Cannon Alpha",35],["great-wall","Ora 03",36],["great-wall","Ora 07",37],["tank","Tank 300",30],["tank","Tank 400",31],["tank","Tank 500",32],["tank","Tank 700",33],["zeekr","001",30],["zeekr","001 FR",31],["zeekr","007",32],["zeekr","009",33],["zeekr","X",34],["zeekr","7X",35],["zeekr","Mix",36],["li-auto","L6",30],["li-auto","L7",31],["li-auto","L8",32],["li-auto","L9",33],["li-auto","Mega",34],["li-auto","i6",35],["li-auto","i8",36],["nio","ET5",30],["nio","ET5 Touring",31],["nio","ET7",32],["nio","ES6",33],["nio","ES7",34],["nio","ES8",35],["nio","EC6",36],["nio","EC7",37],["nio","EL6",38],["nio","EL7",39],["nio","EL8",40],["xpeng","G3",30],["xpeng","G6",31],["xpeng","G9",32],["xpeng","P5",33],["xpeng","P7",34],["xpeng","P7+",35],["xpeng","X9",36],["xpeng","Mona M03",37],["hongqi","H5",30],["hongqi","H6",31],["hongqi","H9",32],["hongqi","HS3",33],["hongqi","HS5",34],["hongqi","HS7",35],["hongqi","E-HS9",36],["hongqi","E-QM5",37],["hongqi","HQ9",38],["changan","Alsvin",30],["changan","Eado",31],["changan","Lamore",32],["changan","UNI-T",33],["changan","UNI-K",34],["changan","UNI-V",35],["changan","CS35 Plus",36],["changan","CS55 Plus",37],["changan","CS75 Plus",38],["changan","CS85 Coupe",39],["changan","CS95",40],["changan","Deepal S05",41],["changan","Deepal S07",42],["changan","Lumin",43],["gac","GS3",30],["gac","GS4",31],["gac","GS8",32],["gac","Empow",33],["gac","Emkoo",34],["gac","Aion S",35],["gac","Aion Y",36],["gac","Aion V",37],["gac","Aion LX",38],["gac","Hyptec HT",39],["jac","J7",30],["jac","JAC JS3",31],["jac","JS4",32],["jac","JS6",33],["jac","JS8",34],["jac","T6",35],["jac","T8",36],["jac","T9",37],["jac","iEV7S",38],["jac","E-JS1",39],["dongfeng","Aeolus Yixuan",30],["dongfeng","Aeolus Shine",31],["dongfeng","Fengon 500",32],["dongfeng","Fengon 580",33],["dongfeng","Fengon  ix5",34],["dongfeng","Huge",35],["dongfeng","Mage",36],["dongfeng","M-Hero 917",37],["dongfeng","Box",38],["dongfeng","Voyah Free",39],["faw","Bestune T33",30],["faw","Bestune T55",31],["faw","Bestune T77",32],["faw","Bestune T90",33],["faw","Bestune B70",34],["faw","Hongqi H5",35],["faw","Hongqi HS5",36],["bestune","T33",30],["bestune","T55",31],["bestune","T77",32],["bestune","T90",33],["bestune","B70",34],["bestune","B50",35],["bestune","NAT",36],["baic","X35",30],["baic","X55",31],["baic","X7",32],["baic","BJ40",33],["baic","BJ60",34],["baic","BJ80",35],["baic","EU5",36],["baic","U5 Plus",37],["baic","Beijing X3",38],["jetour","X70",30],["jetour","X70 Plus",31],["jetour","X90",32],["jetour","X90 Plus",33],["jetour","Dashing",34],["jetour","T2",35],["jetour","Traveller",36],["jetour","X50",37],["jetour","Shanhai L6",38],["jetour","Shanhai T2",39],["exeed","LX",30],["exeed","TXL",31],["exeed","VX",32],["exeed","RX",33],["exeed","Yaoguang",34],["exeed","Sterra ES",35],["exeed","Sterra ET",36],["omoda","C5",30],["omoda","C7",31],["omoda","E5",32],["jaecoo","J5",30],["jaecoo","J7",31],["jaecoo","J8",32],["leapmotor","T03",30],["leapmotor","C10",31],["leapmotor","C11",32],["leapmotor","C16",33],["leapmotor","B10",34],["leapmotor","C01",35],["lynk-co","01",30],["lynk-co","02",31],["lynk-co","03",32],["lynk-co","05",33],["lynk-co","06",34],["lynk-co","07",35],["lynk-co","08",36],["lynk-co","09",37],["lynk-co","Z10",38],["avatr","06",30],["avatr","07",31],["avatr","11",32],["avatr","12",33],["voyah","Free",30],["voyah","Dream",31],["voyah","Passion",32],["voyah","Courage",33],["wuling","Hongguang Mini EV",30],["wuling","Air EV",31],["wuling","Bingo",32],["wuling","Starlight",33],["wuling","Cloud EV",34],["wuling","Victory",35],["mg","MG3",30],["mg","MG4",31],["mg","MG5",32],["mg","MG6",33],["mg","MG7",34],["mg","ZS",35],["mg","HS",36],["mg","Marvel R",37],["mg","Cyberster",38],["mg","One",39],["maxus","D60",30],["maxus","D90",31],["maxus","G10",32],["maxus","G20",33],["maxus","G50",34],["maxus","Mifa 5",35],["maxus","Mifa 7",36],["maxus","Mifa 9",37],["maxus","T60",38],["maxus","T90",39],["maxus","Deliver 9",40],["maxus","eDeliver 3",41],["foton","Tunland",30],["foton","Sauvana",31],["foton","Toano",32],["foton","View",33],["foton","Aumark",34],["foton","S12",35],["seres","Seres 3",30],["seres","Seres 5",31],["seres","Seres 7",32],["seres","Aito M5",33],["seres","Aito M7",34],["seres","Aito M9",35],["polestar","Polestar 1",30],["polestar","Polestar 2",31],["polestar","Polestar 3",32],["polestar","Polestar 4",33],["tesla","Cybertruck",34],["tesla","Roadster",35],["land-rover","Freelander",31],["land-rover","Range Rover Velar",32],["land-rover","Discovery 4",34],["lada","Kalina",30],["lada","Priora",31],["lada","Samara",32],["lada","XRAY",33],["lada","Niva Travel",34],["lada","Niva Legend",35],["lada","Iskra",36],["lada","Aura",37],["gaz","ГАЗель Next",30],["gaz","ГАЗель Бизнес",31],["gaz","Валдай",32],["gaz","ГАЗон Next",33],["gaz","Садко Next",34],["uaz","Профи",30],["uaz","Карго",31],["uaz","Патриот Пикап",32],["aito","M5",200],["aito","M7",201],["aito","M9",202],["aiways","U5",200],["aiways","U6",201],["baojun","510",200],["baojun","530",201],["baojun","KiWi EV",202],["baojun","Yep",203],["chevrolet","Aveo",200],["chevrolet","Camaro",201],["chevrolet","Captiva",202],["chevrolet","Cruze",203],["chevrolet","Equinox",204],["chevrolet","Lacetti",205],["chevrolet","Malibu",206],["chevrolet","Orlando",207],["chevrolet","Spark",208],["chevrolet","Tahoe",209],["chevrolet","Trailblazer",210],["daewoo","Espero",200],["daewoo","Gentra",201],["daewoo","Lanos",202],["daewoo","Leganza",203],["daewoo","Matiz",204],["daewoo","Nexia",205],["dacia","Duster",200],["dacia","Jogger",201],["dacia","Logan",202],["dacia","Sandero",203],["dacia","Spring",204],["dodge","Caliber",200],["dodge","Challenger",201],["dodge","Charger",202],["dodge","Durango",203],["dodge","Journey",204],["dodge","RAM",205],["isuzu","D-Max",200],["isuzu","MU-X",201],["isuzu","Trooper",202],["infiniti","EX",200],["infiniti","FX",201],["infiniti","G",202],["infiniti","M",203],["infiniti","Q30",204],["infiniti","Q50",205],["infiniti","QX50",206],["infiniti","QX60",207],["infiniti","QX70",208],["jaguar","E-Pace",200],["jaguar","F-Pace",201],["jaguar","F-Type",202],["jaguar","I-Pace",203],["jaguar","XE",204],["jaguar","XF",205],["jaguar","XJ",206],["rover","25",200],["rover","45",201],["rover","75",202],["rover","Freelander",203],["seat","Alhambra",200],["seat","Arona",201],["seat","Ateca",202],["seat","Ibiza",203],["seat","Leon",204],["seat","Toledo",205],["subaru","BRZ",200],["subaru","Forester",201],["subaru","Impreza",202],["subaru","Legacy",203],["subaru","Outback",204],["subaru","XV",205],["suzuki","Grand Vitara",200],["suzuki","Jimny",201],["suzuki","SX4",202],["suzuki","Swift",203],["suzuki","Vitara",204],["zaz","Chance",200],["zaz","Forza",201],["zaz","Lanos",202],["zaz","Sens",203],["zaz","Slavuta",204],["zil","130",200],["zil","131",201],["zil","4331",202],["zil","5301",203],["kamaz","4310",200],["kamaz","4326",201],["kamaz","5320",202],["kamaz","5490",203],["kamaz","65115",204],["kamaz","6520",205],["maz","4370",200],["maz","5336",201],["maz","5440",202],["maz","5551",203],["maz","6312",204],["maz","6430",205],["москвич","3",200],["москвич","3e",201],["москвич","6",202],["москвич","2141",203],["мото-другие","Другой мотоцикл",200]
["mercedes-benz","A-Class Sedan",300],["mercedes-benz","A-Class Limousine",301],["mercedes-benz","B-Class Sports Tourer",302],["mercedes-benz","C-Class Coupe",303],["mercedes-benz","C-Class Cabriolet",304],["mercedes-benz","C-Class Estate",305],["mercedes-benz","C-Class All-Terrain",306],["mercedes-benz","E-Class Coupe",307],["mercedes-benz","E-Class Cabriolet",308],["mercedes-benz","E-Class Estate",309],["mercedes-benz","E-Class All-Terrain",310],["mercedes-benz","S-Class Coupe",311],["mercedes-benz","S-Class Cabriolet",312],["mercedes-benz","S-Class Maybach",313],["mercedes-benz","Maybach S-Class",314],["mercedes-benz","Maybach GLS",315],["mercedes-benz","CLA Shooting Brake",316],["mercedes-benz","CLS Shooting Brake",317],["mercedes-benz","GLA Coupe",318],["mercedes-benz","GL",319],["mercedes-benz","M-Class",320],["mercedes-benz","ML",321],["mercedes-benz","R-Class",322],["mercedes-benz","G-Class Cabriolet",323],["mercedes-benz","G-Class Professional",324],["mercedes-benz","SL",325],["mercedes-benz","SLK",326],["mercedes-benz","SLC",327],["mercedes-benz","CLK",328],["mercedes-benz","CL",329],["mercedes-benz","CLC",330],["mercedes-benz","Vaneo",331],["mercedes-benz","Viano",332],["mercedes-benz","Vito Tourer",333],["mercedes-benz","Vito Mixto",334],["mercedes-benz","Sprinter Classic",335],["mercedes-benz","Sprinter Tourer",336],["mercedes-benz","Citan",337],["mercedes-benz","T-Class",338],["mercedes-benz","EQT",339],["mercedes-benz","EQV",340],["mercedes-benz","EQE SUV",341],["mercedes-benz","EQS SUV",342],["mercedes-benz","EQG",343],["mercedes-benz","AMG A 35",344],["mercedes-benz","AMG A 45",345],["mercedes-benz","AMG C 43",346],["mercedes-benz","AMG C 63",347],["mercedes-benz","AMG E 53",348],["mercedes-benz","AMG E 63",349],["mercedes-benz","AMG G 63",350],["mercedes-benz","AMG GT 4-Door",351],["mercedes-benz","AMG SL",352],["mercedes-benz","X-Class",353],["mercedes-benz","190 E",354],["mercedes-benz","200",355],["mercedes-benz","220",356],["mercedes-benz","230",357],["mercedes-benz","240",358],["mercedes-benz","250",359],["mercedes-benz","260",360],["mercedes-benz","280",361],["mercedes-benz","300",362],["mercedes-benz","320",363],["mercedes-benz","350",364],["mercedes-benz","400",365],["mercedes-benz","420",366],["mercedes-benz","450",367],["mercedes-benz","500",368],["mercedes-benz","560",369],["mercedes-benz","600",370],["mercedes-benz","W123",371],["mercedes-benz","W124",372],["mercedes-benz","W126",373],["mercedes-benz","W140",374],["mercedes-benz","W201",375],["mercedes-benz","W202",376],["mercedes-benz","W203",377],["mercedes-benz","W204",378],["mercedes-benz","W205",379],["mercedes-benz","W206",380],["mercedes-benz","W210",381],["mercedes-benz","W211",382],["mercedes-benz","W212",383],["mercedes-benz","W213",384],["mercedes-benz","W214",385],["mercedes-benz","W220",386],["mercedes-benz","W221",387],["mercedes-benz","W222",388],["mercedes-benz","W223",389],["mercedes-benz","W163",390],["mercedes-benz","W164",391],["mercedes-benz","W166",392],["mercedes-benz","W167",393],["mercedes-benz","W463",394],["mercedes-benz","W464",395],].map(([make_slug,name,sort_order])=>({make_slug,name,sort_order}));
window.POKUPAI_VEHICLE_MAKES=DEFAULT_VEHICLE_MAKES;
let marketVehicleModels=DEFAULT_VEHICLE_MODELS;
function getVehicleMakes(){
  const rows=Array.isArray(window.POKUPAI_VEHICLE_MAKES)?window.POKUPAI_VEHICLE_MAKES:[];
  return rows.filter(item=>item&&item.slug&&item.name).length?rows.filter(item=>item&&item.slug&&item.name):DEFAULT_VEHICLE_MAKES;
}
function getVehicleModels(){
  const rows=Array.isArray(marketVehicleModels)?marketVehicleModels:[];
  return rows.filter(item=>item&&item.make_slug&&item.name).length?rows.filter(item=>item&&item.make_slug&&item.name):DEFAULT_VEHICLE_MODELS;
}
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
  const make=getVehicleMakes().find(item=>item.name===makeName);
  select.replaceChildren(new Option(makeName?"Выберите модель":"Сначала выберите марку",""));
  if(make)getVehicleModels().filter(model=>model.make_slug===make.slug).forEach(model=>select.add(new Option(model.name,model.name)));
  select.disabled=!make||!getVehicleModels().some(model=>model.make_slug===make.slug);
  if(current)select.value=current;
}
function fillVehicleMakeOptions(select){
  if(!select)return;
  const current=select.value;
  const makes=getVehicleMakes();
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
  const make=getVehicleMakes().find(item=>item.name===makeName);
  const models=make?getVehicleModels().filter(item=>item.make_slug===make.slug).map(item=>item.name):[];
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
    if(make)setListingSelectOptions(make,"Выберите марку",getVehicleMakes().map(item=>item.name),!getVehicleMakes().length);
    if(model)fillListingVehicleModelOptions(model,make?.value||"");
  }
  if(category==="Автозапчасти и аксессуары"){
    const make=attributeHost.querySelector('[data-listing-attribute="vehicle_make"]');
    const model=attributeHost.querySelector('[data-listing-attribute="vehicle_model"]');
    if(make)setListingSelectOptions(make,"Любая марка",getVehicleMakes().map(item=>item.name),false);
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
    setListingSelectOptions(make,"Выберите марку",getVehicleMakes().map(item=>item.name),!(window.POKUPAI_VEHICLE_MAKES||[]).length);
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
