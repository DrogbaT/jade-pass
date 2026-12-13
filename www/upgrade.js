// ===== Рівні будівель: дерево → велика з дерева → камінь → мармур → нефрит =====
// Кожен рівень коштує монети + видобуте, збільшує модель і ставить її на фундамент з нового матеріалу.
const LV_NAMES = ['', "Дерев'яна", "Велика дерев'яна", "Кам'яна", 'Мармурова', 'Нефритова'];
const LV_MAX = 5;
const LV_MUL = [1, 1, 1.35, 1.7, 2.1, 2.6];      // швидкість виробництва / місткість / полив
const LV_SCALE = [1, 1, 1.12, 1.15, 1.18, 1.2];  // візуальний розмір
const LV_PLINTH = [0, 0, 0, 9, 11, 13];          // висота фундаменту, px
// ціна переходу на рівень lv (монети як частка базової ціни + ресурси)
const LV_COST = {
  2: {c: 1.0, res: {logs: 10, beams: 4}},
  3: {c: 2.0, res: {block: 14, beams: 6}},
  4: {c: 3.5, res: {slab: 10, block: 12}},
  5: {c: 6.0, res: {jadeP: 8, ingot: 4, slab: 6}},
};
const baseCost = (b) => ((SHOP[b.shop || b.kind] || {}).cost) || 100;
const lvOf = (b) => (b && b.lv) || 1;
const lvMul = (b) => LV_MUL[lvOf(b)];
function lvPrice(b){ const nx = lvOf(b) + 1; const c = LV_COST[nx]; if (!c) return null; return {coins: Math.round(baseCost(b) * c.c * ((window.MOD && MOD().upcost) || 1) / 10) * 10, res: c.res}; }
function canPay(p){ return S.coins >= p.coins && Object.entries(p.res).every(([k, v]) => S.res[k] >= v); }
// житло: кожен рівень вище першого дає +3% до всієї роботи (люди живуть краще)
const homeBonus = () => 1 + S.b.reduce((a, b) => a + (SHOP[b.shop || b.kind] ? 0 : (lvOf(b) - 1) * 0.03), 0);

function upgradeB(id){
  const b = S.b.find(o => o.id === id); const p = lvPrice(b); if (!p) return;
  if (!canPay(p)){ toast(L('Не вистачає ресурсів')); return; }
  S.coins -= p.coins; for (const [k, v] of Object.entries(p.res)) S.res[k] -= v; b.lv = lvOf(b) + 1;
  S.log.push(L('День {0}: {1} → {2}.', S.day, BKIND[b.kind].name, L(LV_NAMES[b.lv]).toLowerCase()));
  syncBuildings(); rerender(); hud(); save(); sheet(); const [tx, ty] = topOf(b); fx.push({x: tx, y: ty, t: 0, s: '⬆ ' + L('Рівень {0}', b.lv), c: '#7be08f'}); for (let i = 0; i < 18; i++) fx.push({chip: true, x: tx, y: ty + 60, vx: (Math.random() - 0.5) * 9, vy: -Math.random() * 9, t: 0, c: ['#f3c86a', '#fff2c0', (LV_COL[b.lv] || {top: '#c8a070'}).top][i % 3]});
  toast(L('{0}: рівень {1}', BKIND[b.kind].name, b.lv));
}
// блок у меню будівлі
function lvBlock(b){
  const lv = lvOf(b); const p = lvPrice(b); const it = SHOP[b.shop || b.kind];
  const eff = it && it.out ? L('швидкість ×{0}', LV_MUL[lv].toFixed(2).replace(/0$/, '')) + ' · ' + L('запас {0}', ST_CAP[lv]) : b.kind === 'hauler' ? L('раз на {0} с', HAUL_T[lv]) : it && it.cap ? L('місткість +{0}', Math.round(it.cap * LV_MUL[lv])) : it && it.boost ? L('полив +{0}%', Math.round(it.boost * LV_MUL[lv] * 100)) : L('+{0}% до всієї роботи', (lv - 1) * 3);
  let h = `<div class="lvbox"><div class="lvrow"><span class="lvst">${'★'.repeat(lv)}${'☆'.repeat(LV_MAX - lv)}</span><b>${L(LV_NAMES[lv])}</b><small>${eff}</small></div>`;
  if (p){ const nx = lv + 1; const items = [`<span class="${S.coins >= p.coins ? '' : 'no'}">🪙 ${p.coins}</span>`, ...Object.entries(p.res).map(([k, v]) => `<span class="${S.res[k] >= v ? '' : 'no'}">${RES[k].i} ${Math.min(S.res[k], v)}/${v}</span>`)].join('');
    const neff = it && it.out ? L('швидкість ×{0}', LV_MUL[nx].toFixed(2).replace(/0$/, '')) + ' · ' + L('запас {0}', ST_CAP[nx]) : b.kind === 'hauler' ? L('раз на {0} с', HAUL_T[nx]) : it && it.cap ? L('місткість +{0}', Math.round(it.cap * LV_MUL[nx])) : it && it.boost ? L('полив +{0}%', Math.round(it.boost * LV_MUL[nx] * 100)) : L('+{0}% до всієї роботи', (nx - 1) * 3);
    h += `<p class="hint">${L('Далі')}: <b>${L(LV_NAMES[nx])}</b> · ${neff}</p><div class="lvcost">${items}</div><button onclick="upgradeB('${b.id}')" ${canPay(p) ? '' : 'disabled'}>⬆ ${L('Покращити')}</button>`; }
  else h += `<p class="hint">${L('Максимальний рівень')}</p>`;
  return h + '</div>';
}

