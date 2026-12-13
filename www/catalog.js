// ===== Catalog of standalone isometric models (houses, buildings, stations, NPC) =====
Z = () => 0;

// ---- wood: each board is its own piece (tone, grain, knots, bevel, nails, weathering) ----
function woodPlanks(m, n, col, seedv, opt = {}){
  seed(seedv); const cuts = [0]; for (let k = 1; k < n; k++) cuts.push(k / n + R(-0.25, 0.25) / n); cuts.push(1);
  for (let k = 0; k < n; k++){
    const v0 = cuts[k], v1 = cuts[k + 1];
    const weath = R(0, 1); let c = shade(col, R(0.9, 1.08)); if (weath > 0.75) c = mix(c, '#8a8478', 0.3); // some boards greyed by sun
    const q = quadUV(m, 0, v0, 1, v1); poly(q, c, 0);
    // grain: long wavy strokes along the board
    g.save(); path(q); g.clip();
    for (let t = 0; t < 3; t++){ const vv = v0 + (v1 - v0) * R(0.2, 0.8); const ph = R(0, 6); g.beginPath(); for (let u = 0; u <= 1.001; u += 0.05){ const p = m(u, vv + Math.sin(u * 9 + ph) * (v1 - v0) * 0.08); u ? g.lineTo(...p) : g.moveTo(...p); } g.lineWidth = 1; g.strokeStyle = shade(c, 0.8); g.globalAlpha = 0.7; g.stroke(); g.globalAlpha = 1; }
    if (rnd() < 0.35){ const p = m(R(0.15, 0.85), (v0 + v1) / 2); const r = (Math.hypot(...[0, 1].map(i => m(0, v1)[i] - m(0, v0)[i]))) * 0.22; ell(p[0], p[1], r * 1.6, r, shade(c, 0.62)); ell(p[0], p[1], r * 0.8, r * 0.5, shade(c, 0.45)); g.beginPath(); g.ellipse(p[0], p[1], r * 2.4, r * 1.5, 0, 0, 6.283); g.lineWidth = 0.8; g.strokeStyle = shade(c, 0.75); g.stroke(); }
    // bevel: lit top edge, shadowed bottom edge
    line(m(0, v1 - (v1 - v0) * 0.12), m(1, v1 - (v1 - v0) * 0.12), shade(c, 1.18), 1.1);
    g.restore();
    // gap between boards
    line(m(0, v0), m(1, v0), opt.gap || 'rgba(30,14,6,.75)', 1.5);
    // nails at both ends
    for (const u of [0.04, 0.96]){ const p = m(u, (v0 + v1) / 2); ell(p[0], p[1], 1.4, 1.4, '#2a2420'); ell(p[0] - 0.4, p[1] - 0.4, 0.6, 0.6, 'rgba(255,230,190,.6)'); }
    // occasional split at the board end
    if (rnd() < 0.3){ const u = rnd() < 0.5 ? 0.0 : 0.88; line(m(u, (v0 + v1) / 2), m(u + 0.12, (v0 + v1) / 2 + (v1 - v0) * 0.1), 'rgba(30,14,6,.6)', 1); }
  }
  // weathering: damp/dirt at the bottom, sun-bleach at the top
  const a = m(0.5, 0), b = m(0.5, 0.35); const gr = g.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(60,30,15,.45)'); gr.addColorStop(1, 'rgba(60,30,15,0)'); path(quadUV(m, 0, 0, 1, 0.35)); g.fillStyle = gr; g.fill();
  // rain streaks under the eave
  for (let k = 0; k < 5; k++){ const u = R(0.05, 0.95); const p0 = m(u, 1), p1 = m(u, R(0.6, 0.85)); const gr2 = g.createLinearGradient(p0[0], p0[1], p1[0], p1[1]); gr2.addColorStop(0, 'rgba(40,20,10,.3)'); gr2.addColorStop(1, 'rgba(40,20,10,0)'); line(p0, p1, gr2, R(2, 4)); }
}
// ---- volume helpers ----
function faceGrad(m, top = 'rgba(255,220,170,0)', bot = 'rgba(30,12,6,.38)', v0 = 0, v1 = 0.45){
  const q = quadUV(m, 0, v0, 1, v1 > v0 ? 1 : 1); const a = m(0.5, 0), b = m(0.5, v1);
  const gr = g.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, bot); gr.addColorStop(1, top);
  path(quadUV(m, 0, 0, 1, 1)); g.fillStyle = gr; g.fill();
}
function edgeLight(m){ line(m(0, 0.02), m(0, 0.98), 'rgba(255,225,170,.45)', 2); }
function contact(x, y, w, d, z = 0){ // soft ambient-occlusion pad under a footprint
  g.save(); g.filter = 'blur(6px)'; poly([P(x - 0.05, y - 0.05, z), P(x + w + 0.18, y - 0.05, z), P(x + w + 0.18, y + d + 0.18, z), P(x - 0.05, y + d + 0.18, z)], 'rgba(35,15,8,.42)', 0); g.restore();
}
function plate(w, d){
  const t = [P(0, 0, 0), P(w, 0, 0), P(w, d, 0), P(0, d, 0)];
  poly([t[3], t[2], [t[2][0], t[2][1] + 14], [t[3][0], t[3][1] + 14]], '#b96d3c', 2.2);
  poly([t[2], t[1], [t[1][0], t[1][1] + 14], [t[2][0], t[2][1] + 14]], '#7e4029', 2.2);
  poly(t, '#d6a362', 2.2);
  const m = fmap(t[0], t[1], t[3]); seed(w * 31 + d * 7);
  g.save(); path(t); g.clip(); for (let k = 0; k < 12 * w * d; k++){ const [x, y] = m(R(0, 1), R(0, 1)); blob(x, y, R(16, 40), 8, 0.3, 0.5); g.fillStyle = pick(['#c8955a', '#e0b070', '#cf9c5e']); g.globalAlpha = 0.4; g.fill(); g.globalAlpha = 1; }
  for (let k = 0; k < 18 * w * d; k++){ const [x, y] = m(R(0.04, 0.96), R(0.04, 0.96)); pebble(x, y, R(1.5, 3.5)); }
  g.restore(); poly(t, null, 2.2);
}
function walls(x, y, z, w, d, h, col, planksN = 7){
  const b = box(x, y, z, w, d, h, col, {noTop: true, l: shade(col, 0.95), r: shade(col, 0.66)});
  woodPlanks(b.mL, planksN, shade(col, 0.95), Math.floor(x * 100 + y * 13)); woodPlanks(b.mR, planksN, shade(col, 0.66), Math.floor(x * 100 + y * 13) + 7);
  path(quadUV(b.mL, 0, 0, 1, 1)); stroke(2.2); path(quadUV(b.mR, 0, 0, 1, 1)); stroke(2.2);
  faceGrad(b.mL); faceGrad(b.mR, 'rgba(0,0,0,0)', 'rgba(20,8,4,.35)');
  edgeLight(b.mL);
  for (const [cx, cy] of [[x + w, y + d], [x, y + d], [x + w, y]]){ oline(P(cx, cy, z), P(cx, cy, z + h), shade(col, 0.82), 6, 1.6); line(P(cx - 0.01, cy, z + 2), P(cx - 0.01, cy, z + h - 2), shade(col, 1.15), 1.6); }
  return b;
}
function windowOn(m, u0, v0, u1, v1, lit = true){
  poly(quadUV(m, u0 - 0.03, v0 - 0.04, u1 + 0.03, v1 + 0.05), '#4a2e1a', 2);
  poly(quadUV(m, u0, v0, u1, v1), lit ? '#ffcf6a' : '#3a4a5a', 1.8);
  if (lit){ poly(quadUV(m, u0, v0 + (v1 - v0) * 0.55, u1, v1), '#ffe9a8', 0); glow(...m((u0 + u1) / 2, (v0 + v1) / 2), 40, 'rgba(255,190,90,A)', 0.4); }
  line(m((u0 + u1) / 2, v0), m((u0 + u1) / 2, v1), '#4a2e1a', 2); line(m(u0, (v0 + v1) / 2), m(u1, (v0 + v1) / 2), '#4a2e1a', 2);
  poly(quadUV(m, u0 - 0.05, v0 - 0.06, u1 + 0.05, v0 - 0.02), '#6a4428', 1.4); // sill
}
function doorOn(m, u0, u1, v1, col = '#5a341c'){
  poly(quadUV(m, u0 - 0.03, 0, u1 + 0.03, v1 + 0.05), '#3a2212', 2);
  poly(quadUV(m, u0, 0, u1, v1), col, 1.8); planks(fmap(m(u0, 0), m(u1, 0), m(u0, v1)), 3, shade(col, 0.7), 1.2, 'v');
  ell(...m(u1 - 0.04, v1 * 0.45), 1.8, 1.8, '#d8b04a', 1);
}
// gable roof along x (ridge parallel to x)
function roofX(x, y, z, w, d, rh, col, opt = {}){
  const ov = opt.ov ?? 0.08, th = 7;
  const g1 = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d / 2, z + rh)];
  poly(g1, opt.gable || shade(opt.wall || '#7a5232', 0.6), 2.2);
  planks(fmap(g1[0], g1[1], [g1[2][0], g1[2][1]]), 4, 'rgba(0,0,0,.25)', 1.2, 'v');
  if (opt.gableWin) { const c = P(x + w, y + d / 2, z + rh * 0.35); ell(c[0], c[1], 7, 8, '#ffcf6a', 2); glow(c[0], c[1], 25, 'rgba(255,190,90,A)', 0.4); }
  const back = [P(x - ov, y - ov, z - 4), P(x + w + ov, y - ov, z - 4), P(x + w + ov, y + d / 2, z + rh), P(x - ov, y + d / 2, z + rh)];
  poly(back, shade(col, 0.72), 2.4);
  const front = [P(x - ov, y + d / 2, z + rh), P(x + w + ov, y + d / 2, z + rh), P(x + w + ov, y + d + ov, z - 4), P(x - ov, y + d + ov, z - 4)];
  // thickness on the eave and the gable edge
  poly([front[3], front[2], [front[2][0], front[2][1] + th], [front[3][0], front[3][1] + th]], shade(col, 0.55), 2.2);
  poly([front[1], front[2], [front[2][0], front[2][1] + th], [front[1][0], front[1][1] + th]], shade(col, 0.45), 2.2);
  poly(front, col, 2.4);
  const fm = fmap(front[0], front[1], front[3]);
  const gr = g.createLinearGradient(...fm(0.5, 0), ...fm(0.5, 1)); gr.addColorStop(0, 'rgba(255,230,180,.25)'); gr.addColorStop(1, 'rgba(40,15,5,.2)');
  path(front); g.fillStyle = gr; g.fill();
  if (opt.tin){ for (let k = 1; k < 9; k++) line(fm(k / 9, 0), fm(k / 9, 1), shade(col, 0.78), 1.6); seed(9); for (let k = 0; k < 4; k++){ const u = R(0.05, 0.85); poly(quadUV(fm, u, 0.02, u + 0.1, 0.98), 'rgba(110,50,25,.22)', 0); } }
  else { const rows = 5; for (let r = 1; r <= rows; r++){ const v = r / (rows + 0.3); line(fm(0, v), fm(1, v), shade(col, 0.7), 1.6); for (let k = 0; k < 10; k++){ const u = (k + (r % 2) * 0.5) / 10; line(fm(u, v - 1 / (rows + 0.3)), fm(u, v), shade(col, 0.75), 1.2); } } }
  line(front[0], front[1], shade(col, 1.35), 3.5);
  path(front); stroke(2.4);
  return fm;
}
function chimney(x, y, zBase, h, col = '#8a7a6a'){
  const b = box(x, y, zBase, 0.12, 0.12, h, col, {lw: 2}); bricks(b.mL, 5, 2, shade(col, 0.7), 1.2); bricks(b.mR, 5, 2, shade(col, 0.55), 1.2);
  box(x - 0.015, y - 0.015, zBase + h, 0.15, 0.15, 6, shade(col, 0.8), {lw: 1.8});
  smoke(...P(x + 0.06, y + 0.06, zBase + h + 10));
}
function porch(x, y, w, d, z, h){
  const p = box(x, y, 0, w, d, z, '#7a5232', {t: '#9a6c44'}); planks(p.mT, 8, '#5a3a22', 1.3, 'v');
  for (const yy of [y + 0.03, y + d - 0.03]) poleZ(x + w - 0.03, yy, z, h, 0.045, '#6a4428');
  for (let k = 0; k < 3; k++) box(x + w, y + d * 0.35, 0, 0.06 + k * 0, d * 0.3, z - k * (z / 3), '#8a5e3a', {lw: 1.6});
}

