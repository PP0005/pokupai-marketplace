(()=> {
const params=new URLSearchParams(location.search);
const id=params.get("listing");
if(!id)return;
const main=document.querySelector("main");
if(!main)return;
main.replaceChildren();
const page=document.createElement("section");
page.className="listing-page";
page.innerHTML='<a class="listing-back" href="index.html#featured">← Назад к объявлениям</a><div id="listingPageContent" class="listing-page-content"><div class="listing-page-loading">Загружаем объявление…</div></div>';
main.append(page);
const root=page.querySelector("#listingPageContent");
const config=window.POKUPAI_CONFIG||{};
const api=config.supabaseUrl?.replace(/\/$/,"");
const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const price=(v,n)=>v===0?"Бесплатно":v!==null&&v!==undefined&&v!==""?new Intl.NumberFormat("ru-BY").format(Number(v))+" BYN":n||"Цена договорная";
function fail(message){root.innerHTML='<div class="listing-page-error"><h1>Не удалось открыть объявление</h1><p>'+esc(message)+'</p><a class="sell-btn" href="index.html#featured">Вернуться к объявлениям</a></div>';}
async function revealContact(button,output){
 button.disabled=true;button.textContent="Загружаем контакт…";output.textContent="";
 try{
  const response=await fetch(api+"/rest/v1/rpc/get_listing_contact",{method:"POST",headers:{apikey:config.supabaseAnonKey,Authorization:"Bearer "+config.supabaseAnonKey,"Content-Type":"application/json"},body:JSON.stringify({p_listing_id:id})});
  const result=await response.json().catch(()=>[]);
  if(!response.ok)throw new Error(response.status===404||response.status===400?"Функция контактов ещё не подключена к базе.":"Не удалось получить контакт продавца.");
  const contact=Array.isArray(result)?result[0]:result;
  if(!contact?.phone)throw new Error("Продавец не указал телефон или объявление больше не опубликовано.");
  const name=document.createElement("strong");name.className="listing-contact-name";name.textContent=contact.contact_name||"Продавец";
  const phone=document.createElement("a");phone.className="listing-contact-phone";phone.textContent=contact.phone;phone.href="tel:"+String(contact.phone).replace(/[^\d+]/g,"");
  output.replaceChildren(name,phone);button.hidden=true;
 }catch(error){output.textContent=error.message||"Не удалось получить контакт.";button.disabled=false;button.textContent="Показать телефон";}
}
async function start(){
 if(!api||!config.supabaseAnonKey){fail("Не настроено подключение к базе данных.");return;}
 try{
  const query=new URLSearchParams({select:"id,title,category,subcategory,offer_type,description,price,price_note,city,district,region,condition,photo_url,attributes,created_at",id:"eq."+id,status:"eq.published"});
  const response=await fetch(api+"/rest/v1/listings?"+query.toString(),{headers:{apikey:config.supabaseAnonKey,Authorization:"Bearer "+config.supabaseAnonKey}});
  if(!response.ok)throw new Error("Ошибка загрузки. Попробуйте обновить страницу.");
  const rows=await response.json();
  if(!rows.length){fail("Объявление не найдено или ещё не опубликовано.");return;}
  const item=rows[0];
  const attrs=Object.entries(item.attributes||{}).filter(([,v])=>v!==null&&v!==undefined&&v!=="").map(([k,v])=>'<div class="listing-page-attribute"><span>'+esc(k)+'</span><strong>'+esc(v)+'</strong></div>').join("");
  const place=[item.city,item.district,item.region].filter(Boolean).join(" · ");
  root.innerHTML='<section class="listing-page-card"><div class="listing-page-gallery">'+(item.photo_url&&/^https:\/\//i.test(item.photo_url)?'<img src="'+esc(item.photo_url)+'" alt="'+esc(item.title||"Фото объявления")+'">':'<div class="listing-page-no-photo">ПОКУПАЙ</div>')+'</div><div class="listing-page-info"><div class="listing-page-price">'+esc(price(item.price,item.price_note))+'</div><h1>'+esc(item.title||"Объявление")+'</h1><p class="listing-page-meta">'+esc([place,item.category,item.subcategory].filter(Boolean).join(" · "))+'</p><div class="listing-page-section"><h2>Описание</h2><p class="listing-page-description">'+esc(item.description||"Продавец не добавил описание.")+'</p></div>'+(attrs?'<div class="listing-page-section"><h2>Характеристики</h2><div class="listing-page-attributes">'+attrs+'</div></div>':'')+'<div class="listing-contact-box"><h2>Связаться с продавцом</h2><p>Телефон не показывается в общем списке объявлений.</p><button class="sell-btn" type="button" id="revealListingContact">Показать телефон</button><div class="listing-contact-result" id="listingContactResult" aria-live="polite"></div></div></div></section>';
  root.querySelector("#revealListingContact").addEventListener("click",event=>revealContact(event.currentTarget,root.querySelector("#listingContactResult")));
  document.title=(item.title||"Объявление")+" — ПОКУПАЙ";
 }catch(error){fail(error.message||"Не удалось загрузить объявление.");}
}
start();
})();