// ---- вигляд рівнів ----
const LV_COL = {
  3: {top: '#a8a196', side: '#8a8378', line: '#6a645a'},   // камінь
  4: {top: '#ece6dc', side: '#cfc7ba', line: '#9aa3b0'},   // мармур
  5: {top: '#3fa77a', side: '#2c7d5a', line: '#d9b048'},   // нефрит + золото
};
function plinth(b, lv, z){
  const c = LV_COL[lv], h = LV_PLINTH[lv], m = 0.06; const x = b.x + m, y = b.y + m, w = b.fw - 2 * m, d = b.fd - 2 * m;
  const bx = box(x, y, z, w, d, h, c.side, {t: c.top, l: shade(c.side, 1.05), r: shade(c.side, 0.8), lw: 2.2});
  if (lv === 3){ bricks(bx.mL, 2, Math.max(3, Math.round(w * 5)), c.line, 1.2); bricks(bx.mR, 2, Math.max(3, Math.round(d * 5)), c.line, 1.2);
    seed(b.x * 31 + b.y * 7); for (let i = 0; i < 6; i++){ const p = bx.mT(R(0.1, 0.9), R(0.1, 0.9)); ell(p[0], p[1], R(5, 9), R(2, 4), shade(c.top, R(0.9, 1.06))); } }
  if (lv === 4){ seed(b.x * 13 + b.y * 17); for (const mm of [bx.mL, bx.mR, bx.mT]) for (let i = 0; i < 3; i++){ g.beginPath(); let u = R(0, 1), v = R(0, 1); const p0 = mm(u, v); g.moveTo(...p0); for (let k = 0; k < 4; k++){ u = Math.min(1, Math.max(0, u + R(-0.25, 0.25))); v = Math.min(1, Math.max(0, v + R(-0.3, 0.3))); g.lineTo(...mm(u, v)); } g.strokeStyle = 'rgba(120,135,160,.55)'; g.lineWidth = 1.3; g.stroke(); }
    line(bx.mL(0, 0.82), bx.mL(1, 0.82), '#fff8ea', 1.5); line(bx.mR(0, 0.82), bx.mR(1, 0.82), '#e8e0d2', 1.5); }
  if (lv === 5){ for (const mm of [bx.mL, bx.mR]){ line(mm(0, 0.12), mm(1, 0.12), c.line, 2.2); line(mm(0, 0.86), mm(1, 0.86), c.line, 2.2); for (let k = 1; k < 4; k++){ const p = mm(k / 4, 0.5); ell(p[0], p[1], 3.2, 2.6, '#f3d77a', 1.2, '#8a6a20'); } }
    const s = bx.mT(0.5, 0.5); g.save(); g.globalAlpha = 0.18; ell(s[0], s[1], 40, 18, '#9af0c8'); g.restore(); }
  return bx;
}
// маленькі прикраси перед будівлею для мармуру й нефриту
function lvTrim(b, lv, z){
  const corners = [[b.x + 0.12, b.y + b.fd - 0.12], [b.x + b.fw - 0.12, b.y + b.fd - 0.12], [b.x + b.fw - 0.12, b.y + 0.12]];
  for (const [x, y] of corners){
    if (lv === 4){ box(x - 0.07, y - 0.07, z, 0.14, 0.14, 4, '#d8d0c2', {lw: 1.6}); box(x - 0.045, y - 0.045, z + 4, 0.09, 0.09, 22, '#efe9df', {lw: 1.6}); box(x - 0.07, y - 0.07, z + 26, 0.14, 0.14, 4, '#d8d0c2', {lw: 1.6}); }
    if (lv === 5){ box(x - 0.035, y - 0.035, z, 0.07, 0.07, 3, '#d9b048', {lw: 1.3}); box(x - 0.022, y - 0.022, z + 3, 0.044, 0.044, 17, '#3a2a1a', {lw: 1.3}); const p = P(x, y, z + 24); g.save(); g.globalAlpha = 0.22; ell(p[0], p[1], 12, 12, '#a8ffd8'); g.restore(); ell(p[0], p[1], 4.5, 5.5, '#7ae8b0', 1.4); ell(p[0] - 1.2, p[1] - 1.5, 1.6, 2, '#e0fff0'); line([p[0] - 5, p[1] - 6], [p[0] + 5, p[1] - 6], '#d9b048', 2.4); }
  }
}
function drawLv(b){
  const lv = lvOf(b), kind = BKIND[b.kind]; if (kind.lvDraw){ kind.draw(b.x, b.y, lv); return; } if (lv < 2){ kind.draw(b.x, b.y); return; }
  const z0 = cellLevel(b.x + 0.01, b.y + 0.01) * LV, ph = LV_PLINTH[lv];
  if (lv >= 3) plinth(b, lv, z0);
  const [cx, cy] = P(b.x + b.fw / 2, b.y + b.fd / 2, z0 + ph); const k = LV_SCALE[lv];
  g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-cx, -cy); const oz = Z; Z = (x, y) => oz(x, y) + ph;
  try { if (lv >= 3) drawTinted(b, kind, lv, z0); else kind.draw(b.x, b.y); } finally { Z = oz; g.restore(); }
  if (lv >= 4) lvTrim(b, lv, z0 + ph);
}

