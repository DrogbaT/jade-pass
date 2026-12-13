// ===== Plot map: tiles, forest, fence, buildings =====
const N = 5;            // 5x5 plates; row x=0 and column y=0 are forest
const THICK = 34;
const DIRT = '#c98a45', DIRT_D = '#a8662e', DIRT_L = '#dba35e';
const MOSS = '#86ad3c', MOSS_D = '#557d26', MOSS_L = '#b2d058';
const isForest = (i, j) => i === 0 || j === 0;

// ---- ground plates ----
const plates = [];
function buildPlates(){
  seed(11);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++){
    plates.push({i, j, dz: R(-3, 4), forest: isForest(i, j), seed: Math.floor(R(1, 1e6))});
  }
  plates.sort((a, b) => (a.i + a.j) - (b.i + b.j));
}
function plateTop(p, ins = 0.018){ const {i, j, dz} = p; return [P(i + ins, j + ins, dz), P(i + 1 - ins, j + ins, dz), P(i + 1 - ins, j + 1 - ins, dz), P(i + ins, j + 1 - ins, dz)]; }

function moss(cx, cy, r, sq = 0.5){
  const n = Math.floor(R(3, 6));
  const parts = []; for (let k = 0; k < n; k++) parts.push([cx + R(-r, r), cy + R(-r, r) * sq, r * R(0.45, 0.8)]);
  for (const [x, y, rr] of parts){ blob(x, y + 4, rr, 9, 0.25, sq); g.fillStyle = MOSS_D; g.fill(); }
  for (const [x, y, rr] of parts){ blob(x, y, rr, 9, 0.25, sq); g.fillStyle = MOSS; g.fill(); }
  for (const [x, y, rr] of parts){ blob(x - rr * 0.25, y - rr * 0.18, rr * 0.45, 7, 0.3, sq); g.fillStyle = MOSS_L; g.fill(); }
  // tiny dark speckles
  for (let k = 0; k < n * 3; k++){ const [x, y, rr] = pick(parts); ell(x + R(-rr, rr) * 0.7, y + R(-rr, rr) * 0.35, 1.6, 1, '#4a6d20'); }
}
function pebble(x, y, s){
  const c = pick(['#8a4f24', '#7a4420', '#9a5c2c', '#6e6a62']);
  blob(x, y, s, 6, 0.3, 0.6); g.fillStyle = c; g.fill(); g.lineWidth = 1.2; g.strokeStyle = '#3d2210'; g.stroke();
  ell(x - s * 0.3, y - s * 0.25, s * 0.35, s * 0.18, shade(c, 1.45));
}
function tuft(x, y, s){
  g.fillStyle = '#6f9a2e'; g.strokeStyle = '#3c5a18'; g.lineWidth = 1.2;
  for (let k = -2; k <= 2; k++){ g.beginPath(); g.moveTo(x + k * 2.5 * s - 2, y); g.lineTo(x + k * 4 * s + R(-2, 2), y - R(8, 14) * s); g.lineTo(x + k * 2.5 * s + 2, y); g.closePath(); g.fill(); g.stroke(); }
}

