// ===== Walk-in town view: the hero walks the streets, townsfolk talk, buildings open bank/market/wagons =====
const CITY_FN = {brid: [cityBrid, 24, 18], yar: [cityBrid, 24, 18], lazur: [cityLazur, 24, 18], han: [cityHan, 24, 18], camp: [(c) => cityVillage(c, 'camp'), 14, 12], farm: [(c) => cityVillage(c, 'farm'), 14, 12]};
const CWALK = v => v === T.GRASS || v === T.ROAD || v === T.PAVE || v === T.SAND || v === T.YARD;
let CV = null;
const cIso = (x, y, z = 0) => [CV.tx + (x - y) * 80 * CV.S, CV.ty + ((x + y) * 40 - z) * CV.S];
function buildCity(k){
  const [fn, W, D] = CITY_FN[k]; const S = 0.6; const cw = Math.round((W + D) * 80 * S + 160), ch = Math.round((W + D) * 40 * S + 520);
  const base = document.createElement('canvas'); base.width = cw; base.height = ch; const bc = base.getContext('2d');
  const isoSave = {...ISO}, gPrev = g; CITY_SPLIT = true; CITY_SCALE = S; try { fn(bc); } finally { CITY_SPLIT = false; CITY_SCALE = 0; }
  const Lc = CITY_LAST; const spr = [];
  for (const o of Lc.spr){ const b = o.spr === 'b'; const cx = b ? o.gx + 1 : o.x, cy = b ? o.gy + 1 : o.y; const ax = (cx - cy) * 80, ay = (cx + cy) * 40;
    const w = (b ? 470 : 170) * S, h = (b ? 500 : 210) * S, fy = b ? 0.78 : 0.88; const cv = document.createElement('canvas'); cv.width = Math.ceil(w); cv.height = Math.ceil(h); const c = cv.getContext('2d');
    c.setTransform(S, 0, 0, S, w / 2 - ax * S, h * fy - ay * S); setCtx(c); ISO.HW = 80; ISO.HH = 40; ISO.OX = 0; ISO.OY = 0; try { o.f(); } catch (e){ console.log('spr ' + e.message); }
    spr.push({cv, x: Lc.tx + ax * S - w / 2, y: Lc.ty + ay * S - h * fy, d: b ? o.gx + o.gy + 1.9 : o.x + o.y, kind: o.kind, b, w, h}); }
  Object.assign(ISO, isoSave); setCtx(gPrev);
  const t = Lc.t; let start = null; for (let x = 0; x < W; x++) for (let y = 0; y < D; y++) if ((t[x][y] === T.ROAD || t[x][y] === T.PAVE) && (!start || Math.hypot(x - W / 2, y - D / 2) < Math.hypot(start[0] - W / 2, start[1] - D / 2))) start = [x, y];
  CV = {k, base, spr, t, W, D, tx: Lc.tx, ty: Lc.ty, S, cam: [0, 0], hero: {x: start[0] + 0.5, y: start[1] + 0.5, path: [], face: 1}, npcs: [], last: 0, say: null};
  seed(k.length * 97 + 5); const lines = WTALK[TOWNS[k].kind].concat(WTALK.any); const cells = []; for (let x = 0; x < W; x++) for (let y = 0; y < D; y++) if (t[x][y] === T.ROAD || t[x][y] === T.PAVE) cells.push([x, y]);
  const n = W > 20 ? 12 : 6; for (let i = 0; i < n; i++){ const [x, y] = pick(cells); CV.npcs.push({x: x + 0.5, y: y + 0.5, tx: x + 0.5, ty: y + 0.5, wait: R(0, 2), cloth: pick(['#c94a3a', '#3a7aa8', '#5a8a3a', '#d8a030', '#8a5a9a', '#6a4a3a', '#e0d0b0']), skin: pick(['#f0c8a0', '#e0b088', '#c89068']), hat: pick([0, 0, 1, 2]), line: lines[i % lines.length], ph: R(0, 6), face: 1, say: 0}); }
}
function cityWalk(x, y){ return x >= 0 && y >= 0 && x < CV.W && y < CV.D && CWALK(CV.t[x][y]); }
function cityPath(fx, fy, gx, gy){ if (!cityWalk(gx, gy)) return null; const key = (x, y) => x * 100 + y, prev = new Map([[key(fx, fy), null]]), q = [[fx, fy]];
  while (q.length){ const [x, y] = q.shift(); if (x === gx && y === gy){ const out = []; let c = key(x, y); while (c !== null){ out.unshift([Math.floor(c / 100) + 0.5, c % 100 + 0.5]); c = prev.get(c); } return out.slice(1); }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]){ const nx = x + dx, ny = y + dy, kk = key(nx, ny); if (!prev.has(kk) && cityWalk(nx, ny)){ prev.set(kk, key(x, y)); q.push([nx, ny]); } } } return null; }