// ---- HOUSE LEVELS ----
function houseShack(){ // Халупа
  contact(0.45, 0.5, 0.75, 0.65);
  const w = walls(0.45, 0.5, 0, 0.75, 0.62, 52, '#7a5a3a', 6);
  poly(quadUV(w.mL, 0.1, 0.55, 0.3, 0.8), '#5a4a3a', 1.6); // board patch
  doorOn(w.mR, 0.3, 0.68, 0.78, '#4a2e1a'); windowOn(w.mL, 0.55, 0.42, 0.82, 0.72, true);
  roofX(0.45, 0.5, 52, 0.75, 0.62, 30, '#8a6a5a', {tin: true, wall: '#7a5a3a'});
  box(0.38, 1.18, 0, 0.0, 0.0, 0, '#000', {lw: 0});
  barrel(1.32, 0.62, 0); crate(1.3, 0.85, 0, 0.14);
  const [px, py] = P(0.4, 1.0, 0); line([px - 6, py], [px - 2, py - 26], '#5a3a22', 3); line([px + 4, py], [px + 0, py - 30], '#5a3a22', 3); // leaning planks
}
function houseHata(){ // Хата
  contact(0.35, 0.4, 0.95, 0.8);
  box(0.32, 0.37, 0, 1.01, 0.86, 10, '#8a8378', {lw: 2});
  const w = walls(0.35, 0.4, 10, 0.95, 0.8, 62, '#9a6a40');
  doorOn(w.mR, 0.36, 0.64, 0.78); windowOn(w.mL, 0.15, 0.38, 0.38, 0.72); windowOn(w.mL, 0.62, 0.38, 0.85, 0.72);
  const fm = roofX(0.35, 0.4, 72, 0.95, 0.8, 46, '#9a4e2e', {wall: '#9a6a40', gableWin: false});
  chimney(0.55, 0.5, 95, 40);
  // bench + plant pot
  box(0.6, 1.24, 0, 0.4, 0.08, 16, '#7a5232', {lw: 1.8}); crate(1.36, 1.05, 0, 0.12, '#a87a48');
}
function houseSadyba(){ // Садиба
  contact(0.2, 0.2, 1.55, 1.3);
  box(0.17, 0.17, 0, 1.06, 1.36, 12, '#8a8378', {lw: 2});
  // side wing (behind, lower)
  const w2 = walls(1.23, 0.25, 0, 0.5, 0.55, 54, '#8a5a36');
  windowOn(w2.mR, 0.3, 0.38, 0.7, 0.72); roofX(1.23, 0.25, 54, 0.5, 0.55, 30, '#7a6a5a', {tin: true, wall: '#8a5a36'});
  const w = walls(0.2, 0.2, 12, 1.0, 1.3, 70, '#a8784a', 8);
  windowOn(w.mL, 0.12, 0.38, 0.32, 0.72); windowOn(w.mL, 0.68, 0.38, 0.88, 0.72);
  doorOn(w.mR, 0.42, 0.6, 0.8); windowOn(w.mR, 0.12, 0.4, 0.28, 0.72); windowOn(w.mR, 0.75, 0.4, 0.9, 0.72);
  porch(1.2, 0.35, 0.28, 1.0, 12, 64);
  const fm = roofX(0.2, 0.2, 82, 1.0, 1.3, 58, '#6a7a5a', {wall: '#a8784a', gableWin: true});
  // porch roof
  const pr = [P(1.18, 0.3, 84), P(1.55, 0.3, 74), P(1.55, 1.4, 74), P(1.18, 1.4, 84)]; poly(pr, '#5a6a4a', 2.2); const pm = fmap(pr[0], pr[1], pr[3]); for (let k = 1; k < 8; k++) line(pm(0, k / 8), pm(1, k / 8), '#4a5a3a', 1.4);
  poly([pr[3], pr[2], [pr[2][0], pr[2][1] + 6], [pr[3][0], pr[3][1] + 6]], '#3a4a2a', 2);
  chimney(0.35, 0.4, 112, 46); chimney(0.4, 1.2, 100, 40);
  // fence bit and barrels
  for (let k = 0; k < 5; k++) poleZ(0.2 + k * 0.12, 1.65, 0, 26, 0.03);
  oline(P(0.2, 1.65, 20), P(0.68, 1.65, 20), '#7a5232', 3, 1.4);
  barrel(1.72, 1.15, 0);
}
function housePride(){ // Дім гордості
  contact(0.1, 0.1, 1.75, 1.55);
  box(0.07, 0.07, 0, 1.36, 1.56, 14, '#9a9286', {lw: 2});
  // stone ground floor with display windows
  const s = box(0.1, 0.1, 14, 1.3, 1.5, 70, '#b8ae9e', {noTop: true, l: '#c4baa8', r: '#8e8676'});
  bricks(s.mL, 5, 6, '#8a8272', 1.4); bricks(s.mR, 5, 6, '#6a6458', 1.4); faceGrad(s.mL); faceGrad(s.mR);
  const vitr = (m, u0, u1) => { poly(quadUV(m, u0 - 0.03, 0.12, u1 + 0.03, 0.86), '#5a3a22', 2); poly(quadUV(m, u0, 0.16, u1, 0.82), '#2a3a3a', 1.6);
    const c = m((u0 + u1) / 2, 0.36); for (const [dx, col] of [[-10, '#2fd27a'], [0, '#e0244a'], [10, '#2f6fe0']]){ poly([[c[0] + dx, c[1] - 12], [c[0] + dx + 5, c[1] - 6], [c[0] + dx, c[1]], [c[0] + dx - 5, c[1] - 6]], col, 1.2); glow(c[0] + dx, c[1] - 6, 16, 'rgba(255,240,200,A)', 0.35); }
    line(m(u0, 0.3), m(u1, 0.3), '#c9a03a', 2); poly(quadUV(m, u0, 0.6, u1, 0.82), 'rgba(255,255,255,.15)', 0); };
  vitr(s.mL, 0.08, 0.42); vitr(s.mL, 0.58, 0.92); vitr(s.mR, 0.62, 0.92);
  doorOn(s.mR, 0.2, 0.46, 0.84, '#6a2a1a');
  // gold trim line
  line(s.mL(0, 1), s.mL(1, 1), '#d8b04a', 4); line(s.mR(0, 1), s.mR(1, 1), '#b8902a', 4);
  // wooden upper floor
  const u = walls(0.12, 0.12, 84, 1.26, 1.46, 62, '#9a5a34', 7);
  windowOn(u.mL, 0.1, 0.25, 0.3, 0.78); windowOn(u.mL, 0.4, 0.25, 0.6, 0.78); windowOn(u.mL, 0.7, 0.25, 0.9, 0.78);
  windowOn(u.mR, 0.15, 0.25, 0.4, 0.78); windowOn(u.mR, 0.6, 0.25, 0.85, 0.78);
  // balcony on +x side
  const bal = box(1.38, 0.35, 84, 0.18, 1.0, 6, '#7a5232', {t: '#9a6c44'});
  for (let k = 0; k <= 8; k++) poleZ(1.55, 0.37 + k * 0.12, 90, 22, 0.02, '#6a4428');
  oline(P(1.55, 0.37, 112), P(1.55, 1.33, 112), '#c9a03a', 2.5, 1.4);
  const fm = roofX(0.12, 0.12, 146, 1.26, 1.46, 64, '#2f7a5a', {wall: '#9a5a34', gableWin: true});
  chimney(0.3, 0.3, 175, 48, '#9a8a7a');
  // jade banner
  poleZ(1.75, 1.6, 0, 210, 0.04, '#5a3a24'); ell(...P(1.75, 1.6, 214), 5, 5, '#d8b04a', 1.6);
  const f0 = P(1.75, 1.6, 205); g.beginPath(); g.moveTo(...f0); g.quadraticCurveTo(f0[0] + 30, f0[1] - 12, f0[0] + 56, f0[1] + 4); g.lineTo(f0[0] + 52, f0[1] + 38); g.quadraticCurveTo(f0[0] + 28, f0[1] + 22, f0[0], f0[1] + 34); g.closePath(); g.fillStyle = '#1fa86a'; g.fill(); stroke(2); ell(f0[0] + 27, f0[1] + 14, 7, 7, '#d8b04a', 1.6);
  // planters
  for (const yy of [0.3, 1.25]){ box(1.45, yy, 0, 0.14, 0.14, 18, '#8a8378', {lw: 1.8}); const [cx, cy] = P(1.52, yy + 0.07, 20); for (let k = 0; k < 5; k++) line([cx, cy], [cx + R(-10, 10), cy - R(10, 20)], '#5a8a3a', 3); }
}

