// Sete Lab site: shared script for every page.
// Languages (EN/NO/PT), day/night mode, the greeting, "Our work" and the team.
// No cookies and no storage: the chosen language and mode travel between pages in the link (?lang=pt&mode=night).

var COMMON = {
  nb: { navHome: "Hjem", navPrices: "Priser", navHow: "Slik jobber vi", navWork: "Vårt arbeid", navApps: "Apper", navTeam: "Teamet",
        foot: "Ingen informasjonskapsler. Vi teller bare besøk anonymt." },
  pt: { navHome: "Início", navPrices: "Preços", navHow: "Como trabalhamos", navWork: "O nosso trabalho", navApps: "Aplicações", navTeam: "Equipa",
        foot: "Sem cookies. Só contamos visitas de forma anónima." }
};
var PAGE = window.PAGE_T || {};
var T = { nb: {}, pt: {} };
['nb', 'pt'].forEach(function (l) {
  var k;
  for (k in COMMON[l]) T[l][k] = COMMON[l][k];
  for (k in (PAGE[l] || {})) T[l][k] = PAGE[l][k];
});

var HELLO = {
  en: { morning: "Good morning 👋 Welcome to Sete Lab", afternoon: "Good afternoon 👋 Welcome to Sete Lab", evening: "Good evening 👋 Welcome to Sete Lab", night: "Up late? Us too 🌙" },
  nb: { morning: "God morgen 👋 Velkommen til Sete Lab", afternoon: "God ettermiddag 👋 Velkommen til Sete Lab", evening: "God kveld 👋 Velkommen til Sete Lab", night: "Oppe sent? Det er vi også 🌙" },
  pt: { morning: "Bom dia 👋 Boas-vindas à Sete Lab", afternoon: "Boa tarde 👋 Boas-vindas à Sete Lab", evening: "Boa noite 👋 Boas-vindas à Sete Lab", night: "Ainda acordado? Nós também 🌙" }
};
var MODE = { en: ['Night mode', 'Day mode'], nb: ['Nattmodus', 'Dagmodus'], pt: ['Modo noturno', 'Modo diurno'] };
var curLang = 'en';
var manualNight = null;

function param(name) {
  var m = new RegExp('[?&]' + name + '=([a-z]+)').exec(window.location.search || '');
  return m ? m[1] : null;
}
function partOfDay() {
  var h = new Date().getHours();
  if (h >= 5 && h < 12) return 'morning';
  if (h >= 12 && h < 17) return 'afternoon';
  if (h >= 17 && h < 23) return 'evening';
  return 'night';
}
function applyMode() {
  var pod = partOfDay();
  var isNight = manualNight === null ? pod === 'night' : manualNight;
  document.body.classList.toggle('night', isNight);
  var mb = document.getElementById('mode');
  if (mb) { mb.textContent = isNight ? '☀️' : '🌙'; var lbl = (MODE[curLang] || MODE.en)[isNight ? 1 : 0]; mb.title = lbl; mb.setAttribute('aria-label', lbl); }
  var el = document.getElementById('hello');
  if (el) { el.textContent = (HELLO[curLang] || HELLO.en)[pod]; el.classList.add('show'); }
  updateLinks();
}
// Keep the language and a chosen mode when moving between pages.
function updateLinks() {
  var q = [];
  if (curLang !== 'en') q.push('lang=' + curLang);
  if (manualNight !== null) q.push('mode=' + (manualNight ? 'night' : 'day'));
  document.querySelectorAll('a[data-page]').forEach(function (a) {
    a.href = a.getAttribute('data-page') + (q.length ? '?' + q.join('&') : '');
  });
}

// "Our work": a client project shows only once its url is filled in
// (and the client has said OK to being shown).
var WORK = [
  { url: 'https://calucarlos.github.io/gabriel-simbine/', name: 'Gabriel Simbine',
    type: { en: 'Musician website', nb: 'Nettside for musiker', pt: 'Site de músico' },
    desc: { en: 'A home for his music, shows and the band Mozgroove.', nb: 'Et hjem for musikken hans, konserter og bandet Mozgroove.', pt: 'Uma casa para a sua música, concertos e a banda Mozgroove.' } },
  { url: '', name: 'Mar \u00e0 Vista',
    type: { en: 'Restaurant website and app, Maputo', nb: 'Nettside og app for restaurant, Maputo', pt: 'Site e aplicação de restaurante, Maputo' },
    desc: { en: 'Menu, opening hours and directions, on any phone.', nb: 'Meny, åpningstider og veibeskrivelse, på alle mobiler.', pt: 'Menu, horário e como chegar, em qualquer telemóvel.' } }
];
var VISIT = { en: 'Visit', nb: 'Besøk', pt: 'Visitar' };
function showWork() {
  var grid = document.getElementById('workGrid');
  if (!grid) return;
  var live = WORK.filter(function (w) { return w.url; });
  var sec = document.getElementById('work');
  if (sec && sec.hasAttribute('data-hide-empty')) sec.hidden = live.length === 0;
  var empty = document.getElementById('workEmpty');
  if (empty) empty.hidden = live.length > 0;
  grid.querySelectorAll('.client').forEach(function (c) { c.remove(); });
  live.forEach(function (w) {
    var c = document.createElement('div'); c.className = 'card client';
    var h = document.createElement('h3'); h.textContent = w.name;
    var t = document.createElement('div'); t.className = 'type'; t.textContent = w.type[curLang] || w.type.en;
    var p = document.createElement('p'); p.textContent = w.desc[curLang] || w.desc.en;
    var a = document.createElement('a'); a.className = 'btn dark'; a.href = w.url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = VISIT[curLang] || VISIT.en;
    c.appendChild(h); c.appendChild(t); c.appendChild(p); c.appendChild(a); grid.appendChild(c);
  });
}