function enterCity(k){ if (!heroIn(k)) return; sheet(); buildCity(k); show('cityv'); $('cityv').style.display = 'block'; cityResize(); const [hx, hy] = cIso(CV.hero.x, CV.hero.y); CV.cam = [hx - $('cityc').width / 2, hy - $('cityc').height * 0.6]; cityClamp();
  $('chud').innerHTML = `<span class="pill">🏙 ${L(TOWNS[k].name)}</span><span class="pill">🪙 ${S.coins}</span>`; toast(L('Тапай по вулиці, щоб іти, по людях, щоб поговорити, по будинках, щоб зайти.'), 3600); requestAnimationFrame(cityLoop); }
function cityResize(){ const c = $('cityc'), d = Math.min(2, devicePixelRatio || 1); c.width = Math.round(innerWidth * d); c.height = Math.round(innerHeight * d); CV.dpr = d; }
function cityClamp(){ const c = $('cityc'), b = CV.base; CV.cam[0] = b.width <= c.width ? (b.width - c.width) / 2 : Math.max(0, Math.min(b.width - c.width, CV.cam[0])); const bot = Math.min(b.height, CV.ty + ((CV.W + CV.D) * 40 + 30) * CV.S + 60); CV.cam[1] = bot <= c.height ? (bot - c.height) / 2 : Math.max(0, Math.min(bot - c.height, CV.cam[1])); }
function folk(c, x, y, p, now, walk, sc){ const ph = now / 140 + p.ph, sw = walk ? Math.sin(ph) * 3 : 0; c.save(); c.translate(x, y); c.scale(sc * p.face, sc); ell(0, 1, 7, 2.6, 'rgba(30,14,6,.35)');
  line([-2, -8], [-2 + sw, 0], OL, 3); line([2, -8], [2 - sw, 0], OL, 3); poly([[-5, -18], [5, -18], [6, -7], [-6, -7]], p.cloth, 1.6); line([-5, -16], [-7 - sw * 0.6, -9], OL, 2.2); line([5, -16], [7 + sw * 0.6, -9], OL, 2.2);
  ell(0.5, -23, 5, 5, p.skin, 1.6); ell(2.5, -23.5, 0.9, 0.9, OL); if (p.hat === 1) poly([[-8, -25], [8, -25], [0, -32]], '#d8b870', 1.4); else if (p.hat === 2) poly([[-5, -27], [5, -27], [5, -30], [-5, -30]], '#4a3a2a', 1.4); c.restore(); }
