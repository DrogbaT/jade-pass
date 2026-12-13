// ===== Нефритовий Перевал — прототип гри (з нуля) =====
// Ділянка (оренда) → будівництво з магазину → виробництво їжі й дерева → шахта (стіни, камені, опори) → ринок.
let W0 = 2000, H0 = 1520; const DAY = 90; // секунд на день
const RES = {
  coins: {n: 'Монети', i: '🪙'},
  veg: {n: 'Овочі', i: '🥔', p: 4, food: 1}, grain: {n: 'Зерно', i: '🌾', p: 3, food: 1}, eggs: {n: 'Яйця', i: '🥚', p: 5, food: 1}, honey: {n: 'Мед', i: '🍯', p: 9, food: 2},
  logs: {n: 'Колоди', i: '🪵', p: 3}, beams: {n: 'Бруси', i: '🟫', p: 9}, wood: {n: 'Дрова', i: '🔥', p: 2},
  stone: {n: 'Порода', i: '🪨', p: 1}, jade: {n: 'Нефрит', i: '🟢', p: 14}, marble: {n: 'Мармур', i: '⬜', p: 8}, gold: {n: 'Золото', i: '🟡', p: 20}, gem: {n: 'Самоцвіт', i: '💎', p: 70},
};
const SELLABLE = ['veg', 'grain', 'eggs', 'honey', 'logs', 'beams', 'wood', 'stone', 'jade', 'marble', 'gold', 'gem'];
const PLOT_RULES = { // оренда/день, шахта, шанси на кожен камінь
  slope:    {rent: 10, mine: 0, ore: 'jade',   pOre: 0.08, pGem: 0.004, pGeode: 0.05, desc: 'Дешевий бідний схил. Багато породи.'},
  dryriver: {rent: 22, mine: 3, ore: 'gold',   pOre: 0.3,  pGem: 0.008, pGeode: 0.06, desc: 'Старе русло: золото в стінах і на промивці.'},
  ledge:    {rent: 22, mine: 2, ore: 'jade',   pOre: 0.3,  pGem: 0.008, pGeode: 0.06, desc: 'Зелений уступ: нефритова жила, родюча земля.'},
  quarry:   {rent: 30, mine: 6, ore: 'marble', pOre: 0.55, pGem: 0.004, pGeode: 0.05, desc: 'Кар\'єр: мармурові брили.'},
  cliffs:   {rent: 30, mine: 8, ore: 'jade',   pOre: 0.15, pGem: 0.02,  pGeode: 0.1,  desc: 'Обриви: жеоди й самоцвіти, але дорого.'},
};
// будівлі з магазину: модель, масштаб, вартість, виробництво
const SHOP = {
  garden:     {n: 'Город', f: mGarden, w: 2, d: 2, s: 0.9, cost: 60, out: 'veg', q: 3, t: 40, farm: true, desc: 'Овочі: 3 за 40 с'},
  coop:       {n: 'Курник', f: mCoop, w: 2, d: 2, s: 0.9, cost: 140, out: 'eggs', q: 2, t: 30, farm: true, desc: 'Яйця: 2 за 30 с'},
  field:      {n: 'Поле', f: mField, w: 3, d: 2, s: 0.8, cost: 200, out: 'grain', q: 6, t: 70, farm: true, desc: 'Зерно: 6 за 70 с'},
  greenhouse: {n: 'Теплиця', f: mGreenhouse, w: 2, d: 2, s: 0.9, cost: 260, out: 'veg', q: 5, t: 45, farm: true, desc: 'Овочі: 5 за 45 с'},
  apiary:     {n: 'Пасіка', f: mApiary, w: 2, d: 2, s: 0.9, cost: 180, out: 'honey', q: 2, t: 60, farm: true, desc: 'Мед: 2 за 60 с (ситний)'},
  wcHut:      {n: 'Хата лісоруба', f: mWoodcutterHut, w: 2, d: 2, s: 0.75, cost: 120, out: 'logs', q: 2, t: 35, desc: 'Колоди: 2 за 35 с'},
  woodshed:   {n: 'Дровітня', f: mWoodshed, w: 2, d: 2, s: 0.75, cost: 90, inp: 'logs', out: 'wood', q: 3, t: 20, desc: '1 колода → 3 дрова'},
  carpentry:  {n: 'Теслярня', f: mCarpentry, w: 2, d: 2, s: 0.75, cost: 160, inp: 'logs', out: 'beams', q: 1, t: 25, desc: '1 колода → 1 брус (опори)'},
  wtower:     {n: 'Водонапірна вежа', f: mWaterTower, w: 2, d: 2, s: 0.5, cost: 180, boost: 0.3, desc: 'Ферми поруч +30% швидше'},
  well:       {n: 'Криниця', f: mWell, w: 2, d: 2, s: 0.5, cost: 70, boost: 0.15, desc: 'Ферми поруч +15% швидше'},
  cellar:     {n: 'Погріб', f: mCellar, w: 2, d: 2, s: 0.75, cost: 120, cap: 30, desc: 'Місткість +30'},
  store:      {n: 'Склад', kind: 'storage', cost: 150, cap: 40, desc: 'Місткість +40'},
};
for (const [k, it] of Object.entries(SHOP)){
  if (it.kind) continue;
  const fw = Math.ceil(it.w * it.s * 2 - 0.05) / 2, fd = Math.ceil(it.d * it.s * 2 - 0.05) / 2;
  BKIND[k] = {name: it.n, fw, fd, draw: (x, y) => drawModelAt(it, x, y)};
}
BKIND.storage.name = 'Склад';
function drawModelAt(it, x, y, lv){
  const z = Z(x + 0.05, y + 0.05); const [ox, oy] = P(x, y, z);
  const sv = {OX: ISO.OX, OY: ISO.OY}; const zs = Z; g.save(); g.translate(ox, oy); g.scale(it.s, it.s); ISO.OX = 0; ISO.OY = 0; Z = () => 0;
  try { seed(7); it.f(lv || 1); } finally { Z = zs; ISO.OX = sv.OX; ISO.OY = sv.OY; g.restore(); }
}

// ---------- state ----------
// 5 слотів збереження; старе збереження переїжджає в слот 1
const SLOTS = 5, SLOT_KEY = (i) => 'jp-slot-' + i;
let CUR = (() => { try { return +localStorage.getItem('jp-slot-cur') || 1; } catch (e){ return 1; } })();
try { const old = localStorage.getItem('jp-proto-v1'); if (old && !localStorage.getItem(SLOT_KEY(1))){ localStorage.setItem(SLOT_KEY(1), old); } if (old) localStorage.removeItem('jp-proto-v1'); } catch (e){}
let KEY = SLOT_KEY(CUR);
function useSlot(i){ CUR = i; KEY = SLOT_KEY(i); try { localStorage.setItem('jp-slot-cur', String(i)); } catch (e){} }
function slotInfo(i){ try { const s = JSON.parse(localStorage.getItem(SLOT_KEY(i))); return s && s.res && s.plot ? s : null; } catch (e){ return null; } }
let S = null;
function fresh(){ return {coins: 150, plot: null, day: 1, tday: 0, res: {veg: 8, grain: 0, eggs: 0, honey: 0, logs: 3, beams: 1, wood: 3, stone: 0, jade: 0, marble: 0, gold: 0, gem: 0}, b: [], nid: 1, mult: {}, morale: 1, mine: {depth: 0, sup: 0, face: null}, log: [], st: {col: 0, clr: 0, sold: 0, sup: 0, talk: 0}, tut: 0, q: {}, hero: null}; }
function save(){ try { S.saved = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e){} }
function load(){ try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.res){ s.st = s.st || {col: 0, clr: 0, sold: 0}; s.tut = s.tut || 0; s.q = s.q || {}; s.hero = s.hero || 'bohdan'; return s; } } catch (e){} return null; }
const cap = () => 60 + S.b.reduce((a, b) => a + Math.round(((SHOP[b.shop || b.kind] || {}).cap || 0) * lvMul(b)), 0);
// їдці: базова артіль + робітники кожного виробництва (цех 1, +0,5 за рівень; ферма 0,5) + шахтар
function eatInfo(){ const o = {base: 3 + (MOD().eat || 0), work: 0, nw: 0, farm: 0, nf: 0, miner: 0};
  if (S && S.b) for (const b of S.b){ const it = SHOP[b.kind]; if (!it || !(it.out || it.craft)) continue; const lv = b.lv || 1;
    if (it.farm){ o.farm += 0.5; o.nf++; } else { o.work += 1 + 0.5 * (lv - 1); o.nw++; } }
  if (S && S.mine && S.mine.worker && !S.mine.worker.stop) o.miner = 1;
  o.total = Math.ceil(o.base + o.work + o.farm + o.miner); return o; }
const eaters = () => eatInfo().total;
function foodPrice(){ return Math.ceil(RES.veg.p * 1.8); }
function urgentFood(){ const n = Math.ceil(S.hungry), p = foodPrice();
  return `<div class="lvbox" style="border-color:#e0664a"><p>⚠️ ${L('Бракує {0} порцій. Поки люди голодні, цехи й шахта працюють на 40% повільніше. Ферми голод не гальмує.', n)}</p>
  <p class="hint">${L('Що зробити: зібрати врожай з городу чи поля, купити їжу або продати щось і купити.')}</p>
  <div class="row">${['honey', 'eggs', 'veg', 'grain'].some(k => S.res[k] > 0) ? `<button onclick="feedNow()">🍲 ${L('Нагодувати зараз')}</button>` : ''}<button onclick="buyFood(${n})" ${S.coins < n * p ? 'disabled' : ''}>${L('Купити {0} 🥔 за {1} 🪙', n, n * p)}</button><button class="ghost" onclick="sheet();market()">${L('Ринок')}</button></div></div>`; }
function feedNow(){ const r = S.res; for (const k of ['honey', 'eggs', 'veg', 'grain']){ while (S.hungry > 0 && r[k] > 0){ r[k]--; S.hungry -= RES[k].food; } }
  if (S.hungry <= 0){ S.hungry = 0; S.morale = 1; toast(L('Жителі нарешті поїли, робота знову йде на повну')); } hud(); save(); sheet(); }
function buyFood(n){ const p = foodPrice(); n = Math.min(n, Math.floor(S.coins / p)); if (n <= 0) return; S.coins -= n * p; S.res.veg += n; toast(L('Куплено {0} 🥔', n)); feedNow(); }
function foodSheet(){ const e = eatInfo(); const f = ['honey', 'eggs', 'veg', 'grain'].reduce((a, k) => a + (S.res[k] || 0) * RES[k].food, 0);
  sheet(`<h3>${L('🍲 Їжа артілі')}</h3><p>${L('Щодня їдять: {0}', e.total)}</p>
  <p class="hint">${L('Артіль: {0}', e.base)}<br>${L('Робітники цехів ({0}): {1}', e.nw, e.work)}<br>${L('Робітники ферм ({0}): {1}', e.nf, e.farm)}${e.miner ? '<br>' + L('Шахтар: {0}', 1) : ''}</p>
  <p>${L('Запасу вистачить на {0} дн.', Math.floor(f / Math.max(1, e.total)))}</p>${S.hungry > 0 ? urgentFood() : ''}<p class="hint">${L('Кожне виробництво наймає людей, і їх треба годувати. Цех з’їдає 1 порцію на день і ще 0,5 за кожен рівень, ферма 0,5.')}</p>
  <div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`); }
const price = (k) => Math.max(1, Math.round(RES[k].p * (S.mult[k] ?? 1) * (MOD().sell || 1)));

