// ===== Прокачка шахти (оформлення) і найманий шахтар з 3-го рівня =====
const MLV_NAMES = ['', 'Дика штольня', 'Кріплена штольня', 'Штольня з рейками', 'Кам’яна штольня', 'Нефритова штольня'];
const MLV_COST = {2: {c: 150, res: {logs: 10, beams: 6}}, 3: {c: 400, res: {block: 12, beams: 8}}, 4: {c: 900, res: {block: 20, slab: 6}}, 5: {c: 2000, res: {jadeP: 6, ingot: 3, slab: 8}}};
const MINER = {hire: 200, wage: 15, every: {3: 60, 4: 45, 5: 30}}; // хвилини між виходами
const mlv = () => (S.mine && S.mine.lv) || 1;
function mineUpSheet(){ const m = S.mine, lv = mlv(), nx = MLV_COST[lv + 1];
  let h = `<h3>⛏ ${L(MLV_NAMES[lv])} · ${L('рівень {0}', lv)}</h3><p class="hint">${L('Рівень шахти змінює її вигляд. З 3-го рівня можна найняти шахтаря.')}</p>`;
  if (nx){ const ok = S.coins >= nx.c && Object.entries(nx.res).every(([k, n]) => (S.res[k] || 0) >= n);
    h += `<div class="lvbox"><b>${L('Далі')}: ${L(MLV_NAMES[lv + 1])}</b><div class="lvcost">${nx.c} 🪙 · ${Object.entries(nx.res).map(([k, n]) => `<span class="${(S.res[k] || 0) >= n ? '' : 'warnc'}">${RES[k].i} ${S.res[k] || 0}/${n}</span>`).join(' ')}</div><button ${ok ? '' : 'disabled'} onclick="mineUp()">⬆ ${L('Покращити')}</button></div>`; }
  else h += `<p>${L('Максимальний рівень.')}</p>`;
  const w = m.worker;
  if (lv < 3) h += `<p class="hint">👷 ${L('Шахтаря можна найняти з 3-го рівня.')}</p>`;
  else if (!w) h += `<div class="lvbox"><b>👷 ${L('Найняти шахтаря')}</b><p class="hint">${L('Раз на {0} хв сам пробиває 10–20 м і ставить опори з твоїх брусів. Без брусів зупиняється. Платня {1} 🪙 на день.', MINER.every[lv], MINER.wage)}</p><button ${S.coins >= MINER.hire ? '' : 'disabled'} onclick="hireMiner()">${L('Найняти за {0} 🪙', MINER.hire)}</button></div>`;
  else { const left = Math.max(0, Math.ceil((w.next - Date.now()) / 1000)); h += `<div class="lvbox"><b>👷 ${L('Шахтар працює')}</b><p>${w.stop ? '⚠ ' + L('Стоїть: нема брусів на опори.') : L('Наступний вихід через {0}', mmss(left))}</p>${w.last ? `<p class="hint">${L('Минулого разу')}: ${w.last}</p>` : ''}<button class="ghost" onclick="fireMiner()">${L('Звільнити')}</button></div>`; }
  sheet(h + `<div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`, true); }