let cityHeroSpr = null;
function cityLoop(now){ if (mode !== 'cityv' || !CV) return; const dt = Math.min(0.1, (now - (CV.last || now)) / 1000); CV.last = now; const c = $('cityc').getContext('2d'); const prevG = g; setCtx(c);
  c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#a8b878'; c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.drawImage(CV.base, -CV.cam[0], -CV.cam[1]);
  // move hero
  const h = CV.hero; if (h.path.length){ const [tx, ty] = h.path[0]; const dx = tx - h.x, dy = ty - h.y, d = Math.hypot(dx, dy), st = 2.6 * dt; if ((dx - dy) !== 0) h.face = (dx - dy) > 0 ? 1 : -1; if (d <= st){ h.x = tx; h.y = ty; h.path.shift(); } else { h.x += dx / d * st; h.y += dy / d * st; } }
  for (const p of CV.npcs){ if (p.say > Date.now()) continue; if (p.wait > 0){ p.wait -= dt; continue; } const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy), st = 0.9 * dt;
    if (d <= st){ p.x = p.tx; p.y = p.ty; const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => { const nx = Math.floor(p.x) + a, ny = Math.floor(p.y) + b; return cityWalk(nx, ny) && CV.t[nx][ny] !== T.GRASS; }); if (opts.length && rnd() < 0.85){ const [a, b] = pick(opts); p.tx = p.x + a; p.ty = p.y + b; } else p.wait = R(1, 3); }
    else { p.x += dx / d * st; p.y += dy / d * st; if (dx - dy) p.face = dx - dy > 0 ? 1 : -1; } }
  const items = CV.spr.map(s => ({d: s.d, f: () => c.drawImage(s.cv, s.x - CV.cam[0], s.y - CV.cam[1])}));
  const T0 = Date.now();
  for (const p of CV.npcs){ const [sx, sy] = cIso(p.x, p.y); items.push({d: p.x + p.y - 0.4, f: () => { const walk = p.wait <= 0 && p.say <= T0; folk(c, sx - CV.cam[0], sy - CV.cam[1], p, now, walk, 1.6); if (p.say <= T0){ const bx = sx - CV.cam[0], by = sy - CV.cam[1] - 70 + Math.sin(now / 300 + p.ph) * 2; c.beginPath(); c.roundRect(bx - 14, by, 28, 18, 7); c.fillStyle = '#fff6e0'; c.fill(); c.lineWidth = 2; c.strokeStyle = OL; c.stroke(); c.fillStyle = OL; for (const dx of [-6, 0, 6]){ c.beginPath(); c.arc(bx + dx, by + 9, 2, 0, 6.283); c.fill(); } } }}); }
  if (!cityHeroSpr || cityHeroSpr.k !== S.hero) cityHeroSpr = {k: S.hero, s: heroSprite(S.hero, 0.36)};
  { const [sx, sy] = cIso(h.x, h.y); const hs = cityHeroSpr.s, bob = h.path.length ? Math.abs(Math.sin(now / 150)) * 4 : 0; items.push({d: h.x + h.y - 0.4, f: () => { const x = sx - CV.cam[0], y = sy - CV.cam[1]; ell(x, y + 2, 24, 8, 'rgba(30,14,6,.4)'); c.save(); c.translate(x, y - bob); c.scale(h.face, 1); c.drawImage(hs.cv, -hs.ox, -hs.oy); c.restore(); }}); }
  items.sort((a, b) => a.d - b.d).forEach(it => it.f());
  for (const p of CV.npcs) if (p.say > T0){ const [sx, sy] = cIso(p.x, p.y); wnBubble(c, sx - CV.cam[0], sy - CV.cam[1] - 58, L(p.line)); }
  if (CV.tgt && h.path.length){ const [sx, sy] = cIso(CV.tgt[0], CV.tgt[1]); ell(sx - CV.cam[0], sy - CV.cam[1], 22, 11, null, 3, '#7be08f'); }
  setCtx(prevG); requestAnimationFrame(cityLoop); }
function cityTap(px, py){ const bx = px + CV.cam[0], by = py + CV.cam[1];
  let best = null, bd = 60; for (const p of CV.npcs){ const [sx, sy] = cIso(p.x, p.y); const d = Math.hypot(bx - sx, by - (sy - 28)); if (d < bd){ bd = d; best = p; } }
  if (best){ for (const p of CV.npcs) p.say = 0; best.say = Date.now() + 4500; const [sx] = cIso(best.x, best.y), [hx] = cIso(CV.hero.x, CV.hero.y); best.face = hx > sx ? 1 : -1; return; }
  const hit = CV.spr.filter(s => s.b && bx > s.x + s.w * 0.2 && bx < s.x + s.w * 0.8 && by > s.y + s.h * 0.18 && by < s.y + s.h * 0.82).sort((a, b) => b.d - a.d)[0];
  // ground first if the tap lands on a walkable cell in front of the building
  const wx = (bx - CV.tx) / CV.S, wy = (by - CV.ty) / CV.S; const gx = Math.floor((wx / 80 + wy / 40) / 2), gy = Math.floor((wy / 40 - wx / 80) / 2);
  if (hit && !(cityWalk(gx, gy) && gx + gy > hit.d)) return cityBuilding(hit.kind);
  const path = cityPath(Math.floor(CV.hero.x), Math.floor(CV.hero.y), gx, gy); if (path){ CV.hero.path = path; CV.tgt = [gx + 0.5, gy + 0.5]; } }
