"use strict";
// История поисков, избранное, проверка цен/акций, слежение (хранится в браузере).
(function(){
const T={
ru:{hist:"Вы искали:",clear:"очистить",fav:"Избранное",favEmpty:"Пока пусто. Нажмите ☆ на карточке товара.",check:"🔄 Проверить избранное",checking:"Проверяю…",
watch:"Следить за ценой",watchHint:"Каждый день в 7:00 проверим и сообщим, если станет дешевле или появится акция.",remove:"Убрать",add:"В избранное",inFav:"В избранном",
saved:"Сохранено",now:"Сейчас",same:"без изменений",cheaper:"Дешевле",promo:"Акция",gone:"Предложение больше не найдено",
popupT:"Новости по избранному",popupNone:"Дешевле или акций не найдено.",close:"Закрыть",auto:"Автопроверка 7:00",checkedAt:"Проверено",until:"до",noPrice:"цена не указана",
note:"Проверка идёт по нашей базе. Автопроверка срабатывает при первом заходе после 7:00."},
uk:{hist:"Ви шукали:",clear:"очистити",fav:"Обране",favEmpty:"Поки порожньо. Натисніть ☆ на картці товару.",check:"🔄 Перевірити обране",checking:"Перевіряю…",
watch:"Стежити за ціною",watchHint:"Щодня о 7:00 перевіримо й повідомимо, якщо стане дешевше або з'явиться акція.",remove:"Прибрати",add:"В обране",inFav:"В обраному",
saved:"Збережено",now:"Зараз",same:"без змін",cheaper:"Дешевше",promo:"Акція",gone:"Пропозицію більше не знайдено",
popupT:"Новини щодо обраного",popupNone:"Дешевше чи акцій не знайдено.",close:"Закрити",auto:"Автоперевірка 7:00",checkedAt:"Перевірено",until:"до",noPrice:"ціну не вказано",
note:"Перевірка йде за нашою базою. Автоперевірка спрацьовує при першому заході після 7:00."},
cs:{hist:"Hledali jste:",clear:"smazat",fav:"Oblíbené",favEmpty:"Zatím prázdné. Klepněte na ☆ u produktu.",check:"🔄 Zkontrolovat oblíbené",checking:"Kontroluji…",
watch:"Sledovat cenu",watchHint:"Každý den v 7:00 zkontrolujeme a upozorníme, když zlevní nebo bude akce.",remove:"Odebrat",add:"Do oblíbených",inFav:"V oblíbených",
saved:"Uloženo",now:"Nyní",same:"beze změny",cheaper:"Levněji",promo:"Akce",gone:"Nabídka už nenalezena",
popupT:"Novinky u oblíbených",popupNone:"Nic levnějšího ani akce nenalezeno.",close:"Zavřít",auto:"Automatická kontrola 7:00",checkedAt:"Zkontrolováno",until:"do",noPrice:"cena neuvedena",
note:"Kontrola probíhá v naší databázi. Automatická kontrola proběhne při první návštěvě po 7:00."}};
const L=()=>T[document.documentElement.lang]||T.ru;
const $=id=>document.getElementById(id);
const KF="kupi-fav-v1",KH="kupi-hist-v1",KD="kupi-lastauto-v1";
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
function el(t,c,v){const e=document.createElement(t);if(c)e.className=c;if(v!==undefined)e.textContent=v;return e}
const today=()=>new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague"}).format(new Date());
const money=v=>typeof v==="number"?v.toLocaleString(document.documentElement.lang==="cs"?"cs-CZ":"ru-RU",{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2})+" Kč":L().noPrice;
function promoNow(r){return !!(r.valid_until&&(!r.valid_from||today()>=r.valid_from)&&today()<=r.valid_until)}
let favs=load(KF,[]);

// ---- История поисков
function renderHistory(){
  const box=$("historyBox"),h=load(KH,[]);box.replaceChildren();
  if(!h.length){box.hidden=true;return}
  box.hidden=false;box.append(el("span","hist-label",L().hist));
  for(const q of h){const b=el("button","",q);b.type="button";b.onclick=()=>{$("searchInput").value=q;$("searchForm").requestSubmit()};box.append(b)}
  const c=el("button","hist-clear",L().clear);c.type="button";c.onclick=()=>{save(KH,[]);renderHistory()};box.append(c);
}
window.kupiOnSearch=function(q,data){
  window.__lastResults=data.results||[];
  if(!data.results||!data.results.length)return;
  const h=load(KH,[]).filter(x=>x.toLowerCase()!==q.toLowerCase());h.unshift(q);save(KH,h.slice(0,8));renderHistory();decorate();
};

// ---- Избранное
function snap(r){return {id:r.id,q:r.q,title:r.title,store:(r.store&&(r.store.name||r.store.chain))||"",price:typeof r.price==="number"?r.price:null,promo:promoNow(r),until:r.valid_until||null,watch:false,savedAt:today(),url:r.source_url}}
function decorate(){
  document.querySelectorAll("#results .result-card[data-obs]").forEach(card=>{
    if(card.querySelector(".fav-btn"))return;
    const id=card.dataset.obs,b=el("button","fav-btn");b.type="button";
    const upd=()=>{const on=favs.some(f=>f.id===id);b.textContent=on?"★":"☆";b.title=on?L().inFav:L().add;b.setAttribute("aria-pressed",String(on));b.setAttribute("aria-label",b.title)};
    b.onclick=()=>{
      if(favs.some(f=>f.id===id))favs=favs.filter(f=>f.id!==id);
      else{const rec=(window.__lastResults||[]).find(r=>r.id===id);if(rec)favs.push(snap({...rec,q:card.dataset.q}))}
      save(KF,favs);upd();renderFav();
    };
    upd();card.prepend(b);
  });
}
function renderFav(res){
  const box=$("favorites"),t=L();box.replaceChildren();
  const head=el("div","section-title"),hl=el("div");hl.append(el("h2","",t.fav));head.append(hl);
  head.append(el("span","count",String(favs.length)));box.append(head);
  if(!favs.length){box.append(el("p","section-intro",t.favEmpty));return}
  const btn=el("button","check-btn",t.check);btn.type="button";btn.id="checkFav";btn.onclick=()=>checkAll(false);box.append(btn);
  box.append(el("p","section-intro fav-note",t.note+" "+t.watchHint));
  const grid=el("div","fav-list");
  for(const f of favs){
    const row=el("article","fav-item"),top=el("div","fav-top");
    top.append(el("strong","",f.title));const rm=el("button","fav-rm","✕");rm.type="button";rm.title=t.remove;rm.setAttribute("aria-label",t.remove);
    rm.onclick=()=>{favs=favs.filter(x=>x.id!==f.id);save(KF,favs);renderFav();decorate();document.querySelectorAll(".fav-btn").forEach(x=>x.remove());decorate()};top.append(rm);row.append(top);
    row.append(el("div","fav-sub",f.store+" · "+t.saved+": "+money(f.price)+(f.promo?" · "+t.promo:"")));
    const r=res&&res[f.id];
    if(r){const line=el("div","fav-res fav-"+r.kind,"");line.textContent=r.text;row.append(line)}
    const lab=el("label","watch");const cb=document.createElement("input");cb.type="checkbox";cb.checked=!!f.watch;
    cb.onchange=()=>{f.watch=cb.checked;save(KF,favs)};lab.append(cb,el("span","",t.watch));row.append(lab);
    grid.append(row);
  }
  box.append(grid);
}
async function fetchRec(f){
  const r=await fetch("/api/search?"+new URLSearchParams({q:f.q}),{headers:{Accept:"application/json"},cache:"no-store"});
  const d=await r.json();return (d.results||[]).find(x=>x.id===f.id)||null;
}
async function checkAll(onlyWatch){
  const t=L(),btn=$("checkFav");if(btn){btn.disabled=true;btn.textContent=t.checking}
  const list=favs.filter(f=>!onlyWatch||f.watch),res={},news=[];
  for(const f of list){
    let rec=null;try{rec=await fetchRec(f)}catch(_){}
    if(!rec){res[f.id]={kind:"gone",text:t.gone};continue}
    const p=typeof rec.price==="number"?rec.price:null,pr=promoNow(rec);
    const cheaper=p!==null&&f.price!==null&&p<f.price,newPromo=pr&&!f.promo;
    if(cheaper||newPromo){
      const parts=[];if(cheaper)parts.push(t.cheaper+": "+money(f.price)+" → "+money(p));
      if(newPromo)parts.push(t.promo+(rec.valid_until?" "+t.until+" "+rec.valid_until:""));
      const text=parts.join(" · ");res[f.id]={kind:"good",text:t.now+": "+text};news.push({f,text,url:rec.source_url||f.url});
      f.price=p!==null?Math.min(p,f.price??p):f.price;f.promo=pr;f.until=rec.valid_until||null;
    }else res[f.id]={kind:"same",text:t.now+": "+money(p)+" — "+t.same};
  }
  save(KF,favs);renderFav(res);
  if(!onlyWatch||news.length)popup(news,onlyWatch);
}
function popup(news,auto){
  const t=L();document.querySelector(".kupi-modal")?.remove();
  const m=el("div","kupi-modal"),b=el("div","kupi-box");m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");
  b.append(el("h3","",(auto?"🔔 ":"")+t.popupT));
  if(!news.length)b.append(el("p","",t.popupNone));
  for(const n of news){const i=el("div","kupi-news");i.append(el("strong","",n.f.title),el("div","",n.f.store),el("div","kupi-good",n.text));
    if(n.url&&/^https:\/\//.test(n.url)){const a=el("a","",">");a.href=n.url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="→";i.append(a)}b.append(i)}
  const c=el("button","check-btn",t.close);c.type="button";c.onclick=()=>m.remove();b.append(c);m.append(b);
  m.onclick=e=>{if(e.target===m)m.remove()};document.body.append(m);c.focus();
}
// ежедневная автопроверка: первый заход после 7:00 по Праге
function autoDue(){
  const parts=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Prague",hour:"numeric",hour12:false}).formatToParts(new Date());
  const h=+parts.find(p=>p.type==="hour").value%24;
  return h>=7&&load(KD,"")!==today()&&favs.some(f=>f.watch);
}
new MutationObserver(()=>{renderHistory();renderFav();decorate()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
new MutationObserver(decorate).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener("DOMContentLoaded",()=>{
  renderHistory();renderFav();decorate();
  if(autoDue()){save(KD,today());checkAll(true)}
});
window.kupiCheck=checkAll;
})();
