const categories = [
["Автомобили","Легковые и коммерческие авто, мотоциклы и запчасти","🚘","#e8e5df",["Легковые автомобили","Электромобили и гибриды","Мотоциклы и скутеры","Грузовые автомобили","Микроавтобусы и автобусы","Автозапчасти","Шины и диски","Автоаксессуары","Прицепы","Спецтехника","Автомобили на запчасти","Аренда автомобилей"]],
["Электроника","Телефоны, ТВ, компьютеры","🎧","#e3edf0",["Мобильные телефоны","Компьютеры","Ноутбуки","Телевизоры","Аудиотехника","Игровые приставки","Планшеты","Бытовая техника"]],
["Одежда и обувь","Одежда, обувь, сумки","👟","#f1e7e5",["Женская одежда","Мужская одежда","Детская одежда","Обувь","Сумки и аксессуары","Верхняя одежда","Спецодежда"]],
["Недвижимость","Квартиры, дома, участки","🏡","#e6eee5",["Квартиры на продажу","Квартиры в аренду","Комнаты","Дома и коттеджи","Дачи","Земельные участки","Коммерческая недвижимость","Гаражи и парковки"]],
["Мебель","Диваны, шкафы, столы","🛋️","#eee8df",["Диваны и кресла","Кровати и матрасы","Шкафы","Столы и стулья","Кухонная мебель","Детская мебель","Мебель для офиса"]],
["Детские товары","Игрушки, коляски, одежда","🧸","#f2e9dc",["Коляски","Автокресла","Игрушки","Детская одежда","Кроватки","Школьные товары","Товары для кормления"]],
["Инструменты","Строительство и ремонт","🛠️","#e9e9e2",["Электроинструмент","Ручной инструмент","Строительное оборудование","Сантехника","Электрика","Отделочные материалы"]],
["Сад и огород","Дача, растения, техника","🪴","#e3eee2",["Садовая техника","Растения и саженцы","Семена","Теплицы","Садовая мебель","Инвентарь для огорода"]],
["Животные","Питомцы и товары для них","🐾","#f1e8dc",["Собаки","Кошки","Птицы","Аквариумистика","Грызуны","Корма","Аксессуары и уход"]],
["Спорт и отдых","Велосипеды, спортинвентарь","🚲","#e4ebf0",["Велосипеды","Самокаты","Фитнес","Туризм и кемпинг","Зимний спорт","Рыбалка","Охота","Спортивная одежда"]],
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
        <label>Марка<select id="autoMake"><option value="">Любая марка</option><option>BMW</option><option>Audi</option><option>Mercedes-Benz</option><option>Volkswagen</option><option>Opel</option><option>Toyota</option><option>Renault</option><option>Ford</option><option>Škoda</option><option>Volvo</option><option>Другие</option></select></label>
        <label>Модель<input id="autoModel" type="text" placeholder="Например, 3 Series"></label>
        <label>Цена от, BYN<input id="autoPriceMin" type="number" min="0" placeholder="Любая"></label>
        <label>Цена до, BYN<input id="autoPriceMax" type="number" min="0" placeholder="Любая"></label>
        <label>Год от<select id="autoYear"><option value="">Любой год</option>${Array.from({length:35},(_,i)=>2026-i).map(y=>`<option>${y}</option>`).join("")}</select></label>
        <label>Тип топлива<select id="autoFuel"><option value="">Любое</option><option>Бензин</option><option>Дизель</option><option>Гибрид</option><option>Электро</option><option>Газ</option></select></label>
        <label>Коробка передач<select id="autoGear"><option value="">Любая</option><option>Механика</option><option>Автомат</option><option>Робот</option><option>Вариатор</option></select></label>
        <label>Состояние<select id="autoCondition"><option value="">Любое</option><option>Новый</option><option>С пробегом</option><option>Не на ходу</option></select></label>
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
        <label>Бренд<select id="electronicsBrand"><option value="">Любой бренд</option><option>Apple</option><option>Samsung</option><option>Xiaomi</option><option>Huawei</option><option>Lenovo</option><option>HP</option><option>ASUS</option><option>Acer</option><option>LG</option><option>Sony</option><option>Другой</option></select></label>
        <label>Цена от, BYN<input id="electronicsPriceMin" type="number" min="0" placeholder="Любая"></label>
        <label>Цена до, BYN<input id="electronicsPriceMax" type="number" min="0" placeholder="Любая"></label>
        <label>Состояние<select id="electronicsCondition"><option value="">Любое</option><option>Новое</option><option>Как новое</option><option>Б/у</option><option>На запчасти</option></select></label>
        <label>Гарантия<select id="electronicsWarranty"><option value="">Не важно</option><option>Есть гарантия</option><option>Без гарантии</option></select></label>
        <label>Город<select id="electronicsCity"><option value="">Вся Беларусь</option><option>Минск</option><option>Брест</option><option>Витебск</option><option>Гомель</option><option>Гродно</option><option>Могилёв</option></select></label>
      </div><button type="button" class="electronics-filter-submit" id="electronicsFilterSubmit">Найти электронику <span>→</span></button>`;
    categoryView.insertBefore(panel,categoryView.querySelector(".category-subheading"));
  }
  const result=categoryView.querySelector("#categoryResults");
  if(c[0]==="Электроника"){
    categoryView.querySelector("#electronicsFilterSubmit").addEventListener("click",()=>{
      const fields=[["Тип устройства","electronicsType"],["Бренд","electronicsBrand"],["Цена от","electronicsPriceMin"],["Цена до","electronicsPriceMax"],["Состояние","electronicsCondition"],["Гарантия","electronicsWarranty"],["Город","electronicsCity"]];
      const values=fields.map(([label,id])=>[label,categoryView.querySelector("#"+id).value]).filter(item=>item[1]);
      if(values.length){
        result.innerHTML=`<div class="category-result-icon">⌕</div><div><h3>Параметры электроники выбраны</h3><p>${values.map(item=>item[0]+": "+item[1]).join(" · ")}. Поиск подготовлен; для реальной выдачи подключим базу объявлений.</p></div>`;
        result.scrollIntoView({behavior:"smooth",block:"center"});
      }else notify("Выберите хотя бы один параметр для поиска электроники.");
    });
  }
  const showSelection=(label)=>{
    result.innerHTML=`<div class="category-result-icon">⌕</div><div><h3>${label}</h3><p>Категория выбрана. Подключение реальных объявлений, фильтров и публикации будет следующим этапом разработки.</p></div>`;
    categoryView.querySelectorAll("[data-subcategory]").forEach(b=>b.classList.toggle("selected",b.dataset.subcategory===label));
  };
  categoryView.querySelectorAll("[data-subcategory]").forEach(b=>b.addEventListener("click",()=>showSelection(b.dataset.subcategory)));
  categoryView.querySelector("#categorySearch").addEventListener("keydown",e=>{
    if(e.key==="Enter"&&e.target.value.trim())showSelection("Поиск: "+e.target.value.trim());
  });
  if(c[0]==="Недвижимость"){
    categoryView.querySelector("#propertyFilterSubmit").addEventListener("click",()=>{
      const ids=["propertyDeal","propertyType","propertyPriceMin","propertyPriceMax","propertyRooms","propertyAreaMin","propertyAreaMax","propertyCondition"];
      const values=ids.map(id=>{const el=categoryView.querySelector("#"+id);return [el.closest("label").firstChild.textContent.trim(),el.value];}).filter(item=>item[1]);
      if(values.length){
        result.innerHTML=`<div class="category-result-icon">⌂</div><div><h3>Параметры недвижимости выбраны</h3><p>${values.map(item=>item[0]+": "+item[1]).join(" · ")}. Реальные объявления подключим к базе на следующем этапе.</p></div>`;
        result.scrollIntoView({behavior:"smooth",block:"center"});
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
      notify(values.length?"Параметры подбора сохранены на странице. Подключение выдачи объявлений — следующий этап.":"Выберите хотя бы один параметр для подбора автомобиля.");
      if(values.length) result.scrollIntoView({behavior:"smooth",block:"center"});
    });
  }
  categoryView.querySelector("#postInCategory").addEventListener("click",()=>notify("Выбрана категория «"+c[0]+"». Форму публикации подключим следующим этапом."));
  categoryView.querySelector("#backToCategories").addEventListener("click",()=>{
    categoryView.hidden=true;
    document.querySelector("#categories").scrollIntoView({behavior:"smooth"});
  });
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
  if(button)notify("Подборка «"+button.dataset.special+"» появится после подключения объявлений.");
});
function search(term){
  document.querySelector("#searchInput").value=term||"";
  document.querySelector("#searchInput").focus();
  if(term)document.querySelector("#categories").scrollIntoView({behavior:"smooth",block:"start"});
  notify(term?`Запрос «${term}» подготовлен. Реальные результаты появятся после подключения базы объявлений.`:"Введите название товара или услуги.");
}
document.querySelector("#searchForm").addEventListener("submit",e=>{
  e.preventDefault();search(document.querySelector("#searchInput").value.trim());
});
document.querySelectorAll("[data-search]").forEach(b=>b.addEventListener("click",()=>search(b.dataset.search)));
document.querySelectorAll(".popular-tags button").forEach(b=>b.addEventListener("click",()=>search(b.textContent.trim())));
["loginBtn","sellBtn","sellBtn2"].forEach(id=>{
  const button=document.getElementById(id);
  if(button)button.addEventListener("click",()=>notify("Регистрация и публикация объявлений появятся на следующем этапе."));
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