function drawPlate(p){
  seed(p.seed);
  const top = plateTop(p);
  const bot = top.map(q => [q[0], q[1] + THICK]);
  // sides (+y face = left/lighter, +x face = right/darker), with ragged bottom edge
  const ragged = (a, b) => { const pts = []; for (let t = 0; t <= 1.0001; t += 0.1) pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + (t > 0 && t < 1 ? R(-4, 5) : 0)]); return pts; };
  const lSide = [top[3], top[2], ...ragged(bot[2], bot[3])];
  const rSide = [top[2], top[1], ...ragged(bot[1], bot[2])];
  poly(lSide, '#9a5a2c', 2.5); poly(rSide, '#76401f', 2.5);
  // strata lines on sides
  g.save(); path(lSide); g.clip();
  for (let k = 0; k < 5; k++){ const t = R(0.1, 0.9), y = R(10, THICK - 6); line([top[3][0] + (top[2][0] - top[3][0]) * t - 20, top[3][1] + (top[2][1] - top[3][1]) * t + y], [top[3][0] + (top[2][0] - top[3][0]) * t + 25, top[3][1] + (top[2][1] - top[3][1]) * t + y + 12], '#7d4522', 2); }
  g.restore();
  g.save(); path(rSide); g.clip();
  for (let k = 0; k < 4; k++){ const t = R(0.1, 0.9), y = R(10, THICK - 6); line([top[2][0] + (top[1][0] - top[2][0]) * t - 20, top[2][1] + (top[1][1] - top[2][1]) * t + y + 10], [top[2][0] + (top[1][0] - top[2][0]) * t + 25, top[2][1] + (top[1][1] - top[2][1]) * t + y], '#5a2f15', 2); }
  g.restore();
  // top
  path(top); g.fillStyle = DIRT; g.fill();
  g.save(); path(top); g.clip();
  const m = fmap(top[0], top[1], top[3]);
  // painterly tone variation
  for (let k = 0; k < 18; k++){ const [x, y] = m(R(0, 1), R(0, 1)); blob(x, y, R(25, 70), 8, 0.3, 0.5); g.fillStyle = pick([DIRT_D, DIRT_L, '#c07a3a', '#d29550']); g.globalAlpha = 0.25; g.fill(); g.globalAlpha = 1; }
  // rim highlight near the front edges
  line(top[3], top[2], 'rgba(255,220,150,.35)', 5); line(top[2], top[1], 'rgba(120,60,20,.35)', 5);
  if (p.forest){
    for (let k = 0; k < 9; k++){ const [x, y] = m(R(0.05, 0.95), R(0.05, 0.95)); moss(x, y, R(14, 30)); }
  } else {
    for (let k = 0; k < Math.floor(R(1, 4)); k++){ const [x, y] = m(R(0.1, 0.9), R(0.1, 0.9)); g.globalAlpha = 0.55; moss(x, y, R(16, 34)); g.globalAlpha = 1; }
    for (let k = 0; k < Math.floor(R(0, 3)); k++){ const [x, y] = m(R(0.15, 0.85), R(0.15, 0.85)); moss(x, y, R(9, 14)); }
  }
  for (let k = 0; k < 34; k++){ const [x, y] = m(R(0.04, 0.96), R(0.04, 0.96)); pebble(x, y, R(2, 5.5)); }
  for (let k = 0; k < 4; k++){ const [x, y] = m(R(0.1, 0.9), R(0.1, 0.9)); tuft(x, y, R(0.7, 1)); }
  // occasional crack
  if (rnd() < 0.45){ let [x, y] = m(R(0.2, 0.8), 0.02); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 5; k++){ x += R(-18, 18); y += R(14, 26); g.lineTo(x, y); } g.lineWidth = 2; g.strokeStyle = '#6a3a18'; g.stroke(); }
  g.restore();
  poly(top, null, 2.5);
  // grass hanging over the visible edges
  const lips = p.forest ? 5 : (rnd() < 0.4 ? 1 : 0);
  for (const [a, b2] of [[top[3], top[2]], [top[2], top[1]]]) for (let k = 0; k < lips; k++){
    const t = R(0.05, 0.95); const x = a[0] + (b2[0] - a[0]) * t, y = a[1] + (b2[1] - a[1]) * t; const r = R(10, 20);
    blob(x, y + 3, r, 9, 0.2, 0.55); g.fillStyle = MOSS_D; g.fill(); g.lineWidth = 1.8; g.strokeStyle = '#2e4a14'; g.stroke();
    blob(x, y, r * 0.85, 9, 0.2, 0.5); g.fillStyle = MOSS; g.fill();
    blob(x - r * 0.25, y - r * 0.15, r * 0.4, 7, 0.2, 0.5); g.fillStyle = MOSS_L; g.fill();
  }
}

// ---- pine tree (feathery drooping branches, big roots) ----
function _branch(sx, sy, ex, ey, t, fill, light){
  const pts = [[sx, sy - t]];
  pts.push([sx + (ex - sx) * 0.5, sy - t * 0.6 + (ey - sy) * 0.35]);
  pts.push([ex, ey]);
  const teeth = 4;
  for (let q = 1; q <= teeth; q++){ const f = q / (teeth + 0.5); const x = ex + (sx - ex) * f, y = ey + (sy - ey) * f; pts.push([x + (sx < ex ? 3 : -3), y - 2], [x, y + R(5, 9)]); }
  pts.push([sx, sy + t * 0.5]);
  path(pts); g.fillStyle = fill; g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#0b1a1b'; g.stroke();
  if (light){ g.beginPath(); g.moveTo(sx + (ex - sx) * 0.15, sy - t * 0.7); g.quadraticCurveTo(sx + (ex - sx) * 0.55, sy - t * 0.4 + (ey - sy) * 0.3, ex - (ex - sx) * 0.08, ey - 3); g.lineWidth = 1.6; g.strokeStyle = light; g.stroke(); }
}
function pine(x, y, s){
  const [bx, by] = P(x, y, 0);
  ell(bx + 12 * s, by + 4, 54 * s, 20 * s, 'rgba(25,30,10,.38)');
  // big spreading roots
  for (let k = 0; k < 7; k++){
    const side = k % 2 ? 1 : -1; const L = R(26, 44) * s; const ang = R(0.1, 0.6);
    const ex = bx + side * L, ey = by + R(-4, 12) * s;
    g.beginPath(); g.moveTo(bx - 8 * s * side, by - 22 * s);
    g.bezierCurveTo(bx + side * L * 0.2, by - 6 * s, bx + side * L * 0.6, ey - 8 * s, ex, ey);
    g.bezierCurveTo(bx + side * L * 0.55, ey - 2 * s, bx + side * L * 0.2, by + 2 * s, bx + 8 * s * side, by - 10 * s);
    g.closePath(); g.fillStyle = k % 3 ? '#4e2c1c' : '#5e3624'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = '#1a0e08'; g.stroke();
  }
  path([[bx - 11 * s, by - 4], [bx + 11 * s, by - 4], [bx + 6 * s, by - 70 * s], [bx - 6 * s, by - 70 * s]]); g.fillStyle = '#4e2c1c'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = '#1a0e08'; g.stroke();
  line([bx - 4 * s, by - 8], [bx - 3 * s, by - 60 * s], '#6e4430', 2.5 * s); line([bx + 4 * s, by - 8], [bx + 3 * s, by - 50 * s], '#2e180e', 2 * s);
  // foliage
  const total = 290 * s, base = by - 44 * s, tiers = 11;
  const W = 62 * s;
  for (let k = 0; k < tiers; k++){
    const t = k / (tiers - 1);
    const yy = base - k * (total - 44 * s) / tiers;
    const w = (W * Math.pow(1 - t, 0.85) + 10 * s) * R(0.9, 1.1);
    const droop = (14 + 10 * (1 - t)) * s, th = (16 - 6 * t) * s;
    // back center mass
    path([[bx - w * 0.5, yy + droop * 0.6], [bx, yy - th * 2.2], [bx + w * 0.5, yy + droop * 0.6]]); g.fillStyle = '#123031'; g.fill();
    // right (shadow) branches then left (lit), then a front center clump
    _branch(bx, yy - th, bx + w, yy + droop, th, '#132f31', null);
    _branch(bx + 2, yy - th * 0.6, bx + w * 0.6, yy + droop * 1.15, th * 0.8, '#173839', null);
    _branch(bx, yy - th, bx - w, yy + droop, th, '#1d4546', '#2c5e5d');
    _branch(bx - 2, yy - th * 0.6, bx - w * 0.6, yy + droop * 1.15, th * 0.8, '#1f4a4a', '#30625f');
    _branch(bx, yy - th * 1.4, bx + R(-3, 3), yy + droop * 1.05, th * 0.7, '#183c3d', null);
  }
  // tip
  path([[bx - 7 * s, base - total + 50 * s], [bx, base - total + 8 * s], [bx + 7 * s, base - total + 50 * s]]); g.fillStyle = '#1d4546'; g.fill(); g.lineWidth = 1.6; g.strokeStyle = '#0b1a1b'; g.stroke();
}

