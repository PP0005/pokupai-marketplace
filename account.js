(()=>{
const config=window.POKUPAI_CONFIG||{},KEY="pokupai.auth.session.v1";
const status=document.querySelector("#accountStatus"),list=document.querySelector("#accountListings"),email=document.querySelector("#accountEmail");
const dialog=document.querySelector("#editListingDialog"),form=document.querySelector("#editListingForm");
let rows=[],editing=null,current=null;
const session=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null");}catch{return null;}};
current=session();
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const headers=()=>({"apikey":config.supabaseAnonKey,"Authorization":"Bearer "+(current?.access_token||config.supabaseAnonKey),"Content-Type":"application/json"});
function show(message){status.textContent=message;}
function money(value,note){return value===0?"Бесплатно":value!==null&&value!==undefined?new Intl.NumberFormat("ru-BY").format(Number(value))+" BYN":note||"Цена договорная";}
function signInRequired(){email.textContent="Для доступа к личному кабинету войдите в аккаунт.";show("Войдите или зарегистрируйтесь, чтобы просматривать свои объявления.");const b=document.createElement("a");b.className="sell-btn";b.href="index.html?login=1";b.textContent="Перейти ко входу";list.replaceChildren(b);}
async function ensureSession(){
 if(!current?.refresh_token)return current;
 if(current.expires_at>Date.now()+60000)return current;
 const response=await fetch(config.supabaseUrl.replace(/\/$/,"")+"/auth/v1/token?grant_type=refresh_token",{method:"POST",headers:{"apikey":config.supabaseAnonKey,"Content-Type":"application/json"},body:JSON.stringify({refresh_token:current.refresh_token})});
 const result=await response.json().catch(()=>({}));
 if(!response.ok||!result.access_token){localStorage.removeItem(KEY);current=null;return null;}
 current={access_token:result.access_token,refresh_token:result.refresh_token,expires_at:Date.now()+(Number(result.expires_in)||3600)*1000,user:result.user||current.user};
 localStorage.setItem(KEY,JSON.stringify(current));return current;
}
async function load(){
 current=await ensureSession();
 if(!current?.access_token||!current?.user?.id){signInRequired();return;}
 email.textContent=current.user.email||"Аккаунт ПОКУПАЙ";
 const q=new URLSearchParams({select:"id,title,category,subcategory,offer_type,description,price,price_note,city,region,status,photo_url,created_at",seller_id:"eq."+current.user.id,order:"created_at.desc"});
 const response=await fetch(config.supabaseUrl.replace(/\/$/,"")+"/rest/v1/listings?"+q,{headers:headers()});
 if(!response.ok){const detail=await response.text();throw new Error(response.status===400||response.status===404?"Структура аккаунтов ещё не подключена к базе. Требуется применить миграцию seller_accounts.":detail.slice(0,240));}
 rows=await response.json();render();
}
function render(){
 list.replaceChildren();show(rows.length?"Всего объявлений: "+rows.length:"У вас пока нет объявлений.");
 if(!rows.length){const p=document.createElement("p");p.className="account-empty";p.textContent="Подайте первое объявление — оно появится здесь после отправки.";list.append(p);return;}
 rows.forEach(item=>{
  const card=document.createElement("article");card.className="account-listing";
  const image=document.createElement("div");image.className="account-listing-image";
  if(item.photo_url){const img=document.createElement("img");img.src=item.photo_url;img.alt="";img.loading="lazy";image.append(img);}else image.textContent="ПОКУПАЙ";
  const info=document.createElement("div");info.className="account-listing-info";
  const title=document.createElement("h3");title.textContent=item.title;
  const meta=document.createElement("p");meta.textContent=[item.category,item.city].filter(Boolean).join(" · ");
  const price=document.createElement("strong");price.textContent=money(item.price,item.price_note);
  const state=document.createElement("span");state.className="account-state state-"+item.status;state.textContent=({pending:"На проверке",published:"Опубликовано",rejected:"Отклонено"}[item.status]||item.status);
  info.append(title,meta,price,state);
  const actions=document.createElement("div");actions.className="account-listing-actions";
  const edit=document.createElement("button");edit.type="button";edit.className="account-edit";edit.textContent="Изменить";edit.addEventListener("click",()=>openEdit(item));
  const del=document.createElement("button");del.type="button";del.className="account-delete";del.textContent="Удалить";del.addEventListener("click",()=>remove(item,del));
  actions.append(edit,del);card.append(image,info,actions);list.append(card);
 });
}
function openEdit(item){editing=item;form.elements.title.value=item.title||"";form.elements.price.value=item.price??item.price_note??"";form.elements.description.value=item.description||"";document.querySelector("#editStatus").textContent="";dialog.showModal();}
async function remove(item,button){
 if(!confirm("Удалить объявление «"+item.title+"»?"))return;
 button.disabled=true;
 try{
 current=await ensureSession();
 if(!current?.access_token||!current?.user?.id)throw new Error("Сессия завершилась. Войдите в аккаунт ещё раз.");
 const response=await fetch(config.supabaseUrl.replace(/\/$/,"")+"/rest/v1/listings?id=eq."+encodeURIComponent(item.id),{method:"DELETE",headers:{...headers(),"Prefer":"return=minimal"}});
 if(!response.ok)throw new Error("Не удалось удалить объявление.");rows=rows.filter(row=>row.id!==item.id);render();}
 catch(error){show(error.message);}finally{button.disabled=false;}
}
document.querySelector("#logoutBtn").addEventListener("click",async()=>{
 try{if(current?.access_token)await fetch(config.supabaseUrl.replace(/\/$/,"")+"/auth/v1/logout",{method:"POST",headers:headers()});}catch{}
 localStorage.removeItem(KEY);location.href="index.html";
});
document.querySelector("#editClose").addEventListener("click",()=>dialog.close());
form.addEventListener("submit",async event=>{
 event.preventDefault();if(!editing)return;
 const submit=form.querySelector('button[type="submit"]'),msg=document.querySelector("#editStatus");submit.disabled=true;msg.textContent="Сохраняем…";
 try{
  current=await ensureSession();
  if(!current?.access_token||!current?.user?.id)throw new Error("Сессия завершилась. Войдите в аккаунт ещё раз.");
  const raw=form.elements.price.value.trim(),numeric=/^\d+(?:[.,]\d{1,2})?$/.test(raw.replace(/\s/g,""));
  const body={title:form.elements.title.value.trim(),description:form.elements.description.value.trim(),price:numeric?Number(raw.replace(/\s/g,"").replace(",",".")):null,price_note:raw&&!numeric?raw:null,status:"pending"};
  const response=await fetch(config.supabaseUrl.replace(/\/$/,"")+"/rest/v1/listings?id=eq."+encodeURIComponent(editing.id),{method:"PATCH",headers:{...headers(),"Prefer":"return=minimal"},body:JSON.stringify(body)});
  if(!response.ok)throw new Error("Не удалось сохранить. Проверьте подключение базы и права аккаунта.");
  dialog.close();await load();show("Изменения сохранены. Объявление отправлено на повторную проверку.");
 }catch(error){msg.textContent=error.message;}finally{submit.disabled=false;}
});
load().catch(error=>show(error.message||"Не удалось загрузить личный кабинет."));
})();