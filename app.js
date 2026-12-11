const categories = [
["Автомобили","Машины, мотоциклы, запчасти","🚘","#e8e5df",["Легковые автомобили","Мотоциклы и скутеры","Грузовые автомобили","Автозапчасти","Шины и диски","Автоаксессуары","Прицепы","Спецтехника"]],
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
    <div class="category-subheading"><div><span class="eyebrow">НАВИГАЦИЯ ПО РАЗДЕЛУ</span><h3>Выберите подкатегорию</h3></div><span class="category-sub-count">${c[4].length} разделов</span></div>
    <div class="subcategory-list">${c[4].map(s=>`<button type="button" data-subcategory="${s}"><span>${s}</span><b>→</b></button>`).join("")}</div>
    <div class="category-result-panel" id="categoryResults">
      <div class="category-result-icon">⌕</div>
      <div><h3>Объявления в разделе «${c[0]}»</h3><p>Выберите подкатегорию или введите название товара, чтобы сузить поиск.</p></div>
    </div>
    <button class="category-view-back" type="button" id="backToCategories">← Все категории</button>`;
  const result=categoryView.querySelector("#categoryResults");
  const showSelection=(label)=>{
    result.innerHTML=`<div class="category-result-icon">⌕</div><div><h3>${label}</h3><p>Категория выбрана. Подключение реальных объявлений, фильтров и публикации будет следующим этапом разработки.</p></div>`;
    categoryView.querySelectorAll("[data-subcategory]").forEach(b=>b.classList.toggle("selected",b.dataset.subcategory===label));
  };
  categoryView.querySelectorAll("[data-subcategory]").forEach(b=>b.addEventListener("click",()=>showSelection(b.dataset.subcategory)));
  categoryView.querySelector("#categorySearch").addEventListener("keydown",e=>{
    if(e.key==="Enter"&&e.target.value.trim())showSelection("Поиск: "+e.target.value.trim());
  });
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
