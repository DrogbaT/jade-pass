// ===== Глобальна карта: міста, поселення, повозки, ринки з лотами, банк =====
// t — час дороги від твоєї ділянки (с), cat — множники цін, bank — чи є банк
const TOWNS = {
  pereval: {name: 'Перевал', sub: 'твоя ділянка й місцевий ринок', mx: 0.47, my: 0.55, home: true, kind: 'village'},
  brid:    {name: "Кам'яний Брід", sub: 'каменярі й меблярі', mx: 0.22, my: 0.78, t: 45, kind: 'town', bank: true, cat: {stone: 1.6, marble: 1.5, logs: 1.2, beams: 1.3, jade: 0.9, gem: 0.85, food: 1.1}},
  yar:     {name: 'Золотий Яр', sub: 'золотарі', mx: 0.80, my: 0.78, t: 70, kind: 'town', bank: true, cat: {gold: 1.5, jade: 1.25, gem: 1.0, food: 1.35, wood: 1.3, stone: 0.9}},
  lazur:   {name: 'Порт Лазур', sub: 'морська торгівля', mx: 0.84, my: 0.26, t: 95, kind: 'port', bank: true, cat: {gem: 1.5, jade: 1.1, gold: 1.0, food: 0.85, logs: 1.6, beams: 1.6, stone: 0.7}},
  han:     {name: 'Столиця Хань', sub: 'імператорський двір', mx: 0.18, my: 0.16, t: 140, kind: 'capital', bank: true, cat: {jade: 1.7, gem: 1.4, marble: 1.8, gold: 1.25, honey: 1.5, food: 1.2}},
  camp:    {name: 'Табір старателів', sub: 'поселення: інструмент і їжа', mx: 0.62, my: 0.46, t: 25, kind: 'camp', cat: {food: 1.4, wood: 1.5, beams: 1.4, logs: 1.2, stone: 0.6, jade: 0.8, gem: 0.7}},
  farm:    {name: 'Хутір Бродівських', sub: 'поселення: зерно й мед', mx: 0.36, my: 0.40, t: 30, kind: 'farm', cat: {food: 0.8, honey: 0.7, logs: 1.3, beams: 1.2, stone: 0.8, jade: 0.9, gem: 0.8}},
};
const FOODK = ['veg', 'grain', 'eggs', 'honey'];
const catOf = (tw, k) => { const c = TOWNS[tw].cat || {}; return c[k] ?? (FOODK.includes(k) ? (c.food ?? 1) : 1); };
const WAGON_CAP = 30;
const wagonCost = (tw) => Math.round(8 + TOWNS[tw].t * 0.35);
const LOAN_OPTS = [300, 800, 2000], LOAN_RATE = 0.15, LOAN_DAYS = 4, LOAN_LATE = 0.05;

function W(){ if (!S.world) S.world = {}; const w = S.world; w.wag = w.wag || []; w.stock = w.stock || {}; w.lots = w.lots || {}; w.mult = w.mult || {}; w.nid = w.nid || 1; return w; }
const stockOf = (tw) => (W().stock[tw] = W().stock[tw] || {});
const townPrice = (tw, k) => { const m = (W().mult[tw] = W().mult[tw] || {})[k] ?? 1; return Math.max(1, Math.round(RES[k].p * catOf(tw, k) * m * (MOD().sell || 1) * (heroIn(tw) ? HERO_TOWN_BONUS : 1))); };
const HERO_TOWN_BONUS = 1.1, walkTime = (tw) => Math.round(TOWNS[tw].t * 0.8);
function heroIn(tw){ return !!(S && S.trip && S.trip.state === 'in' && S.trip.to === tw); }
function heroAway(){ return !!(S && S.trip); }
const loanLimit = () => 300 + 120 * S.b.reduce((a, b) => a + ((b.lv || 1) - 1), 0) + 40 * S.b.length;

// ---------- simulation (runs on every screen) ----------
let worldT = 0;
function worldTick(dt){
  if (!S || !S.plot) return; const w = W(); const now = Date.now();
  for (const v of w.wag){ if (v.state === 'go' && now >= v.t0 + v.dur * 1000){ const st = stockOf(v.to); for (const [k, n] of Object.entries(v.cargo)) st[k] = (st[k] || 0) + n; v.state = 'back'; v.t0 = now; toast(L('Повозка прибула: {0}', L(TOWNS[v.to].name)), 2600); S.log.push(L('День {0}: повозка прибула в {1}.', S.day, L(TOWNS[v.to].name))); }
    else if (v.state === 'back' && now >= v.t0 + v.dur * 1000) v.state = 'done'; }
  w.wag = w.wag.filter(v => v.state !== 'done');
  const tr = S.trip; if (tr && tr.state !== 'in' && now >= tr.t0 + tr.dur * 1000){ if (tr.state === 'go'){ tr.state = 'in'; toast(L('Прибуття в місто: {0}', L(TOWNS[tr.to].name)), 2800); S.log.push(L('День {0}: прибуття в {1}.', S.day, L(TOWNS[tr.to].name))); if (mode === 'worldv' && $('sheet').style.display !== 'block') townSheet(tr.to); } else { S.trip = null; toast(L('Повернення на ділянку.'), 2400); } save(); }
  worldT += dt; if (worldT < 1) return; const step = worldT; worldT = 0;
  // lots sell one unit at a time; cheaper than the market sells faster
  for (const [tw, lots] of Object.entries(w.lots)) for (const lot of lots){ if (lot.n <= 0) continue; const mp = townPrice(tw, lot.k); const r = mp / lot.price; const pSell = Math.min(0.9, 0.06 * Math.pow(r, 3) * step);
    if (Math.random() < pSell){ lot.n--; const got = Math.round(lot.price * 0.95); S.coins += got; lot.sold = (lot.sold || 0) + 1; lot.earned = (lot.earned || 0) + got; S.st.sold++; const mm = w.mult[tw] = w.mult[tw] || {}; mm[lot.k] = Math.max(0.35, (mm[lot.k] ?? 1) * 0.97);
      if (lot.n === 0){ toast(L('{0}: лот «{1}» розпродано, +{2} 🪙', L(TOWNS[tw].name), RES[lot.k].n, lot.earned), 3200); S.log.push(L('День {0}: у {1} розпродано {2} ({3} 🪙).', S.day, L(TOWNS[tw].name), RES[lot.k].n, lot.earned)); } } }
  for (const tw of Object.keys(w.lots)) w.lots[tw] = w.lots[tw].filter(l => l.n > 0);
  for (const mm of Object.values(w.mult)) for (const k of Object.keys(mm)) if (mm[k] < 1) mm[k] = Math.min(1, mm[k] + step * 0.005);
}
// loan interest once a day (called from the day change)
function loanDay(){ const ln = S.loan; if (!ln || ln.owe <= 0) return ''; if (S.day > ln.due){ ln.owe = Math.round(ln.owe * (1 + LOAN_LATE)); return ' ' + L('Кредит прострочено: борг {0} 🪙 (+5%).', ln.owe); } return ' ' + L('Кредит: {0} 🪙, повернути до дня {1}.', ln.owe, ln.due); }