// ---- OTHER BUILDINGS ----
function mineEntrance(){ // rocky hill (heightfield) with a timber-framed adit
  contact(0.15, 0.15, 1.7, 1.7);
  const hf = (x, y) => { const d = Math.hypot((x - 0.85) / 0.85, (y - 0.8) / 0.8); let h = 120 * Math.pow(Math.max(0, 1 - d), 0.6); h += 25 * Math.exp(-((x - 0.5) ** 2 + (y - 0.55) ** 2) / 0.08) * (d < 1 ? 1 : 0); h += (vnoise(x * 5, y * 5) - 0.5) * 22 * Math.max(0, 1 - d); return Math.max(0, h); };
  const st = 0.1, n = 19; const Lt = [-0.35, 0.75, 0.75];
  const rows = []; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) rows.push([a, b]); rows.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]));
  for (const [a, b] of rows){ const x0 = 0.05 + a * st, y0 = 0.05 + b * st; const A = [x0, y0, hf(x0, y0)], B = [x0 + st, y0, hf(x0 + st, y0)], C = [x0 + st, y0 + st, hf(x0 + st, y0 + st)], D = [x0, y0 + st, hf(x0, y0 + st)];
    if (A[2] + B[2] + C[2] + D[2] < 2) continue;
    for (const [p, q, r] of [[A, B, C], [A, C, D]]){ const u = [q[0] - p[0], q[1] - p[1], (q[2] - p[2]) / ZS], v = [r[0] - p[0], r[1] - p[1], (r[2] - p[2]) / ZS]; let nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0]; if (nz < 0){ nx = -nx; ny = -ny; nz = -nz; } const nl = Math.hypot(nx, ny, nz); const raw = Math.max(0, (nx * Lt[0] + ny * Lt[1] + nz * Lt[2]) / nl / Math.hypot(...Lt)); const lam = raw > 0.82 ? 1.1 : raw > 0.6 ? 0.98 : raw > 0.35 ? 0.82 : 0.66;
      const col = rockCol((p[2] + q[2] + r[2]) / 3, lam); const pts = [P(...p), P(...q), P(...r)]; path(pts); g.fillStyle = col; g.fill(); g.lineWidth = 1; g.strokeStyle = col; g.stroke(); } }
  // silhouette outline: trace the max screen-top per column
  const sil = []; for (let t = 0; t <= 1.0001; t += 0.02){ let best = null; for (let k = 0; k <= 60; k++){ const s2 = k / 60; const x = 0.05 + 1.9 * (t + s2) / 2, y = 0.05 + 1.9 * (s2 - t + 1) / 2; if (x > 1.95 || y > 1.95 || x < 0.05 || y < 0.05) continue; const p = P(x, y, hf(x, y)); if (hf(x, y) > 1 && (!best || p[1] < best[1])) best = p; } if (best) sil.push(best); }
  g.beginPath(); sil.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = 2.4; g.strokeStyle = OL; g.stroke();
  for (let k = 0; k < 14; k++){ const x = R(0.3, 1.5), y = R(0.3, 1.5); const z = hf(x, y); if (z < 20) continue; const p = P(x, y, z); line([p[0] - 6, p[1] + 2], [p[0] + 6, p[1] - 1], 'rgba(80,35,25,.5)', 1.6); }
  // adit: timber box sticking out of the hill on the +y side
  const ax = 0.65, ay = 1.35, aw = 0.42, ad = 0.38, ah = 74;
  const ad1 = box(ax, ay, 0, aw, ad, ah, '#6a4428', {t: '#8a5e3a', l: '#7a5232', r: '#5a3a22'});
  planks(ad1.mR, 4, '#3a2414', 1.4, 'h'); planks(ad1.mT, 4, '#5a3a22', 1.3, 'v');
  poly(quadUV(ad1.mL, 0.16, 0, 0.84, 0.82), '#0b0806', 2); glow(...ad1.mL(0.5, 0.3), 40, 'rgba(255,170,80,A)', 0.3);
  for (const u of [0.1, 0.9]) oline(ad1.mL(u, 0), ad1.mL(u, 1), '#7a5232', 7, 2);
  oline(ad1.mL(0.02, 0.92), ad1.mL(0.98, 0.92), '#8a6242', 8, 2);
  for (let k = 0; k < 4; k++){ const yy = ay + ad + k * 0.12; box(ax + 0.03, yy, 0, 0.36, 0.05, 3, '#6a4428', {lw: 1.4}); }
  for (const dx of [0.1, 0.32]) oline(P(ax + dx, ay + ad, 4), P(ax + dx, 1.95, 4), '#8a8e96', 2.4, 1.4);
  const [lx, ly] = P(ax - 0.02, ay + ad, ah - 6); line([lx, ly - 10], [lx, ly], '#2a1a10', 1.5); poly([[lx - 5, ly], [lx + 5, ly], [lx + 4, ly + 12], [lx - 4, ly + 12]], '#ffcf6a', 1.6); glow(lx, ly + 6, 30, 'rgba(255,200,80,A)', 0.5);
  crystals(1.55, 1.7, 0.5); rock(1.75, 1.2, 0.5, '#a8684a'); rock(0.3, 1.75, 0.45, '#b97a55');
}
function storageBarn(){ // Склад
  contact(0.25, 0.3, 1.4, 1.0);
  const w = walls(0.25, 0.3, 0, 1.3, 0.95, 70, '#8a5a36', 8);
  // big double doors on +x
  poly(quadUV(w.mR, 0.2, 0, 0.8, 0.82), '#5a341c', 2.2); line(w.mR(0.5, 0), w.mR(0.5, 0.82), '#2a1a10', 2);
  for (const [a, b] of [[0.2, 0.5], [0.5, 0.8]]){ line(w.mR(a, 0.05), w.mR(b, 0.77), '#7a5232', 3); line(w.mR(a, 0.77), w.mR(b, 0.05), '#7a5232', 3); }
  windowOn(w.mL, 0.4, 0.5, 0.6, 0.75, false);
  roofX(0.25, 0.3, 70, 1.3, 0.95, 50, '#8a5a4a', {tin: true, wall: '#8a5a36'});
  crate(1.62, 0.4, 0, 0.16); crate(1.62, 0.58, 0, 0.16, '#a87a48'); crate(1.63, 0.45, 26, 0.13, '#8a5e34');
  barrel(1.72, 1.15, 0); barrel(1.55, 1.3, 0); sack(1.0, 1.4, 0); sack(1.15, 1.42, 0);
}
function barrack(){ // Барак
  contact(0.15, 0.55, 1.7, 0.75);
  box(0.12, 0.52, 0, 1.76, 0.76, 8, '#8a8378', {lw: 2});
  const w = walls(0.15, 0.55, 8, 1.7, 0.7, 54, '#7a5a3a', 6);
  for (const u of [0.08, 0.3, 0.52, 0.74]) windowOn(w.mL, u, 0.4, u + 0.13, 0.72, u !== 0.52);
  doorOn(w.mR, 0.3, 0.7, 0.8);
  roofX(0.15, 0.55, 62, 1.7, 0.7, 36, '#6e6a62', {tin: true, wall: '#7a5a3a'});
  chimney(0.4, 0.65, 84, 34); chimney(1.4, 0.65, 84, 34);
  // laundry line + bench
  poleZ(0.3, 1.55, 0, 70, 0.03); poleZ(1.3, 1.55, 0, 70, 0.03); line(P(0.3, 1.55, 68), P(1.3, 1.55, 64), '#2a1a10', 1.5);
  seed(5); for (let k = 0; k < 5; k++){ const x = 0.42 + k * 0.17; poly([P(x, 1.55, 67), P(x + 0.1, 1.55, 67), P(x + 0.1, 1.55, 40), P(x, 1.55, 42)], pick(['#efe8d4', '#c85a4a', '#6a8aa0', '#e8d8a0']), 1.6); }
  box(1.5, 1.32, 0, 0.3, 0.08, 16, '#7a5232', {lw: 1.8});
}
function canteen(){ // Їдальня
  contact(0.2, 0.3, 1.6, 1.1);
  const z0 = 10; const pl = box(0.2, 0.3, 0, 1.5, 1.05, z0, '#7a5232', {t: '#9a6c44'}); planks(pl.mT, 10, '#5a3a22', 1.3, 'v');
  // back wall
  const bw = walls(0.22, 0.32, z0, 0.06, 1.0, 70, '#8a5a36', 6);
  for (const [x, y] of [[0.25, 0.33], [1.67, 0.33], [0.25, 1.32]]) poleZ(x, y, z0, 82, 0.06, '#6a4428');
  // long table with benches
  for (const [lx, ly] of [[0.6, 0.6], [1.3, 0.6], [0.6, 0.95], [1.3, 0.95]]) box(lx, ly, z0, 0.04, 0.04, 30, '#4c301c', {lw: 1.5});
  box(0.55, 0.62, z0, 0.85, 0.06, 18, '#6a4428', {t: '#8a5e3a', lw: 1.8});
  const tb = box(0.55, 0.7, z0 + 30, 0.85, 0.3, 7, '#7d5534', {t: '#a07048'}); planks(tb.mT, 6, '#5a3a22', 1.2, 'v');
  for (const [x, y] of [[0.7, 0.85], [0.95, 0.8], [1.2, 0.88]]){ const [cx, cy] = P(x, y, z0 + 37); ell(cx, cy, 9, 4, '#efe6cf', 1.4); ell(cx, cy, 5, 2, '#b8682a'); }
  box(0.55, 1.05, z0, 0.85, 0.06, 18, '#6a4428', {t: '#8a5e3a', lw: 1.8});
  // cauldron on fire at the open corner
  const [fx, fy] = P(1.5, 1.2, z0); flame(fx, fy, 0.6);
  g.beginPath(); g.moveTo(fx - 18, fy - 34); g.quadraticCurveTo(fx - 22, fy - 8, fx, fy - 6); g.quadraticCurveTo(fx + 22, fy - 8, fx + 18, fy - 34); g.closePath(); g.fillStyle = '#26282c'; g.fill(); stroke(2); ell(fx, fy - 34, 18, 6, '#3c3f45', 2); ell(fx, fy - 34, 13, 4, '#b8682a');
  smoke(fx, fy - 46);
  poleZ(1.67, 1.32, z0, 74, 0.06, '#6a4428');
  cloth([P(0.15, 0.25, 98), P(1.78, 0.25, 90), P(1.78, 1.42, 90), P(0.15, 1.42, 98)], '#c8a86a', 10);
}

