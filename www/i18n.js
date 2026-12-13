// ===== Мови: вибір, переклад інтерфейсу та даних (ключ = український текст) =====
const LANGS = [
  {k: 'uk', n: 'Українська', f: 'ua'}, {k: 'en', n: 'English', f: 'gb'}, {k: 'de', n: 'Deutsch', f: 'de'}, {k: 'pl', n: 'Polski', f: 'pl'},
  {k: 'fr', n: 'Français', f: 'fr'}, {k: 'ja', n: '日本語', f: 'jp'}, {k: 'zh-Hans', n: '简体中文', f: 'cn'}, {k: 'zh-Hant', n: '繁體中文', f: 'tw'},
];
const LANG_KEY = 'jp-lang';
let LANG = (() => { try { return localStorage.getItem(LANG_KEY) || 'uk'; } catch (e){ return 'uk'; } })();
{ const m = location.search.match(/[?&]lang=([\w-]+)/); if (m) LANG = m[1]; }
if (!LANGS.some(l => l.k === LANG)) LANG = 'uk';
window.I18N = window.I18N || {};
const I18N_MISS = new Set();
function L(s, ...a){
  let t = s; if (LANG !== 'uk' && typeof s === 'string'){ const d = I18N[LANG]; if (d && d[s] != null) t = d[s]; else if (/[А-яІіЇїЄєҐґ]/.test(s)) I18N_MISS.add(s); }
  return a.length ? String(t).replace(/\{(\d)\}/g, (m, i) => a[+i] ?? '') : t;
}
const qq = (t) => /^(ja|zh)/.test(LANG) ? '「' + t + '」' : LANG === 'en' ? '“' + t + '”' : /^(de|pl)$/.test(LANG) ? '„' + t + '“' : '«' + t + '»';
const lcName = (s) => LANG === 'de' ? s : s.toLowerCase();
// прапори малюються SVG, щоб однаково виглядали на будь-якому телефоні
const FLAGS = {
  ua: '<rect width="30" height="10" fill="#0057b7"/><rect y="10" width="30" height="10" fill="#ffd700"/>',
  gb: '<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/>',
  de: '<rect width="30" height="7" fill="#000"/><rect y="6.67" width="30" height="6.67" fill="#dd0000"/><rect y="13.33" width="30" height="6.67" fill="#ffce00"/>',
  pl: '<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#dc143c"/>',
  fr: '<rect width="10" height="20" fill="#0055a4"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#ef4135"/>',
  jp: '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>',
  cn: '<rect width="30" height="20" fill="#ee1c25"/><polygon fill="#ffff00" points="5,2.2 5.9,4.9 8.7,4.9 6.4,6.6 7.3,9.3 5,7.6 2.7,9.3 3.6,6.6 1.3,4.9 4.1,4.9"/><g fill="#ffff00"><circle cx="10" cy="2" r="0.9"/><circle cx="12" cy="4" r="0.9"/><circle cx="12" cy="7" r="0.9"/><circle cx="10" cy="9" r="0.9"/></g>',
  tw: '<rect width="30" height="20" fill="#fe0000"/><rect width="15" height="10" fill="#000095"/><circle cx="7.5" cy="5" r="3.6" fill="#fff"/><circle cx="7.5" cy="5" r="2.2" fill="#000095"/><circle cx="7.5" cy="5" r="1.8" fill="#fff"/>',
};
const flagSvg = (f, w = 42) => `<svg class="flag" viewBox="0 0 30 20" width="${w}" height="${Math.round(w * 2 / 3)}">${FLAGS[f]}</svg>`;
function setLang(k){ try { localStorage.setItem(LANG_KEY, k); } catch (e){} location.reload(); }

// переклад даних гри (назви, квести, навчання, лор) один раз після завантаження всіх скриптів
const trHtml = (h) => h.replace(/>([^<>]+)</g, (m, t) => { const s = t.trim(); return s ? '>' + t.replace(s, L(s)) + '<' : m; });
function deepTr(o, seen = new Set()){
  if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o);
  for (const k of Object.keys(o)){ const v = o[k];
    if (typeof v === 'string'){ if (/[А-яІіЇїЄєҐґ]/.test(v)) o[k] = /</.test(v) ? trHtml(v) : L(v); }
    else if (v && typeof v === 'object') deepTr(v, seen); }
}
function applyLang(){
  document.documentElement.lang = LANG; document.body.classList.toggle('cjk', /^(ja|zh)/.test(LANG));
  if (LANG === 'uk') return;
  for (const o of [RES, PLOT_RULES, SHOP, BKIND, HEROES, HERO_MODS, QUESTS, IDLE, INTRO, STEPS, PLOTS_ART]) deepTr(o);
  LORE = trHtml(LORE); document.title = L('Нефритовий Перевал');
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = L(e.dataset.t); });
}
if (/[?&]keys=1/.test(location.search)){ LANG = 'en'; I18N.en = {}; applyLang(); addEventListener('load', () => { const pre = document.createElement('pre'); pre.id = 'keys'; pre.textContent = JSON.stringify([...I18N_MISS]); document.body.appendChild(pre); }); } else applyLang();
if (/[?&]miss=1/.test(location.search)) addEventListener('load', () => setTimeout(() => { document.title += ' | MISS=' + JSON.stringify([...I18N_MISS]); }, 6000));
