"use strict";

const copy = {
  ru: {
    manualTitle:"Открыть у продавца — цена и наличие не проверены",manualIntro:"Это ссылки для самостоятельной проверки, не результаты поиска товара. Сайт магазина откроется только после нажатия.",manualOpen:"Перейти на сайт продавца",manualProduct:"Страница товара",manualCatalog:"Каталог",manualBranch:"Страница филиала",manualDelivery:"Сервис доставки",manualExact:"По вашему запросу",manualAlternative:"Ссылка для похожего товара",manualGeneral:"Общая ссылка, товар не подтверждён",manualPublic:"Проверяйте условия на сайте",manualMembership:"Для покупки требуется членство; проверьте условия доступа и цену с НДС",manualArea:"Уточните зону доставки по своему адресу",
    sourcesTitle:"Официальные каталоги и листовки",sourcesIntro:"Откройте сайт продавца. Это ссылки, не подтверждение цены или наличия в филиале.",
    skip:"Перейти к поиску",brand:"Купи рядом",pilot:"Локальный пилот",heroEyebrow:"Поиск продуктов и магазинов",
    heroTitle:"Что ищем сегодня?",heroText:"На русском, украинском или чешском. Сравните найденные предложения и уточните наличие.",
    inputLabel:"Название товара",placeholder:"Например, сахар",search:"Найти",
    quick:["Сахар","Ножки на холодец","Мука","Масло"],
    noticeTitle:"Наличие не проверяется в реальном времени",noticeText:"Мы показываем датированные сведения и официальные ссылки. Перед поездкой уточните остаток в магазине.",
    resultsEyebrow:"Результаты поиска",directoryEyebrow:"Справочник",directoryTitle:"Магазины поблизости",
    directoryIntro:"Официальные страницы филиалов. Не подтверждают, что конкретный товар есть в продаже.",
    directoryAfter:"Где ещё уточнить",directoryAfterIntro:"Откройте магазин или позвоните, чтобы уточнить наличие. Эти ссылки не являются предложениями товара.",
    directoryMore:n=>"Показать ещё "+n+" магазинов",directoryLess:"Свернуть список",directoryEmpty:"Список магазинов не загрузился.",directoryOutside:"За пределами города / адрес не уточнён",
    trustTitle:"Проверяйте источник",trustText:"У каждой записи — статус и, когда известна, дата проверки.",
    legendIndicative:"Данные магазина, не гарантия остатка",legendAsk:"Нужно уточнить в магазине",legendUnknown:"Актуальных сведений нет",
    footer:"Прототип · Без рекламы · Без геолокации",loading:"Ищем по локальной базе…",directoryLoading:"Загружаем справочник…",
    error:"Не удалось загрузить результаты. Проверьте соединение и повторите поиск.",inputEmpty:"Введите название товара.",emptyTitle:"Совпадений пока нет",
    empty:"Мы не утверждаем, что товара нет. Попробуйте другое название или уточните в магазине ниже.",
    unknownProduct:"Название не распознано в локальном словаре. Введите один товар; попробуйте чешское название или более короткий запрос.",
    localExact:"Точные совпадения · рядом",localAlternative:"Похожие товары · рядом",chainOffers:"Общие акции сети",chainAlternatives:"Похожие товары · общие акции",contactExact:"Где уточнить товар",contactAlternative:"Где уточнить похожие товары",contactDesc:"Это только контакты магазинов, продажа конкретного товара не подтверждена.",contactLabel:"Только контакт · товар не подтверждён",chainDesc:"Акция сети не подтверждает наличие или цену в конкретном филиале.",
    outsideExact:"Точные совпадения · другие места",outsideAlternative:"Похожие товары · другие места",outsideDesc:"Этот магазин не подтверждён как филиал в Млада-Болеславе.",
    alternativeDesc:"Другой товар или отруб, не точное совпадение.",summary:(queries)=>"Распознано: "+queries,
    count:n=>n+" "+(n%10===1&&n%100!==11?"запись":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"записи":"записей"),
    storeCount:n=>n+" "+(n%10===1&&n%100!==11?"место":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"места":"мест"),
    confirmed_branch:"Подтверждено продавцом",indicative_branch:"Ориентировочно",catalog_only:"Только в каталоге",ask_store:"По запросу",out_of_stock:"Сообщалось: нет",unknown:"Неизвестно",delivery_area_only:"Только зона доставки",
    unitUnknown:"единица не указана",price:"Цена из источника",oldPrice:"Историческая цена",demoPrice:"Пример цены",noPrice:"Цена не указана",fixture:"Учебный пример",stale:"Устаревшие сведения",observed:"Проверено",valid:"Период",dateUnknown:"Дата не указана",
    source:"Источник",go:"🚗 Поехали",goHint:"Открыть маршрут в навигаторе:",goGps:"Определяю, где вы…",open:"Открыть магазин",call:"Позвонить",regionUnknown:"Местоположение не подтверждено",generic:"Не привязано к филиалу",
    noResultsWithAlternative:"Точного совпадения нет. Показаны альтернативы отдельно.",promoLabel:"Общая акция · филиал не подтверждён",
    details:"Сведения источника (оригинал)",askNote:"Продавец предлагает уточнить наличие. Остаток не проверен.",indicativeNote:"Ориентировочная отметка продавца, не гарантия наличия.",catalogNote:"Товар упомянут в каталоге, но остаток в магазине неизвестен.",chainNote:"Цена из общего предложения сети, не подтверждённая цена или наличие в филиале.",unknownNote:"Свежих сведений о наличии нет.",confirmedNote:"Это отметка источника на указанное время, не бронь.",outNote:"Это отметка источника на указанное время. Уточните перед поездкой.",historicalNote:"Данные не подтверждают сегодняшнее наличие или цену.",fixtureNote:"Тестовые данные; не используйте для покупки.",unknownDate:"Неизвестная дата",
  },
  uk: {
    manualTitle:"Відкрити у продавця — ціну й наявність не перевірено",manualIntro:"Це посилання для самостійної перевірки, а не результати пошуку товару. Сайт магазину відкриється лише після натискання.",manualOpen:"Перейти на сайт продавця",manualProduct:"Сторінка товару",manualCatalog:"Каталог",manualBranch:"Сторінка філії",manualDelivery:"Сервіс доставки",manualExact:"За вашим запитом",manualAlternative:"Посилання для схожого товару",manualGeneral:"Загальне посилання, товар не підтверджено",manualPublic:"Перевірте умови на сайті",manualMembership:"Для покупки потрібне членство; перевірте умови доступу й ціну з ПДВ",manualArea:"Уточніть зону доставки за своєю адресою",
    sourcesTitle:"Офіційні каталоги та листівки",sourcesIntro:"Відкрийте сайт продавця. Це посилання, не підтвердження ціни або наявності у філії.",
    skip:"Перейти до пошуку",brand:"Купи поруч",pilot:"Локальний пілот",heroEyebrow:"Пошук продуктів і магазинів",
    heroTitle:"Що шукаємо сьогодні?",heroText:"Українською, російською або чеською. Порівняйте знайдені пропозиції та уточніть наявність.",
    inputLabel:"Назва товару",placeholder:"Наприклад, цукор",search:"Знайти",quick:["Цукор","Ніжки на холодець","Борошно","Олія"],
    noticeTitle:"Наявність не перевіряється в реальному часі",noticeText:"Ми показуємо датовані відомості та офіційні посилання. Перед поїздкою уточніть залишок у магазині.",
    resultsEyebrow:"Результати пошуку",directoryEyebrow:"Довідник",directoryTitle:"Магазини поблизу",
    directoryIntro:"Офіційні сторінки філій. Не підтверджують, що конкретний товар є в продажу.",
    directoryAfter:"Де ще уточнити",directoryAfterIntro:"Відкрийте магазин або зателефонуйте, щоб уточнити наявність. Ці посилання не є пропозиціями товару.",
    directoryMore:n=>"Показати ще "+n+" магазинів",directoryLess:"Згорнути список",directoryEmpty:"Список магазинів не завантажився.",directoryOutside:"За межами міста / адресу не уточнено",
    trustTitle:"Перевіряйте джерело",trustText:"Кожен запис має статус і, коли відома, дату перевірки.",
    legendIndicative:"Дані магазину, не гарантія залишку",legendAsk:"Потрібно уточнити в магазині",legendUnknown:"Актуальних відомостей немає",
    footer:"Прототип · Без реклами · Без геолокації",loading:"Шукаємо в локальній базі…",directoryLoading:"Завантажуємо довідник…",
    error:"Не вдалося завантажити результати. Перевірте з'єднання і повторіть пошук.",inputEmpty:"Введіть назву товару.",emptyTitle:"Збігів поки немає",
    empty:"Це не означає, що товару немає. Спробуйте іншу назву або уточніть у магазині нижче.",
    unknownProduct:"Назви немає в локальному словнику. Введіть один товар; спробуйте чеську назву або коротший запит.",
    localExact:"Точні збіги · поруч",localAlternative:"Схожі товари · поруч",chainOffers:"Загальні акції мережі",chainAlternatives:"Схожі товари · загальні акції",contactExact:"Де уточнити товар",contactAlternative:"Де уточнити схожі товари",contactDesc:"Це лише контакти магазинів, продаж конкретного товару не підтверджено.",contactLabel:"Лише контакт · товар не підтверджено",chainDesc:"Акція мережі не підтверджує наявність або ціну в конкретній філії.",
    outsideExact:"Точні збіги · інші місця",outsideAlternative:"Схожі товари · інші місця",outsideDesc:"Магазин не підтверджено як філію в Млада-Болеславі.",
    alternativeDesc:"Інший товар або відруб, не точний збіг.",summary:queries=>"Розпізнано: "+queries,
    count:n=>n+" "+(n%10===1&&n%100!==11?"запис":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"записи":"записів"),
    storeCount:n=>n+" "+(n%10===1&&n%100!==11?"місце":n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?"місця":"місць"),
    confirmed_branch:"Підтверджено продавцем",indicative_branch:"Орієнтовно",catalog_only:"Лише в каталозі",ask_store:"За запитом",out_of_stock:"Повідомлялось: немає",unknown:"Невідомо",delivery_area_only:"Лише зона доставки",
    unitUnknown:"одиницю не вказано",price:"Ціна за джерелом",oldPrice:"Історична ціна",demoPrice:"Приклад ціни",noPrice:"Ціну не вказано",fixture:"Навчальний приклад",stale:"Застарілі відомості",observed:"Перевірено",valid:"Період",dateUnknown:"Дату не вказано",
    source:"Джерело",go:"🚗 Поїхали",goHint:"Відкрити маршрут у навігаторі:",goGps:"Визначаю, де ви…",open:"Відкрити магазин",call:"Зателефонувати",regionUnknown:"Розташування не підтверджено",generic:"Не прив'язано до філії",
    noResultsWithAlternative:"Точного збігу немає. Альтернативи показано окремо.",promoLabel:"Загальна акція · філію не підтверджено",
    details:"Відомості джерела (оригінал)",askNote:"Продавець пропонує уточнити наявність. Залишок не перевірено.",indicativeNote:"Орієнтовна позначка продавця, не гарантія наявності.",catalogNote:"Товар згадується в каталозі, але залишок у магазині невідомий.",chainNote:"Ціна із загальної пропозиції мережі, не підтверджена ціна чи наявність у філії.",unknownNote:"Свіжих відомостей про наявність немає.",confirmedNote:"Це позначка джерела на вказаний час, не резерв.",outNote:"Це позначка джерела на вказаний час. Уточніть перед поїздкою.",historicalNote:"Дані не підтверджують сьогоднішню наявність або ціну.",fixtureNote:"Тестові дані; не використовуйте для покупки.",unknownDate:"Невідома дата",
  },
  cs: {
    manualTitle:"Otevřít u prodejce — cena ani dostupnost nebyly ověřeny",manualIntro:"Jde o odkazy k vlastnímu ověření, nikoliv výsledky vyhledávání zboží. Web prodejce se otevře až po kliknutí.",manualOpen:"Přejít na web prodejce",manualProduct:"Stránka zboží",manualCatalog:"Katalog",manualBranch:"Stránka prodejny",manualDelivery:"Doručovací služba",manualExact:"K vašemu dotazu",manualAlternative:"Odkaz na podobné zboží",manualGeneral:"Obecný odkaz, zboží nepotvrzeno",manualPublic:"Ověřte podmínky na webu",manualMembership:"Pro nákup je vyžadováno členství; ověřte podmínky přístupu a cenu s DPH",manualArea:"Ověřte oblast doručení pro svoji adresu",
    sourcesTitle:"Oficiální katalogy a letáky",sourcesIntro:"Otevřete web prodejce. Odkazy nepotvrzují cenu ani dostupnost v pobočce.",
    skip:"Přejít k vyhledávání",brand:"Nakup poblíž",pilot:"Místní pilot",heroEyebrow:"Vyhledávání zboží a obchodů",
    heroTitle:"Co dnes hledáme?",heroText:"Česky, ukrajinsky nebo rusky. Porovnejte nalezené nabídky a ověřte dostupnost.",
    inputLabel:"Název zboží",placeholder:"Například cukr",search:"Hledat",quick:["Cukr","Vepřové nožičky","Mouka","Olej"],
    noticeTitle:"Dostupnost není ověřována v reálném čase",noticeText:"Zobrazujeme údaje s datem a oficiální odkazy. Před cestou ověřte dostupnost v prodejně.",
    resultsEyebrow:"Výsledky vyhledávání",directoryEyebrow:"Adresář",directoryTitle:"Obchody v okolí",
    directoryIntro:"Oficiální stránky prodejen. Neznamenají, že konkrétní zboží je na skladě.",
    directoryAfter:"Kde dále ověřit",directoryAfterIntro:"Otevřete stránku prodejny nebo zavolejte. Tyto odkazy nejsou nabídkou konkrétního zboží.",
    directoryMore:n=>"Zobrazit další obchody ("+n+")",directoryLess:"Sbalit seznam",directoryEmpty:"Adresář se nepodařilo načíst.",directoryOutside:"Mimo město / neověřená adresa",
    trustTitle:"Ověřujte zdroj",trustText:"U každého záznamu je stav a datum ověření, pokud je známé.",
    legendIndicative:"Údaj obchodu, nikoliv záruka skladu",legendAsk:"Ověřte v prodejně",legendUnknown:"Aktuální údaj není k dispozici",
    footer:"Prototyp · Bez reklam · Bez geolokace",loading:"Vyhledáváme v místní databázi…",directoryLoading:"Načítáme adresář…",
    error:"Výsledky se nepodařilo načíst. Zkontrolujte připojení a zkuste znovu.",inputEmpty:"Zadejte název zboží.",emptyTitle:"Zatím žádná shoda",
    empty:"Neznamená to, že zboží není dostupné. Zkuste jiný název nebo se zeptejte v obchodě níže.",
    unknownProduct:"Název není v místním slovníku. Zadejte jedno zboží; zkuste kratší nebo český název.",
    localExact:"Přesné shody · okolí",localAlternative:"Podobné zboží · okolí",chainOffers:"Obecné akce řetězce",chainAlternatives:"Podobné zboží · obecné akce",contactExact:"Kde zboží ověřit",contactAlternative:"Kde ověřit podobné zboží",contactDesc:"Pouze kontakt na obchod, prodej konkrétního zboží není potvrzen.",contactLabel:"Pouze kontakt · zboží nepotvrzeno",chainDesc:"Akce řetězce nepotvrzuje dostupnost ani cenu v konkrétní prodejně.",
    outsideExact:"Přesné shody · jiná místa",outsideAlternative:"Podobné zboží · jiná místa",outsideDesc:"Prodejna nebyla potvrzena jako místní pobočka v Mladé Boleslavi.",
    alternativeDesc:"Jiné zboží nebo část masa, nikoliv přesná shoda.",summary:queries=>"Rozpoznáno: "+queries,
    count:n=>n+" "+(n===1?"záznam":n>=2&&n<=4?"záznamy":"záznamů"),storeCount:n=>n+" "+(n===1?"místo":n>=2&&n<=4?"místa":"míst"),
    confirmed_branch:"Potvrzeno prodejcem",indicative_branch:"Orientační dostupnost",catalog_only:"Pouze katalog",ask_store:"Na dotaz",out_of_stock:"Hlášeno nedostupné",unknown:"Neznámé",delivery_area_only:"Pouze oblast doručení",
    unitUnknown:"jednotka neuvedena",price:"Cena dle zdroje",oldPrice:"Historická cena",demoPrice:"Ukázková cena",noPrice:"Cena neuvedena",fixture:"Testovací příklad",stale:"Zastaralý údaj",observed:"Ověřeno",valid:"Období",dateUnknown:"Datum neuvedeno",
    source:"Zdroj",go:"🚗 Jedeme",goHint:"Otevřít trasu v navigaci:",goGps:"Zjišťuji polohu…",open:"Otevřít obchod",call:"Zavolat",regionUnknown:"Neověřená poloha",generic:"Bez konkrétní pobočky",
    noResultsWithAlternative:"Přesná shoda nenalezena. Alternativy jsou uvedeny zvlášť.",promoLabel:"Obecná akce · pobočka nepotvrzena",
    details:"Údaje zdroje (originál)",askNote:"Prodejce doporučuje ověřit dostupnost. Stav skladu nebyl potvrzen.",indicativeNote:"Orientační údaj prodejce, nikoliv záruka dostupnosti.",catalogNote:"Zboží je v katalogu, ale stav prodejny není známý.",chainNote:"Cena z obecné nabídky řetězce, nepotvrzená cena či dostupnost konkrétní pobočky.",unknownNote:"Aktuální údaj o dostupnosti chybí.",confirmedNote:"Údaj zdroje k uvedenému času, nikoliv rezervace.",outNote:"Údaj zdroje k uvedenému času. Ověřte před cestou.",historicalNote:"Údaj nepotvrzuje dnešní dostupnost ani cenu.",fixtureNote:"Testovací data; nepoužívejte k nákupu.",unknownDate:"Neznámé datum",
  }
};