function mineUp(){ const nx = MLV_COST[mlv() + 1]; if (!nx || S.coins < nx.c || !Object.entries(nx.res).every(([k, n]) => (S.res[k] || 0) >= n)) return; S.coins -= nx.c; for (const [k, n] of Object.entries(nx.res)) S.res[k] -= n; S.mine.lv = mlv() + 1; toast(L('Шахта покращена: {0}', L(MLV_NAMES[S.mine.lv]))); S.log.push(L('День {0}: шахта тепер «{1}».', S.day, L(MLV_NAMES[S.mine.lv]))); save(); hud(); if (mode === 'minev'){ renderMine(); mineHud(); } mineUpSheet(); }
function hireMiner(){ if (S.coins < MINER.hire || mlv() < 3) return; S.coins -= MINER.hire; S.mine.worker = {next: Date.now() + MINER.every[mlv()] * 60000, stop: false, last: ''}; toast(L('Шахтар найнятий!')); S.log.push(L('День {0}: найнято шахтаря.', S.day)); save(); hud(); mineUpSheet(); }
function fireMiner(){ S.mine.worker = null; save(); mineUpSheet(); }
function minerRun(){ const m = S.mine, r = PLOT_RULES[S.plot]; let dug = 0, sup = 0; const want = 10 + Math.floor(Math.random() * 11), got = {};
  for (let i = 0; i < want; i++){ if (m.grace == null) m.grace = 7; if (m.depth + 1 - m.sup - SUP_HOLD >= m.grace){ if (S.res.beams >= 1){ S.res.beams--; placeSupport(); sup++; } else break; } m.depth++; dug++;
    const k = Math.random() < r.pOre * 0.6 ? r.ore : Math.random() < r.pGem * 1.5 * TIER().gem ? 'gem' : 'stone'; const q = k === 'stone' ? 1 + Math.floor(Math.random() * 2) : 1; got[k] = (got[k] || 0) + add(k, q); }
  if (m.depth + 1 - m.sup - SUP_HOLD >= m.grace && S.res.beams < 1) m.worker.stop = true; else m.worker.stop = false;
  const txt = L('+{0} м, опор {1}', dug, sup) + (Object.keys(got).length ? ' · ' + Object.entries(got).filter(([, n]) => n > 0).map(([k, n]) => `${RES[k].i}${n}`).join(' ') : '');
  m.worker.last = txt; if (dug) S.log.push(L('День {0}: шахтар пробив {1} м.', S.day, dug)); return {dug, sup, txt}; }
function minerTick(){ const w = S && S.mine && S.mine.worker; if (!w || mlv() < 3) return; const now = Date.now(); let runs = 0, tot = 0;
  if (w.stop && S.res.beams >= 1){ w.stop = false; w.next = Math.min(w.next, now); }
  while (!w.stop && now >= w.next && runs < 8){ const r = minerRun(); tot += r.dud || r.dug; runs++; w.next += MINER.every[mlv()] * 60000; }
  if (w.stop && now >= w.next) w.next = now + MINER.every[mlv()] * 60000;
  if (runs){ toast('👷 ' + L('Шахтар пробив {0} м', tot) + (w.stop ? ' · ' + L('стоїть без брусів') : ''), 3200); save(); hud(); if (mode === 'minev'){ S.mine.face = newFace(); renderMine(); mineHud(); } } }