// ---------- map screen ----------
const WM = {w: 2000, h: 1400}; let wmBase = null, wmLast = 0;
function enterWorld(){ sheet(); show('worldv'); $('worldv').style.display = 'block'; const port = innerHeight > innerWidth * 1.1; const nw = port ? 1100 : 2000, nh = port ? 1700 : 1400; if (!wmBase || WM.w !== nw){ WM.w = nw; WM.h = nh; $('w').width = nw; $('w').height = nh; wmBase = drawWorldBase(); } requestAnimationFrame(worldLoop); worldHud(); }
function worldHud(){ const w = W(); const ln = S.loan && S.loan.owe > 0 ? `<span class="pill ${S.day > S.loan.due ? 'warn' : ''}">🏦 −${S.loan.owe}</span>` : '';
  $('whud').innerHTML = `<span class="pill big">🪙 ${Math.floor(S.coins)}</span><span class="pill">${L('День {0}', S.day)}</span><span class="pill">🛒 ${w.wag.filter(v => v.state === 'go').length}</span>${ln}`; }
function worldLoop(now){ if (mode !== 'worldv') return; const c = $('w').getContext('2d'); c.drawImage(wmBase, 0, 0); setCtx(c); drawWagons(c, now); drawWNpcs(c, now); drawHeroTrip(c, now); drawTownBadges(c, now); setCtx(ctx); if (now - wmLast > 500){ wmLast = now; worldHud(); } requestAnimationFrame(worldLoop); }
const TP = (k) => [TOWNS[k].mx * WM.w, TOWNS[k].my * WM.h];
// a road between home and a town: gentle S-curve
function roadPts(k){ const [x0, y0] = TP('pereval'), [x1, y1] = TP(k); const mx = (x0 + x1) / 2 + (y1 - y0) * 0.12, my = (y0 + y1) / 2 - (x1 - x0) * 0.12; const pts = []; for (let i = 0; i <= 40; i++){ const t = i / 40; pts.push([(1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * mx + t * t * x1, (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * my + t * t * y1]); } return pts; }
function drawWorldBase(){
  const cv = document.createElement('canvas'); cv.width = WM.w; cv.height = WM.h; const c = cv.getContext('2d'); setCtx(c); seed(77);
  // land
  const gr = c.createLinearGradient(0, 0, 0, WM.h); gr.addColorStop(0, '#d9a866'); gr.addColorStop(1, '#c58a4e'); c.fillStyle = gr; c.fillRect(0, 0, WM.w, WM.h);
  for (let i = 0; i < 260; i++){ blob(R(0, WM.w), R(0, WM.h), R(20, 90), 9, 0.3, 0.55); c.fillStyle = pick(['rgba(255,220,160,.10)', 'rgba(120,70,30,.08)', 'rgba(170,120,60,.10)']); c.fill(); }
  // sea in the north-east (Lazur)
  c.beginPath(); c.moveTo(WM.w * 0.7, 0); c.bezierCurveTo(WM.w * 0.74, WM.h * 0.14, WM.w * 0.92, WM.h * 0.18, WM.w * 0.94, WM.h * 0.36); c.bezierCurveTo(WM.w * 0.96, WM.h * 0.44, WM.w, WM.h * 0.45, WM.w, WM.h * 0.46); c.lineTo(WM.w, 0); c.closePath();
  c.fillStyle = '#4f8fb0'; c.fill(); c.lineWidth = 5; c.strokeStyle = OL; c.stroke(); c.save(); c.clip(); for (let i = 0; i < 40; i++){ const x = R(WM.w * 0.72, WM.w), y = R(0, WM.h * 0.44); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 12, y - 6, x + 24, y); c.strokeStyle = 'rgba(220,240,255,.55)'; c.lineWidth = 3; c.stroke(); } c.restore();
  // green valleys (fields near farms / rivers)
  for (const [x, y, r] of [[0.36, 0.42, 120], [0.24, 0.80, 110], [0.80, 0.80, 90], [0.20, 0.18, 130]]){ c.save(); c.globalAlpha = 0.55; blob(x * WM.w, y * WM.h, r, 12, 0.25, 0.6); c.fillStyle = '#8fa04a'; c.fill(); c.restore(); }
  // river: from the mountains past the Ford to the sea
  const riv = [[0.52, 0.2], [0.44, 0.36], [0.30, 0.52], [0.24, 0.70], [0.28, 0.86], [0.46, 0.94], [0.70, 0.88], [0.86, 0.64], [0.95, 0.42]].map(([x, y]) => [x * WM.w, y * WM.h]);
  const rivPath = () => { c.beginPath(); c.moveTo(...riv[0]); for (let i = 1; i < riv.length - 1; i++){ const mx = (riv[i][0] + riv[i + 1][0]) / 2, my = (riv[i][1] + riv[i + 1][1]) / 2; c.quadraticCurveTo(riv[i][0], riv[i][1], mx, my); } c.lineTo(...riv[riv.length - 1]); };
  rivPath(); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = OL; c.lineWidth = 30; c.stroke(); rivPath(); c.strokeStyle = '#5a9ec0'; c.lineWidth = 22; c.stroke(); rivPath(); c.strokeStyle = 'rgba(210,240,255,.5)'; c.lineWidth = 4; c.setLineDash([18, 26]); c.stroke(); c.setLineDash([]);
  // mountain ranges (cel-shaded, back to front)
  const mtn = (x, y, s, snow) => { const h = 150 * s, w = 120 * s; const top = [x + R(-10, 10) * s, y - h], l = [x - w, y], r = [x + w, y];
    poly([l, top, [top[0] + 6 * s, y]], '#a8826a', 0); poly([[top[0] + 6 * s, y], top, r], '#7a5a4a', 0); poly([l, top, r], null, 4);
    if (snow){ const sl = [top[0] - w * 0.28, top[1] + h * 0.3], sr = [top[0] + w * 0.3, top[1] + h * 0.3]; poly([sl, top, sr, [top[0] + 8, sl[1] + 14], [top[0] - 12, sl[1] + 6]], '#f3ead8', 3); } };
  const ranges = []; for (let i = 0; i < 26; i++){ const t = i / 25; ranges.push([WM.w * (0.30 + t * 0.42) + R(-30, 30), WM.h * (0.16 + Math.sin(t * 3.1) * 0.07) + R(-20, 20), R(0.8, 1.35), true]); }
  for (let i = 0; i < 14; i++) ranges.push([WM.w * R(0.02, 0.12), WM.h * R(0.38, 0.66), R(0.7, 1.1), false]);
  for (let i = 0; i < 10; i++) ranges.push([WM.w * R(0.52, 0.70), WM.h * R(0.62, 0.76), R(0.55, 0.85), false]);
  ranges.sort((a, b) => a[1] - b[1]); for (const m of ranges){ if (Object.values(TOWNS).some(t => Math.hypot(t.mx * WM.w - m[0], t.my * WM.h - m[1]) < 150 * m[2] + 60)) continue; mtn(...m); }
  // roads
  for (const k of Object.keys(TOWNS)){ if (TOWNS[k].home) continue; const pts = roadPts(k); c.beginPath(); c.moveTo(...pts[0]); for (const p of pts) c.lineTo(...p); c.strokeStyle = OL; c.lineWidth = 14; c.stroke(); c.strokeStyle = '#e8c48a'; c.lineWidth = 9; c.stroke(); c.strokeStyle = 'rgba(140,90,50,.5)'; c.lineWidth = 2; c.setLineDash([10, 14]); c.stroke(); c.setLineDash([]); }
  // trees & rocks
  for (let i = 0; i < 90; i++){ const x = R(0, WM.w * 0.7), y = R(WM.h * 0.25, WM.h); const near = Object.values(TOWNS).some(t => Math.hypot(t.mx * WM.w - x, t.my * WM.h - y) < 120); if (near) continue; if (rnd() < 0.5){ ell(x, y + 10, 16, 6, 'rgba(60,30,10,.25)'); poly([[x - 14, y + 8], [x, y - 30], [x + 14, y + 8]], '#4f6a3a', 3); poly([[x, y - 30], [x + 14, y + 8], [x + 2, y + 8]], '#3e5530', 0); } else ell(x, y, R(8, 16), R(5, 9), '#9a8a78', 2.5); }
  // towns
  for (const [k, t] of Object.entries(TOWNS)) drawTown(c, k, t);
  setCtx(ctx); return cv;
}
function hut(c, x, y, s, wall, roof){ const w = 26 * s, d = 14 * s, h = 20 * s; poly([[x - w, y], [x, y + d * 0.5], [x, y + d * 0.5 - h], [x - w, y - h]], wall, 2.5); poly([[x, y + d * 0.5], [x + w * 0.7, y - d * 0.2], [x + w * 0.7, y - d * 0.2 - h], [x, y + d * 0.5 - h]], shade(wall, 0.72), 2.5);
  poly([[x - w - 4 * s, y - h + 2], [x - w * 0.15, y - h - 20 * s], [x + w * 0.7 + 4 * s, y - d * 0.2 - h + 2], [x, y + d * 0.5 - h + 3]], roof, 2.5); poly([[x - w * 0.15, y - h - 20 * s], [x + w * 0.7 + 4 * s, y - d * 0.2 - h + 2], [x, y + d * 0.5 - h + 3]], shade(roof, 0.75), 2.5);
  c.fillStyle = '#ffd77a'; c.fillRect(x - w * 0.6, y - h * 0.65, 5 * s, 6 * s); }
function drawTown(c, k, t){
  const [x, y] = TP(k); seed(k.length * 31 + 7);
  ell(x, y + 20, t.kind === 'capital' ? 150 : t.kind === 'town' || t.kind === 'port' ? 115 : 80, t.kind === 'capital' ? 60 : 44, 'rgba(90,50,20,.22)');
  if (t.kind === 'capital'){ poly([[x - 140, y + 10], [x, y + 70], [x + 140, y + 10], [x, y - 50]], '#c9b08a', 4); for (const [dx, dy] of [[0, -50]]){ poly([[x + dx - 12, y + dy], [x + dx + 12, y + dy], [x + dx + 12, y + dy - 40], [x + dx - 12, y + dy - 40]], '#b89a70', 3); poly([[x + dx - 16, y + dy - 40], [x + dx, y + dy - 62], [x + dx + 16, y + dy - 40]], '#3fa77a', 3); } }
  // houses on a small iso grid (no random piles): each cell holds one house, the centre stays open as a square
  const roofs = t.kind === 'capital' ? ['#3fa77a', '#2c7d5a', '#c94a3a'] : t.kind === 'port' ? ['#4a7aa0', '#c94a3a', '#8a5a3a'] : ['#8a5a3a', '#a8643a', '#6a4a3a'];
  const LAY = {capital: {n: 4, skip: (i, j) => i > 0 && i < 3 && j > 0 && j < 3, st: 44, s: 0.78, dy: 10}, town: {n: 3, skip: (i, j) => i === 1 && j === 1, st: 50, s: 0.95}, port: {n: 3, skip: (i, j) => i === 1 && j === 1, st: 50, s: 0.95},
    village: {n: 3, skip: (i, j) => j === 2 || (i === 1 && j === 1), st: 46, s: 0.85}, farm: {n: 3, skip: (i, j) => j > 0, st: 52, s: 0.85}, camp: null}[t.kind];
  if (LAY){ const m = (LAY.n - 1) / 2, cell = (i, j) => [x + (i - j) * LAY.st * 0.84, y + (LAY.dy || 0) + (i + j - 2 * m) * LAY.st * 0.42];
    t._st = t.kind === 'farm' ? [[cell(-0.4, 0.62), cell(LAY.n - 0.6, 0.62)]] : [[cell(m, -0.55), cell(m, LAY.n - 0.45)], [cell(-0.55, m), cell(LAY.n - 0.45, m)]];
    const sq = [cell(-0.5 + 0, -0.5), cell(LAY.n - 0.5, -0.5), cell(LAY.n - 0.5, LAY.n - 0.5), cell(-0.5, LAY.n - 0.5)];
    if (t.kind !== 'capital' && t.kind !== 'farm') poly(sq, 'rgba(232,200,140,.55)', 0);
    if (t.kind !== 'farm'){ c.save(); c.strokeStyle = 'rgba(200,160,100,.8)'; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(...cell(m, -0.6)); c.lineTo(...cell(m, LAY.n - 0.4)); c.moveTo(...cell(-0.6, m)); c.lineTo(...cell(LAY.n - 0.4, m)); c.stroke(); c.restore(); }
    const spots = []; for (let i = 0; i < LAY.n; i++) for (let j = 0; j < LAY.n; j++) if (!LAY.skip(i, j)) spots.push(cell(i, j)); spots.sort((a, b) => a[1] - b[1]);
    if (t.kind === 'capital'){ const [cx, cy] = cell(1.5, 1.5); const back = spots.filter(p => p[1] < cy), front = spots.filter(p => p[1] >= cy);
      for (const [hx, hy] of back) hut(c, hx, hy + 6, LAY.s, '#e0c8a0', pick(roofs)); hut(c, cx, cy + 8, 1.7, '#efe6d2', '#2c9a6a'); for (const [hx, hy] of front) hut(c, hx, hy + 6, LAY.s, '#e0c8a0', pick(roofs)); }
    if (t.kind === 'capital') for (const [dx, dy] of [[-140, 10], [140, 10]]){ poly([[x + dx - 12, y + dy], [x + dx + 12, y + dy], [x + dx + 12, y + dy - 40], [x + dx - 12, y + dy - 40]], '#b89a70', 3); poly([[x + dx - 16, y + dy - 40], [x + dx, y + dy - 62], [x + dx + 16, y + dy - 40]], '#3fa77a', 3); }
    else for (const [hx, hy] of spots) hut(c, hx, hy + 6, LAY.s, pick(['#e0c8a0', '#d4b48a', '#c8a882']), pick(roofs)); }
  if (t.kind === 'port'){ for (let i = 0; i < 3; i++){ const px = x + 70 + i * 30, py = y - 60 - i * 18; poly([[px - 18, py], [px + 18, py], [px + 12, py + 10], [px - 12, py + 10]], '#7a4a2a', 2.5); line([px, py], [px, py - 34], OL, 3); poly([[px + 2, py - 32], [px + 20, py - 8], [px + 2, py - 8]], '#f3ead8', 2); } }
  if (t.kind === 'camp') t._st = [[[x - 60, y + 34], [x + 50, y + 22]], [[x - 30, y - 30], [x + 20, y + 40]]];
  if (t.kind === 'camp'){ for (const [dx, dy] of [[-40, -6], [0, 12], [38, -10], [-10, -24]]){ const tx = x + dx, ty = y + dy; poly([[tx - 22, ty + 8], [tx, ty - 22], [tx + 22, ty + 8]], pick(['#d8c49a', '#c8b07a', '#b8a06a']), 3); poly([[tx, ty - 22], [tx + 22, ty + 8], [tx + 4, ty + 8]], 'rgba(0,0,0,.15)', 0); } ell(x + 10, y - 2, 8, 4, '#f08a3a'); }
  if (t.kind === 'farm'){ for (let i = 0; i < 5; i++){ const fx = x - 80 + i * 10, fy = y + 30 + i * 6; poly([[fx, fy], [fx + 50, fy - 10], [fx + 70, fy], [fx + 20, fy + 10]], i % 2 ? '#d8b84a' : '#a8b84a', 2); } }
  if (t.kind === 'village'){ for (let i = 0; i < 4; i++){ const tx = x - 60 + i * 34, ty = y + 40 + (i % 2) * 10; poly([[tx - 14, ty + 6], [tx, ty - 16], [tx + 14, ty + 6]], '#d8c49a', 2.5); } }
}
function drawTownBadges(c, now){
  for (const [k, t] of Object.entries(TOWNS)){ const [x, y] = TP(k); const big = !['camp', 'farm'].includes(t.kind); const ty = y + (t.kind === 'capital' ? 92 : 70);
    c.font = `900 ${big ? 30 : 24}px Rubik, sans-serif`; const nm = L(t.name); const w = c.measureText(nm).width + 34; c.beginPath(); c.roundRect(x - w / 2, ty - 20, w, 40, 14); c.fillStyle = t.home ? '#7be08f' : '#f3e3c3'; c.fill(); c.lineWidth = 4; c.strokeStyle = OL; c.stroke(); c.fillStyle = OL; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(nm, x, ty + 1);
    c.font = '700 18px Rubik, sans-serif'; c.lineWidth = 5; c.strokeStyle = 'rgba(28,18,11,.85)'; const sub = t.home ? L('твоя ділянка') : '⏱ ' + mmss(t.t) + (t.bank ? '  🏦' : ''); c.strokeText(sub, x, ty + 34); c.fillStyle = '#fff2d6'; c.fillText(sub, x, ty + 34);
    const lots = (W().lots[k] || []).length, st = Object.values(stockOf(k)).reduce((a, b) => a + b, 0); if (lots || st){ const bx = x + w / 2 - 4, by = ty - 22; c.beginPath(); c.arc(bx, by, 16, 0, 6.283); c.fillStyle = '#f3c86a'; c.fill(); c.lineWidth = 3; c.stroke(); c.fillStyle = OL; c.font = '900 16px Rubik, sans-serif'; c.fillText(lots ? '⚖' : '📦', bx, by + 1); } }
  if (S.loan && S.loan.owe > 0 && S.day > S.loan.due){ const a = 0.5 + 0.5 * Math.sin(now / 250); c.globalAlpha = a; c.font = '900 26px Rubik, sans-serif'; c.fillStyle = '#ff8a6a'; c.fillText('🏦 ' + L('Прострочений кредит!'), WM.w / 2, 40); c.globalAlpha = 1; }
}
function drawWagons(c, now){
  for (const v of W().wag){ const pts = roadPts(v.to); let t = Math.min(1, (Date.now() - v.t0) / (v.dur * 1000)); if (v.state === 'back') t = 1 - t; const i = Math.min(pts.length - 2, Math.floor(t * (pts.length - 1))), f = t * (pts.length - 1) - i; const x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f - 14;
    const bob = Math.sin(now / 120) * 1.5; ell(x, y + 18, 26, 7, 'rgba(40,20,10,.35)');
    // ox + cart
    const dir = (pts[i + 1][0] - pts[i][0]) * (v.state === 'back' ? -1 : 1) >= 0 ? 1 : -1; c.save(); c.translate(x, y + bob); c.scale(dir, 1);
    ell(22, 2, 12, 8, '#8a6a4a', 2.5); ell(31, -2, 6, 5, '#7a5a3a', 2.5); line([12, 8], [12, 16], OL, 3); line([30, 8], [30, 16], OL, 3);
    poly([[-26, -14], [6, -14], [6, 6], [-26, 6]], '#a8743a', 2.5); if (v.state === 'go') poly([[-24, -14], [-18, -30], [0, -30], [4, -14]], '#e8d8b0', 2.5); ell(-18, 9, 8, 8, '#6a4a2a', 2.5); ell(0, 9, 8, 8, '#6a4a2a', 2.5); c.restore();
    if (v.state === 'go'){ const left = Math.max(0, Math.ceil((v.t0 + v.dur * 1000 - Date.now()) / 1000)); c.font = '900 16px Rubik, sans-serif'; c.textAlign = 'center'; c.lineWidth = 4; c.strokeStyle = OL; c.strokeText(mmss(left), x, y - 40); c.fillStyle = '#f3e3c3'; c.fillText(mmss(left), x, y - 40); } }
}
function hitTown(sx, sy){ let best = null, bd = 1e9; for (const k of Object.keys(TOWNS)){ const [x, y] = TP(k); const d = Math.hypot(sx - x, (sy - y - 30) * 1.3); if (d < 150 && d < bd){ bd = d; best = k; } } return best; }

// ---------- town UI ----------
function townSheet(k){
  const t = TOWNS[k]; if (t.home){ sheet(); enterPlot(); return; }
  const st = stockOf(k), stN = Object.values(st).reduce((a, b) => a + b, 0); const go = W().wag.filter(v => v.to === k && v.state === 'go');
  const lots = W().lots[k] || [];
  let h = `<h3>${L(t.name)}</h3><p class="hint">${L(t.sub)} · ⏱ ${L('дорога {0}', mmss(t.t))}</p>`;
  h += `<p>📦 ${L('На складі в місті')}: ${stN ? Object.entries(st).filter(([, n]) => n > 0).map(([r, n]) => `${RES[r].i} ${n}`).join(' ') : L('порожньо')}</p>`;
  if (go.length) h += `<p class="hint">🛒 ${L('В дорозі')}: ${go.map(v => `${Object.entries(v.cargo).map(([r, n]) => RES[r].i + n).join(' ')} (${mmss(Math.max(0, Math.ceil((v.t0 + v.dur * 1000 - Date.now()) / 1000)))})`).join(', ')}</p>`;
  if (lots.length) h += `<p class="hint">⚖ ${L('Твої лоти')}: ${lots.map(l => `${RES[l.k].i} ${l.n} × ${l.price}🪙`).join(', ')}</p>`;
  const tr = S.trip, wt = walkTime(k);
  if (heroIn(k)) h += `<p>🚶 <b>${L('Ти в цьому місті.')}</b> ${L('Ціни на ринку +{0}%, з містянами можна поговорити.', Math.round((HERO_TOWN_BONUS - 1) * 100))}</p><div class="row"><button onclick="enterCity('${k}')">🚪 ${L('Зайти в місто')}</button><button onclick="walkHome()">🏠 ${L('Повернутися на ділянку')} (⏱ ${mmss(wt)})</button></div>`;
  else if (tr && tr.state === 'go' && tr.to === k) h += `<p class="hint">🚶 ${L('Ти йдеш сюди')}: ${mmss(Math.max(0, Math.ceil((tr.t0 + tr.dur * 1000 - Date.now()) / 1000)))}</p>`;
  else if (tr) h += `<p class="hint">🚶 ${L('Ти зараз у дорозі або в іншому місті.')}</p>`;
  else h += `<div class="row"><button onclick="walkTo('${k}')">🚶 ${L('Піти пішки')} (⏱ ${mmss(wt)})</button></div><p class="hint">${L('Безкоштовно. Ділянка працює без тебе, а в місті ціни кращі на {0}%.', Math.round((HERO_TOWN_BONUS - 1) * 100))}</p>`;
  h += `<div class="row"><button onclick="wagonSheet('${k}')">🛒 ${L('Замовити повозку')}</button><button onclick="townMarket('${k}')">⚖️ ${L('Ринок')}</button>${t.bank ? `<button onclick="bankSheet('${k}')">🏦 ${L('Банк')}</button>` : ''}</div><div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`;
  sheet(h, true);
}
let WG = {};
function wagonSheet(k){
  const tot = Object.values(WG).reduce((a, b) => a + b, 0); const cost = wagonCost(k);
  const rows = SELLABLE.filter(r => S.res[r] > 0 || WG[r]).map(r => `<div class="mrow"><span>${RES[r].i} ${RES[r].n} <small>${L('є')} ${S.res[r]}</small></span><span class="pr">${WG[r] || 0}</span><button onclick="wgAdd('${k}','${r}',-5)">−5</button><button onclick="wgAdd('${k}','${r}',5)">+5</button></div>`).join('') || `<p>${L('Нема що везти. Спершу добудь щось.')}</p>`;
  sheet(`<h3>🛒 ${L('Повозка до: {0}', L(TOWNS[k].name))}</h3><p class="hint">${L('Місткість {0}. Товар приїде на склад у місті, звідти його можна продати або виставити лотом.', WAGON_CAP)}</p>${rows}<p><b>${L('Завантажено')}: ${tot}/${WAGON_CAP}</b> · ${L('ціна')} ${cost} 🪙 · ⏱ ${mmss(TOWNS[k].t)}</p><div class="row"><button onclick="sendWagon('${k}')" ${tot ? '' : 'disabled'}>${L('Відправити')}</button><button class="ghost" onclick="WG={};townSheet('${k}')">${L('Назад')}</button></div>`, true);
}
function wgAdd(k, r, d){ const tot = Object.values(WG).reduce((a, b) => a + b, 0); let n = (WG[r] || 0) + d; n = Math.max(0, Math.min(n, S.res[r], (WG[r] || 0) + (WAGON_CAP - tot))); WG[r] = n; wagonSheet(k); }
function sendWagon(k){ if (!TOWNS[k] || !TOWNS[k].t) return; const cost = wagonCost(k); if (S.coins < cost){ toast(L('Не вистачає монет')); return; } const cargo = {}; for (const [r, n] of Object.entries(WG)) if (n > 0){ if (S.res[r] < n) return; cargo[r] = n; } if (!Object.keys(cargo).length) return;
  for (const [r, n] of Object.entries(cargo)) S.res[r] -= n; S.coins -= cost; const w = W(); w.wag.push({id: w.nid++, to: k, cargo, t0: Date.now(), dur: TOWNS[k].t, state: 'go'}); WG = {}; save(); hud(); toast(L('Повозка вирушила: {0}', L(TOWNS[k].name))); townSheet(k); }
let LOT = {};
function townMarket(k){
  const st = stockOf(k);
  const rows = SELLABLE.map(r => { const p = townPrice(k, r), base = Math.max(1, Math.round(RES[r].p * (MOD().sell || 1))); const d = Math.round((p / base - 1) * 100); const have = st[r] || 0;
    return `<div class="mrow"><span>${RES[r].i} ${RES[r].n} <small>${L('на складі')} ${have}</small></span><span class="pr ${d < 0 ? 'low' : ''}">${p} 🪙 <small>${d ? (d > 0 ? '+' : '') + d + '%' : ''}</small></span>${have ? `<button onclick="sellTown('${k}','${r}')">${L('Продати')}</button><button onclick="lotSheet('${k}','${r}')">${L('Лот')}</button>` : '<span></span><span></span>'}</div>`; }).join('');
  sheet(`<h3>⚖️ ${L('Ринок')}: ${L(TOWNS[k].name)}</h3><p class="hint">${L('Ціни в кожному місті свої. «Продати» віддає весь товар зі складу одразу, ціна при цьому падає. «Лот» виставляє товар за твоєю ціною: дешевше ринку продається швидко, дорожче повільно. Ринок бере 5%.')}</p>${rows}<div class="row"><button class="ghost" onclick="townSheet('${k}')">${L('Назад')}</button></div>`, true);
}
function sellTown(k, r){ const st = stockOf(k); let got = 0; const mm = W().mult[k] = W().mult[k] || {}; while (st[r] > 0){ got += townPrice(k, r); st[r]--; mm[r] = Math.max(0.3, (mm[r] ?? 1) * (RES[r].p > 20 ? 0.9 : 0.95)); } S.coins += got; S.st.sold++; toast(`+${got} 🪙`); save(); hud(); townMarket(k); }
function lotSheet(k, r){ const have = stockOf(k)[r] || 0; const mp = townPrice(k, r); if (!LOT.k || LOT.k !== r || LOT.tw !== k) LOT = {tw: k, k: r, n: have, price: mp}; LOT.n = Math.min(LOT.n, have);
  const ratio = LOT.price / mp; const speed = ratio <= 0.85 ? L('швидко') : ratio <= 1.05 ? L('нормально') : ratio <= 1.3 ? L('повільно') : L('дуже повільно');
  sheet(`<h3>⚖ ${L('Лот')}: ${RES[r].i} ${RES[r].n}</h3><p class="hint">${L('Ринкова ціна')}: ${mp} 🪙 · ${L('на складі')} ${have}</p>
  <div class="mrow"><span>${L('Кількість')}</span><span class="pr">${LOT.n}</span><button onclick="lotAdj('n',-5)">−5</button><button onclick="lotAdj('n',5)">+5</button></div>
  <div class="mrow"><span>${L('Ціна за штуку')}</span><span class="pr">${LOT.price} 🪙</span><button onclick="lotAdj('p',-1)">−</button><button onclick="lotAdj('p',1)">+</button></div>
  <p>${L('Продаватиметься')}: <b>${speed}</b> · ${L('разом до {0} 🪙', Math.round(LOT.n * LOT.price * 0.95))}</p>
  <div class="row"><button onclick="placeLot()" ${LOT.n ? '' : 'disabled'}>${L('Виставити')}</button><button class="ghost" onclick="townMarket('${k}')">${L('Назад')}</button></div>`, true); }
function lotAdj(w, d){ const have = stockOf(LOT.tw)[LOT.k] || 0; const mp = townPrice(LOT.tw, LOT.k); if (w === 'n') LOT.n = Math.max(1, Math.min(have, LOT.n + d)); else LOT.price = Math.max(1, Math.min(mp * 3, LOT.price + d * Math.max(1, Math.round(mp * 0.05)))); lotSheet(LOT.tw, LOT.k); }
function placeLot(){ const {tw, k, n, price} = LOT; const st = stockOf(tw); if (!n || st[k] < n) return; st[k] -= n; (W().lots[tw] = W().lots[tw] || []).push({k, n, price}); LOT = {}; save(); toast(L('Лот виставлено')); townMarket(tw); }
function bankSheet(k){
  const ln = S.loan && S.loan.owe > 0 ? S.loan : null; const lim = loanLimit();
  let h = `<h3>🏦 ${L('Банк')}: ${L(TOWNS[k].name)}</h3>`;
  if (ln){ const late = S.day > ln.due; h += `<p>${L('Твій борг')}: <b>${ln.owe} 🪙</b> · ${late ? `<span style="color:#ff8a7a">${L('прострочено! +5% щодня')}</span>` : L('повернути до дня {0}', ln.due)}</p><div class="row">${[100, 500].map(a => `<button onclick="repay(${a})" ${S.coins >= Math.min(a, ln.owe) ? '' : 'disabled'}>${L('Внести {0} 🪙', Math.min(a, ln.owe))}</button>`).join('')}<button onclick="repay(${ln.owe})" ${S.coins >= ln.owe ? '' : 'disabled'}>${L('Погасити все')}</button></div>`; }
  else { h += `<p class="hint">${L('Кредит під {0}% на {1} дні. Прострочка: +{2}% до боргу щодня. Ліміт залежить від твоїх будівель і їхніх рівнів.', Math.round(LOAN_RATE * 100), LOAN_DAYS, Math.round(LOAN_LATE * 100))}</p><p>${L('Твій ліміт')}: <b>${lim} 🪙</b></p><div class="row">${LOAN_OPTS.map(a => `<button onclick="takeLoan(${a})" ${a <= lim ? '' : 'disabled'}>${L('Взяти {0} 🪙', a)}</button>`).join('')}</div>`; }
  sheet(h + `<div class="row"><button class="ghost" onclick="townSheet('${k}')">${L('Назад')}</button></div>`, true);
  bankSheet.tw = k;
}
function takeLoan(a){ if (S.loan && S.loan.owe > 0) return; if (a > loanLimit()) return; S.coins += a; S.loan = {owe: Math.round(a * (1 + LOAN_RATE)), due: S.day + LOAN_DAYS, took: a}; S.log.push(L('День {0}: кредит {1} 🪙, повернути {2} до дня {3}.', S.day, a, S.loan.owe, S.loan.due)); save(); hud(); toast(L('Кредит видано: +{0} 🪙', a)); if (bankSheet.tw) bankSheet(bankSheet.tw); }
function repay(a){ const ln = S.loan; if (!ln) return; a = Math.min(a, ln.owe, Math.floor(S.coins)); if (a <= 0) return; S.coins -= a; ln.owe -= a; if (ln.owe <= 0){ S.loan = null; toast(L('Кредит погашено!')); S.log.push(L('День {0}: кредит погашено.', S.day)); } save(); hud(); if (bankSheet.tw) bankSheet(bankSheet.tw); }

// ---------- wiring ----------
const _tickW = tick; tick = function(dt){ _tickW(dt); worldTick(dt); };
$('w').addEventListener('click', (e) => { if (mode !== 'worldv') return; const [sx, sy] = toCanvas(e, $('w')); if (hitWNpc(sx, sy)) return; const k = hitTown(sx, sy); if (k) townSheet(k); });
$('mapb').onclick = () => enterWorld();
$('wback').onclick = () => { sheet(); enterPlot(); };

function selfTest16(){ const out = []; try {
  S.coins = 1000; Object.assign(S.res, {stone: 40, jade: 10, veg: 20}); enterWorld(); out.push('mode=' + mode);
  WG = {jade: 10, stone: 20}; sendWagon('brid'); out.push('wag=' + W().wag.length + ' jade=' + S.res.jade + ' coins=' + S.coins);
  W().wag[0].t0 -= 46000; worldTick(0.1); out.push('arrived stock=' + JSON.stringify(stockOf('brid')) + ' state=' + W().wag[0].state);
  const p0 = townPrice('brid', 'stone'), pj = townPrice('brid', 'jade'); out.push('price stone ' + RES.stone.p + '->' + p0 + ' jade ' + RES.jade.p + '->' + pj);
  sellTown('brid', 'stone'); out.push('afterSell coins=' + S.coins + ' stone=' + (stockOf('brid').stone || 0));
  LOT = {tw: 'brid', k: 'jade', n: 10, price: Math.round(pj * 0.8)}; placeLot(); out.push('lots=' + W().lots.brid.length);
  const c1 = S.coins; for (let i = 0; i < 200; i++) worldTick(1.2); out.push('lot sold coins +' + (S.coins - c1) + ' left=' + (W().lots.brid || []).length);
  out.push('limit=' + loanLimit()); takeLoan(300); out.push('loan owe=' + S.loan.owe + ' due=' + S.loan.due); S.day = S.loan.due + 1; out.push(loanDay().trim().slice(0, 40)); repay(S.loan.owe); out.push('loan=' + S.loan);
  townSheet('brid'); out.push('sheet=' + !!document.querySelector('#sheet h3'));
} catch (e){ out.push('ERR ' + e.message + ' ' + e.stack.split('\n')[1]); } document.title = out.join(' | '); }

// ---------- town folk: walk the streets; some will talk when tapped ----------
const WTALK = {
  any: ['Гарна днина для дороги.', 'Кажуть, у Ярі знову подорожчало золото.', 'Після Великого обвалу всі ставлять опори кожні 5 метрів.'],
  town: ['Мармур з Перевалу? Беру, якщо без тріщин.', 'Інспектор Ґао Лінь знову рахує чужі вози.', 'Банк дає в борг охоче. Повертати важче.', 'Голодну зиму тут досі згадують пошепки.'],
  port: ['Кораблі з півдня везуть сіль і спеції.', 'Самоцвіти тут купують дорожче, ніж будь-де.', 'Банк дає в борг охоче. Повертати важче.'],
  capital: ['Нефритова Палата хоче весь нефрит собі.', 'Не дивись так на варту, чужинцю.', 'Інспектор Ґао Лінь знову рахує чужі вози.'],
  camp: ['Лопату позичиш? Свою я втопив у руслі.', 'Учора хтось знайшов жеоду завбільшки з кулак!'],
  farm: ['Бродівські зерном весь край годують.', 'Бджоли цього року злі, зате меду багато.'],
  village: ['Тарас каже, на ринку сьогодні тихо.', 'Добре, що ти тут, старателю.'],
};
let WNPC = null;
function initWNpcs(){ WNPC = []; seed(4242);
  for (const [k, t] of Object.entries(TOWNS)){ if (!t._st) continue; const n = {capital: 7, town: 5, port: 5, village: 4, farm: 3, camp: 4}[t.kind] || 3;
    const lines = WTALK[t.kind].concat(WTALK.any);
    for (let i = 0; i < n; i++) WNPC.push({k, seg: i % t._st.length, u: R(0, 1), dir: rnd() < 0.5 ? 1 : -1, sp: R(0.025, 0.05), wait: 0, cloth: pick(['#c94a3a', '#3a7aa8', '#5a8a3a', '#d8a030', '#8a5a9a', '#6a4a3a', '#e0d0b0']), skin: pick(['#f0c8a0', '#e0b088', '#c89068']), hat: pick([0, 0, 1, 2]), talk: i % 2 === 0 ? lines[i % lines.length] : null, say: 0, ph: R(0, 6)}); } }
function wnPos(p){ const [a, b] = TOWNS[p.k]._st[p.seg]; return [a[0] + (b[0] - a[0]) * p.u, a[1] + (b[1] - a[1]) * p.u]; }
let wnLast = 0;
function drawWNpcs(c, now){ if (!WNPC) initWNpcs(); const dt = Math.min(0.1, (now - (wnLast || now)) / 1000); wnLast = now; const T = Date.now();
  const list = WNPC.map(p => { if (p.say > T) {} else if (p.wait > 0) p.wait -= dt; else { p.u += p.dir * p.sp * dt; if (p.u > 1 || p.u < 0){ p.u = Math.max(0, Math.min(1, p.u)); p.dir *= -1; if (rnd() < 0.5) p.seg = (p.seg + 1) % TOWNS[p.k]._st.length; } if (rnd() < dt * 0.15) p.wait = R(1, 3); } return [p, wnPos(p)]; }).sort((a, b) => a[1][1] - b[1][1]);
  for (const [p, [x, y]] of list){ const walk = p.wait <= 0 && p.say <= T; const ph = now / 140 + p.ph, sw = walk ? Math.sin(ph) * 3 : 0; const [a, b] = TOWNS[p.k]._st[p.seg]; const face = ((b[0] - a[0]) * p.dir >= 0) ? 1 : -1;
    c.save(); c.translate(x, y); c.scale(1.3, 1.3); ell(0, 1, 7, 2.6, 'rgba(30,14,6,.35)');
    line([-2, -8], [-2 + sw, 0], OL, 3); line([2, -8], [2 - sw, 0], OL, 3);
    poly([[-5, -18], [5, -18], [6, -7], [-6, -7]], p.cloth, 1.6); line([-5, -16], [-7 - sw * 0.6, -9], OL, 2.2); line([5, -16], [7 + sw * 0.6, -9], OL, 2.2);
    ell(face * 0.5, -23, 5, 5, p.skin, 1.6); if (p.hat === 1) poly([[-8, -25], [8, -25], [0, -32]], '#d8b870', 1.4); else if (p.hat === 2) poly([[-5, -27], [5, -27], [5, -30], [-5, -30]], '#4a3a2a', 1.4);
    if (p.tmp && p.say && p.say <= T){ p.talk = null; p.tmp = false; p.say = 0; }
    if ((p.talk || heroIn(p.k)) && p.say <= T){ const bob = Math.sin(now / 300 + p.ph) * 1.5; c.beginPath(); c.roundRect(-9, -46 + bob, 18, 12, 5); c.fillStyle = '#fff6e0'; c.fill(); c.lineWidth = 1.6; c.strokeStyle = OL; c.stroke(); c.fillStyle = OL; for (const dx of [-4, 0, 4]){ c.beginPath(); c.arc(dx, -40 + bob, 1.3, 0, 6.283); c.fill(); } }
    c.restore();
    if (p.say > T) wnBubble(c, x, y - 44, L(p.talk)); } }
function wnBubble(c, x, y, txt){ c.save(); c.font = '700 20px Rubik, sans-serif'; const words = txt.split(' '), lines = []; let cur = ''; const cjk = /[　-鿿]/.test(txt);
  if (cjk){ for (const ch of txt){ if (c.measureText(cur + ch).width > 260){ lines.push(cur); cur = ch; } else cur += ch; } } else for (const w of words){ const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width > 260 && cur){ lines.push(cur); cur = w; } else cur = t; }
  lines.push(cur); const w = Math.max(...lines.map(l => c.measureText(l).width)) + 28, h = lines.length * 24 + 16; const bx = Math.max(10, Math.min(c.canvas.width - w - 10, x - w / 2)), by = y - h - 10;
  c.beginPath(); c.roundRect(bx, by, w, h, 12); c.moveTo(x - 8, by + h); c.lineTo(x, by + h + 12); c.lineTo(x + 8, by + h); c.fillStyle = '#fff6e0'; c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke();
  c.fillStyle = '#2a1a10'; c.textAlign = 'left'; c.textBaseline = 'top'; lines.forEach((l, i) => c.fillText(l, bx + 14, by + 9 + i * 24)); c.restore(); }