// ---- STATIONS ----
function stationCart(){ contact(0.2, 0.3, 1.5, 0.5); rails(0.15, 1.85, 0.55, 0); oreCart(0.75, 0.55); box(1.4, 0.25, 0, 0.3, 0.25, 0, '#000', {lw: 0}); for (let k = 0; k < 6; k++){ const [x, y] = P(1.55 + R(-0.1, 0.1), 0.2 + R(-0.05, 0.05), 0); blob(x, y - 6, R(6, 10), 7, 0.3, 0.7); g.fillStyle = pick(['#6a5e52', '#3fae6a', '#8a7a68']); g.fill(); stroke(1.6); } }
function stationSluice(){ contact(0.2, 0.25, 1.4, 0.8); sluice(0.35, 0.45); barrel(0.2, 0.4, 24); const [bx, by] = P(1.25, 0.95, 0); ell(bx, by, 26, 9, '#4a2e1a'); ell(bx, by - 3, 26, 9, '#7a5232', 2); ell(bx, by - 2, 20, 6, '#5a3a22', 1.4); for (let k = 0; k < 8; k++) ell(bx + R(-14, 14), by - 2 + R(-3, 3), 1.6, 1.2, pick(['#e8c040', '#3fc070'])); sack(1.5, 0.5, 0); }
function stationSaw(){
  contact(0.2, 0.25, 1.5, 0.8);
  const fr = box(0.3, 0.4, 0, 1.2, 0.5, 34, '#6a4428', {t: '#8a5e3a'});
  const blk = box(0.45, 0.48, 34, 0.5, 0.34, 40, '#e9e4dc', {l: '#e2dcd2', r: '#b8b2a8', t: '#f6f2ea'});
  line(blk.mL(0.2, 0.3), blk.mL(0.6, 0.7), '#c8c0b4', 1.6); line(blk.mT(0.1, 0.5), blk.mT(0.9, 0.4), '#d0c8bc', 1.4);
  // circular saw on an arm
  oline(P(1.25, 0.65, 34), P(1.25, 0.65, 110), '#4a4d55', 5, 1.8); oline(P(1.25, 0.65, 108), P(1.0, 0.65, 100), '#4a4d55', 5, 1.8);
  const [sx, sy] = P(1.0, 0.65, 80); g.save(); g.translate(sx, sy); g.transform(1, 0.5, 0, 1, 0, 0); ell(0, 0, 26, 26, '#c9ccd2', 2.2); for (let k = 0; k < 18; k++){ const a = k / 18 * 6.283; line([Math.cos(a) * 24, Math.sin(a) * 24], [Math.cos(a + 0.2) * 28, Math.sin(a + 0.2) * 28], '#6a6e76', 1.6); } ell(0, 0, 6, 6, '#d8642a', 1.8); line([-10, -14], [8, -18], '#fff', 2); g.restore();
  // sparks & lantern
  for (let k = 0; k < 8; k++){ const a = R(-0.4, 0.6); line([sx - 10, sy + 20], [sx - 10 - Math.cos(a) * R(14, 30), sy + 20 + Math.sin(a) * R(6, 20)], '#ffd060', 1.6); }
  poleZ(0.3, 0.95, 0, 90, 0.04); const [lx, ly] = P(0.3, 0.95, 90); poly([[lx - 6, ly], [lx + 6, ly], [lx + 5, ly + 14], [lx - 5, ly + 14]], '#ffcf6a', 1.6); glow(lx, ly + 7, 34, 'rgba(255,200,80,A)', 0.5);
}
function stationCarver(){
  contact(0.25, 0.3, 1.3, 0.7);
  for (const [lx, ly] of [[0.35, 0.4], [1.4, 0.4], [0.35, 0.85], [1.4, 0.85]]) box(lx, ly, 0, 0.05, 0.05, 44, '#4c301c', {lw: 1.6});
  const tb = box(0.3, 0.35, 44, 1.2, 0.6, 10, '#7d5534', {t: '#9a6c44'}); planks(tb.mT, 6, '#5a3a22', 1.3, 'v');
  // grinding wheel
  const [wx, wy] = P(1.15, 0.6, 80); oline(P(1.15, 0.5, 54), P(1.15, 0.5, 80), '#4a4d55', 4, 1.6);
  g.save(); g.translate(wx, wy); g.transform(1, -0.5, 0, 1, 0, 0); ell(0, 0, 22, 22, '#9a948a', 2.2); ell(0, 0, 16, 16, '#b2ac a2'.replace(' ', ''), 1.2); ell(0, 0, 4, 4, '#4a4d55', 1.4); g.restore();
  // jade piece being carved + tools
  const [jx, jy] = P(0.65, 0.6, 56); poly([[jx - 18, jy], [jx - 6, jy - 22], [jx + 14, jy - 18], [jx + 20, jy - 2], [jx + 4, jy + 6]], '#3fae6a', 2); poly([[jx - 6, jy - 22], [jx + 14, jy - 18], [jx + 2, jy - 8]], '#7ee89a', 0); glow(jx, jy - 8, 30, 'rgba(80,255,140,A)', 0.3);
  for (let k = 0; k < 4; k++){ const p0 = P(0.45 + k * 0.08, 0.85, 56); line(p0, [p0[0] + 4, p0[1] - 16], '#b8bcc4', 2.5); }
  box(0.45, 0.42, 54, 0.14, 0.12, 6, '#7a2a22', {lw: 1.6});
}

