// Run offline: node --test tests/manual-checks.test.cjs (Node 18+).
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const data=JSON.parse(fs.readFileSync(path.join(__dirname,'../static/data.json'),'utf8'));
const code=fs.readFileSync(path.join(__dirname,'../static/offline-api.js'),'utf8');
const NOW=new Date('2026-12-25T11:45:00Z');
const plain=x=>JSON.parse(JSON.stringify(x));
function makeOffline(){
  const fetched=[];
  const window={fetch:async input=>{
    const u=new URL(String(input),'https://demo.invalid/'); fetched.push(u.href);
    assert.equal(u.href,'https://demo.invalid/static/data.json','No external access');
    return new Response(JSON.stringify(data));
  }};
  vm.runInNewContext(code,{window,URL,Response,document:{baseURI:'https://demo.invalid/'},location:{href:'https://demo.invalid/'},Intl});
  return {window,fetched};
}
const allowed={Tesco:new Set(['www.itesco.cz','nakup.itesco.cz']),Makro:new Set(['www.makro.cz']),'Rohlík':new Set(['www.rohlik.cz'])};
const rawFields=['access_requirement','chain','kind','label','product_ids','url'];
const resultFields=[...rawFields,'match','matched_product_ids'].sort();
test('nine bounded, public navigation records, no observation or personal fields',()=>{
  assert.equal(data.manual_checks.length,9);
  assert.equal(new Set(data.manual_checks.map(x=>x.url)).size,9);
  assert.equal(data.stores.length,27); assert.equal(data.links.length,12); assert.equal(data.observations.length,9);
  for(const item of data.manual_checks){
    assert.deepEqual(Object.keys(item).sort(),rawFields);
    const url=new URL(item.url); assert.equal(url.protocol,'https:'); assert.ok(allowed[item.chain].has(url.hostname));
    assert.equal(url.username+url.password+url.port+url.search+url.hash,'');
    assert.ok(item.product_ids.every(p=>Object.hasOwn(data.products,p)));
  }
});
test('specific links first; same query matches RU/UK/CS and stock results stay separate',()=>{
  const {window,fetched}=makeOffline();
  const search=q=>plain(window.__kupi.search(q,data,NOW));
  for(const q of ['сахар','цукор','cukr']){
    const result=search(q); assert.equal(result.manual_checks.length,8); assert.equal(result.results.length,2);
    assert.equal(result.manual_checks[0].chain,'Rohlík'); assert.equal(result.manual_checks[0].kind,'product_link');
    assert.equal(result.manual_checks[0].match,'exact');
    assert.equal(result.manual_checks[1].chain,'Tesco'); assert.equal(result.manual_checks[1].match,'exact');
    assert.ok(result.manual_checks.slice(2).every(x=>x.match==='general'&&x.matched_product_ids.length===0));
    assert.ok(result.manual_checks.every(x=>JSON.stringify(Object.keys(x).sort())===JSON.stringify(resultFields)));
    assert.ok(result.results.every(x=>x.fixture===false)); assert.equal(result.live_enabled,false);
  }
  for(const q of ['свиные ножки','ніжки на холодець','Vepřové nožičky']){
    const r=search(q); assert.equal(r.manual_checks.length,7);assert.equal(r.results.length,6);
    assert.equal(r.manual_checks[0].chain,'Rohlík'); assert.ok(r.manual_checks[0].url.endsWith('maso-veprove-nozicky-zadni-2-ks'));
    assert.equal(r.manual_checks[0].match,'exact'); assert.deepEqual(r.manual_checks[0].matched_product_ids,['pork_feet']);
    assert.ok(r.manual_checks.slice(1).every(x=>x.match==='general'));
  }
  for(const q of ['xyz','без сахара','not sugar','bez cukru','куриные ножки','сахар и мука','цукор і борошно','cukr a mouka']){
    const r=search(q);assert.deepEqual(r.manual_checks,[]);assert.deepEqual(r.products,[]);assert.deepEqual(r.results,[]);
  }
  assert.deepEqual(fetched,[]);
});
test('fetch interception loads only bundled data and does not request retailer URLs',async()=>{
  const {window,fetched}=makeOffline();
  const directory=await (await window.fetch('/api/stores')).json();assert.equal(directory.manual_checks.length,9);
  assert.equal(directory.stores.length,27);assert.ok(directory.manual_checks.every(x=>!Object.hasOwn(x,'match')));
  const r=await (await window.fetch('/api/search?q='+encodeURIComponent('cukr'))).json();assert.equal(r.manual_checks.length,8);
  const n=await (await window.fetch('/api/search?q=xyz')).json();assert.deepEqual(n.manual_checks,[]);
  assert.equal((await window.fetch('/api/search?q=')).status,422);
  assert.deepEqual(fetched,['https://demo.invalid/static/data.json']);
});