// ---- fence (palisade with rope and red seals) ----
function fencePost(x, y, k, h){
  const [bx, by] = P(x, y, 0); const w = 11;
  ell(bx + 6, by + 2, 16, 6, 'rgba(30,20,10,.35)');
  path([[bx - w, by], [bx - w, by - h], [bx + w, by - h], [bx + w, by]]); g.fillStyle = '#5d3c24'; g.fill();
  g.save(); path([[bx - w, by], [bx - w, by - h], [bx + w, by - h], [bx + w, by]]); g.clip();
  g.fillStyle = '#7b5233'; g.fillRect(bx - w, by - h, w * 0.8, h);
  g.fillStyle = '#3e2616'; g.fillRect(bx + w * 0.35, by - h, w * 0.7, h);
  line([bx - 3, by - h + 8], [bx - 4, by - 10], '#4a2e1a', 1.5);
  g.restore();
  path([[bx - w, by], [bx - w, by - h], [bx + w, by - h], [bx + w, by]]); stroke(2.2);
  ell(bx, by - h, w, 4.5, '#8b6342', 2);
  ell(bx, by - h, w * 0.5, 2, '#6e4a30');
  for (const f of [0.3, 0.72]){ const yy = by - h * f; g.beginPath(); g.ellipse(bx, yy, w + 1, 4, 0, 0, Math.PI); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#c99a3c'; g.stroke(); }
  if (k % 5 === 2){ const yy = by - h * 0.84; ell(bx, yy, 9, 10, '#b32025', 2.2); ell(bx, yy, 5.5, 6, '#d8323a'); ell(bx - 2, yy - 3, 2, 2, '#ff8a8a'); }
}
function fenceRope(a, b, ha, hb){
  for (const f of [0.3, 0.72]){ const p = P(a[0], a[1], ha * f), q = P(b[0], b[1], hb * f); g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + 4, q[0], q[1]); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); g.lineWidth = 2.8; g.strokeStyle = '#c99a3c'; g.stroke(); }
}
function fenceLine(objs, from, to, step){
  const L = Math.hypot(to[0] - from[0], to[1] - from[1]); const n = Math.round(L / step);
  const pts = [];
  for (let k = 0; k <= n; k++){ const t = k / n; pts.push([from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, k % 3 === 0 ? 108 : R(82, 94)]); }
  pts.forEach((p, k) => {
    objs.push({d: p[0] + p[1], f: () => fencePost(p[0], p[1], k, p[2])});
    if (k < n){ const q = pts[k + 1]; objs.push({d: (p[0] + q[0]) / 2 + (p[1] + q[1]) / 2 - 0.001, f: () => fenceRope(p, q, p[2], q[2])}); }
  });
}