function cityBuilding(kind){ const k = CV.k, t = TOWNS[k];
  if (kind === 'mBank') return t.bank ? bankSheet(k) : toast(L('Тут банку немає.'));
  if (kind === 'mMerchant' || kind === 'mStalls') return townMarket(k);
  if (kind === 'mPortWarehouse') return wagonSheet(k);
  if (kind === 'mTavern'){ const ls = WTALK[t.kind].concat(WTALK.any); return toast('🍺 ' + L('Корчма') + ': ' + qq(L(pick(ls))), 4200); }
  if (kind === 'mPagoda') return toast(L('Палата Хань. Варта нікого не пускає.'), 3000);
  toast(L('Тут живуть містяни.'), 2000); }
(function(){ const c = $('cityc'); let st = null;
  c.addEventListener('pointerdown', e => { st = {x: e.clientX, y: e.clientY, cam: CV ? [...CV.cam] : [0, 0], moved: false}; c.setPointerCapture(e.pointerId); });
  c.addEventListener('pointermove', e => { if (!st || !CV) return; const dx = e.clientX - st.x, dy = e.clientY - st.y; if (Math.hypot(dx, dy) > 12) st.moved = true; if (st.moved){ CV.cam = [st.cam[0] - dx * CV.dpr, st.cam[1] - dy * CV.dpr]; cityClamp(); } });
  c.addEventListener('pointerup', e => { if (st && !st.moved && CV) cityTap(e.clientX * CV.dpr, e.clientY * CV.dpr); st = null; });
  addEventListener('resize', () => { if (mode === 'cityv' && CV){ cityResize(); cityClamp(); } });
  $('cback').onclick = () => { CV = null; enterWorld(); };
})();
function selfTest19(k = 'brid'){ const out = []; S.trip = {to: k, t0: Date.now(), dur: 1, state: 'in'}; const t0 = performance.now(); enterCity(k); out.push('mode=' + mode + ' build=' + Math.round(performance.now() - t0) + 'ms spr=' + CV.spr.length + ' npcs=' + CV.npcs.length + ' base=' + CV.base.width + 'x' + CV.base.height);
  const h = CV.hero; const tgt = [Math.floor(h.x) - 3, Math.floor(h.y)]; let tg = null; for (let r = 1; r < 8 && !tg; r++) for (const [a, b] of [[-r, 0], [0, -r], [-r, -r]]) if (!tg && cityWalk(Math.floor(h.x) + a, Math.floor(h.y) + b) && cityPath(Math.floor(h.x), Math.floor(h.y), Math.floor(h.x) + a, Math.floor(h.y) + b)) tg = [Math.floor(h.x) + a, Math.floor(h.y) + b];
  const [sx, sy] = cIso(tg[0] + 0.5, tg[1] + 0.5); cityTap(sx - CV.cam[0], sy - CV.cam[1]); out.push('path=' + h.path.length);
  const p = CV.npcs[0]; const [nx, ny] = cIso(p.x, p.y); cityTap(nx - CV.cam[0], ny - 28 - CV.cam[1]); out.push('talk=' + (p.say > Date.now() || CV.npcs.some(n => n.say > Date.now())));
  const bank = CV.spr.find(s => s.kind === 'mBank'); if (bank){ CV.hero.path = []; cityTap(bank.x + bank.w / 2 - CV.cam[0], bank.y + bank.h * 0.45 - CV.cam[1]); out.push('bankSheet=' + ($('sheet').style.display === 'block' && /🏦|%/.test($('sheet').innerHTML))); sheet(); }
  const blocked = CV.npcs.every(n => cityWalk(Math.floor(n.x), Math.floor(n.y))); out.push('npcsOnWalkable=' + blocked);
  setTimeout(() => { out.push('heroMoved=' + (Math.hypot(CV.hero.x - (tg[0] + 0.5), CV.hero.y - (tg[1] + 0.5)) < 3)); const q = new URLSearchParams(location.search); if (q.get('say')){ const [hx, hy] = [CV.hero.x, CV.hero.y]; const n = CV.npcs.slice().sort((a, b) => Math.hypot(a.x - hx, a.y - hy) - Math.hypot(b.x - hx, b.y - hy))[0]; n.say = Date.now() + 1e7; const [sx, sy] = cIso(CV.hero.x, CV.hero.y); CV.cam = [sx - $('cityc').width / 2, sy - $('cityc').height * 0.55]; cityClamp(); $('toast').style.display = 'none'; } document.title = out.join(' | '); }, 2500); }