// матеріал рівня: будівлю малюємо окремо й перефарбовуємо (контури й світлотінь лишаються)
const LV_TINT = {
  3: [['saturation', '#808080', 0.88], ['multiply', '#e2d9cb', 1], ['screen', '#4c463e', 0.6]],
  4: [['saturation', '#808080', 0.95], ['screen', '#a8a49c', 0.9], ['multiply', '#fbf6ee', 1]],
  5: [['saturation', '#808080', 1], ['color', '#2a9a6c', 0.9], ['screen', '#1a4434', 0.6]],
};
function drawTinted(b, kind, lv, z0){
  const q = [P(b.x, b.y, z0), P(b.x + b.fw, b.y, z0), P(b.x + b.fw, b.y + b.fd, z0), P(b.x, b.y + b.fd, z0)];
  const wx0 = Math.min(...q.map(p => p[0])) - 90, wx1 = Math.max(...q.map(p => p[0])) + 90, wy0 = Math.min(...q.map(p => p[1])) - 300, wy1 = Math.max(...q.map(p => p[1])) + 40;
  const prev = g, T = prev.getTransform();
  const dx0 = Math.floor(T.a * wx0 + T.e), dy0 = Math.floor(T.d * wy0 + T.f), W = Math.ceil(T.a * (wx1 - wx0)) + 2, H = Math.ceil(T.d * (wy1 - wy0)) + 2;
  if (W <= 0 || H <= 0 || W > 4000 || H > 4000){ kind.draw(b.x, b.y); return; }
  const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const c = oc.getContext('2d');
  c.setTransform(T.a, T.b, T.c, T.d, T.e - dx0, T.f - dy0); setCtx(c);
  try { kind.draw(b.x, b.y); } finally { setCtx(prev); }
  const mk = document.createElement('canvas'); mk.width = W; mk.height = H; mk.getContext('2d').drawImage(oc, 0, 0);
  c.setTransform(1, 0, 0, 1, 0, 0);
  for (const [op, col, a] of LV_TINT[lv]){ c.globalCompositeOperation = op; c.globalAlpha = a; c.fillStyle = col; c.fillRect(0, 0, W, H); }
  c.globalAlpha = 1; c.globalCompositeOperation = 'destination-in'; c.drawImage(mk, 0, 0);
  prev.save(); prev.setTransform(1, 0, 0, 1, 0, 0); prev.drawImage(oc, dx0, dy0); prev.restore();
}