// ---- canvas cloth ----
function cloth(c, col = '#e9d7a8', sag = 8){
  // c = 4 screen pts (back-left, back-right, front-right, front-left); front edge sags
  g.beginPath(); g.moveTo(c[0][0], c[0][1]); g.lineTo(c[1][0], c[1][1]); g.lineTo(c[2][0], c[2][1]);
  const mx = (c[2][0] + c[3][0]) / 2, my = (c[2][1] + c[3][1]) / 2 + sag; g.quadraticCurveTo(mx, my, c[3][0], c[3][1]); g.closePath();
  g.fillStyle = col; g.fill();
  g.save(); g.clip();
  const m = fmap(c[0], c[1], c[3]);
  for (let k = 0; k < 4; k++){ const u = R(0.15, 0.85); line(m(u, 0.05), m(u + R(-0.1, 0.1), 1.1), shade(col, 0.82), 2); }
  g.fillStyle = 'rgba(120,90,40,.18)'; path([m(0.6, 0), m(1, 0), m(1, 1.2), m(0.7, 1.2)]); g.fill();
  g.restore();
  g.beginPath(); g.moveTo(c[0][0], c[0][1]); g.lineTo(c[1][0], c[1][1]); g.lineTo(c[2][0], c[2][1]); g.quadraticCurveTo(mx, my, c[3][0], c[3][1]); g.closePath(); stroke(2.5);
}
function pole(x, y, h, w = 0.035, c = '#5d3c24'){ box(x - w / 2, y - w / 2, 0, w, w, h, c, {lw: 2}); }