function hitWNpc(sx, sy){ if (!WNPC) return false; let best = null, bd = 30; for (const p of WNPC){ if (!p.talk && !heroIn(p.k)) continue; const [x, y] = wnPos(p); const d = Math.hypot(sx - x, sy - (y - 20)); if (d < bd){ bd = d; best = p; } }
  if (!best) return false; const T = Date.now(); for (const p of WNPC) if (p !== best) p.say = 0; if (!best.talk){ const ls = WTALK[TOWNS[best.k].kind].concat(WTALK.any); best.talk = ls[Math.floor(Math.random() * ls.length)]; best.tmp = true; } best.say = T + 4000; return true; }

// ---------- hero on foot ----------
function walkTo(k){ if (S.trip || !TOWNS[k] || !TOWNS[k].t) return; S.trip = {to: k, t0: Date.now(), dur: walkTime(k), state: 'go'}; S.log.push(L('День {0}: похід пішки в {1}.', S.day, L(TOWNS[k].name))); toast(L('У дорогу: {0}', L(TOWNS[k].name)), 2400); save(); sheet(); if (typeof rerender === 'function') rerender(); }
function walkHome(){ const tr = S.trip; if (!tr || tr.state !== 'in') return; tr.state = 'back'; tr.t0 = Date.now(); tr.dur = walkTime(tr.to); save(); sheet(); }
let heroMini = null;
function drawHeroTrip(c, now){ const tr = S && S.trip; if (!tr) return; let x, y;
  if (tr.state === 'in'){ [x, y] = TP(tr.to); x += 34; y += 18; }
  else { const pts = roadPts(tr.to); let t = Math.min(1, (Date.now() - tr.t0) / (tr.dur * 1000)); if (tr.state === 'back') t = 1 - t; const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i; x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u; y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u; }
  if (!heroMini || heroMini.k !== S.hero){ heroMini = {k: S.hero, s: heroSprite(S.hero, 0.6)}; }
  const s = heroMini.s, walk = tr.state !== 'in', bob = walk ? Math.abs(Math.sin(now / 160)) * 4 : 0;
  ell(x, y + 2, 20, 6, 'rgba(30,14,6,.4)'); c.drawImage(s.cv, x - s.ox, y - s.oy - bob);
  c.beginPath(); c.arc(x, y - s.oy - 14, 12, 0, 6.283); c.fillStyle = '#7be08f'; c.fill(); c.lineWidth = 3; c.strokeStyle = OL; c.stroke(); c.fillStyle = OL; c.font = '900 14px Rubik, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('★', x, y - s.oy - 13);
  if (walk){ const left = Math.max(0, Math.ceil((tr.t0 + tr.dur * 1000 - Date.now()) / 1000)); c.font = '900 18px Rubik, sans-serif'; c.lineWidth = 4; c.strokeStyle = OL; c.strokeText(mmss(left), x, y - s.oy - 36); c.fillStyle = '#fff2d6'; c.fillText(mmss(left), x, y - s.oy - 36); } }

