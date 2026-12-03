'use strict';
// Each entry: [Romanian, Hungarian, English].
const TEXTS = {
  skip: ['Sari la conținut', 'Ugrás a tartalomra', 'Skip to content'],
  nav_day: ['O zi live', 'Egy nap élőben', 'Live day'],
  nav_screens: ['Ecrane', 'Képernyők', 'Screens'],
  nav_features: ['Funcții', 'Funkciók', 'Features'],
  nav_faq: ['Întrebări', 'Kérdések', 'Questions'],
  title: ['Solarmente · Monitorizare solară pentru invertoare Huawei', 'Solarmente · Napelem-figyelő Huawei inverterekhez', 'Solarmente · Solar tracking for Huawei inverters'],
  kicker: ['Monitorizare solară pentru invertoare Huawei', 'Napelem-figyelő Huawei inverterekhez', 'Solar tracking for Huawei inverters'],
  h1a: ['Acoperișul tău,', 'A tetőd,', 'Your roof,'],
  h1b: ['în direct.', 'élőben.', 'live.'],
  lead: ['Cât produc panourile, cât de plină e bateria și cât te costă sau îți aduce rețeaua azi. Dintr-o privire.', 'Mennyit termelnek a panelek, mennyire van töltve az akkumulátor, és ma mennyit hoz vagy visz a hálózat. Egy pillantás.', 'What the panels make, how full the battery is, and what the grid costs or earns you today. One glance.'],
  cta_day: ['Pornește o zi acasă', 'Indíts el egy napot', 'Run a day at home'],
  cta_screens: ['Vezi aplicația', 'Nézd meg az appot', 'See the app'],
  soon: ['Încă nu este în magazinele de aplicații.', 'Még nincs az alkalmazásboltokban.', 'Not in the app stores yet.'],
  solar: ['Solar', 'Napelem', 'Solar'],
  home: ['Casă', 'Ház', 'Home'],
  battery: ['Baterie', 'Akkumulátor', 'Battery'],
  inverter: ['Invertor', 'Inverter', 'Inverter'],
  grid: ['Rețea', 'Hálózat', 'Grid'],
  balance: ['Sold rețea', 'Hálózati egyenleg', 'Grid balance'],
  day_h: ['O zi la tine acasă', 'Egy nap nálad', 'A day at your house'],
  day_sub: ['Trage de soare și vezi unde ajunge fiecare kilowatt. Cifre inventate, aceeași imagine ca în aplicație.', 'Húzd a napot, és nézd, hová jut minden kilowatt. Kitalált számok, ugyanaz a kép, mint az alkalmazásban.', 'Drag the sun. Watch where every kilowatt goes. Made-up numbers, same picture as in the app.'],
  sunny: ['Senin', 'Derült', 'Sunny'],
  cloudy: ['Înnorat', 'Felhős', 'Cloudy'],
  night: ['Noapte: casa trăiește din baterie și rețea', 'Éjszaka: a ház az akkuból és a hálózatból él', 'Night: the house runs on battery and grid'],
  morning: ['Soarele urcă', 'Kel a nap', 'The sun is climbing'],
  midday: ['Vârful zilei', 'A nap csúcsa', 'Peak of the day'],
  evening: ['Seara se consumă ce s-a strâns', 'Este fogy, ami összegyűlt', 'Evening uses what the day stored'],
  produced: ['Produs', 'Termelt', 'Produced'],
  consumed: ['Consumat', 'Fogyasztott', 'Consumed'],
  so_far: ['Sold rețea până acum', 'Egyenleg eddig', 'Grid balance so far'],
  buy: ['Cumpărare, RON/kWh', 'Vételár, RON/kWh', 'Buy, RON/kWh'],
  sell: ['Vânzare, RON/kWh', 'Eladási ár, RON/kWh', 'Sell, RON/kWh'],
  feeding: ['Spre rețea', 'Betáplálás', 'Feeding in'],
  taking: ['Din rețea', 'Vételezés', 'Taking from grid'],
  still: ['Fără schimb', 'Nincs forgalom', 'No exchange'],
  charging: ['Se încarcă', 'Töltődik', 'Charging'],
  supplying: ['Alimentează', 'Kisül', 'Supplying'],
  idle: ['Inactivă', 'Készenlét', 'Idle'],
  split: ['{in} kWh cumpărat · {out} kWh vândut', '{in} kWh vett · {out} kWh eladott', '{in} kWh bought · {out} kWh sold'],
  screens_h: ['Aplicația', 'Az alkalmazás', 'The app'],
  screens_sub: ['Valori inventate, ecrane reale.', 'Kitalált értékek, valódi képernyők.', 'Invented readings, real screens.'],
  s1: ['În direct', 'Élő', 'Live'],
  s1t: ['Solar, casă, rețea și baterie, cu fluxul desenat pe casa ta.', 'Napelem, ház, hálózat és akku, az áramlás a házadra rajzolva.', 'Solar, home, grid and battery, with the flow drawn on your house.'],
  s2: ['Bateria și ziua', 'Akku és a mai nap', 'Battery and today'],
  s2t: ['Energia rămasă în kWh, soldul de azi și autoconsumul.', 'A maradék energia kWh-ban, a mai egyenleg és a saját fogyasztás.', "Energy left in kWh, today's balance and your own use."],
  s3: ['Oră de oră', 'Óráról órára', 'Hour by hour'],
  s3t: ['Producția față de consum, pe parcursul zilei.', 'Termelés és fogyasztás a nap folyamán.', 'Production against consumption through the day.'],
  s4: ['Toată luna', 'A teljes hónap', 'The whole month'],
  s4t: ['Fiecare zi de la 1 la 31 și totalul lor.', 'Minden nap 1-től 31-ig, és az összegük.', 'Every day from 1 to 31, and what it added up to.'],
  features_h: ['Făcută pentru o privire', 'Egy pillantásra tervezve', 'Made to be glanced at'],
  f_lock: ['Pe ecranul blocat', 'A zárolási képernyőn', 'On the lock screen'],
  f_lock_t: ['O pornești din Setări și valorile live rămân la vedere.', 'Kapcsold be a Beállításokban, és az élő értékek szem előtt maradnak.', 'Switch it on in Settings and the live values stay in sight.'],
  f_widgets: ['Patru widgeturi', 'Négy widget', 'Four widgets'],
  f_widgets_t: ['Flux, baterie, sold și ziua de azi, pe ecranul principal.', 'Áramlás, akku, egyenleg és a mai nap a kezdőképernyőn.', 'Power flow, battery, grid balance and today, on your home screen.'],
  f_money: ['Prețurile tale, soldul tău', 'A te áraid, a te egyenleged', 'Your prices, your balance'],
  f_money_t: ['RON, EUR sau HUF, cu preț separat de cumpărare și vânzare. Verde când câștigi, roșu când plătești.', 'RON, EUR vagy HUF, külön vételi és eladási árral. Zöld, ha keresel, piros, ha fizetsz.', 'RON, EUR or HUF with separate buy and sell price. Green when you earn, red when you pay.'],
  f_accounts: ['Mai multe conturi', 'Több fiók', 'Several accounts'],
  f_accounts_t: ['Casa ta, casa părinților, hala: o atingere între ele.', 'A te házad, a szüleidé, a műhely: egy érintés köztük.', "Your house, your parents' house, the shed: one tap between them."],
  f_lang: ['Trei limbi', 'Három nyelv', 'Three languages'],
  f_lang_t: ['Română, magyar, English.', 'Română, magyar, English.', 'Română, magyar, English.'],
  f_private: ['Nu colectează nimic', 'Semmit sem gyűjt', 'Nothing collected'],
  f_private_t: ['Fără reclame, urmărire sau analize. Parola rămâne criptată pe telefon și ajunge doar la FusionSolar.', 'Nincs reklám, követés vagy elemzés. A jelszavad titkosítva a telefonon marad, és csak a FusionSolarhoz jut el.', 'No ads, no tracking, no analytics. Your password stays encrypted on your phone and goes only to FusionSolar.'],
  privacy: ['Politica de confidențialitate', 'Adatvédelmi szabályzat', 'Privacy policy'],
  start_h: ['Trei pași', 'Három lépés', 'Three steps'],
  st1: ['Te conectezi', 'Belépsz', 'Sign in'],
  st1t: ['Cu contul tău FusionSolar existent.', 'A meglévő FusionSolar-fiókoddal.', 'With your existing FusionSolar account.'],
  st2: ['Alegi centrala', 'Kiválasztod a rendszert', 'Pick your plant'],
  st2t: ['Setezi cât plătești și cât primești pe kWh.', 'Beállítod, mennyit fizetsz és kapsz kWh-nként.', 'Set what you pay and what you get per kWh.'],
  st3: ['Arunci o privire', 'Rápillantasz', 'Glance'],
  st3t: ['În aplicație, într-un widget sau pe ecranul blocat.', 'Az appban, widgeten vagy a zárolási képernyőn.', 'In the app, in a widget or on the lock screen.'],
  faq_h: ['Întrebări', 'Kérdések', 'Questions'],
  q1: ['Cu ce sisteme funcționează?', 'Milyen rendszerekkel működik?', 'Which systems does it work with?'],
  a1: ['Invertoare solare Huawei care raportează într-un cont FusionSolar. O baterie și un senzor de putere adaugă valorile respective.', 'Huawei napelem inverterekkel, amelyek FusionSolar-fiókba jelentenek. Az akkumulátor és a teljesítménymérő a hozzájuk tartozó értékeket adja.', 'Huawei solar inverters that report to a FusionSolar account. A battery and a power sensor add the matching values.'],
  q2: ['Este aplicația oficială?', 'Ez a hivatalos alkalmazás?', 'Is this the official app?'],
  a2: ['Nu. Solarmente este independentă și nu este creată, aprobată sau susținută de Huawei.', 'Nem. A Solarmente független, nem a Huawei készíti, hagyja jóvá vagy támogatja.', 'No. Solarmente is independent and is not made, endorsed or supported by Huawei.'],
  q3: ['O pot descărca?', 'Letölthetem?', 'Can I download it?'],
  a3: ['Încă nu: nu este în App Store sau Google Play.', 'Még nem: nincs fent az App Store-ban és a Google Playen.', 'Not yet: it is not in the App Store or Google Play.'],
  q4: ['Se actualizează cu aplicația închisă?', 'Frissül bezárt állapotban?', 'Does it update while closed?'],
  a4: ['Telefonul decide când reîmprospătează aplicațiile închise. Pentru actualizări mai constante poți rula acasă propriul tău mic server.', 'A telefon dönti el, mikor frissíti a bezárt appokat. Egyenletesebb frissítéshez otthon futtathatsz saját kis szervert.', 'Phones refresh closed apps when they choose to. For steadier updates you can run your own small live server at home.'],
  q5: ['Ce nu este acceptat?', 'Mit nem támogat?', 'What is not supported?'],
  a5: ['Conturile cu verificare în doi pași și operațiunile de instalator, cum ar fi punerea în funcțiune sau schimbarea setărilor invertorului.', 'A kétlépcsős azonosítást kérő fiókokat és a telepítői feladatokat, például az üzembe helyezést vagy az inverter beállításait.', 'Accounts that require two-step verification, and installer tasks such as commissioning or changing inverter settings.'],
  more: ['Altceva?', 'Más kérdés?', 'Something else?'],
  ask: ['Întreabă pe GitHub', 'Kérdezz a GitHubon', 'Ask on GitHub'],
  legal: ['Aplicație independentă, fără legătură cu Huawei. Huawei și FusionSolar sunt mărci ale proprietarului lor.', 'Független alkalmazás, nem áll kapcsolatban a Huawei-jel. A Huawei és a FusionSolar a tulajdonosuk védjegyei.', 'Independent app, not affiliated with Huawei. Huawei and FusionSolar are trademarks of their owner.'],
};
const LANGS = ['ro', 'hu', 'en'];