// ---- buildings ----
function mine(){ // ruined tower of chunky dark stone blocks over the mine shaft
  const x = 1.75, y = 1.55, W = 0.46, D = 0.44, T = 0.085, BH = 17;
  ell(...P(x + W + 0.05, y + D + 0.05, 0), 95, 32, 'rgba(30,20,10,.3)');
  poly([P(x, y, 0), P(x + W, y, 0), P(x + W, y + D, 0), P(x, y + D, 0)], '#141416', 2);
  seed(4242);
  const blocks = [];
  const add = (bx, by, bw, bd, rows, skip) => { for (let r = 0; r < rows; r++){ if (skip && skip(r)) continue; const o = r % 2 ? 0.5 : 0; blocks.push([bx, by, r, bw, bd, o]); } };
  // back wall along x (y = y)
  const nx = 6, cw = W / nx, ny = 6, cd = D / ny;
  const backX = [9, 9, 8, 9, 8, 7], backY = [9, 8, 8, 7, 8, 6];
  const frontL = [8, 8, 7, 5, 6, 6]; // wall at y+D (faces +y), window cols 2-3 rows 5-6
  const frontR = [6, 4, 0, 0, 3, 3]; // wall at x+W (faces +x), doorway cols 2-3
  for (let c = 0; c < nx; c++) add(x + c * cw, y, cw, T, backX[c]);
  for (let c = 1; c < ny; c++) add(x, y + c * cd, T, cd, backY[c]);
  for (let c = 0; c < nx; c++) add(x + c * cw, y + D - T, cw, T, frontL[c], r => (c === 2 || c === 3) && (r === 5 || r === 6));
  for (let c = 0; c < ny; c++) add(x + W - T, y + c * cd, T, cd, frontR[c]);
  blocks.sort((p, q) => (p[0] + p[3] / 2 + p[1] + p[4] / 2) - (q[0] + q[3] / 2 + q[1] + q[4] / 2) || p[2] - q[2]);
  for (const [bx, by, r, bw, bd] of blocks){
    const c = pick(['#2e2e33', '#34343a', '#2a2a2e', '#38383e']);
    box(bx + 0.004, by + 0.004, r * BH, bw - 0.008, bd - 0.008, BH - 1, c, {l: shade(c, 0.95), r: shade(c, 0.7), t: shade(c, 1.35), lw: 1.8});
  }
  // window shows greenery behind
  // doorway darkness + glow
  const d0 = P(x + W, y + 2 * cd, 0), d1 = P(x + W, y + 4 * cd, 0);
  poly([d0, d1, [d1[0], d1[1] - 62], [d0[0], d0[1] - 62]], '#050506', 1.8);
  glow((d0[0] + d1[0]) / 2, (d0[1] + d1[1]) / 2 - 18, 34, 'rgba(80,200,140,A)', 0.22);
  // stone steps
  box(x + W, y + 2 * cd, 0, 0.14, 2 * cd, 9, '#8f8d88', {lw: 2}); box(x + W, y + 2 * cd + 0.01, 9, 0.07, 2 * cd - 0.02, 8, '#a19e98', {lw: 2});
  // low wall stub + pole stone
  box(x + W + 0.18, y + 0.02, 0, 0.12, 0.1, 30, '#323237', {lw: 1.8});
  box(x + W + 0.34, y + D - 0.06, 0, 0.08, 0.08, 14, '#9a9792', {lw: 1.8});
  pole(x + W + 0.38, y + D - 0.02, 112); pole(x + W + 0.02, y + D + 0.03, 86);
  cloth([P(x + W - 0.05, y + 0.02, 112), P(x + W + 0.42, y + 0.06, 108), P(x + W + 0.42, y + D + 0.04, 92), P(x + W - 0.05, y + D + 0.04, 92)], '#d9c494', 10);
  ell(...P(x + W + 0.38, y + D - 0.02, 112), 5, 5, '#e8e8e0', 1.6);
}
function boulder(x, y, s){
  const [bx, by] = P(x, y, 0);
  ell(bx + 8, by + 4, 40 * s, 14 * s, 'rgba(30,20,10,.3)');
  const pts = [[bx - 34 * s, by], [bx - 30 * s, by - 34 * s], [bx - 8 * s, by - 58 * s], [bx + 18 * s, by - 52 * s], [bx + 34 * s, by - 18 * s], [bx + 30 * s, by + 2]];
  poly(pts, '#a5a39c', 2.5);
  poly([[bx - 2 * s, by - 56 * s], [bx + 18 * s, by - 52 * s], [bx + 34 * s, by - 18 * s], [bx + 30 * s, by + 2], [bx + 2 * s, by + 3]], '#7f7d77', 0);
  poly([[bx - 26 * s, by - 32 * s], [bx - 8 * s, by - 52 * s], [bx - 2 * s, by - 40 * s], [bx - 16 * s, by - 24 * s]], '#c8c6bf', 0);
  poly(pts, null, 2.5);
}
function forge(){
  const x = 1.25, y = 3.45;
  ell(...P(1.6, 3.85, 0), 110, 40, 'rgba(30,20,10,.3)');
  // back post
  pole(1.2, 3.3, 175, 0.07, '#5a3a24');
  // furnace
  const f = box(x, y, 0, 0.26, 0.34, 105, '#8e5d40', {l: '#9c6a4b', r: '#774b33', t: '#6e4632'});
  bricks(f.mL, 8, 4, '#5a3424', 1.5); bricks(f.mR, 8, 4, '#4a2a1c', 1.5);
  for (let k = 0; k < 10; k++){ const u = R(0.05, 0.85), v = R(0.05, 0.9); line(f.mL(u, v), f.mL(u + 0.1, v), '#c2906a', 1.6); }
  const om = f.mR; poly([om(0.2, 0.12), om(0.8, 0.12), om(0.8, 0.5), om(0.5, 0.62), om(0.2, 0.5)], '#2a0e06', 2);
  glow(...om(0.5, 0.3), 45, 'rgba(255,120,30,A)', 0.7);
  const [fx, fy] = om(0.5, 0.18); flame(fx, fy + 4, 0.55);
  box(x + 0.06, y + 0.08, 105, 0.12, 0.14, 26, '#7a4a33', {lw: 2}); // chimney stub
  // hanging bag
  line(P(1.62, 3.62, 168), P(1.62, 3.62, 120), '#2a1a10', 2);
  poly([P(1.62, 3.58, 122), P(1.62, 3.68, 122), P(1.62, 3.7, 82), P(1.62, 3.56, 82)], '#8a4a2a', 2);
  // front posts
  pole(1.82, 3.35, 160, 0.07, '#5a3a24');
  pole(1.82, 4.0, 160, 0.07, '#5a3a24');
  // plank roof (sloped)
  const r0 = P(1.12, 3.25, 182), r1 = P(1.95, 3.25, 158), r2 = P(1.95, 4.12, 158), r3 = P(1.12, 4.12, 182);
  poly([r3, r2, [r2[0], r2[1] + 12], [r3[0], r3[1] + 12]], '#4e321f', 2.5);
  poly([r2, r1, [r1[0], r1[1] + 12], [r2[0], r2[1] + 12]], '#3c2516', 2.5);
  poly([r0, r1, r2, r3], '#7a5434', 2.5);
  const rm = fmap(r0, r1, r3);
  for (let k = 1; k < 5; k++) line(rm(0, k / 5), rm(1, k / 5), '#3a2414', 2);
  for (let k = 0; k < 5; k++){ const v = (k + 0.5) / 5; line(rm(0.05, v - 0.05), rm(0.6, v - 0.05), '#98704a', 2); }
  for (let k = 0; k < 5; k++){ const u = R(0.2, 0.8); line(rm(u, k / 5 + 0.02), rm(u, (k + 1) / 5 - 0.02), '#3a2414', 1.5); }
}
function anvil(x, y){
  const [bx, by] = P(x, y, 0);
  ell(bx + 6, by + 3, 30, 11, 'rgba(30,20,10,.3)');
  // stump
  path([[bx - 18, by - 2], [bx - 18, by - 30], [bx + 18, by - 30], [bx + 18, by - 2]]); g.fillStyle = '#6a4228'; g.fill(); stroke(2.2);
  ell(bx, by - 2, 18, 7, null); ell(bx, by - 30, 18, 7, '#b88a5a', 2.2); ell(bx, by - 30, 10, 4, null, 1.2, '#7a5232');
  // anvil
  poly([[bx - 8, by - 34], [bx + 8, by - 34], [bx + 10, by - 44], [bx - 10, by - 44]], '#3a3c42', 2);
  poly([[bx - 24, by - 44], [bx + 20, by - 44], [bx + 14, by - 54], [bx - 14, by - 54], [bx - 30, by - 50]], '#4a4d55', 2);
  line([bx - 14, by - 53], [bx + 12, by - 53], '#8a8f9a', 2);
  // hammer
  oline([bx + 4, by - 56], [bx + 20, by - 70], '#8a5a34', 3, 1.5);
  poly([[bx + 14, by - 76], [bx + 26, by - 66], [bx + 22, by - 62], [bx + 10, by - 72]], '#4a4d55', 1.8);
}
function firepit(x, y, s = 1){
  const [bx, by] = P(x, y, 0);
  ell(bx, by - 6, 30 * s, 13 * s, '#6c5a4a', 2.5);
  for (let k = 0; k < 10; k++){ const a = k / 10 * Math.PI * 2; ell(bx + Math.cos(a) * 26 * s, by - 6 + Math.sin(a) * 11 * s, 7 * s, 4.5 * s, k % 2 ? '#8b8a84' : '#a09e96', 1.6); }
  ell(bx, by - 8, 19 * s, 8 * s, '#2a140a', 2);
  glow(bx, by - 8, 40 * s, 'rgba(255,90,20,A)', 0.5);
  flame(bx, by - 6, 0.75 * s);
}
function bench(x, y, alongX){
  const w = alongX ? 0.42 : 0.12, d = alongX ? 0.12 : 0.42;
  ell(...P(x + w / 2 + 0.03, y + d / 2 + 0.03, 0), 40, 16, 'rgba(30,20,10,.3)');
  const L = (lx, ly) => box(lx, ly, 0, 0.04, 0.04, 22, '#4c301c', {lw: 1.8});
  if (alongX){ L(x + 0.03, y + 0.03); L(x + w - 0.07, y + 0.03); L(x + 0.03, y + d - 0.07); L(x + w - 0.07, y + d - 0.07); }
  else { L(x + 0.03, y + 0.03); L(x + 0.03, y + d - 0.07); L(x + w - 0.07, y + 0.03); L(x + w - 0.07, y + d - 0.07); }
  const s = box(x, y, 22, w, d, 8, '#7d5534', {t: '#9c6e46'});
  planks(s.mT, 2, '#4a2e1a', 1.6, alongX ? 'h' : 'v');
  if (!alongX){ // back rest along back side
    box(x, y + 0.02, 30, 0.03, d - 0.04, 6, '#4c301c', {lw: 1.8});
    const br = box(x - 0.01, y, 52, 0.04, d, 22, '#7d5534', {r: '#6a462a'});
    line(br.mR(0, 0.5), br.mR(1, 0.5), '#4a2e1a', 1.5);
  }
}
function campfire(){
  const cx = 2.95, cy = 2.95;
  // raised lighter clearing
  const [px, py] = P(cx, cy, 0);
  blob(px, py + 9, 140, 14, 0.08, 0.5); g.fillStyle = '#6a3c1c'; g.fill(); stroke(2.5);
  blob(px, py, 140, 14, 0.08, 0.5); g.fillStyle = '#b48058'; g.fill(); stroke(2.5);
  seed(901); for (let k = 0; k < 20; k++) pebble(px + R(-110, 110), py + R(-45, 45), R(2, 4));
  g.save(); blob(px, py, 138, 14, 0.08, 0.5); g.clip(); for (let k = 0; k < 6; k++){ blob(px + R(-100, 100), py + R(-40, 40), R(20, 40), 8, 0.3, 0.5); g.fillStyle = 'rgba(150,100,60,.35)'; g.fill(); } g.restore();
}
function campfireCenter(){
  const cx = 2.95, cy = 2.95; const [bx, by] = P(cx, cy, 0);
  // radiating logs
  for (let k = 0; k < 9; k++){ const a = k / 9 * Math.PI * 2 + 0.2; const a0 = [bx + Math.cos(a) * 14, by + Math.sin(a) * 6], a1 = [bx + Math.cos(a) * 46, by + Math.sin(a) * 20]; oline(a0, a1, k % 2 ? '#6a4026' : '#7d5030', 7, 2); ell(a1[0], a1[1], 4, 3.5, '#c89a66', 1.5); }
  ell(bx, by, 20, 9, '#2a140a', 2);
  glow(bx, by - 10, 90, 'rgba(255,120,30,A)', 0.55);
  // tripod + pot
  for (const [dx, dy] of [[-30, 6], [28, 8], [2, -14]]) oline([bx + dx, by + dy], [bx, by - 62], '#4a2e1a', 3, 1.5);
  line([bx, by - 62], [bx, by - 46], '#222', 2);
  flame(bx, by - 2, 0.9);
  path([[bx - 20, by - 44], [bx + 20, by - 44], [bx + 16, by - 20], [bx - 16, by - 20]]);
  g.beginPath(); g.moveTo(bx - 20, by - 44); g.quadraticCurveTo(bx - 24, by - 18, bx, by - 16); g.quadraticCurveTo(bx + 24, by - 18, bx + 20, by - 44); g.closePath(); g.fillStyle = '#26282c'; g.fill(); stroke(2.2);
  ell(bx, by - 44, 20, 6, '#3c3f45', 2.2); ell(bx, by - 44, 15, 4, '#7a5a3a');
  line([bx - 12, by - 36], [bx - 10, by - 24], '#55585f', 2.5);
}
function tent(){
  const x = 3.62, y = 1.55, w = 0.78, d = 0.72;
  ell(...P(x + w / 2 + 0.06, y + d / 2 + 0.06, 0), 150, 55, 'rgba(30,20,10,.3)');
  const pf = box(x, y, 0, w, d, 14, '#7a5232', {t: '#93683f'});
  planks(pf.mT, 6, '#4a2e1a', 1.6, 'v');
  // back canvas wall at x side (facing +x)
  const bw = [P(x + 0.03, y + 0.03, 14), P(x + 0.03, y + d - 0.03, 14), P(x + 0.03, y + d - 0.03, 150), P(x + 0.03, y + 0.03, 150)];
  poly(bw, '#c9b384', 2.2);
  const wm = fmap(bw[0], bw[1], bw[3]); for (let k = 1; k < 4; k++) line(wm(k / 4, 0), wm(k / 4 + 0.03, 1), '#a8915f', 2);
  // back wall along y side (facing +y)
  const bw2 = [P(x + 0.03, y + 0.03, 14), P(x + w - 0.03, y + 0.03, 14), P(x + w - 0.03, y + 0.03, 145), P(x + 0.03, y + 0.03, 150)];
  poly(bw2, '#dcc897', 2.2);
  pole(x + 0.03, y + 0.03, 168, 0.045, '#6a4428');
  // bed frame + blanket
  const bf = box(x + 0.1, y + 0.12, 14, 0.42, 0.24, 18, '#5a3a22');
  const bl = box(x + 0.12, y + 0.13, 32, 0.38, 0.22, 7, '#4f6352', {t: '#5e7562'});
  box(x + 0.12, y + 0.14, 39, 0.1, 0.2, 9, '#ece4cc', {lw: 2});
  box(x + 0.1, y + 0.12, 14, 0.04, 0.24, 50, '#5a3a22', {lw: 2}); // headboard
  // second bed
  box(x + 0.1, y + 0.44, 14, 0.42, 0.22, 18, '#5a3a22');
  box(x + 0.12, y + 0.45, 32, 0.38, 0.2, 7, '#5a6b4a', {t: '#6a7d58'});
  box(x + 0.12, y + 0.46, 39, 0.1, 0.18, 9, '#ece4cc', {lw: 2});
  box(x + 0.1, y + 0.44, 14, 0.04, 0.22, 50, '#5a3a22', {lw: 2});
  pole(x + 0.03, y + d - 0.03, 160, 0.045, '#6a4428');
  pole(x + w - 0.03, y + 0.03, 150, 0.045, '#6a4428');
  // clothes line with drying cloths (front, along y)
  const lx = x + w - 0.08;
  const a = P(lx, y + 0.03, 118), b2 = P(lx, y + d - 0.03, 112);
  line(a, b2, '#2a1a10', 1.8);
  seed(77);
  for (let k = 0; k < 6; k++){ const t = 0.12 + k * 0.14; const yy = y + 0.03 + (d - 0.06) * t; const hh = R(26, 40); poly([P(lx, yy, 118 - t * 6), P(lx, yy + 0.08, 118 - (t + 0.1) * 6), P(lx, yy + 0.08, 118 - hh), P(lx, yy + 0.04, 118 - hh - 5), P(lx, yy, 118 - hh)], k % 3 === 1 ? '#d9cfb4' : '#efe8d4', 1.8); }
  pole(x + w - 0.03, y + d - 0.03, 145, 0.045, '#6a4428');
  // steps
  box(x + w, y + d - 0.28, 0, 0.1, 0.2, 7, '#7a5232', {lw: 2});
  // roof canvas
  cloth([P(x - 0.04, y - 0.04, 178), P(x + w + 0.08, y - 0.04, 158), P(x + w + 0.08, y + d + 0.04, 158), P(x - 0.04, y + d + 0.04, 178)], '#e9d7a8', 12);
  // front flap valance
  const f1 = P(x + w + 0.08, y - 0.04, 158), f2 = P(x + w + 0.08, y + d + 0.04, 158);
  g.beginPath(); g.moveTo(f1[0], f1[1]); g.lineTo(f2[0], f2[1]); g.lineTo(f2[0], f2[1] + 16);
  for (let k = 1; k <= 6; k++){ const t = 1 - k / 6; g.quadraticCurveTo(f1[0] + (f2[0] - f1[0]) * (t + 1 / 12), f1[1] + (f2[1] - f1[1]) * (t + 1 / 12) + 26, f1[0] + (f2[0] - f1[0]) * t, f1[1] + (f2[1] - f1[1]) * t + 16); }
  g.closePath(); g.fillStyle = '#d9c491'; g.fill(); stroke(2.2);
}
function desk(){
  const x = 3.62, y = 3.6;
  ell(...P(4.0, 4.05, 0), 120, 45, 'rgba(30,20,10,.3)');
  // rug
  const rg = [P(3.85, 3.85, 1), P(4.35, 3.85, 1), P(4.35, 4.35, 1), P(3.85, 4.35, 1)];
  poly(rg, '#5c3a26', 2.2); const rgm = fmap(rg[0], rg[1], rg[3]); for (let k = 1; k < 6; k++) line(rgm(k / 6, 0.05), rgm(k / 6, 0.95), '#3e2416', 1.5);
  pole(x, y, 160, 0.06, '#5a3a24');
  // bookshelf
  const sh = box(x + 0.02, y + 0.06, 0, 0.16, 0.5, 110, '#5a3a22', {t: '#7a5232'});
  seed(55);
  for (let r = 0; r < 4; r++){ const v0 = r / 4 + 0.03, v1 = (r + 1) / 4 - 0.03; let u = 0.04; while (u < 0.92){ const bw = R(0.05, 0.1); poly(quadUV(sh.mR, u, v0, Math.min(u + bw, 0.96), v1 - R(0, 0.06)), pick(['#7a2a22', '#2e4a5a', '#6a5a2a', '#4a3a6a', '#2f5a36', '#8a6a3a']), 1.4); u += bw + 0.01; } line(sh.mR(0, v1 + 0.03), sh.mR(1, v1 + 0.03), '#2a1a10', 2.5); }
  // table
  for (const [lx, ly] of [[3.92, 3.9], [4.28, 3.9], [3.92, 4.3], [4.28, 4.3]]) box(lx, ly, 0, 0.04, 0.04, 52, '#4c301c', {lw: 1.8});
  const tb = box(3.88, 3.86, 52, 0.46, 0.5, 9, '#7d5534', {t: '#9a6c44'});
  planks(tb.mT, 4, '#5a3a22', 1.4, 'v');
  // items on table: books, scroll, lantern
  box(3.95, 3.95, 61, 0.12, 0.16, 8, '#7a2a22', {lw: 1.6}); box(3.96, 3.96, 69, 0.1, 0.14, 7, '#2e4a5a', {lw: 1.6});
  const [sx, sy] = P(4.15, 4.15, 64); ell(sx, sy, 20, 7, '#efe4c4', 1.8); line([sx - 12, sy], [sx + 12, sy - 1], '#9a8a6a', 1.2);
  const [lx2, ly2] = P(4.25, 3.95, 61); poly([[lx2 - 7, ly2], [lx2 + 7, ly2], [lx2 + 6, ly2 - 18], [lx2 - 6, ly2 - 18]], '#ffcf6a', 1.8); poly([[lx2 - 9, ly2 - 18], [lx2 + 9, ly2 - 18], [lx2, ly2 - 26]], '#3a3c42', 1.8); glow(lx2, ly2 - 9, 40, 'rgba(255,200,80,A)', 0.45);
  // chair
  for (const [lx, ly] of [[4.42, 4.02], [4.52, 4.02], [4.42, 4.12], [4.52, 4.12]]) box(lx, ly, 0, 0.025, 0.025, 30, '#4c301c', {lw: 1.5});
  box(4.4, 4.0, 30, 0.16, 0.16, 6, '#7d5534', {t: '#9a6c44', lw: 2});
  pole(x, y + 0.62, 160, 0.06, '#5a3a24'); pole(x + 0.62, y + 0.62, 125, 0.06, '#5a3a24'); pole(x + 0.62, y, 125, 0.06, '#5a3a24');
  // sloped canvas
  cloth([P(x - 0.06, y - 0.06, 172), P(x + 0.72, y - 0.06, 132), P(x + 0.72, y + 0.7, 132), P(x - 0.06, y + 0.7, 172)], '#e4d2a2', 12);
  const pm = fmap(P(x - 0.06, y - 0.06, 172), P(x + 0.72, y - 0.06, 132), P(x - 0.06, y + 0.7, 172));
  poly(quadUV(pm, 0.08, 0.1, 0.45, 0.45), '#5a6a3a', 1.8); // green patch
}

