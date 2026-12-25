"use strict";
// Все магазины Чехии (справочник из OpenStreetMap): город, сеть, ближайшие по GPS (по кнопке).
(function(){
const T={
ru:{t:"Каталог магазинов Чехии",intro:"Ради нужного товара можно поехать и далеко. Выберите город или нажмите «Ближайшие». Это справочник точек, не наличие товара.",city:"Город",cityPh:"Например, Liberec",chain:"Сеть",all:"Все сети",near:"📍 Ближайшие ко мне",more:n=>"Показать ещё (осталось "+n+")",found:n=>"Найдено: "+n,none:"Ничего не найдено. Выберите город из подсказок.",km:"км",gps:"Определяю, где вы…",gpsErr:"Не удалось определить место. Выберите город.",src:"Справочник неполный. Источник карточки указан ниже. Данные карт: ",osm:"Источник: OpenStreetMap",official:"Источник: официальный каталог",mixed:"Официальный каталог, координаты: OpenStreetMap",unknown:"Источник не указан"},
uk:{t:"Каталог магазинів Чехії",intro:"Заради потрібного товару можна поїхати й далеко. Оберіть місто або натисніть «Найближчі». Це довідник точок, не наявність товару.",city:"Місто",cityPh:"Наприклад, Liberec",chain:"Мережа",all:"Усі мережі",near:"📍 Найближчі до мене",more:n=>"Показати ще (залишилось "+n+")",found:n=>"Знайдено: "+n,none:"Нічого не знайдено. Оберіть місто з підказок.",km:"км",gps:"Визначаю, де ви…",gpsErr:"Не вдалося визначити місце. Оберіть місто.",src:"Довідник неповний. Джерело картки зазначено нижче. Дані карт: ",osm:"Джерело: OpenStreetMap",official:"Джерело: офіційний каталог",mixed:"Офіційний каталог, координати: OpenStreetMap",unknown:"Джерело не зазначено"},
cs:{t:"Katalog obchodů v ČR",intro:"Za potřebným zbožím se dá jet i daleko. Vyberte město nebo klepněte na „Nejbližší“. Jde o seznam prodejen, ne o dostupnost zboží.",city:"Město",cityPh:"Např. Liberec",chain:"Řetězec",all:"Všechny řetězce",near:"📍 Nejbližší ke mně",more:n=>"Zobrazit další (zbývá "+n+")",found:n=>"Nalezeno: "+n,none:"Nic nenalezeno. Vyberte město z nabídky.",km:"km",gps:"Zjišťuji polohu…",gpsErr:"Polohu se nepodařilo zjistit. Vyberte město.",src:"Katalog není úplný. Zdroj je uveden u každé karty. Mapová data: ",osm:"Zdroj: OpenStreetMap",official:"Zdroj: oficiální katalog",mixed:"Oficiální katalog, souřadnice: OpenStreetMap",unknown:"Zdroj neuveden"}};
const L=()=>T[document.documentElement.lang]||T.ru;
const $=id=>document.getElementById(id);
const fold=s=>(s||"").normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase();
function el(t,c,v){const e=document.createElement(t);if(c)e.className=c;if(v!==undefined)e.textContent=v;return e}
let ALL=null,pos=null,shown=20,box;
const hav=(a,b,c,d)=>{const r=Math.PI/180,x=(c-a)*r,y=(d-b)*r*Math.cos((a+c)/2*r);return 6371*Math.sqrt(x*x+y*y)};
async function load(){
  if(ALL)return;
  const r=await fetch("static/stores-cz.json");const d=await r.json();
  ALL=d.s.map((a,i)=>({id:"osm"+i,chain:a[0],name:a[1],address:a[2],city:a[3],lat:a[4],lon:a[5],url:a[6],phone:a[7],source:a[8]||(d.src==="OpenStreetMap contributors, ODbL"?"osm":"unknown"),local:false,is_local:false,kind:"grocery"}));
}
function build(){
  const t=L();box.replaceChildren();
  box.append(el("h2","",t.t),el("p","section-intro",t.intro));
  const f=el("div","as-filters");
  const ci=document.createElement("input");ci.id="asCity";ci.type="search";ci.setAttribute("list","asCities");ci.placeholder=t.cityPh;ci.setAttribute("aria-label",t.city);ci.value=box.dataset.city||"";
  const dl=document.createElement("datalist");dl.id="asCities";
  const cnt={};ALL.forEach(s=>cnt[s.city]=(cnt[s.city]||0)+1);
  Object.entries(cnt).sort((a,b)=>b[1]-a[1]).forEach(([c,n])=>{const o=document.createElement("option");o.value=c;o.label=c+" ("+n+")";dl.append(o)});
  const ch=document.createElement("select");ch.id="asChain";ch.setAttribute("aria-label",t.chain);
  const chains=[...new Set(ALL.map(s=>s.chain))].sort();
  ch.append(new Option(t.all,""));chains.forEach(c=>ch.append(new Option(c,c)));ch.value=box.dataset.chain||"";
  const nb=el("button","check-btn",t.near);nb.type="button";
  f.append(ci,dl,ch,nb);box.append(f);
  const info=el("div","as-info");box.append(info);
  const list=el("div","directory-grid");list.id="asList";box.append(list);
  const more=el("button","directory-toggle","");more.type="button";box.append(more);
  const sourceNote=el("p","section-intro",t.src);
  const attribution=el("a","","© OpenStreetMap (ODbL)"); attribution.href="https://www.openstreetmap.org/copyright"; attribution.rel="noopener noreferrer"; attribution.target="_blank"; sourceNote.append(attribution); box.append(sourceNote);
  const upd=reset=>{
    if(reset)shown=20;
    box.dataset.city=ci.value;box.dataset.chain=ch.value;
    const q=fold(ci.value.trim()),c=ch.value;
    let r=ALL.filter(s=>(!c||s.chain===c)&&(!q||fold(s.city).startsWith(q)));
    if(!q&&!pos)r=[];
    if(pos){r.forEach(s=>s._d=hav(pos[0],pos[1],s.lat,s.lon));r.sort((a,b)=>a._d-b._d)}
    else r.sort((a,b)=>a.city.localeCompare(b.city)||a.chain.localeCompare(b.chain));
    info.textContent=(!q&&!pos)?"":(r.length?t.found(r.length):t.none);
    list.replaceChildren();
    for(const s of r.slice(0,shown)){
      const card=window.kupiUI.makeStore(s);
      const provenance=s.source==="osm"?t.osm:s.source==="official"?t.official:s.source==="official+osm-coordinates"?t.mixed:t.unknown;
      card.querySelector(".store-meta").append(el("small","as-source",provenance));
      if(pos){const d=el("span","as-dist",s._d.toFixed(s._d<10?1:0)+" "+t.km);card.querySelector(".store-meta").prepend(d)}
      list.append(card)}
    more.hidden=r.length<=shown;more.textContent=t.more(r.length-shown);
    more.onclick=()=>{shown+=30;upd(false)};
  };
  ci.addEventListener("input",()=>{pos=null;upd(true)});ch.addEventListener("change",()=>upd(true));
  nb.onclick=()=>{
    if(!navigator.geolocation){info.textContent=t.gpsErr;return}
    info.textContent=t.gps;
    navigator.geolocation.getCurrentPosition(p=>{pos=[p.coords.latitude,p.coords.longitude];ci.value="";upd(true)},()=>{info.textContent=t.gpsErr},{timeout:10000,maximumAge:120000});
  };
  upd(true);
}
async function init(){
  box=$("allStores");if(!box)return;
  try{await load();build()}catch(e){box.hidden=true}
  new MutationObserver(()=>{if(ALL)build()}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
}
document.addEventListener("DOMContentLoaded",init);
})();