const I18N = {
  lang: 'en',
  t(key) { return TEXTS[key][LANGS.indexOf(this.lang)]; },
  number(value, digits) {
    const locale = { ro: 'ro-RO', hu: 'hu-HU', en: 'en-GB' }[this.lang];
    return value.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  },
  set(lang) {
    this.lang = LANGS.includes(lang) ? lang : 'en';
    document.documentElement.lang = this.lang;
    for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = this.t(el.dataset.i18n);
    for (const el of document.querySelectorAll('[data-num]')) {
      el.textContent = (el.dataset.sign || '') + this.number(Number(el.dataset.num), 2) + (el.dataset.unit || '');
    }
    for (const el of document.querySelectorAll('[data-shot]')) el.src = `img/${this.lang}_${el.dataset.shot}.webp`;
    for (const el of document.querySelectorAll('[data-only]')) el.hidden = el.dataset.only !== this.lang;
    for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === this.lang);
    if (document.body.dataset.page !== 'privacy') document.title = this.t('title');
    try { localStorage.setItem('lang', this.lang); } catch { /* private mode */ }
    document.dispatchEvent(new Event('language'));
  },
  start() {
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch { /* private mode */ }
    const asked = new URLSearchParams(location.search).get('lang');
    for (const b of document.querySelectorAll('[data-lang]')) b.addEventListener('click', () => this.set(b.dataset.lang));
    this.set(asked || saved || navigator.language.slice(0, 2));
  },
};
if (!document.getElementById('stage')) I18N.start();
