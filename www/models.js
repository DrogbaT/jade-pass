// ===== Моделі будівель з рівнями (згенеровано з *vars.js; не редагувати вручну) =====
(function(){
// --- houses.js
// ===== Варіанти житлового дому: 3 стилі × 5 рівнів (дерево → велике дерево → камінь → мармур → нефрит) =====
// Ескізи на вибір, у гру не вбудовано. Кожна модель — у локальній рамці 2×2 клітинки, Z = 0.
const JADE = '#2f9a6c', JADE_D = '#1f6e4c', JADE_L = '#6fd2a0', GOLD = '#d9b048', GOLD_D = '#9a7420';

// ---------- матеріали стін ----------
function logWalls(x, y, z, w, d, h, col){
  const b = box(x, y, z, w, d, h, col, {noTop: true, l: shade(col, 0.95), r: shade(col, 0.68), lw: 2.2});
  const n = Math.max(4, Math.round(h / 11));
  for (const [m, c] of [[b.mL, shade(col, 0.95)], [b.mR, shade(col, 0.68)]]){
    for (let k = 0; k < n; k++){ const v0 = k / n, v1 = (k + 1) / n; poly(quadUV(m, 0, v0, 1, v1), shade(c, 0.94 + (k % 3) * 0.04), 0);
      line(m(0, v1 - (v1 - v0) * 0.28), m(1, v1 - (v1 - v0) * 0.28), shade(c, 1.22), 1.6); line(m(0, v0), m(1, v0), 'rgba(30,14,6,.8)', 1.8); }
    path(quadUV(m, 0, 0, 1, 1)); stroke(2.2); faceGrad(m);
  }
  // кінці колод на передньому куті
  for (let k = 0; k < n; k++){ const p = P(x + w + 0.03, y + d + 0.03, z + (k + 0.5) * h / n); ell(p[0], p[1], 5.5, 4.6, shade(col, 1.15), 1.4); ell(p[0], p[1], 2.4, 2, shade(col, 0.8)); }
  for (const [cx, cy] of [[x, y + d], [x + w, y]]) for (let k = 0; k < n; k++){ const p = P(cx + (cx === x ? -0.03 : 0.03), cy + (cy === y ? -0.03 : 0.03), z + (k + 0.5) * h / n); ell(p[0], p[1], 4.5, 3.8, shade(col, 1.05), 1.2); }
  return b;
}
function rubble(m, rows, cols, base, sd){
  seed(sd); for (let r = 0; r < rows; r++){ let u = R(-0.05, 0); while (u < 1){ const du = R(0.6, 1.3) / cols, v0 = r / rows, v1 = (r + 1) / rows;
    const q = quadUV(m, Math.max(0, u + 0.01), v0 + 0.03, Math.min(1, u + du - 0.01), v1 - 0.03); poly(q, shade(base, R(0.86, 1.1)), 1, 'rgba(40,30,20,.55)');
    line(q[3], q[2], shade(base, 1.18), 1.1); u += du; } }
}
function stoneWalls(x, y, z, w, d, h, col, opt = {}){
  const b = box(x, y, z, w, d, h, col, {noTop: true, l: shade(col, 0.98), r: shade(col, 0.74), lw: 2.2});
  const rows = Math.max(3, Math.round(h / 12));
  if (opt.ashlar){ bricks(b.mL, rows, Math.round(w * 6), shade(col, 0.72), 1.3); bricks(b.mR, rows, Math.round(d * 6), shade(col, 0.55), 1.3); }
  else { rubble(b.mL, rows, Math.round(w * 6), shade(col, 0.98), x * 99 + 3); rubble(b.mR, rows, Math.round(d * 6), shade(col, 0.74), y * 77 + 5); }
  for (const m of [b.mL, b.mR]){ path(quadUV(m, 0, 0, 1, 1)); stroke(2.2); faceGrad(m, 'rgba(255,220,170,0)', 'rgba(30,12,6,.3)'); }
  // кутові камені
  for (let k = 0; k < rows; k++){ const v0 = k / rows, v1 = (k + 1) / rows, s = k % 2 ? 0.12 : 0.2;
    poly(quadUV(b.mL, 1 - s / w * 0.5, v0, 1, v1), shade(col, 1.08), 1.2); poly(quadUV(b.mR, 0, v0, s / d * 0.5, v1), shade(col, 0.82), 1.2); }
  return b;
}
function marbleWalls(x, y, z, w, d, h, col = '#eee8dc', opt = {}){
  const b = box(x, y, z, w, d, h, col, {noTop: true, l: shade(col, 0.98), r: shade(col, 0.82), lw: 2.2});
  seed(Math.floor(x * 50 + y * 31));
  for (const m of [b.mL, b.mR]){
    g.save(); path(quadUV(m, 0, 0, 1, 1)); g.clip();
    for (let i = 0; i < 4; i++){ g.beginPath(); let u = R(0, 1), v = R(0, 1); g.moveTo(...m(u, v)); for (let k = 0; k < 6; k++){ u += R(-0.12, 0.12); v += R(-0.2, 0.2); g.lineTo(...m(u, v)); } g.strokeStyle = 'rgba(120,135,160,.45)'; g.lineWidth = 1.1; g.stroke(); }
    // шви великих плит
    for (let r = 1; r < 3; r++) line(m(0, r / 3), m(1, r / 3), 'rgba(150,140,125,.5)', 1);
    g.restore();
    faceGrad(m, 'rgba(255,240,210,0)', 'rgba(60,40,30,.18)');
    // карниз і цоколь
    poly(quadUV(m, 0, 0, 1, 0.1), shade(col, 0.9), 1.4); poly(quadUV(m, 0, 0.9, 1, 1), shade(col, 1.06), 1.4);
    if (opt.trim) { line(m(0, 0.9), m(1, 0.9), opt.trim, 2.2); line(m(0, 0.1), m(1, 0.1), opt.trim, 1.6); }
    path(quadUV(m, 0, 0, 1, 1)); stroke(2.2);
  }
  // пілястри по кутах
  for (const [m, u] of [[b.mL, 0.02], [b.mL, 0.95], [b.mR, 0.02], [b.mR, 0.95]]) poly(quadUV(m, u, 0.1, u + 0.04, 0.9), shade(col, m === b.mL ? 1.06 : 0.92), 1.2);
  return b;
}
function adobeWalls(x, y, z, w, d, h, col = '#c98e5a'){
  const b = box(x, y, z, w, d, h, col, {noTop: true, l: shade(col, 1.0), r: shade(col, 0.74), lw: 2.4});
  seed(Math.floor(x * 70 + y * 13));
  for (const m of [b.mL, b.mR]){
    g.save(); path(quadUV(m, 0, 0, 1, 1)); g.clip();
    for (let i = 0; i < 9; i++){ const p = m(R(0, 1), R(0, 1)); blob(p[0], p[1], R(6, 16), 7, 0.4, 0.6); g.fillStyle = rnd() < 0.5 ? 'rgba(255,230,190,.16)' : 'rgba(90,45,20,.14)'; g.fill(); }
    // відбита штукатурка з цеглою-сирцем
    const u = R(0.15, 0.7), v = R(0.15, 0.55); poly(quadUV(m, u, v, u + 0.18, v + 0.2), shade(col, 0.82), 1, 'rgba(60,30,15,.5)'); bricks(fmap(m(u, v), m(u + 0.18, v), m(u, v + 0.2)), 3, 2, 'rgba(70,35,15,.55)', 1);
    // тріщина
    g.beginPath(); let cu = R(0.2, 0.8), cv = 1; g.moveTo(...m(cu, cv)); for (let k = 0; k < 4; k++){ cu += R(-0.05, 0.05); cv -= R(0.06, 0.12); g.lineTo(...m(cu, cv)); } g.strokeStyle = 'rgba(70,35,15,.6)'; g.lineWidth = 1.2; g.stroke();
    g.restore(); faceGrad(m, 'rgba(255,220,170,0)', 'rgba(70,30,10,.3)'); path(quadUV(m, 0, 0, 1, 1)); stroke(2.4);
  }
  return b;
}
// ---------- дрібні деталі ----------
function archWin(m, u0, v0, u1, v1, frame = '#7a6a58', lit = true){
  const top = m((u0 + u1) / 2, v1 + (v1 - v0) * 0.28), a = m(u0, v1), b = m(u1, v1);
  const fr = (pad) => { g.beginPath(); g.moveTo(...m(u0 - pad, v0 - pad)); g.lineTo(...m(u0 - pad, v1)); g.quadraticCurveTo(m((u0 + u1) / 2, v1 + (v1 - v0) * 0.55 + pad)[0], m((u0 + u1) / 2, v1 + (v1 - v0) * 0.55 + pad)[1], ...m(u1 + pad, v1)); g.lineTo(...m(u1 + pad, v0 - pad)); g.closePath(); };
  fr(0.03); g.fillStyle = frame; g.fill(); stroke(1.8);
  fr(0); g.fillStyle = lit ? '#ffcf6a' : '#3a4a5a'; g.fill(); stroke(1.6);
  if (lit) glow(...m((u0 + u1) / 2, (v0 + v1) / 2), 34, 'rgba(255,190,90,A)', 0.4);
  line(m((u0 + u1) / 2, v0), top, frame, 1.8); line(m(u0, (v0 + v1) / 2), m(u1, (v0 + v1) / 2), frame, 1.6);
}
function column(x, y, z, h, col = '#f2ece0', cap = '#d8d0c2', r = 0.045){
  box(x - r * 1.4, y - r * 1.4, z, r * 2.8, r * 2.8, 4, cap, {lw: 1.5});
  const a = P(x, y, z + 4), b = P(x, y, z + h - 5); const rw = r * ISO.HW * 1.25;
  poly([[a[0] - rw, a[1]], [b[0] - rw * 0.9, b[1]], [b[0] + rw * 0.9, b[1]], [a[0] + rw, a[1]]], col, 1.8);
  g.save(); path([[a[0], a[1]], [b[0], b[1]], [b[0] + rw * 0.9, b[1]], [a[0] + rw, a[1]]]); g.fillStyle = 'rgba(40,30,20,.22)'; g.fill(); g.restore();
  for (const t of [-0.45, 0.1]) line([a[0] + rw * t, a[1]], [b[0] + rw * t * 0.9, b[1]], 'rgba(120,110,95,.5)', 1);
  box(x - r * 1.5, y - r * 1.5, z + h - 5, r * 3, r * 3, 5, cap, {lw: 1.5});
}
function redPillar(x, y, z, h, col = '#a8322a'){ box(x - 0.035, y - 0.035, z, 0.07, 0.07, h, col, {lw: 1.8}); box(x - 0.05, y - 0.05, z, 0.1, 0.1, 5, '#d8d0c2', {lw: 1.4}); }
function jadeLamp(x, y, z){ const p = P(x, y, z); line(p, [p[0], p[1] - 26], '#3a2a1a', 2.4); const c = [p[0], p[1] - 34]; g.save(); g.globalAlpha = 0.25; ell(c[0], c[1], 16, 16, '#a8ffd8'); g.restore(); ell(c[0], c[1], 6, 8, JADE_L, 1.6); ell(c[0] - 1.5, c[1] - 2, 2, 2.6, '#eafff4'); line([c[0] - 7, c[1] - 9], [c[0] + 7, c[1] - 9], GOLD, 2.6); line([c[0] - 5, c[1] + 8], [c[0] + 5, c[1] + 8], GOLD, 2.2); }
function hangLamp(p){ line(p, [p[0], p[1] + 8], '#3a2a1a', 1.4); ell(p[0], p[1] + 15, 5, 7, '#d8402a', 1.4); glow(p[0], p[1] + 15, 18, 'rgba(255,170,90,A)', 0.5); line([p[0] - 4, p[1] + 9], [p[0] + 4, p[1] + 9], GOLD, 1.6); }
function stepsY(x, y, w, n, h, col){ for (let k = 0; k < n; k++) box(x, y + k * 0.07, 0, w, 0.07, h - k * h / n, col, {lw: 1.5}); }
function stepsX(x, y, d, n, h, col){ for (let k = 0; k < n; k++) box(x + k * 0.07, y, 0, 0.07, d, h - k * h / n, col, {lw: 1.5}); }
function pot(x, y, z, col = '#a85a34'){ const p = P(x, y, z); poly([[p[0] - 7, p[1] - 12], [p[0] + 7, p[1] - 12], [p[0] + 5, p[1]], [p[0] - 5, p[1]]], col, 1.5); for (let k = 0; k < 5; k++) line([p[0], p[1] - 12], [p[0] + R(-10, 10), p[1] - R(18, 28)], '#5a8a3a', 2.6); }
function flagJade(x, y, h){ poleZ(x, y, 0, h, 0.035, '#5a3a24'); const f0 = P(x, y, h - 6); g.beginPath(); g.moveTo(...f0); g.quadraticCurveTo(f0[0] + 22, f0[1] - 10, f0[0] + 44, f0[1] + 3); g.lineTo(f0[0] + 40, f0[1] + 30); g.quadraticCurveTo(f0[0] + 20, f0[1] + 18, f0[0], f0[1] + 26); g.closePath(); g.fillStyle = '#1fa86a'; g.fill(); stroke(1.8); ell(f0[0] + 21, f0[1] + 12, 5, 5, GOLD, 1.4); ell(...P(x, y, h + 3), 4, 4, GOLD, 1.4); }

// ---------- дахи ----------
// вальмовий дах; гребінь уздовж довшої осі. opt.curve — китайський вигин зі здійнятими кутами
function roofHip(x, y, z, w, d, rh, col, opt = {}){
  const ov = opt.ov ?? 0.1, lift = opt.lift || 0, sag = opt.curve ? 0.35 : 0;
  const X0 = x - ov, X1 = x + w + ov, Y0 = y - ov, Y1 = y + d + ov;
  const alongX = w >= d, inset = (alongX ? d : w) / 2 + ov;
  const r0 = alongX ? [x + inset - ov, y + d / 2] : [x + w / 2, y + inset - ov], r1 = alongX ? [x + w - inset + ov, y + d / 2] : [x + w / 2, y + d - inset + ov];
  const zr = z + rh, c = (px, py, up) => P(px, py, z + (up ? lift : 0));
  const A = c(X0, Y0, 1), B = c(X1, Y0, 1), C = c(X1, Y1, 1), D = c(X0, Y1, 1), R0 = P(r0[0], r0[1], zr), R1 = P(r1[0], r1[1], zr);
  // грань з вигнутим краєм: p, q — кути карниза, ra, rb — кінці гребеня
  const face = (p, q, ra, rb, fill) => {
    g.beginPath(); g.moveTo(...p);
    const mid = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + sag * 26]; g.quadraticCurveTo(mid[0], mid[1], ...q);
    const hm1 = [(q[0] + rb[0]) / 2 + (opt.curve ? (ra === rb ? 0 : 0) : 0), (q[1] + rb[1]) / 2 + sag * 14]; g.quadraticCurveTo(hm1[0], hm1[1], ...rb);
    if (ra !== rb) g.lineTo(...ra);
    const hm2 = [(ra[0] + p[0]) / 2, (ra[1] + p[1]) / 2 + sag * 14]; g.quadraticCurveTo(hm2[0], hm2[1], ...p); g.closePath();
    g.fillStyle = fill; g.fill(); stroke(2.3);
  };
  // задні грані
  if (alongX){ face(A, B, R0, R1, shade(col, 0.7)); face(D, A, R0, R0, shade(col, 0.85)); }
  else { face(A, B, R0, R0, shade(col, 0.7)); face(D, A, R1, R0, shade(col, 0.85)); }
  // товщина карниза
  const th = opt.th ?? 6;
  poly([D, C, [C[0], C[1] + th], [D[0], D[1] + th]], shade(col, 0.5), 2); poly([C, B, [B[0], B[1] + th], [C[0], C[1] + th]], shade(col, 0.42), 2);
  // передні грані + черепиця
  const tiles = (p, q, ra, rb, fill, dark) => {
    face(p, q, ra, rb, fill); g.save(); g.clip();
    const n = opt.rows || 9; for (let k = 1; k < n; k++){ const t = k / n; const a = [p[0] + (ra[0] - p[0]) * t, p[1] + (ra[1] - p[1]) * t], b = [q[0] + (rb[0] - q[0]) * t, q[1] + (rb[1] - q[1]) * t]; line(a, b, shade(fill, 0.78), 1.4); }
    if (opt.ribs){ for (let k = 1; k < 12; k++){ const t = k / 12; const a = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t + sag * 26 * 4 * t * (1 - t)], b = [ra[0] + (rb[0] - ra[0]) * t, ra[1] + (rb[1] - ra[1]) * t]; line(a, b, shade(fill, 0.7), 2); } }
    const gr = g.createLinearGradient(ra[0], ra[1], p[0], p[1]); gr.addColorStop(0, 'rgba(255,240,200,.22)'); gr.addColorStop(1, dark); g.fillStyle = gr; g.fillRect(-9999, -9999, 99999, 99999); g.restore();
    face(p, q, ra, rb, 'rgba(0,0,0,0)');
  };
  if (alongX){ tiles(C, B, R1, R1, shade(col, 0.78), 'rgba(20,10,5,.25)'); tiles(D, C, R0, R1, col, 'rgba(30,10,5,.18)'); }
  else { tiles(C, B, R1, R0, shade(col, 0.78), 'rgba(20,10,5,.25)'); tiles(D, C, R1, R1, col, 'rgba(30,10,5,.18)'); }
  // гребінь
  oline(R0, R1, opt.ridge || shade(col, 0.6), 4, 1.6);
  if (opt.curve){ for (const p of [R0, R1]){ g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[0] + (p === R0 ? -6 : 6), p[1] - 10, p[0] + (p === R0 ? -10 : 10), p[1] - 14); g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); g.lineWidth = 2; g.strokeStyle = opt.ridge || shade(col, 0.6); g.stroke(); } }
  if (opt.trim) for (const [p, q] of [[D, C], [C, B]]){ g.beginPath(); g.moveTo(...p); g.quadraticCurveTo((p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + sag * 26, ...q); g.lineWidth = 2.4; g.strokeStyle = opt.trim; g.stroke(); }
  return {R0, R1, A, B, C, D};
}
// плаский дах з парапетом (саман)
function flatRoof(x, y, z, w, d, col, opt = {}){
  const t = [P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)]; poly(t, shade(col, 0.92), 2);
  const ph = opt.par ?? 8, pw = 0.06;
  box(x, y, z, w, pw, ph, col, {lw: 1.8}); box(x, y, z, pw, d, ph, col, {lw: 1.8});
  box(x + w - pw, y, z, pw, d, ph, col, {lw: 1.8, t: shade(col, 1.12)}); box(x, y + d - pw, z, w, pw, ph, col, {lw: 1.8, t: shade(col, 1.12)});
  if (opt.crenel){ for (let k = 0; k < Math.round(w / 0.16); k++) box(x + k * 0.16 + 0.02, y + d - pw, z + ph, 0.08, pw, 7, col, {lw: 1.4}); for (let k = 0; k < Math.round(d / 0.16); k++) box(x + w - pw, y + k * 0.16 + 0.02, z + ph, pw, 0.08, 7, col, {lw: 1.4}); }
}
function vigas(m, n, v, col = '#6a4428'){ for (let k = 0; k < n; k++){ const p = m((k + 0.5) / n, v); ell(p[0], p[1], 4, 3.4, shade(col, 1.2), 1.4); ell(p[0], p[1], 1.6, 1.3, shade(col, 0.7)); } }
function dome(cx, cy, z, r, col, opt = {}){
  const c = P(cx, cy, z), rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2, hh = opt.h || rx * 1.05;
  g.beginPath(); g.ellipse(c[0], c[1], rx, ry, 0, 0, Math.PI); g.lineTo(c[0] - rx, c[1]);
  g.bezierCurveTo(c[0] - rx, c[1] - hh * 0.75, c[0] - rx * 0.35, c[1] - hh, c[0], c[1] - hh); g.bezierCurveTo(c[0] + rx * 0.35, c[1] - hh, c[0] + rx, c[1] - hh * 0.75, c[0] + rx, c[1]);
  const gr = g.createLinearGradient(c[0] - rx, 0, c[0] + rx, 0); gr.addColorStop(0, shade(col, 1.25)); gr.addColorStop(0.45, col); gr.addColorStop(1, shade(col, 0.55)); g.fillStyle = gr; g.fill(); stroke(2.3);
  if (opt.ribs) for (const t of [-0.6, -0.2, 0.2, 0.6]){ g.beginPath(); g.moveTo(c[0] + rx * t, c[1] + ry * Math.sqrt(1 - t * t)); g.quadraticCurveTo(c[0] + rx * t * 1.05, c[1] - hh * 0.7, c[0], c[1] - hh); g.lineWidth = 1.6; g.strokeStyle = opt.ribs; g.stroke(); }
  return [c[0], c[1] - hh];
}
function drum(cx, cy, z, r, h, col){
  const c = P(cx, cy, z), rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2;
  g.beginPath(); g.ellipse(c[0], c[1], rx, ry, 0, 0, Math.PI); g.lineTo(c[0] - rx, c[1] - h); g.ellipse(c[0], c[1] - h, rx, ry, 0, Math.PI, 0, true); g.closePath();
  const gr = g.createLinearGradient(c[0] - rx, 0, c[0] + rx, 0); gr.addColorStop(0, shade(col, 1.08)); gr.addColorStop(1, shade(col, 0.68)); g.fillStyle = gr; g.fill(); stroke(2.2);
  ell(c[0], c[1] - h, rx, ry, shade(col, 1.1), 2);
}

// ================= СТИЛЬ A: «Хата старателя» (двосхилі дахи) =================
function hA1(){ contact(0.5, 0.55, 0.8, 0.7); box(0.47, 0.52, 0, 0.86, 0.76, 6, '#8a8070', {lw: 2});
  const w = walls(0.5, 0.55, 6, 0.8, 0.7, 50, '#7a5a3a', 6); doorOn(w.mR, 0.32, 0.68, 0.8, '#4a2e1a'); windowOn(w.mL, 0.5, 0.4, 0.8, 0.72);
  poly(quadUV(w.mL, 0.1, 0.5, 0.3, 0.75), '#5a4a3a', 1.6);
  roofX(0.5, 0.55, 56, 0.8, 0.7, 30, '#8a6a5a', {tin: true, wall: '#7a5a3a'}); chimney(0.65, 0.65, 72, 28, '#7a6a5a');
  barrel(1.48, 0.7, 0); crate(1.44, 0.95, 0, 0.14); }
function hA2(){ contact(0.35, 0.4, 1.05, 0.9); box(0.32, 0.37, 0, 1.11, 0.96, 8, '#8a8070', {lw: 2});
  const w = logWalls(0.35, 0.4, 8, 1.05, 0.9, 64, '#9a6a40'); doorOn(w.mR, 0.38, 0.62, 0.78); windowOn(w.mL, 0.15, 0.4, 0.36, 0.72); windowOn(w.mL, 0.62, 0.4, 0.84, 0.72); windowOn(w.mR, 0.75, 0.42, 0.92, 0.72);
  roofX(0.35, 0.4, 72, 1.05, 0.9, 48, '#9a4e2e', {wall: '#9a6a40', gableWin: true}); chimney(0.55, 0.5, 98, 40);
  porch(1.42, 0.55, 0.24, 0.6, 8, 58); const pr = [P(1.4, 0.5, 68), P(1.72, 0.5, 60), P(1.72, 1.2, 60), P(1.4, 1.2, 68)]; poly(pr, '#8a4a2a', 2); planks(fmap(pr[0], pr[1], pr[3]), 6, 'rgba(50,20,10,.4)', 1.2, 'h');
  box(0.6, 1.36, 0, 0.4, 0.08, 16, '#7a5232', {lw: 1.8}); woodStack(0.2, 1.3); }
function woodStack(x, y){ for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++){ const p = P(x + 0.04 + k * 0.08 + r * 0.04, y, 6 + r * 9); ell(p[0], p[1], 5, 4.4, '#c89a62', 1.3); ell(p[0], p[1], 2, 1.7, '#8a5a32'); } }
function hA3(){ contact(0.25, 0.3, 1.25, 1.05);
  const s = stoneWalls(0.25, 0.3, 0, 1.2, 1.0, 48, '#a39a8c'); doorOn(s.mR, 0.38, 0.62, 0.86, '#5a2e1a'); windowOn(s.mL, 0.14, 0.35, 0.32, 0.75, true); windowOn(s.mL, 0.66, 0.35, 0.84, 0.75, true);
  // дерев'яний другий поверх з виносом
  box(0.2, 0.25, 48, 1.3, 1.1, 5, '#6a4428', {lw: 1.8});
  const u = walls(0.22, 0.27, 53, 1.26, 1.06, 44, '#a0703f', 8); windowOn(u.mL, 0.2, 0.3, 0.4, 0.75); windowOn(u.mL, 0.6, 0.3, 0.8, 0.75); windowOn(u.mR, 0.35, 0.3, 0.65, 0.75);
  for (const m of [u.mL, u.mR]) for (const t of [0.33, 0.66]) line(m(t, 0), m(t + 0.08, 1), '#5a3a20', 3);
  roofX(0.22, 0.27, 97, 1.26, 1.06, 54, '#8a3e2a', {wall: '#a0703f', gableWin: true}); chimney(0.42, 0.4, 125, 42, '#8a8070'); chimney(1.25, 0.45, 112, 40, '#8a8070');
  stepsX(1.45, 0.62, 0.36, 3, 12, '#9a9080'); pot(1.6, 1.15, 0); }
function hA4(){ contact(0.15, 0.2, 1.5, 1.3); box(0.12, 0.17, 0, 1.36, 1.26, 10, '#d8d0c2', {lw: 2});
  const m = marbleWalls(0.15, 0.2, 10, 1.3, 1.2, 76, '#eee8dc'); archWin(m.mL, 0.12, 0.3, 0.3, 0.62); archWin(m.mL, 0.42, 0.3, 0.58, 0.62); archWin(m.mL, 0.7, 0.3, 0.88, 0.62); archWin(m.mR, 0.12, 0.3, 0.26, 0.62);
  doorOn(m.mR, 0.42, 0.66, 0.74, '#6a3a22');
  // портик з колонами і фронтоном
  box(1.45, 0.4, 0, 0.32, 0.86, 10, '#e2dacc', {lw: 1.8}); stepsX(1.77, 0.5, 0.66, 3, 10, '#ddd5c6');
  roofX(0.15, 0.2, 86, 1.3, 1.2, 56, '#5a6a7a', {wall: '#e8e2d6', gable: '#e8e2d6'});
  for (const yy of [0.44, 0.7, 0.98, 1.22]) column(1.7, yy, 10, 70);
  const pz = 80; box(1.44, 0.38, pz, 0.36, 0.9, 8, '#e8e2d6', {lw: 1.8}); line(P(1.8, 0.38, pz + 4), P(1.8, 1.28, pz + 4), GOLD, 2);
  roofX(1.44, 0.38, pz + 8, 0.36, 0.9, 34, '#5a6a7a', {gable: '#efe9de', ov: 0.04}); ell(...P(1.8, 0.83, pz + 22), 6, 7, GOLD, 1.4);
  pot(0.3, 1.55, 0, '#d8d0c2'); pot(1.85, 1.45, 0, '#d8d0c2'); }
function hA5(){ contact(0.1, 0.12, 1.65, 1.5); box(0.05, 0.08, 0, 1.5, 1.4, 14, '#efe9de', {lw: 2}); box(0.1, 0.13, 14, 1.4, 1.3, 4, GOLD, {lw: 1.6});
  const m = marbleWalls(0.18, 0.2, 18, 1.24, 1.14, 64, '#f2ece2', {trim: GOLD});
  // нефритові панелі між вікнами
  for (const [mm, us] of [[m.mL, [0.08, 0.38, 0.68]], [m.mR, [0.08]]]) for (const u of us){ poly(quadUV(mm, u, 0.18, u + 0.24, 0.84), JADE, 1.6); poly(quadUV(mm, u + 0.04, 0.24, u + 0.2, 0.78), '#ffcf6a', 1.4); line(mm(u + 0.12, 0.24), mm(u + 0.12, 0.78), JADE_D, 1.6); glow(...mm(u + 0.12, 0.5), 30, 'rgba(255,200,110,A)', 0.4); }
  doorOn(m.mR, 0.44, 0.7, 0.78, '#8a2a1a');
  for (const [x, y] of [[1.42, 1.34], [0.18, 1.34], [1.42, 0.2], [1.42, 0.77]]) redPillar(x + 0.02, y, 18, 64, JADE_D);
  // вигнутий дворівневий дах із зеленої черепиці
  const r1 = roofHip(0.12, 0.14, 82, 1.36, 1.26, 30, JADE, {curve: true, lift: 12, ov: 0.18, ribs: true, trim: GOLD, ridge: GOLD});
  box(0.45, 0.45, 104, 0.7, 0.62, 26, '#f2ece2', {lw: 2}); for (const x of [0.5, 0.75, 1.0]) poly(quadUV(fmap(P(0.45, 1.07, 104), P(1.15, 1.07, 104), P(0.45, 1.07, 130)), (x - 0.45) / 0.7, 0.2, (x - 0.45) / 0.7 + 0.15, 0.8), JADE_D, 1.2);
  const r2 = roofHip(0.42, 0.42, 130, 0.76, 0.68, 34, JADE, {curve: true, lift: 10, ov: 0.14, ribs: true, trim: GOLD, ridge: GOLD});
  const t = [(r2.R0[0] + r2.R1[0]) / 2, (r2.R0[1] + r2.R1[1]) / 2]; ell(t[0], t[1] - 8, 6, 7, GOLD, 1.6); line([t[0], t[1] - 14], [t[0], t[1] - 26], GOLD_D, 2.4);
  for (const p of [r1.C, r1.D, r1.B]) hangLamp(p);
  stepsX(1.55, 0.55, 0.6, 3, 14, '#e8e2d6'); jadeLamp(1.86, 0.4, 0); jadeLamp(1.86, 1.3, 0); flagJade(0.15, 1.65, 150); }

// ================= СТИЛЬ B: «Саманний двір» (пласкі дахи, пустеля) =================
function hB1(){ contact(0.5, 0.5, 0.8, 0.75);
  const w = adobeWalls(0.5, 0.5, 0, 0.8, 0.72, 44, '#c48a56'); flatRoof(0.5, 0.5, 44, 0.8, 0.72, '#b8804e', {par: 5}); vigas(w.mL, 4, 0.86); vigas(w.mR, 3, 0.86);
  poly(quadUV(w.mR, 0.3, 0, 0.62, 0.7), '#3a2212', 2); const cl = [w.mR(0.26, 0.74), w.mR(0.66, 0.74)]; // запона
  g.beginPath(); g.moveTo(...cl[0]); g.quadraticCurveTo((cl[0][0] + cl[1][0]) / 2, cl[0][1] + 28, ...cl[1]); g.lineTo(cl[1][0], cl[1][1] + 34); g.lineTo(cl[0][0], cl[0][1] + 40); g.closePath(); g.fillStyle = '#c84a32'; g.fill(); stroke(1.6);
  windowOn(w.mL, 0.4, 0.42, 0.6, 0.66, true);
  // навіс з жердин і тканини
  for (const yy of [0.62, 1.12]) poleZ(1.62, yy, 0, 40, 0.04, '#6a4428');
  const aw = [P(1.3, 0.6, 46), P(1.64, 0.6, 40), P(1.64, 1.14, 40), P(1.3, 1.14, 46)]; poly(aw, '#e2cc98', 2); planks(fmap(aw[0], aw[3], aw[1]), 4, 'rgba(160,110,60,.5)', 1.2, 'v');
  pot(1.5, 1.32, 0, '#b86a3a'); barrel(0.36, 1.4, 0); }
function hB2(){ contact(0.3, 0.35, 1.2, 1.05);
  const w = adobeWalls(0.3, 0.35, 0, 1.1, 0.95, 50, '#cc9460'); flatRoof(0.3, 0.35, 50, 1.1, 0.95, '#c08a58'); vigas(w.mL, 6, 0.85); vigas(w.mR, 5, 0.85);
  doorOn(w.mR, 0.6, 0.82, 0.72, '#5a341c'); windowOn(w.mL, 0.15, 0.4, 0.33, 0.68); windowOn(w.mL, 0.6, 0.4, 0.78, 0.68); windowOn(w.mR, 0.15, 0.4, 0.33, 0.68);
  // другий ярус-вежечка ззаду
  const t = adobeWalls(0.35, 0.4, 58, 0.5, 0.45, 40, '#c48a56'); flatRoof(0.35, 0.4, 98, 0.5, 0.45, '#b8804e', {par: 6}); vigas(t.mL, 3, 0.85); windowOn(t.mL, 0.35, 0.35, 0.65, 0.7); windowOn(t.mR, 0.35, 0.35, 0.65, 0.7);
  // драбина
  const a = P(1.05, 1.32, 0), b = P(1.05, 1.08, 66); for (const dx of [-7, 7]) line([a[0] + dx, a[1]], [b[0] + dx, b[1]], '#6a4428', 3.2); for (let k = 1; k < 7; k++){ const p = [a[0] + (b[0] - a[0]) * k / 7, a[1] + (b[1] - a[1]) * k / 7]; line([p[0] - 7, p[1]], [p[0] + 7, p[1]], '#8a5e3a', 2.4); }
  // навіс на даху і глеки
  for (const [x, y] of [[0.95, 0.5], [1.32, 0.5], [1.32, 0.95]]) poleZ(x, y, 50, 34, 0.035, '#6a4428'); poly([P(0.92, 0.45, 86), P(1.36, 0.45, 82), P(1.36, 1.0, 82), P(0.92, 1.0, 86)], '#d4b07a', 2);
  pot(1.6, 0.6, 0, '#b86a3a'); pot(1.62, 0.82, 0, '#a85a34'); woodStack(0.3, 1.45); }
function hB3(){ contact(0.2, 0.25, 1.35, 1.2);
  // кам'яний двір-фортечка з вежею
  const w = stoneWalls(0.2, 0.25, 0, 1.2, 1.05, 56, '#b29c80'); flatRoof(0.2, 0.25, 56, 1.2, 1.05, '#a89276', {par: 9, crenel: true});
  doorOn(w.mR, 0.55, 0.8, 0.72, '#5a2e1a'); poly(quadUV(w.mR, 0.5, 0.72, 0.85, 0.8), '#7a5a3a', 1.6);
  windowOn(w.mL, 0.15, 0.45, 0.28, 0.72); windowOn(w.mL, 0.7, 0.45, 0.83, 0.72); windowOn(w.mR, 0.15, 0.45, 0.28, 0.72);
  const t = stoneWalls(0.25, 0.3, 65, 0.45, 0.42, 58, '#b8a286'); flatRoof(0.25, 0.3, 123, 0.45, 0.42, '#a89276', {par: 8, crenel: true}); windowOn(t.mL, 0.35, 0.35, 0.65, 0.7); windowOn(t.mR, 0.35, 0.35, 0.65, 0.7);
  vigas(t.mL, 3, 0.86, '#5a3a22');
  // тент на даху і бочка з водою
  for (const [x, y] of [[0.9, 0.5], [1.3, 0.5], [1.3, 1.1], [0.9, 1.1]]) poleZ(x, y, 56, 30, 0.035, '#6a4428');
  const aw = [P(0.88, 0.48, 90), P(1.33, 0.48, 86), P(1.33, 1.13, 86), P(0.88, 1.13, 90)]; poly(aw, '#c84a32', 2); planks(fmap(aw[0], aw[3], aw[1]), 5, 'rgba(255,230,180,.45)', 3, 'v');
  stepsX(1.4, 0.82, 0.3, 3, 12, '#a89276'); pot(1.6, 0.55, 0, '#b86a3a'); barrel(1.65, 1.3, 0); }
function hB4(){ contact(0.15, 0.2, 1.5, 1.3); box(0.12, 0.17, 0, 1.36, 1.26, 10, '#d8d0c2', {lw: 2});
  const m = marbleWalls(0.15, 0.2, 10, 1.3, 1.2, 56, '#efe8dc'); flatRoof(0.15, 0.2, 66, 1.3, 1.2, '#e2dacc', {par: 8});
  // аркада з передніх боків
  for (const [mm, us] of [[m.mL, [0.08, 0.38, 0.68]], [m.mR, [0.08, 0.68]]]) for (const u of us) archWin(mm, u + 0.03, 0.12, u + 0.2, 0.55, '#c9c0b0');
  doorOn(m.mR, 0.4, 0.6, 0.6, '#6a3a22');
  drum(0.8, 0.8, 74, 0.3, 26, '#ece6da'); for (let k = 0; k < 5; k++){ const a = -0.8 + k * 0.4, c = P(0.8, 0.8, 74); const rx = 0.3 * ISO.HW * Math.SQRT2, ry = 0.3 * ISO.HH * Math.SQRT2; const p = [c[0] + rx * a * 0.9, c[1] + ry * Math.sqrt(1 - a * a) * 0.9 - 12]; ell(p[0], p[1], 3.5, 7, '#ffcf6a', 1.3); }
  const tip = dome(0.8, 0.8, 100, 0.32, '#e8eef4', {ribs: 'rgba(110,125,150,.6)'}); ell(tip[0], tip[1] - 4, 4, 5, '#c9c0b0', 1.4);
  // кутові вежечки з маленькими банями
  for (const [x, y] of [[1.38, 1.33], [0.22, 1.33], [1.38, 0.27]]){ box(x - 0.08, y - 0.08, 66, 0.16, 0.16, 26, '#efe8dc', {lw: 1.8}); dome(x, y, 92, 0.09, '#e8eef4'); }
  stepsX(1.45, 0.55, 0.5, 3, 10, '#ddd5c6'); pot(1.7, 0.45, 0, '#d8d0c2'); pot(1.7, 1.2, 0, '#d8d0c2'); }
function hB5(){ contact(0.1, 0.12, 1.65, 1.5); box(0.06, 0.08, 0, 1.5, 1.42, 12, '#efe9de', {lw: 2}); box(0.1, 0.12, 12, 1.42, 1.34, 3, GOLD, {lw: 1.4});
  const m = marbleWalls(0.14, 0.16, 15, 1.34, 1.26, 60, '#f2ece2', {trim: GOLD}); flatRoof(0.14, 0.16, 75, 1.34, 1.26, '#e8e2d6', {par: 9});
  for (const [mm, us] of [[m.mL, [0.08, 0.38, 0.68]], [m.mR, [0.08, 0.68]]]) for (const u of us){ archWin(mm, u + 0.03, 0.14, u + 0.2, 0.55, JADE); }
  doorOn(m.mR, 0.4, 0.6, 0.62, JADE_D); line(m.mL(0, 0.7), m.mL(1, 0.7), JADE, 4); line(m.mR(0, 0.7), m.mR(1, 0.7), JADE_D, 4);
  drum(0.8, 0.8, 84, 0.34, 30, '#f2ece2'); { const c = P(0.8, 0.8, 84), rx = 0.34 * ISO.HW * Math.SQRT2, ry = 0.34 * ISO.HH * Math.SQRT2; for (let k = 0; k < 5; k++){ const a = -0.8 + k * 0.4; const p = [c[0] + rx * a * 0.9, c[1] + ry * Math.sqrt(1 - a * a) * 0.9 - 14]; ell(p[0], p[1], 3.5, 8, JADE_L, 1.3); glow(p[0], p[1], 14, 'rgba(160,255,210,A)', 0.4); } }
  const tip = dome(0.8, 0.8, 114, 0.37, JADE, {ribs: GOLD, h: 70}); line([tip[0], tip[1]], [tip[0], tip[1] - 26], GOLD_D, 3); ell(tip[0], tip[1] - 10, 5, 5, GOLD, 1.4); ell(tip[0], tip[1] - 28, 4, 4, JADE_L, 1.4);
  for (const [x, y] of [[1.42, 1.36], [0.2, 1.36], [1.42, 0.22]]){ box(x - 0.09, y - 0.09, 75, 0.18, 0.18, 32, '#f2ece2', {lw: 1.8}); line(P(x - 0.09, y + 0.09, 99), P(x + 0.09, y + 0.09, 99), GOLD, 2); const tp = dome(x, y, 107, 0.1, JADE, {h: 26}); line(tp, [tp[0], tp[1] - 10], GOLD_D, 2); }
  stepsX(1.5, 0.55, 0.55, 3, 12, '#e8e2d6'); jadeLamp(1.85, 0.45, 0); jadeLamp(1.85, 1.2, 0);
  for (const [x, y] of [[0.3, 1.62], [0.8, 1.62]]) pot(x, y, 0, JADE_D); }

// ================= СТИЛЬ C: «Гірська вежа» (вальмові дахи, вгору) =================
function hC1(){ contact(0.5, 0.5, 0.8, 0.8);
  for (const [x, y] of [[0.52, 0.52], [1.18, 0.52], [0.52, 1.18], [1.18, 1.18]]){ box(x - 0.06, y - 0.06, 0, 0.12, 0.12, 8, '#9a9080', {lw: 1.6}); poleZ(x, y, 8, 14, 0.06, '#5a3a22'); }
  box(0.46, 0.46, 22, 0.78, 0.78, 5, '#6a4428', {t: '#8a6040', lw: 1.8});
  const w = walls(0.5, 0.5, 27, 0.7, 0.7, 42, '#8a6040', 6); doorOn(w.mR, 0.32, 0.66, 0.8, '#4a2e1a'); windowOn(w.mL, 0.35, 0.4, 0.65, 0.72);
  roofHip(0.5, 0.5, 69, 0.7, 0.7, 34, '#7a6a52', {ov: 0.1, rows: 6});
  stepsX(1.24, 0.72, 0.26, 4, 24, '#7a5232'); crate(0.3, 1.3, 0, 0.14); }
function hC2(){ contact(0.35, 0.35, 1.05, 1.0);
  box(0.32, 0.32, 0, 1.0, 0.96, 10, '#8a8070', {lw: 2});
  const w = logWalls(0.35, 0.35, 10, 0.94, 0.9, 50, '#9a6a40'); doorOn(w.mR, 0.36, 0.62, 0.8); windowOn(w.mL, 0.2, 0.4, 0.4, 0.72); windowOn(w.mL, 0.62, 0.4, 0.82, 0.72);
  // галерея другого поверху
  box(0.3, 0.3, 60, 1.04, 1.0, 5, '#6a4428', {t: '#8a6040', lw: 1.8});
  const u = walls(0.4, 0.4, 65, 0.84, 0.8, 40, '#a0703f', 6); windowOn(u.mL, 0.3, 0.3, 0.7, 0.75); windowOn(u.mR, 0.3, 0.3, 0.7, 0.75);
  for (let k = 0; k <= 8; k++){ poleZ(0.32 + k * 0.125, 1.28, 65, 16, 0.02, '#6a4428'); poleZ(1.32, 0.32 + k * 0.12, 65, 16, 0.02, '#6a4428'); }
  oline(P(0.32, 1.28, 81), P(1.32, 1.28, 81), '#8a5e3a', 2.5, 1.2); oline(P(1.32, 0.32, 81), P(1.32, 1.28, 81), '#8a5e3a', 2.5, 1.2);
  roofHip(0.38, 0.38, 105, 0.88, 0.84, 42, '#8a4a2a', {ov: 0.14, rows: 7}); chimney(0.55, 0.5, 120, 36);
  for (const [x, y] of [[1.36, 1.32], [0.3, 1.32], [1.36, 0.3]]) poleZ(x, y, 10, 50, 0.05, '#6a4428');
  woodStack(1.45, 1.55); }
function hC3(){ contact(0.25, 0.25, 1.2, 1.2);
  const s = stoneWalls(0.3, 0.3, 0, 1.0, 1.0, 54, '#9e968a'); doorOn(s.mR, 0.38, 0.64, 0.82, '#5a2e1a'); windowOn(s.mL, 0.3, 0.45, 0.5, 0.75);
  const s2 = stoneWalls(0.38, 0.38, 54, 0.84, 0.84, 48, '#a69e92'); windowOn(s2.mL, 0.2, 0.35, 0.42, 0.75); windowOn(s2.mL, 0.58, 0.35, 0.8, 0.75); windowOn(s2.mR, 0.35, 0.35, 0.65, 0.75);
  line(s2.mL(0, 0), s2.mL(1, 0), '#6a645a', 3); line(s2.mR(0, 0), s2.mR(1, 0), '#5a544a', 3);
  // дерев'яний балкон
  box(1.22, 0.55, 64, 0.16, 0.5, 5, '#6a4428', {t: '#8a6040', lw: 1.6}); for (let k = 0; k <= 4; k++) poleZ(1.37, 0.57 + k * 0.115, 69, 14, 0.02, '#6a4428'); oline(P(1.37, 0.57, 83), P(1.37, 1.03, 83), '#8a5e3a', 2.4, 1.2);
  for (const t of [0.6, 0.95]){ const a = P(1.22, t, 40), b = P(1.36, t, 64); line(a, b, '#5a3a22', 3); }
  roofHip(0.34, 0.34, 102, 0.92, 0.92, 50, '#6a6a70', {ov: 0.16, rows: 8}); chimney(0.5, 0.5, 120, 44, '#8a8070');
  stepsX(1.3, 0.65, 0.3, 3, 10, '#9a9080'); pot(1.55, 1.25, 0); }
function hC4(){ contact(0.15, 0.15, 1.5, 1.5); box(0.12, 0.12, 0, 1.36, 1.36, 12, '#e2dacc', {lw: 2}); stepsX(1.48, 0.55, 0.6, 3, 12, '#ddd5c6');
  const m = marbleWalls(0.3, 0.3, 12, 1.0, 1.0, 56, '#eee8dc'); archWin(m.mL, 0.2, 0.25, 0.4, 0.6); archWin(m.mL, 0.6, 0.25, 0.8, 0.6); doorOn(m.mR, 0.38, 0.62, 0.72, '#6a3a22');
  // обхідна колонада першого ярусу
  for (let k = 0; k < 4; k++){ column(0.2 + k * 0.38, 1.4, 12, 58); column(1.4, 0.2 + k * 0.38, 12, 58); }
  const r1 = roofHip(0.15, 0.15, 70, 1.3, 1.3, 22, '#5a6a7a', {curve: true, lift: 8, ov: 0.08, rows: 5, trim: '#d8d0c2'});
  const s2 = marbleWalls(0.45, 0.45, 82, 0.7, 0.7, 40, '#f2ece2'); archWin(s2.mL, 0.3, 0.2, 0.7, 0.6); archWin(s2.mR, 0.3, 0.2, 0.7, 0.6);
  const r2 = roofHip(0.42, 0.42, 122, 0.76, 0.76, 40, '#5a6a7a', {curve: true, lift: 8, ov: 0.12, rows: 7, trim: '#d8d0c2'});
  const t = r2.R0; ell(t[0], t[1] - 6, 5, 6, '#d8d0c2', 1.4);
  pot(0.15, 1.6, 0, '#d8d0c2'); pot(1.62, 0.15, 0, '#d8d0c2'); }
function hC5(){ contact(0.1, 0.1, 1.65, 1.65); box(0.06, 0.06, 0, 1.48, 1.48, 14, '#efe9de', {lw: 2}); box(0.1, 0.1, 14, 1.4, 1.4, 3, GOLD, {lw: 1.4}); stepsX(1.54, 0.55, 0.6, 3, 14, '#e8e2d6');
  // пагода на три яруси
  const m = marbleWalls(0.32, 0.32, 17, 1.0, 1.0, 52, '#f2ece2', {trim: GOLD}); for (const mm of [m.mL, m.mR]){ poly(quadUV(mm, 0.12, 0.18, 0.36, 0.8), '#ffcf6a', 1.6); line(mm(0.24, 0.18), mm(0.24, 0.8), JADE_D, 2); poly(quadUV(mm, 0.64, 0.18, 0.88, 0.8), '#ffcf6a', 1.6); line(mm(0.76, 0.18), mm(0.76, 0.8), JADE_D, 2); glow(...mm(0.5, 0.5), 50, 'rgba(255,200,110,A)', 0.3); }
  doorOn(m.mR, 0.4, 0.6, 0.72, '#8a2a1a');
  for (let k = 0; k < 4; k++){ redPillar(0.2 + k * 0.38, 1.42, 17, 52, JADE_D); redPillar(1.42, 0.2 + k * 0.38, 17, 52, JADE_D); }
  const r1 = roofHip(0.14, 0.14, 69, 1.32, 1.32, 22, JADE, {curve: true, lift: 14, ov: 0.12, ribs: true, trim: GOLD, ridge: GOLD});
  const s2 = marbleWalls(0.42, 0.42, 82, 0.8, 0.8, 34, '#f2ece2', {trim: GOLD}); for (const mm of [s2.mL, s2.mR]) { poly(quadUV(mm, 0.3, 0.2, 0.7, 0.8), JADE, 1.4); poly(quadUV(mm, 0.36, 0.28, 0.64, 0.72), '#ffcf6a', 1.2); }
  const r2 = roofHip(0.34, 0.34, 116, 0.96, 0.96, 20, JADE, {curve: true, lift: 12, ov: 0.1, ribs: true, trim: GOLD, ridge: GOLD});
  const s3 = marbleWalls(0.52, 0.52, 128, 0.6, 0.6, 28, '#f2ece2', {trim: GOLD}); for (const mm of [s3.mL, s3.mR]) poly(quadUV(mm, 0.3, 0.2, 0.7, 0.8), '#ffcf6a', 1.2);
  const r3 = roofHip(0.48, 0.48, 156, 0.68, 0.68, 40, JADE, {curve: true, lift: 10, ov: 0.1, ribs: true, trim: GOLD, ridge: GOLD});
  const t = r3.R0; line(t, [t[0], t[1] - 34], GOLD_D, 3); for (const k of [8, 16, 24]) ell(t[0], t[1] - k, 6 - k / 8, 3, GOLD, 1.2); ell(t[0], t[1] - 36, 4, 5, JADE_L, 1.3);
  for (const p of [r1.C, r1.D, r1.B, r2.C, r2.D, r2.B]) hangLamp(p);
  jadeLamp(1.88, 0.42, 0); jadeLamp(1.88, 1.3, 0); flagJade(0.12, 1.75, 170); }

const HOUSE_VARS = [
  {n: 'A · Хата старателя', d: 'двосхилий дах; дошки → зруб → камінь з дерев’яним поверхом → мармур з портиком → нефритовий палац', f: [hA1, hA2, hA3, hA4, hA5]},
  {n: 'B · Саманний двір', d: 'пласкі дахи пустелі; саман → двір з вежечкою → кам’яна фортечка → мармур з банею → нефритова баня', f: [hB1, hB2, hB3, hB4, hB5]},
  {n: 'C · Гірська вежа', d: 'вальмові дахи, росте вгору; хатка на палях → дім з галереєю → кам’яна вежа → мармуровий павільйон → нефритова пагода', f: [hC1, hC2, hC3, hC4, hC5]},
];
const LV_TITLES = ['1 · Дерев’яна', '2 · Велика дерев’яна', '3 · Кам’яна', '4 · Мармурова', '5 · Нефритова'];
function drawHouseSheet(ctx){
  const CW = 520, CH = 520, LX = 40, TY = 110;
  const W = LX + CW * 5 + 20, H = TY + (CH + 70) * 3 + 10; ctx.canvas.width = W; ctx.canvas.height = H;
  ctx.fillStyle = '#2a2026'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#f3c86a'; ctx.font = '900 44px Rubik'; ctx.fillText('Житловий дім — 3 варіанти × 5 рівнів', LX, 58);
  ctx.fillStyle = '#d8c8b0'; ctx.font = '700 22px Rubik'; LV_TITLES.forEach((t, i) => ctx.fillText(t, LX + i * CW + 20, TY - 12));
  HOUSE_VARS.forEach((v, r) => {
    const y0 = TY + r * (CH + 70);
    ctx.fillStyle = '#f3c86a'; ctx.font = '900 30px Rubik'; ctx.fillText(v.n, LX, y0 + 36); ctx.fillStyle = '#bfae98'; ctx.font = '700 19px Rubik'; ctx.fillText(v.d, LX + 360, y0 + 34);
    v.f.forEach((fn, i) => {
      const x0 = LX + i * CW; ctx.fillStyle = 'rgba(255,240,220,.05)'; ctx.fillRect(x0 + 6, y0 + 52, CW - 12, CH);
      setCtx(ctx); const sv = {...ISO}; const zs = Z; Z = () => 0; ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, y0 + 52, CW - 12, CH); ctx.clip();
      ctx.translate(x0 + CW / 2, y0 + 52 + 255); ctx.scale(1.25, 1.25); ISO.OX = 0; ISO.OY = 0;
      try { plate(2, 2); seed(7); fn(); } catch (e){ console.log('ERR ' + fn.name + ' ' + e.stack); ctx.fillStyle = 'red'; ctx.fillText(e.message, -200, 0); }
      ctx.restore(); Z = zs; Object.assign(ISO, sv);
    });
  });
}

// ---------- A5 перероблено: виростає з білого дому з портиком (A4) ----------
function jadeRoofX(x, y, z, w, d, rh, opt = {}){ const fm = roofX(x, y, z, w, d, rh, JADE, Object.assign({wall: '#efe9de', gable: '#f2ece2'}, opt)); line(P(x - 0.08, y + d / 2, z + rh), P(x + w + 0.08, y + d / 2, z + rh), GOLD, 3); line(fm(0, 1), fm(1, 1), GOLD, 2.4); return fm; }
function portico(x0, y0, y1, z, h, colCol, n = 4){ // портик з фронтоном, звернений на +x
  box(x0, y0, 0, 0.34, y1 - y0, z, '#e2dacc', {lw: 1.8}); stepsX(x0 + 0.34, y0 + 0.1, y1 - y0 - 0.2, 3, z, '#ddd5c6');
  for (let k = 0; k < n; k++) column(x0 + 0.26, y0 + 0.05 + k * (y1 - y0 - 0.1) / (n - 1), z, h, colCol, GOLD);
  const pz = z + h; box(x0 - 0.01, y0 - 0.02, pz, 0.36, y1 - y0 + 0.04, 8, '#efe9de', {lw: 1.8}); line(P(x0 + 0.35, y0 - 0.02, pz + 4), P(x0 + 0.35, y1 + 0.02, pz + 4), GOLD, 2.4);
  roofX(x0 - 0.01, y0 - 0.02, pz + 8, 0.36, y1 - y0 + 0.04, 38, JADE, {gable: '#f2ece2', ov: 0.04});
  const c = P(x0 + 0.35, (y0 + y1) / 2, pz + 24); ell(c[0], c[1], 8, 9, GOLD, 1.6); ell(c[0], c[1], 4, 5, JADE_L, 1.2);
}
function belvedere(cx, cy, z){ drum(cx, cy, z, 0.13, 22, '#f2ece2'); const c = P(cx, cy, z); for (const dx of [-8, 0, 8]) ell(c[0] + dx, c[1] - 9, 2.5, 6, '#ffcf6a', 1.1); line([c[0] - 16, c[1] - 22], [c[0] + 16, c[1] - 22], GOLD, 2.4); const t = dome(cx, cy, z + 22, 0.14, JADE, {ribs: GOLD, h: 30}); line(t, [t[0], t[1] - 14], GOLD_D, 2.4); ell(t[0], t[1] - 15, 3.5, 4, GOLD, 1.2); }
function goldUrn(x, y, z){ const p = P(x, y, z); poly([[p[0] - 5, p[1]], [p[0] + 5, p[1]], [p[0] + 8, p[1] - 10], [p[0] + 4, p[1] - 16], [p[0] - 4, p[1] - 16], [p[0] - 8, p[1] - 10]], GOLD, 1.4); ell(p[0], p[1] - 17, 4, 2, GOLD_D, 1); }

function hA5a(){ // Нефритова садиба: той самий дім, але з бічним крилом, нефритовим дахом, бельведером і золотом
  contact(0.05, 0.05, 1.85, 1.75); box(0.02, 0.02, 0, 1.56, 1.66, 12, '#efe9de', {lw: 2});
  // бічне крило ззаду ліворуч
  const wg = marbleWalls(0.08, 0.08, 12, 0.5, 0.95, 56, '#efe8dc', {trim: GOLD}); archWin(wg.mL, 0.25, 0.3, 0.75, 0.62); archWin(wg.mR, 0.15, 0.3, 0.4, 0.62); archWin(wg.mR, 0.6, 0.3, 0.85, 0.62);
  roofX(0.08, 0.08, 68, 0.5, 0.95, 34, JADE, {wall: '#efe9de', gable: '#f2ece2'});
  // головний блок (як A4, але більший)
  const m = marbleWalls(0.32, 0.38, 12, 1.24, 1.24, 80, '#f2ece2', {trim: GOLD}); for (const u of [0.1, 0.41, 0.72]) archWin(m.mL, u, 0.28, u + 0.18, 0.62, GOLD); archWin(m.mR, 0.1, 0.28, 0.24, 0.62, GOLD); archWin(m.mR, 0.78, 0.28, 0.9, 0.62, GOLD);
  doorOn(m.mR, 0.42, 0.62, 0.72, '#7a2a1a'); poly(quadUV(m.mR, 0.4, 0.72, 0.64, 0.78), GOLD, 1.2);
  jadeRoofX(0.32, 0.38, 92, 1.24, 1.24, 60, {gableWin: true});
  belvedere(0.94, 1.0, 140);
  portico(1.56, 0.5, 1.5, 12, 74, '#f4efe6');
  jadeLamp(1.95, 0.42, 0); jadeLamp(1.95, 1.58, 0); goldUrn(0.2, 1.82, 0); goldUrn(0.7, 1.82, 0); pot(1.2, 1.82, 0, JADE_D); }

function hA5b(){ // Двоповерховий: другий поверх, портик на два поверхи, балкон із золотою балюстрадою
  contact(0.1, 0.12, 1.75, 1.6); box(0.07, 0.1, 0, 1.46, 1.4, 12, '#efe9de', {lw: 2});
  const m = marbleWalls(0.12, 0.15, 12, 1.36, 1.3, 62, '#f2ece2'); for (const u of [0.1, 0.41, 0.72]) archWin(m.mL, u, 0.25, u + 0.18, 0.62, GOLD); archWin(m.mR, 0.08, 0.25, 0.22, 0.62, GOLD);
  doorOn(m.mR, 0.42, 0.62, 0.74, '#7a2a1a');
  box(0.1, 0.13, 74, 1.4, 1.34, 5, '#e2dacc', {lw: 1.6}); line(P(0.1, 1.47, 76), P(1.5, 1.47, 76), GOLD, 2.4);
  const u = marbleWalls(0.14, 0.17, 79, 1.32, 1.26, 56, '#f2ece2', {trim: GOLD}); for (const k of [0.1, 0.41, 0.72]) { poly(quadUV(u.mL, k, 0.2, k + 0.18, 0.75), JADE, 1.4); poly(quadUV(u.mL, k + 0.03, 0.26, k + 0.15, 0.7), '#ffcf6a', 1.2); } poly(quadUV(u.mR, 0.08, 0.2, 0.24, 0.75), JADE, 1.4); poly(quadUV(u.mR, 0.11, 0.26, 0.21, 0.7), '#ffcf6a', 1.2);
  doorOn(u.mR, 0.42, 0.62, 0.78, JADE_D);
  jadeRoofX(0.14, 0.17, 135, 1.32, 1.26, 62, {gableWin: true}); chimney(0.35, 0.35, 160, 40, '#d8d0c2');
  // портик у два поверхи з балконом
  box(1.48, 0.4, 0, 0.36, 0.86, 12, '#e2dacc', {lw: 1.8}); stepsX(1.84, 0.5, 0.66, 3, 12, '#ddd5c6');
  for (const yy of [0.44, 0.7, 0.98, 1.22]) column(1.76, yy, 12, 124, '#f4efe6', GOLD);
  box(1.48, 0.4, 74, 0.3, 0.86, 6, '#e8e2d6', {lw: 1.6}); for (let k = 0; k <= 10; k++) poleZ(1.76, 0.42 + k * 0.082, 80, 14, 0.018, GOLD_D); oline(P(1.76, 0.42, 95), P(1.76, 1.24, 95), GOLD, 2.4, 1.2);
  const pz = 136; box(1.46, 0.36, pz, 0.38, 0.94, 8, '#efe9de', {lw: 1.8}); line(P(1.84, 0.36, pz + 4), P(1.84, 1.3, pz + 4), GOLD, 2.4);
  roofX(1.46, 0.36, pz + 8, 0.38, 0.94, 40, JADE, {gable: '#f2ece2', ov: 0.04}); const c = P(1.84, 0.83, pz + 24); ell(c[0], c[1], 8, 9, GOLD, 1.6); ell(c[0], c[1], 4, 5, JADE_L, 1.2);
  for (const [x, y] of [[0.1, 1.47], [1.5, 1.47], [1.5, 0.13]]) goldUrn(x, y, 140);
  jadeLamp(1.98, 0.38, 0); jadeLamp(1.98, 1.36, 0); pot(0.3, 1.7, 0, JADE_D); pot(0.9, 1.7, 0, JADE_D); }

function hA5c(){ // Палац із галереєю: колонада вздовж фасаду, центральний фронтон, фонтан перед входом
  contact(0.05, 0.05, 1.85, 1.85); box(0.02, 0.02, 0, 1.7, 1.7, 12, '#efe9de', {lw: 2});
  const m = marbleWalls(0.15, 0.15, 12, 1.2, 1.2, 82, '#f2ece2', {trim: GOLD}); for (const u of [0.1, 0.41, 0.72]) archWin(m.mL, u, 0.26, u + 0.18, 0.64, GOLD); archWin(m.mR, 0.1, 0.26, 0.24, 0.64, GOLD); archWin(m.mR, 0.76, 0.26, 0.9, 0.64, GOLD);
  doorOn(m.mR, 0.42, 0.6, 0.74, '#7a2a1a');
  jadeRoofX(0.15, 0.15, 94, 1.2, 1.2, 64, {gableWin: true});
  // галерея з колонами по двох передніх боках, нефритовий дах-накриття
  for (let k = 0; k < 5; k++) column(0.18 + k * 0.32, 1.6, 12, 64, '#f4efe6', GOLD);
  for (let k = 0; k < 4; k++) column(1.6, 0.18 + k * 0.32, 12, 64, '#f4efe6', GOLD);
  const z = 76; const gr = [P(0.12, 1.35, z + 22), P(1.35, 1.35, z + 22), P(1.66, 1.66, z), P(0.12, 1.66, z)]; poly(gr, JADE, 2.2); planks(fmap(gr[0], gr[1], gr[3]), 10, JADE_D, 1.4, 'v');
  const gr2 = [P(1.35, 0.12, z + 22), P(1.66, 0.12, z), P(1.66, 1.66, z), P(1.35, 1.35, z + 22)]; poly(gr2, shade(JADE, 0.8), 2.2); planks(fmap(gr2[0], gr2[3], gr2[1]), 10, JADE_D, 1.4, 'v');
  line(P(0.12, 1.66, z), P(1.66, 1.66, z), GOLD, 3); line(P(1.66, 0.12, z), P(1.66, 1.66, z), GOLD, 3);
  // центральний фронтон над входом
  const pz = z; roofX(1.5, 0.58, pz, 0.24, 0.5, 34, JADE, {gable: '#f2ece2', ov: 0.03}); const c = P(1.74, 0.83, pz + 14); ell(c[0], c[1], 7, 8, GOLD, 1.5); ell(c[0], c[1], 3.5, 4, JADE_L, 1.1);
  belvedere(0.75, 0.75, 145);
  // фонтан
  const f = P(1.86, 1.86, 0); ell(f[0], f[1], 22, 11, '#e8e2d6', 2); ell(f[0], f[1] - 2, 17, 8, '#5ab8c8', 1.4); line([f[0], f[1] - 2], [f[0], f[1] - 20], '#d8d0c2', 4); ell(f[0], f[1] - 21, 7, 3, JADE, 1.2); for (const dx of [-8, 8]){ g.beginPath(); g.moveTo(f[0], f[1] - 22); g.quadraticCurveTo(f[0] + dx, f[1] - 30, f[0] + dx * 1.6, f[1] - 6); g.strokeStyle = 'rgba(200,240,255,.8)'; g.lineWidth = 1.6; g.stroke(); }
  jadeLamp(0.05, 1.9, 0); jadeLamp(1.9, 0.05, 0); }

function drawA5Sheet(ctx){
  const CW = 520, CH = 520, LX = 40, TY = 110, rows = [[hA1, hA2, hA3, hA4], [hA5a, hA5b, hA5c]];
  const names = [['1 · Дерев’яна', '2 · Велика дерев’яна', '3 · Кам’яна', '4 · Мармурова'], ['5а · Нефритова садиба', '5б · Два поверхи з балконом', '5в · Палац із галереєю']];
  const W = LX + CW * 4 + 20, H = TY + (CH + 60) * 2; ctx.canvas.width = W; ctx.canvas.height = H; ctx.fillStyle = '#2a2026'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#f3c86a'; ctx.font = '900 42px Rubik'; ctx.fillText('Хата старателя: 1–4 обрано, три нові варіанти 5-го рівня', LX, 58);
  rows.forEach((row, r) => { const y0 = TY + r * (CH + 60); row.forEach((fn, i) => {
    const x0 = LX + i * CW; ctx.fillStyle = '#d8c8b0'; ctx.font = '700 24px Rubik'; ctx.fillText(names[r][i], x0 + 16, y0 + 8);
    ctx.fillStyle = 'rgba(255,240,220,.05)'; ctx.fillRect(x0 + 6, y0 + 22, CW - 12, CH);
    setCtx(ctx); const sv = {...ISO}; const zs = Z; Z = () => 0; ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, y0 + 22, CW - 12, CH); ctx.clip();
    ctx.translate(x0 + CW / 2, y0 + 22 + 255); ctx.scale(1.25, 1.25); ISO.OX = 0; ISO.OY = 0;
    try { plate(2, 2); seed(7); fn(); } catch (e){ console.log('ERR ' + fn.name + ' ' + e.stack); }
    ctx.restore(); Z = zs; Object.assign(ISO, sv); }); });
}

// ===================== загальний аркуш =====================
function drawVarSheet(ctx, title, rows){ // rows: [{n, d, f: [fn×5]}]
  const CW = 520, CH = 520, LX = 40, TY = 110;
  const W = LX + CW * 5 + 20, H = TY + (CH + 70) * rows.length + 10; ctx.canvas.width = W; ctx.canvas.height = H;
  ctx.fillStyle = '#2a2026'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#f3c86a'; ctx.font = '900 44px Rubik'; ctx.fillText(title, LX, 58);
  ctx.fillStyle = '#d8c8b0'; ctx.font = '700 22px Rubik'; LV_TITLES.forEach((t, i) => ctx.fillText(t, LX + i * CW + 20, TY - 12));
  rows.forEach((v, r) => { const y0 = TY + r * (CH + 70);
    ctx.fillStyle = '#f3c86a'; ctx.font = '900 30px Rubik'; ctx.fillText(v.n, LX, y0 + 36); const tw = ctx.measureText(v.n).width; ctx.fillStyle = '#bfae98'; ctx.font = '700 19px Rubik'; ctx.fillText(v.d, LX + Math.max(400, tw + 30), y0 + 34);
    v.f.forEach((fn, i) => { const x0 = LX + i * CW; ctx.fillStyle = 'rgba(255,240,220,.05)'; ctx.fillRect(x0 + 6, y0 + 52, CW - 12, CH);
      setCtx(ctx); const sv = {...ISO}; const zs = Z; Z = () => 0; ctx.save(); ctx.beginPath(); ctx.rect(x0 + 6, y0 + 52, CW - 12, CH); ctx.clip();
      ctx.translate(x0 + CW / 2, y0 + 52 + 255); ctx.scale(1.25, 1.25); ISO.OX = 0; ISO.OY = 0;
      try { plate(2, 2); seed(7); fn(); } catch (e){ console.log('ERR ' + fn.name + ' ' + e.stack); }
      ctx.restore(); Z = zs; Object.assign(ISO, sv); }); });
}

// --- storevars.js
// ===== Склад: 3 варіанти × 5 рівнів (ескізи, не в грі) =====
function barnDoor(m, u0, u1, v1, col = '#7a4a2a'){ poly(quadUV(m, u0 - 0.03, 0, u1 + 0.03, v1 + 0.05), '#3a2212', 2); const um = (u0 + u1) / 2;
  for (const [a, b] of [[u0, um], [um, u1]]){ poly(quadUV(m, a, 0, b, v1), col, 1.6); planks(fmap(m(a, 0), m(b, 0), m(a, v1)), 3, shade(col, 0.7), 1, 'v'); line(m(a, 0.05), m(b, v1 - 0.05), shade(col, 1.2), 2.4); line(m(a, v1 - 0.05), m(b, 0.05), shade(col, 1.2), 2.4); poly(quadUV(m, a, 0, b, v1), null, 1.6); } }
function sackAt(x, y, z, c = '#c4ae82'){ const [cx, cy] = P(x, y, z); blob(cx, cy - 8, 10, 9, 0.12, 0.9); g.fillStyle = c; g.fill(); stroke(1.8); line([cx - 3, cy - 16], [cx + 3, cy - 16], '#8a7450', 1.8); }
function cone(cx, cy, z, r, h, col, opt = {}){ const c = P(cx, cy, z), rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2;
  g.beginPath(); g.ellipse(c[0], c[1], rx, ry, 0, 0, Math.PI); g.lineTo(c[0], c[1] - h); g.closePath();
  const gr = g.createLinearGradient(c[0] - rx, 0, c[0] + rx, 0); gr.addColorStop(0, shade(col, 1.2)); gr.addColorStop(0.5, col); gr.addColorStop(1, shade(col, 0.6)); g.fillStyle = gr; g.fill(); stroke(2.2);
  if (opt.lines) for (let k = -3; k <= 3; k++){ const t = k / 3.6; line([c[0] + rx * t, c[1] + ry * Math.sqrt(1 - t * t)], [c[0], c[1] - h], opt.lines, 1.2); }
  if (opt.rows) for (let k = 1; k < opt.rows; k++){ const t = k / opt.rows; g.beginPath(); g.ellipse(c[0], c[1] - h * t, rx * (1 - t), ry * (1 - t), 0, 0, Math.PI); g.strokeStyle = shade(col, 0.7); g.lineWidth = 1.3; g.stroke(); }
  return [c[0], c[1] - h]; }
function cyl(cx, cy, z, r, h, col, mat){ drum(cx, cy, z, r, h, col); const c = P(cx, cy, z), rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2;
  g.save(); g.beginPath(); g.ellipse(c[0], c[1], rx, ry, 0, 0, Math.PI); g.lineTo(c[0] - rx, c[1] - h); g.lineTo(c[0] + rx, c[1] - h); g.closePath(); g.clip();
  if (mat === 'plank') for (let k = -5; k <= 5; k++){ const t = k / 5.5; line([c[0] + rx * t, c[1] + ry * Math.sqrt(1 - t * t)], [c[0] + rx * t, c[1] - h], 'rgba(40,20,8,.5)', 1.3); }
  if (mat === 'stone' || mat === 'marble'){ const n = Math.round(h / 12); for (let r2 = 1; r2 < n; r2++){ g.beginPath(); g.ellipse(c[0], c[1] - h * r2 / n, rx, ry, 0, 0, Math.PI); g.strokeStyle = mat === 'stone' ? 'rgba(60,50,40,.6)' : 'rgba(150,140,125,.45)'; g.lineWidth = 1.2; g.stroke();
    if (mat === 'stone') for (let k = -4; k <= 4; k++){ const t = (k + (r2 % 2) * 0.5) / 4.6; if (Math.abs(t) > 0.98) continue; const y1 = c[1] + ry * Math.sqrt(1 - t * t) - h * r2 / n; line([c[0] + rx * t, y1], [c[0] + rx * t, y1 - h / n], 'rgba(60,50,40,.5)', 1.1); } } }
  if (mat === 'hoops') for (const t of [0.15, 0.5, 0.85]){ g.beginPath(); g.ellipse(c[0], c[1] - h * t, rx, ry, 0, 0, Math.PI); g.strokeStyle = '#3a3c42'; g.lineWidth = 2.6; g.stroke(); }
  g.restore(); return {c, rx, ry}; }
function railsX(x0, x1, y, z = 0){ for (const dy of [-0.07, 0.07]) oline(P(x0, y + dy, z + 1), P(x1, y + dy, z + 1), '#8a8a92', 2, 1.2); for (let x = x0; x < x1; x += 0.12) box(x, y - 0.11, z, 0.05, 0.22, 2, '#6a4428', {lw: 1}); }
function cartAt(x, y, z = 0, ore = '#8a8070'){ box(x, y - 0.1, z + 6, 0.3, 0.2, 18, '#6a5a50', {t: ore, lw: 1.8}); for (const xx of [x + 0.05, x + 0.25]){ const p = P(xx, y + 0.1, z + 5); ell(p[0], p[1], 5, 5, '#2a2a30', 1.2); } for (let k = 0; k < 4; k++){ const p = P(x + R(0.05, 0.25), y + R(-0.05, 0.05), z + 26); ell(p[0], p[1], 5, 3.5, shade(ore, R(0.8, 1.2)), 1); } }
function hoist(x, y, z, col = '#6a4428'){ const a = P(x, y, z), b = P(x + 0.22, y, z); oline(a, b, col, 4, 1.4); line(b, [b[0], b[1] + 30], '#c8b48a', 1.6); crate(x + 0.16, y - 0.06, z - 58, 0.11, '#a87a48'); }

// ---------- A: Амбар ----------
function sA1(){ storage(0.55, 0.6); sackAt(1.2, 1.35, 0); sackAt(1.35, 1.25, 0, '#b8a274'); }
function sA2(){ contact(0.3, 0.35, 1.25, 1.0); box(0.27, 0.32, 0, 1.31, 1.06, 6, '#8a8070', {lw: 2});
  const w = walls(0.3, 0.35, 6, 1.25, 1.0, 62, '#8a3e2a', 8); barnDoor(w.mR, 0.25, 0.75, 0.78, '#7a4a2a'); for (const m of [w.mR]) { line(m(0.25, 0.86), m(0.75, 0.86), '#e8d8b8', 3); }
  windowOn(w.mL, 0.2, 0.5, 0.36, 0.75, false); windowOn(w.mL, 0.64, 0.5, 0.8, 0.75, false);
  roofX(0.3, 0.35, 68, 1.25, 1.0, 58, '#6a5a4a', {wall: '#8a3e2a', gable: '#8a3e2a'});
  const gp = P(1.55, 0.85, 98); poly([[gp[0] - 10, gp[1] + 4], [gp[0] + 12, gp[1] + 14], [gp[0] + 12, gp[1] - 12], [gp[0] - 10, gp[1] - 22]], '#3a2212', 1.6); // люк на горище
  hoist(1.56, 0.85, 120); crate(1.6, 1.2, 0, 0.15); sackAt(1.75, 0.5, 0); sackAt(1.82, 0.65, 0, '#b8a274'); barrel(0.25, 1.55, 0); }
function sA3(){ contact(0.2, 0.25, 1.4, 1.15);
  const s = stoneWalls(0.22, 0.28, 0, 1.3, 1.08, 56, '#a39a8c'); barnDoor(s.mR, 0.26, 0.74, 0.74, '#6a3a22'); poly(quadUV(s.mR, 0.22, 0.74, 0.78, 0.84), '#8a8070', 1.4);
  for (const u of [0.15, 0.45, 0.75]) poly(quadUV(s.mL, u, 0.55, u + 0.1, 0.78), '#2a2220', 1.4);
  const gz = 56; const g1 = [P(1.52, 0.28, gz), P(1.52, 1.36, gz), P(1.52, 0.82, gz + 52)]; poly(g1, '#9a6a40', 2); planks(fmap(g1[0], g1[1], g1[2]), 6, 'rgba(50,25,10,.5)', 1.3, 'v');
  roofX(0.22, 0.28, gz, 1.3, 1.08, 52, '#7a3a2a', {wall: '#9a6a40', gable: '#9a6a40'}); hoist(1.58, 0.82, 96);
  // рампа
  const r = [P(1.52, 0.5, 0), P(1.85, 0.5, 0), P(1.85, 1.14, 0), P(1.52, 1.14, 0)]; box(1.52, 0.5, 0, 0.18, 0.64, 8, '#8a8070', {lw: 1.6}); stepsX(1.7, 0.5, 0.64, 2, 6, '#9a9080');
  crate(1.85, 1.3, 0, 0.15); crate(1.85, 1.3, 24, 0.12, '#a87a48'); sackAt(0.3, 1.55, 0); sackAt(0.45, 1.62, 0, '#b8a274'); barrel(0.7, 1.6, 0); }
function sA4(){ contact(0.15, 0.2, 1.55, 1.3); box(0.12, 0.17, 0, 1.42, 1.22, 10, '#d8d0c2', {lw: 2});
  const m = marbleWalls(0.15, 0.2, 10, 1.36, 1.16, 64, '#eee8dc'); 
  const gate = (mm, u0, u1) => { archWin(mm, u0, 0.02, u1, 0.6, '#c9c0b0', false); barnDoor(mm, u0 + 0.01, u1 - 0.01, 0.6, '#6a3a22'); };
  gate(m.mR, 0.3, 0.7); for (const u of [0.1, 0.42, 0.74]) archWin(m.mL, u, 0.4, u + 0.15, 0.62, '#c9c0b0');
  roofX(0.15, 0.2, 74, 1.36, 1.16, 56, '#5a6a7a', {wall: '#e8e2d6', gable: '#efe9de', gableWin: true});
  box(1.51, 0.45, 0, 0.3, 0.7, 10, '#e2dacc', {lw: 1.6}); stepsX(1.81, 0.5, 0.6, 2, 8, '#ddd5c6');
  for (const [x, y] of [[1.64, 0.42], [1.64, 1.18]]) column(x, y, 10, 60);
  crate(1.85, 1.3, 0, 0.15, '#b88a58'); sackAt(0.3, 1.6, 0); sackAt(0.5, 1.6, 0); pot(1.9, 0.3, 0, '#d8d0c2'); }
function sA5(){ contact(0.1, 0.12, 1.7, 1.45); box(0.07, 0.1, 0, 1.5, 1.32, 12, '#efe9de', {lw: 2}); box(0.1, 0.13, 12, 1.44, 1.26, 3, GOLD, {lw: 1.4});
  const m = marbleWalls(0.13, 0.16, 15, 1.4, 1.2, 70, '#f2ece2', {trim: GOLD});
  archWin(m.mR, 0.3, 0.02, 0.7, 0.62, GOLD, false); barnDoor(m.mR, 0.31, 0.69, 0.62, JADE_D);
  for (const u of [0.1, 0.42, 0.74]) archWin(m.mL, u, 0.4, u + 0.15, 0.64, GOLD);
  jadeRoofX(0.13, 0.16, 85, 1.4, 1.2, 60, {gableWin: true});
  box(1.53, 0.42, 0, 0.32, 0.76, 12, '#e2dacc', {lw: 1.6}); stepsX(1.85, 0.48, 0.64, 2, 10, '#ddd5c6');
  for (const [x, y] of [[1.68, 0.4], [1.68, 1.2]]) column(x, y, 12, 68, '#f4efe6', GOLD);
  box(1.52, 0.36, 80, 0.36, 0.9, 6, '#efe9de', {lw: 1.6}); roofX(1.52, 0.36, 86, 0.36, 0.9, 30, JADE, {gable: '#f2ece2', ov: 0.03}); const c = P(1.88, 0.81, 100); ell(c[0], c[1], 7, 8, GOLD, 1.5); ell(c[0], c[1], 3.5, 4, JADE_L, 1.1);
  // кран-стріла з нефритовим ліхтарем
  poleZ(0.2, 1.55, 0, 120, 0.06, '#5a3a24'); oline(P(0.2, 1.55, 118), P(0.62, 1.55, 118), '#5a3a24', 3, 1.3); line(P(0.6, 1.55, 118), P(0.6, 1.55, 60), '#c8b48a', 1.6); crate(0.54, 1.49, 36, 0.12, '#b88a58'); ell(...P(0.2, 1.55, 124), 4, 4, GOLD, 1.2);
  jadeLamp(1.98, 0.38, 0); jadeLamp(1.98, 1.22, 0); sackAt(0.9, 1.68, 0); crate(1.15, 1.66, 0, 0.14, '#b88a58'); }

// ---------- B: Рудний склад з рейками ----------
function sB1(){ contact(0.3, 0.4, 1.3, 0.9); railsX(0.05, 1.95, 1.55);
  for (const [x, y] of [[0.45, 0.5], [1.25, 0.5], [0.45, 1.2], [1.25, 1.2]]) poleZ(x, y, 0, 52, 0.05, '#6a4428');
  crate(0.55, 0.6, 0); crate(0.75, 0.6, 0, 0.16, '#8a5e34'); crate(0.58, 0.64, 26, 0.13, '#a87a48'); barrel(1.0, 0.75, 0); sackAt(0.9, 1.0, 0); sackAt(1.1, 1.05, 0, '#b8a274');
  const t = [P(0.38, 0.44, 58), P(1.32, 0.44, 58), P(1.32, 1.26, 50), P(0.38, 1.26, 50)]; g.beginPath(); g.moveTo(...t[0]); g.lineTo(...t[1]); g.lineTo(...t[2]); g.quadraticCurveTo((t[2][0] + t[3][0]) / 2, (t[2][1] + t[3][1]) / 2 + 10, ...t[3]); g.closePath(); g.fillStyle = '#c8b07a'; g.fill(); stroke(2.2); planks(fmap(t[0], t[1], t[3]), 4, 'rgba(120,90,50,.5)', 1.3, 'v');
  cartAt(1.4, 1.55); }
function sB2(){ contact(0.25, 0.25, 1.4, 1.1); railsX(0.05, 1.95, 1.55);
  for (const [x, y] of [[0.3, 0.3], [1.5, 0.3], [0.3, 1.25], [1.5, 1.25], [0.9, 1.25]]) poleZ(x, y, 0, 26, 0.07, '#5a3a22');
  box(0.25, 0.25, 26, 1.3, 1.05, 6, '#6a4428', {t: '#8a6040', lw: 1.8}); planks(box(0.25, 0.25, 26, 1.3, 1.05, 6, '#6a4428', {t: '#8a6040', lw: 1.8}).mT, 10, 'rgba(50,25,10,.4)', 1.2, 'v');
  const w = walls(0.3, 0.3, 32, 1.0, 0.85, 52, '#8a6040', 7); barnDoor(w.mR, 0.3, 0.7, 0.8, '#6a3a22'); windowOn(w.mL, 0.3, 0.45, 0.5, 0.72, false);
  roofX(0.3, 0.3, 84, 1.0, 0.85, 40, '#7a6a5a', {tin: true, wall: '#8a6040'});
  // жолоб для руди з платформи у вагонетку
  const a = P(1.2, 1.25, 30), b = P(1.2, 1.5, 22); poly([[a[0] - 10, a[1]], [a[0] + 10, a[1]], [b[0] + 8, b[1]], [b[0] - 8, b[1]]], '#7a5232', 1.6);
  stepsX(1.55, 0.5, 0.3, 4, 26, '#7a5232'); cartAt(1.0, 1.55, 0, '#9a8a70'); crate(1.4, 0.4, 32, 0.14); barrel(1.3, 1.0, 32); }
function sB3(){ contact(0.2, 0.2, 1.5, 1.2); railsX(0.05, 1.95, 1.58);
  const s = stoneWalls(0.2, 0.2, 0, 1.35, 1.0, 34, '#9e968a'); poly(quadUV(s.mL, 0.3, 0, 0.7, 0.85), '#2a2220', 1.8); // арка для вагонеток
  const w = stoneWalls(0.25, 0.25, 34, 1.0, 0.9, 50, '#a69e92'); barnDoor(w.mR, 0.3, 0.7, 0.75, '#6a3a22'); for (const u of [0.2, 0.6]) poly(quadUV(w.mL, u, 0.5, u + 0.12, 0.78), '#2a2220', 1.4);
  roofX(0.25, 0.25, 84, 1.0, 0.9, 42, '#6a6a70', {wall: '#9a6a40', gable: '#9a6a40'});
  box(1.25, 0.3, 34, 0.3, 0.86, 5, '#6a4428', {t: '#8a6040', lw: 1.6}); hoist(1.4, 0.75, 120);
  cartAt(0.65, 1.58, 0, '#9a8a70'); cartAt(1.3, 1.58, 0, '#c8a040'); stepsX(1.55, 0.35, 0.3, 4, 34, '#9a9080'); }
function sB4(){ contact(0.15, 0.15, 1.6, 1.3); railsX(0.05, 1.95, 1.62);
  const s = marbleWalls(0.15, 0.15, 0, 1.4, 1.1, 40, '#e8e2d6'); archWin(s.mL, 0.3, 0.0, 0.7, 0.72, '#c9c0b0', false); poly(quadUV(s.mL, 0.31, 0, 0.69, 0.7), '#2a2220', 0);
  const w = marbleWalls(0.2, 0.2, 40, 1.1, 1.0, 56, '#f0eae0'); for (const u of [0.15, 0.42, 0.69]) archWin(w.mL, u, 0.3, u + 0.14, 0.6, '#c9c0b0'); archWin(w.mR, 0.35, 0.05, 0.65, 0.55, '#c9c0b0', false); barnDoor(w.mR, 0.36, 0.64, 0.55, '#6a3a22');
  roofX(0.2, 0.2, 96, 1.1, 1.0, 46, '#5a6a7a', {wall: '#e8e2d6', gable: '#efe9de'});
  box(1.3, 0.25, 40, 0.28, 0.96, 6, '#e2dacc', {lw: 1.6}); for (let k = 0; k <= 7; k++) poleZ(1.56, 0.27 + k * 0.13, 46, 14, 0.02, '#c9c0b0'); oline(P(1.56, 0.27, 60), P(1.56, 1.18, 60), '#e8e2d6', 2.4, 1.2);
  cartAt(0.7, 1.62, 0, '#9a8a70'); cartAt(1.3, 1.62, 0, '#ece6da'); stepsX(1.58, 0.3, 0.3, 4, 40, '#ddd5c6'); }
function sB5(){ contact(0.1, 0.1, 1.7, 1.4); railsX(0.05, 1.95, 1.65);
  const s = marbleWalls(0.12, 0.12, 0, 1.46, 1.14, 42, '#f2ece2', {trim: GOLD}); archWin(s.mL, 0.3, 0.0, 0.7, 0.72, GOLD, false); poly(quadUV(s.mL, 0.31, 0, 0.69, 0.7), '#1a2a22', 0); glow(...s.mL(0.5, 0.35), 40, 'rgba(160,255,210,A)', 0.4);
  const w = marbleWalls(0.18, 0.18, 42, 1.14, 1.02, 60, '#f2ece2', {trim: GOLD}); for (const u of [0.15, 0.42, 0.69]) archWin(w.mL, u, 0.3, u + 0.14, 0.62, GOLD); archWin(w.mR, 0.35, 0.05, 0.65, 0.56, GOLD, false); barnDoor(w.mR, 0.36, 0.64, 0.56, JADE_D);
  jadeRoofX(0.18, 0.18, 102, 1.14, 1.02, 50, {gableWin: true});
  box(1.32, 0.22, 42, 0.28, 1.0, 6, '#efe9de', {lw: 1.6}); for (let k = 0; k <= 7; k++) poleZ(1.58, 0.24 + k * 0.135, 48, 14, 0.018, GOLD_D); oline(P(1.58, 0.24, 62), P(1.58, 1.2, 62), GOLD, 2.4, 1.2);
  for (const [x, y] of [[1.58, 0.24], [1.58, 1.2]]) jadeLamp(x, y, 48);
  cartAt(0.65, 1.65, 0, JADE); cartAt(1.3, 1.65, 0, GOLD); stepsX(1.6, 0.3, 0.3, 4, 42, '#e8e2d6'); flagJade(0.08, 1.4, 150); }

// ---------- C: Зерносховище-силоси ----------
function sC1(){ contact(0.5, 0.5, 0.9, 0.9); for (const [x, y] of [[0.75, 0.75], [1.25, 0.75], [0.75, 1.25], [1.25, 1.25]]){ box(x - 0.05, y - 0.05, 0, 0.1, 0.1, 6, '#9a9080', {lw: 1.4}); poleZ(x, y, 6, 14, 0.05, '#5a3a22'); }
  box(0.62, 0.62, 20, 0.76, 0.76, 4, '#6a4428', {lw: 1.6}); cyl(1.0, 1.0, 24, 0.33, 46, '#9a6a40', 'plank'); const t = cone(1.0, 1.0, 70, 0.42, 44, '#c8a860', {lines: 'rgba(120,90,40,.6)'}); line(t, [t[0], t[1] - 8], '#6a4428', 3);
  const d = P(1.31, 1.31, 26); poly([[d[0] - 8, d[1] - 4], [d[0] + 8, d[1] - 10], [d[0] + 8, d[1] - 40], [d[0] - 8, d[1] - 34]], '#4a2e1a', 1.6);
  stepsX(1.45, 1.15, 0.2, 3, 20, '#7a5232'); sackAt(0.4, 1.5, 0); sackAt(0.55, 1.6, 0, '#b8a274'); }
function sC2(){ contact(0.3, 0.3, 1.4, 1.3);
  box(0.3, 0.3, 0, 1.3, 1.2, 8, '#8a8070', {lw: 2});
  cyl(0.65, 0.65, 8, 0.3, 80, '#9a6a40', 'plank'); cone(0.65, 0.65, 88, 0.36, 40, '#7a6a5a', {rows: 4});
  cyl(1.2, 0.6, 8, 0.26, 66, '#8a5e38', 'plank'); cone(1.2, 0.6, 74, 0.32, 34, '#7a6a5a', {rows: 4});
  const w = walls(0.55, 1.0, 8, 0.8, 0.45, 44, '#8a6040', 5); barnDoor(w.mL, 0.3, 0.7, 0.8, '#6a3a22'); roofX(0.55, 1.0, 52, 0.8, 0.45, 26, '#7a6a5a', {tin: true, wall: '#8a6040'});
  oline(P(0.7, 0.9, 88), P(1.15, 0.75, 74), '#6a4428', 4, 1.3); // жолоб між силосами
  sackAt(1.5, 1.55, 0); sackAt(1.65, 1.45, 0, '#b8a274'); crate(1.55, 1.15, 0, 0.14); }
function sC3(){ contact(0.25, 0.25, 1.45, 1.35);
  box(0.25, 0.25, 0, 1.35, 1.25, 10, '#8a8070', {lw: 2});
  cyl(0.68, 0.68, 10, 0.34, 96, '#a39a8c', 'stone'); cone(0.68, 0.68, 106, 0.4, 44, '#7a3a2a', {rows: 5});
  cyl(1.25, 0.62, 10, 0.28, 78, '#9e968a', 'stone'); cone(1.25, 0.62, 88, 0.33, 36, '#7a3a2a', {rows: 4});
  const s = stoneWalls(0.5, 1.0, 10, 0.95, 0.5, 46, '#a39a8c'); barnDoor(s.mL, 0.3, 0.7, 0.78, '#6a3a22'); roofX(0.5, 1.0, 56, 0.95, 0.5, 30, '#7a3a2a', {wall: '#9a6a40', gable: '#9a6a40'});
  hoist(1.48, 0.62, 80); sackAt(1.6, 1.5, 0); crate(1.7, 1.25, 0, 0.14); barrel(0.3, 1.65, 0); }
function sC4(){ contact(0.2, 0.2, 1.55, 1.45);
  box(0.18, 0.18, 0, 1.44, 1.36, 10, '#e2dacc', {lw: 2});
  cyl(0.68, 0.68, 10, 0.36, 100, '#eee8dc', 'marble'); dome(0.68, 0.68, 110, 0.38, '#5a6a7a', {h: 44});
  cyl(1.28, 0.62, 10, 0.29, 82, '#ece6da', 'marble'); dome(1.28, 0.62, 92, 0.31, '#5a6a7a', {h: 36});
  const m = marbleWalls(0.48, 1.0, 10, 1.0, 0.5, 48, '#eee8dc'); archWin(m.mL, 0.32, 0.02, 0.68, 0.6, '#c9c0b0', false); barnDoor(m.mL, 0.33, 0.67, 0.6, '#6a3a22');
  roofX(0.48, 1.0, 58, 1.0, 0.5, 30, '#5a6a7a', {wall: '#e8e2d6', gable: '#efe9de'});
  for (const x of [0.55, 1.4]) column(x, 1.56, 10, 48); sackAt(1.7, 1.6, 0); pot(0.25, 1.7, 0, '#d8d0c2'); }
function sC5(){ contact(0.12, 0.12, 1.7, 1.6);
  box(0.12, 0.12, 0, 1.56, 1.48, 12, '#efe9de', {lw: 2}); box(0.15, 0.15, 12, 1.5, 1.42, 3, GOLD, {lw: 1.4});
  const a = cyl(0.68, 0.68, 15, 0.38, 104, '#f2ece2', 'marble'); for (const t of [0.12, 0.9]){ g.beginPath(); g.ellipse(a.c[0], a.c[1] - 104 * t, a.rx, a.ry, 0, 0, Math.PI); g.strokeStyle = GOLD; g.lineWidth = 2.6; g.stroke(); }
  const t1 = dome(0.68, 0.68, 119, 0.4, JADE, {ribs: GOLD, h: 50}); line(t1, [t1[0], t1[1] - 18], GOLD_D, 2.6); ell(t1[0], t1[1] - 20, 4, 4.5, JADE_L, 1.2);
  const b = cyl(1.3, 0.62, 15, 0.3, 86, '#f2ece2', 'marble'); g.beginPath(); g.ellipse(b.c[0], b.c[1] - 86 * 0.9, b.rx, b.ry, 0, 0, Math.PI); g.strokeStyle = GOLD; g.lineWidth = 2.4; g.stroke();
  const t2 = dome(1.3, 0.62, 101, 0.32, JADE, {ribs: GOLD, h: 40}); line(t2, [t2[0], t2[1] - 14], GOLD_D, 2.4);
  const m = marbleWalls(0.46, 1.02, 15, 1.06, 0.52, 52, '#f2ece2', {trim: GOLD}); archWin(m.mL, 0.32, 0.02, 0.68, 0.62, GOLD, false); barnDoor(m.mL, 0.33, 0.67, 0.62, JADE_D);
  jadeRoofX(0.46, 1.02, 67, 1.06, 0.52, 32);
  for (const x of [0.52, 1.46]) column(x, 1.6, 15, 52, '#f4efe6', GOLD); jadeLamp(0.2, 1.85, 0); jadeLamp(1.85, 1.85, 0); sackAt(1.75, 1.3, 0, '#d8c48a'); }

function drawStoreSheet(ctx){ drawVarSheet(ctx, 'Склад — 3 варіанти × 5 рівнів', [
  {n: 'A · Амбар', d: 'двосхилий; навіс → червоний амбар з горищем → кам’яний з рампою → мармуровий з брамою → нефритовий дах і кран', f: [sA1, sA2, sA3, sA4, sA5]},
  {n: 'B · Рудний склад', d: 'платформа над рейками з вагонетками; тент → склад на палях → кам’яне депо з аркою → мармур → нефрит і золото', f: [sB1, sB2, sB3, sB4, sB5]},
  {n: 'C · Зерносховище', d: 'круглі силоси; комора на палях → дві дерев’яні вежі → кам’яні → мармурові з банями → нефритові бані', f: [sC1, sC2, sC3, sC4, sC5]},
]); }

// --- matlv.js
if (typeof lantern === 'undefined') window.lantern = function(x, y, z){ const p = P(x, y, z); line(p, [p[0], p[1] - 40], '#2a1a10', 3); line([p[0], p[1] - 40], [p[0] + 12, p[1] - 40], '#2a1a10', 2.5); glow(p[0] + 12, p[1] - 30, 30, 'rgba(255,190,90,A)', 0.5); poly([[p[0] + 7, p[1] - 36], [p[0] + 17, p[1] - 36], [p[0] + 15, p[1] - 24], [p[0] + 9, p[1] - 24]], '#ffcf6a', 1.6); };
// ===== Матеріали за рівнем: 1 дошки, 2 зруб, 3 камінь, 4 мармур, 5 мармур + нефрит + золото =====
const LVS = [0, 0.82, 0.92, 1, 1.07, 1.13]; // ріст розміру
function mWalls(lv, x, y, z, w, d, h, wood = '#a8743a'){
  if (lv === 1) return walls(x, y, z, w, d, h, wood, Math.max(4, Math.round(w * 7)));
  if (lv === 2) return logWalls(x, y, z, w, d, h, shade(wood, 0.92));
  if (lv === 3) return stoneWalls(x, y, z, w, d, h, '#a39a8c');
  if (lv === 4) return marbleWalls(x, y, z, w, d, h, '#eee8dc');
  return marbleWalls(x, y, z, w, d, h, '#f2ece2', {trim: GOLD});
}
function mRoof(lv, x, y, z, w, d, rh, opt = {}){
  const wall = ['', '#a8743a', '#9a6a40', '#9a6a40', '#e8e2d6', '#f2ece2'][lv];
  if (lv === 5) return jadeRoofX(x, y, z, w, d, rh, opt);
  return roofX(x, y, z, w, d, rh, ['', '#8a6a5a', '#9a4e2e', '#7a3a2a', '#5a6a7a'][lv], Object.assign({tin: lv === 1, wall, gable: lv >= 4 ? '#efe9de' : undefined}, opt));
}
function mHip(lv, x, y, z, w, d, rh, opt = {}){
  const col = ['', '#7a6a52', '#8a4a2a', '#6a6a70', '#5a6a7a', JADE][lv];
  return roofHip(x, y, z, w, d, rh, col, Object.assign(lv >= 4 ? {curve: true, lift: lv === 5 ? 12 : 8, trim: lv === 5 ? GOLD : '#d8d0c2', ridge: lv === 5 ? GOLD : undefined, ribs: lv === 5} : {}, opt));
}
function mBase(lv, x, y, w, d, h = 8){
  if (lv <= 2) return box(x, y, 0, w, d, h * 0.7, '#8a8070', {lw: 2});
  if (lv === 3) { const b = box(x, y, 0, w, d, h, '#9a9080', {lw: 2}); bricks(b.mL, 1, Math.round(w * 6), '#6a645a', 1.1); bricks(b.mR, 1, Math.round(d * 6), '#5a544a', 1.1); return b; }
  const b = box(x, y, 0, w, d, h + 2, '#e2dacc', {lw: 2}); if (lv === 5) box(x + 0.03, y + 0.03, h + 2, w - 0.06, d - 0.06, 3, GOLD, {lw: 1.3}); return b;
}
function mWin(lv, m, u0, v0, u1, v1, lit = true){ if (lv <= 3) return windowOn(m, u0, v0, u1, v1, lit); archWin(m, u0, v0, u1, v1 - (v1 - v0) * 0.2, lv === 5 ? GOLD : '#c9c0b0', lit); }
function mDoor(lv, m, u0, u1, v1){ doorOn(m, u0, u1, v1, ['', '#4a2e1a', '#5a341c', '#5a2e1a', '#6a3a22', JADE_D][lv]); if (lv === 5) poly(quadUV(m, u0 - 0.02, v1 + 0.02, u1 + 0.02, v1 + 0.07), GOLD, 1.2); }
function mPost(lv, x, y, z, h){ if (lv <= 2) return poleZ(x, y, z, h, 0.05, '#6a4428'); if (lv === 3) return box(x - 0.045, y - 0.045, z, 0.09, 0.09, h, '#9a9080', {lw: 1.8}); column(x, y, z, h, lv === 5 ? '#f4efe6' : '#f2ece0', lv === 5 ? GOLD : '#d8d0c2'); }
function mFence(lv, a, b, h = 24){
  if (lv <= 2) return picketRun(a, b, h, Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * 9)), lv === 1 ? '#a88a62' : '#9a7448');
  const dx = b[0] - a[0], dy = b[1] - a[1], alongX = Math.abs(dx) > Math.abs(dy), x0 = Math.min(a[0], b[0]), y0 = Math.min(a[1], b[1]);
  if (lv === 3){ const bx = box(x0, y0, 0, alongX ? Math.abs(dx) : 0.08, alongX ? 0.08 : Math.abs(dy), h * 0.7, '#9e968a', {lw: 1.6}); rubble(alongX ? bx.mL : bx.mR, 2, Math.round(Math.hypot(dx, dy) * 7), alongX ? '#a8a092' : '#8a8276', x0 * 9 + y0); return; }
  box(x0, y0, 0, alongX ? Math.abs(dx) : 0.07, alongX ? 0.07 : Math.abs(dy), 4, '#e2dacc', {lw: 1.4});
  const n = Math.round(Math.hypot(dx, dy) * 12); for (let k = 0; k <= n; k++){ const t = k / n; const p0 = P(a[0] + dx * t + 0.035, a[1] + dy * t + 0.035, 4), p1 = [p0[0], p0[1] - h * 0.6]; oline(p0, p1, '#f2ece2', 2.6, 1); }
  box(x0, y0, h * 0.6 + 4, alongX ? Math.abs(dx) : 0.07, alongX ? 0.07 : Math.abs(dy), 4, lv === 5 ? GOLD : '#efe9de', {lw: 1.4});
}
function mLamp(lv, x, y){ if (lv === 2 || lv === 3) lantern(x, y, 0); if (lv === 4){ poleZ(x, y, 0, 30, 0.03, '#d8d0c2'); const p = P(x, y, 34); ell(p[0], p[1], 5, 6, '#ffe9a8', 1.4); glow(p[0], p[1], 20, 'rgba(255,220,140,A)', 0.4); } if (lv === 5) jadeLamp(x, y, 0); }
function mPot(lv, x, y){ pot(x, y, 0, ['', '#a85a34', '#a85a34', '#9a9080', '#d8d0c2', JADE_D][lv]); }
function vane(p, lv){ line(p, [p[0], p[1] - 22], lv === 5 ? GOLD_D : '#3a3a40', 2); const q = [p[0], p[1] - 22]; g.beginPath(); g.moveTo(q[0] - 9, q[1]); g.quadraticCurveTo(q[0] - 2, q[1] - 12, q[0] + 6, q[1] - 6); g.lineTo(q[0] + 10, q[1] - 10); g.lineTo(q[0] + 8, q[1] + 1); g.closePath(); g.fillStyle = lv === 5 ? GOLD : '#4a4a52'; g.fill(); stroke(1.2); }

// --- coopvars.js
// ===== Курник: 3 варіанти × 5 рівнів =====
function meshRun(a, b, h = 30, col = 'rgba(200,205,210,.5)'){ const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 10); for (let k = 0; k <= n; k++){ const t = k / n; const p = P(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0); line(p, [p[0], p[1] - h], col, 0.8); } for (const zz of [0, 10, 20, 30]) if (zz <= h) line(P(...a, zz), P(...b, zz), col, 0.9); for (const pt of [a, b]) oline(P(...pt, 0), P(...pt, h + 4), '#5a3a22', 3, 1.2); }
function hens(n, x0, y0, x1, y1, sd = 3){ seed(sd); const cols = ['#f2ebdc', '#c86a2a', '#8a5a3a', '#f2ebdc', '#3a3030']; const pts = []; for (let k = 0; k < n; k++) pts.push([R(x0, x1), R(y0, y1), cols[k % 5], rnd() < 0.5]); pts.sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(p => chicken(p[0], p[1], 1, p[2], p[3])); }
function straw(x0, y0, x1, y1){ groundPatch(x0, y0, x1, y1, 'rgba(150,120,60,.45)'); seed(5); for (let k = 0; k < 40; k++){ const p = P(R(x0, x1), R(y0, y1), 0); line(p, [p[0] + R(-5, 5), p[1] + R(-2, 2)], '#d8b860', 1); } }
function trough(lv, x, y){ const c = lv <= 2 ? '#7a5232' : lv === 3 ? '#9a9080' : '#e2dacc'; box(x, y, 0, 0.35, 0.1, 8, c, {t: shade(c, 0.7), lw: 1.5}); const p = P(x + 0.17, y + 0.05, 8); for (let k = 0; k < 6; k++) ell(p[0] - 10 + k * 4, p[1], 1.4, 1, '#e8d080'); }
function eggs(x, y){ const [ex, ey] = P(x, y, 0); for (const [dx, dy] of [[0, 0], [6, 2], [3, -2]]) ell(ex + dx, ey + dy, 3.2, 2.4, '#f6efe0', 1); }

// A: курник на ніжках з сітчастим вигулом, росте в довжину
function cA(lv){ const s = LVS[lv], x = 0.25, y = 0.22, w = 0.85 * s + (lv >= 3 ? 0.15 : 0), d = 0.62 * s, L = lv <= 2 ? 20 : 12;
  contact(x, y, 1.6, 1.6); straw(0.3, 0.95, 1.8, 1.8);
  if (lv <= 2) for (const [lx, ly] of [[x, y], [x + w - 0.05, y], [x, y + d - 0.05], [x + w - 0.05, y + d - 0.05]]) box(lx, ly, 0, 0.05, 0.05, L, '#5a3a22', {lw: 1.5}); else mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, L);
  const wl = mWalls(lv, x, y, L, w, d, 38 + lv * 3); mDoor(lv, wl.mL, 0.66, 0.86, 0.55); mWin(lv, wl.mL, 0.15, 0.45, 0.32, 0.78, lv >= 3); mWin(lv, wl.mR, 0.35, 0.45, 0.65, 0.78, false);
  box(x + w, y + 0.12, L + 6, 0.15, 0.32, 18, lv <= 2 ? '#8a5a34' : lv === 3 ? '#9a9080' : '#e8e2d6', {lw: 1.6});
  const fm = mRoof(lv, x, y, L + 38 + lv * 3, w, d, 24 + lv * 2); vane(P(x + w * 0.5, y + d / 2, L + 38 + lv * 3 + 26 + lv * 2), lv);
  const r = [P(x + w - 0.3, y + d, L), P(x + w - 0.12, y + d, L), P(x + w - 0.12, y + d + 0.4, 0), P(x + w - 0.3, y + d + 0.4, 0)]; poly(r, lv <= 2 ? '#9a6c44' : lv === 3 ? '#a39a8c' : '#e8e2d6', 1.8);
  trough(lv, 1.25, 1.08); hens(3 + lv, 0.5, 1.15, 1.7, 1.75, lv); eggs(1.65, 1.55);
  if (lv <= 2){ meshRun([1.8, 0.95], [1.8, 1.8]); meshRun([0.3, 1.8], [1.8, 1.8]); } else { mFence(lv, [1.8, 0.95], [1.8, 1.8]); mFence(lv, [0.3, 1.8], [1.85, 1.8]); }
  if (lv >= 2) mLamp(lv, 0.2, 1.85); if (lv === 5) mLamp(5, 1.9, 0.85); }
// B: пташиний двір з голубником-вежею
function cB(lv){ const s = LVS[lv]; contact(0.2, 0.2, 1.65, 1.6); straw(0.4, 0.9, 1.8, 1.8);
  const x = 0.75, y = 0.25, w = 0.95 * s, d = 0.55 * s;
  const wl = mWalls(lv, x, y, 0, w, d, 40 + lv * 2); mDoor(lv, wl.mL, 0.4, 0.6, 0.6); mWin(lv, wl.mL, 0.1, 0.45, 0.25, 0.75); mWin(lv, wl.mL, 0.75, 0.45, 0.9, 0.75);
  mRoof(lv, x, y, 40 + lv * 2, w, d, 26 + lv * 2);
  // голубник
  const tx = 0.45, ty = 0.65, tr = 0.17 + lv * 0.015, th = 60 + lv * 14;
  if (lv <= 2){ poleZ(tx, ty, 0, th - 30, 0.06, '#5a3a22'); const b = mWalls(lv, tx - tr, ty - tr, th - 30, tr * 2, tr * 2, 30); for (const m of [b.mL, b.mR]) for (const u of [0.25, 0.6]) ell(...m(u + 0.08, 0.5), 3.5, 4.5, '#1a1008', 1); mHip(lv, tx - tr, ty - tr, th, tr * 2, tr * 2, 22, {ov: 0.06, rows: 4}); }
  else { const a = cyl(tx, ty, 0, tr, th, lv === 3 ? '#a39a8c' : '#efe9de', lv === 3 ? 'stone' : 'marble'); for (let k = 0; k < 5; k++){ const t = -0.7 + k * 0.35; ell(a.c[0] + a.rx * t, a.c[1] + a.ry * Math.sqrt(1 - t * t) - th * 0.8, 3, 4, '#1a1008', 1); ell(a.c[0] + a.rx * t, a.c[1] + a.ry * Math.sqrt(1 - t * t) - th * 0.55, 3, 4, '#1a1008', 1); }
    if (lv === 5){ g.beginPath(); g.ellipse(a.c[0], a.c[1] - th * 0.68, a.rx, a.ry, 0, 0, Math.PI); g.strokeStyle = GOLD; g.lineWidth = 2.6; g.stroke(); }
    if (lv === 3) cone(tx, ty, th, tr + 0.04, 34, '#7a3a2a', {rows: 4}); else { const t = dome(tx, ty, th, tr + 0.02, lv === 5 ? JADE : '#5a6a7a', {h: 34, ribs: lv === 5 ? GOLD : null}); vane(t, lv); } }
  // голуби
  for (const [dx, dy] of [[-12, 0], [10, 6]]){ const p = P(tx, ty, th + 8); ell(p[0] + dx, p[1] + dy - 30, 4, 3, '#d8d8e0', 1); }
  trough(lv, 1.2, 1.1); hens(3 + lv, 0.5, 1.1, 1.7, 1.75, lv + 9);
  mFence(lv, [0.35, 1.85], [1.85, 1.85]); mFence(lv, [1.85, 0.9], [1.85, 1.85]); if (lv >= 2) mLamp(lv, 1.9, 0.75); mPot(lv, 0.25, 1.4); }
// C: курник біля ставка з качками
function duck(x, y, col = '#f4f0e6'){ const [cx, cy] = P(x, y, 0); ell(cx, cy - 4, 9, 5, col, 1.3); ell(cx + 7, cy - 10, 4, 4, col, 1.3); poly([[cx + 10, cy - 10], [cx + 15, cy - 9], [cx + 10, cy - 8]], '#e8a030', 1); ell(cx + 8, cy - 11, 0.9, 0.9, '#111'); }
function cC(lv){ const s = LVS[lv]; contact(0.2, 0.2, 1.65, 1.6);
  const x = 0.2, y = 0.25, w = 0.7 * s, d = 0.75 * s;
  const wl = mWalls(lv, x, y, 0, w, d, 40 + lv * 3); mDoor(lv, wl.mR, 0.38, 0.62, 0.6); mWin(lv, wl.mL, 0.3, 0.45, 0.6, 0.78);
  mRoof(lv, x, y, 40 + lv * 3, w, d, 28 + lv * 2, {gableWin: lv >= 3});
  // ставок
  const pc = P(1.2, 1.15, 0); const rx = 44 + lv * 3, ry = 22 + lv * 1.5;
  if (lv <= 2){ ell(pc[0], pc[1], rx + 6, ry + 4, '#8a6a3a', 1.6); } else { ell(pc[0], pc[1] - 4, rx + 8, ry + 5, lv === 3 ? '#9a9080' : '#e8e2d6', 2); ell(pc[0], pc[1], rx + 8, ry + 5, null, 0); if (lv === 5){ g.beginPath(); g.ellipse(pc[0], pc[1] - 4, rx + 8, ry + 5, 0, 0, 6.283); g.strokeStyle = GOLD; g.lineWidth = 2.4; g.stroke(); } }
  ell(pc[0], pc[1] - (lv >= 3 ? 4 : 0), rx, ry, '#4a9ab0', 1.6); ell(pc[0] - 12, pc[1] - 8, rx * 0.5, ry * 0.3, 'rgba(255,255,255,.25)');
  for (let k = 0; k < 4; k++) ell(pc[0] + R(-rx * 0.6, rx * 0.6), pc[1] + R(-ry * 0.5, ry * 0.5), 6, 3, '#5a9a3a', 1);
  duck(1.0, 1.1); duck(1.3, 1.3, '#a8784a'); if (lv >= 3) duck(1.1, 1.35);
  if (lv >= 4){ const c0 = [pc[0], pc[1] - 4]; ell(c0[0], c0[1], 9, 4.5, lv === 5 ? GOLD : '#e8e2d6', 1.4); line(c0, [c0[0], c0[1] - 16], lv === 5 ? JADE : '#e8e2d6', 4); ell(c0[0], c0[1] - 17, 6, 3, lv === 5 ? JADE_L : '#efe9de', 1.2); for (const dx of [-7, 7]){ g.beginPath(); g.moveTo(c0[0], c0[1] - 18); g.quadraticCurveTo(c0[0] + dx, c0[1] - 26, c0[0] + dx * 1.7, c0[1] - 4); g.strokeStyle = 'rgba(200,240,255,.85)'; g.lineWidth = 1.6; g.stroke(); } }
  hens(2 + lv, 0.3, 1.25, 0.8, 1.8, lv + 20); trough(lv, 1.0, 0.45);
  mFence(lv, [0.15, 1.88], [0.85, 1.88]); mFence(lv, [0.15, 1.1], [0.15, 1.88]); if (lv >= 2) mLamp(lv, 1.88, 1.85); mPot(lv, 1.0, 0.3); }

function drawCoopSheet(ctx){ drawVarSheet(ctx, 'Курник — 3 варіанти × 5 рівнів', [
  {n: 'A · Курник з вигулом', d: 'на ніжках, сітчастий вигул; з 3-го рівня на цоколі, огорожа кам’яна → мармурова балюстрада', f: [1, 2, 3, 4, 5].map(l => () => cA(l))},
  {n: 'B · Пташиний двір', d: 'курник + голубник-вежа: дерев’яна будка → кам’яна башта → мармурова з банею → нефритова', f: [1, 2, 3, 4, 5].map(l => () => cB(l))},
  {n: 'C · Курник біля ставка', d: 'качки на ставку; ставок обкладається каменем, потім мармуром, з 4-го фонтан, на 5-му нефрит і золото', f: [1, 2, 3, 4, 5].map(l => () => cC(l))},
]); }

// ---------- A v2: закритий вигул, підправлені текстури ----------
function eaveShadow(m, k = 0.28){ const a = m(0.5, 1), b = m(0.5, 1 - k); const gr = g.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, 'rgba(25,10,4,.5)'); gr.addColorStop(1, 'rgba(25,10,4,0)'); path(quadUV(m, 0, 1 - k, 1, 1)); g.fillStyle = gr; g.fill(); }
function baseGrime(m, col = 'rgba(70,45,20,.35)'){ const a = m(0.5, 0), b = m(0.5, 0.22); const gr = g.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); path(quadUV(m, 0, 0, 1, 0.22)); g.fillStyle = gr; g.fill(); }
function mossOn(m, n, sd){ seed(sd); for (let k = 0; k < n; k++){ const p = m(R(0.05, 0.95), R(0.0, 0.12)); blob(p[0], p[1], R(3, 6), 6, 0.4, 0.5); g.fillStyle = pick(['#6a8a3a', '#5a7a32', '#7a9a44']); g.globalAlpha = 0.75; g.fill(); g.globalAlpha = 1; } }
function runGround(x0, y0, x1, y1, lv){
  const q = [P(x0, y0, 0), P(x1, y0, 0), P(x1, y1, 0), P(x0, y1, 0)]; poly(q, lv >= 4 ? '#c8a878' : '#a8844e', 0);
  const m = fmap(q[0], q[1], q[3]); g.save(); path(q); g.clip(); seed(41 + lv);
  for (let k = 0; k < 26; k++){ const p = m(R(0, 1), R(0, 1)); blob(p[0], p[1], R(8, 22), 7, 0.35, 0.5); g.fillStyle = pick(['rgba(120,85,40,.35)', 'rgba(200,170,100,.3)', 'rgba(90,60,30,.25)']); g.fill(); }
  for (let k = 0; k < 70; k++){ const p = m(R(0, 1), R(0, 1)); const a = R(0, 3.14); line(p, [p[0] + Math.cos(a) * R(4, 8), p[1] + Math.sin(a) * R(1, 3)], pick(['#e0c070', '#c8a050', '#f0d888']), 1.1); }
  for (let k = 0; k < 18; k++){ const p = m(R(0, 1), R(0, 1)); ell(p[0], p[1], 1.3, 0.9, '#f0dc90'); }
  for (let k = 0; k < 5; k++){ const p = m(R(0.1, 0.9), R(0.1, 0.9)); g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[0] + 4, p[1] - 3, p[0] + 8, p[1] - 1); g.lineWidth = 2; g.strokeStyle = '#f6f2ea'; g.stroke(); }
  if (lv >= 3){ for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++){ if ((i + j) % 2) continue; } }
  g.restore();
}
// огорожа вигулу: рама з жердин + ромбічна сітка (1–2), кам'яний цоколь з сіткою (3), мармур (4), мармур із золотом (5)
function runFence(lv, a, b, h = 30){
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), n = Math.max(2, Math.round(L / 0.3));
  const at = (t, z) => P(a[0] + dx * t, a[1] + dy * t, z);
  if (lv <= 3){
    const z0 = lv === 3 ? 10 : 0;
    if (lv === 3){ const x0 = Math.min(a[0], b[0]), y0 = Math.min(a[1], b[1]), ax = Math.abs(dx) > Math.abs(dy); const bx = box(x0 - 0.03, y0 - 0.03, 0, ax ? Math.abs(dx) + 0.06 : 0.06, ax ? 0.06 : Math.abs(dy) + 0.06, 10, '#a39a8c', {lw: 1.5}); rubble(ax ? bx.mL : bx.mR, 1, Math.round(L * 8), ax ? '#ada496' : '#8e8678', x0 * 13 + y0 * 7); }
    // сітка ромбами
    g.save(); const quad = [at(0, z0), at(1, z0), at(1, z0 + h - 2), at(0, z0 + h - 2)]; path(quad); g.clip();
    const m = (u, v) => at(u, z0 + v * (h - 2)); const cells = Math.round(L * 22);
    for (let k = -cells; k <= cells; k++){ line(m(k / cells, 0), m((k + cells * 0.35) / cells, 1), 'rgba(215,220,225,.55)', 0.9); line(m(k / cells, 0), m((k - cells * 0.35) / cells, 1), 'rgba(215,220,225,.55)', 0.9); }
    g.restore();
    for (const zz of [z0 + 1, z0 + h - 2]) oline(at(0, zz), at(1, zz), lv === 3 ? '#7a5232' : '#8a6040', 2.4, 1.1);
    for (let k = 0; k <= n; k++){ const t = k / n; oline(at(t, 0), at(t, z0 + h + 3), lv === 1 ? '#6a4a2a' : '#5a3a22', 3.2, 1.2); }
    return;
  }
  // мармур: низький парапет + балясини + поручень
  const x0 = Math.min(a[0], b[0]), y0 = Math.min(a[1], b[1]), ax = Math.abs(dx) > Math.abs(dy), W = ax ? Math.abs(dx) + 0.06 : 0.06, D = ax ? 0.06 : Math.abs(dy) + 0.06;
  box(x0 - 0.03, y0 - 0.03, 0, W, D, 6, '#e2dacc', {lw: 1.4});
  const nb = Math.round(L * 14); for (let k = 0; k <= nb; k++){ const p0 = at(k / nb, 6); const p1 = [p0[0], p0[1] - 14]; g.beginPath(); g.moveTo(p0[0] - 2.2, p0[1]); g.quadraticCurveTo(p0[0] - 4.2, p0[1] - 7, p0[0] - 2, p1[1]); g.lineTo(p1[0] + 2, p1[1]); g.quadraticCurveTo(p0[0] + 4.2, p0[1] - 7, p0[0] + 2.2, p0[1]); g.closePath(); g.fillStyle = '#f2ece2'; g.fill(); g.lineWidth = 1; g.strokeStyle = OL; g.stroke(); }
  box(x0 - 0.035, y0 - 0.035, 20, W + 0.01, D + 0.01, 4, lv === 5 ? GOLD : '#efe9de', {lw: 1.4});
  const np = Math.max(1, Math.round(L / 0.55)); for (let k = 0; k <= np; k++){ const t = k / np; const p = [a[0] + dx * t, a[1] + dy * t]; box(p[0] - 0.035, p[1] - 0.035, 0, 0.07, 0.07, 26, '#efe9de', {lw: 1.5}); if (lv === 5){ const c = P(p[0], p[1], 30); ell(c[0], c[1], 3.4, 3.4, GOLD, 1.1); } }
}
function nestBox(lv, x, y, z){ const c = lv <= 2 ? '#8a5a34' : lv === 3 ? '#9a9080' : '#e8e2d6'; const b = box(x, y, z, 0.16, 0.34, 18, c, {lw: 1.6}); if (lv <= 2) planks(b.mR, 4, shade(c, 0.6), 1.1, 'v'); else bricks(b.mR, 2, 3, shade(c, 0.75), 1);
  const r = [P(x - 0.02, y - 0.03, z + 18), P(x + 0.2, y - 0.03, z + 12), P(x + 0.2, y + 0.37, z + 12), P(x - 0.02, y + 0.37, z + 18)]; poly(r, lv === 5 ? JADE : lv === 4 ? '#5a6a7a' : lv === 3 ? '#7a3a2a' : '#7a5a3c', 1.6);
  for (const v of [0.3, 0.7]){ const p = b.mR(v, 0.45); ell(p[0], p[1], 4, 5, '#2a1a10', 1); } }
function cA2(lv){ const s = LVS[lv], x = 0.25, y = 0.22, w = 0.85 * s + (lv >= 3 ? 0.15 : 0), d = 0.6 * s, L = lv <= 2 ? 20 : 12, H = 38 + lv * 3;
  const rx0 = 0.25, ry0 = y + d + 0.06, rx1 = 1.82, ry1 = 1.82; // вигул
  contact(x, y, 1.6, 1.6); runGround(rx0, y + d, rx1, ry1, lv);
  if (lv <= 2) for (const [lx, ly] of [[x, y], [x + w - 0.05, y], [x, y + d - 0.05], [x + w - 0.05, y + d - 0.05]]){ box(lx - 0.01, ly - 0.01, 0, 0.07, 0.07, 4, '#8a8070', {lw: 1.2}); box(lx, ly, 4, 0.05, 0.05, L - 4, '#5a3a22', {lw: 1.5}); } else mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, L);
  const wl = mWalls(lv, x, y, L, w, d, H);
  for (const m of [wl.mL, wl.mR]){ eaveShadow(m); baseGrime(m); }
  if (lv === 3){ mossOn(wl.mL, 8, 3); mossOn(wl.mR, 6, 4); }
  mDoor(lv, wl.mL, 0.66, 0.86, 0.55); mWin(lv, wl.mL, 0.15, 0.45, 0.32, 0.78, lv >= 3); mWin(lv, wl.mR, 0.35, 0.45, 0.65, 0.78, false);
  nestBox(lv, x + w, y + 0.12, L + 6);
  const fm = mRoof(lv, x, y, L + H, w, d, 24 + lv * 2);
  if (lv <= 2){ seed(17); for (let k = 0; k < 7; k++){ const p = fm(R(0.05, 0.95), R(0.75, 0.98)); blob(p[0], p[1], R(4, 8), 6, 0.4, 0.5); g.fillStyle = 'rgba(100,120,50,.55)'; g.fill(); } }
  vane(P(x + w * 0.5, y + d / 2, L + H + 26 + lv * 2), lv);
  // драбинка з лазом у вигул
  const r = [P(x + w - 0.32, y + d, L), P(x + w - 0.14, y + d, L), P(x + w - 0.14, y + d + 0.38, 0), P(x + w - 0.32, y + d + 0.38, 0)]; poly(r, lv <= 2 ? '#9a6c44' : lv === 3 ? '#a39a8c' : '#e8e2d6', 1.8); const rm = fmap(r[0], r[1], r[3]); for (let k = 1; k < 6; k++) line(rm(0, k / 6), rm(1, k / 6), lv <= 2 ? '#5a3a22' : 'rgba(80,70,60,.5)', 1.6);
  // огорожа позаду курів, але попереду курника: права частина задньої стінки й ліва стінка
  runFence(lv, [x + w + 0.03, y + d + 0.04], [rx1, y + d + 0.04]); runFence(lv, [rx0, y + d + 0.04], [rx0, ry1]);
  trough(lv, 1.2, 1.12); box(0.45, 1.5, 0, 0.14, 0.14, 10, lv <= 2 ? '#7a5232' : lv === 3 ? '#9a9080' : '#e2dacc', {t: '#4a9ab0', lw: 1.4}); // поїлка
  hens(3 + lv, 0.5, 1.15, 1.7, 1.72, lv); eggs(1.62, 1.55);
  // передня й права стінки — закривають вигул
  runFence(lv, [rx1, y + d + 0.04], [rx1, ry1]); runFence(lv, [rx0, ry1], [rx1, ry1]);
  if (lv >= 2) mLamp(lv, 0.12, 1.9); if (lv === 5) mLamp(5, 1.92, 0.75); }
function drawCoopA(ctx){ drawVarSheet(ctx, 'Курник A — закритий вигул, підправлені текстури', [
  {n: 'A · Курник з вигулом', d: 'вигул закритий з усіх боків (курник — одна зі стінок): сітка на рамі → цоколь із сіткою → мармурова балюстрада', f: [1, 2, 3, 4, 5].map(l => () => cA2(l))},
]); }

// --- greenvars.js
// ===== Теплиця: 3 варіанти × 5 рівнів (порядок: підлога → задні стінки → рослини → передні стінки → дах) =====
const GFR = ['', '#8a6040', '#6a4428', '#3a3c42', '#f0ece4', GOLD];
const GKERB = ['', '#7a5232', '#8a8070', '#9e968a', '#e2dacc', '#efe9de'];
function gKerb(lv, x, y, w, d, h){ const b = box(x, y, 0, w, d, h, GKERB[lv], {lw: 1.8}); if (lv === 1) { planks(b.mL, 2, 'rgba(40,20,8,.5)', 1, 'h'); planks(b.mR, 2, 'rgba(40,20,8,.5)', 1, 'h'); } else if (lv === 2 || lv === 3) { bricks(b.mL, 2, Math.round(w * 7), 'rgba(50,40,30,.5)', 1); bricks(b.mR, 2, Math.round(d * 7), 'rgba(50,40,30,.5)', 1); } if (lv === 5){ line(b.mL(0, 0.95), b.mL(1, 0.95), GOLD, 2); line(b.mR(0, 0.95), b.mR(1, 0.95), GOLD, 2); } return b; }
function bed(x, y, z, w, d, lv, sd){ const c = lv <= 2 ? '#6a4428' : lv === 3 ? '#8a8070' : '#ddd5c6'; box(x, y, z, w, d, 8, c, {t: '#4e3020', lw: 1.4}); seed(sd); const n = Math.max(3, Math.round(w / 0.16));
  for (let k = 0; k < n; k++){ const [sx, sy] = P(x + (k + 0.5) * w / n, y + d / 2, z + 8); const kind = (k + sd) % 3;
    if (kind === 0){ oline([sx, sy], [sx, sy - 26], '#5a7a32', 1.6, 1); leafClump(sx, sy - 10, 9, '#3e8a3a'); for (let t = 0; t < 3; t++) ell(sx + R(-6, 6), sy - R(12, 26), 3.2, 3.2, '#d8322a', 1); }
    else if (kind === 1){ leafClump(sx, sy, 11, '#5aa03a'); }
    else { leafClump(sx, sy - 2, 9, '#4e8a32'); for (let t = 0; t < 2; t++) ell(sx + R(-5, 5), sy - R(4, 12), 3, 2.4, '#f0b030', 1); } } }
function frameGrid(m, nu, nv, col, lw = 2.2){ for (let k = 1; k < nu; k++) oline(m(k / nu, 0), m(k / nu, 1), col, lw, 0.9); for (let k = 1; k < nv; k++) oline(m(0, k / nv), m(1, k / nv), col, lw, 0.9); }
function glassQ(q, lv, nu, nv, a = 0.3){ glassPane(q, a); frameGrid(fmap(q[0], q[1], q[3]), nu, nv, GFR[lv], lv >= 4 ? 2.4 : 2); path(q); stroke(2); }

function waterBarrel(x = 0.1, y = 0.2){ barrel(x, y, 0); const [bx, by] = P(x + 0.03, y + 0.06, 30); ell(bx, by, 10, 4, '#4a7a9a'); }
// ---------- A: склепінчаста (арочна) ----------
function gA(lv){ const s = LVS[lv], x = 0.25, y = 0.42, w = 1.35 * s + 0.1, d = 0.9 * s, r = d / 2, cy = y + r, kh = [0, 4, 8, 12, 12, 14][lv], z = kh, hz = 60 + lv * 5;
  waterBarrel(); contact(x, y, w, d); if (lv > 1) gKerb(lv, x - 0.03, y - 0.03, w + 0.06, d + 0.06, kh); else box(x - 0.02, y - 0.02, 0, w + 0.04, d + 0.04, 3, '#7a5232', {lw: 1.4});
  const A = (xx, a) => P(xx, cy - r * Math.cos(a), z + hz * Math.sin(a));
  const strip = (a0, a1) => { const q = []; for (let k = 0; k <= 12; k++) q.push(A(x, a0 + (a1 - a0) * k / 12)); for (let k = 12; k >= 0; k--) q.push(A(x + w, a0 + (a1 - a0) * k / 12)); return q; };
  // задня половина
  poly(strip(0, Math.PI / 2), 'rgba(190,226,236,.22)', 1.4);
  for (let k = 0; k <= 6; k++){ const xx = x + w * k / 6; g.beginPath(); for (let i = 0; i <= 12; i++){ const p = A(xx, Math.PI / 2 * i / 12); i ? g.lineTo(...p) : g.moveTo(...p); } g.lineWidth = 1.6; g.strokeStyle = shade(GFR[lv], 0.8); g.stroke(); }
  // підлога і грядки
  poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], '#8a6a44', 1.2); bed(x + 0.08, y + 0.08, z, w - 0.16, d * 0.32, lv, 3); bed(x + 0.08, y + d * 0.56, z, w - 0.16, d * 0.32, lv, 7);
  // передня половина
  const fr = strip(Math.PI / 2, Math.PI); glassPane([fr[0], fr[12], fr[13], fr[25]], 0); poly(fr, 'rgba(190,226,236,.32)', 0);
  g.save(); path(fr); g.clip(); for (let k = 0; k < 4; k++){ const p = A(x + w * (0.15 + k * 0.22), 2.2); line([p[0] - 14, p[1] - 10], [p[0] + 18, p[1] + 16], 'rgba(255,255,255,.4)', 4); } g.restore();
  for (const a of [Math.PI * 0.62, Math.PI * 0.78, Math.PI * 0.9]) oline(A(x, a), A(x + w, a), GFR[lv], 1.8, 0.9);
  for (let k = 0; k <= 6; k++){ const xx = x + w * k / 6; g.beginPath(); for (let i = 0; i <= 12; i++){ const p = A(xx, Math.PI / 2 + Math.PI / 2 * i / 12); i ? g.lineTo(...p) : g.moveTo(...p); } g.lineWidth = lv >= 4 ? 4.5 : 3.6; g.strokeStyle = OL; g.stroke(); g.lineWidth = lv >= 4 ? 2.6 : 2; g.strokeStyle = GFR[lv]; g.stroke(); }
  oline(A(x, Math.PI / 2), A(x + w, Math.PI / 2), GFR[lv], lv >= 4 ? 3 : 2.4, 1.2);
  // торець +x з дверима
  const end = []; for (let i = 0; i <= 24; i++) end.push(A(x + w, Math.PI * i / 24)); poly(end, 'rgba(190,226,236,.34)', 2.2);
  const dw = 0.16, dh = hz * 0.62; poly([P(x + w, cy - dw, z), P(x + w, cy + dw, z), P(x + w, cy + dw, z + dh), P(x + w, cy - dw, z + dh)], lv === 5 ? 'rgba(47,154,108,.55)' : 'rgba(110,80,50,.45)', 2); oline(P(x + w, cy, z), P(x + w, cy, z + dh), GFR[lv], 2, 1);
  for (const yy of [cy - r * 0.55, cy + r * 0.55]) oline(P(x + w, yy, z), A(x + w, Math.acos((cy - yy) / r)), GFR[lv], 2.2, 1);
  if (lv >= 4){ const t = A(x + w, Math.PI / 2); ell(t[0], t[1] - 3, 5, 6, lv === 5 ? JADE_L : '#f0ece4', 1.4); }
  if (lv === 5){ for (let k = 0; k <= 6; k++){ const p = A(x + w * k / 6, Math.PI / 2); ell(p[0], p[1], 3, 3, GOLD, 1); } const t = A(x + w / 2, Math.PI / 2); ell(t[0], t[1] - 8, 9, 6, JADE, 1.4); line([t[0], t[1] - 13], [t[0], t[1] - 24], GOLD_D, 2.4); ell(t[0], t[1] - 25, 3, 3, GOLD, 1); }
  if (lv >= 2) mLamp(lv, 1.9, 1.75); mPot(lv, 0.35, 1.75); if (lv >= 3) mPot(lv, 0.6, 1.8); }

// ---------- B: двосхила оранжерея (на 5-му — скляна баня) ----------
function gB(lv){ const s = LVS[lv], x = 0.25, y = 0.35, w = 1.3 * s + 0.12, d = 1.0 * s, kh = [0, 6, 10, 14, 14, 16][lv], z = kh, H = 44 + lv * 5, RH = 28 + lv * 3;
  waterBarrel(); contact(x, y, w, d); gKerb(lv, x - 0.03, y - 0.03, w + 0.06, d + 0.06, kh);
  glassQ([P(x, y + d, z), P(x, y, z), P(x, y, z + H), P(x, y + d, z + H)], lv, 4, 2, 0.2); glassQ([P(x, y, z), P(x + w, y, z), P(x + w, y, z + H), P(x, y, z + H)], lv, 6, 2, 0.2);
  const back = [P(x, y, z + H), P(x + w, y, z + H), P(x + w, y + d / 2, z + H + RH), P(x, y + d / 2, z + H + RH)]; glassQ(back, lv, 6, 2, 0.2);
  poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], '#8a6a44', 1.2); bed(x + 0.08, y + 0.1, z, w - 0.16, d * 0.28, lv, 11); bed(x + 0.08, y + d * 0.55, z, w * 0.6, d * 0.3, lv, 5);
  if (lv >= 3){ const [tx, ty] = P(x + w * 0.82, y + d * 0.7, z); line([tx, ty], [tx, ty - 50], '#6a4428', 4); for (let k = 0; k < 6; k++) leafClump(tx + R(-14, 14), ty - R(36, 62), 10, '#3e8a3a'); for (let k = 0; k < 4; k++) ell(tx + R(-14, 14), ty - R(36, 60), 3.5, 3.5, '#f0a020', 1); } // лимонне деревце
  for (const [px, py] of [[x, y + d], [x + w, y + d], [x + w, y]]) oline(P(px, py, z), P(px, py, z + H), GFR[lv], lv >= 4 ? 4 : 3.2, 1.3);
  glassQ([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + H), P(x, y + d, z + H)], lv, 6, 2, 0.3);
  const rq = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + H), P(x + w, y, z + H)]; glassQ(rq, lv, 4, 2, 0.3); const rm = fmap(rq[0], rq[1], rq[3]); poly(quadUV(rm, 0.36, 0, 0.64, 0.82), lv === 5 ? 'rgba(47,154,108,.6)' : 'rgba(110,80,50,.5)', 2);
  const g1 = [P(x + w, y, z + H), P(x + w, y + d, z + H), P(x + w, y + d / 2, z + H + RH)]; glassPane([g1[0], g1[1], g1[2], g1[2]], 0.3); path(g1); stroke(2); if (lv >= 4){ const c = P(x + w, y + d / 2, z + H + RH * 0.35); ell(c[0], c[1], 7, 8, lv === 5 ? JADE_L : 'rgba(255,255,255,.6)', 1.6); }
  const front = [P(x, y + d / 2, z + H + RH), P(x + w, y + d / 2, z + H + RH), P(x + w, y + d, z + H), P(x, y + d, z + H)]; glassQ(front, lv, 6, 2, 0.36);
  oline(front[0], front[1], GFR[lv], 4, 1.3); if (lv === 5){ line(P(x, y + d, z + H), P(x + w, y + d, z + H), GOLD, 3); }
  if (lv >= 4){ const cx = x + w / 2, cyy = y + d / 2; if (lv === 4){ const c = P(cx, cyy, z + H + RH); ell(c[0], c[1] - 6, 8, 6, '#f0ece4', 1.6); } else { drum(cx, cyy, z + H + RH - 4, 0.16, 12, '#f2ece2'); const t = dome(cx, cyy, z + H + RH + 8, 0.17, '#9ad8c8', {ribs: GOLD, h: 34}); g.save(); g.globalAlpha = 0.5; ell(t[0] - 6, t[1] + 14, 4, 10, '#fff'); g.restore(); line(t, [t[0], t[1] - 14], GOLD_D, 2.4); ell(t[0], t[1] - 15, 3.5, 4, JADE_L, 1.2); } }
  if (lv >= 2) mLamp(lv, 1.92, 1.6); mPot(lv, 0.3, 1.7); if (lv >= 3) mPot(lv, 0.55, 1.75); }

// ---------- C: скляна прибудова до глухої стіни ----------
function gC(lv){ const s = LVS[lv], x = 0.25, y = 0.3, w = 1.35 * s + 0.1, d = 0.95 * s, kh = [0, 4, 8, 12, 12, 14][lv], z = kh, WH = 80 + lv * 8, FH = 34 + lv * 3;
  waterBarrel(0.12, 1.2); contact(x, y, w, d);
  // глуха задня стіна з дахом
  const wall = mWalls(lv, x, y - 0.18, 0, w, 0.18, WH); mRoof(lv, x, y - 0.18, WH, w, 0.18, 14);
  gKerb(lv, x - 0.02, y, w + 0.04, d + 0.03, kh);
  // бічна стінка зліва (скло)
  glassQ([P(x, y + d, z), P(x, y, z), P(x, y, WH - 6), P(x, y + d, z + FH)], lv, 3, 2, 0.2);
  poly([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], '#8a6a44', 1.2); bed(x + 0.08, y + 0.08, z, w - 0.16, d * 0.3, lv, 13); bed(x + 0.08, y + d * 0.55, z, w - 0.16, d * 0.3, lv, 2);
  for (const [px, py] of [[x, y + d], [x + w, y + d]]) oline(P(px, py, z), P(px, py, z + FH), GFR[lv], 3.4, 1.3);
  glassQ([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + FH), P(x, y + d, z + FH)], lv, 6, 1, 0.3);
  const rq = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + FH), P(x + w, y, WH - 6)]; glassPane(rq, 0.3); const rm = fmap(rq[0], rq[1], P(x + w, y, z + FH)); for (const u of [0.33, 0.66]) oline(rm(u, 0), P(x + w, y + d * u, z + FH + (WH - 6 - z - FH) * (1 - u)), GFR[lv], 2, 0.9); path(rq); stroke(2);
  poly(quadUV(fmap(P(x + w, y + 0.3 * d, z), P(x + w, y + 0.62 * d, z), P(x + w, y + 0.3 * d, z + 1)), 0, 0, 1, FH * 0.85), lv === 5 ? 'rgba(47,154,108,.6)' : 'rgba(110,80,50,.5)', 2);
  const roof = [P(x, y, WH - 6), P(x + w, y, WH - 6), P(x + w, y + d, z + FH), P(x, y + d, z + FH)]; glassQ(roof, lv, 6, 3, 0.36);
  if (lv >= 4) for (let k = 0; k <= 4; k++) mPost(lv, x + 0.05 + k * (w - 0.1) / 4, y + d + 0.1, 0, FH + kh - 4);
  if (lv >= 4){ const b = box(x - 0.02, y + d + 0.03, FH + kh - 4, w + 0.04, 0.12, 6, lv === 5 ? '#efe9de' : '#e8e2d6', {lw: 1.6}); if (lv === 5) line(b.mL(0, 0.5), b.mL(1, 0.5), GOLD, 2.4); }
  if (lv >= 2) mLamp(lv, 1.92, 1.6); mPot(lv, 0.3, 1.72); if (lv >= 3) mPot(lv, 0.55, 1.78); }

function drawGreenSheet(ctx){ drawVarSheet(ctx, 'Теплиця — 3 варіанти × 5 рівнів', [
  {n: 'A · Арочна теплиця', d: 'склепіння зі скла; дерев’яні дуги → темне дерево → залізо на камені → біла рама на мармурі → золото й нефрит', f: [1, 2, 3, 4, 5].map(l => () => gA(l))},
  {n: 'B · Оранжерея', d: 'двосхила скляна; з 3-го рівня лимонне деревце, на 4-му біла рама, на 5-му скляна баня з золотом', f: [1, 2, 3, 4, 5].map(l => () => gB(l))},
  {n: 'C · Прибудова до стіни', d: 'скло на сонячний бік від глухої стіни; стіна дерево → камінь → мармур, на 4–5 колонада, на 5-му нефритовий дах і золото', f: [1, 2, 3, 4, 5].map(l => () => gC(l))},
]); }

// --- apivars.js
// ===== Пасіка: 3 варіанти × 5 рівнів =====
function hive(x, y, lv, col, n = 2){ const st = lv <= 2 ? '#5a3a22' : lv === 3 ? '#9a9080' : '#e2dacc';
  if (lv <= 2) for (const [dx, dy] of [[0.02, 0.02], [0.16, 0.02], [0.02, 0.14], [0.16, 0.14]]) box(x + dx, y + dy, 0, 0.03, 0.03, 8, st, {lw: 1.1}); else box(x, y, 0, 0.21, 0.19, 8, st, {lw: 1.4});
  let z = 8; for (let k = 0; k < n; k++){ const c = k % 2 ? shade(col, 0.92) : col; const b = box(x, y, z, 0.21, 0.19, 12, c, {lw: 1.5}); line(b.mL(0, 0.5), b.mL(1, 0.5), shade(c, 0.75), 1); if (k === 0){ poly(quadUV(b.mR, 0.3, 0.05, 0.7, 0.25), '#2a1a10', 1); box(x + 0.21, y + 0.06, z, 0.04, 0.07, 1.5, shade(c, 0.8), {lw: 1}); } z += 12; }
  const lid = lv === 5 ? JADE : lv === 4 ? '#5a6a7a' : lv === 3 ? '#7a3a2a' : '#6a5a4a'; const r = [P(x - 0.03, y - 0.03, z + 6), P(x + 0.24, y - 0.03, z), P(x + 0.24, y + 0.22, z), P(x - 0.03, y + 0.22, z + 6)]; poly([r[1], r[2], [r[2][0], r[2][1] + 4], [r[1][0], r[1][1] + 4]], shade(lid, 0.6), 1.2); poly(r, lid, 1.5); if (lv === 5) line(r[1], r[2], GOLD, 2);
  seed(Math.floor(x * 70 + y * 33)); const c0 = P(x + 0.22, y + 0.1, z - 10); for (let k = 0; k < 4; k++){ const bx = c0[0] + R(4, 22), by = c0[1] + R(-14, 8); ell(bx, by, 2, 1.5, '#e8b020', 0.8, '#3a2a10'); ell(bx - 1, by - 2, 1.6, 1, 'rgba(255,255,255,.7)'); } }
function flowers(x0, y0, x1, y1, n, sd, cols = ['#e04a6a', '#f0c030', '#9a6ad0', '#f6f2ea', '#e87a30']){ seed(sd); const pts = []; for (let k = 0; k < n; k++) pts.push([R(x0, x1), R(y0, y1)]); pts.sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(([x, y], k) => { const p = P(x, y, 0); line(p, [p[0], p[1] - 9], '#4e8a32', 1.4); ell(p[0] - 3, p[1] - 5, 3, 1.8, '#5a9a3a'); const c = cols[k % cols.length]; for (let i = 0; i < 4; i++){ const a = i * 1.57; ell(p[0] + Math.cos(a) * 2.6, p[1] - 11 + Math.sin(a) * 1.6, 2, 1.6, c); } ell(p[0], p[1] - 11, 1.3, 1.3, '#f6d040'); }); }
function honeyJars(x, y, z){ const p = P(x, y, z); for (let k = 0; k < 3; k++){ const q = [p[0] - 8 + k * 7, p[1] - k * 1.5]; poly([[q[0] - 3, q[1]], [q[0] + 3, q[1]], [q[0] + 3, q[1] - 8], [q[0] - 3, q[1] - 8]], '#e8a020', 1); line([q[0] - 3, q[1] - 9], [q[0] + 3, q[1] - 9], '#c8b48a', 2); } }
const HCOL = [[], ['#c8a070', '#b89060', '#c8a070'], ['#e0b040', '#6a9ac8', '#d86a3a'], ['#e0b040', '#6a9ac8', '#d86a3a'], ['#f2ece2', '#ece6da', '#f2ece2'], ['#f2ece2', '#ece6da', '#f2ece2']];

// A: ряди вуликів + медова хатка
function aA(lv){ const s = LVS[lv]; contact(0.2, 0.2, 1.6, 1.6);
  const x = 0.25, y = 0.25, w = 0.7 * s, d = 0.6 * s, H = 40 + lv * 4;
  if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H); eaveShadow(wl.mL); eaveShadow(wl.mR); mDoor(lv, wl.mR, 0.35, 0.65, 0.72); mWin(lv, wl.mL, 0.35, 0.42, 0.65, 0.75);
  mRoof(lv, x, y, z0 + H, w, d, 26 + lv * 2); honeyJars(x + w + 0.12, y + 0.15, 0);
  if (lv >= 4) for (const yy of [y + 0.05, y + d - 0.05]) mPost(lv, x + w + 0.2, yy, 0, z0 + H - 4);
  flowers(0.2, 1.0, 1.85, 1.85, 10 + lv * 4, lv);
  const n = 3 + lv, cols = HCOL[lv]; const spots = []; for (let k = 0; k < n; k++){ const r = k % 2, c = Math.floor(k / 2); spots.push([1.0 + c * 0.3 - r * 0.0, 0.35 + r * 0.42 + c * 0.0]); }
  [[1.15, 0.3], [1.5, 0.3], [1.15, 0.72], [1.5, 0.72], [0.45, 1.15], [0.8, 1.15], [1.15, 1.15], [1.5, 1.15]].slice(0, n).sort((a, b) => a[0] + a[1] - b[0] - b[1]).forEach(([hx, hy], k) => hive(hx, hy, lv, cols[k % 3], lv >= 3 ? 3 : 2));
  if (lv === 5) flagJade(1.88, 0.22, 120); if (lv >= 2) mLamp(lv, 0.15, 1.85); mFence(lv, [0.15, 1.9], [1.9, 1.9], 20); }
// B: вулики колом навколо альтанки
function aB(lv){ const s = LVS[lv]; contact(0.15, 0.15, 1.7, 1.7);
  const cx = 1.0, cy = 1.0, ring = 0.68; const hs = []; const n = 4 + lv; for (let k = 0; k < n; k++){ const a = k / n * 6.283 + 0.4; hs.push([cx + Math.cos(a) * ring - 0.1, cy + Math.sin(a) * ring - 0.1]); }
  hs.sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  const back = hs.filter(h => h[0] + h[1] < 1.8), front = hs.filter(h => h[0] + h[1] >= 1.8);
  flowers(0.15, 0.15, 1.85, 1.85, 8 + lv * 3, lv + 5);
  back.forEach((h, k) => hive(h[0], h[1], lv, HCOL[lv][k % 3], lv >= 3 ? 3 : 2));
  // альтанка-медоварня
  const r = 0.26 * s; if (lv >= 3) mBase(lv, cx - r - 0.04, cy - r - 0.04, r * 2 + 0.08, r * 2 + 0.08, 8); const z0 = lv >= 3 ? 8 : 0;
  box(cx - 0.12, cy - 0.1, z0, 0.24, 0.2, 16, lv <= 2 ? '#7a5232' : lv === 3 ? '#9a9080' : '#e8e2d6', {lw: 1.5}); honeyJars(cx, cy, z0 + 16);
  for (const [px, py] of [[cx - r, cy - r], [cx + r, cy - r], [cx - r, cy + r], [cx + r, cy + r]]) mPost(lv, px, py, z0, 52 + lv * 3);
  const rt = mHip(lv, cx - r, cy - r, z0 + 52 + lv * 3, r * 2, r * 2, 28 + lv * 3, {ov: 0.08, rows: 5});
  if (lv >= 4){ const t = [(rt.R0[0] + rt.R1[0]) / 2, (rt.R0[1] + rt.R1[1]) / 2]; ell(t[0], t[1] - 6, 5, 6, lv === 5 ? GOLD : '#d8d0c2', 1.4); }
  if (lv === 5) for (const p of [rt.C, rt.D, rt.B]) hangLamp(p);
  front.forEach((h, k) => hive(h[0], h[1], lv, HCOL[lv][(k + 1) % 3], lv >= 3 ? 3 : 2));
  if (lv >= 2) mLamp(lv, 1.9, 1.9); }
// C: бджолиний дім (вічка у фасаді) з квітником
function aC(lv){ const s = LVS[lv]; contact(0.2, 0.2, 1.6, 1.4);
  const x = 0.25, y = 0.3, w = 1.3 * s, d = 0.5, H = 46 + lv * 5;
  if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H); eaveShadow(wl.mL);
  const cols = ['#e0b040', '#6a9ac8', '#d86a3a', '#7ab04a'];
  const nn = 5 + (lv >= 3 ? 1 : 0); for (let k = 0; k < nn; k++){ const u = 0.08 + k * 0.84 / nn; for (const v of [0.18, 0.58]){ const c = lv >= 4 ? (lv === 5 ? JADE : '#c9c0b0') : cols[(k + (v > 0.3 ? 1 : 0)) % 4]; poly(quadUV(wl.mL, u, v, u + 0.84 / nn - 0.03, v + 0.3), c, 1.3); ell(...wl.mL(u + 0.42 / nn, v + 0.06), 3, 2, '#1a1008', 0.8); poly(quadUV(wl.mL, u + 0.02, v - 0.02, u + 0.84 / nn - 0.05, v + 0.02), shade(c, 0.7), 0.8); } }
  mDoor(lv, wl.mR, 0.3, 0.7, 0.75);
  mRoof(lv, x, y, z0 + H, w, d, 24 + lv * 2);
  seed(9); for (let k = 0; k < 14; k++){ const p = wl.mL(R(0.05, 0.95), R(0.1, 0.9)); const bx = p[0] + R(-10, 10), by = p[1] + R(4, 30); ell(bx, by, 2, 1.5, '#e8b020', 0.8, '#3a2a10'); }
  // квітник перед фасадом
  const bed = lv <= 2 ? '#6a4428' : lv === 3 ? '#9a9080' : '#e2dacc'; for (const [bx, by] of [[0.3, 1.05], [0.95, 1.05], [0.3, 1.45], [0.95, 1.45]]){ box(bx, by, 0, 0.5, 0.28, 6, bed, {t: '#5a3a20', lw: 1.3}); flowers(bx + 0.04, by + 0.04, bx + 0.46, by + 0.24, 6, bx * 10 + by * 7 + lv); }
  if (lv >= 4){ const f = P(1.62, 1.38, 0); ell(f[0], f[1], 16, 8, '#e8e2d6', 1.8); ell(f[0], f[1] - 2, 12, 6, '#5ab8c8', 1.2); line([f[0], f[1] - 2], [f[0], f[1] - 16], lv === 5 ? GOLD : '#d8d0c2', 3); ell(f[0], f[1] - 17, 5, 2.5, lv === 5 ? JADE : '#efe9de', 1); }
  hive(1.65, 0.3, lv, HCOL[lv][0], lv >= 3 ? 3 : 2); hive(1.65, 0.62, lv, HCOL[lv][1], 2);
  if (lv >= 2) mLamp(lv, 1.9, 1.85); if (lv === 5) mLamp(5, 0.15, 1.85); }

function drawApiSheet(ctx){ drawVarSheet(ctx, 'Пасіка — 3 варіанти × 5 рівнів', [
  {n: 'A · Вулики й медова хатка', d: 'ряди вуликів серед квітів, хатка з медом; вуликів більше з кожним рівнем, на 4–5 білі з нефритовими дашками', f: [1, 2, 3, 4, 5].map(l => () => aA(l))},
  {n: 'B · Коло вуликів', d: 'вулики колом навколо альтанки-медоварні; альтанка дерев’яна → кам’яна → мармурова з вигнутим дахом → нефрит і ліхтарі', f: [1, 2, 3, 4, 5].map(l => () => aB(l))},
  {n: 'C · Бджолиний дім', d: 'довгий дім з різнокольоровими вічками у фасаді й квітник; з 4-го фонтанчик, на 5-му нефритові вічка', f: [1, 2, 3, 4, 5].map(l => () => aC(l))},
]); }

// --- towervars.js
// ===== Водонапірна вежа: 3 варіанти × 5 рівнів =====
function brace(a, b, col, w = 2.6){ oline(a, b, col, w, 1.1); }
function tankBarrel(cx, cy, z, r, h, lv){ const col = lv <= 2 ? '#8a5e38' : lv === 3 ? '#7a5a3a' : lv === 4 ? '#e8e2d6' : '#f2ece2';
  const c = cyl(cx, cy, z, r, h, col, lv <= 3 ? 'plank' : 'marble'); for (const t of lv <= 3 ? [0.15, 0.5, 0.85] : [0.1, 0.9]){ g.beginPath(); g.ellipse(c.c[0], c.c[1] - h * t, c.rx, c.ry, 0, 0, Math.PI); g.strokeStyle = lv === 5 ? GOLD : lv === 4 ? '#c9c0b0' : '#3a3c42'; g.lineWidth = 2.6; g.stroke(); }
  if (lv >= 2){ for (let k = -2; k <= 2; k++){ const t = k / 2.6; const x0 = c.c[0] + c.rx * t, y0 = c.c[1] + c.ry * Math.sqrt(1 - t * t); ell(x0, y0 - h * 0.5, 1.4, 1.4, '#2a2a30'); } } return c; }
function pipeDown(x, y, z0, z1, col = '#5a5e66'){ oline(P(x, y, z0), P(x, y, z1), col, 4, 1.3); }
function trough2(x, y, lv){ const c = lv <= 2 ? '#7a5232' : lv === 3 ? '#9a9080' : '#e2dacc'; const b = box(x, y, 0, 0.4, 0.16, 12, c, {lw: 1.6}); poly(quadUV(b.mT, 0.06, 0.15, 0.94, 0.85), '#4a9ab0', 1); if (lv === 5) line(b.mL(0, 1), b.mL(1, 1), GOLD, 2); }

// A: бочка на опорах
function wA(lv){ const s = LVS[lv], cx = 0.95, cy = 0.95, r = 0.32 * s, lh = [0, 90, 110, 70, 76, 82][lv], th = 52 + lv * 4; contact(0.45, 0.45, 1.0, 1.0);
  const legs = [[cx - r * 0.85, cy - r * 0.85], [cx + r * 0.85, cy - r * 0.85], [cx - r * 0.85, cy + r * 0.85], [cx + r * 0.85, cy + r * 0.85]];
  let zt = lh;
  if (lv <= 2){ const lc = lv === 1 ? '#6a4428' : '#5a3a22'; const order = [0, 1, 2, 3];
    for (const i of [0, 1, 2]){ const [x, y] = legs[i]; box(x - 0.03, y - 0.03, 0, 0.06, 0.06, 6, '#8a8070', {lw: 1.2}); poleZ(x, y, 6, lh - 6, 0.06, lc); }
    for (const [a, b] of [[0, 1], [0, 2]]) for (const zz of [lh * 0.3, lh * 0.65]) brace(P(...legs[a], zz), P(...legs[b], zz + lh * 0.3), lc);
    if (lv === 2){ for (const [a, b] of [[1, 3], [2, 3]]) for (const zz of [lh * 0.3, lh * 0.65]) brace(P(...legs[a], zz + lh * 0.3), P(...legs[b], zz), lc); }
    box(cx - r - 0.06, cy - r - 0.06, lh - 4, (r + 0.06) * 2, (r + 0.06) * 2, 5, lc, {t: shade(lc, 1.3), lw: 1.6});
    pipeDown(cx + 0.05, cy + r, 0, lh); const [x, y] = legs[3]; box(x - 0.03, y - 0.03, 0, 0.06, 0.06, 6, '#8a8070', {lw: 1.2}); poleZ(x, y, 6, lh - 6, 0.06, lc);
    if (lv === 2){ for (let k = 0; k < 7; k++){ const p = P(cx + r * 0.85, cy + r * 0.85, k * lh / 7); line([p[0] - 5, p[1]], [p[0] + 5, p[1]], '#8a6040', 2); } line(P(cx + r * 0.85, cy + r * 0.85, 0), P(cx + r * 0.85, cy + r * 0.85, lh), '#8a6040', 2); }
  } else { const b = lv === 3 ? stoneWalls(cx - r * 0.9, cy - r * 0.9, 0, r * 1.8, r * 1.8, lh, '#a39a8c') : marbleWalls(cx - r * 0.9, cy - r * 0.9, 0, r * 1.8, r * 1.8, lh, lv === 5 ? '#f2ece2' : '#eee8dc', lv === 5 ? {trim: GOLD} : {});
    mDoor(lv, b.mR, 0.3, 0.7, 0.55); mWin(lv, b.mL, 0.35, 0.55, 0.65, 0.85, false); box(cx - r - 0.06, cy - r - 0.06, lh, (r + 0.06) * 2, (r + 0.06) * 2, 6, lv === 3 ? '#8a8070' : '#e2dacc', {lw: 1.6}); if (lv === 5) line(P(cx - r - 0.06, cy + r + 0.06, lh + 3), P(cx + r + 0.06, cy + r + 0.06, lh + 3), GOLD, 2.4); zt = lh + 6; }
  tankBarrel(cx, cy, zt, r, th, lv);
  const top = zt + th; if (lv <= 3) { const t = cone(cx, cy, top, r + 0.06, 30 + lv * 3, lv === 1 ? '#7a6a5a' : lv === 2 ? '#8a4a2a' : '#7a3a2a', {rows: 4}); if (lv >= 2) vane(t, lv); } else { const t = dome(cx, cy, top, r + 0.04, lv === 5 ? JADE : '#5a6a7a', {h: 38, ribs: lv === 5 ? GOLD : null}); vane(t, lv); }
  if (lv >= 4) for (let k = 0; k < 8; k++){ const a = Math.PI * k / 7; const c = P(cx, cy, zt); const rx = (r + 0.08) * ISO.HW * Math.SQRT2, ry = (r + 0.08) * ISO.HH * Math.SQRT2; const p = [c[0] - rx * Math.cos(a), c[1] + ry * Math.sin(a)]; line(p, [p[0], p[1] - 12], lv === 5 ? GOLD : '#e8e2d6', 2); }
  trough2(1.35, 1.55, lv); if (lv >= 2) mLamp(lv, 0.4, 1.7); if (lv === 5) mLamp(5, 1.75, 0.4); }
// B: вітряк-помпа з баком
function wheel(c, R, lv){ const col = lv <= 2 ? '#c8a070' : lv === 3 ? '#9a9a9a' : lv === 4 ? '#f0ece4' : GOLD; for (let k = 0; k < 12; k++){ const a = k / 12 * 6.283; const p = [c[0] + Math.cos(a) * R * 0.75, c[1] + Math.sin(a) * R]; const q = [c[0] + Math.cos(a + 0.22) * R * 0.75, c[1] + Math.sin(a + 0.22) * R]; poly([[c[0], c[1]], p, q], col, 1.2); } g.beginPath(); g.ellipse(c[0], c[1], R * 0.75, R, 0, 0, 6.283); g.lineWidth = 2; g.strokeStyle = OL; g.stroke(); ell(c[0], c[1], 5, 6, lv === 5 ? JADE : '#3a3a40', 1.4); }
function wB(lv){ const s = LVS[lv]; contact(0.3, 0.3, 1.4, 1.4);
  // бак
  const tx = 1.35, ty = 0.65, tr = 0.26 * s; if (lv >= 3) mBase(lv, tx - tr - 0.05, ty - tr - 0.05, (tr + 0.05) * 2, (tr + 0.05) * 2, 10); tankBarrel(tx, ty, lv >= 3 ? 12 : 0, tr, 40 + lv * 4, lv); cone(tx, ty, (lv >= 3 ? 12 : 0) + 40 + lv * 4, tr + 0.04, 14, lv === 5 ? JADE : lv === 4 ? '#5a6a7a' : '#7a6a5a');
  // ґратчаста башта
  const bx = 0.75, by = 0.95, bw = 0.22 + lv * 0.02, H = 120 + lv * 12; const col = lv <= 2 ? '#6a4428' : lv === 3 ? '#4a4a52' : lv === 4 ? '#e8e2d6' : '#f2ece2';
  if (lv >= 3) mBase(lv, bx - bw - 0.06, by - bw - 0.06, (bw + 0.06) * 2, (bw + 0.06) * 2, 10); const z0 = lv >= 3 ? 10 : 0;
  const lg = (sx, sy) => [P(bx + sx * bw, by + sy * bw, z0), P(bx + sx * 0.05, by + sy * 0.05, z0 + H)];
  for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1]]){ const [a, b] = lg(sx, sy); oline(a, b, col, 3.4, 1.2); }
  for (let k = 1; k < 5; k++){ const t = k / 5, w = bw * (1 - t) + 0.05 * t; const z = z0 + H * t; for (const [p, q] of [[[-1, 1], [1, 1]], [[1, -1], [1, 1]]]) line(P(bx + p[0] * w, by + p[1] * w, z), P(bx + q[0] * w, by + q[1] * w, z - H / 5), col, 1.8); }
  { const [a, b] = lg(1, 1); oline(a, b, col, 3.4, 1.2); }
  box(bx - 0.08, by - 0.08, z0 + H, 0.16, 0.16, 8, col, {lw: 1.4}); const hub = P(bx + 0.1, by + 0.1, z0 + H + 6); wheel(hub, 30 + lv * 3, lv); const tail = P(bx - 0.3, by - 0.3, z0 + H + 4); line(P(bx, by, z0 + H + 4), tail, col, 2.4); poly([[tail[0], tail[1] - 12], [tail[0] - 14, tail[1] - 18], [tail[0] - 14, tail[1] + 8], [tail[0], tail[1] + 4]], lv === 5 ? JADE : lv === 4 ? '#f0ece4' : '#a87a48', 1.4);
  line(P(bx, by, z0 + 8), P(tx - tr, ty, (lv >= 3 ? 12 : 0) + 10), '#5a5e66', 3);
  if (lv === 5) for (const [p, q] of [[[-1, 1], [1, 1]]]) line(P(bx - bw, by + bw, z0 + 2), P(bx + bw, by + bw, z0 + 2), GOLD, 2.4);
  trough2(1.2, 1.4, lv); if (lv >= 2) mLamp(lv, 0.35, 1.7); }
// C: бак-павільйон на палях
function wC(lv){ const s = LVS[lv], x = 0.6, y = 0.6, w = 0.7 * s, lh = 70 + lv * 6, th = 44 + lv * 2; contact(x, y, w + 0.2, w + 0.2);
  if (lv <= 2){ const lc = lv === 1 ? '#6a4428' : '#5a3a22'; const pts = [[x, y], [x + w, y], [x, y + w], [x + w, y + w]]; for (const [px, py] of pts.slice(0, 3)){ box(px - 0.04, py - 0.04, 0, 0.08, 0.08, 6, '#8a8070', {lw: 1.2}); poleZ(px, py, 6, lh - 6, 0.07, lc); }
    brace(P(x, y + w, 10), P(x + w, y + w, lh - 10), lc); brace(P(x + w, y, 10), P(x + w, y + w, lh - 10), lc); if (lv === 2){ brace(P(x + w, y + w, 10), P(x, y + w, lh - 10), lc); brace(P(x + w, y + w, 10), P(x + w, y, lh - 10), lc); }
    const [px, py] = pts[3]; box(px - 0.04, py - 0.04, 0, 0.08, 0.08, 6, '#8a8070', {lw: 1.2}); poleZ(px, py, 6, lh - 6, 0.07, lc); }
  else { for (const [px, py] of [[x, y], [x + w, y], [x, y + w]]) mPost(lv, px, py, 0, lh); if (lv === 3) { const b = box(x + 0.1, y + 0.1, 0, w - 0.2, w - 0.2, lh * 0.6, '#a39a8c', {lw: 1.6}); rubble(b.mL, 3, 4, '#ada496', 3); rubble(b.mR, 3, 4, '#8e8678', 4); } mPost(lv, x + w, y + w, 0, lh); }
  const pl = box(x - 0.08, y - 0.08, lh, w + 0.16, w + 0.16, 6, lv <= 2 ? '#6a4428' : lv === 3 ? '#8a8070' : '#e2dacc', {lw: 1.6});
  const t = mWalls(lv, x + 0.04, y + 0.04, lh + 6, w - 0.08, w - 0.08, th); eaveShadow(t.mL); eaveShadow(t.mR); poly(quadUV(t.mR, 0.35, 0.05, 0.65, 0.7), lv === 5 ? JADE_D : '#3a2212', 1.4);
  for (let k = 0; k <= 6; k++){ poleZ(x - 0.06 + k * (w + 0.12) / 6, y + w + 0.06, lh + 6, 14, 0.02, lv === 5 ? GOLD_D : lv === 4 ? '#e8e2d6' : '#6a4428'); poleZ(x + w + 0.06, y - 0.06 + k * (w + 0.12) / 6, lh + 6, 14, 0.02, lv === 5 ? GOLD_D : lv === 4 ? '#e8e2d6' : '#6a4428'); }
  const rt = mHip(lv, x - 0.02, y - 0.02, lh + 6 + th, w + 0.04, w + 0.04, 30 + lv * 3, {ov: 0.12, rows: 6}); if (lv === 5) for (const p of [rt.C, rt.D, rt.B]) hangLamp(p);
  pipeDown(x + w + 0.08, y + w * 0.5, 0, lh); { const a = P(x + w + 0.08, y + w * 0.5, lh * 0.95); for (let k = 0; k < 8; k++){ const p = P(x + w + 0.15, y + w + 0.15, k * lh / 8); } }
  const sx = x + w + 0.18; for (let k = 0; k < 8; k++) box(sx - k * 0.0, y + w + 0.2 + k * 0.0, 0, 0, 0, 0, '#000', {lw: 0});
  trough2(1.25, 1.55, lv); if (lv >= 2) mLamp(lv, 0.35, 1.7); }

function drawTowerSheet(ctx){ drawVarSheet(ctx, 'Водонапірна вежа — 3 варіанти × 5 рівнів', [
  {n: 'A · Бочка на опорах', d: 'бак-бочка: дерев’яні ноги з розкосами → кам’яна башта → мармурова з банею → нефритова баня й золото', f: [1, 2, 3, 4, 5].map(l => () => wA(l))},
  {n: 'B · Вітряк-помпа', d: 'ґратчаста башта з колесом качає воду в бак; дерево → залізо → біла → золоте колесо', f: [1, 2, 3, 4, 5].map(l => () => wB(l))},
  {n: 'C · Бак-павільйон', d: 'квадратний бак-хатка на палях із галереєю; вальмовий дах, на 4–5 вигнутий', f: [1, 2, 3, 4, 5].map(l => () => wC(l))},
]); }

// --- wellvars.js
// ===== Криниця: 3 варіанти × 5 рівнів =====
function wellRing(cx, cy, r, h, lv, sq = false){ // кільце/зруб криниці з водою
  const col = lv <= 2 ? '#8a5e38' : lv === 3 ? '#a39a8c' : lv === 4 ? '#eee8dc' : '#f2ece2';
  if (sq){ const b = lv <= 2 ? logWalls(cx - r, cy - r, 0, r * 2, r * 2, h, col) : lv === 3 ? stoneWalls(cx - r, cy - r, 0, r * 2, r * 2, h, col) : marbleWalls(cx - r, cy - r, 0, r * 2, r * 2, h, col, lv === 5 ? {trim: GOLD} : {});
    const t = [P(cx - r, cy - r, h), P(cx + r, cy - r, h), P(cx + r, cy + r, h), P(cx - r, cy + r, h)]; poly(t, shade(col, 1.1), 1.8); const i = 0.05; poly([P(cx - r + i, cy - r + i, h), P(cx + r - i, cy - r + i, h), P(cx + r - i, cy + r - i, h), P(cx - r + i, cy + r - i, h)], '#1a3a48', 1.4); const c = P(cx, cy, h); ell(c[0] - 4, c[1], 10, 4, 'rgba(120,200,230,.4)'); return; }
  const c = cyl(cx, cy, 0, r, h, col, lv <= 2 ? 'plank' : lv === 3 ? 'stone' : 'marble'); if (lv <= 2) for (const t of [0.25, 0.75]){ g.beginPath(); g.ellipse(c.c[0], c.c[1] - h * t, c.rx, c.ry, 0, 0, Math.PI); g.strokeStyle = '#3a3c42'; g.lineWidth = 2.4; g.stroke(); }
  if (lv === 5){ g.beginPath(); g.ellipse(c.c[0], c.c[1] - h * 0.85, c.rx, c.ry, 0, 0, Math.PI); g.strokeStyle = GOLD; g.lineWidth = 2.6; g.stroke(); }
  const top = [c.c[0], c.c[1] - h]; ell(top[0], top[1], c.rx * 0.8, c.ry * 0.8, '#1a3a48', 1.4); ell(top[0] - 5, top[1] + 1, c.rx * 0.4, c.ry * 0.25, 'rgba(120,200,230,.45)'); }
function bucket(p, lv){ poly([[p[0] - 6, p[1]], [p[0] + 6, p[1]], [p[0] + 5, p[1] + 11], [p[0] - 5, p[1] + 11]], lv === 5 ? GOLD : lv >= 4 ? '#c9c0b0' : '#7a5232', 1.3); line([p[0] - 6, p[1] + 3], [p[0] + 6, p[1] + 3], '#3a3c42', 1.4); }
function puddle(x, y){ const p = P(x, y, 0); ell(p[0], p[1], 18, 7, 'rgba(70,130,160,.55)'); }

// A: журавель
function kA(lv){ const s = LVS[lv], cx = 0.8, cy = 0.95; contact(0.4, 0.5, 1.2, 1.0);
  if (lv >= 3) mBase(lv, cx - 0.3, cy - 0.3, 0.6, 0.6, 6);
  wellRing(cx, cy, 0.2 * s, 26 + lv * 2, lv);
  // стояк і жердина-журавель
  const px = 1.35, py = 0.7, ph = 66 + lv * 6, pc = lv <= 2 ? '#6a4428' : lv === 3 ? '#8a8070' : lv === 4 ? '#eee8dc' : '#f2ece2';
  if (lv <= 2) poleZ(px, py, 0, ph, 0.07, pc); else { const b = box(px - 0.06, py - 0.06, 0, 0.12, 0.12, ph, pc, {lw: 1.8}); if (lv === 3) bricks(b.mL, 6, 1, 'rgba(60,50,40,.5)', 1); if (lv === 5){ line(b.mL(0, 0.9), b.mL(1, 0.9), GOLD, 2); line(b.mR(0, 0.9), b.mR(1, 0.9), GOLD, 2); } }
  const W = (t, z) => P(cx + (px - cx) * t, cy + (py - cy) * t, z); const piv = W(1, ph), a = W(1.55, ph - 28), bq = W(0, ph + 52);
  // противага висить на дальньому кінці
  const ce = [cx + (px - cx) * 1.55, cy + (py - cy) * 1.55]; line(a, P(ce[0], ce[1], ph - 46), '#c8b48a', 1.4); box(ce[0] - 0.06, ce[1] - 0.06, ph - 62, 0.12, 0.12, 16, lv <= 2 ? '#8a8070' : lv === 3 ? '#9a9080' : '#e2dacc', {lw: 1.4});
  oline(a, bq, lv === 5 ? '#5a3a24' : '#7a5232', 3.4, 1.3); ell(piv[0], piv[1], 4, 4, lv === 5 ? GOLD : '#3a3c42', 1.2);
  const tc = P(cx, cy, 30 + lv * 2); line(bq, [tc[0], tc[1] - 12], '#c8b48a', 1.4); bucket([tc[0], tc[1] - 12], lv);
  trough2(0.4, 1.45, lv); puddle(0.75, 1.5); if (lv >= 2) mLamp(lv, 1.6, 1.6); mPot(lv, 1.2, 1.5); }
// B: зруб з воротом і дашком
function kB(lv){ const s = LVS[lv], cx = 0.95, cy = 0.95, r = 0.2 * s, h = 28 + lv * 2; contact(0.5, 0.5, 1.0, 1.0);
  if (lv >= 3) mBase(lv, cx - r - 0.12, cy - r - 0.12, (r + 0.12) * 2, (r + 0.12) * 2, 6);
  const z0 = lv >= 3 ? 6 : 0; const pc = lv <= 2 ? '#6a4428' : lv === 3 ? '#8a8070' : lv === 4 ? '#eee8dc' : '#f2ece2';
  const ph = 52 + lv * 4; const posts = [[cx, cy - r - 0.05], [cx, cy + r + 0.05]];
  if (lv <= 3) poleZ(posts[0][0], posts[0][1], h, ph, 0.05, pc); else mPost(lv, posts[0][0], posts[0][1], h, ph);
  // вал з мотузкою і ручкою
  const a = P(cx, cy - r - 0.05, h + ph * 0.55), b = P(cx, cy + r + 0.05, h + ph * 0.55);
  g.save(); g.translate(0, 0); wellRing(cx, cy, r, h, lv, true); g.restore();
  oline(a, b, '#8a6040', 6, 1.3); for (let k = 1; k < 5; k++){ const p = [a[0] + (b[0] - a[0]) * k / 5, a[1] + (b[1] - a[1]) * k / 5]; line([p[0] - 3, p[1] - 3], [p[0] + 3, p[1] + 3], '#c8b48a', 1.4); }
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; line(m, [m[0], m[1] + 26], '#c8b48a', 1.4); bucket([m[0], m[1] + 26], lv);
  if (lv <= 3) poleZ(posts[1][0], posts[1][1], h, ph, 0.05, pc); else mPost(lv, posts[1][0], posts[1][1], h, ph);
  line(b, [b[0] + 8, b[1] + 4], '#3a3c42', 2.4); line([b[0] + 8, b[1] + 4], [b[0] + 8, b[1] + 14], '#3a3c42', 2.4);
  mRoof(lv, cx - r - 0.12, cy - r - 0.14, h + ph, (r + 0.12) * 2, (r + 0.14) * 2, 22 + lv * 2, {ov: 0.05});
  trough2(1.3, 1.45, lv); puddle(1.2, 1.55); if (lv >= 2) mLamp(lv, 0.5, 1.6); if (lv === 5) mLamp(5, 1.6, 0.5); mPot(lv, 0.55, 1.35); }
// C: криниця-альтанка
function kC(lv){ const s = LVS[lv], cx = 0.95, cy = 0.95, R0 = 0.42 * s; contact(0.4, 0.4, 1.2, 1.2);
  const z0 = lv >= 3 ? 8 : 0; if (lv >= 3) mBase(lv, cx - R0 - 0.06, cy - R0 - 0.06, (R0 + 0.06) * 2, (R0 + 0.06) * 2, 8); else box(cx - R0, cy - R0, 0, R0 * 2, R0 * 2, 4, '#7a5232', {t: '#9a6c44', lw: 1.4});
  const pts = [[cx - R0, cy - R0], [cx + R0, cy - R0], [cx - R0, cy + R0], [cx + R0, cy + R0]], ph = 58 + lv * 4;
  for (const p of pts.slice(0, 3)) mPost(lv, p[0], p[1], z0 || 4, ph);
  g.save(); const o = Z; wellRing(cx, cy, 0.2 * s, 24 + lv * 2, lv); g.restore();
  // ворот на поперечці
  const bz = (z0 || 4) + ph - 12; oline(P(cx - R0, cy, bz), P(cx + R0, cy, bz), '#7a5232', 3, 1.2); const m = P(cx, cy, bz); line(m, [m[0], m[1] + 30], '#c8b48a', 1.4); bucket([m[0], m[1] + 30], lv);
  mPost(lv, pts[3][0], pts[3][1], z0 || 4, ph);
  if (lv >= 2) for (const [a, b] of [[pts[2], pts[3]], [pts[1], pts[3]]]) for (let k = 0; k <= 5; k++){ const t = k / 5; poleZ(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, z0 || 4, 14, 0.018, lv === 5 ? GOLD_D : lv === 4 ? '#e8e2d6' : '#6a4428'); }
  const rt = mHip(lv, cx - R0 - 0.02, cy - R0 - 0.02, (z0 || 4) + ph, R0 * 2 + 0.04, R0 * 2 + 0.04, 30 + lv * 4, {ov: 0.1, rows: 6});
  if (lv >= 4){ const t = rt.R0; ell(t[0], t[1] - 6, 5, 6, lv === 5 ? GOLD : '#d8d0c2', 1.4); } if (lv === 5) for (const p of [rt.C, rt.D, rt.B]) hangLamp(p);
  trough2(1.35, 1.6, lv); if (lv >= 2) mLamp(lv, 0.4, 1.7); mPot(lv, 1.75, 1.1); }

function drawWellSheet(ctx){ drawVarSheet(ctx, 'Криниця — 3 варіанти × 5 рівнів', [
  {n: 'A · Журавель', d: 'криниця з жердиною-журавлем і противагою; дерев’яне кільце → кам’яне → мармурове → золото й нефрит', f: [1, 2, 3, 4, 5].map(l => () => kA(l))},
  {n: 'B · Зруб із воротом', d: 'квадратний зруб, вал із мотузкою, двосхилий дашок; дерево → камінь → мармур → нефритовий дах', f: [1, 2, 3, 4, 5].map(l => () => kB(l))},
  {n: 'C · Криниця-альтанка', d: 'кругла криниця під альтанкою на чотирьох стовпах; на 4–5 колони й вигнутий дах', f: [1, 2, 3, 4, 5].map(l => () => kC(l))},
]); }

// --- wcvars.js
// ===== Хата лісоруба: 3 варіанти × 5 рівнів =====
function logPile(x, y, rows, len, col = '#7a5034', ax = 'y'){ for (let r = 0; r < rows; r++) for (let k = 0; k < rows - r; k++) logA(ax, ax === 'y' ? x + k * 0.13 + r * 0.065 : x, ax === 'y' ? y : y + k * 0.13 + r * 0.065, r * 11, len, 6.5, col, {seed: r * 5 + k + 1}); }
function chips(x0, y0, x1, y1, n, sd){ seed(sd); for (let k = 0; k < n; k++){ const p = P(R(x0, x1), R(y0, y1), 0); const a = R(-1, 1); g.save(); g.translate(p[0], p[1]); g.rotate(a); poly([[-7, -2.5], [7, -2.5], [7, 2.5], [-7, 2.5]], '#d8b07a', 1.1); line([-7, 2.5], [7, 2.5], '#7a5034', 1.6); g.restore(); } }
function sapling(x, y, h = 30){ const p = P(x, y, 0); line(p, [p[0], p[1] - h], '#6a4428', 2.2); for (let k = 0; k < 3; k++){ const yy = p[1] - h * 0.45 - k * h * 0.2; poly([[p[0] - 12 + k * 3, yy + 6], [p[0] + 12 - k * 3, yy + 6], [p[0], yy - 10]], shade('#3e7a3a', 1 + k * 0.08), 1.2); } }
function sawBuck(x, y){ for (const dy of [0, 0.18]){ const a = P(x - 0.06, y + dy, 0), b = P(x + 0.06, y + dy, 0), t = P(x, y + dy, 22); line(a, [t[0] + 4, t[1] - 4], '#6a4428', 3); line(b, [t[0] - 4, t[1] - 4], '#6a4428', 3); } logA('y', x, y - 0.1, 16, 0.4, 6, '#8a5a34', {seed: 4}); }

// A: хата з колодами й пеньком
function lA(lv){ const s = LVS[lv], x = 0.25, y = 0.25, w = 0.85 * s, d = 0.65 * s, H = 50 + lv * 4; contact(0.2, 0.25, 1.65, 1.5);
  if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#7a5232'); eaveShadow(wl.mL); eaveShadow(wl.mR); baseGrime(wl.mL); mDoor(lv, wl.mL, 0.58, 0.85, 0.72); mWin(lv, wl.mR, 0.3, 0.42, 0.62, 0.74); if (lv >= 2) mWin(lv, wl.mL, 0.15, 0.42, 0.4, 0.74);
  mRoof(lv, x, y, z0 + H, w, d, 32 + lv * 2); chimney(x + 0.15, y + 0.1, z0 + H + 18, 34, lv >= 4 ? '#d8d0c2' : '#7a7064');
  if (lv >= 4){ for (const yy of [y + 0.05, y + d - 0.05]) mPost(lv, x + w + 0.26, yy, 0, z0 + H - 6); const r = [P(x + w, y - 0.02, z0 + H - 2), P(x + w + 0.3, y - 0.02, z0 + H - 10), P(x + w + 0.3, y + d + 0.02, z0 + H - 10), P(x + w, y + d + 0.02, z0 + H - 2)]; poly(r, lv === 5 ? JADE : '#5a6a7a', 2); if (lv === 5) line(r[1], r[2], GOLD, 2.2); }
  logPile(x + w + 0.03, y + 0.05, lv >= 3 ? 4 : 3, 0.62);
  stump(1.45, 1.35, 0.12, 18); axeIn(1.43, 1.33, 18); chips(1.1, 1.2, 1.8, 1.75, 4 + lv, 2);
  if (lv >= 2) sawBuck(0.6, 1.3); if (lv >= 3) { const wp = box(0.25, 1.55, 0, 0.5, 0.2, 4, lv === 3 ? '#9a9080' : '#e2dacc', {lw: 1.2}); for (let k = 0; k < 3; k++) logA('x', 0.27, 1.58 + k * 0.05, 4 + k * 0.5, 0.45, 4, '#a87a48', {seed: 20 + k}); }
  if (lv >= 2) mLamp(lv, 1.9, 0.9); if (lv === 5) mLamp(5, 0.15, 1.85); }
// B: лісопильня з пилорамою
function lB(lv){ const s = LVS[lv]; contact(0.15, 0.2, 1.7, 1.5);
  const x = 0.2, y = 0.25, w = 0.6 * s, d = 0.6 * s, H = 46 + lv * 4;
  if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#7a5232'); eaveShadow(wl.mL); mDoor(lv, wl.mR, 0.3, 0.7, 0.72); mWin(lv, wl.mL, 0.35, 0.42, 0.65, 0.74);
  mRoof(lv, x, y, z0 + H, w, d, 28 + lv * 2);
  // навіс над пилорамою
  const sx = x + w + 0.08, sy = 0.3, sw = 0.95, sd = 0.75, ph = 50 + lv * 4;
  for (const [px, py] of [[sx + sw, sy]]) mPost(lv, px, py, 0, ph);
  // пилорама: рама з пилкою і колода на рейках
  box(sx + 0.05, sy + 0.3, 0, sw - 0.1, 0.06, 4, '#5a3a22', {lw: 1.2}); box(sx + 0.05, sy + 0.45, 0, sw - 0.1, 0.06, 4, '#5a3a22', {lw: 1.2});
  logA('x', sx + 0.08, sy + 0.32, 4, sw * 0.55, 8, '#8a5a34', {seed: 9}); box(sx + sw * 0.58, sy + 0.33, 4, sw * 0.35, 0.14, 8, '#d8b07a', {lw: 1.4}); // розпиляні дошки
  const fx = sx + sw * 0.55; for (const dy of [0.25, 0.55]) poleZ(fx, sy + dy, 0, 46, 0.04, lv <= 2 ? '#6a4428' : '#4a4a52'); oline(P(fx, sy + 0.25, 46), P(fx, sy + 0.55, 46), lv <= 2 ? '#6a4428' : '#4a4a52', 3, 1.2); line(P(fx, sy + 0.38, 8), P(fx, sy + 0.38, 42), '#c0c4cc', 2.2);
  for (const [px, py] of [[sx, sy + sd], [sx + sw, sy + sd]]) mPost(lv, px, py, 0, ph);
  const rr = [P(sx - 0.05, sy - 0.05, ph + 8), P(sx + sw + 0.05, sy - 0.05, ph + 8), P(sx + sw + 0.05, sy + sd + 0.08, ph - 6), P(sx - 0.05, sy + sd + 0.08, ph - 6)]; poly([rr[3], rr[2], [rr[2][0], rr[2][1] + 5], [rr[3][0], rr[3][1] + 5]], '#3a2212', 1.6);
  poly(rr, ['', '#8a6a5a', '#7a5a3c', '#7a3a2a', '#5a6a7a', JADE][lv], 2.2); planks(fmap(rr[0], rr[1], rr[3]), 7, 'rgba(30,15,5,.35)', 1.3, 'h'); if (lv === 5) line(rr[3], rr[2], GOLD, 2.4);
  logPile(0.3, 1.2, lv >= 3 ? 4 : 3, 0.55, '#7a5034'); chips(1.0, 1.25, 1.8, 1.8, 4 + lv, 6);
  if (lv >= 2) { const b = box(1.3, 1.35, 0, 0.45, 0.25, 8, '#6a4428', {lw: 1.2}); for (let k = 0; k < 3; k++) box(1.32, 1.37 + k * 0.07, 8 + k * 2, 0.4, 0.06, 2, '#d8b07a', {lw: 1}); }
  if (lv >= 2) mLamp(lv, 1.9, 1.7); }
// C: табір лісорубів з розсадником
function lC(lv){ const s = LVS[lv]; contact(0.15, 0.15, 1.7, 1.7);
  // розсадник ззаду
  for (let i = 0; i < 3 + lv; i++) for (let j = 0; j < 2; j++) sapling(1.0 + i * 0.13, 0.2 + j * 0.16, 22 + lv * 2);
  if (lv >= 3) mFence(lv, [0.95, 0.55], [1.85, 0.55], 14);
  // хатка
  const x = 0.2, y = 0.2, w = 0.6 * s, d = 0.7 * s, H = 44 + lv * 4; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#7a5232'); eaveShadow(wl.mL); eaveShadow(wl.mR); mDoor(lv, wl.mR, 0.35, 0.65, 0.72); mWin(lv, wl.mL, 0.3, 0.42, 0.65, 0.74);
  mHip(lv, x, y, z0 + H, w, d, 30 + lv * 3, {ov: 0.1, rows: 6});
  // навіс-дровник із колодами
  const sx = 1.0, sy = 0.75, sw = 0.8, sd = 0.45, ph = 40 + lv * 3;
  mPost(lv, sx, sy, 0, ph + 6); mPost(lv, sx + sw, sy, 0, ph + 6);
  logPile(sx + 0.05, sy + 0.04, 3, 0.4); logA('x', sx + 0.05, sy + 0.25, 0, sw - 0.1, 7, '#7a5034', {seed: 31}); logA('x', sx + 0.05, sy + 0.35, 0, sw - 0.1, 7, '#8a5a34', {seed: 32});
  mPost(lv, sx, sy + sd, 0, ph); mPost(lv, sx + sw, sy + sd, 0, ph);
  const rr = [P(sx - 0.04, sy - 0.04, ph + 10), P(sx + sw + 0.04, sy - 0.04, ph + 10), P(sx + sw + 0.04, sy + sd + 0.06, ph - 2), P(sx - 0.04, sy + sd + 0.06, ph - 2)]; poly([rr[3], rr[2], [rr[2][0], rr[2][1] + 5], [rr[3][0], rr[3][1] + 5]], '#3a2212', 1.6); poly(rr, ['', '#8a6a5a', '#7a5a3c', '#6a6a70', '#5a6a7a', JADE][lv], 2.2); planks(fmap(rr[0], rr[1], rr[3]), 6, 'rgba(30,15,5,.35)', 1.3, 'h'); if (lv === 5) line(rr[3], rr[2], GOLD, 2.4);
  // сани з колодою
  const sl = [P(0.35, 1.35, 0), P(0.95, 1.35, 0)]; for (const dy of [0, 0.22]){ const a = P(0.35, 1.3 + dy, 0), b = P(0.95, 1.3 + dy, 0); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.quadraticCurveTo(b[0] + 12, b[1] - 2, b[0] + 10, b[1] - 12); g.lineWidth = 4; g.strokeStyle = OL; g.stroke(); g.lineWidth = 2.2; g.strokeStyle = '#8a6040'; g.stroke(); }
  logA('x', 0.38, 1.3, 6, 0.55, 9, '#7a5034', {seed: 44});
  stump(1.4, 1.5, 0.11, 16); axeIn(1.38, 1.48, 16); chips(1.1, 1.3, 1.85, 1.85, 3 + lv, 8);
  if (lv >= 2) mLamp(lv, 0.15, 1.85); if (lv === 5) mLamp(5, 1.9, 1.85); }

function drawWcSheet(ctx){ drawVarSheet(ctx, 'Хата лісоруба — 3 варіанти × 5 рівнів', [
  {n: 'A · Хата з колодами', d: 'хата, штабель колод, пеньок із сокирою; з 2-го козли для пиляння, на 4–5 навіс на колонах', f: [1, 2, 3, 4, 5].map(l => () => lA(l))},
  {n: 'B · Лісопильня', d: 'хатка + навіс із пилорамою, колода на рейках і стос дощок; дах навісу дерево → черепиця → нефрит', f: [1, 2, 3, 4, 5].map(l => () => lB(l))},
  {n: 'C · Табір із розсадником', d: 'хатка, дровник під навісом, сани з колодою й розсадник ялинок, що росте з рівнем', f: [1, 2, 3, 4, 5].map(l => () => lC(l))},
]); }

// --- shedvars.js
// ===== Дровітня: 3 варіанти × 5 рівнів =====
function woodStackBox(x, y, z, w, d, h, face = 'L'){ // штабель колотих дров: торці на передній грані
  const b = box(x, y, z, w, d, h, '#8a5a34', {t: '#a8784a', lw: 1.6}); const m = face === 'L' ? b.mL : b.mR; const len = face === 'L' ? w : d;
  g.save(); path(quadUV(m, 0, 0, 1, 1)); g.clip(); poly(quadUV(m, 0, 0, 1, 1), '#5a3a22', 0); seed(Math.floor(x * 91 + y * 37 + z));
  const rows = Math.max(2, Math.round(h / 7)), cols = Math.max(3, Math.round(len * 22));
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++){ const p = m((c + 0.5 + (r % 2) * 0.5) / cols, (r + 0.5) / rows); const rr = R(2.8, 3.8); poly([[p[0] - rr, p[1] + rr * 0.3], [p[0], p[1] - rr], [p[0] + rr, p[1] + rr * 0.2], [p[0] + rr * 0.2, p[1] + rr]], pick(['#d8ae76', '#c89a62', '#e0b880']), 0.9); ell(p[0], p[1], 0.8, 0.8, '#8a5a32'); }
  g.restore(); path(quadUV(m, 0, 0, 1, 1)); stroke(1.6); const o = face === 'L' ? b.mR : b.mL; planks(o, Math.max(2, Math.round(h / 7)), 'rgba(40,20,8,.55)', 1, 'h'); return b; }
function shedRoof(lv, x, y, z1, w, d, z2){ const rr = [P(x - 0.04, y - 0.04, z1), P(x + w + 0.04, y - 0.04, z1), P(x + w + 0.04, y + d + 0.06, z2), P(x - 0.04, y + d + 0.06, z2)]; poly([rr[3], rr[2], [rr[2][0], rr[2][1] + 5], [rr[3][0], rr[3][1] + 5]], '#3a2212', 1.6); poly([rr[1], rr[2], [rr[2][0], rr[2][1] + 5], [rr[1][0], rr[1][1] + 5]], '#2a1a10', 1.6); poly(rr, ['', '#8a6a5a', '#7a5a3c', '#7a3a2a', '#5a6a7a', JADE][lv], 2.2); const fm = fmap(rr[0], rr[1], rr[3]); if (lv === 1) for (let k = 1; k < 8; k++) line(fm(k / 8, 0), fm(k / 8, 1), 'rgba(40,20,10,.35)', 1.4); else for (let k = 1; k < 6; k++) line(fm(0, k / 6), fm(1, k / 6), 'rgba(30,15,5,.35)', 1.3); if (lv === 5) line(rr[3], rr[2], GOLD, 2.4); return rr; }

// A: навіс-дровітня з колодою для колення
function dA(lv){ const s = LVS[lv], x = 0.3, y = 0.3, w = 1.1 * s, d = 0.5 * s, ph = 46 + lv * 4; contact(0.25, 0.25, 1.5, 1.4);
  if (lv >= 3) mBase(lv, x - 0.03, y - 0.03, w + 0.06, d + 0.06, 6); const z0 = lv >= 3 ? 6 : 0;
  // задня стінка
  const bw = mWalls(lv, x, y, z0, w, 0.06, ph + 8, '#7a5232'); mPost(lv, x + w, y, z0, ph + 8);
  woodStackBox(x + 0.06, y + 0.08, z0, w - 0.12, d - 0.14, ph - 6);
  mPost(lv, x, y + d, z0, ph); mPost(lv, x + w, y + d, z0, ph); if (lv >= 2) mPost(lv, x + w / 2, y + d, z0, ph);
  shedRoof(lv, x, y, z0 + ph + 12, w, d, z0 + ph);
  logPile(0.35, 1.1, 3, 0.5); stump(1.4, 1.35, 0.12, 18); axeIn(1.38, 1.33, 18); chips(1.0, 1.15, 1.85, 1.8, 6 + lv, 3);
  if (lv >= 2) woodStackBox(1.55, 0.95, 0, 0.3, 0.2, 20 + lv * 3, 'L');
  if (lv >= 2) mLamp(lv, 1.9, 0.5); if (lv === 5) mLamp(5, 0.15, 1.85); }
// B: круглі стоги дров
function holz(cx, cy, r, h, lv){ const c = P(cx, cy, 0), rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2; if (lv >= 3){ ell(c[0], c[1] + 2, rx + 6, ry + 3, lv === 3 ? '#9a9080' : '#e2dacc', 1.6); if (lv === 5){ g.beginPath(); g.ellipse(c[0], c[1] + 2, rx + 6, ry + 3, 0, 0, 6.283); g.strokeStyle = GOLD; g.lineWidth = 2; g.stroke(); } }
  g.beginPath(); g.ellipse(c[0], c[1], rx, ry, 0, 0, Math.PI); g.lineTo(c[0] - rx, c[1] - h); g.ellipse(c[0], c[1] - h, rx, ry, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = '#5a3a22'; g.fill(); g.save(); g.clip(); seed(Math.floor(cx * 77 + cy * 31));
  const rows = Math.round(h / 6.5); for (let r2 = 0; r2 < rows; r2++) for (let k = -8; k <= 8; k++){ const t = (k + (r2 % 2) * 0.5) / 8.5; if (Math.abs(t) > 1) continue; const p = [c[0] + rx * t, c[1] + ry * Math.sqrt(1 - t * t) - (r2 + 0.5) * h / rows]; const rr = 3.2 * Math.sqrt(1 - t * t) + 1; ell(p[0], p[1], rr, 3, pick(['#d8ae76', '#c89a62', '#e0b880']), 0.8); } g.restore(); stroke(1.8);
  const top = [c[0], c[1] - h]; const rf = lv === 5 ? JADE : lv === 4 ? '#5a6a7a' : '#8a6a3a'; g.beginPath(); g.ellipse(top[0], top[1], rx + 3, ry + 2, 0, 0, Math.PI); g.lineTo(top[0], top[1] - h * 0.45); g.closePath(); g.fillStyle = rf; g.fill(); stroke(1.8); if (lv <= 2) for (let k = -3; k <= 3; k++) line([top[0] + rx * k / 3.5, top[1] + ry * Math.sqrt(1 - (k / 3.5) ** 2)], [top[0], top[1] - h * 0.45], 'rgba(40,20,8,.45)', 1.1); }
function dB(lv){ const s = LVS[lv]; contact(0.2, 0.2, 1.6, 1.6);
  const x = 0.25, y = 0.25, w = 0.6 * s, d = 0.55 * s, H = 40 + lv * 4; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 6); const z0 = lv >= 3 ? 6 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#7a5232'); eaveShadow(wl.mL); mDoor(lv, wl.mR, 0.3, 0.7, 0.72); mWin(lv, wl.mL, 0.35, 0.42, 0.65, 0.74); mRoof(lv, x, y, z0 + H, w, d, 26 + lv * 2);
  const n = Math.min(4, 1 + Math.ceil(lv / 1.6)); const spots = [[1.35, 0.55], [0.75, 1.25], [1.4, 1.2], [1.05, 1.6]].slice(0, n).sort((a, b) => a[0] + a[1] - b[0] - b[1]);
  for (const [hx, hy] of spots) holz(hx, hy, 0.2 + lv * 0.01, 34 + lv * 4, lv);
  stump(0.45, 1.6, 0.1, 15); axeIn(0.43, 1.58, 15); chips(0.25, 1.4, 0.9, 1.85, 5, 5);
  if (lv >= 2) mLamp(lv, 1.9, 0.25); if (lv === 5) mLamp(5, 1.9, 1.9); }
// C: дровітня з візком і колуном на важелі
function dC(lv){ const s = LVS[lv]; contact(0.2, 0.2, 1.6, 1.6);
  const x = 0.25, y = 0.25, w = 0.9 * s, d = 0.7 * s, H = 44 + lv * 4; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 6); const z0 = lv >= 3 ? 6 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#7a5232'); eaveShadow(wl.mL); eaveShadow(wl.mR);
  // широкий проріз-ворота з дровами всередині
  poly(quadUV(wl.mL, 0.2, 0, 0.8, 0.8), '#2a1a10', 1.8); woodStackBox(x + w * 0.22, y + d - 0.3, z0, w * 0.56, 0.26, H * 0.62);
  mWin(lv, wl.mR, 0.35, 0.45, 0.65, 0.75, false); mRoof(lv, x, y, z0 + H, w, d, 30 + lv * 2, {gableWin: lv >= 3});
  // колун на важелі
  const bx = 1.4, by = 0.55; box(bx - 0.06, by - 0.06, 0, 0.5, 0.12, 6, lv <= 2 ? '#6a4428' : '#4a4a52', {lw: 1.4}); poleZ(bx, by, 6, 40, 0.05, lv <= 2 ? '#6a4428' : '#4a4a52'); const piv = P(bx, by, 46), tip = P(bx + 0.45, by, 30); oline(piv, tip, '#8a6040', 3, 1.2); const k = P(bx + 0.3, by, 34); poly([[k[0] - 5, k[1] - 2], [k[0] + 5, k[1] - 2], [k[0], k[1] + 10]], '#8a8e96', 1.2); stump(bx + 0.3, by, 0.07, 10);
  // візок із дровами
  const cx = 1.25, cy = 1.25; box(cx, cy, 10, 0.45, 0.28, 14, '#7a5232', {t: '#5a3a22', lw: 1.5}); woodStackBox(cx + 0.02, cy + 0.02, 24, 0.41, 0.24, 10); for (const dx of [0.1, 0.35]){ const p = P(cx + dx, cy + 0.28, 8); ell(p[0], p[1], 7, 8, '#5a3a22', 1.4); ell(p[0], p[1], 2, 2, '#3a3c42'); } line(P(cx + 0.45, cy + 0.14, 18), P(cx + 0.75, cy + 0.14, 6), '#6a4428', 3);
  logPile(0.35, 1.25, 3, 0.45); chips(0.9, 1.0, 1.85, 1.85, 5 + lv, 9);
  if (lv >= 4) for (const yy of [y + 0.05, y + d - 0.05]) mPost(lv, x + w + 0.1, yy, 0, z0 + H - 4);
  if (lv >= 2) mLamp(lv, 0.15, 1.85); if (lv === 5) mLamp(5, 1.9, 1.9); }

function drawShedSheet(ctx){ drawVarSheet(ctx, 'Дровітня — 3 варіанти × 5 рівнів', [
  {n: 'A · Навіс-дровітня', d: 'односхилий навіс, повний колотих дров, колода й пеньок із сокирою; навіс дерево → камінь → мармур → нефрит', f: [1, 2, 3, 4, 5].map(l => () => dA(l))},
  {n: 'B · Круглі стоги', d: 'хатка й круглі стоги дров під дашками; стогів більшає, з 3-го рівня вони на кам’яних, потім мармурових колах', f: [1, 2, 3, 4, 5].map(l => () => dB(l))},
  {n: 'C · Дровітня з колуном', d: 'сарай із широкими воротами, колун на важелі й візок дров', f: [1, 2, 3, 4, 5].map(l => () => dC(l))},
]); }

// --- carpvars.js
// ===== Теслярня: 3 варіанти × 5 рівнів =====
function beam(x, y, z, len, s = 0.07, col = '#c8955a', ax = 'x'){ const b = box(x, y, z, ax === 'x' ? len : s, ax === 'x' ? s : len, s * 110, col, {t: shade(col, 1.12), lw: 1.4}); const end = ax === 'x' ? b.mR : b.mL; poly(quadUV(end, 0, 0, 1, 1), '#e0b880', 1.2); ell(...end(0.5, 0.5), 1.4, 1.4, '#a87a48'); const side = ax === 'x' ? b.mL : b.mR; line(side(0, 0.4), side(1, 0.45), shade(col, 0.8), 1); return b; }
function beamStack(x, y, rows, cols, len, ax = 'x'){ for (let r = 0; r < rows; r++){ if (r) for (const t of [0.1, 0.85]) box(ax === 'x' ? x + len * t : x, ax === 'x' ? y : y + len * t, r * 9 - 1.5, ax === 'x' ? 0.03 : cols * 0.08, ax === 'x' ? cols * 0.08 : 0.03, 1.5, '#5a3a22', {lw: 0.8}); for (let c = 0; c < cols; c++) beam(ax === 'x' ? x : x + c * 0.08, ax === 'x' ? y + c * 0.08 : y, r * 9, len, 0.07, pick(['#c8955a', '#b8854a', '#d0a066']), ax); } }
function bench2(x, y, lv){ const c = lv <= 2 ? '#7a5232' : lv === 3 ? '#6a4428' : '#8a6040'; for (const [dx, dy] of [[0.02, 0.02], [0.48, 0.02], [0.02, 0.2], [0.48, 0.2]]) box(x + dx, y + dy, 0, 0.04, 0.04, 20, '#5a3a22', {lw: 1}); const t = box(x, y, 20, 0.54, 0.26, 5, c, {t: shade(c, 1.25), lw: 1.5}); beam(x + 0.05, y + 0.08, 25, 0.42, 0.06); const p = P(x + 0.3, y + 0.12, 32); poly([[p[0] - 8, p[1] - 3], [p[0] + 8, p[1] - 6], [p[0] + 8, p[1] - 1], [p[0] - 8, p[1] + 2]], '#8a5a34', 1); line([p[0], p[1] - 5], [p[0] + 3, p[1] - 11], '#5a3a22', 2.4); chips(x - 0.05, y + 0.28, x + 0.6, y + 0.5, 4, 77); }
// A: майстерня + верстак під навісом
function tA(lv){ const s = LVS[lv], x = 0.25, y = 0.25, w = 0.75 * s, d = 0.7 * s, H = 48 + lv * 4; contact(0.2, 0.2, 1.65, 1.6);
  if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#8a6442'); eaveShadow(wl.mL); eaveShadow(wl.mR); baseGrime(wl.mL); mDoor(lv, wl.mL, 0.6, 0.86, 0.72); mWin(lv, wl.mL, 0.15, 0.42, 0.42, 0.74); mWin(lv, wl.mR, 0.35, 0.42, 0.65, 0.74);
  mRoof(lv, x, y, z0 + H, w, d, 30 + lv * 2); const sg = P(x + w * 0.5, y + d + 0.06, z0 + H - 6); poly([[sg[0] - 16, sg[1] - 6], [sg[0] + 16, sg[1] - 6], [sg[0] + 16, sg[1] + 6], [sg[0] - 16, sg[1] + 6]], lv === 5 ? JADE : '#6a4428', 1.2); line([sg[0] - 8, sg[1]], [sg[0] + 8, sg[1]], lv === 5 ? GOLD : '#e0b880', 2.4);
  // навіс справа
  const sx = x + w + 0.05, sy = y + 0.05, sw = 0.75, sd = 0.75, ph = 44 + lv * 3;
  mPost(lv, sx + sw, sy, 0, ph);
  bench2(sx + 0.1, sy + 0.2, lv); beamStack(sx + 0.05, sy + sd - 0.25, lv >= 3 ? 3 : 2, 3, 0.6);
  mPost(lv, sx + sw, sy + sd, 0, ph); shedRoof(lv, sx - 0.05, sy, z0 + H - 4, sw + 0.05, sd, ph);
  logPile(0.3, 1.3, 3, 0.5); if (lv >= 2) beamStack(1.15, 1.45, 2, 4, 0.6);
  if (lv >= 2) mLamp(lv, 1.9, 1.85); if (lv === 5) mLamp(5, 0.15, 1.85); }
// B: сарай і сушарка брусів
function tB(lv){ const s = LVS[lv], x = 0.2, y = 0.25, w = 0.9 * s, d = 0.75 * s, H = 50 + lv * 4; contact(0.2, 0.2, 1.65, 1.6);
  if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#8a6442'); eaveShadow(wl.mL); eaveShadow(wl.mR); barnDoor(wl.mL, 0.3, 0.7, 0.75, lv === 5 ? JADE_D : '#6a3a22'); mWin(lv, wl.mR, 0.3, 0.45, 0.7, 0.75);
  mRoof(lv, x, y, z0 + H, w, d, 34 + lv * 2, {gableWin: lv >= 3}); hoist(x + w + 0.02, y + d * 0.5, z0 + H + 18);
  // сушарка: стійки з полицями брусів
  const rx = 1.3, ry = 0.3, rl = 0.95; for (const [px, py] of [[rx, ry]]) mPost(lv, px, py, 0, 56);
  for (let k = 0; k < 3; k++){ const z = 6 + k * 18; box(rx - 0.04, ry, z - 2, 0.08, rl, 2, '#5a3a22', {lw: 0.8}); for (let c = 0; c < 2 + (lv >= 3 ? 1 : 0); c++) beam(rx - 0.12 + c * 0.09, ry + 0.03, z, rl - 0.06, 0.07, pick(['#c8955a', '#b8854a', '#d0a066']), 'y'); }
  mPost(lv, rx, ry + rl, 0, 56); const rr = [P(rx - 0.22, ry - 0.05, 64), P(rx + 0.12, ry - 0.05, 58), P(rx + 0.12, ry + rl + 0.05, 58), P(rx - 0.22, ry + rl + 0.05, 64)]; poly(rr, ['', '#8a6a5a', '#7a5a3c', '#7a3a2a', '#5a6a7a', JADE][lv], 2); if (lv === 5) line(rr[1], rr[2], GOLD, 2.2);
  logPile(0.3, 1.3, 3, 0.55); bench2(0.95, 1.4, lv);
  if (lv >= 2) mLamp(lv, 1.9, 1.85); if (lv === 5) mLamp(5, 0.15, 1.85); }
// C: майстерня з козловим краном
function tC(lv){ const s = LVS[lv], x = 0.2, y = 0.2, w = 0.7 * s, d = 0.7 * s, H = 46 + lv * 4; contact(0.2, 0.2, 1.65, 1.65);
  if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#8a6442'); eaveShadow(wl.mL); mDoor(lv, wl.mR, 0.3, 0.7, 0.72); mWin(lv, wl.mL, 0.3, 0.42, 0.7, 0.74);
  mHip(lv, x, y, z0 + H, w, d, 32 + lv * 3, {ov: 0.1, rows: 6});
  // козловий кран над колодою
  const gx0 = 1.05, gx1 = 1.75, gy = 0.95, gh = 80 + lv * 5, col = lv <= 2 ? '#6a4428' : lv === 3 ? '#4a4a52' : lv === 4 ? '#e8e2d6' : '#f2ece2';
  for (const gx of [gx0]) for (const dy of [-0.2]) oline(P(gx, gy + dy, 0), P(gx, gy, gh), col, 3.4, 1.2);
  oline(P(gx1, gy - 0.2, 0), P(gx1, gy, gh), col, 3.4, 1.2);
  logA('x', 1.15, gy - 0.05, 22, 0.5, 8, '#7a5034', {seed: 5}); const hk = P(1.4, gy, 40); line(P(1.4, gy, gh), hk, '#c8b48a', 1.6); for (const dx of [-0.15, 0.15]) line(hk, P(1.4 + dx, gy, 38), '#c8b48a', 1.4);
  beamStack(1.1, gy + 0.2, lv >= 3 ? 2 : 1, 4, 0.55);
  oline(P(gx0, gy, gh), P(gx1, gy, gh), col, 4, 1.4); if (lv === 5) line(P(gx0, gy, gh + 3), P(gx1, gy, gh + 3), GOLD, 2);
  for (const gx of [gx0, gx1]) oline(P(gx, gy + 0.2, 0), P(gx, gy, gh), col, 3.4, 1.2);
  logPile(0.3, 1.25, 3, 0.5); bench2(0.35, 1.6, lv);
  if (lv >= 2) mLamp(lv, 1.9, 1.85); if (lv === 5) mLamp(5, 0.15, 1.1); }

function drawCarpSheet(ctx){ drawVarSheet(ctx, 'Теслярня — 3 варіанти × 5 рівнів', [
  {n: 'A · Майстерня з навісом', d: 'хата з вивіскою і навіс із верстаком та стосами брусів', f: [1, 2, 3, 4, 5].map(l => () => tA(l))},
  {n: 'B · Сарай і сушарка', d: 'сарай із брамою й блоком, поруч стелаж-сушарка з брусами під дашком', f: [1, 2, 3, 4, 5].map(l => () => tB(l))},
  {n: 'C · Майстерня з краном', d: 'хатка з вальмовим дахом і козловий кран, що піднімає колоду; кран дерево → залізо → білий → золото', f: [1, 2, 3, 4, 5].map(l => () => tC(l))},
]); }

// --- cellvars.js
// ===== Погріб: 3 варіанти × 5 рівнів =====
function mound(cx, cy, r, h, grassy = true){ const c = P(cx, cy, 0), rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2;
  g.beginPath(); g.ellipse(c[0], c[1], rx, ry, 0, 0, Math.PI); g.bezierCurveTo(c[0] - rx, c[1] - h * 0.9, c[0] - rx * 0.3, c[1] - h * 1.05, c[0], c[1] - h); g.bezierCurveTo(c[0] + rx * 0.35, c[1] - h * 1.05, c[0] + rx, c[1] - h * 0.85, c[0] + rx, c[1]);
  const gr = g.createLinearGradient(c[0] - rx, c[1] - h, c[0] + rx, c[1]); gr.addColorStop(0, grassy ? '#8aa04a' : '#b08a5a'); gr.addColorStop(0.5, grassy ? '#6a8a3a' : '#8a6a44'); gr.addColorStop(1, grassy ? '#4a6a2a' : '#6a4e32'); g.fillStyle = gr; g.fill(); stroke(2.2);
  g.save(); g.clip(); seed(Math.floor(cx * 50)); for (let k = 0; k < 30; k++){ const p = [c[0] + R(-rx, rx), c[1] - R(0, h)]; if (grassy) line(p, [p[0] + R(-2, 2), p[1] - R(4, 8)], pick(['#9ab858', '#5a7a32', '#7a9a44']), 1.4); else ell(p[0], p[1], R(2, 4), R(1.5, 3), pick(['#9a7a50', '#7a5a3a']), 0); } g.restore(); return {c, rx, ry}; }
function vent(x, y, z, lv){ poleZ(x, y, z, 14, 0.05, lv <= 2 ? '#6a4428' : lv === 3 ? '#8a8070' : '#e8e2d6'); const p = P(x, y, z + 14); poly([[p[0] - 7, p[1] + 2], [p[0], p[1] - 6], [p[0] + 7, p[1] + 2]], lv === 5 ? JADE : lv === 4 ? '#5a6a7a' : '#6a5a4a', 1.2); }
function crates2(x, y){ crate(x, y, 0, 0.13, '#9a6a3c'); crate(x + 0.15, y + 0.03, 0, 0.12, '#a87a48'); sackAt(x + 0.05, y + 0.22, 0); }
// A: земляний погріб з порталом
function pA(lv){ const s = LVS[lv]; contact(0.3, 0.3, 1.4, 1.4); const cx = 1.0, cy = 0.8, r = 0.62 * s, h = 64 + lv * 6;
  mound(cx, cy, r, h); vent(cx - 0.1, cy - 0.15, h * 0.9, lv); if (lv >= 3) vent(cx + 0.2, cy - 0.25, h * 0.8, lv);
  // портал на +y
  const px = cx - 0.22, py = cy + r * 0.5, pw = 0.44, pd = 0.3, ph = 34 + lv * 3;
  if (lv <= 2){ const b = box(px, py, 0, pw, pd, ph, '#7a5232', {lw: 1.8}); woodPlanks(b.mL, 4, '#8a6040', 3); path(quadUV(b.mL, 0, 0, 1, 1)); stroke(1.8); doorOn(b.mL, 0.25, 0.75, 0.82, '#4a2e1a'); roofX(px - 0.02, py, ph, pw + 0.04, pd, 16, lv === 1 ? '#7a6a52' : '#8a4a2a', {wall: '#7a5232', ov: 0.03}); }
  else { const b = lv === 3 ? stoneWalls(px, py, 0, pw, pd, ph, '#a39a8c', {ashlar: true}) : marbleWalls(px, py, 0, pw, pd, ph, lv === 5 ? '#f2ece2' : '#eee8dc', lv === 5 ? {trim: GOLD} : {}); archWin(b.mL, 0.25, 0.02, 0.75, 0.55, lv === 5 ? GOLD : lv === 4 ? '#c9c0b0' : '#7a6a58', false); poly(quadUV(b.mL, 0.27, 0.02, 0.73, 0.55), lv === 5 ? JADE_D : '#5a2e1a', 1.2); planks(fmap(b.mL(0.27, 0.02), b.mL(0.73, 0.02), b.mL(0.27, 0.55)), 3, 'rgba(0,0,0,.3)', 1, 'v');
    if (lv >= 4){ for (const xx of [px + 0.04, px + pw - 0.04]) column(xx, py + pd + 0.06, 0, ph, lv === 5 ? '#f4efe6' : '#f2ece0', lv === 5 ? GOLD : '#d8d0c2'); }
    mRoof(lv, px - 0.04, py, ph, pw + 0.08, pd + 0.1, 18 + lv * 2, {ov: 0.03}); }
  stepsY(px + 0.08, py + pd + (lv >= 4 ? 0.1 : 0), pw - 0.16, 2, 6, lv <= 2 ? '#7a5232' : lv === 3 ? '#9a9080' : '#e2dacc');
  crates2(1.45, 1.35); if (lv >= 2) barrel(0.5, 1.5, 0); if (lv >= 2) mLamp(lv, px - 0.1, py + pd + 0.2); if (lv === 5) mLamp(5, px + pw + 0.12, py + pd + 0.2); }
// B: хатка над льохом зі сходами вниз
function pB(lv){ const s = LVS[lv], x = 0.35, y = 0.3, w = 0.75 * s, d = 0.65 * s, H = 40 + lv * 4; contact(0.3, 0.3, 1.4, 1.4);
  if (lv >= 3) mBase(lv, x - 0.03, y - 0.03, w + 0.06, d + 0.06, 10); else box(x - 0.03, y - 0.03, 0, w + 0.06, d + 0.06, 6, '#8a8070', {lw: 1.6}); const z0 = lv >= 3 ? 10 : 6;
  const wl = mWalls(lv, x, y, z0, w, d, H, '#7a5232'); eaveShadow(wl.mL); eaveShadow(wl.mR); mWin(lv, wl.mL, 0.15, 0.4, 0.38, 0.72, false); mDoor(lv, wl.mL, 0.55, 0.82, 0.74);
  mRoof(lv, x, y, z0 + H, w, d, 28 + lv * 2);
  // люк і сходи вниз праворуч
  const hx = x + w + 0.08, hy = y + 0.1, hw = 0.34, hd = 0.4; const fr = lv <= 2 ? '#6a4428' : lv === 3 ? '#8a8070' : '#e2dacc';
  poly([P(hx, hy, 0), P(hx + hw, hy, 0), P(hx + hw, hy + hd, 0), P(hx, hy + hd, 0)], '#1a100a', 1.8); for (let k = 0; k < 4; k++) poly([P(hx + 0.02, hy + 0.05 + k * 0.08, -2 - k * 4), P(hx + hw - 0.02, hy + 0.05 + k * 0.08, -2 - k * 4), P(hx + hw - 0.02, hy + 0.12 + k * 0.08, -2 - k * 4), P(hx + 0.02, hy + 0.12 + k * 0.08, -2 - k * 4)], shade(fr, 0.7 - k * 0.1), 0.8);
  box(hx - 0.03, hy - 0.03, 0, hw + 0.06, 0.03, 6, fr, {lw: 1.2}); box(hx - 0.03, hy, 0, 0.03, hd, 6, fr, {lw: 1.2}); box(hx + hw, hy, 0, 0.03, hd, 6, fr, {lw: 1.2}); box(hx - 0.03, hy + hd, 0, hw + 0.06, 0.03, 6, fr, {lw: 1.2});
  const lid = [P(hx, hy, 6), P(hx + hw, hy, 6), P(hx + hw, hy - 0.02, 40), P(hx, hy - 0.02, 40)]; poly(lid, lv === 5 ? JADE_D : '#7a5232', 1.6); planks(fmap(lid[0], lid[1], lid[3]), 4, 'rgba(0,0,0,.3)', 1, 'v');
  crates2(1.4, 1.35); barrel(0.45, 1.45, 0); if (lv >= 3) barrel(0.62, 1.55, 0); if (lv >= 2) mLamp(lv, 1.9, 0.5); if (lv === 5) mLamp(5, 0.2, 1.85); }
// C: льох у скелі
function rockOut(cx, cy, r, h, lv){ seed(23); const layers = [[1, 0, 0.55], [0.82, 0.55, 1]];
  for (const [k, f0, f1] of layers){ const n = 9, base = [], top = []; for (let i = 0; i < n; i++){ const a = i / n * 6.283, rr = r * k * R(0.82, 1.08); base.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.85]); }
    const sh = 0.86; for (const p of base) top.push([cx + (p[0] - cx) * sh, cy + (p[1] - cy) * sh]);
    const z0 = h * f0, z1 = h * f1;
    for (let i = 0; i < n; i++){ const j = (i + 1) % n; const ex = base[j][0] - base[i][0], ey = base[j][1] - base[i][1]; const nx = ey, ny = -ex; if (nx + ny <= 0) continue; const lit = ny / (Math.abs(nx) + Math.abs(ny) + 1e-6);
      const col = mix('#7a5236', '#c8a274', Math.max(0, Math.min(1, 0.35 + lit * 0.6))); const q = [P(base[i][0], base[i][1], z0), P(base[j][0], base[j][1], z0), P(top[j][0], top[j][1], z1), P(top[i][0], top[i][1], z1)]; poly(q, col, 2);
      const m = fmap(q[0], q[1], q[3]); for (const v of [0.3, 0.62]) line(m(0, v), m(1, v + R(-0.08, 0.08)), 'rgba(70,40,20,.35)', 1.3); if (rnd() < 0.6) line(m(R(0.2, 0.8), 0.1), m(R(0.2, 0.8), 0.8), 'rgba(60,35,20,.4)', 1.2); }
    poly(top.map(p => P(p[0], p[1], z1)), '#d8b484', 2); seed(31 + k * 10); for (let t = 0; t < 4; t++){ const p = P(cx + R(-r, r) * 0.5 * k, cy + R(-r, r) * 0.4 * k, z1); ell(p[0], p[1], R(5, 10), R(2, 4), 'rgba(120,80,40,.35)'); } }
}
function pC(lv){ const s = LVS[lv]; contact(0.25, 0.25, 1.5, 1.4); rockOut(0.95, 0.75, 0.62 * s, 80 + lv * 6, lv);
  // фасад, врізаний у скелю (+y бік)
  const fx = 0.62, fy = 1.1, fw = 0.66 + lv * 0.03, fh = 44 + lv * 5;
  if (lv <= 2){ const b = box(fx, fy, 0, fw, 0.06, fh, '#5a3a22', {lw: 1.8}); poly(quadUV(b.mL, 0.1, 0, 0.9, 0.9), '#2a1a10', 1.4); doorOn(b.mL, 0.3, 0.7, 0.82, '#6a4428'); for (const u of [0.05, 0.95]) oline(b.mL(u, 0), b.mL(u, 1), '#6a4428', 4, 1.2); oline(b.mL(0, 1), b.mL(1, 1), '#6a4428', 4, 1.2); }
  else { const b = lv === 3 ? stoneWalls(fx, fy, 0, fw, 0.1, fh, '#b0a690', {ashlar: true}) : marbleWalls(fx, fy, 0, fw, 0.1, fh, lv === 5 ? '#f2ece2' : '#eee8dc', lv === 5 ? {trim: GOLD} : {}); archWin(b.mL, 0.3, 0.02, 0.7, 0.62, lv === 5 ? GOLD : '#c9c0b0', false); poly(quadUV(b.mL, 0.32, 0.02, 0.68, 0.62), lv === 5 ? JADE_D : '#5a2e1a', 1.2);
    if (lv >= 4) for (const u of [0.08, 0.92]) column(fx + fw * u, fy + 0.14, 0, fh, lv === 5 ? '#f4efe6' : '#f2ece0', lv === 5 ? GOLD : '#d8d0c2');
    const t = [P(fx - 0.03, fy + 0.16, fh), P(fx + fw + 0.03, fy + 0.16, fh), P(fx + fw / 2, fy + 0.16, fh + 22)]; poly(t, lv === 3 ? '#a39a8c' : '#f2ece2', 2); if (lv === 5){ ell(...P(fx + fw / 2, fy + 0.16, fh + 9), 5, 6, JADE_L, 1.2); line(t[0], t[2], GOLD, 2); line(t[2], t[1], GOLD, 2); } }
  vent(1.15, 0.5, 70 + lv * 6, lv);
  crates2(1.45, 1.4); barrel(0.35, 1.5, 0); if (lv >= 2) mLamp(lv, fx - 0.12, fy + 0.35); if (lv === 5) mLamp(5, fx + fw + 0.12, fy + 0.35); }

function drawCellSheet(ctx){ drawVarSheet(ctx, 'Погріб — 3 варіанти × 5 рівнів', [
  {n: 'A · Земляний погріб', d: 'пагорб із травою, вентиляційні труби й вхідний портал: дошки → кам’яна арка → мармур із колонами → нефрит', f: [1, 2, 3, 4, 5].map(l => () => pA(l))},
  {n: 'B · Хатка над льохом', d: 'комора-хатка, поруч відкритий люк зі сходами вниз', f: [1, 2, 3, 4, 5].map(l => () => pB(l))},
  {n: 'C · Льох у скелі', d: 'вхід вирубаний у скелі; дерев’яна рама → кам’яний фасад → мармуровий із колонами → золото й нефрит', f: [1, 2, 3, 4, 5].map(l => () => pC(l))},
]); }

// --- masonvars.js
// ===== Каменотесня: 3 варіанти × 5 рівнів =====
function sblock(x, y, z, w, d, h, col = '#c8c0b0'){ const b = box(x, y, z, w, d, h, col, {t: shade(col, 1.1), lw: 1.8}); line(b.mL(0.3, 0), b.mL(0.36, 1), shade(col, 0.75), 1.1); line(b.mR(0.6, 0.2), b.mR(0.7, 0.9), shade(col, 0.78), 1); return b; }
function blockPallet(x, y, lv, n = 6){ box(x, y, 0, 0.58, 0.42, 5, lv <= 2 ? '#7a5232' : lv === 3 ? '#8a8070' : '#e2dacc', {t: lv <= 2 ? '#9a6c44' : undefined, lw: 1.4}); const cols = ['#d0c6b0', '#c8bea8', '#d6ccb8']; let k = 0;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++){ if (k++ >= n) return; sblock(x + 0.03 + i * 0.18, y + 0.03 + j * 0.19, 5, 0.16, 0.17, 12, cols[(i + j) % 3]); }
  for (let i = 0; i < 2 && k < n + 2; i++, k++) sblock(x + 0.12 + i * 0.18, y + 0.1, 17, 0.16, 0.17, 12, '#d4cab4'); }
function roughStones(x0, y0, x1, y1, n, sd){ seed(sd); for (let k = 0; k < n; k++){ const p = P(R(x0, x1), R(y0, y1), 0); ell(p[0], p[1], R(5, 9), R(3, 5), pick(['#9a9282', '#b0a896', '#8a8272']), 1.3); } }
function tripod(cx, cy, h, lv){ const col = lv <= 2 ? '#6a4428' : lv === 3 ? '#4a4a52' : lv === 4 ? '#e8e2d6' : '#f2ece2'; const top = P(cx, cy, h); const legs = [[cx - 0.32, cy - 0.25], [cx + 0.34, cy - 0.2], [cx, cy + 0.36]]; for (const [x, y] of legs.slice(0, 2)) oline(P(x, y, 0), top, col, 3.4, 1.3); return () => { oline(P(...legs[2], 0), top, col, 3.4, 1.3); ell(top[0], top[1] + 8, 4.5, 4.5, lv === 5 ? GOLD : '#3a3a40', 1.2); }; }
function chipsW(x0, y0, x1, y1, n, sd){ seed(sd); for (let k = 0; k < n; k++){ const q = P(R(x0, x1), R(y0, y1), 0); ell(q[0], q[1], R(1.5, 3.5), R(1, 2), '#d8d0c0', 0.6, '#9a9282'); } }
function workbench(x, y, lv){ const c = lv <= 2 ? '#7a5232' : lv === 3 ? '#6a4428' : '#8a6040'; box(x, y, 0, 0.42, 0.3, 24, c, {t: shade(c, 1.3), lw: 1.8}); sblock(x + 0.08, y + 0.04, 24, 0.24, 0.2, 14, '#c9c0ae');
  const t0 = P(x + 0.36, y + 0.08, 25); line(t0, [t0[0] + 12, t0[1] + 2], '#3a3a40', 2.2); line([t0[0] + 2, t0[1] + 5], [t0[0] + 13, t0[1] + 7], '#5a3a22', 2.6); }
// A: майстерня + верстак + брила під триногою
function mA(lv){ const s = LVS[lv], bx = 0.2, by = 0.2, bw = 0.78 * s, bd = 0.7 * s; contact(0.15, 0.15, 1.7, 1.7);
  const z0 = lv <= 2 ? 0 : 10; if (lv >= 3) mBase(lv, bx - 0.02, by - 0.02, bw + 0.04, bd + 0.04, 10); else { const base = box(bx, by, 0, bw, bd, 14, '#9a9082', {t: '#b4aa9a', lw: 2}); rubble(base.mL, 1, 5, '#a89e8e', 3); rubble(base.mR, 1, 5, '#8e8476', 4); }
  const zw = lv <= 2 ? 14 : z0; const w = mWalls(lv, bx, by, zw, bw, bd, 44 + lv * 3, '#8a6442'); eaveShadow(w.mL); eaveShadow(w.mR); mWin(lv, w.mL, 0.2, 0.35, 0.5, 0.72); mDoor(lv, w.mR, 0.3, 0.62, 0.8);
  mRoof(lv, bx, by, zw + 44 + lv * 3, bw, bd, 30 + lv * 2);
  // навіс вперед
  const ph = 58 + lv * 2; mPost(lv, 1.62, 0.26, 0, ph);
  workbench(1.1, 0.38, lv); chipsW(1.05, 0.35, 1.55, 0.75, 7, 5);
  mPost(lv, 1.62, 0.86, 0, ph); shedRoof(lv, bx + bw, 0.2, zw + 44 + lv * 3, 1.68 - bx - bw, 0.7, ph + 2);
  roughStones(1.1, 0.88, 1.55, 1.05, 5, 7);
  blockPallet(0.3, 1.15, lv, 4 + lv);
  // брила на санях під триногою
  const drawFront = tripod(1.33, 1.31, 108 + lv * 3, lv);
  box(1.02, 1.12, 0, 0.62, 0.08, 6, '#5a3a22', {lw: 1.4}); box(1.02, 1.42, 0, 0.62, 0.08, 6, '#5a3a22', {lw: 1.4});
  const big = sblock(1.08, 1.1, 6, 0.5, 0.42, 34, lv === 4 ? '#ece6da' : lv === 5 ? '#e8eee8' : '#a8a090'); if (lv === 5){ const p = big.mL(0.5, 0.5); poly([[p[0] - 8, p[1]], [p[0], p[1] - 8], [p[0] + 8, p[1]], [p[0], p[1] + 8]], JADE, 1.2); }
  const top = P(1.33, 1.31, 108 + lv * 3); line([top[0], top[1] + 12], P(1.33, 1.31, 40), '#c8b48a', 1.6);
  drawFront();
  if (lv >= 2) mLamp(lv, 0.15, 1.9); if (lv === 5) mLamp(5, 1.9, 1.0); }
// B: великий навіс-двір з поворотним краном
function derrick(x, y, lv){ const col = lv <= 2 ? '#6a4428' : lv === 3 ? '#4a4a52' : lv === 4 ? '#e8e2d6' : '#f2ece2'; const H = 110 + lv * 6; box(x - 0.08, y - 0.08, 0, 0.16, 0.16, 8, lv <= 2 ? '#8a8070' : lv === 3 ? '#9a9080' : '#e2dacc', {lw: 1.4}); poleZ(x, y, 8, H, 0.06, col); const top = P(x, y, H); const end = P(x + 0.2, y + 0.5, H * 0.55); oline(P(x, y, 30), end, col, 3, 1.2); line(top, end, '#c8b48a', 1.4); line(end, [end[0], end[1] + 34], '#c8b48a', 1.4); const hk = [end[0], end[1] + 34]; poly([[hk[0] - 12, hk[1]], [hk[0] + 12, hk[1]], [hk[0] + 12, hk[1] + 14], [hk[0] - 12, hk[1] + 14]], '#c8bea8', 1.4); if (lv === 5) ell(top[0], top[1] - 4, 4, 4, GOLD, 1.2); }
function mB(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8);
  const x = 0.2, y = 0.2, w = 1.1 * s, d = 0.75 * s, ph = 52 + lv * 4;
  if (lv >= 3) mBase(lv, x - 0.03, y - 0.03, w + 0.06, d + 0.06, 6); const z0 = lv >= 3 ? 6 : 0;
  const bw = mWalls(lv, x, y, z0, w, 0.08, ph + 12, '#8a6442'); mPost(lv, x + w, y, z0, ph + 12);
  workbench(x + 0.1, y + 0.18, lv); workbench(x + 0.6, y + 0.18, lv); chipsW(x + 0.05, y + 0.45, x + w, y + d, 10, 8);
  for (const xx of [x, x + w / 2, x + w]) mPost(lv, xx, y + d, z0, ph);
  if (lv <= 3) shedRoof(lv, x, y, z0 + ph + 16, w, d, z0 + ph); else roofHip(x, y, z0 + ph, w, d, 30, lv === 5 ? JADE : '#5a6a7a', {curve: true, lift: 8, ov: 0.1, rows: 6, trim: lv === 5 ? GOLD : '#d8d0c2', ribs: lv === 5});
  derrick(1.55, 0.35, lv); blockPallet(0.25, 1.25, lv, 4 + lv); if (lv >= 3) blockPallet(0.95, 1.4, lv, lv); roughStones(1.3, 1.0, 1.85, 1.3, 6, 3);
  if (lv >= 2) mLamp(lv, 1.9, 1.85); }
// C: каменотесня біля кар'єрного уступу
function ledge(x, y, w, d, h, lv){ const col = '#a08c72'; const b = box(x, y, 0, w, d, h, col, {t: '#bca684', l: '#a89276', r: '#7e6a54', lw: 2.4});
  rubble(b.mL, Math.round(h / 14), Math.round(w * 4), '#a89276', x * 31 + 7); rubble(b.mR, Math.round(h / 14), Math.round(d * 4), '#7e6a54', y * 17 + 3);
  for (const m of [b.mL, b.mR]){ faceGrad(m, 'rgba(255,220,170,0)', 'rgba(40,20,10,.35)'); seed(Math.floor(x * 13)); for (let k = 0; k < 5; k++){ const u = R(0.05, 0.95); line(m(u, R(0.05, 0.3)), m(u + R(-0.03, 0.03), R(0.6, 0.98)), 'rgba(50,30,15,.45)', 1.4); } for (let k = 0; k < 5; k++){ const p = m(R(0.1, 0.9), R(0.55, 0.95)); ell(p[0], p[1], 2.2, 2.2, '#3a2a1a'); } path(quadUV(m, 0, 0, 1, 1)); stroke(2.4); }
  seed(Math.floor(y * 41)); for (let k = 0; k < 6; k++){ const p = b.mT(R(0.05, 0.95), R(0.1, 0.9)); blob(p[0], p[1], R(5, 10), 6, 0.4, 0.5); g.fillStyle = pick(['#8a9a4a', '#a8946e', '#6a7a3a']); g.fill(); } return b; }
function mC(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8);
  // скельна стіна-кар'єр ззаду
  ledge(0.1, 0.1, 1.8, 0.35, 90, lv); ledge(0.1, 0.45, 0.45, 0.5, 60, lv);
  sblock(0.9, 0.5, 0, 0.36, 0.3, 26, '#b4ac9c'); sblock(1.35, 0.55, 0, 0.3, 0.26, 20, '#aaa292');
  // майстерня праворуч
  const x = 1.15, y = 0.95, w = 0.65 * s, d = 0.55 * s, H = 40 + lv * 4; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8); const z0 = lv >= 3 ? 8 : 0;
  const wl = mWalls(lv, x, y, z0, Math.min(w, 0.8), d, H, '#8a6442'); eaveShadow(wl.mL); mDoor(lv, wl.mL, 0.55, 0.85, 0.72); mWin(lv, wl.mL, 0.12, 0.42, 0.4, 0.74); mWin(lv, wl.mR, 0.3, 0.42, 0.7, 0.74);
  mRoof(lv, x, y, z0 + H, Math.min(w, 0.8), d, 26 + lv * 2);
  workbench(0.6, 1.05, lv); chipsW(0.5, 1.0, 1.1, 1.5, 9, 4);
  // доріжка-рейки з візком
  blockPallet(0.25, 1.45, lv, 3 + lv);
  if (lv >= 4) for (const [px, py] of [[0.6, 0.95], [1.05, 0.95]]) mPost(lv, px, py, 0, 50);
  if (lv >= 4){ const r = [P(0.55, 0.9, 54), P(1.1, 0.9, 54), P(1.1, 1.0, 50), P(0.55, 1.0, 50)]; poly(r, lv === 5 ? JADE : '#5a6a7a', 1.8); if (lv === 5) line(r[3], r[2], GOLD, 2); }
  if (lv >= 2) mLamp(lv, 1.9, 1.85); if (lv === 5) mLamp(5, 0.15, 1.9); }

function drawMasonSheet(ctx){ drawVarSheet(ctx, 'Каменотесня — 3 варіанти × 5 рівнів', [
  {n: 'A · Майстерня з триногою', d: 'як зараз у грі: майстерня на цоколі, навіс із верстаком, брила на санях під триногою, піддон тесаного каменю', f: [1, 2, 3, 4, 5].map(l => () => mA(l))},
  {n: 'B · Кам’яний двір', d: 'довгий навіс із кількома верстаками й поворотний кран-стріла; на 4–5 вигнутий дах', f: [1, 2, 3, 4, 5].map(l => () => mB(l))},
  {n: 'C · Біля кар’єрного уступу', d: 'скельна стіна з вирубаними брилами, майстерня й верстак на дворі; на 4–5 навіс на колонах', f: [1, 2, 3, 4, 5].map(l => () => mC(l))},
]); }

// --- sawvars.js
// ===== Каменерізня: 3 варіанти × 5 рівнів =====
function mblock(x, y, z, w, d, h, col = '#ece6dc', sd = 3){ const b = box(x, y, z, w, d, h, col, {t: shade(col, 1.05), r: shade(col, 0.86), lw: 2}); seed(sd);
  for (let k = 0; k < 3; k++){ const v = R(0.2, 0.8), dv = R(-0.25, 0.25); line(b.mL(0, v), b.mL(0.5, v + dv * 0.4), 'rgba(110,125,150,.55)', 1.3); line(b.mL(0.5, v + dv * 0.4), b.mL(1, v + dv), 'rgba(110,125,150,.45)', 1); line(b.mR(0, v + dv), b.mR(1, v + R(-0.2, 0.2)), 'rgba(100,115,140,.45)', 1.2); }
  return b; }
function sawCol(lv){ return lv <= 2 ? '#6a4428' : lv === 3 ? '#4a4a52' : lv === 4 ? '#ece6da' : '#f2ece2'; }
function marbleChips(x0, y0, x1, y1, n, sd){ seed(sd); for (let k = 0; k < n; k++){ const q = P(R(x0, x1), R(y0, y1), 0); ell(q[0], q[1], R(2.5, 5), R(1.2, 2.5), '#f2eee6', 0.7, '#b8b0a4'); } }
function dust(x, y, z){ const p = P(x, y, z); for (let k = 0; k < 5; k++){ ell(p[0] + R(-14, 14), p[1] - R(0, 14), R(3, 6), R(3, 6), 'rgba(245,240,230,.55)'); } }
// standing slabs leaning on an A-frame along x
function slabRack(x, y, len, h, lv, sd = 1){ seed(sd); const fc = sawCol(lv); const n = Math.max(2, Math.round(len / 0.3));
  const cols = ['#f0eae0', '#e8e2d8', '#f4f0e8', '#e2dcd2']; const slab = (x0, x1, yb, yt, hh, c) => { const q = [P(x0, yb, 3), P(x1, yb, 3), P(x1, yt, hh), P(x0, yt, hh)]; poly(q, c, 1.6); const v = R(0.3, 0.7); line([q[0][0] + (q[3][0] - q[0][0]) * v, q[0][1] + (q[3][1] - q[0][1]) * v], [q[1][0] + (q[2][0] - q[1][0]) * (v + R(-0.2, 0.2)), q[1][1] + (q[2][1] - q[1][1]) * (v + R(-0.2, 0.2))], 'rgba(110,125,150,.5)', 1.1); if (lv === 5) line(q[3], q[2], GOLD, 1.6); };
  box(x - 0.02, y - 0.02, 0, len + 0.04, 0.3, 3, lv <= 2 ? '#5a3a22' : lv === 3 ? '#8a8070' : '#e2dacc', {lw: 1.2});
  // back side
  for (let i = 0; i < n; i++){ const x0 = x + i * len / n + 0.01, x1 = x + (i + 1) * len / n - 0.01; slab(x0, x1, y, y + 0.11, h - 4, cols[(i + 1) % 4]); }
  // A-frame ends + ridge
  for (const xx of [x, x + len]){ oline(P(xx, y, 3), P(xx, y + 0.13, h + 2), fc, 3, 1.1); oline(P(xx, y + 0.26, 3), P(xx, y + 0.13, h + 2), fc, 3, 1.1); }
  oline(P(x, y + 0.13, h + 2), P(x + len, y + 0.13, h + 2), fc, 3.2, 1.1);
  // front side
  for (let i = 0; i < n; i++){ const x0 = x + i * len / n + 0.01, x1 = x + (i + 1) * len / n - 0.01; slab(x0, x1, y + 0.26, y + 0.15, h - 6, lv === 5 && i === 1 ? '#4fb488' : cols[i % 4]); }
}
// classic frame saw over a block: posts at x0..x1, y0..y1
function frameSaw(x0, x1, y0, y1, H, lv, blk){ const fc = sawCol(lv); const post = (x, y) => lv >= 4 ? column(x, y, 0, H, fc, lv === 5 ? GOLD : '#d8d0c2') : lv === 3 ? box(x - 0.04, y - 0.04, 0, 0.08, 0.08, H, '#5a5a62', {lw: 1.6}) : poleZ(x, y, 0, H, 0.05, fc);
  post(x0, y0); post(x1, y0); oline(P(x0, y0, H), P(x1, y0, H), fc, 4, 1.3);
  const xm = (x0 + x1) / 2; box(blk[0] - 0.06, blk[1] - 0.04, 0, blk[2] + 0.12, 0.06, 6, '#5a3a22', {lw: 1.3}); box(blk[0] - 0.06, blk[1] + blk[3] - 0.02, 0, blk[2] + 0.12, 0.06, 6, '#5a3a22', {lw: 1.3});
  const b = mblock(blk[0], blk[1], 6, blk[2], blk[3], blk[4], lv === 5 ? '#eef2ec' : '#ece6dc', 7);
  // kerfs already cut
  for (const u of [0.3, 0.7]) line(b.mT(u, 0), b.mT(u, 1), 'rgba(90,100,120,.6)', 1.4);
  const zt = 6 + blk[4] + 1; const bl0 = P(xm, y0 + 0.02, zt), bl1 = P(xm, y1 - 0.02, zt);
  oline(bl0, bl1, '#b8bcc4', 2.8, 1.3); for (let t = 0.1; t < 0.95; t += 0.08){ const p = [bl0[0] + (bl1[0] - bl0[0]) * t, bl0[1] + (bl1[1] - bl0[1]) * t]; line(p, [p[0] - 1.5, p[1] + 3], '#6a6e76', 1); }
  line(bl0, P(xm, y0, H), '#3a2a1a', 1.5); dust(xm, (y0 + y1) / 2, zt);
  return () => { line(bl1, P(xm, y1, H), '#3a2a1a', 1.5); post(x0, y1); post(x1, y1); oline(P(x0, y1, H), P(x1, y1, H), fc, 4, 1.3); oline(P(xm, y0, H + 3), P(xm, y1, H + 3), fc, 3, 1.2); if (lv === 5) ell(...P(xm, y1, H + 4), 4, 4, GOLD, 1.2); }; }

// A: майстерня + рамна пилка з брилою + стоси плит
function sA(lv){ const s = LVS[lv]; contact(0.12, 0.12, 1.78, 1.78);
  const bx = 0.18, by = 0.18, bw = 0.7 * s, bd = 0.62 * s, z0 = lv >= 3 ? 8 : 0; if (lv >= 3) mBase(lv, bx - 0.02, by - 0.02, bw + 0.04, bd + 0.04, 8);
  const H = 46 + lv * 3; const w = mWalls(lv, bx, by, z0, bw, bd, H, '#8a6a4a'); eaveShadow(w.mL); eaveShadow(w.mR); mWin(lv, w.mL, 0.2, 0.35, 0.55, 0.72); mDoor(lv, w.mR, 0.3, 0.65, 0.8);
  mRoof(lv, bx, by, z0 + H, bw, bd, 30 + lv * 2);
  const front = frameSaw(1.08, 1.75, 0.42, 1.18, 84 + lv * 4, lv, [1.17, 0.55, 0.5, 0.5, 38 + lv * 2]);
  marbleChips(1.05, 1.2, 1.75, 1.55, 9, 4);
  front();
  slabRack(0.22, 1.12, 0.66, 40 + lv * 2, lv, 5);
  if (lv >= 3) mblock(1.2, 1.5, 0, 0.32, 0.26, 22, '#e8e2d8', 9);
  if (lv >= 2) mLamp(lv, 0.12, 1.88); if (lv === 5) mLamp(5, 1.9, 1.88); }

function wheelYZ(cx, cy, cz, ry, rz, lv){ const col = lv <= 2 ? '#a87a48' : lv === 3 ? '#8a8a92' : lv === 4 ? '#ece6da' : GOLD; const W = (a, k = 1, dx = 0) => P(cx + dx, cy + Math.cos(a) * ry * k, cz + Math.sin(a) * rz * k);
  const ring = (dx, k) => { g.beginPath(); for (let i = 0; i <= 40; i++){ const q = W(i / 40 * 6.283, k, dx); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } };
  ring(-0.05, 1); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3; g.strokeStyle = shade(col, 0.75); g.stroke();
  for (let k = 0; k < 12; k++){ const a = k / 12 * 6.283; const q0 = W(a, 1, -0.05), q1 = W(a, 1, 0.05), q2 = W(a, 1.18, 0.05), q3 = W(a, 1.18, -0.05); poly([q0, q1, q2, q3], shade(col, 0.9), 1.2); }
  for (let k = 0; k < 8; k++){ const a = k / 8 * 6.283; oline(W(0, 0, 0.05), W(a, 1, 0.05), col, 2.4, 1); }
  ring(0.05, 1); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3; g.strokeStyle = col; g.stroke();
  const c = P(cx + 0.05, cy, cz); ell(c[0], c[1], 5, 5, lv === 5 ? JADE : '#3a3a40', 1.4); }
// B: водяна пилорама: млин з колесом, жолоб, пилка в прибудові
function sB(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8);
  // канава з водою вздовж правого краю
  const ch = [P(1.45, 0.05, 0), P(1.8, 0.05, 0), P(1.8, 1.95, 0), P(1.45, 1.95, 0)]; poly(ch, lv >= 3 ? '#9a9080' : '#6a5038', 1.8); poly([P(1.5, 0.05, 0), P(1.75, 0.05, 0), P(1.75, 1.95, 0), P(1.5, 1.95, 0)], '#4f8fb0', 1.2);
  for (let k = 0; k < 6; k++){ const p = P(1.62, 0.2 + k * 0.3, 0); line([p[0] - 8, p[1]], [p[0] + 6, p[1] + 2], 'rgba(220,240,255,.6)', 1.4); }
  // будівля млина
  const x = 0.22, y = 0.22, w = 1.0 * s, d = 0.7 * s, z0 = lv >= 3 ? 8 : 0, H = 58 + lv * 4; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#8a6442'); eaveShadow(wl.mL); eaveShadow(wl.mR); mWin(lv, wl.mL, 0.1, 0.4, 0.3, 0.72); mWin(lv, wl.mL, 0.7, 0.4, 0.9, 0.72); mWin(lv, wl.mR, 0.15, 0.4, 0.38, 0.72);
  // великі ворота з видом на пилку
  const gt = quadUV(wl.mL, 0.38, 0.12, 0.62, 0.95); poly(gt, '#2a1a10', 1.8); const gi = quadUV(wl.mL, 0.42, 0.45, 0.58, 0.92); poly(gi, 'rgba(255,200,120,.35)', 0); const bp = wl.mL(0.5, 0.75); line([bp[0] - 10, bp[1]], [bp[0] + 10, bp[1] + 5], '#d8d8dc', 2);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d, 34 + lv * 2); else mHip(lv, x, y, z0 + H, w, d, 36);
  // вал до колеса
  const wx = Math.min(x + w + 0.12, 1.42); oline(wl.mR(0.55, 0.45), P(wx + 0.12, y + d * 0.55, z0 + H * 0.45), '#3a3a40', 3, 1.2);
  // жолоб на стовпах з-за млина
  const zf = z0 + H * 0.45 + 46; for (const yy of [0.1, 0.35]) mPost(lv, 1.62, yy, 0, zf - 3);
  const fl = box(1.55, 0.05, zf - 3, 0.14, 0.5, 8, lv <= 2 ? '#7a5232' : lv === 3 ? '#9a9080' : '#e2dacc', {t: '#4f8fb0', lw: 1.5});
  // колесо
  wheelYZ(1.62, y + d * 0.55, z0 + H * 0.45, 0.4, 40, lv); box(1.57, y + d * 0.55 - 0.05, 0, 0.1, 0.1, z0 + H * 0.45 - 4, sawCol(lv), {lw: 1.4});
  const fe = P(1.62, 0.55, zf); for (let k = 0; k < 4; k++) line([fe[0] - 4 + k * 3, fe[1]], [fe[0] - 6 + k * 3, fe[1] + 26], 'rgba(200,230,255,.75)', 1.6);
  // двір: брила на візку на рейках і стоси плит
  railsX(0.25, 1.35, 1.25); cartAt(0.95, 1.25, 0, '#ece6dc'); mblock(0.97, 1.17, 24, 0.26, 0.17, 16, '#f0eae0', 4);
  slabRack(0.25, 1.48, 0.62, 38 + lv * 2, lv, 8);
  marbleChips(0.3, 1.05, 1.3, 1.2, 6, 2);
  if (lv >= 2) mLamp(lv, 1.35, 1.88); if (lv === 5) mLamp(5, 0.12, 1.12); }

// C: відкритий двір з дротяною пилкою між двома вежами-шківами
function pulleyTower(x, y, H, lv){ const fc = sawCol(lv); if (lv >= 4) column(x, y, 0, H, fc, lv === 5 ? GOLD : '#d8d0c2'); else if (lv === 3) box(x - 0.05, y - 0.05, 0, 0.1, 0.1, H, '#5a5a62', {lw: 1.6}); else { poleZ(x - 0.05, y, 0, H, 0.04, fc); poleZ(x + 0.05, y, 0, H, 0.04, fc); for (let z = 20; z < H; z += 24) line(P(x - 0.05, y, z), P(x + 0.05, y, z + 12), fc, 2); }
  const c = P(x, y, H); g.beginPath(); g.ellipse(c[0], c[1], 9, 12, 0, 0, 6.283); g.fillStyle = lv === 5 ? GOLD : '#7a7a82'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = OL; g.stroke(); ell(c[0], c[1], 2.5, 3, '#2a2a30'); return c; }
function sC(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8);
  // будка-контора ззаду ліворуч
  const x = 0.15, y = 0.15, w = 0.55 * s, d = 0.5 * s, z0 = lv >= 3 ? 6 : 0, H = 40 + lv * 3; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 6);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#8a6442'); eaveShadow(wl.mL); mDoor(lv, wl.mL, 0.55, 0.85, 0.75); mWin(lv, wl.mL, 0.12, 0.4, 0.42, 0.72); mWin(lv, wl.mR, 0.3, 0.4, 0.7, 0.72);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d, 24 + lv * 2); else mHip(lv, x, y, z0 + H, w, d, 28);
  // дротяна пилка: шків ззаду, брила, шків спереду
  const HT = 70 + lv * 4, bx = 1.0, by = 0.55, bw = 0.6, bd = 0.55, bh = 40 + lv * 3;
  const cb = pulleyTower(1.3, 0.3, HT, lv);
  mblock(bx, by, 0, bw, bd, bh, lv === 5 ? '#eef2ec' : '#ece6dc', 11);
  // проріз уже пройдений до половини
  const k0 = P(1.3, by, bh * 0.55), k1 = P(1.3, by + bd, bh * 0.55); line(P(1.3, by, bh), k0, 'rgba(80,90,110,.8)', 1.6); line(P(1.3, by, bh), P(1.3, by + bd, bh), 'rgba(80,90,110,.7)', 1.4);
  line(cb, k0, '#c8ccd4', 1.6); dust(1.3, by + bd, bh * 0.6);
  const cf = (() => { line(k1, P(1.3, 1.35, HT), '#c8ccd4', 1.6); line([cb[0], cb[1] - 10], P(1.3, 1.35, HT + 10), '#c8ccd4', 1.4); return pulleyTower(1.3, 1.35, HT, lv); })();
  // відро з водою і жолобок
  const bu = P(1.65, 1.05, 0); cyl(1.68, 1.12, 0, 0.07, 16, lv <= 2 ? '#7a5232' : '#8a8a92', 'hoops');
  // стелажі плит спереду
  if (lv >= 4) for (const px of [0.12, 0.88]) mPost(lv, px, 0.9, 0, 78);
  slabRack(0.2, 0.95, 0.6, 40 + lv * 2, lv, 3); slabRack(0.2, 1.42, 0.6, 36 + lv * 2, lv, 6);
  if (lv >= 4){ const HP = 78, pc = lv === 5 ? JADE : '#ece6da'; for (const [px, py] of [[0.12, 1.85], [0.88, 1.85]]) mPost(lv, px, py, 0, HP);
    for (const yy of [0.9, 1.85]) box(0.06, yy - 0.03, HP, 0.88, 0.06, 7, pc, {lw: 1.4});
    for (let i = 0; i < 6; i++) box(0.1 + i * 0.15, 0.86, HP + 7, 0.05, 1.04, 5, lv === 5 ? '#f2ece2' : '#e2dacc', {lw: 1.2});
    if (lv === 5) line(P(0.06, 1.88, HP), P(0.94, 1.88, HP), GOLD, 2.4); }
  marbleChips(0.95, 1.15, 1.7, 1.6, 10, 9);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 1.88, 0.15); }

function drawSawSheet(ctx){ drawVarSheet(ctx, 'Каменерізня — 3 варіанти × 5 рівнів', [
  {n: 'A · Рамна пилка біля майстерні', d: 'як зараз у грі, але охайніше: майстерня, рама з пилкою над мармуровою брилою, стелаж готових плит', f: [1, 2, 3, 4, 5].map(l => () => sA(l))},
  {n: 'B · Водяна пилорама', d: 'млин із колесом на канаві, вал крутить пилку всередині; брила підвозиться візком по рейках', f: [1, 2, 3, 4, 5].map(l => () => sB(l))},
  {n: 'C · Двір із дротяною пилкою', d: 'дріт між двома шківами ріже брилу навпіл, поруч контора і стелажі плит; на 4–5 навіс над плитами', f: [1, 2, 3, 4, 5].map(l => () => sC(l))},
]); }

// --- grindvars.js
// ===== Шліфувальня: 3 варіанти × 5 рівнів =====
function jadeRaw(x, y, z, s = 1){ const p = P(x, y, z); const k = 9 * s; poly([[p[0] - k, p[1]], [p[0] - k * 0.4, p[1] - k * 1.1], [p[0] + k * 0.8, p[1] - k * 0.8], [p[0] + k, p[1] + k * 0.1], [p[0] + k * 0.2, p[1] + k * 0.6]], '#3f8a62', 1.4); poly([[p[0] - k * 0.4, p[1] - k * 1.1], [p[0] + k * 0.8, p[1] - k * 0.8], [p[0] + k * 0.2, p[1] - k * 0.1], [p[0] - k * 0.6, p[1] - k * 0.2]], '#5aa87c', 0); }
function jadePol(x, y, z, s = 1){ const p = P(x, y, z); ell(p[0], p[1] - 4 * s, 9 * s, 6 * s, '#3fae74', 1.4); ell(p[0] - 3 * s, p[1] - 6 * s, 3.5 * s, 2 * s, 'rgba(220,255,235,.85)'); }
function gstone(cx, cy, cz, r, lv, col = '#b8a888'){ const ry = r / 100; const W = (a, dx) => P(cx + dx, cy + Math.cos(a) * ry, cz + Math.sin(a) * r);
  const disk = (dx) => { g.beginPath(); for (let i = 0; i <= 36; i++){ const q = W(i / 36 * 6.283, dx); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.closePath(); };
  disk(-0.035); g.fillStyle = shade(col, 0.65); g.fill(); g.lineWidth = 2; g.strokeStyle = OL; g.stroke();
  for (let i = 0; i < 36; i++){ const a0 = i / 36 * 6.283, a1 = (i + 1) / 36 * 6.283; if (Math.cos(a0) > 0.2) continue; }
  disk(0.035); g.fillStyle = col; g.fill(); g.lineWidth = 2.2; g.strokeStyle = OL; g.stroke();
  for (const k of [0.45, 0.75]){ g.beginPath(); for (let i = 0; i <= 36; i++){ const a = i / 36 * 6.283; const q = P(cx + 0.035, cy + Math.cos(a) * ry * k, cz + Math.sin(a) * r * k); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.lineWidth = 1.1; g.strokeStyle = shade(col, 0.8); g.stroke(); }
  const c = P(cx + 0.04, cy, cz); ell(c[0], c[1], 4, 4, lv === 5 ? GOLD : '#3a3a40', 1.3); }
// stand with a grinding wheel, axle along x, trough with water under it
function grindStand(x, y, lv, r = 30){ const fc = lv <= 2 ? '#6a4428' : lv === 3 ? '#5a5a62' : lv === 4 ? '#ece6da' : '#f2ece2'; const H = r + 22;
  const tr = box(x - 0.08, y - 0.22, 0, 0.16, 0.44, 12, lv <= 2 ? '#7a5232' : lv === 3 ? '#9a9080' : '#e2dacc', {t: '#4f8fb0', lw: 1.6}); if (lv === 5) line(tr.mL(0, 1), tr.mL(1, 1), GOLD, 1.8);
  box(x - 0.13, y - 0.04, 0, 0.05, 0.08, H, fc, {lw: 1.5});
  gstone(x, y, H - 6, r, lv, lv >= 4 ? '#c8bca4' : '#b8a888');
  box(x + 0.09, y - 0.04, 0, 0.05, 0.08, H, fc, {lw: 1.5}); oline(P(x + 0.14, y, H - 6), P(x + 0.24, y, H - 6), '#3a3a40', 2.6, 1); const hd = P(x + 0.24, y, H - 6); line(hd, [hd[0], hd[1] + 14], '#3a3a40', 2.6);
  const sp = P(x + 0.05, y + 0.12, H - 14); for (let k = 0; k < 4; k++) line(sp, [sp[0] + R(4, 12), sp[1] + R(-6, 6)], 'rgba(200,240,220,.8)', 1.2); }
function jadeTable(x, y, lv){ const c = lv <= 2 ? '#7a5232' : lv === 3 ? '#6a4428' : lv === 4 ? '#e8e2d6' : '#f2ece2'; const t = box(x, y, 0, 0.42, 0.26, 22, c, {t: shade(c, 1.15), lw: 1.7}); if (lv === 5) line(t.mL(0, 0), t.mL(1, 0), GOLD, 1.8);
  jadeRaw(x + 0.08, y + 0.1, 22, 0.8); jadePol(x + 0.22, y + 0.08, 22, 0.8); jadePol(x + 0.33, y + 0.16, 22, 0.7); }
function jadeBasket(x, y, lv, pol = true){ const p = P(x, y, 0); drum(x, y, 0, 0.08, 14, lv >= 4 ? '#d8cbb0' : '#a8844a'); for (let k = 0; k < 4; k++){ const q = P(x + R(-0.04, 0.04), y + R(-0.04, 0.04), 15); ell(q[0], q[1] - 2, 5, 3.5, pol ? '#3fae74' : '#3f8a62', 1); if (pol) ell(q[0] - 1.5, q[1] - 3, 1.6, 1, '#dfffee'); } }

// A: майстерня з точильним колесом і жолобом
function grA(lv){ const s = LVS[lv]; contact(0.12, 0.12, 1.78, 1.78); seed(31);
  const bx = 0.2, by = 0.2, bw = 0.8 * s, bd = 0.75 * s, z0 = lv >= 3 ? 8 : 0, H = 50 + lv * 3; if (lv >= 3) mBase(lv, bx - 0.02, by - 0.02, bw + 0.04, bd + 0.04, 8);
  const w = mWalls(lv, bx, by, z0, bw, bd, H, '#9a7450'); eaveShadow(w.mL); eaveShadow(w.mR); mWin(lv, w.mL, 0.15, 0.38, 0.45, 0.72); mWin(lv, w.mL, 0.6, 0.38, 0.88, 0.72); mDoor(lv, w.mR, 0.3, 0.65, 0.8);
  if (lv <= 3) mRoof(lv, bx, by, z0 + H, bw, bd, 32 + lv * 2); else mHip(lv, bx, by, z0 + H, bw, bd, 34);
  if (lv === 1) chimney(bx + 0.15, by + 0.15, z0 + H + 18, 22);
  grindStand(1.45, 0.6, lv, 28 + lv * 2);
  if (lv >= 3) grindStand(1.45, 1.2, lv, 24 + lv);
  jadeTable(0.35, 1.25, lv); for (let k = 0; k < 4; k++) jadeRaw(R(0.95, 1.25), R(1.3, 1.6), 0, R(0.7, 1));
  jadeBasket(0.3, 1.7, lv); if (lv >= 2) jadeBasket(0.55, 1.75, lv, false);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 0.12, 1.0); }

// B: відкрита майстерня-навіс із рядом педальних кругів
function treadle(x, y, lv){ const fc = lv <= 2 ? '#6a4428' : lv === 3 ? '#5a5a62' : lv === 4 ? '#e8e2d6' : '#f2ece2'; box(x - 0.12, y - 0.08, 0, 0.24, 0.16, 26, fc, {t: shade(fc, 1.2), lw: 1.6}); const c = P(x, y, 27); g.beginPath(); g.ellipse(c[0], c[1], 16, 8, 0, 0, 6.283); g.fillStyle = '#b8a888'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = OL; g.stroke(); ell(c[0], c[1], 9, 4.5, null, 1, shade('#b8a888', 0.75)); ell(c[0], c[1], 2.2, 1.2, '#3a3a40');
  const pd = P(x - 0.05, y + 0.12, 2); poly([[pd[0] - 9, pd[1]], [pd[0] + 7, pd[1] - 4], [pd[0] + 9, pd[1] - 1], [pd[0] - 7, pd[1] + 3]], '#5a3a22', 1.1); jadePol(x + 0.05, y - 0.02, 30, 0.6); }
function grB(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8); seed(37);
  const x = 0.2, y = 0.2, w = 1.4 * s, d = 0.62, z0 = lv >= 3 ? 6 : 0, ph = 56 + lv * 4; if (lv >= 3) mBase(lv, x - 0.03, y - 0.03, w + 0.06, d + 0.06, 6);
  const bw = mWalls(lv, x, y, z0, w, 0.1, ph + 14, '#8a6442'); mWin(lv, bw.mL, 0.1, 0.35, 0.22, 0.6); mWin(lv, bw.mL, 0.78, 0.35, 0.9, 0.6);
  const sw = mWalls(lv, x, y + 0.1, z0, 0.1, d - 0.1, ph + 8, '#8a6442');
  for (let i = 0; i < 3; i++) treadle(x + 0.3 + i * 0.4 * s, y + 0.3, lv);
  // бочка з водою
  cyl(x + w - 0.12, y + 0.25, z0, 0.08, 26, lv <= 2 ? '#7a5232' : '#8a8a92', lv <= 3 ? 'hoops' : 'marble');
  for (const xx of [x + 0.1, x + w / 2, x + w]) mPost(lv, xx, y + d, z0, ph);
  const frontRow = () => { for (let i = 0; i < 2; i++) treadle(x + 0.45 + i * 0.5 * s, y + d + 0.2, lv); };
  if (lv <= 3) shedRoof(lv, x, y, z0 + ph + 18, w, d, z0 + ph); else roofHip(x, y, z0 + ph, w, d, 32, lv === 5 ? JADE : '#5a6a7a', {curve: true, lift: 8, ov: 0.1, rows: 6, trim: lv === 5 ? GOLD : '#d8d0c2', ribs: lv === 5});
  // двір: сира брила нефриту, кошики, стіл
  frontRow();
  const jb = box(0.35, 1.35, 0, 0.32, 0.26, 20, '#3f7a5a', {t: '#5a9a76', r: '#2f6a4a', lw: 2}); line(jb.mL(0.2, 0), jb.mL(0.35, 1), '#2a5a40', 1.2);
  jadeTable(0.95, 1.3, lv); jadeBasket(1.55, 1.25, lv); jadeBasket(1.6, 1.5, lv, false);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 0.12, 1.85); }

// C: кінний привід з полірувальним барабаном
function grC(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8); seed(41);
  // хата ззаду ліворуч
  const x = 0.15, y = 0.15, w = 0.6 * s, d = 0.55 * s, z0 = lv >= 3 ? 6 : 0, H = 42 + lv * 3; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 6);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#9a7450'); eaveShadow(wl.mL); mDoor(lv, wl.mL, 0.55, 0.85, 0.75); mWin(lv, wl.mL, 0.12, 0.4, 0.42, 0.72); mWin(lv, wl.mR, 0.3, 0.4, 0.7, 0.72);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d, 24 + lv * 2); else mHip(lv, x, y, z0 + H, w, d, 28);
  // кругова доріжка приводу
  const cx = 1.25, cy = 1.15, rr = 0.5; const c = P(cx, cy, 0); g.beginPath(); g.ellipse(c[0], c[1], rr * 127, rr * 64, 0, 0, 6.283); g.fillStyle = lv >= 4 ? '#d8d0c2' : '#8a6a48'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = OL; g.stroke(); g.beginPath(); g.ellipse(c[0], c[1], rr * 95, rr * 48, 0, 0, 6.283); g.fillStyle = '#a8845a'; g.fill(); g.lineWidth = 1.4; g.stroke();
  if (lv === 5){ g.beginPath(); g.ellipse(c[0], c[1], rr * 127, rr * 64, 0, 0, 6.283); g.lineWidth = 2; g.strokeStyle = GOLD; g.stroke(); }
  // барабан на козлах ззаду праворуч, ремінь від приводу
  const fc = lv <= 2 ? '#6a4428' : lv === 3 ? '#5a5a62' : lv === 4 ? '#ece6da' : '#f2ece2';
  for (const xx of [1.0, 1.55]) box(xx - 0.03, 0.35, 0, 0.06, 0.1, 34, fc, {lw: 1.4});
  const dcol = lv <= 2 ? '#8a5a32' : lv === 3 ? '#6a6a72' : lv === 4 ? '#e8e2d6' : JADE; const dr = box(1.02, 0.28, 18, 0.5, 0.24, 28, lv <= 2 ? '#8a5a32' : lv === 3 ? '#6a6a72' : lv === 4 ? '#e8e2d6' : JADE, {lw: 1.8}); for (const u of [0.15, 0.85]) line(dr.mL(u, 0), dr.mL(u, 1), lv === 5 ? GOLD : '#3a3a40', 2.2); poly(quadUV(dr.mL, 0.4, 0.3, 0.6, 0.7), '#3a2a1a', 1.2); gstone(1.5, 0.4, 32, 17, lv, shade(dcol, 1.1));
  // центральний стовп з воротом і дишлом
  const HP = 60; if (lv >= 4) column(cx, cy, 0, HP, fc, lv === 5 ? GOLD : '#d8d0c2', 0.06); else poleZ(cx, cy, 0, HP, 0.09, fc);
  const top = P(cx, cy, HP); oline(top, P(1.3, 0.4, 44), '#3a2a1a', 1.6, 0.8);
  box(cx - 0.08, cy - 0.08, HP, 0.16, 0.16, 8, lv === 5 ? GOLD : shade(fc, 0.8), {lw: 1.4});
  const arm = P(cx + 0.5, cy + 0.05, 34); oline(P(cx, cy, 40), arm, fc, 4, 1.4);
  // мул на доріжці біля краю дишла, іде вліво по колу
  const m = P(cx + 0.5, cy + 0.05, 0); ell(m[0] + 2, m[1] + 2, 26, 7, 'rgba(0,0,0,.28)');
  for (const dx of [-14, 12]) { line([m[0] + dx + 3, m[1] - 18], [m[0] + dx + 3, m[1]], '#4a3a2a', 3.4); }
  g.beginPath(); g.ellipse(m[0], m[1] - 26, 22, 11, 0, 0, 6.283); g.fillStyle = '#5e4c3e'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = OL; g.stroke();
  for (const dx of [-17, 9]) { line([m[0] + dx, m[1] - 18], [m[0] + dx, m[1]], '#5a4632', 3.4); }
  poly([[m[0] - 18, m[1] - 30], [m[0] - 28, m[1] - 44], [m[0] - 36, m[1] - 40], [m[0] - 26, m[1] - 24]], '#5e4c3e', 1.6); g.beginPath(); g.ellipse(m[0] - 36, m[1] - 38, 8, 6, -0.5, 0, 6.283); g.fillStyle = '#54443a'; g.fill(); g.stroke();
  poly([[m[0] - 30, m[1] - 46], [m[0] - 30, m[1] - 56], [m[0] - 26, m[1] - 46]], '#4a3a30', 1.2); poly([[m[0] - 25, m[1] - 44], [m[0] - 22, m[1] - 54], [m[0] - 21, m[1] - 43]], '#4a3a30', 1.2);
  line([m[0] + 21, m[1] - 28], [m[0] + 25, m[1] - 14], '#4a3a2a', 2); ell(m[0] - 39, m[1] - 39, 1.5, 1.5, '#1a1010');
  line([m[0] - 4, m[1] - 36], arm, '#3a2a1a', 1.6); if (lv >= 4) poly([[m[0] - 8, m[1] - 37], [m[0] + 8, m[1] - 37], [m[0] + 6, m[1] - 24], [m[0] - 6, m[1] - 24]], lv === 5 ? JADE : '#a83a2a', 1.2);
  jadeBasket(0.3, 0.95, lv); jadeBasket(0.5, 1.05, lv, false); jadeTable(0.2, 1.35, lv);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 1.88, 0.2); }

function drawGrindSheet(ctx){ drawVarSheet(ctx, 'Шліфувальня — 3 варіанти × 5 рівнів', [
  {n: 'A · Майстерня з точильним колесом', d: 'як зараз у грі: хата, кам’яне колесо над жолобом з водою, стіл із сирим і полірованим нефритом', f: [1, 2, 3, 4, 5].map(l => () => grA(l))},
  {n: 'B · Навіс із педальними кругами', d: 'довга відкрита майстерня, ряд пласких кругів з педаллю, у дворі сира брила нефриту', f: [1, 2, 3, 4, 5].map(l => () => grB(l))},
  {n: 'C · Барабан на кінному приводі', d: 'мул ходить по колу й крутить полірувальний барабан; нефрит у кошиках', f: [1, 2, 3, 4, 5].map(l => () => grC(l))},
]); }

// --- smeltvars.js
// ===== Плавильня: 3 варіанти × 5 рівнів =====
function ingot(x, y, z, hot = false){ const b = box(x, y, z, 0.12, 0.06, 5, hot ? '#ffb84a' : '#e6b84a', {t: hot ? '#ffe08a' : '#f6d878', r: hot ? '#e88a2a' : '#c0922e', lw: 1.2}); return b; }
function ingotStack(x, y, lv){ box(x, y, 0, 0.34, 0.22, 4, lv <= 2 ? '#6a4428' : lv === 3 ? '#8a8070' : '#e2dacc', {lw: 1.2}); for (let r = 0; r < 2 + (lv >= 3); r++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2 - (r === 2); j++) ingot(x + 0.03 + i * 0.15, y + 0.03 + j * 0.09, 4 + r * 5); }
function coalPile(x, y, r = 1, sd = 1){ seed(sd); const p = P(x, y, 0); ell(p[0], p[1], 28 * r, 12 * r, 'rgba(0,0,0,.25)'); for (let k = 0; k < 18 * r; k++){ const a = R(0, 6.28), d = Math.sqrt(R(0, 1)); const q = [p[0] + Math.cos(a) * 22 * r * d, p[1] + Math.sin(a) * 9 * r * d - (1 - d) * 12 * r]; ell(q[0], q[1], R(4, 6), R(3, 4.5), pick(['#2a2a2e', '#3a3a40', '#1e1e22', '#44444a']), 1); } }
function anvil(x, y, lv){ box(x - 0.06, y - 0.06, 0, 0.12, 0.12, 22, lv <= 3 ? '#5a3a22' : '#e2dacc', {lw: 1.5}); box(x - 0.13, y - 0.07, 22, 0.26, 0.14, 10, '#4a4a52', {t: '#6e6e78', lw: 1.6}); const h = P(x + 0.13, y, 27); poly([[h[0], h[1] - 4], [h[0] + 12, h[1] + 4], [h[0], h[1] + 6]], '#4a4a52', 1.2); if (lv === 5) line(P(x - 0.13, y + 0.07, 32), P(x + 0.13, y + 0.07, 32), GOLD, 1.6); }
function bellows(x, y, lv){ const p = P(x, y, 14); poly([[p[0] - 26, p[1] - 4], [p[0] + 16, p[1] - 16], [p[0] + 22, p[1] - 4], [p[0] - 20, p[1] + 10]], lv >= 4 ? '#8a5a3a' : '#6a4428', 1.8); poly([[p[0] - 22, p[1] - 10], [p[0] + 14, p[1] - 24], [p[0] + 18, p[1] - 16], [p[0] - 24, p[1] - 4]], '#a87a48', 1.6); line([p[0] + 20, p[1] - 10], [p[0] + 34, p[1] - 18], '#3a3a40', 3); }
function hotMouth(m, u0, v0, u1, v1){ poly(quadUV(m, u0, v0, u1, v1), '#2a140a', 2); const c = m((u0 + u1) / 2, (v0 + v1) / 2); glow(c[0], c[1], 56, 'rgba(255,140,40,A)', 0.55); poly(quadUV(m, u0 + (u1 - u0) * 0.12, v0 + (v1 - v0) * 0.1, u1 - (u1 - u0) * 0.12, v1 - (v1 - v0) * 0.35), '#ff8a2a', 0); poly(quadUV(m, u0 + (u1 - u0) * 0.3, v0 + (v1 - v0) * 0.15, u1 - (u1 - u0) * 0.3, v1 - (v1 - v0) * 0.55), '#ffd36a', 0); }
function furnace(x, y, w, d, h, lv){ let b;
  if (lv === 1){ b = box(x, y, 0, w, d, h, '#9a8a7a', {t: '#b0a090', lw: 2.2}); rubble(b.mL, 4, 5, '#a89888', 11); rubble(b.mR, 4, 5, '#8a7a6a', 12); }
  else if (lv === 2){ b = box(x, y, 0, w, d, h, '#a8644a', {t: '#b87a5a', lw: 2.2}); bricks(b.mL, 6, 6, '#6a3a2a', 1.1, 0.1); bricks(b.mR, 6, 6, '#5a2e22', 1.1, 0.1); }
  else if (lv === 3){ b = box(x, y, 0, w, d, h, '#7a7470', {t: '#8e8884', lw: 2.2}); bricks(b.mL, 4, 3, '#4a4440', 1.3, 0.05); bricks(b.mR, 4, 3, '#3a3430', 1.3, 0.05); }
  else { b = box(x, y, 0, w, d, h, '#ece6da', {t: '#f4f0e8', r: '#d2cabc', lw: 2.2}); bricks(b.mL, 3, 2, '#c8c0b2', 1.2); bricks(b.mR, 3, 2, '#b8b0a2', 1.2); box(x - 0.02, y - 0.02, h, w + 0.04, d + 0.04, 6, lv === 5 ? JADE : '#d8d0c2', {lw: 1.6}); if (lv === 5){ line(b.mL(0, 0.92), b.mL(1, 0.92), GOLD, 2); line(b.mR(0, 0.92), b.mR(1, 0.92), GOLD, 2); } }
  hotMouth(b.mR, 0.28, 0.12, 0.72, 0.55); return b; }
function stack(x, y, z, w, h, lv){ const c = lv === 1 ? '#8a7a6a' : lv === 2 ? '#9a5a40' : lv === 3 ? '#6a6460' : '#e8e2d6'; const ch = box(x, y, z, w, w, h, c, {lw: 2}); bricks(ch.mL, Math.round(h / 10), 2, shade(c, 0.6), 1.1); bricks(ch.mR, Math.round(h / 10), 2, shade(c, 0.5), 1.1);
  box(x - 0.03, y - 0.03, z + h, w + 0.06, w + 0.06, 7, lv === 5 ? GOLD : shade(c, 0.85), {lw: 1.8}); const t = P(x + w / 2, y + w / 2, z + h + 12); smoke(t[0], t[1]); }

// A: кам'яна піч з комином біля майстерні
function smA(lv){ const s = LVS[lv]; contact(0.12, 0.12, 1.78, 1.78); seed(61);
  const bx = 0.18, by = 0.2, bw = 0.62 * s, bd = 0.62 * s, z0 = lv >= 3 ? 8 : 0, H = 46 + lv * 3; if (lv >= 3) mBase(lv, bx - 0.02, by - 0.02, bw + 0.04, bd + 0.04, 8);
  const w = mWalls(lv, bx, by, z0, bw, bd, H, '#8a6442'); eaveShadow(w.mL); eaveShadow(w.mR); mWin(lv, w.mL, 0.2, 0.38, 0.55, 0.72); mDoor(lv, w.mR, 0.3, 0.65, 0.8);
  if (lv <= 3) mRoof(lv, bx, by, z0 + H, bw, bd, 30 + lv * 2); else mHip(lv, bx, by, z0 + H, bw, bd, 32);
  const fx = 1.0, fy = 0.22, fw = 0.62 + lv * 0.02, fd = 0.58, fh = 50 + lv * 3;
  furnace(fx, fy, fw, fd, fh, lv); stack(fx + 0.14, fy + 0.12, fh + (lv >= 4 ? 6 : 0), 0.26 + lv * 0.01, 52 + lv * 6, lv);
  bellows(fx + fw + 0.02, fy + fd + 0.12, lv);
  anvil(1.3, 1.15, lv); const sp = P(1.3, 1.15, 34); for (let k = 0; k < 5; k++) line(sp, [sp[0] + R(-14, 14), sp[1] - R(4, 14)], '#ffd36a', 1.2);
  coalPile(0.42, 1.25, 1, 3); ingotStack(0.85, 1.5, lv);
  cyl(1.65, 1.5, 0, 0.08, 20, lv <= 2 ? '#7a5232' : '#8a8a92', 'hoops');
  if (lv >= 2) mLamp(lv, 0.12, 1.88); if (lv === 5) mLamp(5, 1.88, 1.88); }

// B: кругла шахтна піч з міхами під навісом
function smB(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8); seed(67);
  // навіс-майстерня ззаду ліворуч
  const x = 0.2, y = 0.2, w = 0.8 * s, d = 0.6, ph = 50 + lv * 4, z0 = lv >= 3 ? 6 : 0; if (lv >= 3) mBase(lv, x - 0.03, y - 0.03, w + 0.06, d + 0.06, 6);
  mWalls(lv, x, y, z0, w, 0.08, ph + 12, '#8a6442'); mPost(lv, x + w, y, z0, ph + 12);
  const tb = box(x + 0.1, y + 0.18, z0, 0.5, 0.22, 22, lv <= 2 ? '#6a4428' : lv === 3 ? '#5a5a62' : '#e2dacc', {lw: 1.6}); for (let i = 0; i < 3; i++) ingot(x + 0.14 + i * 0.15, y + 0.24, z0 + 22, i === 0);
  for (const xx of [x, x + w]) mPost(lv, xx, y + d, z0, ph);
  if (lv <= 3) shedRoof(lv, x, y, z0 + ph + 14, w, d, z0 + ph); else roofHip(x, y, z0 + ph, w, d, 28, lv === 5 ? JADE : '#5a6a7a', {curve: true, lift: 8, ov: 0.1, rows: 5, trim: lv === 5 ? GOLD : '#d8d0c2', ribs: lv === 5});
  // кругла піч
  const cx = 1.4, cy = 0.62, r = 0.26, fh = 58 + lv * 4; const col = lv === 1 ? '#a8845a' : lv === 2 ? '#a8644a' : lv === 3 ? '#7a7470' : '#ece6da';
  drum(cx, cy, 0, r + 0.04, 10, shade(col, 0.8)); drum(cx, cy, 10, r, fh, col);
  const c0 = P(cx, cy, 10); const rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2;
  for (let k = 1; k < 5; k++){ g.beginPath(); g.ellipse(c0[0], c0[1] - fh * k / 5, rx, ry, 0, 0.1, Math.PI - 0.1); g.lineWidth = 1.2; g.strokeStyle = shade(col, 0.7); g.stroke(); }
  if (lv >= 4){ g.beginPath(); g.ellipse(c0[0], c0[1] - fh * 0.85, rx, ry, 0, 0, Math.PI); g.lineWidth = 3; g.strokeStyle = lv === 5 ? GOLD : '#8a8a92'; g.stroke(); }
  const top = cone(cx, cy, 10 + fh, r, 30, shade(col, 0.9)); drum(cx, cy, 10 + fh + 22, 0.08, 20 + lv * 3, shade(col, 0.8)); smoke(top[0] + 2, top[1] - 26 - lv * 3);
  // гаряче вічко
  const m = P(cx + 0.1, cy + 0.22, 22); poly([[m[0] - 10, m[1] + 6], [m[0] - 10, m[1] - 12], [m[0], m[1] - 18], [m[0] + 10, m[1] - 12], [m[0] + 10, m[1] + 4]], '#2a140a', 1.8); glow(m[0], m[1] - 6, 46, 'rgba(255,140,40,A)', 0.55); ell(m[0], m[1] - 4, 6, 8, '#ff9a2a'); ell(m[0], m[1] - 2, 3, 4, '#ffe08a');
  // міхи спереду ліворуч від печі
  bellows(cx - 0.22, cy + 0.45, lv);
  // купа деревного вугілля (тліюча)
  const kp = P(0.55, 1.35, 0); const kc = cone(0.55, 1.35, 0, 0.26, 40, '#5a4a3a', {lines: '#3a2a1a'}); for (let k = 0; k < 3; k++) ell(kp[0] + R(-14, 14), kp[1] - R(8, 26), 3, 2, '#ff8a2a'); smoke(kc[0] - 4, kc[1] - 4);
  coalPile(1.05, 1.45, 0.8, 5); ingotStack(1.35, 1.25, lv);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 0.12, 1.88); }

// C: ливарня: зала з вентиляцією на даху, тигель над вогнищем і піщані форми
function moldBed(x, y, lv, hot){ const b = box(x, y, 0, 0.5, 0.26, 6, '#c8a878', {t: '#d8bc8c', lw: 1.6}); if (lv >= 3) for (const m of [b.mL, b.mR]) line(m(0, 0.5), m(1, 0.5), shade('#c8a878', 0.7), 1);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++){ const q = quadUV(b.mT, 0.08 + i * 0.31, 0.15 + j * 0.45, 0.3 + i * 0.31, 0.45 + j * 0.45); poly(q, (hot && (i + j) % 2 === 0) ? '#ffb84a' : '#8a6a48', 1); if (hot && (i + j) % 2 === 0){ const c = b.mT(0.19 + i * 0.31, 0.3 + j * 0.45); glow(c[0], c[1], 16, 'rgba(255,170,60,A)', 0.45); } } }
function smC(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8); seed(71);
  const x = 0.15, y = 0.15, w = 1.25 * s, d = 0.62 * s, z0 = lv >= 3 ? 8 : 0, H = 56 + lv * 4; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 8);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#7a5a3c'); eaveShadow(wl.mL); eaveShadow(wl.mR);
  const gt = quadUV(wl.mL, 0.38, 0.1, 0.62, 0.92); poly(gt, '#2a140a', 1.8); const gc = wl.mL(0.5, 0.6); glow(gc[0], gc[1], 50, 'rgba(255,140,40,A)', 0.5); poly(quadUV(wl.mL, 0.42, 0.5, 0.58, 0.9), 'rgba(255,150,60,.55)', 0);
  mWin(lv, wl.mL, 0.08, 0.4, 0.26, 0.72); mWin(lv, wl.mL, 0.74, 0.4, 0.92, 0.72); mWin(lv, wl.mR, 0.3, 0.4, 0.7, 0.72);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d, 36 + lv * 2); else mHip(lv, x, y, z0 + H, w, d, 38);
  // ліхтар-вентиляція на гребені
  const vx = x + w * 0.5 - 0.12, vy = y + d / 2 - 0.1, vz = z0 + H + (lv <= 3 ? 30 + lv * 2 : 30); box(vx, vy, vz, 0.24, 0.2, 16, lv <= 3 ? '#5a3a22' : '#e8e2d6', {lw: 1.6}); if (lv <= 3) mRoof(lv, vx - 0.02, vy - 0.02, vz + 16, 0.28, 0.24, 12); else roofHip(vx - 0.02, vy - 0.02, vz + 16, 0.28, 0.24, 12, lv === 5 ? JADE : '#5a6a7a', {curve: true, lift: 4, ov: 0.04, rows: 2, trim: lv === 5 ? GOLD : '#d8d0c2'});
  const sv = P(vx + 0.12, vy + 0.1, vz + 34); smoke(sv[0], sv[1]);
  // вогнище з тиглем на тринозі
  const fx = 1.45, fy = 1.2; const fp = P(fx, fy, 0); ell(fp[0], fp[1], 30, 14, lv >= 3 ? '#7a7470' : '#6a5a4a', 1.8); ell(fp[0], fp[1] - 2, 22, 9, '#2a1a10'); for (let k = 0; k < 4; k++) ell(fp[0] + R(-12, 12), fp[1] - 2 + R(-3, 3), 5, 3, pick(['#ff8a2a', '#ffb84a', '#e85a2a'])); glow(fp[0], fp[1] - 10, 60, 'rgba(255,140,40,A)', 0.5);
  const fc = lv <= 2 ? '#3a3a40' : lv === 3 ? '#4a4a52' : lv === 4 ? '#e8e2d6' : '#f2ece2'; const tp = P(fx, fy, 64);
  for (const [dx, dy] of [[-0.28, -0.2], [0.3, -0.18]]) oline(P(fx + dx, fy + dy, 0), tp, fc, 3, 1.2);
  line(tp, P(fx, fy, 38), '#3a3a40', 1.6); const cr = P(fx, fy, 22); poly([[cr[0] - 12, cr[1] - 16], [cr[0] + 12, cr[1] - 16], [cr[0] + 8, cr[1]], [cr[0] - 8, cr[1]]], '#6a5a50', 1.6); ell(cr[0], cr[1] - 16, 12, 4, '#ffb84a', 1.4); ell(cr[0], cr[1] - 16, 6, 2, '#fff0a8');
  oline(P(fx + 0.02, fy + 0.3, 0), tp, fc, 3, 1.2); if (lv === 5) ell(tp[0], tp[1], 4, 4, GOLD, 1.2);
  // форми з піску й злитки
  moldBed(0.25, 1.05, lv, true); moldBed(0.25, 1.4, lv, false); ingotStack(0.9, 1.5, lv);
  cyl(0.95, 1.12, 0, 0.08, 20, lv <= 2 ? '#7a5232' : '#8a8a92', 'hoops'); coalPile(1.7, 0.95, 0.6, 7);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 0.12, 1.88); }

function drawSmeltSheet(ctx){ drawVarSheet(ctx, 'Плавильня — 3 варіанти × 5 рівнів', [
  {n: 'A · Кам’яна піч із комином', d: 'як зараз у грі: майстерня, велика піч з гарячим горлом і високим комином, міхи, ковадло, вугілля, злитки', f: [1, 2, 3, 4, 5].map(l => () => smA(l))},
  {n: 'B · Кругла шахтна піч', d: 'висока кругла піч з міхами, тліюча купа деревного вугілля, навіс із формами', f: [1, 2, 3, 4, 5].map(l => () => smB(l))},
  {n: 'C · Ливарня', d: 'зала з вентиляцією на гребені, тигель над вогнищем, піщані форми з розплавленим золотом', f: [1, 2, 3, 4, 5].map(l => () => smC(l))},
]); }

// --- jewelvars.js
// ===== Ювелірна майстерня: 3 варіанти × 5 рівнів =====
function gem(px, py, r = 8, col = '#5ad0e0'){ const d = shade(col, 0.72); poly([[px - r, py - r * 0.2], [px - r * 0.5, py - r * 0.8], [px + r * 0.5, py - r * 0.8], [px + r, py - r * 0.2], [px, py + r]], col, 1.4); poly([[px - r, py - r * 0.2], [px + r, py - r * 0.2], [px, py + r]], d, 0); line([px - r, py - r * 0.2], [px + r, py - r * 0.2], OL, 1.1); ell(px - r * 0.3, py - r * 0.5, r * 0.18, r * 0.12, 'rgba(255,255,255,.85)'); }
const GEMC = ['#5ad0e0', '#e05a7a', '#7be08f', '#f3c84a', '#a07ae0'];
// awning on the +y face (mL), from x0..x1 at height z, sticking out by `out`
function awningL(x0, x1, y, z, out, c1, c2, drop = 16){ const n = Math.max(3, Math.round((x1 - x0) * 10)); for (let i = 0; i < n; i++){ const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n; poly([P(a, y, z), P(b, y, z), P(b, y + out, z - drop), P(a, y + out, z - drop)], i % 2 ? c2 : c1, 1.2); poly([P(a, y + out, z - drop), P(b, y + out, z - drop), P(b, y + out, z - drop - 7), P(a, y + out, z - drop - 7)], shade(i % 2 ? c2 : c1, 0.8), 1.1); } }
function hangSign(x, y, z, lv, col = '#5ad0e0'){ const sp = P(x, y, z); const e = P(x, y + 0.24, z); line(sp, e, lv === 5 ? GOLD_D : '#3a2414', 3); const q = [e[0] - 4, e[1]]; line(q, [q[0], q[1] + 9], '#3a2414', 1.4); const b = [q[0], q[1] + 9];
  poly([[b[0] - 14, b[1]], [b[0] + 14, b[1]], [b[0] + 14, b[1] + 26], [b[0] - 14, b[1] + 26]], lv >= 4 ? '#f2ece2' : '#7a5232', 1.6); if (lv === 5) line([b[0] - 14, b[1] + 26], [b[0] + 14, b[1] + 26], GOLD, 2); gem(b[0], b[1] + 12, 8, col); }
function showcase(x, y, lv){ const c = lv <= 2 ? '#7a5232' : lv === 3 ? '#6a6a72' : lv === 4 ? '#ece6da' : '#f2ece2'; const st = box(x, y, 0, 0.26, 0.2, 20, c, {t: shade(c, 1.1), lw: 1.6}); if (lv === 5) line(st.mL(0, 0), st.mL(1, 0), GOLD, 1.8);
  const gl = box(x + 0.02, y + 0.02, 20, 0.22, 0.16, 16, 'rgba(190,226,236,.25)', {t: 'rgba(210,236,246,.35)', l: 'rgba(190,226,236,.25)', r: 'rgba(160,200,215,.3)', lw: 1.3});
  gem(...P(x + 0.08, y + 0.1, 24), 5, GEMC[0]); gem(...P(x + 0.17, y + 0.08, 24), 5, GEMC[1]); const m = gl.mL; line(m(0.15, 0.2), m(0.35, 0.8), 'rgba(255,255,255,.6)', 2); }
function flowerBox(m, u0, u1, v){ const a = m(u0, v), b = m(u1, v); poly([a, b, [b[0], b[1] + 7], [a[0], a[1] + 7]], '#7a5232', 1.2); for (let k = 0; k < 4; k++){ const t = (k + 0.5) / 4; const p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; ell(p[0], p[1] - 2, 4, 3, '#5a9a4a', 1); ell(p[0] + 1, p[1] - 4, 2, 2, pick(['#e05a7a', '#f3c84a', '#f2ece2'])); } }

// A: охайний дім з вивіскою, маркізою й вітриною
function jA(lv){ const s = LVS[lv]; contact(0.15, 0.15, 1.75, 1.75); seed(81);
  const x = 0.25, y = 0.25, w = 1.0 * s, d = 0.85 * s, z0 = lv >= 3 ? 10 : 6, H = 60 + lv * 4; mBase(Math.max(lv, 3), x - 0.03, y - 0.03, w + 0.06, d + 0.06, z0);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#b08a5a'); eaveShadow(wl.mL); eaveShadow(wl.mR);
  mWin(lv, wl.mL, 0.1, 0.32, 0.4, 0.75); mWin(lv, wl.mL, 0.6, 0.32, 0.9, 0.75); if (lv <= 3){ flowerBox(wl.mL, 0.1, 0.4, 0.78); flowerBox(wl.mL, 0.6, 0.9, 0.78); }
  mDoor(lv, wl.mR, 0.38, 0.64, 0.82); mWin(lv, wl.mR, 0.08, 0.38, 0.26, 0.72);
  const ac = lv === 5 ? [JADE, '#f2ece2'] : lv === 4 ? ['#5a6a8a', '#f2ece2'] : ['#3a6a9a', '#f3e3c3']; awningL(x + 0.05, x + w - 0.05, y + d, z0 + H * 0.82, 0.2, ...ac);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d, 44 + lv * 2, {gableWin: true}); else mHip(lv, x, y, z0 + H, w, d, 42);
  if (lv <= 2) chimney(x + 0.15, y + 0.15, z0 + H + 22, 30);
  hangSign(x + w, y + d * 0.75, z0 + H * 0.78, lv);
  showcase(0.4, 1.4, lv); if (lv >= 3) showcase(0.8, 1.48, lv);
  if (lv >= 4) for (const px of [1.45, 1.75]) mPot(lv, px, 1.75);
  if (lv >= 2) mLamp(lv, 1.6, 0.3); if (lv >= 3) mLamp(lv, 1.88, 1.88); }

// B: майстерня з великим світлим вікном і верстатом огранки надворі
function facetBench(x, y, lv){ const c = lv <= 2 ? '#7a5232' : lv === 3 ? '#6a4428' : lv === 4 ? '#ece6da' : '#f2ece2'; box(x, y, 0, 0.36, 0.22, 22, c, {t: shade(c, 1.15), lw: 1.6});
  const p = P(x + 0.12, y + 0.11, 22); g.beginPath(); g.ellipse(p[0], p[1] - 3, 12, 6, 0, 0, 6.283); g.fillStyle = '#c8ccd4'; g.fill(); g.lineWidth = 1.4; g.strokeStyle = OL; g.stroke(); ell(p[0], p[1] - 3, 2, 1, '#3a3a40');
  line(P(x + 0.26, y + 0.11, 22), P(x + 0.26, y + 0.11, 40), '#3a3a40', 1.6); gem(...P(x + 0.28, y + 0.12, 26), 5, GEMC[2]); const lp = P(x + 0.26, y + 0.11, 42); ell(lp[0], lp[1], 5, 3, '#ffe9a8', 1.2); glow(lp[0], lp[1] + 6, 20, 'rgba(255,230,150,A)', 0.35); }
function jB(lv){ const s = LVS[lv]; contact(0.12, 0.12, 1.78, 1.78); seed(87);
  const x = 0.2, y = 0.2, w = 0.95 * s, d = 0.8 * s, z0 = lv >= 3 ? 8 : 4, H = 66 + lv * 5; mBase(Math.max(lv, 3), x - 0.02, y - 0.02, w + 0.04, d + 0.04, z0);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#a07850'); eaveShadow(wl.mL); eaveShadow(wl.mR);
  // велике майстерне вікно в рамі на всю стіну
  const fr = quadUV(wl.mL, 0.08, 0.18, 0.92, 0.8); poly(fr, lv === 5 ? GOLD_D : lv === 4 ? '#d8d0c2' : '#3a2414', 2); const gl = quadUV(wl.mL, 0.11, 0.21, 0.89, 0.77); poly(gl, '#ffd98a', 0); const gm = fmap(gl[0], gl[1], gl[3]);
  for (let k = 1; k < 5; k++) line(gm(k / 5, 0), gm(k / 5, 1), lv >= 4 ? '#d8d0c2' : '#3a2414', 1.6); line(gm(0, 0.5), gm(1, 0.5), lv >= 4 ? '#d8d0c2' : '#3a2414', 1.6);
  poly([gm(0.05, 0.7), gm(0.95, 0.7), gm(0.95, 1), gm(0.05, 1)], 'rgba(90,60,30,.55)', 0); for (const u of [0.2, 0.5, 0.8]) ell(...gm(u, 0.62), 3, 3, GEMC[Math.floor(u * 5)]);
  glassPane(gl, 0.18); const c = gm(0.5, 0.5); glow(c[0], c[1] + 30, 70, 'rgba(255,210,120,A)', 0.3);
  mDoor(lv, wl.mR, 0.35, 0.62, 0.8); mWin(lv, wl.mR, 0.72, 0.38, 0.9, 0.7);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d, 40 + lv * 2); else mHip(lv, x, y, z0 + H, w, d, 40);
  // вивіска на стовпі біля входу
  const signP = () => { mPost(lv, 1.12, 1.25, 0, 72); hangSign(1.12, 1.25, 68, lv, lv === 5 ? '#7be08f' : '#5ad0e0'); };
  // навіс над верстатом огранки праворуч
  const bx = 1.3, by = 0.35; for (const yy of [by, by + 0.5]) mPost(lv, bx + 0.48, yy, 0, 54);
  facetBench(bx + 0.05, by + 0.12, lv);
  if (lv <= 3) shedRoof(lv, bx, by - 0.04, 62, 0.52, 0.55, 52); else roofHip(bx, by - 0.04, 54, 0.52, 0.55, 18, lv === 5 ? JADE : '#5a6a7a', {curve: true, lift: 5, ov: 0.05, rows: 3, trim: lv === 5 ? GOLD : '#d8d0c2'});
  showcase(0.45, 1.35, lv); signP(); crate(1.35, 1.5, 0, 0.14, '#9a6a3c'); if (lv >= 3) crate(1.52, 1.55, 0, 0.12, '#a87a48');
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 0.12, 1.88); }

// C: лавка-павільйон з прилавком і вітринами
function jC(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8); seed(91);
  // комора-майстерня ззаду
  const hx = 0.15, hy = 0.15, hw = 1.5 * s, hd = 0.42, z0 = lv >= 3 ? 8 : 4, H = 58 + lv * 4; mBase(Math.max(lv, 3), hx - 0.02, hy - 0.02, hw + 0.04, hd + 0.04, z0);
  const wl = mWalls(lv, hx, hy, z0, hw, hd, H, '#a07850'); mWin(lv, wl.mL, 0.06, 0.4, 0.18, 0.72); mWin(lv, wl.mL, 0.82, 0.4, 0.94, 0.72); mDoor(lv, wl.mR, 0.3, 0.7, 0.78);
  // полиці на задній стіні під павільйоном
  for (const v of [0.45, 0.7]){ const a = wl.mL(0.25, v), b = wl.mL(0.75, v); line(a, b, '#5a3a22', 3); for (let k = 0; k < 5; k++){ const t = (k + 0.5) / 5; gem(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 6, 5, GEMC[(k + (v > 0.5)) % 5]); } }
  if (lv <= 3) mRoof(lv, hx, hy, z0 + H, hw, hd, 26 + lv * 2); else mHip(lv, hx, hy, z0 + H, hw, hd, 28);
  // павільйон
  const px = 0.3, py = 0.6, pw = 1.2 * s, pd = 0.7, ph = 54 + lv * 3; box(px - 0.03, py, 0, pw + 0.06, pd + 0.03, z0 * 0.6, lv >= 4 ? '#e2dacc' : '#9a9080', {lw: 1.6});
  for (const xx of [px, px + pw]) mPost(lv, xx, py + 0.04, z0 * 0.6, ph);
  // прилавок
  const cc = lv <= 2 ? '#7a5232' : lv === 3 ? '#6a4428' : lv === 4 ? '#ece6da' : '#f2ece2'; const ct = box(px + 0.1, py + pd - 0.28, z0 * 0.6, pw - 0.2, 0.18, 24, cc, {t: shade(cc, 1.15), lw: 1.7}); if (lv === 5) line(ct.mL(0, 0), ct.mL(1, 0), GOLD, 2); if (lv <= 3) for (let k = 1; k < 4; k++) line(ct.mL(k / 4, 0), ct.mL(k / 4, 1), shade(cc, 0.7), 1.2);
  for (let k = 0; k < 3; k++){ const bx0 = px + 0.18 + k * (pw - 0.36) / 3; const gl = box(bx0, py + pd - 0.26, z0 * 0.6 + 24, 0.22, 0.14, 12, 'rgba(190,226,236,.25)', {t: 'rgba(210,236,246,.35)', l: 'rgba(190,226,236,.25)', r: 'rgba(160,200,215,.3)', lw: 1.2}); gem(...P(bx0 + 0.11, py + pd - 0.19, z0 * 0.6 + 27), 5, GEMC[(k * 2) % 5]); }
  for (const xx of [px, px + pw]) mPost(lv, xx, py + pd, z0 * 0.6, ph);
  const ac = lv === 5 ? [JADE, '#f2ece2'] : lv === 4 ? ['#5a6a8a', '#f2ece2'] : ['#a83a3a', '#f3e3c3'];
  const r = [P(px - 0.05, py, z0 * 0.6 + ph + 14), P(px + pw + 0.05, py, z0 * 0.6 + ph + 14), P(px + pw + 0.05, py + pd + 0.05, z0 * 0.6 + ph), P(px - 0.05, py + pd + 0.05, z0 * 0.6 + ph)]; poly(r, ac[0], 1.8);
  const rm = fmap(r[0], r[1], r[3]); for (let k = 1; k < 10; k += 2) poly([rm(k / 10, 0), rm((k + 1) / 10, 0), rm((k + 1) / 10, 1), rm(k / 10, 1)], ac[1], 0); path(r); stroke(1.8);
  { const a = r[3], b = r[2]; const n = 10; for (let k = 0; k < n; k++){ const t0 = k / n, t1 = (k + 1) / n; const q0 = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0], q1 = [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1]; g.beginPath(); g.moveTo(q0[0], q0[1]); g.lineTo(q1[0], q1[1]); g.quadraticCurveTo((q0[0] + q1[0]) / 2, (q0[1] + q1[1]) / 2 + 14, q0[0], q0[1]); g.fillStyle = k % 2 ? ac[1] : ac[0]; g.fill(); g.lineWidth = 1.2; g.strokeStyle = OL; g.stroke(); } }
  for (let k = 0; k < 6; k++){ const p = rm((k + 0.5) / 6, 1); ell(p[0], p[1] + 8, 4, 5, lv >= 3 ? '#ffe08a' : '#ffb84a', 1); glow(p[0], p[1] + 8, 14, 'rgba(255,220,140,A)', 0.35); }
  hangSign(px + pw, py + pd * 0.4, z0 * 0.6 + ph - 4, lv, GEMC[1]);
  showcase(0.4, 1.48, lv); if (lv >= 3) showcase(1.25, 1.5, lv);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 0.12, 1.88); }

function drawJewelSheet(ctx){ drawVarSheet(ctx, 'Ювелірна майстерня — 3 варіанти × 5 рівнів', [
  {n: 'A · Дім із вивіскою', d: 'як зараз у грі: охайний дім, смугаста маркіза, вивіска з самоцвітом, скляні вітрини біля входу', f: [1, 2, 3, 4, 5].map(l => () => jA(l))},
  {n: 'B · Майстерня зі світлим вікном', d: 'велике вікно на всю стіну, всередині видно верстак; самоцвіт на гребені й верстат огранки під навісом', f: [1, 2, 3, 4, 5].map(l => () => jB(l))},
  {n: 'C · Лавка з прилавком', d: 'відкритий павільйон із прилавком і скляними коробками, полиці з камінням, гірлянда ліхтариків', f: [1, 2, 3, 4, 5].map(l => () => jC(l))},
]); }

// --- pridevars.js
// ===== Дім гордості: 3 варіанти × 5 рівнів =====
function exItem(p, k){ if (k === 'vase'){ ell(p[0], p[1] - 9, 5, 8, '#c86a3a', 1.4); poly([[p[0] - 2.5, p[1] - 19], [p[0] + 2.5, p[1] - 19], [p[0] + 3, p[1] - 15], [p[0] - 3, p[1] - 15]], '#c86a3a', 1); }
  else if (k === 'neck'){ g.beginPath(); g.arc(p[0], p[1] - 12, 6, 0.2, Math.PI - 0.2); g.lineWidth = 2.4; g.strokeStyle = '#f3c84a'; g.stroke(); ell(p[0], p[1] - 6, 2.5, 2.5, '#e05a7a', 1); }
  else if (k === 'bowl'){ g.beginPath(); g.ellipse(p[0], p[1] - 7, 7, 3, 0, 0, Math.PI); g.lineTo(p[0] - 7, p[1] - 7); g.fillStyle = '#3fae74'; g.fill(); g.lineWidth = 1.3; g.strokeStyle = OL; g.stroke(); ell(p[0], p[1] - 7, 7, 2.5, '#5ac48a', 1.2); }
  else if (k === 'gem'){ gem(p[0], p[1] - 8, 6, '#5ad0e0'); }
  else { poly([[p[0] - 8, p[1] - 8], [p[0] + 8, p[1] - 11], [p[0] + 8, p[1] - 8], [p[0] - 8, p[1] - 5]], '#f2ece2', 1.2); line([p[0] - 6, p[1] - 6], [p[0] - 6, p[1]], OL, 1.4); line([p[0] + 6, p[1] - 9], [p[0] + 6, p[1] - 3], OL, 1.4); } }
function vitrine(m, u0, u1, items, lv){ const fr = lv === 5 ? GOLD_D : lv === 4 ? '#c9c0b0' : '#5a3a1a'; poly(quadUV(m, u0 - 0.03, 0.12, u1 + 0.03, 0.82), fr, 2); poly(quadUV(m, u0, 0.16, u1, 0.78), '#ffe6b0', 1.4);
  poly(quadUV(m, u0, 0.16, u1, 0.24), lv >= 4 ? '#f2ece2' : '#8a6040', 0); items.forEach((k, i) => exItem(m(u0 + (u1 - u0) * (0.28 + i * 0.44), 0.3), k));
  glassPane(quadUV(m, u0, 0.16, u1, 0.78), 0.12); glow(...m((u0 + u1) / 2, 0.45), 30, 'rgba(255,230,170,A)', 0.3); }
function banner(x, y, z, h, lv){ const fc = lv === 5 ? GOLD_D : '#3a2414'; const b = P(x, y, z); line(b, [b[0], b[1] - h], fc, 3); const t = [b[0], b[1] - h]; const col = lv >= 4 ? JADE : lv === 3 ? '#a83a3a' : '#3f8a62';
  g.beginPath(); g.moveTo(t[0], t[1] + 2); g.quadraticCurveTo(t[0] + 18, t[1] - 2, t[0] + 34, t[1] + 6); g.lineTo(t[0] + 30, t[1] + 28); g.quadraticCurveTo(t[0] + 16, t[1] + 22, t[0], t[1] + 30); g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = 2; g.strokeStyle = OL; g.stroke(); ell(t[0] + 16, t[1] + 15, 5, 5, '#f3c84a', 1.2); if (lv === 5) ell(t[0], t[1] - 3, 3.5, 3.5, GOLD, 1.2); }
function plinth(x, y, k, lv){ const c = lv <= 2 ? '#9a9080' : lv === 3 ? '#a39a8c' : '#efe9de'; const b = box(x - 0.08, y - 0.08, 0, 0.16, 0.16, 22, c, {lw: 1.6}); if (lv === 5) line(b.mL(0, 0), b.mL(1, 0), GOLD, 1.6); exItem(P(x, y, 22), k); }

// A: зала з вітринами і портиком (як зараз у грі)
function prA(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8); seed(101);
  const x = 0.18, y = 0.2, w = 1.2 * s, d = 1.1 * s, z0 = 10, H = 66 + lv * 6; mBase(Math.max(lv, 3), x - 0.05, y - 0.05, w + 0.3, d + 0.1, z0);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#b08a5a'); eaveShadow(wl.mL); eaveShadow(wl.mR);
  const it = ['vase', 'neck', 'bowl', 'gem', 'table']; vitrine(wl.mL, 0.08, 0.42, [it[0], it[2]], lv); vitrine(wl.mL, 0.58, 0.92, [it[1], it[3]], lv);
  mDoor(lv, wl.mR, 0.38, 0.62, 0.72); vitrine(wl.mR, 0.06, 0.28, [it[lv % 5]], lv); vitrine(wl.mR, 0.72, 0.94, [it[(lv + 2) % 5]], lv);
  // портик з колонами справа
  const ph = H - 4; for (const t of [0.12, 0.88]) mPost(lv, x + w + 0.18, y + d * t, z0, ph);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w + 0.24, d, 44 + lv * 3); else mHip(lv, x, y, z0 + H, w + 0.24, d, 46);
  for (let k = 0; k < 3; k++) box(x + w + 0.25 + k * 0.07, y + d * 0.35, 0, 0.07, d * 0.3, 10 - k * 3, lv >= 4 ? '#efe9de' : '#a8a092', {lw: 1.3});
  banner(0.3, 1.55, 0, 120 + lv * 6, lv);
  if (lv >= 3){ mPot(lv, 1.7, 0.2); mPot(lv, 1.72, 1.5); }
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv >= 4) mLamp(lv, 0.12, 1.0); }

// B: ярусна вежа гордості, з кожним рівнем вища
function prB(lv){ contact(0.1, 0.1, 1.8, 1.8); seed(107);
  const tiers = [1, 2, 2, 3, 3][lv - 1]; let x = 0.4, y = 0.4, w = 1.1, d = 1.1, z = 10; mBase(Math.max(lv, 3), x - 0.12, y - 0.12, w + 0.24, d + 0.24, z);
  const it = ['vase', 'neck', 'bowl', 'gem', 'table'];
  for (let t = 0; t < tiers; t++){ const H = t === 0 ? 58 : 40; const wl = mWalls(lv, x, y, z, w, d, H, '#a07850'); eaveShadow(wl.mL); eaveShadow(wl.mR);
    if (t === 0){ vitrine(wl.mL, 0.1, 0.42, [it[0], it[1]], lv); vitrine(wl.mL, 0.58, 0.9, [it[2], it[3]], lv); mDoor(lv, wl.mR, 0.36, 0.64, 0.75); }
    else { mWin(lv, wl.mL, 0.3, 0.3, 0.7, 0.75); mWin(lv, wl.mR, 0.3, 0.3, 0.7, 0.75); }
    z += H; const last = t === tiers - 1;
    if (last){ mHip(Math.max(lv, 2), x, y, z, w, d, 40 + lv * 2); const tp = P(x + w / 2, y + d / 2, z + 40 + lv * 2 + (lv >= 4 ? 8 : 0)); line(tp, [tp[0], tp[1] - 26], lv === 5 ? GOLD_D : '#3a2414', 2.6); ell(tp[0], tp[1] - 28, 5, 5, lv === 5 ? GOLD : '#c8a058', 1.3); }
    else { const col = ['', '#7a6a52', '#8a4a2a', '#6a6a70', '#5a6a7a', JADE][lv]; roofHip(x, y, z, w, d, 16, col, Object.assign({ov: 0.12, rows: 3}, lv >= 4 ? {curve: true, lift: 8, trim: lv === 5 ? GOLD : '#d8d0c2'} : {})); x += 0.14; y += 0.14; w -= 0.28; d -= 0.28; z += 4; }
  }
  plinth(0.3, 1.75, 'vase', lv); if (lv >= 3) plinth(1.75, 0.3, 'bowl', lv);
  banner(0.2, 0.25, 0, 110, lv); if (lv >= 2) banner(1.75, 1.65, 0, 90, lv);
  if (lv >= 2) mLamp(lv, 1.1, 1.85); if (lv >= 4) mLamp(lv, 1.85, 1.1); }

// C: павільйон-музей із садом експонатів на постаментах
function prC(lv){ const s = LVS[lv]; contact(0.1, 0.1, 1.8, 1.8); seed(113);
  const x = 0.15, y = 0.15, w = 1.55 * s, d = 0.6 * s, z0 = 10, H = 60 + lv * 5; mBase(Math.max(lv, 3), x - 0.03, y - 0.03, w + 0.06, d + 0.2, z0);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#b08a5a'); eaveShadow(wl.mR);
  const it = ['vase', 'neck', 'bowl', 'gem', 'table']; vitrine(wl.mL, 0.05, 0.25, [it[0]], lv); vitrine(wl.mL, 0.75, 0.95, [it[3]], lv); vitrine(wl.mR, 0.25, 0.75, [it[4], it[1]], lv);
  // галерея-колонада вздовж фасаду
  const gp = y + d + 0.16; const gl = quadUV(wl.mL, 0.4, 0, 0.6, 0.7); poly(gl, lv === 5 ? JADE_D : '#5a3418', 1.8);
  for (let k = 0; k <= 4; k++) mPost(lv, x + 0.05 + k * (w - 0.1) / 4, gp, z0, H - 6);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d + 0.2, 36 + lv * 2); else mHip(lv, x, y, z0 + H, w, d + 0.2, 38);
  // сад: доріжка, постаменти з виробами, фонтан на 4–5
  const path0 = [P(0.85, gp + 0.05, 0), P(1.05, gp + 0.05, 0), P(1.05, 1.95, 0), P(0.85, 1.95, 0)]; poly(path0, lv >= 4 ? '#e8e2d6' : lv === 3 ? '#a39a8c' : '#c8a878', 1.4);
  const ks = ['vase', 'bowl', 'neck', 'gem', 'table'];
  const spots = [[0.4, 1.2], [1.5, 1.2], [0.4, 1.65], [1.5, 1.65]].slice(0, 2 + Math.min(2, lv - 1));
  if (lv >= 4){ const f = P(0.95, 1.45, 0); ell(f[0], f[1], 34, 16, lv === 5 ? '#e8eee8' : '#e2dacc', 2); ell(f[0], f[1] - 2, 28, 12, '#4f8fb0', 1.2); line([f[0], f[1] - 4], [f[0], f[1] - 30], '#e2dacc', 5); for (const dx of [-10, 10]){ g.beginPath(); g.moveTo(f[0], f[1] - 30); g.quadraticCurveTo(f[0] + dx, f[1] - 40, f[0] + dx * 1.6, f[1] - 6); g.lineWidth = 1.6; g.strokeStyle = 'rgba(200,235,255,.8)'; g.stroke(); } if (lv === 5) ell(f[0], f[1] - 32, 4, 4, GOLD, 1.2); }
  spots.forEach(([px, py], i) => plinth(px, py, ks[i], lv));
  for (const [bx, by] of [[0.15, 1.95], [1.8, 1.0]]) { const p = P(bx, by, 0); seed(bx * 10); for (let k = 0; k < 4; k++) leafClump ? leafClump(p[0] + R(-12, 12), p[1] - R(4, 12), R(8, 11)) : 0; }
  banner(1.8, 0.2, 0, 120, lv);
  if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv >= 3) mLamp(lv, 0.12, 1.4); }

function drawPrideSheet(ctx){ drawVarSheet(ctx, 'Дім гордості — 3 варіанти × 5 рівнів', [
  {n: 'A · Зала з вітринами', d: 'як зараз у грі: зала з освітленими вітринами виробів, портик із колонами, стяг артілі', f: [1, 2, 3, 4, 5].map(l => () => prA(l))},
  {n: 'B · Ярусна вежа', d: 'вежа росте з рівнем (1 → 2 → 3 яруси), вітрини на першому поверсі, стяги й постаменти довкола', f: [1, 2, 3, 4, 5].map(l => () => prB(l))},
  {n: 'C · Музей із садом', d: 'довга галерея з колонадою, перед нею сад із виробами на постаментах; на 4–5 фонтан', f: [1, 2, 3, 4, 5].map(l => () => prC(l))},
]); }

// --- farmlv.js
// ===== Город і Поле: 5 рівнів (стиль обрано самостійно) =====
function bedBorder(x0, y0, x1, y1, lv){ if (lv === 1) return; const c = lv === 2 ? '#8a5a32' : lv === 3 ? '#9a9080' : '#ece6da'; const b = box(x0 - 0.03, y0 - 0.03, 0, x1 - x0 + 0.06, y1 - y0 + 0.06, 6, c, {lw: 1.4}); if (lv === 2) for (let k = 1; k < 5; k++) line(b.mL(k / 5, 0), b.mL(k / 5, 1), shade(c, 0.7), 1); if (lv === 5) line(b.mL(0, 0), b.mL(1, 0), GOLD, 1.6); }
function scarecrow(x, y, lv){ const p = P(x, y, 0); line(p, [p[0], p[1] - 62], '#6a4428', 3); line([p[0] - 18, p[1] - 44], [p[0] + 18, p[1] - 44], '#6a4428', 3);
  poly([[p[0] - 12, p[1] - 48], [p[0] + 12, p[1] - 48], [p[0] + 9, p[1] - 22], [p[0] - 9, p[1] - 22]], lv >= 4 ? '#3a6a9a' : '#a83a3a', 1.4); ell(p[0], p[1] - 56, 7, 7, '#e8c890', 1.4); poly([[p[0] - 12, p[1] - 60], [p[0] + 12, p[1] - 60], [p[0], p[1] - 72]], '#c8a050', 1.4); }
function toolShed(x, y, lv){ const w = mWalls(lv, x, y, 0, 0.32, 0.3, 34, '#8a6442'); mDoor(lv, w.mL, 0.25, 0.75, 0.8); if (lv <= 3) mRoof(lv, x, y, 34, 0.32, 0.3, 20); else mHip(lv, x, y, 34, 0.32, 0.3, 20); }
function gardenL(lv){ contact(0.2, 0.2, 1.6, 1.6); groundPatch(0.22, 0.22, 1.78, 1.78, 'rgba(90,55,30,.55)');
  mFence(lv, [0.2, 0.2], [1.8, 0.2]); mFence(lv, [0.2, 0.2], [0.2, 1.8]);
  if (lv >= 2) toolShed(1.38, 0.28, lv);
  const rows = [0.35, 0.62, 0.89, 1.16, 1.43]; const nx = lv >= 2 ? 1.3 : 1.65;
  rows.forEach((y, ri) => { const x1 = ri === 0 && lv >= 2 ? 1.28 : 1.65; bedBorder(0.35, y, x1, y + 0.22, lv); soilBed(0.35, y, x1, y + 0.22); seed(ri * 11 + 3); const n = Math.round((x1 - 0.45) / 0.21) + 1;
    for (let k = 0; k < n; k++){ const x = 0.45 + k * 0.21 + R(-0.03, 0.03); const [sx, sy] = P(x, y + 0.11, 9); if (ri === 4 && k > 3){ for (let q = 0; q < 3; q++) ell(sx + R(-8, 8), sy + R(-2, 3), 4, 3, '#c89a5a', 1.2); continue; }
      leafClump(sx, sy, ri % 2 ? 9 : 11); if (ri === 1 || ri === 3) for (let q = 0; q < 2; q++) ell(sx + R(-5, 5), sy - R(2, 8), 2.5, 2.5, ri === 1 ? '#e04a2a' : '#f3a83a', 1); } });
  if (lv <= 2) scarecrow(1.05, 1.72, lv); else { cyl(1.72, 1.35, 0, 0.08, 22, lv === 3 ? '#8a8a92' : '#e2dacc', lv === 3 ? 'hoops' : 'marble'); }
  mFence(lv, [0.2, 1.8], [1.1, 1.8]); mFence(lv, [1.8, 0.2], [1.8, 0.95]);
  const [wx, wy] = P(1.35, 1.92, 0); poly([[wx - 9, wy], [wx + 9, wy], [wx + 8, wy - 16], [wx - 8, wy - 16]], lv === 5 ? GOLD : '#7e8a92', 1.6); ell(wx, wy - 16, 8, 3, '#5e6a72', 1.4); oline([wx + 8, wy - 6], [wx + 20, wy - 18], lv === 5 ? GOLD : '#7e8a92', 3, 1.2);
  if (lv >= 3) mLamp(lv, 1.9, 1.9); }

function windmill(x, y, lv){ const col = lv === 4 ? '#ece6da' : lv === 5 ? '#f2ece2' : '#9a9080'; drum(x, y, 0, 0.2, 70, col); const top = cone(x, y, 70, 0.22, 34, lv === 5 ? JADE : lv === 4 ? '#5a6a7a' : '#7a3a2a', {rows: 3});
  const p = P(x, y, 70); poly([[p[0] - 6, p[1] - 30], [p[0] + 6, p[1] - 30], [p[0] + 6, p[1] - 12], [p[0] - 6, p[1] - 12]], '#3a2414', 1.2);
  const hub = P(x + 0.05, y + 0.22, 82); for (let k = 0; k < 4; k++){ const a = k * Math.PI / 2 + 0.4; const e = [hub[0] + Math.cos(a) * 52 * 0.7, hub[1] + Math.sin(a) * 52]; const n = [-(e[1] - hub[1]), e[0] - hub[0]]; const L = Math.hypot(...n); const o = [n[0] / L * 8, n[1] / L * 8];
    line(hub, e, '#5a3a22', 2.4); poly([[hub[0] + (e[0] - hub[0]) * 0.25, hub[1] + (e[1] - hub[1]) * 0.25], e, [e[0] + o[0], e[1] + o[1]], [hub[0] + (e[0] - hub[0]) * 0.25 + o[0], hub[1] + (e[1] - hub[1]) * 0.25 + o[1]]], lv === 5 ? '#e8f4ec' : '#f2ece2', 1.2); }
  ell(hub[0], hub[1], 4, 4, lv === 5 ? GOLD : '#3a3a40', 1.2); }
function fieldL(lv){ contact(0.1, 0.15, 2.8, 1.7); groundPatch(0.12, 0.15, 2.9, 1.85, 'rgba(120,80,35,.5)');
  if (lv >= 2){ mFence(lv, [0.1, 0.12], [2.9, 0.12]); mFence(lv, [0.1, 0.12], [0.1, 1.88]); }
  if (lv >= 2){ const x = 2.3, y = 0.22, w = 0.55, d = 0.42, z0 = lv >= 3 ? 6 : 0; if (lv >= 3) mBase(lv, x - 0.02, y - 0.02, w + 0.04, d + 0.04, 6); const wl = mWalls(lv, x, y, z0, w, d, 40, '#8a6442'); mDoor(lv, wl.mL, 0.3, 0.7, 0.85); mWin(lv, wl.mR, 0.3, 0.4, 0.7, 0.7); if (lv <= 3) mRoof(lv, x, y, z0 + 40, w, d, 26); else mHip(lv, x, y, z0 + 40, w, d, 26); }
  const nr = 6; for (let k = 0; k < nr; k++) wheatRow(0.2, 2.05, 0.2 + k * 0.27, 0.22, 34 + lv * 2, 40 + k);
  seed(5); for (let k = 0; k < 100; k++){ const p = P(R(2.15, 2.85), R(0.75, 1.8), 0); line(p, [p[0] + R(-1, 1), p[1] - R(3, 6)], pick(['#c8a050', '#a8822e']), 1); }
  if (lv >= 3){ const pt = [P(2.1, 0.7, 0), P(2.25, 0.7, 0), P(2.25, 1.9, 0), P(2.1, 1.9, 0)]; poly(pt, lv >= 4 ? '#e8e2d6' : '#a39a8c', 1.3); }
  for (const [x, y] of [[2.45, 0.85], [2.65, 1.2], [2.4, 1.45]]) sheaf(x, y, 0.95);
  if (lv >= 4) windmill(2.65, 1.65, lv); else if (lv === 3) cartAt(2.45, 1.7, 0, '#d8b860'); else scarecrow(2.7, 1.6, lv);
  if (lv >= 2) mLamp(lv, 0.1, 1.95); }

function drawFarmLvSheet(ctx){ drawVarSheet(ctx, 'Город і Поле — 5 рівнів', [
  {n: 'Город', d: 'грядки з бортиками з дошки → каменю → мармуру, комора для інструменту, огорожа за рівнем', f: [1, 2, 3, 4, 5].map(l => () => gardenL(l))},
  {n: 'Поле (3×2, зменшено)', d: 'зерносклад з рівня 2, кам’яна доріжка з 3, вітряк з 4', f: [1, 2, 3, 4, 5].map(l => () => { g.save(); g.scale(0.68, 0.68); g.translate(-20, 60); fieldL(l); g.restore(); })},
]); }

// --- haulvars.js
// ===== Носій: хатка носіїв з кошиками й коромислами, 5 рівнів (без візків) =====
function wBasket(x, y, z, r = 0.08, h = 16, fill = 'veg'){ const c = P(x, y, z), rx = r * ISO.HW * Math.SQRT2, ry = r * ISO.HH * Math.SQRT2;
  g.beginPath(); g.ellipse(c[0], c[1], rx * 0.8, ry * 0.8, 0, 0, Math.PI); g.lineTo(c[0] - rx, c[1] - h); g.ellipse(c[0], c[1] - h, rx, ry, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = '#b08a52'; g.fill(); stroke(1.8);
  for (let k = 1; k < 3; k++){ const t = k / 3; g.beginPath(); g.ellipse(c[0], c[1] - h * t, rx * (0.8 + 0.2 * t), ry * (0.8 + 0.2 * t), 0, 0.15, Math.PI - 0.15); g.lineWidth = 1.1; g.strokeStyle = '#7a5a32'; g.stroke(); }
  for (let k = -2; k <= 2; k++){ const u = k / 2.6; line([c[0] + rx * 0.8 * u, c[1] + ry * 0.8 * Math.sqrt(1 - u * u)], [c[0] + rx * u, c[1] - h + ry * Math.sqrt(1 - u * u)], '#8a6a3a', 1); }
  ell(c[0], c[1] - h, rx, ry, '#7a5a32', 1.6);
  const fc = {veg: ['#c89a5a', '#d8aa6a'], ore: ['#8a8070', '#a39a8c'], jade: ['#3fae74', '#5ac48a'], logs: ['#a87a48', '#8a5a32']}[fill]; if (fc) for (let k = 0; k < 4; k++) ell(c[0] + (k - 1.5) * rx * 0.4, c[1] - h - 2 - (k % 2) * 2, rx * 0.3, ry * 0.45, fc[k % 2], 1); }
function yoke(a, b, fillA = 'veg', fillB = 'ore'){ // коромисло, сперте на стіну: a, b — кінці на екрані
  const hang = (p, f) => { line(p, [p[0] - 7, p[1] + 16], '#5a3a22', 1.2); line(p, [p[0] + 7, p[1] + 16], '#5a3a22', 1.2); const q = [p[0], p[1] + 30]; g.beginPath(); g.moveTo(q[0] - 9, q[1] - 14); g.lineTo(q[0] - 7, q[1]); g.quadraticCurveTo(q[0], q[1] + 4, q[0] + 7, q[1]); g.lineTo(q[0] + 9, q[1] - 14); g.closePath(); g.fillStyle = '#b08a52'; g.fill(); stroke(1.5); line([q[0] - 8, q[1] - 7], [q[0] + 8, q[1] - 7], '#7a5a32', 1); };
  hang(a, fillA); g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 8, b[0], b[1]); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3.4; g.strokeStyle = '#c8955a'; g.stroke(); hang(b, fillB); }
function signPost(x, y, lv){ const c = lv <= 2 ? '#6a4428' : lv === 3 ? '#5a5a62' : lv === 4 ? '#ece6da' : '#f2ece2'; poleZ(x, y, 0, 70, 0.05, c); const t = P(x, y, 66);
  const board = (dy, dir, col) => { const y0 = t[1] + dy; poly([[t[0], y0], [t[0] + 30 * dir, y0 + 3], [t[0] + 38 * dir, y0 + 9], [t[0] + 30 * dir, y0 + 15], [t[0], y0 + 12]], col, 1.5); };
  board(0, 1, lv === 5 ? JADE : '#a87a48'); board(18, 1, lv >= 4 ? '#e8e2d6' : '#9a6a3c'); ell(t[0], t[1] - 4, 4, 4, lv === 5 ? GOLD : shade(c, 0.8), 1.2); }
function haulL(lv){ const s = LVS[lv]; contact(0.15, 0.15, 1.7, 1.7); seed(121);
  const x = 0.25, y = 0.22, w = 0.95 * s, d = 0.72 * s, z0 = lv >= 3 ? 8 : 2, H = 50 + lv * 4; mBase(Math.max(2, lv), x - 0.03, y - 0.03, w + 0.06, d + 0.06, z0);
  const wl = mWalls(lv, x, y, z0, w, d, H, '#a07850'); eaveShadow(wl.mL); eaveShadow(wl.mR);
  mWin(lv, wl.mL, 0.1, 0.36, 0.32, 0.72); mDoor(lv, wl.mL, 0.42, 0.62, 0.8); mWin(lv, wl.mL, 0.72, 0.36, 0.92, 0.72);
  // кошики на гачках уздовж правої стіни
  for (const u of [0.2, 0.45, 0.7]){ const p = wl.mR(u, 0.25); line([p[0], p[1] - 4], [p[0], p[1] + 2], '#3a2414', 2); g.beginPath(); g.moveTo(p[0] - 9, p[1] + 2); g.lineTo(p[0] - 7, p[1] + 16); g.quadraticCurveTo(p[0], p[1] + 20, p[0] + 7, p[1] + 16); g.lineTo(p[0] + 9, p[1] + 2); g.closePath(); g.fillStyle = '#b08a52'; g.fill(); stroke(1.4); line([p[0] - 8, p[1] + 9], [p[0] + 8, p[1] + 9], '#7a5a32', 1); }
  // коромисло, сперте на стіну
  yoke(wl.mR(0.82, 0.55), wl.mR(0.98, 0.15));
  // ґанок з навісом над дверима
  const ac = lv === 5 ? [JADE, '#f2ece2'] : lv === 4 ? ['#5a6a8a', '#f2ece2'] : lv === 3 ? ['#8a4a2a', '#e8d8b8'] : ['#a87a48', '#e8d0a0'];
  if (lv >= 3){ for (const u of [0.36, 0.68]) mPost(lv, x + w * u, y + d + 0.2, z0, H * 0.72); }
  awningL(x + w * 0.34, x + w * 0.7, y + d, z0 + H * 0.78, 0.22, ...ac);
  if (lv <= 3) mRoof(lv, x, y, z0 + H, w, d, 34 + lv * 2); else mHip(lv, x, y, z0 + H, w, d, 36);
  if (lv <= 2) chimney(x + 0.15, y + 0.15, z0 + H + 20, 26);
  // вивіска з кошиком над ґанком
  const sg = wl.mL(0.52, 0.97); poly([[sg[0] - 18, sg[1] - 14], [sg[0] + 18, sg[1] - 6], [sg[0] + 18, sg[1] + 8], [sg[0] - 18, sg[1]]], lv >= 4 ? '#f2ece2' : '#7a5232', 1.5); ell(sg[0], sg[1] - 2, 7, 5, '#c8955a', 1.2); if (lv === 5) line([sg[0] - 18, sg[1]], [sg[0] + 18, sg[1] + 8], GOLD, 1.8);
  // двір: стос порожніх кошиків, повні кошики з різним добром, лавка, вказівник
  const bk = [[0.45, 1.25, 'veg'], [0.62, 1.32, 'logs']]; if (lv >= 2) bk.push([0.78, 1.2, 'ore']); if (lv >= 3) bk.push([0.55, 1.5, 'veg']); if (lv >= 4) bk.push([0.75, 1.48, 'jade']);
  for (const [bx, by, f] of bk.sort((a, b) => a[0] + a[1] - b[0] - b[1])) wBasket(bx, by, 0, 0.08, 16, f);
  signPost(1.72, 0.32, lv);
  for (let k = 0; k < 3 + Math.min(2, lv - 1); k++) wBasket(1.55, 1.0, k * 8, 0.085, 10, null);
  if (lv >= 2){ const bc = lv <= 3 ? '#7a5232' : '#e8e2d6'; box(1.1, 1.5, 0, 0.42, 0.12, 16, bc, {t: shade(bc, 1.15), lw: 1.5}); wBasket(1.25, 1.56, 16, 0.06, 10, 'veg'); }
  if (lv >= 3){ mPot(lv, 0.2, 1.05); } if (lv >= 2) mLamp(lv, 1.88, 1.88); if (lv === 5) mLamp(5, 0.12, 1.9); }

function drawHaulSheet(ctx){ drawVarSheet(ctx, 'Носій — 5 рівнів', [
  {n: 'Хатка носія', d: 'хатка носіїв: кошики на гачках, коромисло, ґанок із навісом, двір з кошиками різного добра, вказівник', f: [1, 2, 3, 4, 5].map(l => () => haulL(l))},
]); }

// ---- підключення до гри: кожна будівля має свою модель на кожен рівень ----
const ser = (a) => (lv) => a[Math.max(1, Math.min(5, lv || 1))]();
const VM = {
  garden: gardenL, coop: cA2, field: fieldL, greenhouse: gC, apiary: aC, wcHut: lB, woodshed: dA, carpentry: tA, wtower: wA, well: kA, cellar: pA,
  mason: mA, saw: sA, grinder: grA, smelter: smB, jeweler: jC, pride: prB, hauler: haulL,
  store: ser([null, sA1, sA2, sA3, sA4, sA5]), oreStore: ser([null, sB1, sB2, sB3, sB4, sB5]), granary: ser([null, sC1, sC2, sC3, sC4, sC5]),
  house: ser([null, hA1, hA2, hA3, hA4, hA5b]),
};
window.VM = VM;
const wrap = (fn) => (lv) => { const zs = Z; Z = () => 0; try { fn(lv || 1); } finally { Z = zs; } };
// склади: три окремі будівлі
SHOP.store.n = 'Амбар'; SHOP.store.desc = 'Місткість +40 (товари й дерево)';
Object.assign(SHOP.store, {w: 2, d: 2, s: 0.5});
SHOP.oreStore = {n: 'Рудний склад', w: 2, d: 2, s: 0.5, cost: 180, cap: 40, desc: 'Місткість +40 (порода, руда, камені)'};
SHOP.granary = {n: 'Зерносховище', w: 2, d: 2, s: 0.5, cost: 160, cap: 40, desc: 'Місткість +40 (їжа)'};
BKIND.storage.name = 'Амбар';
BKIND.oreStore = {name: 'Рудний склад', fw: 1, fd: 1}; BKIND.granary = {name: 'Зерносховище', fw: 1, fd: 1};
for (const [k, m] of Object.entries(VM)){
  if (k === 'house') continue;
  const it = SHOP[k]; if (!it) continue; it.f = wrap(m);
  const bk = BKIND[k === 'store' ? 'storage' : k]; if (!bk) continue;
  bk.draw = (x, y, lv) => drawModelAt(it, x, y, lv); bk.lvDraw = true;
}
const HOUSE = {s: 0.5, f: wrap(VM.house)};
for (const k of ['hutRust', 'hutSmall', 'hutBig']){ const bk = BKIND[k]; if (!bk) continue; bk.draw = (x, y, lv) => drawModelAt(HOUSE, x, y, lv); bk.lvDraw = true; }
// тест: ?test=40&lv=N — ставить усі будівлі на ділянку одного рівня (ext=3) для скріншоту
window.selfTest40 = function(){ const q = new URLSearchParams(location.search); hideMenu(); S = fresh(); S.tut = 99; const lv = +(q.get('lv') || 1); PICKED = 'bohdan'; rent(q.get('plot') || 'ledge'); S.coins = 99999;
  S.ext = 3; setPlot(S.plot); syncBuildings(); defaultView(); npcInit();
  for (const b of S.b) b.lv = lv;
  const ks = (q.get('ks') || 'pride,field,greenhouse,coop,garden,apiary,wcHut,woodshed,carpentry,mason,saw,grinder,smelter,jeweler,cellar,oreStore,granary,wtower,well,hauler').split(',');
  let n = 0, miss = []; for (const k of ks){ const b = placeAuto(k); if (b){ b.lv = lv; n++; } else miss.push(k); }
  syncBuildings(); rerender(); if (q.get('z')){ view.z = +q.get('z'); applyView(); } document.title = 'T40 lv=' + lv + ' placed=' + n + ' miss=' + miss.join(',') + ' total=' + S.b.length; console.log(document.title); const t = document.getElementById('tut'); if (t) t.remove(); sheet(); };
addEventListener('load', () => { if (new URLSearchParams(location.search).get('test') === '40') setTimeout(selfTest40, 700); });
// тест: ?test=41 — запас готового росте з рівнем, носій забирає (глава 2)
window.selfTest41 = function(){ const out = []; hideMenu(); S = fresh(); S.tut = 99; PICKED = 'bohdan'; rent('ledge'); S.coins = 9999; const t = document.getElementById('tut'); if (t) t.remove();
  SC().n = 1; out.push('locked1=' + chLocked(SHOP.hauler)); SC().n = 2; out.push('locked2=' + chLocked(SHOP.hauler));
  const g0 = placeAuto('garden'); g0.lv = 3; for (let i = 0; i < 400; i++) tick(0.5); out.push('st=' + g0.st + '/' + stCap(g0) + ' p=' + g0.p.toFixed(2));
  const v0 = S.res.veg; const h = placeAuto('hauler'); h.lv = 5; tick(5.1); out.push('haul veg ' + v0 + '->' + S.res.veg + ' st=' + g0.st);
  g0.lv = 1; g0.st = 0; g0.ready = false; g0.p = 0; for (let i = 0; i < 400; i++){ const hh = h.ht; h.ht = 0; tick(0.5); } out.push('lv1 st=' + g0.st);
  if (new URLSearchParams(location.search).get('st')){ g0.lv = 3; g0.st = 3; g0.ready = true; h.ht = -999; }
  syncBuildings(); rerender(); document.title = 'T41 ' + out.join(' | '); console.log(document.title); setTimeout(() => console.log('LATER ' + mode + ' ' + JSON.stringify(S.b.map(b => [b.kind, b.st, b.ready, b.lv]))), 3000); if (new URLSearchParams(location.search).get('tap')) tapBuilding(g0); };
addEventListener('load', () => { if (new URLSearchParams(location.search).get('test') === '41') setTimeout(selfTest41, 700); });
})();