function drawMap(ctx, extraObjs = []){
  setCtx(ctx);
  ctx.fillStyle = '#23292a'; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  if (!plates.length) buildPlates();
  for (const p of plates) drawPlate(p);
  campfire();
  const objs = [];
  // forest
  seed(321);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++){
    if (!isForest(i, j)) continue;
    const n = (i === 0 && j === 0) ? 4 : 4 + Math.floor(R(0, 3));
    for (let k = 0; k < n; k++){
      let tx = i + R(0.18, 0.82), ty = j + R(0.18, 0.82);
      if (i === 0 && j > 0) tx = R(0.15, 0.7); if (j === 0 && i > 0) ty = R(0.15, 0.7);
      const s = R(0.82, 1.12);
      objs.push({d: tx + ty, f: () => pine(tx, ty, s)});
    }
  }
  seed(5);
  fenceLine(objs, [1.08, 1.55], [1.08, 4.92], 0.105);
  fenceLine(objs, [1.55, 1.08], [4.92, 1.08], 0.105);
  objs.push({d: 1.75 + 0.225 + 1.55 + 0.21, f: mine});
  objs.push({d: 2.75 + 1.75, f: () => boulder(2.62, 1.82, 0.95)});
  objs.push({d: 1.6 + 3.7, f: forge});
  objs.push({d: 2.0 + 3.55, f: () => anvil(2.08, 3.5)});
  objs.push({d: 1.92 + 3.98, f: () => firepit(1.95, 3.98)});
  objs.push({d: 2.62 + 2.85, f: () => bench(2.55, 2.68, false)});
  objs.push({d: 5.9, f: campfireCenter});
  objs.push({d: 2.95 + 3.28, f: () => bench(2.82, 3.22, true)});
  objs.push({d: 4.0 + 1.9, f: tent});
  objs.push({d: 8.9, f: () => { g.save(); g.translate(0, 0.9 * ISO.HH); desk(); g.restore(); }});
  objs.push(...extraObjs);
  objs.sort((a, b) => a.d - b.d);
  for (const o of objs) o.f();
}