// visuals per level
(function(){
  const _opts = mineOpts; mineOpts = function(){ const o = _opts(), lv = mlv(), unsup = S.mine.depth - S.mine.sup;
    if (lv === 1){ o.rails = false; o.lanternAt = -1; o.crystals = 0; }
    if (lv === 2) o.rails = false;
    if (lv >= 2 && unsup <= SUP_HOLD){ o.frames = Math.max(o.frames || 0, 2); o.lanternAt = o.lanternAt || 2; }
    if (lv >= 3) o.rails = true;
    if (lv >= 4 && unsup <= SUP_HOLD){ o.frames = 3; o.fog = Math.min(o.fog || 1, 0.8); o.dust = 10; o.light = Object.assign({}, o.light || {}, {col: '255,214,150'}); }
    if (lv >= 5){ o.crystals = Math.max(o.crystals || 0, 0.035); o.crysKind = 'jade'; }
    const after = o.after; o.after = (PR, W, H) => { if (after) after(PR, W, H); mineLvDeco(W, H, lv); }; return o; };
  const _hud = mineHud; mineHud = function(){ _hud(); const w = S.mine.worker; $('mhud').insertAdjacentHTML('beforeend', `<span class="pill">⛏ ${L('Рівень {0}', mlv())}</span>` + (w ? `<span class="pill ${w.stop ? 'warn' : ''}">👷 ${w.stop ? L('без брусів') : mmss(Math.max(0, Math.ceil((w.next - Date.now()) / 1000)))}</span>` : '')); };
  const _tick = tick; tick = function(dt){ _tick(dt); mineTickT = (mineTickT || 0) + dt; if (mineTickT > 2){ mineTickT = 0; minerTick(); } };
  $('sup').insertAdjacentHTML('afterend', `<button id="mup">⬆ <span data-t="Шахта">Шахта</span></button>`); $('mup').onclick = mineUpSheet;
})();
var mineTickT = 0;
function mineLvDeco(W, H, lv){ // stone arch facing at lv4+, jade lamps at lv5, a level plaque
  if (lv >= 4){ const gr = g.createLinearGradient(0, 0, W * 0.09, 0); gr.addColorStop(0, '#8a8072'); gr.addColorStop(1, '#5a5248'); for (const side of [0, 1]){ g.save(); if (side){ g.translate(W, 0); g.scale(-1, 1); } poly([[0, 0], [W * 0.09, 0], [W * 0.09, H], [0, H]], null, 0); g.fillStyle = gr; g.fillRect(0, 0, W * 0.09, H); for (let y = 0; y < H; y += 46){ line([0, y], [W * 0.09, y], 'rgba(30,20,12,.6)', 2.5); const off = (y / 46) % 2 ? W * 0.045 : W * 0.02; line([off, y], [off, y + 46], 'rgba(30,20,12,.5)', 2); } line([W * 0.09, 0], [W * 0.09, H], OL, 4); g.restore(); }
    const tg = g.createLinearGradient(0, 0, 0, H * 0.07); tg.addColorStop(0, '#9a9082'); tg.addColorStop(1, '#6a6256'); g.fillStyle = tg; g.fillRect(0, 0, W, H * 0.07); for (let x = 0; x < W; x += 70) line([x, 0], [x, H * 0.07], 'rgba(30,20,12,.5)', 2); line([0, H * 0.07], [W, H * 0.07], OL, 4); }
  if (lv >= 5) for (const x of [W * 0.13, W * 0.87]){ const y = H * 0.3; glow(x, y, 90, 'rgba(90,255,170,A)', 0.45); poly([[x - 12, y - 18], [x + 12, y - 18], [x + 9, y + 14], [x - 9, y + 14]], '#4ad08a', 2.5); line([x, y - 18], [x, y - 40], OL, 3); }
  if (lv >= 2){ const x = W * 0.14, y = H * 0.07; g.save(); g.font = '900 20px Rubik, sans-serif'; g.textAlign = 'center'; const t = '★'.repeat(lv); const w = g.measureText(t).width + 24; g.beginPath(); g.roundRect(x - w / 2, y, w, 30, 10); g.fillStyle = 'rgba(40,24,14,.85)'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#c8a060'; g.stroke(); g.fillStyle = '#f3c84a'; g.textBaseline = 'middle'; g.fillText(t, x, y + 16); g.restore(); } }
function selfTest21(){ const out = []; ensureCraft(); S.coins = 9000; Object.assign(S.res, {logs: 40, beams: 30, block: 40, slab: 20, jadeP: 10, ingot: 5}); enterMine();
  for (let i = 0; i < 4; i++) mineUp(); out.push('lv=' + mlv() + ' coins=' + S.coins); hireMiner(); out.push('worker=' + !!S.mine.worker);
  const d0 = S.mine.depth, b0 = S.res.beams; S.mine.worker.next = Date.now() - 1; minerTick(); out.push('dug=' + (S.mine.depth - d0) + ' beamsUsed=' + (b0 - S.res.beams) + ' last=' + S.mine.worker.last);
  S.res.beams = 0; S.mine.grace = 7; S.mine.sup = S.mine.depth - SUP_HOLD - 7; S.mine.worker.next = Date.now() - 1; const d1 = S.mine.depth; minerTick(); out.push('noBeams dug=' + (S.mine.depth - d1) + ' stop=' + S.mine.worker.stop);
  S.res.beams = 3; minerTick(); out.push('resumed stop=' + S.mine.worker.stop + ' dug=' + (S.mine.depth - d1));
  const q = new URLSearchParams(location.search); if (q.get('lv')){ S.mine.lv = +q.get('lv'); S.mine.sup = S.mine.depth; S.mine.face = newFace(); renderMine(); mineHud(); sheet(); $('toast').style.display = 'none'; } if (q.get('sheet')) mineUpSheet();
  document.title = out.join(' | '); }
(function(){ const _nd = newDay; newDay = function(){ const r = _nd.apply(this, arguments); const w = S.mine && S.mine.worker; if (w){ if (S.coins >= MINER.wage){ S.coins -= MINER.wage; } else { S.mine.worker = null; toast(L('Шахтар пішов: нема чим платити.'), 3200); S.log.push(L('День {0}: шахтар пішов без платні.', S.day)); } } return r; }; })();
