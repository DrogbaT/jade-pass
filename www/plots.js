// ===== Starter plots: each has its own relief, palette, water, props and build grid =====
const MATS = {
  sand:  {top: '#d6a362', l: '#b96d3c', r: '#7e4029', strata: '#6a3420'},
  waste: {top: '#d9ae6e', l: '#bc723f', r: '#80442a', strata: '#6a3420'},
  river: {top: '#9a6c48', l: '#8a5636', r: '#5e3424', strata: '#4a2618'},
  rock:  {top: '#a5806a', l: '#a3644a', r: '#6e3c30', strata: '#5a2e24'},
  stony: {top: '#b8a088', l: '#9a7a62', r: '#6a5040', strata: '#4a3628'},
  scree: {top: '#c4ac8e', l: '#a08268', r: '#6e5644', strata: '#4a3a2c'},
  grass: {top: '#8fa255', l: '#9a6a44', r: '#6a4430', strata: '#4a3020'},
  grass2:{top: '#a4ad5e', l: '#a8744a', r: '#744a32', strata: '#4a3020'},
  marble:{top: '#e4e1da', l: '#c9c6c0', r: '#9c9a96', strata: '#8a8a90'},
  marble2:{top: '#d8d4cc', l: '#bdb9b2', r: '#8e8b86', strata: '#7a7a80'},
  gravel:{top: '#b49272', l: '#94704e', r: '#664a34', strata: '#4a3424'},
  beach: {top: '#cdb48a', l: '#a88a62', r: '#7a5e40', strata: '#5a4430'},
  water: {top: '#4a86a0', l: '#8a6a4a', r: '#5e4430', strata: '#4a3020'},
};

