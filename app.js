const categories = [
["Автомобили","Машины, мотоциклы, запчасти","🚘","#e8e5df"],
["Электроника","Телефоны, ТВ, компьютеры","🎧","#e3edf0"],
["Одежда и обувь","Одежда, обувь, сумки","👟","#f1e7e5"],
["Недвижимость","Квартиры, дома, участки","🏡","#e6eee5"],
["Мебель","Диваны, шкафы, столы","🛋️","#eee8df"],
["Детские товары","Игрушки, коляски, одежда","🧸","#f2e9dc"],
["Инструменты","Строительство и ремонт","🛠️","#e9e9e2"],
["Сад и огород","Дача, растения, техника","🪴","#e3eee2"],
["Животные","Питомцы и товары для них","🐾","#f1e8dc"],
["Спорт и отдых","Велосипеды, спортинвентарь","🚲","#e4ebf0"],
["Украшения","Часы, золото, аксессуары","💍","#f0e8ed"],
["Музыка","Инструменты и оборудование","🎸","#e9e5f0"],
["Книги","Книги, учебники, журналы","📚","#eee9df"],
["Коллекционирование","Антиквариат, монеты, редкости","🏺","#eee6dc"],
["Путешествия","Туристические товары и отдых","🎒","#e2eceb"],
["Фото и видео","Камеры, объективы, аксессуары","📷","#e8e8ed"],
["Услуги","Ремонт, мастера, перевозки","🧰","#e8ece3"],
["Работа","Вакансии и поиск сотрудников","💼","#e9e8e2"]
];
const grid=document.querySelector("#categoryGrid");
categories.slice(0,6).forEach((c,i)=>grid.insertAdjacentHTML("beforeend",`<button class="category-card" data-category="${c[0]}"><span class="category-visual" style="background:${c[3]}">${c[2]}</span><span class="category-name">${c[0]}</span><span class="category-count">${c[1]}</span></button>`));
const extra=document.querySelector("#allCategories");
categories.slice(6).forEach(c=>extra.insertAdjacentHTML("beforeend",`<button data-category="${c[0]}">${c[2]} ${c[0]}</button>`));
const toast=document.querySelector("#toast");
function notify(message){toast.textContent=message;toast.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove("show"),2600)}
function search(term){document.querySelector("#searchInput").value=term||"";document.querySelector("#searchInput").focus();notify(term?`Поиск «${term}» будет доступен после подключения объявлений.`:"Введите название товара или услуги.");}
document.querySelector("#searchForm").addEventListener("submit",e=>{e.preventDefault();search(document.querySelector("#searchInput").value.trim())});
document.querySelectorAll("[data-search]").forEach(b=>b.addEventListener("click",()=>search(b.dataset.search)));
document.querySelectorAll("[data-category]").forEach(b=>b.addEventListener("click",()=>search(b.dataset.category)));
["loginBtn","sellBtn","sellBtn2"].forEach(id=>document.getElementById(id).addEventListener("click",()=>notify("Регистрация и публикация объявлений появятся на следующем этапе.")));
document.querySelector("#menuBtn").addEventListener("click",()=>notify("Разделы сайта: категории, поиск и размещение объявлений."));