// ---------- screens ----------
const $ = (id) => document.getElementById(id);
const cv = $('c'), ctx = cv.getContext('2d'), mc = $('m'), mctx = mc.getContext('2d');
let base = null, mode = 'start', placing = null, drag = null, build = false, fx = [], dirty = true, mineBase = null, shake = 0;
const toast = (t, ms = 2000) => { const el = $('toast'); el.textContent = t; el.style.opacity = 1; clearTimeout(toast.h); toast.h = setTimeout(() => el.style.opacity = 0, ms); };
function show(id){ for (const s of ['start', 'plotv', 'minev', 'worldv', 'cityv']) $(s).style.display = s === id ? 'block' : 'none'; mode = id; }
// --- головне меню ---
let menuBg = false, newArm = false;
function mainMenu(){
  sheet(); slotArm = null; if (S && S.plot) save(); show('menu'); const m = $('menu'); m.style.display = 'flex'; newArm = false; $('mnew').textContent = L('Нова гра');
  $('mcont').style.display = S && S.plot ? '' : 'none'; $('mload').style.display = Array.from({length: SLOTS}, (_, j) => slotInfo(j + 1)).some(Boolean) ? '' : 'none';
  if (!menuBg){ menuBg = true; setPlot('pereval'); drawValley($('mbg').getContext('2d'), (PLOTS_ART.pereval.heroes || []).map(h => heroAt(...h))); setCtx(ctx); }
}
const hideMenu = () => { $('menu').style.display = 'none'; };
$('mnew').onclick = () => slotsSheet('new');
$('mload').onclick = () => slotsSheet('load');
function startNew(i){ useSlot(i); try { localStorage.removeItem(KEY); } catch (e){} S = null; PICKED = null; sheet(); hideMenu(); show('start'); $('cards').innerHTML = ''; intro(() => chooseHero(startScreen)); }
function loadSlot(i){ useSlot(i); S = load(); if (!S) return; sheet(); hideMenu(); enterPlot(); }
let slotArm = null;
function slotsSheet(m){
  const when = (t) => t ? new Date(t).toLocaleString(LANG, {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'}) : '';
  const rows = Array.from({length: SLOTS}, (_, j) => { const i = j + 1, s = slotInfo(i); const armed = slotArm === m + i;
    const info = s ? `<b>${HEROES[s.hero] ? HEROES[s.hero].name : ''} · ${PLOTS_ART[s.plot].title}</b><small>${L('День {0}', s.day)} · 🪙 ${Math.floor(s.coins)} · ⛏ ${L('{0} м', s.mine.depth)}${s.saved ? ' · ' + when(s.saved) : ''}</small>` : `<b class="empty">${L('Порожній слот')}</b>`;
    const pic = s && HEROES[s.hero] ? `<img src="${faceOf(s.hero)}">` : '<span class="slot0">＋</span>';
    let act = '';
    if (m === 'new') act = `<button onclick="slotPick('new',${i})" class="${armed ? 'warn' : ''}">${armed ? L('Перезаписати?') : s ? L('Почати тут') : L('Почати')}</button>`;
    else act = s ? `<button onclick="slotPick('load',${i})">${L('Грати')}</button><button class="ghost${slotArm === 'del' + i ? ' warn' : ''}" onclick="slotPick('del',${i})">${slotArm === 'del' + i ? L('Точно?') : '🗑'}</button>` : '';
    return `<div class="slot ${i === CUR && s ? 'cur' : ''}"><div class="sn">${i}</div>${pic}<div class="si">${info}</div><div class="sa">${act}</div></div>`; }).join('');
  sheet(`<h3>${m === 'new' ? L('Нова гра: обери слот') : L('Завантажити гру')}</h3>${rows}<div class="row"><button class="ghost" onclick="slotArm=null;sheet()">${L('Закрити')}</button></div>`);
}
function slotPick(m, i){
  if (m === 'new'){ if (slotInfo(i) && slotArm !== 'new' + i){ slotArm = 'new' + i; slotsSheet('new'); return; } slotArm = null; startNew(i); }
  else if (m === 'load'){ slotArm = null; loadSlot(i); }
  else if (m === 'del'){ if (slotArm !== 'del' + i){ slotArm = 'del' + i; slotsSheet('load'); return; } slotArm = null; try { localStorage.removeItem(SLOT_KEY(i)); } catch (e){} if (i === CUR) S = null; mainMenu(); slotsSheet('load'); }
}
$('mcont').onclick = () => { hideMenu(); enterPlot(); };
$('mset').onclick = () => settings();
$('mexit').onclick = () => { save && S && S.plot && save(); const app = window.Capacitor && ((Capacitor.Plugins && Capacitor.Plugins.App) || (Capacitor.registerPlugin && Capacitor.registerPlugin('App'))); if (app && app.exitApp){ app.exitApp(); return; } try { window.close(); } catch (e){} setTimeout(() => toast(L('Прогрес збережено. Щоб вийти, просто закрий вкладку чи застосунок.'), 3500), 250); };
$('menub').onclick = () => mainMenu();
function settings(){
  sheet(`<h3>⚙️ ${L('Налаштування')}</h3><h4>${L('Мова')}</h4><div class="langs">${LANGS.map(l => `<div class="lang ${l.k === LANG ? 'on' : ''}" onclick="setLang('${l.k}')">${flagSvg(l.f, 34)}<span lang="${l.k}">${l.n}</span></div>`).join('')}</div><div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`);
}

// --- start screen: rent a plot ---
const ORDER = ['slope', 'dryriver', 'ledge', 'quarry', 'cliffs'];
function startScreen(){
  show('start');
  $('cards').innerHTML = ORDER.map(k => `<div class="card" data-p="${k}"><canvas width="500" height="380" id="th_${k}"></canvas><b>${PLOTS_ART[k].title}</b><small>${PLOT_RULES[k].desc}</small><span>${L('Оренда: {0} 🪙 / день', PLOT_RULES[k].rent)}</span></div>`).join('');
  let i = 0; const next = () => { if (i >= ORDER.length || mode !== 'start') return; const k = ORDER[i++]; const off = document.createElement('canvas'); off.width = W0; off.height = H0; setPlot(k); drawValley(off.getContext('2d'), (PLOTS_ART[k].heroes || []).map(h => heroAt(...h))); const t = $('th_' + k); t.getContext('2d').drawImage(off, 150, 120, 1700, 1292, 0, 0, 500, 380); setTimeout(next, 30); };
  setTimeout(next, 50);
}
$('cards').onclick = (e) => { const c = e.target.closest('.card'); if (!c) return; rent(c.dataset.p); };
let PICKED = null; const MOD = () => (HERO_MODS[(S && S.hero) || PICKED] || {});
function rent(k){
  const hk = (S && S.hero) || PICKED || 'bohdan'; S = fresh(); S.hero = hk; S.plot = k; S.coins += (MOD().coins || 0); setPlot(k); npcInit();
  S.b = BUILDINGS.map(b => ({id: 'b' + S.nid++, kind: b.kind, shop: b.kind === 'storage' ? 'store' : undefined, x: b.x, y: b.y, p: 0, ready: false, started: false}));
  S.log.push(L('День 1: орендовано «{0}».', PLOTS_ART[k].title)); save(); enterPlot();
  toast(L('Ділянку орендовано!'), 2500);
}
function enterPlot(){
  setPlot(S.plot); syncBuildings(); show('plotv'); defaultView(); npcInit(); $('ttl').innerHTML = PLOTS_ART[S.plot].title + '<small>' + PLOT_RULES[S.plot].desc + ' ' + L('Оренда {0} 🪙/день', PLOT_RULES[S.plot].rent) + '</small>'; rerender(); hud();
}
function syncBuildings(){ BUILDINGS = S.b.map(b => ({id: b.id, kind: b.kind, x: b.x, y: b.y, lv: b.lv || 1, fw: BKIND[b.kind].fw, fd: BKIND[b.kind].fd})); }
const HLIST = () => { const h = (PLOTS_ART[S.plot].heroes || [])[0]; return h && S.hero && !(window.heroAway && heroAway()) ? [heroAt(S.hero, h[1], h[2])] : []; };
function rerender(skipId){
  if (cv.width !== W0 || cv.height !== H0){ cv.width = W0; cv.height = H0; }
  base = document.createElement('canvas'); base.width = W0; base.height = H0; const oc = base.getContext('2d');
  drawValley(oc, HLIST(), skipId ? {skip: new Set([skipId])} : {}); if (build || placing || skipId){ setCtx(oc); drawBuildGrid(); } setCtx(ctx);
  window.BSPR = BUILDINGS.filter(b => b.id !== skipId).map(b => { const fw = BKIND[b.kind].fw, fd = BKIND[b.kind].fd, z = cellLevel(b.x + 0.01, b.y + 0.01) * LV; const q = [P(b.x, b.y, z), P(b.x + fw, b.y, z), P(b.x + fw, b.y + fd, z), P(b.x, b.y + fd, z)]; const x0 = Math.floor(Math.min(...q.map(p => p[0])) - 80), x1 = Math.ceil(Math.max(...q.map(p => p[0])) + 80), y0 = Math.floor(Math.min(...q.map(p => p[1])) - 340), y1 = Math.ceil(Math.max(...q.map(p => p[1])) + 70); const cvb = document.createElement('canvas'); cvb.width = x1 - x0; cvb.height = y1 - y0; const bc = cvb.getContext('2d'); bc.translate(-x0, -y0); setCtx(bc); try { drawLv(b); } catch (e){} setCtx(ctx); return {cv: cvb, x: x0, y: y0, d: b.x + fw / 2 + 0.2 + b.y + fd / 2 + 0.2}; });
}

// ---------- HUD ----------
function hud(){
  const r = S.res, c = cap();
  const food = ['veg', 'grain', 'eggs', 'honey'].reduce((a, k) => a + r[k] * RES[k].food, 0);
  $('hud').innerHTML = `<span class="pill big" onclick="resTip('coins')">🪙 ${Math.floor(S.coins)}</span><span class="pill" onclick="resTip('day')">${L('День {0}', S.day)} <i class="bar"><i style="width:${(S.tday / DAY * 100).toFixed(0)}%"></i></i></span><span class="pill" onclick="foodSheet()" style="cursor:pointer">🍲 ${food} <small>${L('/ {0} на день', eaters())}</small></span>` +
    ['veg', 'grain', 'eggs', 'honey', 'logs', 'beams', 'wood', 'stone', 'jade', 'marble', 'gold', 'gem', 'block', 'slab', 'jadeP', 'ingot', 'cutgem'].filter(k => r[k] > 0 || ['veg', 'logs', 'beams', 'wood'].includes(k)).map(k => `<span class="pill" onclick="resTip('${k}')">${RES[k].i} ${r[k]}${r[k] >= c ? '<small>' + L('макс') + '</small>' : ''}</span>`).join('') +
    (window.activeQuests ? (n => n ? `<span class="pill" onclick="questsSheet()">📋 ${n}</span>` : '')(activeQuests().length) : '') +
    (S.morale < 1 ? '<span class="pill warn hungry" onclick="foodSheet()">😟 ' + (S.hungry > 0 ? L('голодні: треба ще {0} 🍲', Math.ceil(S.hungry)) : L('холодно: −20%')) + ' ›</span>' : '');
}
const RINFO = {
  coins: 'Гроші артілі. Заробляєш продажем на ринку й квестами, витрачаєш на будівлі, оренду й найм.',
  day: 'Один день триває півтори хвилини. Щоранку жителі їдять, кухня палить дрова, а ти платиш оренду.',
  veg: 'Їжа: 1 порція. Дає Город і Теплиця.', grain: 'Їжа: 1 порція. Дає Поле.', eggs: 'Їжа: 1 порція. Дає Курник.', honey: 'Їжа: 2 порції. Дає Пасіка.',
  logs: 'Дає Хата лісоруба. З колод Теслярня робить бруси, а Дровітня дрова. Ще йдуть на прокачку будівель.',
  beams: 'Робить Теслярня з колод. Потрібні для опор у шахті й прокачки будівель.',
  wood: 'Робить Дровітня з колод. Кухня щодня палить 1 дрова, інакше жителям холодно. Ще потрібні Плавильні.',
  stone: 'Порода з шахти. Каменотесня робить з неї тесаний камінь.', jade: 'Видобувається в шахті. Шліфувальня робить полірований нефрит.',
  marble: 'Видобувається в шахті. Каменерізня робить мармурові плити.', gold: 'Видобувається в шахті. Плавильня робить злитки.',
  gem: 'Рідкісна знахідка в шахті й жеодах. Огранюється в Ювелірній майстерні.',
  block: 'Робить Каменотесня з породи. Для прокачки будівель і шахти.', slab: 'Робить Каменерізня з мармуру. Для прокачки й виробів.',
  jadeP: 'Робить Шліфувальня з нефриту. Для виробів і 5 рівня будівель.', ingot: 'Робить Плавильня із золота. Для намист і 5 рівня будівель.',
  cutgem: 'Огранений у Ювелірній майстерні. Найдорожчий товар і вставка в намисто.',
};
function resTip(k){ let el = $('rtip'); if (!el){ el = document.createElement('div'); el.id = 'rtip'; el.onclick = () => el.style.display = 'none'; document.body.appendChild(el); }
  const r = RES[k]; let head, sub = '';
  if (k === 'day'){ head = '📅 ' + L('День {0}', S.day); sub = L('До кінця дня: {0} с', Math.ceil(DAY - S.tday)); }
  else if (k === 'coins'){ head = '🪙 ' + r.n + ': ' + Math.floor(S.coins); sub = L('Оренда: {0} 🪙 на день', rentNow()); }
  else { head = r.i + ' ' + r.n + ': ' + (S.res[k] || 0) + ' / ' + cap(); if (r.p) sub = L('На ринку ≈ {0} 🪙 за штуку', Math.max(1, Math.round(r.p * (S.mult[k] ?? 1)))); }
  el.innerHTML = `<b>${head}</b><p>${L(RINFO[k] || '')}</p>${sub ? `<small>${sub}</small>` : ''}<i class="rclose">${L('натисни, щоб закрити')}</i>`;
  const hb = $('hud').getBoundingClientRect(); el.style.top = (hb.bottom + 8) + 'px'; el.style.display = 'block'; clearTimeout(el._t); el._t = setTimeout(() => el.style.display = 'none', 5000); }
function add(k, q, sx, sy){ const before = S.res[k]; S.res[k] = Math.min(cap(), S.res[k] + q); const got = S.res[k] - before; if (sx != null) fx.push({x: sx, y: sy, t: 0, s: (got > 0 ? '+' + got + ' ' : L('Повно') + ' ') + RES[k].i, c: got > 0 ? '#fff2c0' : '#ff8a7a'}); return got; }

// ---------- production ----------
function boostAt(b){ let s = 0; for (const o of S.b){ const it = SHOP[o.shop || o.kind]; if (!it || !it.boost) continue; const dx = (o.x - b.x), dy = (o.y - b.y); if (Math.hypot(dx, dy) <= 3.2) s += it.boost * lvMul(o); } return s; }
function tick(dt){
  if (!S || !S.plot) return;
  S.tday += dt; if (S.tday >= DAY){ S.tday -= DAY; newDay(); }
  for (const b of S.b){ const it = SHOP[b.kind]; if (!it || !it.out) continue; if (b.ready && !b.st) b.st = 1; if ((b.st || 0) >= stCap(b)){ b.ready = true; continue; }
    if (it.inp && !b.started){ if (b.off) continue; const nd = typeof it.inp === 'string' ? {[it.inp]: 1} : it.inp; if (Object.entries(nd).every(([k, n]) => (S.res[k] || 0) >= n)){ for (const [k, n] of Object.entries(nd)) S.res[k] -= n; b.started = true; if (mode === 'plotv'){ try { const [tx, ty] = topOf(b); fx.push({x: tx, y: ty, t: 0, s: Object.entries(nd).map(([k, n]) => '−' + n + ' ' + RES[k].i).join(' '), c: '#ffb08a'}); } catch (e){} } hud(); } else continue; }
    const sp = (it.farm ? Math.max(S.morale, 1) : S.morale) * lvMul(b) * homeBonus() * (1 + (it.farm ? boostAt(b) : 0)) * (it.farm ? (MOD().farm || 1) : it.inp ? (MOD().conv || 1) : it.out === 'logs' ? (MOD().wood || 1) : 1); b.p += dt * sp / it.t; if (b.p >= 1){ b.p = 0; b.started = false; b.st = (b.st || 0) + 1; b.ready = true; } }
  if (S.hungry > 0 && ['honey', 'eggs', 'veg', 'grain'].some(k => S.res[k] > 0)){ const r = S.res, h0 = S.hungry; for (const k of ['honey', 'eggs', 'veg', 'grain']){ while (S.hungry > 0 && r[k] > 0){ r[k]--; S.hungry -= RES[k].food; } }
    if (S.hungry <= 0){ S.hungry = 0; S.morale = 1; toast(L('Жителі нарешті поїли, робота знову йде на повну')); } else toast(L('Голодні з’їли {0} 🍲, треба ще {1}', Math.round(h0 - S.hungry), Math.ceil(S.hungry))); hud(); save(); }
  for (const k of SELLABLE){ const m = S.mult[k] ?? 1; if (m < 1) S.mult[k] = Math.min(1, m + dt * 0.006); }
}
const _setPlotX = setPlot; setPlot = function(k){ setExt(S && S.plot === k ? (S.ext || 0) : 0); return _setPlotX(k); };
const EXT_COST = [800, 3000, 8000];
function expandPlot(){ const n = S.ext || 0, c = EXT_COST[n]; if (c == null || S.coins < c) return; S.coins -= c; S.ext = n + 1; setPlot(S.plot); syncBuildings(); rerender(); defaultView(); npcInit(); hud(); save(); sheet();
  toast(L('Ділянку розширено! Нова земля по краях уже твоя.'), 3500); if (window.sfx) sfx('build'); }
function expandCard(){ const n = S.ext || 0, c = EXT_COST[n]; if (c == null) return `<div class="item dim"><b>🗺 ${L('Розширення ділянки')}</b><small>${L('Ділянку розширено до максимуму')}</small></div>`;
  return `<div class="item ${S.coins < c ? 'dim' : ''}" onclick="expandPlot()"><div class="xthumb">🗺</div><b>${L('Розширити ділянку')} (${n + 1}/${EXT_COST.length})</b><small>${L('Ще одна смуга землі по краях ділянки: більше місця для будівель')}</small><span>${c} 🪙</span></div>`; }
function rentNow(){ return PLOT_RULES[S.plot].rent; }
function newDay(){
  S.day++; const n = eaters(); let need = n; const r = S.res;
  for (const k of ['honey', 'eggs', 'veg', 'grain']){ while (need > 0 && r[k] > 0){ r[k]--; need -= RES[k].food; } }
  let msg = L('День {0}: жителі ({1}) поїли', S.day, n);
  if (need > 0){ S.morale = 0.6; S.hungry = need; msg += L(', але їжі забракло! Робота повільніша.'); } else { S.morale = 1; S.hungry = 0; }
  if (r.wood > 0) r.wood--; else { S.morale = Math.min(S.morale, 0.8); msg += ' ' + L('Немає дров для кухні.'); }
  const rent = rentNow(); S.coins -= rent; msg += ' ' + L('Оренда −{0} 🪙.', rent);
  if (S.coins < 0) msg += ' ' + L('Борг! Продай щось на ринку.'); if (window.loanDay) msg += loanDay();
  toast(msg, 4000); S.log.push(msg); save();
}

// ---------- view: pan & pinch zoom (phone) ----------
const view = {z: 1, x: 0, y: 0}; const ptrs = new Map(); let pan = null;
function applyView(){ const r = innerWidth, h = innerHeight; const sc = Math.min(r / W0, h / H0); const maxX = (W0 * sc * view.z - r) / 2 + 40, maxY = (H0 * sc * view.z - h) / 2 + 40; view.x = Math.max(-Math.max(0, maxX), Math.min(Math.max(0, maxX), view.x)); view.y = Math.max(-Math.max(0, maxY), Math.min(Math.max(0, maxY), view.y)); cv.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.z})`; }
function defaultView(){ const port = innerHeight > innerWidth * 1.1; view.z = port ? Math.min(2.6, innerHeight / innerWidth * 1.15) : 1; view.x = 0; view.y = port ? innerWidth * 0.06 : 0; applyView(); }
addEventListener('resize', applyView);
cv.addEventListener('wheel', (e) => { e.preventDefault(); zoomAt(view.z * Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.0025), e.clientX, e.clientY); }, {passive: false});
// ---------- plot interaction ----------
const toCanvas = (e, c) => { const r = c.getBoundingClientRect(); const sc = (c.id === 'm' ? Math.max : Math.min)(r.width / c.width, r.height / c.height); const ox = (r.width - c.width * sc) / 2, oy = (r.height - c.height * sc) / 2; return [(e.clientX - r.left - ox) / sc, (e.clientY - r.top - oy) / sc]; };
const bOf = (id) => S.b.find(b => b.id === id);
function topOf(b){ const z = cellLevel(b.x + 0.01, b.y + 0.01) * LV; const fw = BKIND[b.kind].fw, fd = BKIND[b.kind].fd; return P(b.x + fw / 2, b.y + fd / 2, z + 95 + LV_PLINTH[b.lv || 1] + ((b.lv || 1) > 1 ? 12 : 0)); }
function hitBuilding(sx, sy){ let best = null; for (const b of BUILDINGS){ const z = cellLevel(b.x + 0.01, b.y + 0.01) * LV; const q = [P(b.x, b.y, z), P(b.x + b.fw, b.y, z), P(b.x + b.fw, b.y + b.fd, z), P(b.x, b.y + b.fd, z)]; const xs = q.map(p => p[0]), ys = q.map(p => p[1]); if (sx > Math.min(...xs) && sx < Math.max(...xs) && sy > Math.min(...ys) - 110 && sy < Math.max(...ys)) if (!best || b.x + b.y > best.x + best.y) best = b; } return best; }
function onMine(sx, sy){ const gp = pickGround(sx, sy); const [mx, my] = P(2.1, PLOT.mine.y, PLOT.mine.lvl * LV + 40); if (Math.hypot(sx - mx, sy - my) < 110) return true; return gp && FIXED.some(f => f.mine && gp.x >= f.rect[0] && gp.x < f.rect[2] && gp.y >= f.rect[1] && gp.y < f.rect[3]); }
function ghostLevel(b, x, y, res){ if (res.ok) return res.lvl; let best = -1; for (let cx = x; cx < x + b.fw - 1e-6; cx += GS) for (let cy = y; cy < y + b.fd - 1e-6; cy += GS){ const l = cellLevel(cx, cy); if (l < 4 && !inMount(cx + GS / 2, cy + GS / 2)) best = Math.max(best, l); } return best < 0 ? 1 : best; }
function drawGhost(b){
  const res = placeCheck(b, b.x, b.y, b.id); const lvl = ghostLevel(b, b.x, b.y, res); drawFootprint(b, b.x, b.y, res, lvl);
  const off = document.createElement('canvas'); off.width = W0; off.height = H0; const oc = off.getContext('2d'); setCtx(oc);
  const oldZ = Z; Z = () => lvl * LV; try { BKIND[b.kind].draw(b.x, b.y); } finally { Z = oldZ; }
  oc.globalCompositeOperation = 'source-atop'; oc.fillStyle = res.ok ? 'rgba(80,230,120,.22)' : 'rgba(240,60,50,.45)'; oc.fillRect(0, 0, W0, H0);
  setCtx(ctx); ctx.globalAlpha = 0.85; ctx.drawImage(off, 0, 0); ctx.globalAlpha = 1; drawFootprint(b, b.x, b.y, res, lvl, true); b.res = res;
}
// Тап спрацьовує лише на відпусканні: один палець, зсув < TAP_PX, коротко. Будь-який другий палець або рух = зум/пан, не тап.
const TAP_PX = 12, TAP_MS = 450, PAN_DEAD = 6; let tapC = null;
const mid = () => { const [a, b] = [...ptrs.values()]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.hypot(a[0] - b[0], a[1] - b[1])]; };
function zoomAt(nz, cx, cy){ nz = Math.max(1, Math.min(4, nz)); const k = nz / view.z; const ox = cx - innerWidth / 2, oy = cy - innerHeight / 2; view.x = ox - (ox - view.x) * k; view.y = oy - (oy - view.y) * k; view.z = nz; applyView(); }
function doTap(e){
  const [sx, sy] = toCanvas(e, cv);
  if (!build){ const nk = hitNpc(sx, sy); if (nk){ talk(nk); return; } }
  const hb = hitBuilding(sx, sy); if (hb && !build){ tapBuilding(bOf(hb.id), sx, sy); return; }
  if (onMine(sx, sy)){ if (build) toast(L('Шахту переміщати не можна: вона вбудована в скелю')); else enterMine(); }
}
cv.addEventListener('pointerdown', (e) => {
  if (mode !== 'plotv') return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (ptrs.size >= 2){ const [mx, my, d] = mid(); tapC = null; pan = {pinch: Math.max(30, d), z: view.z, mx, my, vx: view.x, vy: view.y}; if (drag){ drag = null; syncBuildings(); rerender(); } if (placing) placing.down = false; dirty = true; return; }
  const [sx, sy] = toCanvas(e, cv); const gp = pickGround(sx, sy);
  if (placing){ if (gp){ placing.x = Math.round((gp.x - placing.fw / 2) / GS) * GS; placing.y = Math.round((gp.y - placing.fd / 2) / GS) * GS; } placing.down = true; cv.setPointerCapture(e.pointerId); dirty = true; return; }
  const hb = build ? hitBuilding(sx, sy) : null;
  if (hb){ drag = {b: Object.assign({}, hb), ox: gp ? gp.x - hb.x : hb.fw / 2, oy: gp ? gp.y - hb.y : hb.fd / 2, moved: false, x0: e.clientX, y0: e.clientY, live: false}; cv.setPointerCapture(e.pointerId); return; }
  tapC = {x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId};
  pan = {x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, live: false}; cv.setPointerCapture(e.pointerId);
});
cv.addEventListener('pointermove', (e) => {
  if (mode !== 'plotv') return; if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, [e.clientX, e.clientY]);
  if (pan && pan.pinch){ if (ptrs.size < 2) return; const [mx, my, d] = mid(); const target = pan.z * Math.pow(d / pan.pinch, 0.8); view.x = pan.vx + (mx - pan.mx); view.y = pan.vy + (my - pan.my); view.z = pan.z; zoomAt(target, mx, my); return; }
  if (tapC && Math.hypot(e.clientX - tapC.x, e.clientY - tapC.y) > TAP_PX) tapC = null;
  if (pan){ const dx = e.clientX - pan.x, dy = e.clientY - pan.y; if (!pan.live && Math.hypot(dx, dy) < PAN_DEAD) return; pan.live = true; view.x = pan.vx + dx; view.y = pan.vy + dy; applyView(); return; }
  if (drag && !drag.live){ if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < TAP_PX) return; drag.live = true; rerender(drag.b.id); }
  const t = placing && placing.down ? placing : drag ? drag.b : null; if (!t) return; const [sx, sy] = toCanvas(e, cv); const gp = pickGround(sx, sy); if (!gp) return;
  const ox = drag ? drag.ox : t.fw / 2, oy = drag ? drag.oy : t.fd / 2; const nx = Math.round((gp.x - ox) / GS) * GS, ny = Math.round((gp.y - oy) / GS) * GS; if (nx !== t.x || ny !== t.y){ t.x = nx; t.y = ny; if (drag) drag.moved = true; dirty = true; }
});
cv.addEventListener('pointercancel', (e) => { ptrs.delete(e.pointerId); pan = null; tapC = null; if (drag){ drag = null; syncBuildings(); rerender(); } });
cv.addEventListener('pointerup', (e) => {
  if (mode !== 'plotv') return; ptrs.delete(e.pointerId);
  if (pan && pan.pinch){ if (ptrs.size === 1){ const [p] = [...ptrs.values()]; pan = {x: p[0], y: p[1], vx: view.x, vy: view.y, live: true}; } else if (!ptrs.size) pan = null; return; }
  const tc = tapC; tapC = null; if (pan && !ptrs.size) pan = null;
  if (tc && tc.id === e.pointerId && performance.now() - tc.t < TAP_MS){ doTap(e); return; }
  if (placing){ placing.down = false; dirty = true; return; }
  if (drag){ const {b} = drag;
    if (!drag.live){ drag = null; toast(L('Потягни будинок, щоб перемістити')); return; }
    const res = placeCheck(b, b.x, b.y, b.id); const sb = bOf(b.id);
    if (res.ok){ sb.x = b.x; sb.y = b.y; save(); } else if (drag.moved) toast(L('Не можна: {0}', res.why));
    drag = null; syncBuildings(); rerender(); dirty = true; }
});
function tapBuilding(b, sx, sy){
  const it = SHOP[b.kind];
  if (it && it.out && b.ready){ const [tx, ty] = topOf(b); const got = collectB(b, tx, ty); if (got < 0) toast(L('Склад повний — продай на ринку або збудуй погріб/склад')); hud(); save(); return; }
  const name = BKIND[b.kind].name; let txt = it ? it.desc : L('Житло для робітників'); if (b.kind === 'hauler') txt += ' · ' + haulInfo(b);
  if (it && it.out){ txt += it.inp && b.off && !b.started ? ' · ' + L('зупинено') : it.inp && !b.started ? ' · ' + L('чекає: {0}', Object.entries(typeof it.inp === 'string' ? {[it.inp]: 1} : it.inp).map(([k, n]) => (n > 1 ? n + ' ' : '') + RES[k].n).join(', ')) : ' · ' + L('готово на {0}%', Math.floor(b.p * 100)); txt += ' · ' + L('запас {0}/{1}', b.st || 0, stCap(b)); if (it.farm){ const bo = boostAt(b); if (bo) txt += ' · ' + L('полив +{0}%', Math.round(bo * 100)); } }
  sheet(`<h3>${name}</h3><p>${txt}</p>${lvBlock(b)}${it && it.inp ? `<p class="hint">${L('Цех сам бере сировину зі складу, щойно вона є.')}</p><div class="row"><button onclick="toggleOff('${b.id}')">${b.off ? L('▶ Запустити цех') : L('⏸ Зупинити цех')}</button></div>` : ''}<div class="row"><button onclick="moveMode()">${L('Перемістити')}</button>${it && it.cost ? `<button onclick="sellB('${b.id}')">${L('Знести (+{0} 🪙)', Math.floor(it.cost / 2))}</button>` : ''}<button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`);
}
function toggleOff(id){ const b = bOf(id); b.off = !b.off; save(); toast(b.off ? L('{0} зупинено, сировина лишається на складі', BKIND[b.kind].name) : L('{0} знову працює', BKIND[b.kind].name)); tapBuilding(b); }
function moveMode(){ sheet(); setBuild(true); toast(L('Перетягни будівлю на нове місце')); }
function sellB(id){ const b = bOf(id); const it = SHOP[b.kind]; S.coins += Math.floor(it.cost / 2); S.b = S.b.filter(o => o.id !== id); syncBuildings(); rerender(); sheet(); hud(); save(); }
function setBuild(on){ build = on; $('bm').classList.toggle('on', on); rerender(); dirty = true; }
$('bm').onclick = () => setBuild(!build);

// shop
const THUMB = {};
function thumb(k){ if (THUMB[k]) return THUMB[k]; const it = SHOP[k]; const c = document.createElement('canvas'); c.width = 240; c.height = 200; const x = c.getContext('2d'); setCtx(x); const sv = {...ISO}; const zs = Z; Z = () => 0;
  try { const old = it.kind && !it.f; x.translate(120, old ? 70 : 62); const sc = old ? 1.0 : 0.62 * (it.w === 3 ? 0.78 : 1); x.scale(sc, sc); ISO.OX = old ? -(0.5) * 90 + 45 : -(it.w - it.d) * ISO.HW / 2; ISO.OY = 0; if (old){ x.setTransform(1.25, 0, 0, 1.25, 120, 40); ISO.OX = 0; ISO.OY = 0; plate(1, 1); storage(0.1, 0.15); } else { plate(it.w, it.d); seed(7); it.f(); } } catch (e){ console.log(e); }
  Z = zs; Object.assign(ISO, sv); setCtx(ctx); return THUMB[k] = c.toDataURL(); }
const SHOP_CATS = [['farm', '🌾', 'Ферми', ['garden', 'coop', 'field', 'greenhouse', 'apiary', 'wtower', 'well']], ['wood', '🪵', 'Дерево', ['wcHut', 'woodshed', 'carpentry']],
  ['work', '⛏', 'Видобуток', ['mason', 'saw', 'grinder', 'smelter', 'jeweler']], ['store', '📦', 'Склади', ['cellar', 'store', 'oreStore', 'granary', 'hauler']], ['misc', '🏛', 'Інше', []]];
let shopCat = 'farm';
function shopCatOf(k){ const c = SHOP_CATS.find(c => c[3].includes(k)); return c ? c[0] : 'misc'; }
function shopOpen(cat){ if (cat) shopCat = cat; const el = $('sheet'); const keep = el.style.display === 'block' && el.querySelector('.tabs');
  const tabs = SHOP_CATS.filter(c => Object.keys(SHOP).some(k => shopCatOf(k) === c[0])).map(c => `<button class="tab ${c[0] === shopCat ? 'on' : ''}" onclick="shopOpen('${c[0]}')">${c[1]} ${L(c[2])}</button>`).join('');
  const items = Object.entries(SHOP).filter(([k]) => shopCatOf(k) === shopCat);
  sheet(`<h3>${L('Магазин')}</h3><div class="tabs">${tabs}</div><div class="grid">${shopCat === 'misc' ? expandCard() : ''}${items.map(([k, it]) => chLocked(it) ? `<div class="item dim"><img src="${thumb(k)}"><b>${it.n}</b><small>${it.desc}</small><span>🔒 ${L('Глава {0}', it.ch)}</span></div>` : `<div class="item ${S.coins < it.cost ? 'dim' : ''}" onclick="buy('${k}')"><img src="${thumb(k)}"><b>${it.n}</b><small>${it.desc}</small><span>${it.cost} 🪙</span></div>`).join('')}</div><div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`, true);
  if (keep) el.scrollTop = 0; }
$('shopb').onclick = () => shopOpen();
function buy(k){ const it = SHOP[k]; if (chLocked(it)){ toast(L('Відкриється в главі {0}', it.ch)); return; } if (S.coins < it.cost){ toast(L('Не вистачає монет')); return; } sheet(); const kind = it.kind || k;
  placing = {id: '_new', kind, shop: k, fw: BKIND[kind].fw, fd: BKIND[kind].fd, x: 5, y: 5}; build = true; rerender(); $('place').style.display = 'flex'; dirty = true; toast(L('Торкнись землі, щоб обрати місце')); }
$('pok').onclick = () => { const p = placing; const res = placeCheck(p, p.x, p.y, '_new'); if (!res.ok){ toast(L('Не можна: {0}', res.why)); return; } const it = SHOP[p.shop]; S.coins -= it.cost; S.b.push({id: 'b' + S.nid++, kind: p.kind, shop: p.shop, x: p.x, y: p.y, p: 0, ready: false, started: false}); placing = null; $('place').style.display = 'none'; build = false; $('bm').classList.remove('on'); syncBuildings(); rerender(); hud(); save(); toast(L('{0} збудовано!', it.n)); };
$('pno').onclick = () => { placing = null; $('place').style.display = 'none'; build = false; rerender(); dirty = true; };

// market
function market(){
  const rows = SELLABLE.filter(k => S.res[k] > 0).map(k => { const m = S.mult[k] ?? 1; return `<div class="mrow"><span>${RES[k].i} ${RES[k].n} <small>×${S.res[k]}</small></span><span class="pr ${m < 0.8 ? 'low' : ''}">${price(k)} 🪙${m < 0.95 ? ` <small>↓${Math.round((1 - m) * 100)}%</small>` : ''}</span><button onclick="sell('${k}',1)">${L('Продати 1')}</button><button onclick="sell('${k}',10)">×10</button></div>`; }).join('') || '<p>' + L('Нічого продати. Збери урожай чи накопай каміння.') + '</p>';
  sheet(`<h3>${L('Ринок Перевалу')}</h3><p class="hint">${L('Коли продаєш багато одного товару, ціна падає. Потім поволі відновлюється.')}</p>${rows}<div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`, true);
}
function sell(k, n){ let got = 0; for (let i = 0; i < n && S.res[k] > 0; i++){ got += price(k); S.res[k]--; S.mult[k] = Math.max(0.3, (S.mult[k] ?? 1) * (RES[k].p > 20 ? 0.9 : 0.95)); } S.coins += got; if (got) S.st.sold++; toast(`+${got} 🪙`); hud(); save(); market(); }
$('mktb').onclick = market;
function sheet(html, wide){ const el = $('sheet'); if (!html){ el.style.display = 'none'; return; } el.innerHTML = '<button class="ghost sx" onclick="sheet()" aria-label="close">✕</button>' + html; el.scrollTop = 0; el.className = wide ? 'wide' : ''; el.style.display = 'block'; }
$('logb').onclick = () => sheet(`<h3>📜 ${L('Літопис Перевалу')}</h3>${LORE}<h4>${L('Твоя артіль')}</h4>${S.log.slice(-12).reverse().map(l => `<p class="hint">${l}</p>`).join('')}<div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`);

// ---------- mine ----------
const KINDS = {crusted: 'stone', geode: 'geode', ruby: 'gem', sapph: 'gem', amethyst: 'gem', jade: 'jade', gold: 'gold', marble: 'marble'};
const SUP_HOLD0 = 4; Object.defineProperty(window, 'SUP_HOLD', {get: () => SUP_HOLD0 + ((typeof S !== 'undefined' && S && S.hero && window.MOD) ? (MOD().hold || 0) : 0)});
const TIERS = [
  {from: 0,   name: 'Верхній ярус',   hp: 0, wall: 6,  geode: 1,   gem: 1,   gIn: 0.12, mix: 0,    pal: null},
  {from: 40,  name: 'Середній ярус',  hp: 1, wall: 9,  geode: 1.4, gem: 1.25, gIn: 0.2, mix: 0.06, pal: ['#5c5a66', 0.22]},
  {from: 120, name: 'Глибокий ярус',  hp: 2, wall: 12, geode: 1.8, gem: 1.6, gIn: 0.3,  mix: 0.1,  pal: ['#3c3c52', 0.38]},
  {from: 250, name: 'Нефритове серце', hp: 3, wall: 15, geode: 2.3, gem: 2.1, gIn: 0.42, mix: 0.14, pal: ['#2f5a4c', 0.42]}];
function tierIx(d){ let i = 0; while (i + 1 < TIERS.length && d >= TIERS[i + 1].from) i++; return i; }
function TIER(){ return TIERS[tierIx(S.mine.depth)]; }
function wallHp(){ return TIER().wall; }
function supState(){ const m = S.mine; if (m.grace == null) m.grace = 7; const u = m.depth - m.sup, bare = Math.max(0, u - SUP_HOLD);
  return {u, held: u <= SUP_HOLD, holdLeft: SUP_HOLD - u, bare, risk: bare >= m.grace}; }
function placeSupport(){ S.mine.sup = S.mine.depth; S.mine.grace = 7 + Math.floor(Math.random() * 6); }
function newFace(){
  const r = PLOT_RULES[S.plot]; const n = Math.min(5, 2 + Math.floor(Math.random() * 4) + (MOD().stones || 0)); const st = []; let tries = 0;
  while (st.length < n && tries++ < 200){ const s = {u: 0.18 + Math.random() * 0.64, v: 0.25 + Math.random() * 0.55, r: 0.07 + Math.random() * 0.05}; if (st.some(o => Math.hypot(o.u - s.u, (o.v - s.v) * 1.2) < o.r + s.r + 0.04)) continue;
    const T = TIER(), pg = r.pGem * T.gem, pgd = r.pGeode * T.geode; const x = Math.random(); s.kind = x < pg * (MOD().gem || 1) ? ['ruby', 'sapph', 'amethyst'][Math.floor(Math.random() * 3)] : x < pg * (MOD().gem || 1) + pgd ? 'geode' : x < pg * (MOD().gem || 1) + pgd + r.pOre * (MOD().ore || 1) ? r.ore : 'crusted';
    if (s.kind === 'crusted' && Math.random() < T.mix){ const o = ['jade', 'marble', 'gold'].filter(k => k !== r.ore); s.kind = o[Math.floor(Math.random() * o.length)]; }
    s.hp = s.full = (s.kind === 'crusted' ? 2 : s.kind === 'geode' ? 3 : KINDS[s.kind] === 'gem' ? 4 : 3) + T.hp; st.push(s); }
  return st;
}
function mineOpts(){ const v = MINE_VARIANTS[PLOT_RULES[S.plot].mine]; const m = S.mine; const unsup = m.depth - m.sup;
  return Object.assign({}, v, {seed: v.seed + m.depth * 13, stones: m.face, frames: unsup <= SUP_HOLD ? (v.frames || 2) : 0, broken: false, props: supState().risk ? v.props : null}, tierPal(v.pal)); }
function tierPal(p){ const t = TIER().pal; if (!t || !p) return {}; const o = {}; for (const [k, c] of Object.entries(p)) o[k] = typeof c === 'string' && c[0] === '#' ? mix(c, t[0], t[1]) : c; return {pal: o, fog: 0.9}; }
function enterMine(){ if (!S.mine.face || !S.mine.face.length && !S.mine.cleared) S.mine.face = newFace(); show('minev'); renderMine(); mineHud(); }
function renderMine(){ mineBase = document.createElement('canvas'); mineBase.width = mc.width; mineBase.height = mc.height; drawMineScene(mineBase.getContext('2d'), mc.width, mc.height, mineOpts()); setCtx(ctx); }
function mineHud(){ const m = S.mine, unsup = m.depth - m.sup, left = m.face.length;
  $('mhud').innerHTML = `<span class="pill big">⛏ ${L('{0} м', m.depth)}</span>${(() => { const ss = supState(); return ss.held ? `<span class="pill ok">🪵 ${L('Опора тримає ще {0} м', ss.holdLeft)}</span>` : `<span class="pill ${ss.risk ? 'warn' : ''}">${L('Без опори: {0} м', ss.bare)}${ss.risk ? ' — ' + L('ризик обвалу!') : ''}</span>`; })()}<span class="pill">🪨 ${L(TIER().name)}</span><span class="pill">${RES.beams.i} ${S.res.beams}</span><span class="pill">${RES.stone.i} ${S.res.stone}</span>` + ['jade', 'marble', 'gold', 'gem'].filter(k => S.res[k]).map(k => `<span class="pill">${RES[k].i} ${S.res[k]}</span>`).join('');
  $('mtip').textContent = left ? L('Бий камені в стіні ({0})', left) : L('Бий по стіні, щоб пробитись далі ({0})', wallHp() - (m.wall || 0)); $('sup').disabled = unsup === 0 || S.res.beams < 1; }
mc.addEventListener('pointerdown', (e) => {
  if (mode !== 'minev' || !window.MINE_FACE) return; const [sx, sy] = toCanvas(e, mc); const F = MINE_FACE;
  const i = S.mine.face.findIndex(s => Math.hypot(sx - (F.x0 + F.w * s.u), sy - (F.y0 + F.h * s.v)) < F.w * s.r * 1.25);
  for (let k = 0; k < 7; k++) fx.push({x: sx, y: sy, t: 0, chip: true, vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 7, c: i >= 0 ? '#c8b8a0' : '#8a7060'});
  shake = 6;
  if (i < 0 && !S.mine.face.length){ const F2 = MINE_FACE; if (sx < F2.x0 || sx > F2.x0 + F2.w || sy < F2.y0 || sy > F2.y0 + F2.h) return; S.mine.wall = (S.mine.wall || 0) + 1; S.mine.cracks = S.mine.cracks || []; S.mine.cracks.push([(sx - F2.x0) / F2.w, (sy - F2.y0) / F2.h, Math.random() * 6.28]); shake = 8 + S.mine.wall * 2;
    if (S.mine.wall >= wallHp()){ S.mine.wall = 0; S.mine.cracks = []; shake = 24; for (let k = 0; k < 30; k++) fx.push({x: sx + (Math.random() - 0.5) * 200, y: sy + (Math.random() - 0.5) * 160, t: 0, chip: true, vx: (Math.random() - 0.5) * 14, vy: -Math.random() * 9, c: '#a08870'}); digOn(); }
    else mineHud(); return; }
  if (i < 0) return; const s = S.mine.face[i]; s.hp -= (MOD().hit || 1); if (s.hp > 0.001) return;
  S.mine.face.splice(i, 1); const k = KINDS[s.kind]; let got;
  if (k === 'geode'){ const T = TIER(), ti = tierIx(S.mine.depth); if (Math.random() < T.gIn * (MOD().geode || 1)){ const n = ti >= 3 && Math.random() < 0.35 ? 2 : 1; add('gem', n, sx, sy); toast(L('Жеода розкололась: самоцвіт!')); S.log.push(L('День {0}: самоцвіт із жеоди на {1} м.', S.day, S.mine.depth)); } else if (ti >= 2 && Math.random() < 0.5){ const k2 = Math.random() < 0.5 ? 'jade' : 'gold'; add(k2, 1, sx, sy); toast(L('У жеоді прожилка: {0}', L(RES[k2].n))); } else { add('stone', 2 + ti, sx, sy); toast(L('Жеода порожня — лише кварц')); } }
  else if (k === 'gem'){ add('gem', 1, sx, sy); toast('💎 ' + L('Самоцвіт!')); S.log.push(L('День {0}: самоцвіт на {1} м.', S.day, S.mine.depth)); }
  else add(k, k === 'stone' ? 1 + Math.floor(Math.random() * 2) : 1, sx, sy);
  if (!S.mine.face.length) S.st.clr++;
  renderMine(); mineHud(); hud(); save();
});
const WALL_HP = 6;
let mineAdv = null;
function drawMineAdv(s){ const W0 = mc.width, H0 = mc.height; if (!mineAdv){ mctx.drawImage(mineBase, s, s * 0.6); return; }
  const p = Math.min(1, (performance.now() - mineAdv.t0) / mineAdv.dur), e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; const o = mineOpts(), vx = W0 / 2 + (o.vpx || 0), vy = H0 * (o.vpy || 0.46);
  const bob = Math.sin(p * Math.PI * 5) * 7 * (1 - p), sway = Math.sin(p * Math.PI * 2.5) * 5 * (1 - p);
  mctx.fillStyle = '#0c0705'; mctx.fillRect(0, 0, W0, H0);
  const sn = 0.86 + 0.14 * e; mctx.save(); mctx.translate(vx + sway, vy + bob); mctx.scale(sn, sn); mctx.translate(-vx, -vy); mctx.drawImage(mineBase, s, s * 0.6); mctx.restore();
  const vg = mctx.createRadialGradient(vx, vy, H0 * 0.15, vx, vy, H0 * 0.9); vg.addColorStop(0, `rgba(12,7,5,${0.5 * (1 - e)})`); vg.addColorStop(1, `rgba(12,7,5,${1 - e})`); mctx.fillStyle = vg; mctx.fillRect(0, 0, W0, H0);
  const so = 1 + e * 2.2, a = 1 - Math.min(1, Math.max(0, (p - 0.25) / 0.5)); if (a > 0){ mctx.save(); mctx.globalAlpha = a; mctx.translate(vx + sway, vy + bob); mctx.scale(so, so); mctx.translate(-vx, -vy); mctx.drawImage(mineAdv.old, 0, 0); mctx.restore(); }
  if (p >= 1) mineAdv = null; }
function digOn(){ const m = S.mine; const oldBase = mineBase; const t0 = tierIx(m.depth); m.depth++; if (supState().risk && Math.random() < 0.3 * (MOD().collapse || 1)){ m.depth = Math.max(m.sup, m.depth - 2); S.res.stone = Math.max(0, S.res.stone - 5); toast(L('Обвал! Без опори стеля впала. Втрачено 2 м і трохи породи.'), 3500); S.log.push(L('День {0}: обвал у шахті.', S.day)); shake = 30; m.collapsed = true; }
  if (tierIx(m.depth) > t0){ toast('🪨 ' + L('Новий ярус: {0}. Порода міцніша, жеоди багатші.', L(TIER().name)), 4000); S.log.push(L('День {0}: дійшли до ярусу «{1}».', S.day, L(TIER().name))); }
  m.face = newFace(); renderMine(); if (oldBase && !m.collapsed) mineAdv = {old: oldBase, t0: performance.now(), dur: 1200}; m.collapsed = false; mineHud(); save(); };
$('sup').onclick = () => { if (S.res.beams < 1){ toast(L('Потрібен брус — зроби в теслярні')); return; } S.res.beams--; placeSupport(); S.st.sup = (S.st.sup || 0) + 1; toast(L('Опору поставлено')); renderMine(); mineHud(); hud(); save(); };
$('mback').onclick = () => { show('plotv'); hud(); dirty = true; };

// ---------- loop ----------
let last = performance.now(), hudT = 0;
let paused = false;
function loop(now){ if (paused) return requestAnimationFrame(loop);
  const dt = Math.min(0.25, (now - last) / 1000); last = now; tick(dt); hudT += dt; if (hudT > 0.5 && mode !== 'start'){ hudT = 0; if (mode === 'plotv') hud(); }
  if (mode === 'plotv' && base){
    setCtx(ctx); ctx.drawImage(base, 0, 0);
    if (placing) drawGhost(placing); else if (drag) drawGhost(drag.b);
    const badges = () => { if (placing || drag) return; for (const b of S.b){ const it = SHOP[b.kind]; if (!it || !it.out) continue; const [x, y] = topOf(b); const bob = Math.sin(now / 300 + b.x) * 4;
      if (b.ready){ ctx.beginPath(); ctx.arc(x, y + bob, 30, 0, 6.283); ctx.fillStyle = '#fff4d6'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1c120b'; ctx.stroke(); ctx.font = '34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(RES[it.out].i, x, y + bob + 2); if ((b.st || 1) > 1 || stCap(b) > 1){ const t = (b.st || 1) + '/' + stCap(b); ctx.font = '900 20px Rubik, sans-serif'; ctx.lineWidth = 5; ctx.strokeStyle = '#1c120b'; ctx.strokeText(t, x + 28, y + bob + 26); ctx.fillStyle = (b.st || 1) >= stCap(b) ? '#ffb08a' : '#fff4d6'; ctx.fillText(t, x + 28, y + bob + 26); } }
      else { ctx.beginPath(); ctx.arc(x, y, 16, 0, 6.283); ctx.fillStyle = 'rgba(28,18,11,.55)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 13, -Math.PI / 2, -Math.PI / 2 + b.p * 6.283); ctx.fillStyle = it.inp && !b.started ? '#ff8a6a' : '#7be08f'; ctx.fill(); } } };
    // mine label
    if (!placing && !drag){ const [mx, my] = P(2.1, PLOT.mine.y, PLOT.mine.lvl * LV + 150); ctx.font = '900 26px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 6; ctx.strokeStyle = '#1c120b'; ctx.strokeText('⛏ ' + L('Шахта'), mx, my + Math.sin(now / 400) * 3); ctx.fillStyle = '#f3c86a'; ctx.fillText('⛏ ' + L('Шахта'), mx, my + Math.sin(now / 400) * 3); }
    drawNpcs(ctx, dt, now); badges(); tutArrow(ctx, now); drawFx(ctx, dt);
  }
  if (mode === 'minev' && mineBase){ const s = shake > 0 ? (Math.random() - 0.5) * shake : 0; shake = Math.max(0, shake - dt * 60); drawMineAdv(s); setCtx(mctx);
    if (window.MINE_FACE) for (const st of S.mine.face){ const F = MINE_FACE, full = st.full || (st.kind === 'crusted' ? 2 : st.kind === 'geode' ? 3 : KINDS[st.kind] === 'gem' ? 4 : 3); const dmg = full - st.hp; if (!dmg) continue; const x = F.x0 + F.w * st.u, y = F.y0 + F.h * st.v, r = F.w * st.r; mctx.strokeStyle = 'rgba(20,10,5,.85)'; mctx.lineWidth = 2.5; for (let k = 0; k < dmg * 2; k++){ const a = k * 2.4 + st.u * 9; mctx.beginPath(); mctx.moveTo(x + Math.cos(a) * r * 0.2, y + Math.sin(a) * r * 0.2); mctx.lineTo(x + Math.cos(a + 0.3) * r * 0.6, y + Math.sin(a + 0.3) * r * 0.55); mctx.lineTo(x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.9); mctx.stroke(); } }
    if (window.MINE_FACE && S.mine.cracks && S.mine.cracks.length){ const F = MINE_FACE; const n = S.mine.cracks.length; mctx.save(); mctx.beginPath(); mctx.rect(F.x0, F.y0, F.w, F.h); mctx.clip(); mctx.lineCap = 'round';
      S.mine.cracks.forEach(([u, v, a], ci) => { const x = F.x0 + F.w * u + s, y = F.y0 + F.h * v; const L = F.w * (0.1 + 0.05 * n); for (let b = 0; b < 5; b++){ let px = x, py = y, ang = a + b * 1.26; mctx.beginPath(); mctx.moveTo(px, py); for (let q = 0; q < 5; q++){ ang += Math.sin(ci * 7 + b * 3 + q * 5) * 0.6; const st = L / 5 * (1 - q * 0.08); px += Math.cos(ang) * st; py += Math.sin(ang) * st; mctx.lineTo(px, py); } mctx.strokeStyle = 'rgba(15,8,5,.9)'; mctx.lineWidth = 4.5 - b * 0.4; mctx.stroke(); mctx.strokeStyle = 'rgba(255,220,180,.18)'; mctx.lineWidth = 1.2; mctx.translate(-1.5, -1.5); mctx.stroke(); mctx.translate(1.5, 1.5); }
        mctx.beginPath(); mctx.arc(x, y, 8 + n, 0, 6.283); mctx.fillStyle = 'rgba(15,8,5,.55)'; mctx.fill(); });
      const dust = mctx.createRadialGradient(F.x0 + F.w / 2, F.y0 + F.h / 2, 10, F.x0 + F.w / 2, F.y0 + F.h / 2, F.w * 0.6); dust.addColorStop(0, `rgba(30,18,10,${0.06 * n})`); dust.addColorStop(1, 'rgba(30,18,10,0)'); mctx.fillStyle = dust; mctx.fillRect(F.x0, F.y0, F.w, F.h); mctx.restore(); }
    drawFx(mctx, dt); setCtx(ctx); }
  requestAnimationFrame(loop);
}
function drawFx(c, dt){ for (const f of fx){ f.t += dt; if (f.chip){ f.x += f.vx; f.y += f.vy; f.vy += 0.6; c.fillStyle = f.c; c.fillRect(f.x, f.y, 6, 5); } else { c.font = '900 34px Rubik, sans-serif'; c.textAlign = 'center'; c.lineWidth = 6; c.strokeStyle = '#1c120b'; c.globalAlpha = Math.max(0, 1 - f.t / 1.2); c.strokeText(f.s, f.x, f.y - f.t * 70); c.fillStyle = f.c; c.fillText(f.s, f.x, f.y - f.t * 70); c.globalAlpha = 1; } } fx = fx.filter(f => f.t < (f.chip ? 0.6 : 1.2)); }

// ---------- boot ----------
addEventListener('load', () => document.fonts.load('900 13px Rubik, sans-serif').then(() => {
  S = load();
  const q = new URLSearchParams(location.search);
  if (q.get('test') === '35'){ const ks = (q.get('ks') || 'mason,saw,grinder').split(','); const c = document.createElement('canvas'); c.width = 600 * ks.length; c.height = 520; const x = c.getContext('2d'); x.fillStyle = '#3a2a3e'; x.fillRect(0, 0, c.width, c.height); ks.forEach((k, i) => { const it = SHOP[k]; setCtx(x); const sv = {...ISO}; const zs = Z; Z = () => 0; x.save(); x.translate(300 + i * 600, 150); x.scale(1.6, 1.6); ISO.OX = -(it.w - it.d) * ISO.HW / 2; ISO.OY = 0; try { plate(it.w, it.d); seed(7); it.f(); } catch (e){ console.log(e); } x.restore(); Z = zs; Object.assign(ISO, sv); }); setCtx(ctx); document.body.innerHTML = '<img src="' + c.toDataURL() + '">'; } else
  if (q.get('test') === '34'){ PICKED = 'bohdan'; rent(q.get('plot') || 'dryriver'); setTimeout(() => { S.coins = 50000; const o = []; for (let i = 0; i < +(q.get('n') || 2); i++) expandPlot(); o.push('ext=' + S.ext + ' VN=' + VN + ' W0=' + W0); const t = {id: '_', kind: 'garden', fw: BKIND.garden.fw, fd: BKIND.garden.fd}; o.push('placeNew=' + placeCheck(t, VN - 2, 5, '_').ok + ' ' + (placeCheck(t, VN - 2, 5, '_').why || '')); o.push('coins=' + S.coins); document.title = 'T34 ' + o.join(' | '); }, 500); } else
  if (q.get('test') === '33'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { for (const k of ['veg','grain','eggs','honey']) S.res[k] = 0; newDay(); S.res.veg = 2; tick(0.1); hud(); document.title = 'T33 hungry=' + S.hungry + ' veg=' + S.res.veg; }, 400); } else
  if (q.get('test') === '32'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { S.q.cook_a = true; S.q.lumber_a = true; S.res.logs = 5; hud(); const o = ['pill=' + /📋/.test($('hud').innerHTML)]; resTip(q.get('k') || 'logs'); o.push('tip=' + $('rtip').innerText.slice(0, 40)); if (q.get('qs')){ questsSheet(); o.push('qs=' + activeQuests().length); } document.title = 'T32 ' + o.join(' | '); }, 600); } else
  if (q.get('test') === '31'){ PICKED = 'bohdan'; rent(q.get('plot') || 'dryriver'); setTimeout(() => { const out = []; for (const [k, lv] of [['garden', 1], ['garden', 2], ['wcHut', 1], ['wcHut', 3], ['woodshed', 1], ['carpentry', 2], ['wtower', 1]]){ const p = {id: '_', kind: k, fw: BKIND[k].fw, fd: BKIND[k].fd}; syncBuildings(); let ok = false; for (let y = 2; y < 11 && !ok; y += 0.5) for (let x = 2; x < 11 && !ok; x += 0.5) if (placeCheck(p, x, y, '_').ok){ S.b.push({id: 'b' + S.nid++, kind: k, shop: k, x, y, lv, p: 0}); ok = true; } syncBuildings(); }
    rerender(); const bc = base.getContext('2d'); for (const bs of BSPR){ const w = bs.cv.width, h = bs.cv.height; const A = bs.cv.getContext('2d').getImageData(0, 0, w, h).data, B = bc.getImageData(bs.x, bs.y, w, h).data; let n = 0, bad = 0; for (let i = 0; i < A.length; i += 16){ if (A[i + 3] > 250){ n++; if (Math.abs(A[i] - B[i]) + Math.abs(A[i + 1] - B[i + 1]) + Math.abs(A[i + 2] - B[i + 2]) > 60) bad++; } } const b = BUILDINGS[BSPR.indexOf(bs)]; out.push(b.kind + (b.lv || 1) + ':' + n + '/' + bad); } document.title = 'T31 ' + out.join(' '); if (q.get('img')){ const i = +q.get('img'), bs = BSPR[i]; if (q.get('solo')){ const keep = BUILDINGS[i]; const sv = BUILDINGS; BUILDINGS = [keep]; const f = document.createElement('canvas'); f.width = W0; f.height = H0; drawValley(f.getContext('2d'), [], {}); setCtx(ctx); BUILDINGS = sv; window.__f = f; console.log('TF'); } if (q.get('fresh')){ const f = document.createElement('canvas'); f.width = W0; f.height = H0; const fc = f.getContext('2d'); setCtx(fc); drawLv(BUILDINGS[i]); setCtx(ctx); window.__f = f; } const c = document.createElement('canvas'); c.width = bs.cv.width * 2 + 10; c.height = bs.cv.height; const x = c.getContext('2d'); x.drawImage(window.__f || base, bs.x, bs.y, bs.cv.width, bs.cv.height, 0, 0, bs.cv.width, bs.cv.height); x.drawImage(bs.cv, bs.cv.width + 10, 0); document.body.innerHTML = '<img id=im src="' + c.toDataURL() + '">'; document.body.style.background = '#0f0'; } }, 400); } else
  if (q.get('test') === '30'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { $('shopb').onclick(); if (q.get('cat')) shopOpen(q.get('cat')); $('sheet').scrollTop = +(q.get('st') || 0); }, 400); } else
  if (q.get('test') === '29'){ PICKED = 'bohdan'; rent(q.get('plot') || 'dryriver'); setTimeout(() => { let g = null; if (q.get('gx')){ g = {id: 'gg', kind: 'garden', x: +q.get('gx'), y: +q.get('gy'), p: 0}; S.b.push(g); } for (let y = 3; y < 9 && !g; y += 0.5) for (let x = 3; x < 9 && !g; x += 0.5){ const t = {id: '_', kind: 'garden', fw: BKIND.garden.fw, fd: BKIND.garden.fd}; const t2 = {id: '_', kind: 'wtower', fw: BKIND.wtower.fw, fd: BKIND.wtower.fd}; if (placeCheck(t, x, y, '_').ok && placeCheck(t2, x + +(q.get('dx') || 0), y + +(q.get('dy') || 2), '_').ok){ g = {id: 'gg', kind: 'garden', x, y, p: 0}; S.b.push(g); } } const dx = +(q.get('dx') || 0), dy = +(q.get('dy') || 2); S.b.push({id: 'wt', kind: 'wtower', x: g.x + dx, y: g.y + dy, p: 0}); syncBuildings(); const bw = BUILDINGS.find(b => b.id === 'wt'), bg = BUILDINGS.find(b => b.id === g.id); document.title = 'T29 g=' + [bg.x, bg.y, bg.fw, bg.fd] + ' t=' + [bw.x, bw.y, bw.fw, bw.fd]; rerender(); dirty = true; const [cx, cy] = P(g.x + 1, g.y + 1.5, Z(g.x + 1, g.y + 1)); if (window.focusOn) focusOn(cx, cy); }, 400); } else
  if (q.get('test') === '28'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { const o = []; S.coins = 200; for (const k of ['veg','grain','eggs','honey']) S.res[k] = 0; newDay(); o.push('hungry=' + S.hungry + ' morale=' + S.morale); const g = {id: 'g9', kind: 'garden', x: 0, y: 0, p: 0}; S.b.push(g); tick(1); o.push('farmP=' + g.p.toFixed(3)); hud(); foodSheet(); if (!q.get('shot')){ buyFood(S.hungry); o.push('after buy hungry=' + S.hungry + ' morale=' + S.morale + ' coins=' + S.coins); } document.title = 'T28 ' + o.join(' | '); }, 400); } else
  if (q.get('test') === '27'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { const o = ['start=' + eaters()]; S.b.push({id: 'e1', kind: 'carpentry', x: 0, y: 0, p: 0, lv: 1}, {id: 'e2', kind: 'woodshed', x: 0, y: 0, p: 0, lv: 3}, {id: 'e3', kind: 'coop', x: 0, y: 0, p: 0}); o.push('after=' + eaters() + ' ' + JSON.stringify(eatInfo())); hud(); foodSheet(); document.title = 'T27 ' + o.join(' | '); }, 400); } else
  if (q.get('test') === '26'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { const o = []; const b = {id: 'tc', kind: 'carpentry', x: 0, y: 0, p: 0}; S.b.push(b); S.res.logs = 3; tick(0.1); o.push('on: logs=' + S.res.logs + ' started=' + !!b.started); b.ready = false; b.started = false; b.p = 0; b.off = true; S.res.logs = 3; tick(0.1); tick(30); o.push('off: logs=' + S.res.logs + ' started=' + !!b.started); document.title = 'T26 ' + o.join(' | '); if (q.get('shot')){ b.off = false; tapBuilding(b); } }, 400); } else
  if (q.get('test') === '16'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(selfTest16, 400); } else if (q.get('advshot')){ PICKED = 'bohdan'; rent('cliffs'); setTimeout(() => { enterMine(); S.mine.face = []; S.mine.sup = S.mine.depth; digOn(); const pp = +q.get('advshot'); mineAdv.dur = 1e9; mineAdv.t0 = performance.now() - pp * 1e9; document.title = 'adv=' + !!mineAdv + ' depth=' + S.mine.depth; }, 500); } else if (q.get('placeshot')){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { $('place').style.display = 'flex'; const t = $('tools'), p = $('place'); document.title = 'tools=' + getComputedStyle(t).display + ' place=' + getComputedStyle(p).display; }, 600); } else if (q.get('supshot')){ PICKED = 'bohdan'; rent('cliffs'); setTimeout(() => { S.mine.depth = +(q.get('depth') || 16); placeSupport(); S.mine.sup = S.mine.depth - (+q.get('supshot') - 1); S.mine.face = newFace(); S.res.beams = 3; enterMine(); document.title = 'ss=' + JSON.stringify(supState()) + ' grace=' + S.mine.grace + ' frames=' + mineOpts().frames + ' tier=' + TIER().name + ' hp=' + S.mine.face.map(f => f.hp); }, 500); } else if (q.get('test') === '21'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(selfTest21, 500); } else if (q.get('test') === '20'){ PICKED = 'lev'; rent('ledge'); setTimeout(selfTest20, 500); } else if (q.get('test') === '19'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => selfTest19(q.get('town') || 'brid'), 400); } else if (q.get('test') === '18'){ PICKED = 'mira'; rent('ledge'); setTimeout(selfTest18, 400); } else if (q.get('test') === '17'){ PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { S.coins = 900; Object.assign(S.res, {stone: 40, jade: 10}); enterWorld(); WG = {jade: 10, stone: 20}; sendWagon('brid'); WG = {stone: 10}; sendWagon('lazur'); W().wag[0].t0 -= 20000; W().wag[1].t0 -= 60000; stockOf('han').jade = 3; if (q.get('town')) townSheet(q.get('town')); if (q.get('talk')) setTimeout(() => { if (!WNPC) initWNpcs(); const p = WNPC.find(n => n.talk && n.k === q.get('talk')); p.say = Date.now() + 1e7; const p2 = WNPC.find(n => n.talk && n.k === 'han'); if (p2) p2.say = Date.now() + 1e7; document.title = 'npcs=' + WNPC.length + ' talkers=' + WNPC.filter(n => n.talk).length; }, 600); }, 400); } else if (q.get('test') === '15'){ PICKED = 'bohdan'; rent('ledge'); S.b = []; for (let lv = 1; lv <= 5; lv++){ S.b.length >= 0; const p = {id: '_', kind: 'wcHut', fw: BKIND.wcHut.fw, fd: BKIND.wcHut.fd}; syncBuildings(); let done = false; for (let y = 2; y < 10 && !done; y += 0.5) for (let x = 2; x < 10 && !done; x += 0.5) if (placeCheck(p, x, y, '_').ok && !S.b.some(o => Math.abs(o.x - x) < 2.0 && Math.abs(o.y - y) < 2.0)){ S.b.push({id: 'b' + S.nid++, kind: 'wcHut', shop: 'wcHut', x, y, p: 0.5, started: true, lv}); done = true; } } syncBuildings(); rerender(); NPCS_LIVE.length = 0; } else if (q.get('test') === '13'){ PICKED = 'bohdan'; rent('ledge'); S.coins = 5000; Object.assign(S.res, {logs: 50, beams: 30, stone: 99, marble: 40, jade: 20, gold: 10, block: 40, slab: 30, jadeP: 12, ingot: 8}); S.b.forEach((b, i) => b.lv = [3, 4][i % 2]);
    for (const [k, lv] of [['garden', 1], ['wcHut', 2], ['carpentry', 3], ['coop', 4], ['greenhouse', 5], ['well', 5]]){ const p = {id: '_', kind: k, fw: BKIND[k].fw, fd: BKIND[k].fd}; syncBuildings(); let done = false; for (let x = 2; x < 10 && !done; x += 0.5) for (let y = 2; y < 10 && !done; y += 0.5) if (placeCheck(p, x, y, '_').ok){ S.b.push({id: 'b' + S.nid++, kind: k, shop: k, x, y, p: 0.5, started: true, lv}); done = true; } }
    syncBuildings(); rerender(); console.log('LV ' + JSON.stringify(BUILDINGS.map(b => b.kind + b.lv + '@' + b.x + ',' + b.y))); setTimeout(() => { if (q.get('up')){ const g0 = S.b.find(b => b.kind === 'garden'); tapBuilding(g0, 0, 0); } if (q.get('t14')) selfTest14(); }, 500); } else if (q.get('test') === '12'){ PICKED = 'bohdan'; rent('dryriver'); S.b.push({id: 'bx', kind: 'garden', shop: 'garden', x: 3.5, y: 8.0, p: 0, ready: false}); syncBuildings(); rerender(); view.z = 2.2; view.x = 120; view.y = -260; applyView(); } else if (q.get('test') === '8'){ PICKED = 'stepan'; rent('ledge'); setTimeout(() => { S.q.cook = 1; S.q.cook_cd = Date.now() + 83000; S.q.kid = 1; S.q.kid_cd = Date.now() + 41000; for (const n of NPCS_LIVE) n.wait = 999; }, 300); } else if (q.get('test') === '6'){ PICKED = 'mira'; rent('dryriver'); setTimeout(() => { const n = NPCS_LIVE.find(o => o.q === 'carpenter'); S.q.carpenter = 2; S.q.carpenter_lore = [QUESTS.carpenter[0].lore, QUESTS.carpenter[1].lore]; talk(n); }, 400); } else if (q.get('test') === '5'){ PICKED = 'lev'; rent('ledge'); S.coins = 2000; setTimeout(selfTest5, 400); } else if (q.get('test') === '4'){ startScreen(); setTimeout(selfTest4, 500); } else if (q.get('demo')){ PICKED = q.get('hero') || 'bohdan'; rent(q.get('demo')); S.coins = 2000; for (const [k, x, y] of [['garden', 6.5, 6.0], ['wcHut', 7.5, 3.0], ['carpentry', 4.0, 7.5], ['coop', 8.0, 8.0], ['wtower', 5.0, 3.0], ['woodshed', 3.0, 8.5]]){ const kind = k; const p = {id: '_', kind, fw: BKIND[kind].fw, fd: BKIND[kind].fd}; let best = null; for (let dx = 0; dx <= 4 && !best; dx += 0.5) for (const [sx, sy] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]){ const xx = x + dx * sx, yy = y + dx * sy * 0.5; if (placeCheck(p, xx, yy, '_').ok){ best = [xx, yy]; break; } } if (best){ S.b.push({id: 'b' + S.nid++, kind, shop: k, x: best[0], y: best[1], p: k === 'garden' ? 1 : 0.6, ready: k === 'garden', started: true}); BUILDINGS.push({id: '_t' + S.nid, kind, x: best[0], y: best[1], fw: p.fw, fd: p.fd}); } } syncBuildings(); rerender(); if (q.get('mine')) enterMine(); if (q.get('shop')) $('shopb').onclick(); if (q.get('test')) setTimeout(q.get('test') === '9' ? selfTest9 : q.get('test') === '7' ? selfTest7 : q.get('test') === '4' ? selfTest4 : q.get('test') === '3' ? selfTest3 : q.get('test') === '2' ? selfTest2 : selfTest, 300); if (q.get('mkt')){ S.res.jade = 6; S.res.veg = 20; S.mult.veg = 0.6; market(); } }
  else if (q.get('intro') === '0' && !(S && S.plot)) chooseHero(startScreen); else { mainMenu(); if (q.get('settings')) settings(); if (q.get('slots')) slotsSheet(q.get('slots')); if (q.get('test') === '10') setTimeout(selfTest10, 300); if (q.get('test') === '11') setTimeout(selfTest11, 300); }
  requestAnimationFrame(loop);
}));
setInterval(() => { if (S && S.plot) save(); }, 5000);

function selfTest(){ const out = []; try {
  const F = MINE_FACE; const r = mc.getBoundingClientRect(); const sc = Math.max(r.width / mc.width, r.height / mc.height); const ox = (r.width - mc.width * sc) / 2, oy = (r.height - mc.height * sc) / 2;
  const tap = (x, y) => mc.dispatchEvent(new PointerEvent('pointerdown', {clientX: r.left + ox + x * sc, clientY: r.top + oy + y * sc, bubbles: true}));
  out.push('stones=' + S.mine.face.length);
  for (let n = 0; n < 30 && S.mine.face.length; n++){ const st = S.mine.face[0]; tap(MINE_FACE.x0 + MINE_FACE.w * st.u, MINE_FACE.y0 + MINE_FACE.h * st.v); }
  out.push('left=' + S.mine.face.length, 'stone=' + S.res.stone, 'jade=' + S.res.jade, 'gem=' + S.res.gem);
  for (let k = 0; k < 6; k++){ for (let q = 0; q < WALL_HP; q++){ S.mine.face = []; const F = MINE_FACE; tap(F.x0 + F.w * 0.5, F.y0 + F.h * 0.5); } } out.push('depth=' + S.mine.depth); $('sup').onclick(); out.push('sup=' + S.mine.sup + ' beams=' + S.res.beams);
  tick(50); out.push('ready=' + S.b.filter(b => b.ready).map(b => b.kind).join('+')); S.tday = DAY - 0.1; const v0 = S.res.veg, c0 = S.coins; tick(0.2); out.push('day=' + S.day + ' veg ' + v0 + '->' + S.res.veg + ' coins ' + c0 + '->' + S.coins);
  S.res.jade = 5; const j = price('jade'); sell('jade', 5); out.push('jade price ' + j + '->' + price('jade'));
} catch (e){ out.push('ERR ' + e.stack.replace(/\n/g,' ').slice(0, 400)); } document.title = out.join(' | '); }
function selfTest2(){ const out = []; try {
  const r = cv.getBoundingClientRect(); const sc = Math.min(r.width / W0, r.height / H0); const ox = (r.width - W0 * sc) / 2, oy = (r.height - H0 * sc) / 2;
  const ev = (t, x, y) => cv.dispatchEvent(new PointerEvent(t, {clientX: r.left + ox + x * sc, clientY: r.top + oy + y * sc, bubbles: true, pointerId: 1}));
  const g0 = S.b.find(b => b.kind === 'garden'); const v0 = S.res.veg; const [gx, gy] = P(g0.x + 1, g0.y + 1, cellLevel(g0.x, g0.y) * LV); ev('pointerdown', gx, gy - 20); ev('pointerup', gx, gy - 20); out.push('collect veg ' + v0 + '->' + S.res.veg + ' ready=' + g0.ready);
  const n0 = S.b.length, c0 = S.coins; buy('well'); let placed = false;
  for (let i = 3; i < 10 && !placed; i++) for (let j = 3; j < 10 && !placed; j++){ const [x, y] = P(i + 0.5, j + 0.5, hAt(i, j) * LV); ev('pointerdown', x, y); ev('pointerup', x, y); if (placeCheck(placing, placing.x, placing.y, '_new').ok){ $('pok').onclick(); placed = true; } }
  out.push('build ' + n0 + '->' + S.b.length + ' coins ' + c0 + '->' + S.coins);
  const [mx, my] = P(2.1, PLOT.mine.y, PLOT.mine.lvl * LV + 40); ev('pointerdown', mx, my); ev('pointerup', mx, my); out.push('mode=' + mode);
} catch (e){ out.push('ERR ' + e.stack.replace(/\n/g, ' ').slice(0, 400)); } document.title = out.join(' | '); }
function selfTest3(){ const r = mc.getBoundingClientRect(); const sc = Math.max(r.width / mc.width, r.height / mc.height); const ox = (r.width - mc.width * sc) / 2, oy = (r.height - mc.height * sc) / 2; const tap = (x, y) => mc.dispatchEvent(new PointerEvent('pointerdown', {clientX: r.left + ox + x * sc, clientY: r.top + oy + y * sc, bubbles: true}));
  S.mine.face = []; renderMine(); mineHud(); const F = MINE_FACE; for (const [u, v] of [[0.4, 0.4], [0.6, 0.55], [0.45, 0.7], [0.55, 0.35]]) tap(F.x0 + F.w * u, F.y0 + F.h * v); fx = []; shake = 0; }
function selfTest4(){ const out = []; const step = () => { tutTick(); out.push(S.tut); };
  rent('slope'); S.coins = 3000; step();
  const put = (k) => { const p = {id: '_', kind: k, fw: BKIND[k].fw, fd: BKIND[k].fd}; for (let i = 3; i < 10; i += 0.5) for (let j = 3; j < 10; j += 0.5) if (placeCheck(p, i, j, '_').ok){ S.b.push({id: 'b' + S.nid++, kind: k, shop: k, x: i, y: j, p: 0, ready: false, started: false}); syncBuildings(); return; } };
  put('garden'); step(); const g0 = S.b.find(b => b.kind === 'garden'); g0.ready = true; tapBuilding(g0); step(); put('wcHut'); step(); put('carpentry'); step(); enterMine(); step();
  S.mine.face = [S.mine.face[0]]; S.mine.face[0].hp = 1; const F = MINE_FACE; const r = mc.getBoundingClientRect(); const sc = Math.max(r.width / mc.width, r.height / mc.height); const ox = (r.width - mc.width * sc) / 2, oy = (r.height - mc.height * sc) / 2; const tap = (x, y) => mc.dispatchEvent(new PointerEvent('pointerdown', {clientX: r.left + ox + x * sc, clientY: r.top + oy + y * sc, bubbles: true}));
  tap(F.x0 + F.w * S.mine.face[0].u, F.y0 + F.h * S.mine.face[0].v); step(); for (let q = 0; q < 6; q++) tap(F.x0 + F.w * 0.5, F.y0 + F.h * 0.5); step(); step(); $('sup').onclick(); step(); $('mback').onclick(); S.res.stone = 5; sell('stone', 1); sheet(); step(); S.q.cook_a = true; step(); put('woodshed'); step();
  document.title = 'tut ' + out.join(',') + ' coins=' + S.coins; }

function selfTest9(){ const out = []; const r = cv.getBoundingClientRect(); const sc = Math.min(r.width / cv.width, r.height / cv.height); const ox = (r.width - cv.width * sc) / 2, oy = (r.height - cv.height * sc) / 2;
  const scr = (x, y) => [r.left + ox + x * sc, r.top + oy + y * sc]; const ev = (t, id, x, y) => cv.dispatchEvent(new PointerEvent(t, {clientX: x, clientY: y, bubbles: true, pointerId: id}));
  const g = S.b.find(b => b.kind === 'garden'); g.ready = true; const [gx, gy] = P(g.x + 1, g.y + 1, cellLevel(g.x, g.y) * LV); const [X, Y] = scr(gx, gy - 20); const v0 = () => S.res.veg;
  let a = v0(); ev('pointerdown', 1, X, Y); ev('pointerdown', 2, X + 40, Y); ev('pointermove', 2, X + 120, Y); ev('pointerup', 2, X + 120, Y); ev('pointerup', 1, X, Y); out.push('pinch tap=' + (v0() !== a) + ' z=' + view.z.toFixed(2));
  a = v0(); ev('pointerdown', 1, X, Y); ev('pointermove', 1, X + 30, Y + 10); ev('pointerup', 1, X + 30, Y + 10); out.push('pan tap=' + (v0() !== a));
  defaultView(); const r2 = cv.getBoundingClientRect(); const sc2 = Math.min(r2.width / cv.width, r2.height / cv.height); const X2 = r2.left + (r2.width - cv.width * sc2) / 2 + gx * sc2, Y2 = r2.top + (r2.height - cv.height * sc2) / 2 + (gy - 20) * sc2;
  a = v0(); ev('pointerdown', 1, X2, Y2); ev('pointermove', 1, X2 + 4, Y2 + 3); ev('pointerup', 1, X2 + 4, Y2 + 3); out.push('tap=' + (v0() !== a));
  document.title = out.join(' | '); }
function selfTest10(){ const out = []; out.push('menu=' + ($('menu').style.display === 'flex') + ' cont=' + ($('mcont').style.display !== 'none'));
  $('mnew').click(); out.push('arm=' + $('mnew').textContent); $('mnew').click(); const i = document.getElementById('intro'); out.push('intro=' + !!i); if (i) i.querySelector('#iskip').click();
  const h = document.getElementById('heroes'); out.push('heroes=' + !!h); if (h) h.querySelectorAll('.hcard button')[2].click(); out.push('picked=' + PICKED + ' mode=' + mode);
  setTimeout(() => { rent('ledge'); out.push('hero=' + S.hero); mainMenu(); out.push('back=' + mode + ' cont=' + ($('mcont').style.display !== 'none')); document.title = out.join(' | '); }, 300); }
function selfTest11(){ const out = []; try {
  for (let i = 1; i <= 5; i++) localStorage.removeItem(SLOT_KEY(i));
  useSlot(2); PICKED = 'mira'; rent('cliffs'); S.coins = 777; save(); useSlot(4); S = null; PICKED = 'lev'; rent('quarry'); S.day = 5; save();
  out.push('slots=' + [1,2,3,4,5].map(i => slotInfo(i) ? slotInfo(i).hero : '-').join(','));
  mainMenu(); slotsSheet('load'); out.push('rows=' + document.querySelectorAll('.slot').length + ' filled=' + document.querySelectorAll('.slot img').length);
  slotPick('load', 2); out.push('loaded hero=' + S.hero + ' coins=' + S.coins + ' mode=' + mode + ' cur=' + CUR);
  mainMenu(); slotPick('del', 4); slotPick('del', 4); out.push('after del=' + [1,2,3,4,5].map(i => slotInfo(i) ? slotInfo(i).hero : '-').join(','));
  slotsSheet('new'); slotPick('new', 2); out.push('armed=' + document.querySelector('.slot.cur button,.slot button.warn')?.textContent); slotPick('new', 2); out.push('intro=' + !!document.getElementById('intro') + ' slot2=' + (slotInfo(2) ? 'kept' : 'cleared'));
} catch (e){ out.push('ERR ' + e.message); } document.title = out.join(' | '); }
function selfTest14(){ const out = []; try {
  const g0 = S.b.find(b => b.kind === 'garden'); g0.lv = 1; S.res.logs = 0; tapBuilding(g0, 0, 0); out.push('btnDisabled=' + document.querySelector('.lvbox button').disabled);
  S.res.logs = 10; S.res.beams = 5; const c0 = S.coins; upgradeB(g0.id); out.push('lv=' + g0.lv + ' coins ' + c0 + '->' + S.coins + ' logs=' + S.res.logs + ' beams=' + S.res.beams);
  g0.p = 0; g0.ready = false; tick(1); out.push('p@1s=' + g0.p.toFixed(4) + ' (base ' + (1 / 40).toFixed(4) + ')');
  for (let i = 0; i < 3; i++) upgradeB(g0.id); out.push('final lv=' + g0.lv + ' maxBtn=' + (lvPrice(g0) === null));
  const cel = {id: 'cx', kind: 'cellar', shop: 'cellar', lv: 3}; const c1 = cap(); S.b.push(cel); out.push('cap +' + (cap() - c1));
  const j = JSON.parse(localStorage.getItem(KEY)); out.push('savedLv=' + j.b.find(b => b.id === g0.id).lv);
} catch (e){ out.push('ERR ' + e.message); } document.title = out.join(' | '); }