const CATALOG = [
  {t: 'Халупа', s: 'дім, рівень 1', f: houseShack, w: 2, d: 2},
  {t: 'Хата', s: 'дім, рівень 2', f: houseHata, w: 2, d: 2},
  {t: 'Садиба', s: 'дім, рівень 3', f: houseSadyba, w: 2, d: 2},
  {t: 'Дім гордості', s: 'дім, рівень 4, вітрини', f: housePride, w: 2, d: 2, yo: 30, sc: 0.9},
  {t: 'Печера', s: 'вхід у шахту', f: mineEntrance, w: 2, d: 2},
  {t: 'Склад', s: '+10% швидкості поруч', f: storageBarn, w: 2, d: 2},
  {t: 'Барак', s: 'житло на 4', f: barrack, w: 2, d: 2},
  {t: 'Їдальня', s: 'мораль +15%', f: canteen, w: 2, d: 2},
  {t: 'Вагонетка', s: 'AFK-видобуток', f: stationCart, w: 2, d: 1},
  {t: 'Промивний лоток', s: 'золото й дрібні камені', f: stationSluice, w: 2, d: 1},
  {t: 'Пила й ліхтар', s: 'розпил брил', f: stationSaw, w: 2, d: 1},
  {t: 'Верстат огранки', s: 'різьблення', f: stationCarver, w: 2, d: 1},
];
const NPCS = ['taras', 'bohdan', 'olena', 'lev', 'stepan', 'mira', 'miner', 'cook', 'guard', 'kid'];

