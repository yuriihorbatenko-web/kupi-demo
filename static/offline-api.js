// Офлайн-версия API «Купи рядом» для бесплатного статического хостинга.
// Порт normalized/match_products/as_result/search из apps/akce/main.py (ветка dot/akce-mvp).
// Перехватывает fetch("/api/...") и отвечает из встроенного data.json — сервер не нужен.
(function(){
"use strict";
const STOCK_SECONDS=21600;
let DATA=null;
async function load(){
  if(!DATA){const r=await origFetch(new URL("static/data.json",document.baseURI),{cache:"no-store"});DATA=await r.json();}
  return DATA;
}
function normalized(v){
  const s=v.toLowerCase().normalize("NFKD").replace(/\p{M}/gu,"");
  return s.replace(/[^\p{L}\p{N}_]+/gu," ").split(/\s+/).filter(Boolean).join(" ");
}
const NEG=new Set(["не","без","нет","ні","ne","bez","nikoli","without","not"]);
const CONJ=new Set(["и","та","і","или","або","a","nebo","and","or"]);
const ANIMAL=["курин","куряч","куриц","индей","індич","говяж","ялович","баранин","kurec","kure","kruti","hovez","skopov","chicken","turkey","beef","lamb"];
function matchProducts(query,P){
  const q=normalized(query),words=q.split(" ").filter(Boolean);
  if(words.some(w=>NEG.has(w)))return [];
  if(words.some(w=>ANIMAL.some(a=>w.startsWith(a))))return [];
  const matches=[];
  for(const [pid,p] of Object.entries(P)){
    let best=0;
    for(const a of p.aliases){const n=normalized(a);if((" "+q+" ").includes(" "+n+" "))best=Math.max(best,n.split(" ").filter(Boolean).length);}
    if(best)matches.push([pid,best]);
  }
  if(!matches.length)return [];
  if(words.some(w=>CONJ.has(w)))return [];
  const max=Math.max(...matches.map(m=>m[1]));
  const exact=matches.filter(m=>m[1]===max).map(m=>m[0]);
  const alt=[...new Set(exact.flatMap(e=>P[e].alternatives||[]).filter(x=>!exact.includes(x)))];
  return [...exact.map(id=>({id,title:P[id].title,match:"exact"})),...alt.map(id=>({id,title:P[id].title,match:"alternative"}))];
}
function pragueDay(d){return new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Prague"}).format(d);}
function asResult(o,store,match,now){
  const day=pragueDay(now),dayOnly=o.observed_at.length===10;
  let stale_time;
  if(dayOnly){stale_time=day!==o.observed_at;}
  else{const age=(now-new Date(o.observed_at))/1000;stale_time=age<0||age>=STOCK_SECONDS;}
  const inPeriod=(!o.valid_from||day>=o.valid_from)&&(!o.valid_until||day<=o.valid_until);
  const stale=stale_time||!inPeriod,fixture=!!o.fixture;
  let status=o.status;
  if(fixture||stale||status==="confirmed_branch"||status==="out_of_stock")status="unknown";
  if(dayOnly&&status==="indicative_branch")status="catalog_only";
  if(o.evidence_scope==="chain"&&status==="indicative_branch")status="unknown";
  return {...o,store,match,stale,status,fixture,observation_status:o.status,price_historical:stale||fixture,
    time_precision:dayOnly?"day":"timestamp",price_is_reference:true};
}
function cmp(a,b){for(let i=0;i<a.length;i++){if(a[i]<b[i])return -1;if(a[i]>b[i])return 1;}return 0;}
function key(r){return [r.match!=="exact"?1:0,r.store.local?0:1,r.evidence_scope==="directory"?1:0,r.stale?1:0,r.store.chain,r.id];}
function manualChecks(D,matched){
  if(!Object.keys(matched).length)return [];
  const checks=[];
  for(const check of D.manual_checks||[]){
    const relevant=check.product_ids.filter(pid=>Object.hasOwn(matched,pid));
    if(!check.product_ids.length)checks.push({...check,match:"general",matched_product_ids:[]});
    else if(relevant.length){
      const match=relevant.some(pid=>matched[pid]==="exact")?"exact":"alternative";
      checks.push({...check,match,matched_product_ids:relevant.filter(pid=>matched[pid]===match)});
    }
  }
  const rank={exact:0,alternative:1,general:2};
  return checks.sort((a,b)=>cmp([rank[a.match],a.kind!=="product_link",a.chain,a.url],[rank[b.match],b.kind!=="product_link",b.chain,b.url]));
}
function search(q,D,now){
  const products=matchProducts(q,D.products),matched=Object.fromEntries(products.map(p=>[p.id,p.match]));
  const byId=Object.fromEntries(D.stores.map(s=>[s.id,s]));
  const results=D.observations.filter(o=>o.product_id in matched&&!o.fixture).map(o=>asResult(o,byId[o.store_id],matched[o.product_id],now));
  results.sort((a,b)=>cmp(key(a),key(b)));
  return {query:q,normalized:normalized(q),products,results,directory:D.stores,manual_checks:manualChecks(D,matched),notice:D.notice,live_enabled:false,checked_at:now.toISOString(),links:D.links};
}
function json(obj,status){return new Response(JSON.stringify(obj),{status:status||200,headers:{"Content-Type":"application/json"}});}
const origFetch=window.fetch.bind(window);
window.__kupi={normalized,matchProducts,search,load};
window.fetch=async function(input,init){
  const u=new URL(typeof input==="string"?input:input.url,location.href);
  if(u.pathname.endsWith("/api/stores")){const D=await load();return json({stores:D.stores,links:D.links,manual_checks:[...(D.manual_checks||[])].sort((a,b)=>cmp([a.url],[b.url]))});}
  if(u.pathname.endsWith("/api/search")){
    const q=u.searchParams.get("q")||"";
    if(q.length<1||q.length>120)return json({detail:"bad query"},422);
    const D=await load();return json(search(q,D,new Date()));
  }
  return origFetch(input,init);
};
})();