function selfTest18(){ const out = []; enterWorld(); const p0 = townPrice('brid', 'stone'); walkTo('brid'); out.push('trip=' + S.trip.state + ' dur=' + S.trip.dur + ' heroOnPlot=' + HLIST().length);
  S.trip.t0 -= S.trip.dur * 1000 + 10; worldTick(0.1); out.push('arrived=' + S.trip.state + ' sheet=' + ($('sheet').style.display === 'block')); const p1 = townPrice('brid', 'stone'); out.push('price ' + p0 + '->' + p1 + ' (jade ' + Math.round(RES.jade.p * catOf('brid', 'jade')) + '->' + townPrice('brid', 'jade') + ')');
  if (!WNPC) initWNpcs(); const plain = WNPC.find(n => n.k === 'brid' && !n.talk); const [x, y] = wnPos(plain); const hit = hitWNpc(x, y - 20); out.push('plainTalk=' + hit + ' line=' + (plain.talk ? 'yes' : 'no'));
  const save18 = JSON.stringify(S.trip); walkHome(); out.push('back=' + S.trip.state); S.trip.t0 -= S.trip.dur * 1000 + 10; worldTick(0.1); out.push('home=' + (S.trip === null) + ' heroOnPlot=' + HLIST().length + ' priceAfter=' + townPrice('brid', 'stone'));
  if (new URLSearchParams(location.search).get('shot')){ S.trip = JSON.parse(save18); townSheet('brid'); const pl = WNPC.find(n => n.k === 'brid'); pl.talk = pl.talk || WTALK.town[1]; pl.say = Date.now() + 1e7; }
  if (new URLSearchParams(location.search).get('shot') === '2'){ S.trip = {to: 'lazur', t0: Date.now() - 40000, dur: 76, state: 'go'}; sheet(); }
  document.title = out.join(' | '); }