function drawCatalog(ctx){
  setCtx(ctx);
  const W = ctx.canvas.width, Hh = ctx.canvas.height;
  const bg = ctx.createLinearGradient(0, 0, 0, Hh); bg.addColorStop(0, '#3a2a3e'); bg.addColorStop(1, '#2a2026'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hh);
  ctx.fillStyle = '#f3e3c3'; ctx.font = '900 46px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Моделі для ділянки', 50, 70);
  ctx.font = '700 22px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText('Будинки, будівлі, станції й NPC у стилі карти «Нефритовий Перевал»', 52, 104);
  ISO.HW = 80; ISO.HH = 40;
  const cw = 500, ch = 510, S = 1.38;
  CATALOG.forEach((it, k) => {
    const col = k % 4, row = Math.floor(k / 4); const cx = col * cw + cw / 2, cy = 140 + row * ch;
    ctx.fillStyle = 'rgba(255,240,210,.05)'; ctx.beginPath(); ctx.roundRect(col * cw + 14, cy, cw - 28, ch - 20, 22); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(col * cw + 14, cy, cw - 28, ch - 20, 22); ctx.clip();
    ctx.translate(cx, cy + (it.d === 1 ? 175 : 200) + (it.yo || 0)); ctx.scale(S * (it.sc || 1), S * (it.sc || 1));
    ISO.OX = -(it.w - it.d) * ISO.HW / 2; ISO.OY = 0;
    plate(it.w, it.d);
    it.f();
    ctx.restore();
    ctx.fillStyle = '#f3e3c3'; ctx.font = '900 30px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(it.t, cx, cy + ch - 62);
    ctx.font = '700 18px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText(it.s, cx, cy + ch - 36);
  });
  // NPC row
  const y0 = 140 + 3 * ch + 10;
  ctx.fillStyle = '#f3e3c3'; ctx.font = '900 34px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Герої та NPC', 50, y0 + 20);
  NPCS.forEach((k, i) => {
    const x = 100 + i * 200, y = y0 + 330;
    ctx.fillStyle = '#d6a362'; ctx.beginPath(); ctx.ellipse(x, y, 70, 30, 0, 0, 6.283); ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = OL; ctx.stroke();
    ell(x + 6, y + 2, 34, 11, 'rgba(30,15,10,.45)');
    const s = heroSprite(k, 1.65); ctx.drawImage(s.cv, x - s.ox, y - s.oy);
    ctx.fillStyle = '#f3e3c3'; ctx.font = '900 24px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(HEROES[k].name, x, y + 66);
    ctx.font = '700 15px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText(HEROES[k].role, x, y + 88);
  });
}