// ---- extra props ----
function bigBoulder(x, y, s = 1, col = '#a8a090'){ // a big, grounded rock: wide base, faceted, scree around
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  ell(bx + 10, by + 6, 70 * s, 24 * s, 'rgba(40,25,15,.35)');
  const pts = [[bx - 62 * s, by + 6], [bx - 54 * s, by - 34 * s], [bx - 22 * s, by - 72 * s], [bx + 16 * s, by - 78 * s], [bx + 50 * s, by - 46 * s], [bx + 64 * s, by - 4 * s], [bx + 40 * s, by + 18 * s], [bx - 20 * s, by + 20 * s]];
  poly(pts, col, 2.6);
  poly([[bx + 4 * s, by - 76 * s], [bx + 16 * s, by - 78 * s], [bx + 50 * s, by - 46 * s], [bx + 64 * s, by - 4 * s], [bx + 40 * s, by + 18 * s], [bx + 6 * s, by + 19 * s], [bx + 10 * s, by - 30 * s]], shade(col, 0.72), 0);
  poly([[bx - 50 * s, by - 32 * s], [bx - 22 * s, by - 70 * s], [bx - 2 * s, by - 64 * s], [bx - 16 * s, by - 30 * s]], shade(col, 1.22), 0);
  line([bx - 16 * s, by - 30 * s], [bx + 10 * s, by - 30 * s], shade(col, 0.55), 1.6); line([bx + 10 * s, by - 30 * s], [bx + 6 * s, by + 19 * s], shade(col, 0.55), 1.6);
  poly(pts, null, 2.6);
  seed(Math.floor(x * 31 + y)); for (let k = 0; k < 6; k++){ const a = R(0.1, Math.PI - 0.1); const px = bx + Math.cos(a) * 70 * s, py = by + Math.sin(a) * 20 * s + 6; poly(irrTri(px, py, R(4, 8)), shade(col, R(0.8, 1.1)), 1.4); }
}
function juniper(x, y, s = 1){ // low round evergreen shrub (not a forest pine)
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  ell(bx + 6, by + 3, 26 * s, 9 * s, 'rgba(30,25,10,.32)');
  line([bx, by], [bx, by - 10 * s], '#4a2e1a', 4 * s);
  const tiers = [[0, 22, '#4e6e32'], [-12, 18, '#5e8038'], [-22, 12, '#6e9040']];
  for (const [dy, r, c] of tiers){ blob(bx, by - 14 * s + dy * s, r * s, 9, 0.22, 0.75); g.fillStyle = c; g.fill(); g.lineWidth = 2; g.strokeStyle = OL; g.stroke(); }
  blob(bx - 6 * s, by - 34 * s, 6 * s, 7, 0.3, 0.7); g.fillStyle = '#9ab858'; g.fill();
}
function grassTuft(x, y, s = 1, col = '#7a8a3a'){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  for (let k = 0; k < 7; k++){ const a = -Math.PI / 2 + R(-0.7, 0.7); line([bx + R(-3, 3), by], [bx + Math.cos(a) * 14 * s, by + Math.sin(a) * 14 * s], k % 2 ? col : shade(col, 1.3), 2); }
}
function flowers(x, y){ const z = Z(x, y); const [bx, by] = P(x, y, z); for (let k = 0; k < 5; k++){ const fx = bx + R(-12, 12), fy = by + R(-5, 5); line([fx, fy], [fx, fy - 8], '#5a7a2a', 1.4); ell(fx, fy - 9, 2.4, 2.4, pick(['#f0d040', '#e88a4a', '#f4f0e0'])); } }
function pond(x, y, rx, ry){ const [px, py] = P(x, y, Z(x, y)); g.save(); g.translate(px, py); blob(0, 0, rx, 12, 0.15, ry / rx); g.fillStyle = '#6a8a4a'; g.fill(); blob(0, -2, rx * 0.86, 12, 0.12, ry / rx); g.fillStyle = '#3f86a0'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#24485a'; g.stroke(); blob(-rx * 0.25, -ry * 0.25, rx * 0.4, 9, 0.2, 0.35); g.fillStyle = 'rgba(255,210,160,.35)'; g.fill(); g.restore(); }
function marbleBlock(x, y, w, d, h, z0){ const z = z0 ?? Z(x + w / 2, y + d / 2); ell(...P(x + w / 2 + 0.06, y + d / 2 + 0.06, z), (w + d) * 70, (w + d) * 24, 'rgba(40,40,50,.28)');
  const b = box(x, y, z, w, d, h, '#e6e3dc', {l: '#d4d0c8', r: '#a8a5a0', t: '#f2f0ea', lw: 2}); seed(Math.floor(x * 50 + y * 7));
  for (const m of [b.mL, b.mR]){ let u = R(0, 0.3), v = R(0.2, 0.8); g.beginPath(); g.moveTo(...m(u, v)); for (let k = 0; k < 4; k++){ u += R(0.15, 0.3); v += R(-0.15, 0.15); g.lineTo(...m(Math.min(u, 1), v)); } g.lineWidth = 1.3; g.strokeStyle = 'rgba(90,96,110,.6)'; g.stroke(); }
  line(b.mL(0.02, 0.98), b.mL(0.98, 0.98), 'rgba(255,255,255,.7)', 1.4); }
function derrick(x, y){ // timber quarry crane: mast, boom, rope with hanging block
  const z = Z(x, y); ell(...P(x + 0.1, y + 0.1, z), 50, 18, 'rgba(40,20,10,.3)');
  box(x - 0.12, y - 0.12, z, 0.24, 0.24, 10, '#7a5232', {t: '#9a6c44', lw: 2});
  poleZ(x, y, z + 10, 150, 0.07, '#6a4428');
  for (const [dx, dy] of [[0.5, 0], [0, 0.5]]) oline(P(x, y, z + 150), P(x + dx, y + dy, z), '#4a3020', 1, 0.6);
  const tip = P(x + 1.1, y + 0.5, z + 120); const foot = P(x, y, z + 40); oline(foot, tip, '#7a5232', 5, 1.6); oline(P(x, y, z + 158), tip, '#3a2a1a', 1, 0.6);
  line(tip, [tip[0], tip[1] + 70], '#2a1a10', 1.6); box(x + 1.05, y + 0.45, z + 120 * 0 + 46, 0.12, 0.12, 0, '#000', {lw: 0});
  const [hx, hy] = [tip[0], tip[1] + 70]; poly([[hx - 16, hy], [hx + 16, hy], [hx + 18, hy + 24], [hx - 18, hy + 24]], '#e6e3dc', 2); poly([[hx + 4, hy], [hx + 16, hy], [hx + 18, hy + 24], [hx + 6, hy + 24]], '#b4b0aa', 0); poly([[hx - 16, hy], [hx + 16, hy], [hx + 18, hy + 24], [hx - 18, hy + 24]], null, 2);
}
function ramp(x0, y0, x1, y1, zTop, zBot, w = 0.45){ // plank ramp down into a pit (along x)
  const q = [P(x0, y0, zTop), P(x1, y0, zBot), P(x1, y0 + w, zBot), P(x0, y0 + w, zTop)];
  poly([q[3], q[2], [q[2][0], q[2][1] + 8], [q[3][0], q[3][1] + 8]], '#5a3a22', 1.8); poly(q, '#9a6c44', 2); const m = fmap(q[0], q[1], q[3]); planks(m, 9, '#5a3a22', 1.3, 'v');
}
function driftwood(x, y, s = 1){ const z = Z(x, y); const a = P(x - 0.25 * s, y + 0.1, z + 4), b = P(x + 0.25 * s, y - 0.08, z + 4); oline(a, b, '#a8987c', 7 * s, 1.8); line([a[0], a[1] - 2], [b[0], b[1] - 2], '#cfc2a8', 2); line([b[0] - 8, b[1] + 1], [b[0] + 4, b[1] - 12], '#a8987c', 3); }
function goldGlint(x, y){ const [px, py] = P(x, y, Z(x, y)); for (let k = 0; k < 5; k++) ell(px + R(-10, 10), py + R(-4, 4), 1.8, 1.4, '#f4d04a'); g.save(); g.translate(px, py - 4); for (const a of [0, Math.PI / 2]){ g.rotate(a); poly([[0, -6], [1.2, 0], [0, 6], [-1.2, 0]], '#fff4b0', 0); } g.restore(); }
function reeds(x, y){ const z = Z(x, y); const [bx, by] = P(x, y, z); for (let k = 0; k < 8; k++){ const dx = R(-10, 10); const hh = R(16, 30); line([bx + dx, by], [bx + dx + R(-4, 4), by - hh], '#8a7a3a', 2); if (k % 3 === 0) ell(bx + dx, by - hh, 2, 5, '#6a4a2a'); } }
function gemVein(x, y, z, s = 1, col = '#c040e0'){ // crystals on a cliff face
  const [bx, by] = P(x, y, z); glow(bx, by - 8 * s, 40 * s, 'rgba(' + hex2rgb(col).join(',') + ',A)', 0.3);
  for (const [dx, h, a] of [[-6, 16, -0.4], [0, 24, 0], [7, 14, 0.5]]){ const ax = bx + dx * s, tx = ax + Math.sin(a) * h * s, ty = by - Math.cos(a) * h * s; poly([[ax - 3 * s, by], [tx, ty], [ax + 3 * s, by]], col, 1.6); line([ax - 1, by - 2], [tx - 1, ty + 3], shade(col, 1.6), 1.2); }
}
function waterfall(x, y, zTop, zBot){ const a = P(x, y, zTop), b = P(x, y, zBot); const w = 18; poly([[a[0] - w, a[1]], [a[0] + w, a[1] - 6], [b[0] + w + 4, b[1] - 6], [b[0] - w - 4, b[1]]], 'rgba(150,210,230,.85)', 2, '#24485a'); for (let k = 0; k < 6; k++){ const t = R(-0.8, 0.8); line([a[0] + t * w, a[1] - 3], [b[0] + t * w, b[1] - 3], 'rgba(255,255,255,.7)', 1.6); } for (let k = 0; k < 8; k++) ell(b[0] + R(-28, 28), b[1] + R(-6, 4), R(4, 9), R(2, 4), 'rgba(255,255,255,.8)'); }

const autoFixed = () => [{name: 'Шахта', rect: [2.0, PLOT.mine.y - 0.5, 3.0, PLOT.mine.y + 0.5], mine: true}];
const B = (id, kind, x, y) => ({id, kind, x, y});

const PLOTS_ART = {
  // --- Кам'янистий схил: terraces climbing toward the mountains, boulders and scree, poor soil ---
  slope: {
    title: "Кам'янистий схил", sub: 'Перевал · оренда 22/день · бідна, але дешева',
    level: (i, j) => (i <= 4 && j <= 5) ? 3 : (i <= 7 && j <= 7) ? 2 : 1,
    mat: h => h >= ROCK ? MATS.stony : h >= 4 ? MATS.scree : h === 3 ? MATS.stony : h === 2 ? MATS.scree : MATS.gravel,
    mount: {seed: 41, n: 30, amp: [110, 230], wall: 80}, rock: ['#8e7462', '#a88a72', '#9a7e68', '#c8b29a'], skirt: ['#9a7a62', '#6a5040'],
    mine: {y: 3.0}, riverLevel: null, talus: 120, tex: {ripples: false},
    road: [[2.3, 3.0], [3.5, 3.4], [4.6, 4.4], [5.8, 5.6], [7.2, 7.0], [8.6, 8.6]],
    buildings: [B('b1', 'hutSmall', 4.5, 2.5), B('b2', 'storage', 2.5, 5.0)],
    fixed: () => [...autoFixed(), {name: 'Валун', rect: [6.5, 6.5, 7.5, 7.5]}, {name: 'Валун', rect: [6.0, 3.0, 7.0, 4.0]}, {name: 'Валун', rect: [3.0, 7.0, 4.0, 8.0]}],
    props: (add) => {
      add(2.3, 3.0, () => rails(2.05, 3.4, 3.0, 4 * LV));
      add(4.9, 3.9, () => stairs(4.0, 4.5, 4 * LV, 3 * LV, 3, 0.45, 0.4));
      for (const [x, y, sc] of [[7.0, 7.0, 0.9], [6.5, 3.5, 1.0], [3.5, 7.5, 0.85]]) add(x, y, () => bigBoulder(x, y, sc));
      seed(11); for (let k = 0; k < 55; k++){ const x = R(2.2, 9.8), y = R(2.2, 9.8); if (H[Math.floor(x)][Math.floor(y)] >= ROCK) continue; if (BUILDINGS.some(b => x > b.x - 0.2 && x < b.x + b.fw + 0.2 && y > b.y - 0.2 && y < b.y + b.fd + 0.2)) continue; if (x < 3.2 && Math.abs(y - 3) < 0.7) continue; const s = R(0.4, 1.0); add(x, y, rnd() < 0.7 ? () => rock(x, y, s, pick(['#a39a8a', '#9a8a78', '#b0a08a', '#8a7e70'])) : () => grassTuft(x, y, 0.8, '#9a8a4a')); }
      add(8.6, 3.2, () => deadTree(8.6, 3.2, 0.9)); add(3.4, 8.6, () => deadTree(3.4, 8.6, 0.8));
      add(5.6, 7.9, () => crystals(5.6, 7.9, 0.5));
      add(9.0, 8.8, () => signpost(9.0, 8.8, 'ПЕРЕВАЛ →'));
    },
  },
  // --- Сухе русло: a wide meandering dry bed with a thin trickle, gravel bars, gold glints ---
  dryriver: {
    title: 'Сухе русло', sub: 'Перевал · оренда 40/день · золото ×1,5 у мулі',
    level: (i, j) => { const c = 5.6 + 1.6 * Math.sin(i * 0.62 + 0.4); const d = j + 0.5 - c; if (Math.abs(d) < 1.05) return 0; return d < 0 ? 2 : 1; },
    mat: h => h >= ROCK ? MATS.rock : h === 0 ? MATS.river : h === 1 ? MATS.waste : MATS.sand,
    mount: {seed: 77, n: 18, amp: [50, 130], wall: 55}, rock: ['#a8684a', '#c08460', '#b97a55', '#d9ab84'], skirt: ['#b96d3c', '#7e4029'],
    mine: {y: 4.0}, riverLevel: 0, tex: {},
    channel: {lvl: 0, water: true, w: 7, at: t => { const x = 2 + 8 * t; return [x, 5.6 + 1.6 * Math.sin((x - 0.5) * 0.62 + 0.4) + 0.05 * Math.sin(t * 40)]; }},
    road: [[2.3, 4.0], [3.4, 3.6], [5.0, 3.4], [6.5, 3.6]],
    buildings: [B('b1', 'hutSmall', 3.5, 2.5), B('b2', 'tower', 6.0, 2.5)],
    fixed: () => [...autoFixed(), {name: 'Міст', rect: [6.5, 2.0, 7.5, 9.0]}, {name: 'Лоток', rect: [4.5, 5.5, 5.5, 6.5]}],
    props: (add) => {
      add(2.3, 4.0, () => rails(2.05, 3.0, 4.0, 2 * LV)); add(2.9, 4.0, () => oreCart(2.8, 4.0));
      const cAt = x => 5.6 + 1.6 * Math.sin((x - 0.5) * 0.62 + 0.4);
      add(7.0, cAt(7) + 0.2, () => bridgeY(cAt(7) - 1.3, cAt(7) + 1.3, 6.8, LV));
      add(5.0, cAt(5) - 0.3, () => sluice(4.7, cAt(5) - 0.6));
      seed(21); for (let k = 0; k < 26; k++){ const x = R(2.2, 9.8); const y = cAt(x) + R(-0.9, 0.9); if (x > 6.5 && x < 7.5) continue; const r = rnd(); add(x, y, r < 0.35 ? () => goldGlint(x, y) : r < 0.6 ? () => driftwood(x, y, R(0.7, 1.1)) : r < 0.8 ? () => rock(x, y, R(0.35, 0.6), pick(['#b0a690', '#9a9282'])) : () => reeds(x, y)); }
      for (const [x, y] of [[3.2, 7.6], [8.6, 8.4], [9.0, 3.4]]) add(x, y, () => deadTree(x, y, 0.9));
      seed(23); for (let k = 0; k < 18; k++){ const x = R(2.3, 9.7), y = R(2.3, 9.7); if (H[Math.floor(x)][Math.floor(y)] === 0) continue; if (BUILDINGS.some(b => x > b.x - 0.2 && x < b.x + b.fw + 0.2 && y > b.y - 0.2 && y < b.y + b.fd + 0.2)) continue; add(x, y, () => bush(x, y, R(0.7, 1))); }
      add(4.2, 8.6, () => aTent(4.0, 8.5)); add(8.2, 7.3, () => bones(8.2, 7.3)); add(5.0, 9.0, () => wheel(5.0, 9.0));
    },
  },
  // --- Зелений уступ: a high grassy shelf with junipers, a spring pond and jade outcrops ---
  ledge: {
    title: 'Зелений уступ', sub: 'Перевал · оренда 65/день · нефрит ×1,5',
    level: (i, j) => (i <= 7 && j <= 7) ? 3 : (i <= 8 && j <= 8) ? 2 : 1,
    mat: h => h >= ROCK ? MATS.stony : h === 3 ? MATS.grass : h === 2 ? MATS.grass2 : MATS.waste,
    mount: {seed: 5, n: 26, amp: [90, 200], wall: 70}, rock: ['#7e7262', '#968a74', '#8a7e6a', '#b8ad94'], skirt: ['#a8744a', '#744a32'],
    mine: {y: 5.0}, riverLevel: null, tex: {grass: [3, 2]},
    road: [[2.3, 5.0], [3.6, 5.2], [5.2, 5.6], [6.8, 6.6], [8.0, 7.6]],
    buildings: [B('b1', 'hutSmall', 4.0, 3.0), B('b2', 'storage', 5.5, 7.0)],
    fixed: () => [...autoFixed(), {name: 'Ставок', rect: [5.5, 3.0, 7.0, 4.0]}, {name: 'Нефрит', rect: [2.0, 7.0, 3.0, 8.5]}, {name: 'Скеля', rect: [7.0, 4.0, 8.0, 5.0]}, {name: 'Скеля', rect: [4.0, 8.0, 5.0, 9.0]}],
    props: (add) => {
      add(2.3, 5.0, () => rails(2.05, 3.0, 5.0, 3 * LV));
      add(6.2, 3.5, () => pond(6.25, 3.5, 70, 30));
      add(2.4, 7.4, () => crystals(2.45, 7.4, 1.0)); add(2.6, 8.1, () => crystals(2.6, 8.1, 0.7)); add(7.95, 4.95, () => crystals(7.85, 4.9, 0.6));
      seed(31); for (let k = 0; k < 16; k++){ const x = R(2.3, 9.7), y = R(2.3, 9.7); const l = H[Math.floor(x)][Math.floor(y)]; if (l >= ROCK || l < 2) continue; if (x > 5.3 && x < 7.2 && y > 2.8 && y < 4.2) continue; if (BUILDINGS.some(b => x > b.x - 0.25 && x < b.x + b.fw + 0.25 && y > b.y - 0.25 && y < b.y + b.fd + 0.25)) continue; if (x < 3.2 && Math.abs(y - 5) < 0.7) continue; add(x, y, () => juniper(x, y, R(0.7, 1.05))); }
      seed(33); for (let k = 0; k < 50; k++){ const x = R(2.2, 9.8), y = R(2.2, 9.8); const l = H[Math.floor(x)][Math.floor(y)]; if (l >= ROCK || l < 2) continue; add(x, y, rnd() < 0.75 ? () => grassTuft(x, y, R(0.7, 1.1), '#6a8a2a') : () => flowers(x, y)); }
      for (const [x, y, sc] of [[7.5, 4.5, 0.85], [4.5, 8.5, 0.8]]) add(x, y, () => bigBoulder(x, y, sc, '#9a9282'));
      add(8.8, 8.8, () => rock(8.8, 8.8, 0.8)); add(9.2, 7.6, () => bush(9.2, 7.6, 0.9));
    },
  },
  // --- Бродівський кар'єр: a stepped marble pit with blocks, a crane and a ramp ---
  quarry: {
    title: "Бродівський кар'єр", sub: "Кам'яний Брід · оренда 50/день · мармур ×3",
    level: (i, j) => { const ci = Math.max(Math.abs(i + 0.5 - 6.2), Math.abs(j + 0.5 - 6.2) * 1.0); if (ci < 1.0) return 0; if (ci < 2.0) return 1; if (ci < 3.0) return 2; return 3; },
    mat: h => h >= ROCK ? MATS.marble2 : h === 3 ? MATS.waste : h === 0 ? MATS.marble2 : MATS.marble,
    mount: {seed: 9, n: 22, amp: [70, 170], wall: 60}, rock: ['#b8b2a8', '#cfcac0', '#a8a298', '#ecebe6'], skirt: ['#c9c6c0', '#9c9a96'],
    mine: {y: 4.0}, riverLevel: null, tex: {stone: [0, 1, 2]},
    road: [[2.3, 4.0], [3.0, 5.0], [3.0, 7.0], [3.4, 9.6]],
    buildings: [B('b1', 'hutSmall', 2.5, 2.5), B('b2', 'storage', 8.5, 2.5)],
    fixed: () => [...autoFixed(), {name: 'Кран', rect: [4.0, 3.0, 5.0, 4.0]}],
    props: (add) => {
      add(2.3, 4.0, () => rails(2.05, 3.0, 4.0, 3 * LV));
      add(4.3, 3.4, () => derrick(4.4, 3.4));
      add(4.0, 6.0, () => ramp(3.5, 5.95, 4.5, 5.95, 3 * LV, 2 * LV)); add(5.0, 6.4, () => ramp(4.5, 6.15, 5.5, 6.15, 2 * LV, 1 * LV));
      for (const [x, y, w, d, h] of [[5.6, 5.6, 0.35, 0.3, 26], [6.4, 6.6, 0.4, 0.3, 22], [6.1, 6.0, 0.3, 0.3, 18], [7.4, 5.2, 0.35, 0.35, 26], [5.2, 7.5, 0.4, 0.3, 24], [8.3, 4.2, 0.4, 0.35, 28], [8.9, 3.9, 0.3, 0.3, 20]]) add(x + w, y + d, () => marbleBlock(x, y, w, d, h));
      add(8.6, 4.5, () => marbleBlock(8.25, 4.8, 0.45, 0.35, 24, Z(8.4, 4.9))); add(8.62, 4.9, () => marbleBlock(8.3, 4.85, 0.35, 0.3, 20, Z(8.4, 4.9) + 24));
      seed(41); for (let k = 0; k < 30; k++){ const x = R(2.3, 9.7), y = R(2.3, 9.7); if (H[Math.floor(x)][Math.floor(y)] !== 3) continue; if (BUILDINGS.some(b => x > b.x - 0.2 && x < b.x + b.fw + 0.2 && y > b.y - 0.2 && y < b.y + b.fd + 0.2)) continue; if (x < 3.2 && Math.abs(y - 4) < 0.7) continue; add(x, y, () => rock(x, y, R(0.3, 0.55), pick(['#e0ddd6', '#c8c4bc']))); }
      add(9.2, 9.0, () => signpost(9.2, 9.0, 'БРІД →'));
    },
  },
  // --- Річкові обриви: a flowing river under tall cliffs, a narrow beach, gems in the cliff face ---
  cliffs: {
    title: 'Річкові обриви', sub: "Кам'яний Брід · оренда 38/день · самоцвіти ×1,4",
    level: (i, j) => (i >= 9 || j >= 9) ? 0 : (i >= 8 || j >= 8) ? 1 : (i <= 5 && j <= 5) ? 5 : 2,
    mat: h => h >= ROCK ? MATS.rock : h === 0 ? MATS.water : h === 1 ? MATS.beach : h === 2 ? MATS.gravel : MATS.stony, // plateau 5 -> 90px cliffs
    mount: {seed: 13, n: 30, amp: [120, 250], wall: 90}, rock: ['#8a5e4a', '#a8745a', '#9a6a52', '#c89a7e'], skirt: ['#9a6a52', '#6a4232'],
    mine: {y: 4.5}, riverLevel: 0, tex: {ripples: false},
    channel: {lvl: 0, water: true, w: 26, at: t => { const x = 6 + 4 * t; return [x, 15.5 - x + 0.1 * Math.sin(t * 9)]; }},
    road: [[2.3, 4.5], [3.6, 4.6], [5.2, 4.5], [6.2, 4.6]],
    buildings: [B('b1', 'hutSmall', 3.0, 2.5), B('b2', 'storage', 5.0, 2.5)],
    fixed: () => [...autoFixed(), {name: 'Причал', rect: [6.0, 8.0, 7.5, 9.0]}],
    props: (add) => {
      add(2.3, 4.5, () => rails(2.05, 3.0, 4.5, 5 * LV));
      // stairs from the high plateau down to the gravel shelf
      add(5.95, 4.8, () => stairs(5.5, 4.6, 5 * LV, 2 * LV, 6, 0.5, 0.4));
      // gems in the cliff faces (front edges of the plateau)
      for (const [x, y] of [[8.95, 2.4], [7.95, 3.4], [6.95, 3.95], [3.4, 7.95], [2.4, 8.95], [4.45, 6.95]]) add(x + 0.05, y + 0.05, () => gemVein(x + 0.06, y + 0.06, 5 * LV - R(25, 80), 0.9, pick(['#c040e0', '#e0405a', '#4a8ae8'])));
      // little pier and a boat-ish raft on the river
      add(7.0, 8.4, () => { const d = box(6.2, 8.2, 1 * LV, 0.9, 0.35, 6, '#8a5e3a', {t: '#a87a48'}); planks(d.mT, 6, '#5a3a22', 1.2, 'v'); for (const xx of [6.3, 7.0]) poleZ(xx, 8.5, 0, LV + 6, 0.05); });
      seed(51); for (let k = 0; k < 16; k++){ const x = R(2.3, 9.7), y = R(2.3, 9.7); const l = H[Math.floor(x)][Math.floor(y)]; if (l !== 1 && l !== 2) continue; add(x, y, rnd() < 0.5 ? () => reeds(x, y) : () => driftwood(x, y, R(0.6, 0.9))); }
      seed(53); for (let k = 0; k < 20; k++){ const x = R(2.3, 9.7), y = R(2.3, 9.7); if (H[Math.floor(x)][Math.floor(y)] !== 5) continue; if (BUILDINGS.some(b => x > b.x - 0.2 && x < b.x + b.fw + 0.2 && y > b.y - 0.2 && y < b.y + b.fd + 0.2)) continue; if (x < 3.2 && Math.abs(y - 4.5) < 0.7) continue; add(x, y, rnd() < 0.5 ? () => bush(x, y, R(0.7, 1)) : () => rock(x, y, R(0.4, 0.7))); }
    },
  },
};

function setPlot(key){
  const A = PLOTS_ART[key] || PLOTS_ART.slope; PLOT = A; PEAKS = null;
  buildHeights();
  A.mine.lvl = H[2][Math.floor(A.mine.y)];
  BUILDINGS = A.buildings.map(b => Object.assign({}, b, {fw: BKIND[b.kind].fw, fd: BKIND[b.kind].fd}));
  FIXED = A.fixed();
  // drop any starter building that is not on valid ground into the nearest valid spot
  for (const b of BUILDINGS){ if (placeCheck(b, b.x, b.y, b.id).ok) continue; let best = null; for (let x = 2; x < VN; x += GS) for (let y = 2; y < VN; y += GS){ if (!placeCheck(b, x, y, b.id).ok) continue; const d = Math.hypot(x - b.x, y - b.y); if (!best || d < best.d) best = {x, y, d}; } if (best){ b.x = best.x; b.y = best.y; } }
}

PLOTS_ART.pereval = {
  title: 'Перевал (демо)', sub: 'перша карта',
  level: (i, j) => (i + j >= 13 && i + j <= 14) ? 0 : (i >= 7 || j >= 7) ? 1 : 2,
  mat: h => h >= ROCK ? MATS.rock : h === 0 ? MATS.river : h === 1 ? MATS.waste : MATS.sand,
  mount: {seed: 515, n: 26, amp: [80, 200], wall: 70}, rock: ['#a8684a', '#c08460', '#b97a55', '#d9ab84'], skirt: ['#b96d3c', '#7e4029'],
  mine: {y: 3.95}, riverLevel: 0, tex: {},
  channel: {lvl: 0, water: false, at: t => { const x = 3.6 + 6.8 * t, y = 14 - x; const off = Math.sin(t * 13) * 0.32; return [x + off * 0.7, y + off * 0.7]; }},
  road: [[2.2, 4.2], [3.4, 4.3], [4.6, 4.0], [5.6, 4.3], [6.9, 4.5], [7.6, 4.6], [8.5, 4.65], [8.5, 7.3], [8.7, 9.8]],
  buildings: [B('b1', 'hutRust', 4.0, 2.5), B('b2', 'hutSmall', 2.5, 5.5), B('b3', 'hutBig', 5.0, 5.0), B('b4', 'storage', 5.5, 3.0), B('b5', 'tower', 6.5, 2.5)],
  fixed: () => [{name: 'Шахта', rect: [2.0, 3.5, 4.5, 4.5], mine: true}, {name: 'Підйомник', rect: [2.5, 2.0, 3.5, 3.0], mine: true}, {name: 'Вогнище', rect: [3.5, 3.5, 4.5, 4.5]}, {name: 'Сходи', rect: [6.5, 4.0, 7.5, 5.0]}, {name: 'Міст', rect: [8.0, 4.5, 9.0, 7.5]}, {name: 'Вказівник', rect: [7.5, 3.5, 8.0, 4.0]}, {name: 'Лоток', rect: [7.0, 6.0, 7.5, 7.0]}],
  props: (add) => {
      add(2.2, 3.9, () => rails(2.05, 4.4, 3.95, 2 * LV));
      add(3.0, 4.0, () => oreCart(2.9, 3.95));
      add(3.2, 2.7, () => headframe(3.0, 2.5));
      add(4.3, 4.3, () => campfireSmall(4.1, 4.1));
      add(3.6, 6.3, () => sack(3.6, 6.25, 2 * LV));
      add(4.15, 3.1, () => { poleZ(4.15, 3.1, Z(4.15, 3.1), 70, 0.045); });
      add(3.35, 5.25, () => { poleZ(3.3, 5.25, Z(3.3, 5.25), 66, 0.045); });
      add(4.5, 4.4, () => lanternString([4.15, 3.1, 68], [3.3, 5.25, 64]));
      // stairs from terrace to wasteland and a bridge over the dry river
      add(6.9, 4.6, () => stairs(6.98, 4.3, 2 * LV, LV, 4, 0.5, 0.4));
      add(8.5, 4.9, () => bridgeY(4.85, 7.15, 8.3, LV));
      add(7.75, 3.95, () => signpost(7.7, 3.9, 'ПЕРЕВАЛ →'));
      // jade outcrops
      add(2.4, 7.3, () => crystals(2.35, 7.25, 0.9));
      add(2.3, 6.5, () => crystals(2.25, 6.45, 0.6));
      add(8.3, 2.3, () => crystals(8.25, 2.25, 0.7));
      // wasteland dressing
      seed(606);
      for (const [x, y] of [[8.4, 2.6], [2.6, 8.5], [8.9, 8.2]]) add(x, y, () => deadTree(x, y, R(0.85, 1.1)));
      for (let k = 0; k < 40; k++){ let x = R(0.3, 9.7), y = R(0.3, 9.7); if (!(x >= 7 || y >= 7)) continue; if (Math.abs(y - 4.65) < 0.4 && x > 7.2) continue; if (Math.abs(x - 8.5) < 0.45 && y > 4.3) continue; if (Math.min(Math.floor(x), Math.floor(y)) <= 1) continue; const s = R(0.7, 1.1); add(x, y, rnd() < 0.6 ? () => bush(x, y, s) : () => rock(x, y, s, pick(['#a39a8a', '#9a8a78', '#b0a08a']))); }
      add(7.8, 8.6, () => bones(7.8, 8.6));
      add(2.6, 8.0, () => aTent(2.4, 7.9)); add(3.4, 8.9, () => aTent(3.3, 8.75, 0.9));
      add(8.8, 7.6, () => aTent(8.6, 7.55, 0.95));
      for (const [x, y, r] of [[7.8, 6.8, 20], [6.5, 7.45, 18], [5.5, 8.45, 26], [9.4, 4.7, 16], [4.4, 9.5, 18], [8.55, 5.6, 16]]) add(x + y - 99, 0, () => puddle(x, y, r));
      add(7.4, 6.6, () => sluice(7.05, 6.35));
      add(4.6, 9.3, () => wheel(4.6, 9.3));
      add(5.3, 9.2, () => oreCart(5.2, 9.1));
      add(6.2, 8.4, () => tumble(6.2, 8.4));
      add(3.2, 3.3, () => rock(3.3, 3.25, 0.8));
  },
};

// ===== v2 dressing: as rich as the first map (camp, lanterns, tents, paths, heroes) =====
const freeAt = (x, y, pad = 0.25) => !BUILDINGS.some(b => x > b.x - pad && x < b.x + b.fw + pad && y > b.y - pad && y < b.y + b.fd + pad) && !FIXED.some(f => x > f.rect[0] - 0.1 && x < f.rect[2] + 0.1 && y > f.rect[1] - 0.1 && y < f.rect[3] + 0.1);
function camp(add, x, y, poleA, poleB){
  add(x + 0.2, y + 0.2, () => campfireSmall(x, y));
  if (poleA && poleB){ add(poleA[0], poleA[1], () => poleZ(poleA[0], poleA[1], Z(...poleA), 70, 0.045)); add(poleB[0], poleB[1], () => poleZ(poleB[0], poleB[1], Z(...poleB), 66, 0.045));
    add((poleA[0] + poleB[0]) / 2 + 0.3, (poleA[1] + poleB[1]) / 2 + 0.3, () => lanternString([poleA[0], poleA[1], Z(...poleA) - Z(x, y) + 68], [poleB[0], poleB[1], Z(...poleB) - Z(x, y) + 64])); }
  add(x + 0.6, y - 0.3, () => sack(x + 0.6, y - 0.35, Z(x + 0.6, y - 0.35)));
}
function scatter(add, seedv, n, test, makers){ seed(seedv); for (let k = 0; k < n; k++){ const x = R(2.2, 9.8), y = R(2.2, 9.8); if (!test(x, y) || !freeAt(x, y)) continue; const m = makers[Math.floor(rnd() * makers.length)]; const s = R(0.7, 1.05); add(x, y, () => m(x, y, s)); } }
const lvAt = (x, y) => H[Math.floor(x)][Math.floor(y)];
const notMineYard = (x, y) => !(x < 3.3 && Math.abs(y - PLOT.mine.y) < 0.8);
const stoneRock = (x, y, s) => rock(x, y, s * 0.8, pick(['#a39a8a', '#9a8a78', '#b0a08a', '#8a7e70']));

Object.assign(PLOTS_ART.slope, {
  mine: {y: 3.0}, road: [[2.3, 3.0], [3.6, 3.3], [4.8, 4.2], [5.6, 4.3], [7.4, 5.2], [8.6, 5.3], [8.8, 7.5], [9.0, 9.8]],
  buildings: [B('b1', 'hutSmall', 3.0, 4.5), B('b2', 'storage', 5.5, 2.5)],
  fixed: () => [...autoFixed(), {name: 'Валун', rect: [6.0, 6.0, 7.0, 7.0]}, {name: 'Валун', rect: [3.0, 8.0, 4.0, 9.0]}, {name: 'Сходи', rect: [5.0, 4.0, 5.5, 4.5]}, {name: 'Сходи', rect: [8.0, 5.0, 8.5, 5.5]}],
  heroes: [['bohdan', 2.7, 3.55], ['stepan', 6.3, 4.9]],
  props: (add) => {
    add(2.3, 3.0, () => rails(2.05, 3.4, 3.0, 3 * LV)); add(3.0, 3.1, () => oreCart(2.9, 3.0));
    add(5.2, 4.3, () => stairs(5.0, 4.05, 3 * LV, 2 * LV, 3, 0.45, 0.4)); add(8.2, 5.3, () => stairs(8.0, 5.05, 2 * LV, LV, 3, 0.45, 0.4));
    for (const [x, y, sc] of [[6.5, 6.5, 0.9], [3.5, 8.5, 0.85]]) add(x, y, () => bigBoulder(x, y, sc));
    camp(add, 4.2, 3.0, [4.6, 2.4], [2.8, 4.2]);
    add(6.6, 8.6, () => aTent(6.4, 8.5)); add(7.6, 9.2, () => aTent(7.4, 9.1, 0.9)); add(5.2, 8.6, () => crate(5.1, 8.5, Z(5.1, 8.5)));
    scatter(add, 11, 70, (x, y) => notMineYard(x, y), [stoneRock, stoneRock, stoneRock, (x, y, s) => grassTuft(x, y, s * 0.8, '#9a8a4a'), (x, y, s) => bush(x, y, s * 0.8)]);
    for (const [x, y] of [[8.8, 3.0], [2.6, 7.2], [9.2, 8.2]]) add(x, y, () => deadTree(x, y, 0.85));
    add(5.8, 7.6, () => crystals(5.8, 7.6, 0.45)); add(7.6, 7.8, () => bones(7.6, 7.8));
    add(9.2, 9.4, () => signpost(9.2, 9.4, 'ПЕРЕВАЛ →'));
  },
});
Object.assign(PLOTS_ART.dryriver, {
  heroes: [['stepan', 5.4, 4.6], ['mira', 8.4, 3.4], ['bohdan', 2.6, 4.45]],
  props: (add) => {
    const cAt = x => 5.6 + 1.6 * Math.sin((x - 0.5) * 0.62 + 0.4);
    add(2.3, 4.0, () => rails(2.05, 3.0, 4.0, 2 * LV)); add(2.9, 4.0, () => oreCart(2.8, 4.0));
    add(7.0, cAt(7) + 0.2, () => bridgeY(cAt(7) - 1.3, cAt(7) + 1.3, 6.8, LV));
    add(5.0, cAt(5) - 0.3, () => sluice(4.7, cAt(5) - 0.6));
    camp(add, 4.4, 2.9, [5.0, 2.3], [3.2, 3.4]);
    for (const [x, d, r] of [[3.3, 0.3, 22], [5.8, -0.2, 18], [8.4, 0.25, 26], [9.3, -0.3, 16]]) add(x + cAt(x) - 99, 0, () => puddle(x, cAt(x) + d, r));
    seed(21); for (let k = 0; k < 30; k++){ const x = R(2.2, 9.8); const y = cAt(x) + R(-0.9, 0.9); if (x > 6.5 && x < 7.5) continue; if (lvAt(x, y) !== 0) continue; const r = rnd(); add(x, y, r < 0.35 ? () => goldGlint(x, y) : r < 0.6 ? () => driftwood(x, y, R(0.7, 1.1)) : r < 0.8 ? () => rock(x, y, R(0.3, 0.55), pick(['#b0a690', '#9a9282'])) : () => reeds(x, y)); }
    add(4.2, 8.7, () => aTent(4.0, 8.6)); add(8.8, 8.4, () => aTent(8.6, 8.3, 0.9)); add(5.4, 9.2, () => wheel(5.4, 9.2)); add(8.0, 7.6, () => bones(8.0, 7.6));
    for (const [x, y] of [[3.0, 7.9], [9.2, 2.9]]) add(x, y, () => deadTree(x, y, 0.9));
    scatter(add, 23, 40, (x, y) => lvAt(x, y) > 0 && notMineYard(x, y), [(x, y, s) => bush(x, y, s), stoneRock, (x, y) => tumble(x, y)]);
    add(2.6, 7.0, () => crystals(2.6, 7.0, 0.5));
  },
});
Object.assign(PLOTS_ART.ledge, {
  mine: {y: 5.0}, road: [[2.3, 5.0], [3.6, 5.1], [5.0, 5.5], [6.2, 6.2], [7.6, 6.6], [8.6, 6.6], [9.6, 6.6]],
  buildings: [B('b1', 'hutSmall', 3.5, 2.5), B('b2', 'storage', 5.0, 6.5)],
  fixed: () => [...autoFixed(), {name: 'Ставок', rect: [5.5, 3.0, 7.0, 4.0]}, {name: 'Нефрит', rect: [2.0, 7.0, 3.0, 8.0]}, {name: 'Скеля', rect: [6.5, 4.5, 7.5, 5.5]}, {name: 'Сходи', rect: [8.0, 6.0, 9.0, 7.0]}],
  heroes: [['olena', 4.6, 4.4], ['lev', 2.8, 7.6]],
  props: (add) => {
    add(2.3, 5.0, () => rails(2.05, 3.0, 5.0, 3 * LV)); add(2.9, 5.0, () => oreCart(2.8, 5.0));
    add(6.2, 3.5, () => pond(6.25, 3.5, 70, 30)); add(5.4, 3.0, () => reeds(5.4, 3.0)); add(7.1, 3.9, () => reeds(7.1, 3.9));
    add(2.45, 7.4, () => crystals(2.45, 7.35, 1.0)); add(2.7, 7.9, () => crystals(2.7, 7.85, 0.6));
    add(7.0, 5.0, () => bigBoulder(7.0, 5.0, 0.8, '#9a9282'));
    add(8.2, 6.6, () => stairs(8.0, 6.35, 3 * LV, 2 * LV, 3, 0.45, 0.4)); add(9.2, 6.6, () => stairs(9.0, 6.35, 2 * LV, LV, 3, 0.45, 0.4));
    camp(add, 4.4, 3.6, [4.9, 2.4], [3.2, 4.2]);
    scatter(add, 31, 26, (x, y) => lvAt(x, y) >= 2 && notMineYard(x, y), [(x, y, s) => juniper(x, y, s)]);
    scatter(add, 33, 80, (x, y) => lvAt(x, y) >= 2, [(x, y, s) => grassTuft(x, y, s, '#6a8a2a'), (x, y, s) => grassTuft(x, y, s, '#7a9a3a'), (x, y) => flowers(x, y)]);
    scatter(add, 35, 14, (x, y) => lvAt(x, y) === 1, [stoneRock, (x, y, s) => bush(x, y, s)]);
  },
});
Object.assign(PLOTS_ART.quarry, {
  heroes: [['olena', 3.6, 3.0], ['stepan', 6.4, 5.7]],
  props: (add) => {
    add(2.3, 4.0, () => rails(2.05, 3.0, 4.0, 3 * LV)); add(2.9, 4.0, () => oreCart(2.8, 4.0));
    add(4.3, 3.4, () => derrick(4.4, 3.4));
    add(4.0, 6.0, () => ramp(3.5, 5.95, 4.5, 5.95, 3 * LV, 2 * LV)); add(5.0, 6.4, () => ramp(4.5, 6.15, 5.5, 6.15, 2 * LV, 1 * LV));
    for (const [x, y, w, d, h] of [[5.6, 5.6, 0.35, 0.3, 26], [6.4, 6.6, 0.4, 0.3, 22], [6.1, 6.0, 0.3, 0.3, 18], [7.4, 5.2, 0.35, 0.35, 26], [5.2, 7.5, 0.4, 0.3, 24], [8.3, 4.2, 0.4, 0.35, 28], [8.9, 3.9, 0.3, 0.3, 20], [8.9, 8.8, 0.4, 0.35, 26], [3.0, 8.7, 0.45, 0.35, 22]]) add(x + w, y + d, () => marbleBlock(x, y, w, d, h));
    camp(add, 3.3, 2.6, [3.9, 2.2], [2.4, 3.2]);
    add(8.0, 2.9, () => crate(7.9, 2.8, Z(7.9, 2.8))); add(8.4, 3.1, () => barrel(8.3, 3.1, Z(8.3, 3.1)));
    scatter(add, 41, 40, (x, y) => notMineYard(x, y), [(x, y, s) => rock(x, y, s * 0.45, pick(['#e0ddd6', '#c8c4bc'])), (x, y, s) => rock(x, y, s * 0.35, '#d8d4cc')]);
    scatter(add, 43, 14, (x, y) => lvAt(x, y) === 3 && notMineYard(x, y), [(x, y, s) => bush(x, y, s * 0.8), (x, y, s) => grassTuft(x, y, s, '#9a8a4a')]);
    add(9.3, 9.4, () => signpost(9.3, 9.4, 'БРІД →'));
  },
});
Object.assign(PLOTS_ART.cliffs, {
  mine: {y: 3.5}, channel: {lvl: 0, water: true, w: 20, at: t => t < 0.5 ? [9.5, 2 + 15 * t] : [9.5 - 15 * (t - 0.5), 9.5]},
  road: [[2.3, 3.5], [3.6, 3.6], [5.0, 4.2], [6.6, 4.25], [7.4, 5.0], [7.6, 7.0], [8.4, 7.6]],
  buildings: [B('b1', 'hutSmall', 3.0, 4.5), B('b2', 'storage', 4.5, 2.5)],
  fixed: () => [...autoFixed(), {name: 'Сходи', rect: [6.0, 4.0, 7.0, 4.5]}, {name: 'Причал', rect: [8.0, 6.0, 10.0, 6.5]}],
  heroes: [['mira', 8.5, 5.0], ['lev', 5.3, 3.6]],
  props: (add) => {
    add(2.3, 3.5, () => rails(2.05, 3.0, 3.5, 5 * LV)); add(2.9, 3.5, () => oreCart(2.8, 3.5));
    add(6.4, 4.3, () => stairs(6.0, 4.05, 5 * LV, 2 * LV, 6, 0.6, 0.4));
    seed(57); for (let k = 0; k < 6; k++){ const y = 2.4 + k * 0.6; add(6.0, y, () => gemVein(6.0, y, 5 * LV - R(25, 80), 0.9, pick(['#c040e0', '#e0405a', '#4a8ae8']))); }
    seed(59); for (let k = 0; k < 6; k++){ const x = 2.4 + k * 0.6; add(x, 6.0, () => gemVein(x, 6.0, 5 * LV - R(25, 80), 0.9, pick(['#c040e0', '#e0405a', '#4a8ae8']))); }
    add(9.0, 6.4, () => { const d = box(8.1, 6.05, LV, 1.7, 0.35, 6, '#8a5e3a', {t: '#a87a48'}); planks(d.mT, 9, '#5a3a22', 1.2, 'v'); for (const xx of [8.9, 9.6]) for (const yy of [6.08, 6.37]) poleZ(xx, yy, 0, LV + 6, 0.05); });
    camp(add, 4.4, 3.4, [4.4, 4.5], [2.6, 5.2]);
    scatter(add, 51, 26, (x, y) => lvAt(x, y) === 1, [(x, y) => reeds(x, y), (x, y, s) => driftwood(x, y, s * 0.8), stoneRock]);
    scatter(add, 52, 30, (x, y) => lvAt(x, y) === 2, [stoneRock, (x, y, s) => bush(x, y, s), (x, y, s) => grassTuft(x, y, s, '#8a8a3a')]);
    scatter(add, 53, 24, (x, y) => lvAt(x, y) === 5 && notMineYard(x, y), [(x, y, s) => bush(x, y, s), stoneRock, (x, y, s) => grassTuft(x, y, s, '#8a8a3a')]);
    add(7.4, 7.6, () => aTent(7.2, 7.5)); add(3.0, 7.6, () => aTent(2.8, 7.5, 0.9)); add(5.0, 7.0, () => deadTree(5.0, 7.0, 0.9));
  },
});