const locale = {ru:"ru-RU",uk:"uk-UA",cs:"cs-CZ"};
const statusKeys = new Set(["confirmed_branch","indicative_branch","catalog_only","ask_store","out_of_stock","unknown","delivery_area_only"]);
const $ = id => document.getElementById(id);
let lang = "ru";
try { const stored = sessionStorage.getItem("akce-language"); if (stored && copy[stored]) lang = stored; } catch (_) {}
let directory = [];
let sourceLinks = [];
let hasSearched = false;
let lastData = null;
let directoryExpanded = false;
let activeSearch = null;
let sequence = 0;
let messageKey = "";
let messageError = false;

function tr(key, ...args) {
  const value = copy[lang][key] ?? copy.ru[key] ?? key;
  return typeof value === "function" ? value(...args) : value;
}
function str(value, limit = 500) {
  return typeof value === "string" ? value.trim().slice(0,limit) : "";
}
function element(tag, classes, value) {
  const el = document.createElement(tag);
  if (classes) el.className = classes;
  if (value !== undefined) el.textContent = value;
  return el;
}
function safeExternal(value) {
  try {
    const url = new URL(value);
    if (url.protocol!=="https:" || url.username || url.password || (url.port&&url.port!=="443") || url.hash) return null;
    const host=url.hostname.toLowerCase();
    if (!/^[a-z0-9.-]+$/.test(host)||!host.includes(".")||host.endsWith(".")||/^[0-9.]+$/.test(host)||/\.(?:local|internal|test|invalid|localhost)$/.test(host)) return null;
    return url.href;
  } catch (_) { return null; }
}
function safePhone(value) {
  const val = str(value,40);
  if (!val || !/^\+?[\d\s().-]+$/.test(val)) return null;
  const normalized = val.replace(/[^\d+]/g,"");
  return /^\+?\d{7,15}$/.test(normalized) ? normalized : null;
}
function externalLink(url, label, primary = false) {
  const safe = safeExternal(url);
  if (!safe) return null;
  const link = element("a","text-link"+(primary?" primary-link":""),label);
  link.href = safe; link.target = "_blank"; link.rel = "noopener noreferrer";
  link.append(element("span","link-arrow","↗"));
  return link;
}
function phoneLink(phone) {
  const value = safePhone(phone);
  if (!value) return null;
  const link = element("a","text-link",tr("call"));
  link.href = "tel:"+value;
  return link;
}
function add(parent, ...els) { for (const el of els) if (el) parent.append(el); return parent; }
function cleanName(value) { return str(value,130); }
function storeTitle(store) { return cleanName(store?.name)||cleanName(store?.chain)||tr("generic"); }
function monogram(store) {
  const source = cleanName(store?.chain)||cleanName(store?.name);
  const initials = Array.from(source).filter(c=>/[\p{L}\p{N}]/u.test(c)).slice(0,2).join("").toUpperCase();
  const badge=element("span","store-monogram",initials||"·"); badge.setAttribute("aria-hidden","true"); return badge;
}
function fold(s) { return str(s,300).normalize("NFD").replace(/\p{Diacritic}/gu,"").toLowerCase(); }
function isLocal(store) {
  if (!store || typeof store !== "object") return false;
  if (store.local === true || store.is_local === true) return true;
  if (store.local === false || store.is_local === false) return false;
  return /\bmlada\s+boleslav\b/.test(fold(store.city)+" "+fold(store.address)) ||
    /млада[\s-]болеслав(?:е|і)?/u.test(fold(store.city)+" "+fold(store.address));
}
function isChain(record) {
  return record.evidence_scope === "chain" || record.store?.kind === "chain" || record.store?.kind === "chain_offer";
}
function isDirectory(record) { return record.evidence_scope==="directory"; }
function formatDate(raw) {
  if (!raw) return "";
  const value=str(raw,100);
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const date=new Date(value+"T12:00:00Z");
    if (Number.isNaN(date.getTime())) return "";
    return new Intl.DateTimeFormat(locale[lang],{day:"numeric",month:"short",year:"numeric",timeZone:"Europe/Prague"}).format(date);
  }
  if (!/^\d{4}-\d{2}-\d{2}T/.test(value)) return "";
  const date=new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale[lang],{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Europe/Prague"}).format(date)+" CET/CEST";
}
function formatPrice(value) {
  if (typeof value !== "number" && (typeof value !== "string" || !/^\d+(?:[.,]\d+)?$/.test(value))) return "";
  const amount=Number(String(value).replace(",","."));
  if (!Number.isFinite(amount) || amount < 0 || amount > 1000000) return "";
  return new Intl.NumberFormat(locale[lang],{minimumFractionDigits:2,maximumFractionDigits:2}).format(amount)+" Kč";
}
function setMessage(key, error=false) {
  messageKey=key; messageError=error;
  $("statusMessage").textContent=key?tr(key):"";
  $("statusMessage").classList.toggle("error",error);
}
function setLanguage(next) {
  if (!copy[next]) return;
  lang=next;
  document.documentElement.lang=lang;
  document.title=tr("brand")+" — Mladá Boleslav";
  document.querySelector(".brand").setAttribute("aria-label",tr("brand"));
  document.querySelector(".trust-panel").setAttribute("aria-label",tr("trustTitle"));
  try { sessionStorage.setItem("akce-language",lang); } catch (_) {}
  document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=tr(el.dataset.i18n);});
  $("searchInput").placeholder=tr("placeholder");
  $("quickSearch").replaceChildren(...tr("quick").map(label=>{
    const b=element("button","",label); b.type="button"; b.addEventListener("click",()=>{
      $("searchInput").value=label; search(label);
    }); return b;
  }));
  setMessage(messageKey,messageError);
  if (lastData) renderResults(lastData);
  else renderDirectory(directory);
  renderSources(sourceLinks);
}
function renderSources(links) {
  const box=$("officialSources"), list=$("sourceList");
  list.replaceChildren();
  for (const l of Array.isArray(links)?links:[]) {
    const link=externalLink(l?.url,str(l?.chain,100));
    if(link) list.append(link);
  }
  box.hidden=!list.childElementCount;
}
function fullAddress(store) {
  const a=str(store?.address,200), c=str(store?.city,100);
  if (!a) return c;
  return c&&!a.includes(c)?a+", "+c:a;
}
function hasPoint(store) { return Number.isFinite(store?.lat)&&Number.isFinite(store?.lon); }
// Кнопка «Поехали»: раскрывает список навигаторов с маршрутом до магазина.
function goBlock(store) {
  if (!hasPoint(store)) return null;
  const wrap=element("div","go-wrap");
  const btn=element("button","go-button",tr("go"));
  btn.type="button";
  const panel=element("div","go-panel"); panel.hidden=true;
  const lat=store.lat, lon=store.lon, name=storeTitle(store);
  const navs=[
    ["Google Maps","https://www.google.com/maps/dir/?api=1&destination="+lat+","+lon+"&travelmode=driving"],
    ["Waze","https://waze.com/ul?ll="+lat+","+lon+"&navigate=yes"],
    ["Mapy.com","https://mapy.com/fnc/v1/route?end="+lon+","+lat+"&routeType=car_fast_traffic&navigate=true"],
    ["Apple Maps","https://maps.apple.com/?daddr="+lat+","+lon+"&dirflg=d"],
  ];
  panel.append(element("p","go-hint",tr("goHint")));
  const list=element("div","go-list");
  const ev=element("button","go-nav go-ev","⚡ Navi EV"); ev.type="button";
  ev.addEventListener("click",()=>{
    const to=lat+","+lon+","+name;
    const open=from=>{ location.href="https://evnavi.eu/?"+new URLSearchParams(Object.assign(from?{from,to}:{to},{lang})); };
    if (!navigator.geolocation) return open(null);
    ev.textContent=tr("goGps");
    navigator.geolocation.getCurrentPosition(p=>open(p.coords.latitude.toFixed(6)+","+p.coords.longitude.toFixed(6)+",📍"),()=>open(null),{timeout:8000,maximumAge:120000});
  });
  list.append(ev);
  for (const [label,url] of navs) { const a=element("a","go-nav",label); a.href=url; a.target="_blank"; a.rel="noopener noreferrer"; list.append(a); }
  panel.append(list);
  btn.addEventListener("click",()=>{ panel.hidden=!panel.hidden; btn.setAttribute("aria-expanded",String(!panel.hidden)); });
  btn.setAttribute("aria-expanded","false");
  add(wrap,btn,panel);
  return wrap;
}
function makeStore(store) {
  const card=element("article","store-card");
  card.append(monogram(store));
  const meta=element("div","store-meta");
  meta.append(element("h3","store-name",storeTitle(store)));
  meta.append(element("span","store-address",fullAddress(store)||tr("regionUnknown")));
  const actions=element("div","store-links");
  add(actions, externalLink(store?.url,tr("open")),phoneLink(store?.phone));
  if (actions.childElementCount) meta.append(actions);
  add(meta,goBlock(store));
  card.append(meta);
  return card;
}
function renderDirectory(stores) {
  const unique=new Map();
  for (const s of Array.isArray(stores)?stores:[]) {
    if (!s || typeof s !== "object" || s.kind==="chain" || s.kind==="chain_offer") continue;
    const key=str(s.id,100)||storeTitle(s)+" "+str(s.address,200);
    if (!unique.has(key)) unique.set(key,s);
  }
  const all=[...unique.values()];
  const nearby=all.filter(isLocal);
  // Represent different chains first; keep every official branch when expanded.
  const seenChains=new Set(), first=[], remaining=[];
  for (const store of nearby) {
    const chain=fold(store.chain)||storeTitle(store);
    if (!seenChains.has(chain)) { seenChains.add(chain); first.push(store); }
    else remaining.push(store);
  }
  const local=[...first,...remaining];
  const outside=all.filter(s=>!isLocal(s));
  $("directoryTitle").textContent=tr(hasSearched?"directoryAfter":"directoryTitle");
  $("directoryIntro").textContent=tr(hasSearched?"directoryAfterIntro":"directoryIntro");
  $("directoryCount").textContent=local.length?tr("storeCount",local.length):"";
  const list=$("directoryList"), toggle=$("directoryToggle");
  list.replaceChildren();
  if (!all.length) { toggle.hidden=true; return; }
  const limit=directoryExpanded?all.length:4;
  const visibleLocal=local.slice(0,limit);
  for (const store of visibleLocal) list.append(makeStore(store));
  const visibleOutside=outside.slice(0,Math.max(0,limit-visibleLocal.length));
  if (visibleOutside.length) {
    const divider=element("h3","directory-divider",tr("directoryOutside")+" · "+tr("storeCount",outside.length));
    list.append(divider);
    for (const store of visibleOutside) list.append(makeStore(store));
  }
  toggle.hidden=all.length<=4;
  toggle.textContent=directoryExpanded?tr("directoryLess"):tr("directoryMore",all.length-4);
  toggle.setAttribute("aria-expanded",String(directoryExpanded));
}
function makeResult(record) {
  const store=record.store||{};
  const fixture=record.fixture===true;
  const stale=record.stale===true;
  const chain=isChain(record);
  const status=fixture||stale?"unknown":(statusKeys.has(record.status)?record.status:"unknown");
  const card=element("article","result-card"+(fixture?" fixture":""));
  if (record.id) card.dataset.obs=String(record.id);
  card.dataset.q=str($("resultsTitle").textContent,120);
  const top=element("div","card-top");
  const left=element("div","card-store");
  left.append(monogram(store));
  const sm=element("div","store-meta");
  sm.append(element("h3","store-name",storeTitle(store)));
  sm.append(element("span","store-address",chain?tr("promoLabel"):(fullAddress(store)||tr("regionUnknown"))));
  left.append(sm);
  top.append(left);
  const price=formatPrice(record.price);
  const priceBlock=element("div","price-block"+(!price?" no-price":""));
  priceBlock.append(element("div","price-value",price||tr("noPrice")));
  if (price) {
    let label=tr(fixture?"demoPrice":stale||record.price_historical===true?"oldPrice":"price");
    const unit=str(record.unit,35);
    if (unit) label+=" · "+unit; else if (record.price_unit_unknown===true) label+=" · "+tr("unitUnknown");
    priceBlock.append(element("span","price-label",label));
  }
  top.append(priceBlock); card.append(top);
  const title=element("h4","card-title",str(record.title,200)||tr("unknownDate"));
  card.append(title);
  const statusline=element("div","status-line");
  statusline.append(element("span","status-pill status-"+status,tr(status)));
  if (isDirectory(record)) statusline.append(element("span","contact-label",tr("contactLabel")));
  if (fixture) statusline.append(element("span","fixture-label",tr("fixture")));
  if (stale) statusline.append(element("span","stale-label",tr("stale")));
  card.append(statusline);
  const note=str(record.evidence_note,350);
  if (fixture) card.append(element("p","evidence-note",tr("fixtureNote")));
  else if (stale) card.append(element("p","evidence-note",tr("historicalNote")));
  else {
    const statusNotes={ask_store:"askNote",indicative_branch:"indicativeNote",catalog_only:"catalogNote",unknown:"unknownNote",confirmed_branch:"confirmedNote",out_of_stock:"outNote",delivery_area_only:"unknownNote"};
    card.append(element("p","evidence-note",tr(isDirectory(record)?"contactDesc":chain?"chainNote":statusNotes[status]||"unknownNote")));
  }
  if (note) {
    const detail=element("details","source-detail");
    add(detail,element("summary","",tr("details")),element("p","",note));
    card.append(detail);
  }
  const dates=element("div","date-line");
  const date=element("span","");
  add(date,element("strong","",tr("observed")+": "),element("span","",formatDate(record.observed_at)||tr("dateUnknown")));
  dates.append(date);
  const from=formatDate(record.valid_from),until=formatDate(record.valid_until);
  if (from||until) {
    const period=element("span","");
    add(period,element("strong","",tr("valid")+": "),element("span","",(from||"…")+" — "+(until||"…")));
    dates.append(period);
  }
  card.append(dates);
  const actions=element("div","card-actions");
  const sourceUrl=safeExternal(record.source_url);
  const storeUrl=safeExternal(store.url);
  add(actions,externalLink(sourceUrl,tr("source"),true));
  if (storeUrl&&storeUrl!==sourceUrl) add(actions,externalLink(storeUrl,tr("open")));
  add(actions,phoneLink(store.phone));
  if (actions.childElementCount) card.append(actions);
  if (!chain) add(card,goBlock(store));
  return card;
}
function addGroup(parent,key,records,desc) {
  if (!records.length) return;
  const group=element("section","result-group");
  group.append(element("h3","result-group-title",tr(key)));
  if (desc) group.append(element("p","result-group-desc",tr(desc)));
  const grid=element("div","result-grid");
  for (const record of records) grid.append(makeResult(record));
  group.append(grid); parent.append(group);
}
// Only reviewed navigation targets returned by our backend. No retailer request is
// made here; the user explicitly opens the official site in a new tab.
const manualHosts = new Map([
  ["Tesco",["itesco.cz","www.itesco.cz","nakup.itesco.cz","tesco.cz","www.tesco.cz"]],
  ["Makro",["makro.cz","www.makro.cz","sortiment.makro.cz"]],["Rohlík",["rohlik.cz","www.rohlik.cz"]]
]);
const manualKinds = new Map([
  ["product_link","manualProduct"],["catalog_link","manualCatalog"],["branch_link","manualBranch"],["delivery_link","manualDelivery"]
]);
const manualAccess = new Map([
  ["public_navigation","manualPublic"],["membership","manualMembership"],["delivery_area","manualArea"]
]);
const manualMatches = new Map([
  ["exact","manualExact"],["alternative","manualAlternative"],["general","manualGeneral"]
]);
function manualURL(record) {
  const raw=record?.url, hosts=manualHosts.get(record?.chain);
  if (!hosts || typeof raw!=="string" || !/^https:\/\/[a-z0-9.-]+(?:\/[^\s?#%\\]*)?$/.test(raw)) return null;
  const safe=safeExternal(raw);
  if (!safe) return null;
  const url=new URL(safe);
  return hosts.includes(url.hostname) && !url.search && !url.hash ? safe : null;
}
function renderManualChecks(data) {
  const box=$("manualChecks"), list=$("manualCheckList");
  list.replaceChildren(); box.hidden=true;
  const recognized=(Array.isArray(data?.products)?data.products:[]).filter(p=>p?.match==="exact");
  if (!recognized.length || !Array.isArray(data?.manual_checks) || str(data.query,120)!==str($("searchInput").value,120)) return;
  const seen=new Set();
  const productMatches=new Map(data.products.map(p=>[p?.id,p?.match]));
  const rank={exact:0,alternative:1,general:2};
  const records=[...data.manual_checks].sort((a,b)=>(rank[a?.match]??3)-(rank[b?.match]??3)||Number(a?.kind!=="product_link")-Number(b?.kind!=="product_link"));
  for (const record of records) {
    const url=manualURL(record), kind=manualKinds.get(record?.kind);
    const access=manualAccess.get(record?.access_requirement), match=manualMatches.get(record?.match);
    if (!url || !kind || !access || !match || seen.has(url)) continue;
    if (!Array.isArray(record.matched_product_ids)) continue;
    if (record.match==="general" ? record.matched_product_ids.length!==0 : !record.matched_product_ids.length || record.matched_product_ids.some(id=>productMatches.get(id)!==record.match)) continue;
    const link=externalLink(url,tr("manualOpen"));
    if (!link) continue;
    seen.add(url);
    const label=str(record.label,120);
    link.setAttribute("aria-label",tr("manualOpen")+" — "+record.chain+" · "+tr(kind)+(label?" · "+label:""));
    const card=element("article","manual-check");
    card.append(element("strong","manual-check-chain",record.chain));
    if (label) card.append(element("span","manual-check-label",label));
    card.append(element("span","manual-check-scope",tr(kind)+" · "+tr(match)),
      element("p","manual-check-access",tr(access)),link);
    list.append(card);
  }
  box.hidden=!list.childElementCount;
}
function renderResults(data) {
  lastData=data; hasSearched=true;
  const source=Array.isArray(data?.results)?data.results.filter(r=>r&&typeof r==="object"):[];
  const products=Array.isArray(data?.products)?data.products:[];
  const query=str(data?.query,120)||str($("searchInput").value,120);
  $("results").hidden=false;
  $("resultsTitle").textContent=query;
  $("resultsCount").textContent=tr("count",source.length);
  const exactNames=products.filter(p=>p?.match==="exact").map(p=>str(p.title,150)).filter(Boolean);
  $("resultsSummary").textContent=exactNames.length?tr("summary",exactNames.join(", ")):(products.length?"":tr("unknownProduct"));
  const local=$("localResults"), outside=$("nonlocalResults");
  local.replaceChildren(); outside.replaceChildren();
  const exact=source.filter(r=>r.match!=="alternative");
  const alternative=source.filter(r=>r.match==="alternative");
  addGroup(local,"localExact",exact.filter(r=>!isChain(r)&&!isDirectory(r)&&isLocal(r.store)));
  addGroup(local,"chainOffers",exact.filter(isChain),"chainDesc");
  addGroup(local,"contactExact",exact.filter(isDirectory),"contactDesc");
  addGroup(local,"localAlternative",alternative.filter(r=>!isChain(r)&&!isDirectory(r)&&isLocal(r.store)),"alternativeDesc");
  addGroup(local,"chainAlternatives",alternative.filter(isChain),"chainDesc");
  addGroup(local,"contactAlternative",alternative.filter(isDirectory),"contactDesc");
  addGroup(outside,"outsideExact",exact.filter(r=>!isChain(r)&&!isDirectory(r)&&!isLocal(r.store)),"outsideDesc");
  addGroup(outside,"outsideAlternative",alternative.filter(r=>!isChain(r)&&!isDirectory(r)&&!isLocal(r.store)),"alternativeDesc");
  if (!source.length) {
    const empty=element("div","empty");
    add(empty,element("strong","",tr("emptyTitle")),element("span","",tr("empty")));
    local.append(empty);
  } else if (!exact.length) {
    local.prepend(element("div","empty",tr("noResultsWithAlternative")));
  }
  renderManualChecks(data);
  const resultDirectory=Array.isArray(data?.directory)?data.directory:directory;
  renderDirectory(resultDirectory);
  if(Array.isArray(data?.links)) sourceLinks=data.links;
  renderSources(sourceLinks);
}
async function search(query) {
  const q=str(query,120);
  if (!q) {
    if (activeSearch) activeSearch.abort();
    ++sequence; activeSearch=null; lastData=null;
    $("results").hidden=true; $("results").removeAttribute("aria-busy");
    renderManualChecks(null);
    setMessage("inputEmpty",true); $("searchInput").focus(); return;
  }
  if (activeSearch) activeSearch.abort();
  const controller=new AbortController(); activeSearch=controller;
  const id=++sequence;
  hasSearched=true; directoryExpanded=false; lastData=null;
  $("results").hidden=true;
  renderManualChecks(null);
  setMessage("loading");
  $("results").setAttribute("aria-busy","true");
  try {
    const response=await fetch("/api/search?"+new URLSearchParams({q}),{
      method:"GET",signal:controller.signal,headers:{Accept:"application/json"},cache:"no-store",credentials:"same-origin"
    });
    if (!response.ok) throw new Error("HTTP "+response.status);
    const data=await response.json();
    if (id!==sequence) return;
    if (!data || !Array.isArray(data.results)) throw new Error("Invalid search");
    renderResults(data); setMessage("");
    if (window.kupiOnSearch) window.kupiOnSearch(q,data);
    $("resultsTitle").focus({preventScroll:true});
    $("resultsTitle").scrollIntoView({block:"start",behavior:"instant"});
  } catch (error) {
    if (error.name==="AbortError"||id!==sequence) return;
    renderManualChecks(null); $("results").hidden=true; lastData=null;
    setMessage("error",true);
    renderDirectory(directory);
  } finally {
    if (id===sequence) {
      $("results").removeAttribute("aria-busy"); activeSearch=null;
    }
  }
}

async function start() {
  setLanguage(lang);
  document.querySelectorAll("[data-lang]").forEach(btn=>btn.addEventListener("click",()=>setLanguage(btn.dataset.lang)));
  $("searchForm").addEventListener("submit",event=>{event.preventDefault();search($("searchInput").value);});
  $("searchInput").addEventListener("input",()=>{
    // Do not display an old query's links beside a new, unsubmitted query.
    if (lastData && str(lastData.query,120)!==str($("searchInput").value,120)) renderManualChecks(null);
    else if (lastData) renderManualChecks(lastData);
  });
  $("directoryToggle").addEventListener("click",()=>{
    directoryExpanded=!directoryExpanded;
    renderDirectory(lastData&&Array.isArray(lastData.directory)?lastData.directory:directory);
  });
  setMessage("directoryLoading");
  try {
    const response=await fetch("/api/stores",{headers:{Accept:"application/json"},credentials:"same-origin",cache:"no-store"});
    if (!response.ok) throw new Error("Store directory unavailable");
    const data=await response.json();
    if (!data || !Array.isArray(data.stores)) throw new Error("Invalid directory");
    directory=data.stores;
    if(Array.isArray(data.links)) sourceLinks=data.links;
    renderSources(sourceLinks);
    if (!hasSearched) { renderDirectory(directory); setMessage(""); }
  } catch (_) { if (!hasSearched) setMessage("directoryEmpty",true); }
}
window.kupiUI={makeStore};
document.addEventListener("DOMContentLoaded",start);