// The team: someone shows only once show is true (after they have agreed to be on the site).
var TEAM = [
  { show: true, name: 'Cal\u00fa Tsemane',
    role: { en: 'Founder & CEO', nb: 'Gründer og daglig leder', pt: 'Fundador e CEO' },
    bio: { en: 'Sets the direction and builds the apps and websites.', nb: 'Setter retningen og lager appene og nettsidene.', pt: 'Define a direção e constrói as aplicações e os sites.' } },
  { show: true, name: 'Lilliana Donaldo',
    role: { en: 'Founding Product Lead', nb: 'Produktleder', pt: 'Líder de Produto' },
    bio: { en: 'Makes sure we build the right things, in the right order.', nb: 'Sørger for at vi lager de riktige tingene, i riktig rekkefølge.', pt: 'Garante que construímos as coisas certas, pela ordem certa.' } },
  { show: false, name: 'Ellisiv Brattfjord',
    role: { en: 'Founding Communications Lead', nb: 'Kommunikasjonsleder', pt: 'Líder de Comunicação' },
    bio: { en: 'Tells the world what we do, simply and honestly.', nb: 'Forteller verden hva vi gjør, enkelt og ærlig.', pt: 'Conta ao mundo o que fazemos, de forma simples e honesta.' } }
];
function showTeam() {
  var grid = document.getElementById('teamGrid');
  if (!grid) return;
  grid.innerHTML = '';
  TEAM.filter(function (m) { return m.show; }).forEach(function (m) {
    var c = document.createElement('div'); c.className = 'card person';
    var h = document.createElement('h3'); h.textContent = m.name;
    var r = document.createElement('div'); r.className = 'role'; r.textContent = m.role[curLang] || m.role.en;
    var p = document.createElement('p'); p.textContent = m.bio[curLang] || m.bio.en;
    c.appendChild(h); c.appendChild(r); c.appendChild(p); grid.appendChild(c);
  });
}

var EN = {};
document.querySelectorAll('[data-t]').forEach(function (el) { EN[el.getAttribute('data-t')] = el.innerHTML; });
T.en = EN;
function setLang(l) {
  curLang = T[l] ? l : 'en';
  var d = T[curLang];
  document.querySelectorAll('[data-t]').forEach(function (el) { var k = el.getAttribute('data-t'); if (d[k] != null) el.innerHTML = d[k]; });
  document.querySelectorAll('.langs button[data-l]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-l') === curLang); });
  document.documentElement.lang = curLang === 'nb' ? 'no' : curLang;
  applyMode();
  showWork();
  showTeam();
}
document.querySelectorAll('.langs button[data-l]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-l')); }); });
var modeBtn = document.getElementById('mode');
if (modeBtn) modeBtn.addEventListener('click', function () { manualNight = !document.body.classList.contains('night'); applyMode(); });
setInterval(applyMode, 60000);

var pm = param('mode');
if (pm === 'night') manualNight = true; else if (pm === 'day') manualNight = false;
var pl = param('lang');
var nl = (navigator.language || 'en').toLowerCase();
if (pl === 'nb' || pl === 'pt' || pl === 'en') setLang(pl);
else if (nl.indexOf('nb') === 0 || nl.indexOf('nn') === 0 || nl.indexOf('no') === 0) setLang('nb');
else if (nl.indexOf('pt') === 0) setLang('pt');
else setLang('en');

// On small screens, scroll the page menu so the current page is visible.
(function () {
  var bar = document.querySelector('.links');
  var here = bar && bar.querySelector('a.here');
  if (bar && here && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = Math.max(0, here.offsetLeft - (bar.clientWidth - here.offsetWidth) / 2);
})();
