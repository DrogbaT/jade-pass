// ===== Ескізи: міські будинки, повозки, карти міст на рівнині =====
// local model coords: a 2×2 plate, z in px (same as catalog.js)
function tileRoof(fm, col, rows = 6){ for (let r = 1; r <= rows; r++){ const v = r / (rows + 0.2); line(fm(0, v), fm(1, v), shade(col, 0.72), 1.5); for (let k = 0; k < 12; k++){ const u = (k + (r % 2) * 0.5) / 12; line(fm(u, v - 1 / (rows + 0.2)), fm(u, v), shade(col, 0.78), 1.1); } } }
function stoneWalls(x, y, z, w, d, h, col = '#b8ae9e', rows = 5){ const s = box(x, y, z, w, d, h, col, {noTop: true, l: shade(col, 1.05), r: shade(col, 0.78)}); bricks(s.mL, rows, Math.max(3, Math.round(w * 6)), shade(col, 0.72), 1.3, 0.1); bricks(s.mR, rows, Math.max(3, Math.round(d * 6)), shade(col, 0.6), 1.3, 0.1); faceGrad(s.mL); faceGrad(s.mR, 'rgba(0,0,0,0)', 'rgba(20,8,4,.3)'); path(quadUV(s.mL, 0, 0, 1, 1)); stroke(2.2); path(quadUV(s.mR, 0, 0, 1, 1)); stroke(2.2); return s; }
function awning(m, u0, u1, v, depth, c1, c2){ // striped awning sticking out of a face map m (u along face, v up); depth in px down-forward
  const n = 6; for (let i = 0; i < n; i++){ const a = u0 + (u1 - u0) * i / n, b = u0 + (u1 - u0) * (i + 1) / n; const p0 = m(a, v), p1 = m(b, v); poly([p0, p1, [p1[0] + depth * 0.55, p1[1] + depth * 0.5], [p0[0] + depth * 0.55, p0[1] + depth * 0.5]], i % 2 ? c1 : c2, 1.6); }
  const pa = m(u0, v), pb = m(u1, v); for (let i = 0; i <= n; i++){ const t = i / n; const x = pa[0] + (pb[0] - pa[0]) * t + depth * 0.55, y = pa[1] + (pb[1] - pa[1]) * t + depth * 0.5; ell(x, y + 3, 4, 4, i % 2 ? c1 : c2, 1.2); } }
function awningY(x, y0, y1, z, out, c1, c2){ // awning on the +x face from y0..y1 at height z, sticking out by `out` world units
  const n = 6; for (let i = 0; i < n; i++){ const a = y0 + (y1 - y0) * i / n, b = y0 + (y1 - y0) * (i + 1) / n; poly([P(x, a, z), P(x, b, z), P(x + out, b, z - 14), P(x + out, a, z - 14)], i % 2 ? c1 : c2, 1.6); }
  for (let i = 0; i < n; i++){ const a = y0 + (y1 - y0) * (i + 0.5) / n; const p = P(x + out, a, z - 14); g.beginPath(); g.arc(p[0], p[1], 6, 0, Math.PI); g.fillStyle = i % 2 ? c2 : c1; g.fill(); stroke(1.2); } }
function hangSign(x, y, z, txt, col = '#8a5a30'){ const p = P(x, y, z); line(p, [p[0] + 26, p[1] + 13], '#3a2414', 3); const q = [p[0] + 14, p[1] + 7]; line(q, [q[0], q[1] + 10], '#3a2414', 1.5); line([q[0] + 10, q[1] + 5], [q[0] + 10, q[1] + 15], '#3a2414', 1.5); poly([[q[0] - 6, q[1] + 10], [q[0] + 16, q[1] + 21], [q[0] + 16, q[1] + 41], [q[0] - 6, q[1] + 30]], col, 1.8); g.save(); g.translate(q[0] + 5, q[1] + 26); g.transform(1, 0.5, 0, 1, 0, 0); g.fillStyle = '#f3d77a'; g.font = '900 13px Rubik, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 0); g.restore(); }
function tSack(x, y, z, s = 1, col = '#c8b07a'){ const [px, py] = P(x, y, z); ell(px + 3, py + 2, 12 * s, 5 * s, 'rgba(30,14,6,.35)'); g.beginPath(); g.moveTo(px - 10 * s, py); g.quadraticCurveTo(px - 13 * s, py - 18 * s, px - 4 * s, py - 22 * s); g.lineTo(px + 4 * s, py - 22 * s); g.quadraticCurveTo(px + 13 * s, py - 18 * s, px + 10 * s, py); g.closePath(); g.fillStyle = col; g.fill(); stroke(1.8); line([px - 4 * s, py - 22 * s], [px + 4 * s, py - 24 * s], '#6a4a2a', 2); }
function lantern(x, y, z){ const p = P(x, y, z); line(p, [p[0], p[1] - 40], '#2a1a10', 3); line([p[0], p[1] - 40], [p[0] + 12, p[1] - 40], '#2a1a10', 2.5); glow(p[0] + 12, p[1] - 30, 30, 'rgba(255,190,90,A)', 0.5); poly([[p[0] + 7, p[1] - 36], [p[0] + 17, p[1] - 36], [p[0] + 15, p[1] - 24], [p[0] + 9, p[1] - 24]], '#ffcf6a', 1.6); }
function flowerBox(m, u0, u1, v){ const a = m(u0, v), b = m(u1, v); poly([a, b, [b[0], b[1] + 7], [a[0], a[1] + 7]], '#6a4428', 1.4); for (let i = 0; i < 6; i++){ const t = (i + 0.5) / 6; const x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; ell(x, y - 3, 3.5, 3, pick(['#e0445a', '#f3c84a', '#e87ad0']), 1); ell(x + 2, y - 1, 3, 2, '#5a8a3a'); } }

// ---------- town buildings ----------
function mTownhouse(){ // Міська кам'яниця: кам'яний перший поверх, дерев'яний другий, черепиця
  contact(0.25, 0.3, 1.4, 1.2); seed(101);
  const s = stoneWalls(0.3, 0.35, 0, 1.3, 1.1, 62, '#c4b8a4');
  windowOn(s.mL, 0.1, 0.3, 0.3, 0.75); windowOn(s.mL, 0.7, 0.3, 0.9, 0.75); doorOn(s.mL, 0.42, 0.58, 0.82, '#5a2a1a'); doorOn(s.mR, 0.35, 0.6, 0.8, '#4a3a2a');
  line(s.mL(0, 1), s.mL(1, 1), '#8a7a62', 5); line(s.mR(0, 1), s.mR(1, 1), '#6a5a4a', 5);
  const u = walls(0.28, 0.33, 62, 1.34, 1.14, 58, '#e8dcc0', 0); // plastered upper floor with timber frame
  for (const m of [u.mL, u.mR]){ for (const t of [0.02, 0.33, 0.66, 0.98]) line(m(t, 0), m(t, 1), '#5a3a22', 4); line(m(0, 0.05), m(1, 0.05), '#5a3a22', 4); line(m(0, 0.95), m(1, 0.95), '#5a3a22', 4); line(m(0.02, 0.05), m(0.33, 0.95), '#5a3a22', 3); line(m(0.66, 0.95), m(0.98, 0.05), '#5a3a22', 3); }
  windowOn(u.mL, 0.42, 0.25, 0.58, 0.75); windowOn(u.mR, 0.12, 0.25, 0.3, 0.75); windowOn(u.mR, 0.7, 0.25, 0.88, 0.75); flowerBox(u.mL, 0.4, 0.6, 0.22); flowerBox(u.mR, 0.68, 0.9, 0.22);
  const fm = roofX(0.28, 0.33, 120, 1.34, 1.14, 70, '#b5523a', {wall: '#e8dcc0', gableWin: true});
  chimney(0.5, 0.5, 150, 44, '#9a8a7a'); hangSign(1.64, 0.5, 70, '⚒');
}
function mMerchant(){ // Купецька лавка з навісом і товаром
  contact(0.25, 0.25, 1.4, 1.3); seed(102);
  const w = walls(0.3, 0.3, 0, 1.1, 1.1, 70, '#a8784a', 8);
  windowOn(w.mL, 0.15, 0.38, 0.4, 0.72); windowOn(w.mL, 0.6, 0.38, 0.85, 0.72);
  poly(quadUV(w.mR, 0.12, 0.05, 0.88, 0.72), '#3a2a1e', 2);
  // counter with goods in the shop window
  box(1.4, 0.42, 0, 0.14, 0.86, 28, '#8a5a34', {t: '#b07a48', lw: 2});
  for (let k = 0; k < 6; k++){ const p = P(1.47, 0.5 + k * 0.13, 30); ell(p[0], p[1] - 4, 6, 5, pick(['#e0844a', '#f3c84a', '#6ab04a', '#c94a3a']), 1.3); }
  awningY(1.4, 0.32, 1.38, 66, 0.32, '#c94a3a', '#f3e3c3');
  roofX(0.3, 0.3, 70, 1.1, 1.1, 56, '#7a6a5a', {wall: '#a8784a'}); chimney(0.45, 0.45, 100, 36);
  barrel(1.75, 1.5, 0); tSack(1.6, 1.65, 0); tSack(1.75, 1.75, 0, 0.9, '#d8c08a'); crate(0.4, 1.55, 0, 0.18); crate(0.62, 1.6, 0, 0.14, '#8a5a30'); hangSign(1.42, 1.45, 78, '₴', '#6a3a1a');
}
function mBank(){ // Банк: колонада, фронтон, золота монета
  contact(0.15, 0.15, 1.6, 1.5); seed(103);
  const st = box(0.12, 0.12, 0, 1.56, 1.56, 12, '#a8a090', {t: '#c8c0b0', lw: 2}); box(1.5, 0.3, 0, 0.18, 1.2, 6, '#b8b0a0', {lw: 1.8});
  const s = stoneWalls(0.2, 0.2, 12, 1.1, 1.3, 90, '#e4dccb', 6); windowOn(s.mL, 0.2, 0.35, 0.36, 0.78, false); windowOn(s.mL, 0.64, 0.35, 0.8, 0.78, false);
  doorOn(s.mR, 0.38, 0.62, 0.7, '#5a3a1a');
  for (let k = 0; k < 5; k++){ const y = 0.28 + k * 0.29; box(1.36, y - 0.05, 12, 0.1, 0.1, 6, '#d8d0c0', {lw: 1.5}); box(1.37, y - 0.04, 18, 0.08, 0.08, 72, '#f0e9dc', {lw: 1.6, r: '#cfc6b6'}); box(1.355, y - 0.055, 90, 0.11, 0.11, 6, '#d8d0c0', {lw: 1.5}); }
  box(0.18, 0.18, 96, 1.34, 1.34, 14, '#d8d0c0', {t: '#e8e0d2', lw: 2});
  const a = P(1.52, 0.18, 110), b = P(1.52, 1.52, 110), c = P(1.52, 0.85, 150); poly([a, b, c], '#e8e0d2', 2.2); const cc = P(1.52, 0.85, 124); ell(cc[0], cc[1], 13, 13, '#e3b23c', 2.2); g.fillStyle = '#8a5a10'; g.font = '900 15px Rubik, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('₴', cc[0], cc[1] + 1);
  const r = [P(0.18, 0.18, 110), P(1.52, 0.18, 110), P(1.52, 1.52, 110), P(0.18, 1.52, 110)]; poly([r[0], r[1], c, P(0.18, 0.85, 150)], '#7a8a9a', 2.2); poly([P(0.18, 0.85, 150), c, r[2], r[3]], '#8a9aaa', 2.2);
  lantern(1.68, 0.2, 12); lantern(1.68, 1.4, 12);
}
function mStalls(){ // Ринкові ряди
  contact(0.15, 0.2, 1.7, 1.5); seed(104);
  const stall = (x, y, c1, c2, goods) => { box(x, y, 0, 0.5, 0.36, 26, '#8a5a34', {t: '#b07a48', lw: 2}); for (const [dx, dy] of [[0, 0], [0.5, 0], [0, 0.36], [0.5, 0.36]]) poleZ(x + dx, y + dy, 0, 66, 0.035, '#5a3a22');
    const roof = [P(x - 0.06, y - 0.06, 72), P(x + 0.56, y - 0.06, 72), P(x + 0.56, y + 0.42, 58), P(x - 0.06, y + 0.42, 58)]; const m = fmap(roof[0], roof[1], roof[3]);
    for (let i = 0; i < 6; i++) poly(quadUV(m, i / 6, 0, (i + 1) / 6, 1), i % 2 ? c1 : c2, 1.4); path(roof); stroke(2);
    for (let k = 0; k < 7; k++){ const p = P(x + 0.07 + (k % 4) * 0.12, y + 0.08 + Math.floor(k / 4) * 0.16, 28); goods(p); } };
  stall(0.25, 0.3, '#c94a3a', '#f3e3c3', (p) => ell(p[0], p[1] - 4, 6, 5, pick(['#e0844a', '#f3c84a', '#6ab04a']), 1.2));
  stall(1.05, 0.3, '#3a7aa8', '#f3e3c3', (p) => poly([[p[0], p[1] - 11], [p[0] + 5, p[1] - 5], [p[0], p[1]], [p[0] - 5, p[1] - 5]], pick(['#2fd27a', '#e0244a', '#2f6fe0']), 1.1));
  stall(0.25, 1.05, '#3a9a5a', '#f3e3c3', (p) => ell(p[0], p[1] - 3, 7, 4, pick(['#d8c08a', '#c8a060', '#b8a070']), 1.2));
  stall(1.05, 1.05, '#d8a030', '#f3e3c3', (p) => ell(p[0], p[1] - 3, 5, 4, pick(['#e3b23c', '#c8ccd2', '#c08a52']), 1.2));
  for (const [x, y] of [[0.9, 0.9], [0.2, 0.85], [1.6, 0.85]]) tSack(x, y, 0, 0.8, pick(['#c8b07a', '#d8c08a']));
}
function mTavern(){ // Корчма
  contact(0.2, 0.2, 1.55, 1.4); seed(105);
  box(0.17, 0.17, 0, 1.16, 1.26, 10, '#8a8378', {lw: 2});
  const w = walls(0.2, 0.2, 10, 1.1, 1.2, 68, '#8a5a34', 9); windowOn(w.mL, 0.1, 0.35, 0.3, 0.72); windowOn(w.mL, 0.7, 0.35, 0.9, 0.72); doorOn(w.mR, 0.38, 0.62, 0.82, '#4a2a14'); windowOn(w.mR, 0.08, 0.35, 0.24, 0.72); windowOn(w.mR, 0.76, 0.35, 0.92, 0.72);
  const u = walls(0.18, 0.18, 78, 1.14, 1.24, 48, '#9a6a40', 6); windowOn(u.mL, 0.4, 0.22, 0.6, 0.8); windowOn(u.mR, 0.2, 0.22, 0.4, 0.8); windowOn(u.mR, 0.6, 0.22, 0.8, 0.8);
  roofX(0.18, 0.18, 126, 1.14, 1.24, 60, '#5a4a3a', {wall: '#9a6a40', gableWin: true}); chimney(0.35, 1.1, 150, 40);
  const bs = P(1.5, 0.55, 104); line(P(1.32, 0.55, 104), bs, '#3a2414', 4); g.save(); g.translate(bs[0], bs[1] + 26); ell(0, 0, 15, 19, '#a8743a', 2.2); line([-14, -6], [14, -6], '#5a3a22', 2); line([-14, 6], [14, 6], '#5a3a22', 2); g.restore(); line(bs, [bs[0], bs[1] + 8], '#3a2414', 2);
  for (const [x, y] of [[1.6, 1.0], [1.62, 1.55]]){ box(x - 0.15, y - 0.12, 0, 0.3, 0.24, 22, '#9a6a3c', {t: '#b8844c', lw: 1.8}); for (const dy of [-0.22, 0.2]) box(x - 0.12, y + dy, 0, 0.24, 0.06, 12, '#7a5232', {lw: 1.4}); const p = P(x, y, 24); poly([[p[0] - 3, p[1]], [p[0] + 3, p[1]], [p[0] + 3, p[1] - 9], [p[0] - 3, p[1] - 9]], '#e8c060', 1.2); }
  lantern(1.4, 0.25, 10);
}
function mPortWarehouse(){ // Портовий склад з краном
  contact(0.15, 0.2, 1.65, 1.45); seed(106);
  const w = walls(0.2, 0.25, 0, 1.2, 1.25, 84, '#7a6a5a', 10); poly(quadUV(w.mR, 0.25, 0, 0.75, 0.72), '#3a2a1e', 2.2); planks(fmap(w.mR(0.25, 0), w.mR(0.5, 0), w.mR(0.25, 0.72)), 4, '#5a4434', 1.4, 'v'); line(w.mR(0.25, 0), w.mR(0.5, 0.72), '#5a4434', 2); windowOn(w.mL, 0.4, 0.55, 0.6, 0.8, false);
  roofX(0.2, 0.25, 84, 1.2, 1.25, 50, '#5a6a7a', {tin: true, wall: '#7a6a5a'});
  // crane
  poleZ(1.6, 0.3, 0, 150, 0.07, '#6a4428'); box(1.55, 0.25, 0, 0.17, 0.17, 10, '#5a3a22', {lw: 1.6}); const top = P(1.63, 0.33, 150), tip = P(1.63, 1.4, 150); line(top, tip, OL, 9); line(top, tip, '#8a5a34', 5); line(P(1.63, 0.33, 100), [tip[0] - 40, tip[1] + 20], '#6a4428', 3.5); line(tip, [tip[0], tip[1] + 70], '#3a2a1a', 1.8);
  const ld = [tip[0], tip[1] + 70]; poly([[ld[0] - 14, ld[1]], [ld[0] + 14, ld[1]], [ld[0] + 14, ld[1] + 22], [ld[0] - 14, ld[1] + 22]], '#9a6a3c', 2); line([ld[0] - 14, ld[1] + 11], [ld[0] + 14, ld[1] + 11], '#6a4428', 1.4);
  for (const [x, y, s] of [[1.5, 1.2, 0.2], [1.5, 1.45, 0.16], [1.72, 1.32, 0.16], [0.35, 1.6, 0.18]]) crate(x, y, 0, s); barrel(0.7, 1.7, 0); barrel(0.9, 1.68, 0);
  const rp = P(1.1, 1.75, 0); g.beginPath(); g.ellipse(rp[0], rp[1], 14, 6, 0, 0, 6.283); g.lineWidth = 5; g.strokeStyle = '#c8a870'; g.stroke(); g.beginPath(); g.ellipse(rp[0], rp[1] - 3, 9, 4, 0, 0, 6.283); g.stroke();
}
function upturnedRoof(x, y, z, w, d, h, col, ov = 0.16){ // hip roof with curled eaves (capital style)
  const c = [P(x - ov, y - ov, z), P(x + w + ov, y - ov, z), P(x + w + ov, y + d + ov, z), P(x - ov, y + d + ov, z)]; const t0 = P(x + w * 0.3, y + d / 2, z + h), t1 = P(x + w * 0.7, y + d / 2, z + h);
  poly([c[0], c[1], t1, t0], shade(col, 0.7), 2.2); poly([c[1], c[2], t1], shade(col, 0.62), 2.2); poly([c[3], c[2], t1, t0], col, 2.2); poly([c[0], c[3], t0], shade(col, 0.9), 2.2);
  const fm = fmap(c[3], c[2], t0); for (let k = 1; k < 10; k++) line(fm(k / 10, 0), fm(k / 10, 0.9), shade(col, 0.8), 1.3);
  for (const p of [c[1], c[2], c[3]]){ g.beginPath(); g.moveTo(p[0], p[1]); g.quadraticCurveTo(p[0] + (p === c[3] ? -10 : 10), p[1] - 2, p[0] + (p === c[3] ? -14 : 14), p[1] - 14); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3; g.strokeStyle = '#d9b048'; g.stroke(); }
  line(t0, t1, '#d9b048', 4); }
function mPagoda(){ // Палата Хань
  contact(0.1, 0.1, 1.8, 1.7); seed(107);
  const pl = box(0.1, 0.1, 0, 1.6, 1.6, 18, '#c8c0b0', {t: '#e0d8c8', lw: 2}); bricks(pl.mL, 2, 9, '#9a9282', 1.2); bricks(pl.mR, 2, 9, '#8a8272', 1.2); box(1.7, 0.6, 0, 0.18, 0.5, 9, '#d0c8b8', {lw: 1.6});
  const s = box(0.3, 0.3, 18, 1.2, 1.2, 60, '#b8402e', {noTop: true, l: '#c8503a', r: '#943424'}); for (const m of [s.mL, s.mR]) for (let k = 1; k < 5; k++) line(m(k / 5, 0), m(k / 5, 1), '#6a1e14', 5);
  for (const m of [s.mL, s.mR]) poly(quadUV(m, 0.42, 0, 0.58, 0.75), '#3a1a10', 1.8); line(s.mL(0, 0.9), s.mL(1, 0.9), '#d9b048', 3); line(s.mR(0, 0.9), s.mR(1, 0.9), '#d9b048', 3);
  upturnedRoof(0.3, 0.3, 78, 1.2, 1.2, 40, '#2f9a6a', 0.2);
  box(0.55, 0.55, 100, 0.7, 0.7, 34, '#b8402e', {noTop: true, l: '#c8503a', r: '#943424'}); upturnedRoof(0.55, 0.55, 134, 0.7, 0.7, 40, '#2f9a6a', 0.16);
  const sp = P(0.9, 0.9, 174); line(sp, [sp[0], sp[1] - 26], '#d9b048', 4); ell(sp[0], sp[1] - 28, 5, 5, '#d9b048', 1.6);
  for (const [x, y] of [[1.75, 0.35], [1.75, 1.45]]){ box(x - 0.08, y - 0.08, 0, 0.16, 0.16, 16, '#9a9282', {lw: 1.6}); const p = P(x, y, 16); ell(p[0], p[1] - 14, 10, 12, '#a8a090', 1.8); ell(p[0] - 3, p[1] - 18, 3, 3, '#6a6258'); } // stone lions
}
// ---------- wagons ----------
function wheelX(x, y, z, r, col = '#6a4428'){ // a wheel standing in the x–z plane (seen from the +y side)
  const c = P(x, y, z + r); g.save(); g.translate(c[0], c[1]); g.transform(ISO.HW / 100, ISO.HH / 100, 0, 1, 0, 0);
  g.beginPath(); g.arc(0, 0, r, 0, 6.283); g.fillStyle = OL; g.fill(); g.beginPath(); g.arc(0, 0, r - 3, 0, 6.283); g.fillStyle = col; g.fill(); g.beginPath(); g.arc(0, 0, r - 8, 0, 6.283); g.fillStyle = shade(col, 0.7); g.fill();
  for (let k = 0; k < 8; k++){ const a = k * Math.PI / 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * (r - 6), Math.sin(a) * (r - 6)); g.lineWidth = 2.6; g.strokeStyle = col; g.stroke(); }
  g.beginPath(); g.arc(0, 0, 4, 0, 6.283); g.fillStyle = '#3a2a1a'; g.fill(); g.restore(); }
function animal(x, y, kind = 'ox'){ // side-on draft animal facing +x, drawn in the x–z plane
  const [px, py] = P(x, y, 0); const ox = kind === 'ox'; const col = ox ? '#9a7450' : '#8a4e2c', dk = shade(col, 0.62), lt = shade(col, 1.22);
  ell(px + 4, py + 2, 40, 10, 'rgba(30,14,6,.35)');
  g.save(); g.translate(px, py); g.transform(1, 0.5, 0, 1, 0, 0); g.lineJoin = 'round';
  const leg = (lx, far, th) => { const c = far ? dk : shade(col, 0.88); poly([[lx - th, -34], [lx + th, -34], [lx + th * 0.8, -6], [lx - th * 0.8, -6]], c, 1.8); poly([[lx - th * 0.9, -7], [lx + th * 0.9, -7], [lx + th, 0], [lx - th, 0]], '#2a1a10', 1.4); };
  const th = ox ? 4.5 : 3.4;
  leg(-16, true, th); leg(20, true, th); // far legs
  if (!ox){ g.beginPath(); g.moveTo(-28, -44); g.quadraticCurveTo(-42, -36, -36, -16); g.lineWidth = 7; g.strokeStyle = OL; g.stroke(); g.lineWidth = 4; g.strokeStyle = '#3a2414'; g.stroke(); }
  else { line([-30, -44], [-36, -18], OL, 3.5); ell(-36, -16, 3, 4, '#3a2414', 1.2); }
  // body
  g.beginPath(); g.ellipse(0, ox ? -44 : -42, ox ? 34 : 30, ox ? 17 : 13, 0, 0, 6.283); g.fillStyle = col; g.fill(); stroke(2.4);
  g.save(); g.clip(); g.beginPath(); g.ellipse(-4, ox ? -54 : -50, 26, 7, 0, 0, 6.283); g.fillStyle = lt; g.globalAlpha = 0.6; g.fill(); g.globalAlpha = 1; g.beginPath(); g.ellipse(0, ox ? -30 : -30, 30, 6, 0, 0, 6.283); g.fillStyle = dk; g.globalAlpha = 0.5; g.fill(); g.restore();
  if (ox) ell(18, -58, 12, 6, col, 2); // hump
  leg(-10, false, th); leg(26, false, th);
  if (ox){
    poly([[22, -54], [38, -52], [42, -34], [26, -30]], col, 2.2); // neck
    poly([[36, -54], [50, -50], [56, -32], [50, -24], [40, -28], [36, -40]], shade(col, 0.95), 2.2); ell(53, -27, 5, 4, '#c89a82', 1.4); ell(44, -44, 2, 2, OL);
    g.beginPath(); g.moveTo(40, -52); g.quadraticCurveTo(32, -62, 38, -70); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#efe4cc'; g.stroke();
    g.beginPath(); g.moveTo(46, -52); g.quadraticCurveTo(56, -60, 52, -68); g.lineWidth = 6; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3.5; g.strokeStyle = '#efe4cc'; g.stroke();
    poly([[30, -62], [34, -64], [34, -26], [30, -24]], '#6a4428', 1.6); // yoke
  } else {
    poly([[18, -48], [28, -54], [42, -76], [48, -70], [36, -44]], col, 2.2); // neck
    poly([[40, -78], [50, -78], [62, -60], [58, -54], [50, -56], [42, -66]], shade(col, 0.95), 2.2); ell(59, -57, 3, 2.5, dk); ell(48, -70, 2, 2, OL);
    poly([[42, -78], [44, -88], [48, -79]], col, 1.6);
    g.beginPath(); g.moveTo(42, -78); g.quadraticCurveTo(30, -66, 22, -54); g.lineWidth = 6; g.strokeStyle = '#2a1a10'; g.stroke(); // mane
    poly([[22, -54], [26, -56], [28, -36], [24, -34]], '#3a2414', 1.4); line([26, -45], [52, -60], '#3a2414', 1.6); // collar + rein
  }
  g.restore(); }
function mHandcart(){ // Ручний візок
  contact(0.5, 0.65, 1.0, 0.6); seed(111);
  const b = box(0.55, 0.7, 22, 0.8, 0.5, 26, '#a8743a', {t: '#5a3a22', lw: 2}); planks(b.mL, 4, '#7a5232', 1.2, 'h'); planks(b.mR, 3, '#6a4428', 1.2, 'h');
  tSack(0.75, 0.9, 40, 0.8); tSack(0.95, 0.85, 40, 0.75, '#d8c08a'); for (let k = 0; k < 3; k++){ const p = P(1.15 + k * 0.05, 0.95, 46); ell(p[0], p[1], 7, 6, pick(['#9a9282', '#7aa86a', '#b8b0a0']), 1.4); }
  wheelX(0.95, 1.22, 0, 24); oline(P(1.35, 0.78, 34), P(1.85, 0.86, 18), '#8a5a34', 4, 1.4); oline(P(1.35, 1.12, 34), P(1.85, 1.2, 18), '#8a5a34', 4, 1.4); poleZ(0.6, 0.75, 0, 22, 0.04); poleZ(0.6, 1.15, 0, 22, 0.04);
}
function mCoveredWagon(){ // Критий фургон з конем
  contact(0.1, 0.65, 1.8, 0.7); seed(112);
  wheelX(0.4, 0.68, 0, 22, '#5a3a22'); wheelX(1.05, 0.68, 0, 22, '#5a3a22');
  const b = box(0.25, 0.7, 22, 1.0, 0.55, 22, '#9a6a3c', {t: '#5a3a22', lw: 2}); planks(b.mL, 6, '#7a5232', 1.2, 'v');
  // canvas hoops
  const hoop = (x) => { const a = P(x, 0.7, 44), bb = P(x, 1.25, 44); const mid = P(x, 0.975, 96); return [a, mid, bb]; };
  const h0 = hoop(0.27), h1 = hoop(1.23); g.beginPath(); g.moveTo(...h0[0]); g.quadraticCurveTo(h0[1][0], h0[1][1] - 26, h0[2][0], h0[2][1]); g.lineTo(h1[2][0], h1[2][1]); g.quadraticCurveTo(h1[1][0], h1[1][1] - 26, h1[0][0], h1[0][1]); g.closePath(); g.fillStyle = '#efe4cc'; g.fill(); stroke(2.2);
  for (const x of [0.27, 0.59, 0.91, 1.23]){ const h = hoop(x); g.beginPath(); g.moveTo(...h[0]); g.quadraticCurveTo(h[1][0], h[1][1] - 26, h[2][0], h[2][1]); g.lineWidth = 2; g.strokeStyle = '#b8a888'; g.stroke(); }
  g.beginPath(); g.moveTo(...h1[0]); g.quadraticCurveTo(h1[1][0], h1[1][1] - 26, h1[2][0], h1[2][1]); g.lineTo(...P(1.23, 1.25, 44)); g.closePath(); g.fillStyle = '#d8ccb0'; g.fill(); stroke(2.2); const op = P(1.24, 0.975, 62); ell(op[0], op[1], 14, 16, '#3a2a1e', 1.6);
  wheelX(0.4, 1.28, 0, 22); wheelX(1.05, 1.28, 0, 22);
  oline(P(1.25, 0.95, 26), P(1.55, 0.98, 30), '#6a4428', 3.5, 1.3); animal(1.72, 0.98, 'horse');
}
function mOxcart(){ // Вантажна підвода з волом
  contact(0.05, 0.6, 1.9, 0.8); seed(113);
  wheelX(0.55, 0.62, 0, 28, '#6a4428');
  const b = box(0.15, 0.65, 26, 1.05, 0.62, 12, '#8a5a34', {t: '#a8743a', lw: 2}); for (let k = 0; k <= 5; k++) poleZ(0.17 + k * 0.2, 1.27, 38, 22, 0.03, '#6a4428'); oline(P(0.17, 1.27, 58), P(1.18, 1.27, 58), '#7a5232', 3, 1.3);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4 - r; k++) logA('x', 0.2, 0.75 + k * 0.13 + r * 0.065, 38 + r * 13, 0.95, 7.5);
  wheelX(0.55, 1.3, 0, 28); oline(P(1.2, 0.96, 30), P(1.5, 0.96, 30), '#6a4428', 4, 1.3); animal(1.68, 0.96, 'ox');
}
function mCoach(){ // Поштова карета
  contact(0.1, 0.6, 1.85, 0.75); seed(114);
  wheelX(0.45, 0.64, 0, 22, '#7a2a1e'); wheelX(1.1, 0.64, 0, 18, '#7a2a1e');
  const b = box(0.25, 0.68, 30, 1.0, 0.56, 54, '#2f5a7a', {t: '#244a66', lw: 2.2}); poly(quadUV(b.mL, 0.12, 0.35, 0.42, 0.85), '#ffd77a', 1.8); poly(quadUV(b.mL, 0.58, 0.35, 0.88, 0.85), '#ffd77a', 1.8); line(b.mL(0, 0.2), b.mL(1, 0.2), '#d9b048', 3); line(b.mL(0, 0.95), b.mL(1, 0.95), '#d9b048', 3);
  box(0.3, 0.72, 84, 0.9, 0.48, 6, '#1e3a52', {lw: 1.8}); crate(0.45, 0.8, 90, 0.16, '#8a5a30'); tSack(0.8, 0.95, 90, 0.75); const pt = P(0.25, 0.68, 70); ell(pt[0] - 6, pt[1], 8, 6, '#d9b048', 1.4);
  wheelX(0.45, 1.27, 0, 22, '#a83a2a'); wheelX(1.1, 1.27, 0, 18, '#a83a2a');
  box(1.25, 0.75, 36, 0.18, 0.45, 26, '#244a66', {lw: 1.6}); oline(P(1.4, 0.96, 34), P(1.6, 0.96, 32), '#3a2414', 3, 1.3); animal(1.76, 0.86, 'horse'); animal(1.8, 1.1, 'horse');
}
const SKETCH_HOUSES = [
  {t: "Міська кам'яниця", s: 'житло в місті', f: mTownhouse}, {t: 'Купецька лавка', s: 'купити й продати', f: mMerchant}, {t: 'Банк', s: 'кредити', f: mBank}, {t: 'Ринкові ряди', s: 'твої лоти', f: mStalls},
  {t: 'Корчма', s: 'чутки й найм', f: mTavern}, {t: 'Портовий склад', s: 'Порт Лазур', f: mPortWarehouse}, {t: 'Палата Хань', s: 'Столиця', f: mPagoda},
];
const SKETCH_WAGONS = [
  {t: 'Ручний візок', s: '10 місць · найближчі поселення', f: mHandcart, ox: -30, yo: -30}, {t: 'Критий фургон', s: '30 місць · кінь', f: mCoveredWagon, ox: -30, yo: -30}, {t: 'Підвода з волом', s: '60 місць · повільно', f: mOxcart, ox: -30, yo: -30}, {t: 'Поштова карета', s: '20 місць · удвічі швидше', f: mCoach, ox: -30, yo: -30},
];
function drawSketchSheet(ctx, list, title, sub, cols = 4){
  setCtx(ctx); const W0 = ctx.canvas.width, H0 = ctx.canvas.height; const bg = ctx.createLinearGradient(0, 0, 0, H0); bg.addColorStop(0, '#3a2a3e'); bg.addColorStop(1, '#2a2026'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W0, H0);
  ctx.fillStyle = '#f3e3c3'; ctx.font = '900 46px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(title, 50, 70); ctx.font = '700 22px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText(sub, 52, 104);
  ISO.HW = 80; ISO.HH = 40; const cw = W0 / cols, ch = 500, S = 1.32;
  list.forEach((it, k) => { const col = k % cols, row = Math.floor(k / cols); const cx = col * cw + cw / 2, cy = 140 + row * ch;
    ctx.fillStyle = 'rgba(255,240,210,.05)'; ctx.beginPath(); ctx.roundRect(col * cw + 14, cy, cw - 28, ch - 20, 22); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(col * cw + 14, cy, cw - 28, ch - 20, 22); ctx.clip(); ctx.translate(cx + (it.ox || 0), cy + 215 + (it.yo || 0)); ctx.scale(S * (it.sc || 1), S * (it.sc || 1)); ISO.OX = 0; ISO.OY = 0; plate(2, 2); try { it.f(); } catch (e){ console.log('ERR ' + it.t + ' ' + e.message); } ctx.restore();
    ctx.fillStyle = '#f3e3c3'; ctx.font = '900 30px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(it.t, cx, cy + ch - 62); ctx.font = '700 18px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText(it.s, cx, cy + ch - 36); });
}

// ---------- city maps on flat land ----------
function cTree(x, y, s = 1){ const [bx, by] = P(x, y, 0); ell(bx + 10 * s, by + 4, 30 * s, 11 * s, 'rgba(30,20,8,.3)'); poly([[bx - 4 * s, by], [bx + 4 * s, by], [bx + 3 * s, by - 34 * s], [bx - 3 * s, by - 34 * s]], '#5a3a22', 1.8);
  const cs = [[0, -62, 30], [-18, -48, 20], [18, -46, 22], [-6, -80, 20], [10, -70, 22]]; for (const [dx, dy, r] of cs){ blob(bx + dx * s, by + dy * s, r * s, 9, 0.25, 0.6); g.fillStyle = '#4f7a32'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#1e2e10'; g.stroke(); }
  for (const [dx, dy, r] of cs){ blob(bx + (dx - 5) * s, by + (dy - 7) * s, r * 0.55 * s, 7, 0.3, 0.6); g.fillStyle = '#7aa848'; g.globalAlpha = 0.8; g.fill(); g.globalAlpha = 1; } }
function cShip(x, y, s = 1){ const [bx, by] = P(x, y, 0); g.save(); g.translate(bx, by); g.scale(s, s);
  ell(0, 6, 70, 16, 'rgba(20,40,60,.35)'); poly([[-60, -6], [60, -36], [48, -10], [-48, 18]], '#6a4428', 2.4); poly([[-60, -6], [60, -36], [56, -42], [-62, -12]], '#8a5a34', 2); line([0, -22], [0, -130], OL, 6); line([0, -22], [0, -130], '#5a3a22', 3);
  poly([[4, -124], [46, -112], [44, -50], [4, -40]], '#efe4cc', 2.2); poly([[-4, -118], [-40, -84], [-4, -46]], '#e2d6bc', 2.2); poly([[0, -134], [22, -128], [0, -122]], '#c94a3a', 1.6); g.restore(); }
function waves(pts){ for (let k = 0; k < 60; k++){ const p = pts(R(0, 1), R(0, 1)); line([p[0] - 10, p[1]], [p[0] + 10, p[1] - 5], 'rgba(220,240,255,.45)', 2); } }
function wallSeg(x, y, w, d, h = 60, col = '#b8ae9e'){ const b = box(x, y, 0, w, d, h, col, {t: shade(col, 1.1), lw: 2.2}); bricks(b.mL, 4, Math.max(2, Math.round(w * 3)), shade(col, 0.75), 1.1); bricks(b.mR, 4, Math.max(2, Math.round(d * 3)), shade(col, 0.6), 1.1);
  const n = Math.round(Math.max(w, d) * 2); for (let k = 0; k < n; k++){ const t = (k + 0.25) / n; const bx = w > d ? x + t * w : x, by = w > d ? y : y + t * d; box(bx, by, h, w > d ? 0.22 : w, w > d ? d : 0.22, 12, col, {t: shade(col, 1.1), lw: 1.6}); } }
function tower(x, y, h = 110){ wallSeg(x, y, 0.9, 0.9, h, '#a8a090'); upturnedRoof(x, y, h + 12, 0.9, 0.9, 40, '#2f9a6a', 0.14); }
function ground(W, D, col = '#c8b878'){ const t = [P(0, 0), P(W, 0), P(W, D), P(0, D)]; poly([t[3], t[2], [t[2][0], t[2][1] + 30], [t[3][0], t[3][1] + 30]], '#8a6a3c', 3); poly([t[2], t[1], [t[1][0], t[1][1] + 30], [t[2][0], t[2][1] + 30]], '#6a4e2c', 3); poly(t, col, 3);
  const m = fmap(t[0], t[1], t[3]); g.save(); path(t); g.clip(); for (let k = 0; k < W * D * 1.4; k++){ const [x, y] = m(R(0, 1), R(0, 1)); blob(x, y, R(30, 90), 9, 0.3, 0.4); g.fillStyle = pick(['#b8b06a', '#a8a85a', '#d0c088', '#9aa058']); g.globalAlpha = 0.45; g.fill(); g.globalAlpha = 1; } g.restore(); }
function wquad(x0, y0, x1, y1, col, lw = 0){ poly([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)], col, lw); }
function cobble(x0, y0, x1, y1){ wquad(x0, y0, x1, y1, '#b8ab94', 2); g.save(); path([P(x0, y0), P(x1, y0), P(x1, y1), P(x0, y1)]); g.clip(); for (let x = x0; x < x1; x += 0.25) for (let y = y0; y < y1; y += 0.25){ const p = P(x + 0.125 + R(-0.03, 0.03), y + 0.125); ell(p[0], p[1], 8, 4, pick(['#a89a82', '#c4b8a2', '#9a8e78']), 0.8, '#6a5e4c'); } g.restore(); }
let CITY_WD = [24, 18];
function dirtRoad(pts, w = 0.9){ g.save(); const [W, D] = CITY_WD; path([P(0, 0), P(W, 0), P(W, D), P(0, D)]); g.clip(); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); pts.forEach((p, i) => { const q = P(...p); i ? g.lineTo(...q) : g.moveTo(...q); }); g.lineWidth = w * ISO.HW * 1.25 + 6; g.strokeStyle = '#8a6a3c'; g.stroke(); g.lineWidth = w * ISO.HW * 1.25; g.strokeStyle = '#d8b880'; g.stroke(); g.restore(); }
function fieldPlot(x0, y0, x1, y1, col){ wquad(x0, y0, x1, y1, col, 2); for (let x = x0 + 0.3; x < x1; x += 0.3) line(P(x, y0 + 0.05), P(x, y1 - 0.05), shade(col, 0.75), 2); }
function at(f, gx, gy, sk = 1){ return {spr: 'b', gx, gy, kind: f.name, d: gx + gy + 1.6, f: () => { const ox = ISO.OX, oy = ISO.OY; ISO.OX = ox + (gx - gy) * ISO.HW; ISO.OY = oy + (gx + gy) * ISO.HH; seed(Math.floor(gx * 13 + gy * 7)); contact(0.2, 0.2, 1.6, 1.6); f(); ISO.OX = ox; ISO.OY = oy; }}; }
function objAt(d, f){ return {d, f}; }
function runObjs(list){ if (CITY_SPLIT){ CITY_LAST.spr = list.filter(o => o.spr); list = list.filter(o => !o.spr); } list.sort((a, b) => a.d - b.d).forEach(o => o.f()); }
function cityLabel(ctx, txt, sub){ if (CITY_SPLIT) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = 'rgba(20,12,10,.6)'; ctx.beginPath(); ctx.roundRect(30, 26, 600, 92, 18); ctx.fill(); ctx.fillStyle = '#f3e3c3'; ctx.font = '900 40px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(txt, 54, 72); ctx.font = '700 20px Rubik, sans-serif'; ctx.fillStyle = '#d8b880'; ctx.fillText(sub, 56, 102); ctx.restore(); }
function sky(ctx){ const W = ctx.canvas.width, H = ctx.canvas.height; const gr = ctx.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#f0a868'); gr.addColorStop(0.35, '#f6cf92'); gr.addColorStop(1, '#a8b878'); ctx.fillStyle = gr; ctx.fillRect(0, 0, W, H); }
let CITY_LAST = null, CITY_SPLIT = false, CITY_SCALE = 0;
function citySetup(ctx, W, D, S){ if (CITY_SCALE) S = CITY_SCALE; CITY_WD = [W, D]; setCtx(ctx); sky(ctx); ISO.HW = 80; ISO.HH = 40; ctx.save(); const cw = ctx.canvas.width, ch = ctx.canvas.height; const tx = cw / 2 - (W - D) * 40 * S, ty = ch / 2 - (W + D) * 20 * S + 10; ctx.translate(tx, ty); ctx.scale(S, S); ISO.OX = 0; ISO.OY = 0; CITY_LAST = {tx, ty, S, W, D, spr: [], t: null, L: []}; }


// ---- tile-based city ground: roads/paved/water are cells, so they merge instead of overlapping ----
const T = {GRASS: 0, ROAD: 1, PAVE: 2, WATER: 3, FIELD: 4, SAND: 5, LOT: 7, YARD: 8};
function grid(W, D, v = T.GRASS){ const t = []; for (let x = 0; x < W; x++){ t.push(new Array(D).fill(v)); } t.W = W; t.D = D; return t; }
function fill(t, x0, y0, x1, y1, v){ for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) if (x >= 0 && y >= 0 && x < t.W && y < t.D) t[x][y] = v; }
const TCOL = {0: null, 1: '#d8b880', 2: '#bdb09a', 3: '#4f8fb0', 4: '#a8b04a', 5: '#e8d6a0', 7: null, 8: '#c8bc94'};
const paved = v => v === T.ROAD || v === T.PAVE;
function drawTiles(t, fieldCols = {}){
  const W = t.W, D = t.D, cell = (x, y) => [P(x, y), P(x + 1, y), P(x + 1, y + 1), P(x, y + 1)];
  for (let x = 0; x < W; x++) for (let y = 0; y < D; y++){ const v = t[x][y]; const c = v === T.FIELD ? (fieldCols[x + ',' + y] || TCOL[4]) : TCOL[v]; if (c) poly(cell(x, y), c, 0); if (v === T.ROAD || v === T.PAVE || v === T.FIELD) poly(cell(x, y), null, 0.6, 'rgba(0,0,0,0)'); }
  // texture
  for (let x = 0; x < W; x++) for (let y = 0; y < D; y++){ const v = t[x][y];
    if (v === T.PAVE){ for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++){ const p = P(x + (i + 0.5) / 4 + ((j % 2) * 0.12), y + (j + 0.5) / 4); if ((i + 0.5) / 4 + (j % 2) * 0.12 > 1) continue; ell(p[0], p[1], 8, 4, pick(['#ab9e88', '#c9bda8', '#a09480']), 0.8, '#7a6e5c'); } }
    else if (v === T.ROAD){ for (let k = 0; k < 4; k++){ const p = P(x + R(0.1, 0.9), y + R(0.1, 0.9)); ell(p[0], p[1], R(2, 4), R(1.5, 2.5), '#a88a5a'); } }
    else if (v === T.FIELD){ for (let k = 1; k < 4; k++) line(P(x + k / 4, y + 0.04), P(x + k / 4, y + 0.96), shade(fieldCols[x + ',' + y] || TCOL[4], 0.72), 2.2); }
    else if (v === T.WATER){ for (let k = 0; k < 2; k++){ const p = P(x + R(0.1, 0.9), y + R(0.1, 0.9)); line([p[0] - 9, p[1]], [p[0] + 9, p[1] - 4], 'rgba(220,240,255,.5)', 2); } } }
  // edges: a curb/bank only where the kind changes
  const edge = (a, b, col, w) => { line(a, b, col, w); };
  for (let x = 0; x < W; x++) for (let y = 0; y < D; y++){ const v = t[x][y]; const nb = (dx, dy) => { const X = x + dx, Y = y + dy; return X < 0 || Y < 0 || X >= W || Y >= D ? v : t[X][Y]; };
    const sides = [[0, -1, P(x, y), P(x + 1, y)], [1, 0, P(x + 1, y), P(x + 1, y + 1)], [0, 1, P(x, y + 1), P(x + 1, y + 1)], [-1, 0, P(x, y), P(x, y + 1)]];
    for (const [dx, dy, a, b] of sides){ const n = nb(dx, dy);
      if (paved(v) && !paved(n) && n !== T.WATER) edge(a, b, v === T.PAVE ? '#7a6e5c' : '#a8844e', 3);
      if (v === T.PAVE && n === T.ROAD) edge(a, b, 'rgba(122,110,92,.6)', 2);
      if (v === T.WATER && n !== T.WATER){ edge(a, b, '#e8d6a0', 9); edge(a, b, '#2f6f90', 2.5); }
      if (v === T.FIELD && n !== T.FIELD) edge(a, b, '#6a5a2a', 2.5); } }
}
function lots(t, L){ if (CITY_LAST){ CITY_LAST.t = t; CITY_LAST.L = L; } for (const [, x, y] of L){ for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++){ if (t[x + i][y + j] !== T.GRASS && t[x + i][y + j] !== T.YARD) console.log('LOT CLASH', x, y); t[x + i][y + j] = T.LOT; } } }
function scatterTrees(t, o, n, ok = v => v === T.GRASS){ for (let k = 0; k < n * 4 && n > 0; k++){ const x = Math.floor(R(0, t.W)), y = Math.floor(R(0, t.D)); if (!ok(t[x][y])) continue; const near = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const v = (t[x + a] || [])[y + b]; return v === T.LOT; }); if (near && rnd() < 0.7) continue; t[x][y] = 9; const px = x + R(0.3, 0.7), py = y + R(0.3, 0.7); const ts = R(0.75, 1.05); const ob = objAt(px + py, () => cTree(px, py, ts)); ob.spr = 't'; ob.x = px; ob.y = py; o.push(ob); n--; } }
function baseSlab(W, D, col){ const t = [P(0, 0), P(W, 0), P(W, D), P(0, D)]; poly([t[3], t[2], [t[2][0], t[2][1] + 30], [t[3][0], t[3][1] + 30]], '#8a6a3c', 3); poly([t[2], t[1], [t[1][0], t[1][1] + 30], [t[2][0], t[2][1] + 30]], '#6a4e2c', 3); ground(W, D, col); }

function cityBrid(ctx){ // Кам'яний Брід: річка з бродом і кам'яним мостом
  const W = 24, D = 18; citySetup(ctx, W, D, 0.42); seed(201); baseSlab(W, D, '#c8b878');
  const t = grid(W, D);
  fill(t, 0, 9, W - 1, 10, T.WATER);            // river
  fill(t, 11, 0, 12, D - 1, T.ROAD);            // main street N–S (2 wide) over the bridge
  fill(t, 0, 4, W - 1, 4, T.ROAD); fill(t, 0, 14, W - 1, 14, T.ROAD);   // cross streets
  fill(t, 3, 4, 3, 14, T.ROAD); fill(t, 3, 9, 3, 10, T.WATER);          // lane to the ford
  fill(t, 13, 5, 17, 8, T.PAVE); fill(t, 11, 4, 12, 8, T.PAVE);         // market square
  const fc = {}; for (const [x0, x1, c] of [[13, 16, '#a8b04a'], [17, 20, '#c8a848'], [21, 23, '#9ab04a']]) for (let x = x0; x <= x1; x++) for (let y = 15; y <= 17; y++){ t[x][y] = T.FIELD; fc[x + ',' + y] = c; }
  const L = [[mTownhouse, 1, 1], [mMerchant, 5, 1], [mTownhouse, 8, 1], [mBank, 14, 1], [mTownhouse, 17, 1], [mTownhouse, 20, 1],
    [mTownhouse, 0, 6], [mTavern, 5, 6], [mMerchant, 8, 6], [mTownhouse, 18, 5], [mPortWarehouse, 21, 6],
    [mTownhouse, 0, 11], [mTavern, 5, 11], [mTownhouse, 8, 11], [mMerchant, 13, 11], [mTownhouse, 16, 11], [mTownhouse, 19, 11],
    [mTownhouse, 5, 15], [mMerchant, 8, 15]];
  lots(t, L); drawTiles(t, fc); fill(t, 11, 9, 12, 10, T.ROAD); fill(t, 3, 9, 3, 10, T.ROAD);
  for (let k = 0; k < 8; k++){ const p = P(3.5 + R(-0.25, 0.25), 9.1 + k * 0.24); ell(p[0], p[1], 13, 6.5, '#a8a090', 1.6); }   // ford stones
  const o = []; for (const [f, x, y] of L) o.push(at(f, x, y));
  for (const [x, y, f] of [[13.6, 5.3, mStalls], [15.6, 6.6, mStalls]]) o.push(Object.assign(objAt(x + y + 1.6, () => { const ox = ISO.OX, oy = ISO.OY; ISO.OX = ox + (x - y) * ISO.HW * 1; ISO.OY = oy + (x + y) * ISO.HH; g.save(); const c = P(0, 0); g.translate(c[0], c[1]); g.scale(0.8, 0.8); g.translate(-c[0], -c[1]); f(); g.restore(); ISO.OX = ox; ISO.OY = oy; }), {spr: 'b', gx: x - 0.2, gy: y - 0.2, kind: 'mStalls'}));
  o.push(objAt(11 + 11.5, () => { // stone bridge spanning exactly the river cells under the 2-wide street
    const b = box(11, 8.85, 0, 2, 2.3, 22, '#b8ae9e', {t: '#cfc5b2', lw: 2.4}); bricks(b.mR, 2, 9, '#8a8270', 1.2);
    for (const yy of [9.05, 10.05]){ const p0 = P(13, yy), p1 = P(13, yy + 0.85); g.beginPath(); g.moveTo(...p0); g.quadraticCurveTo((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2 - 30, ...p1); g.closePath(); g.fillStyle = '#2f5f78'; g.fill(); stroke(2); }
    box(11, 8.85, 22, 0.1, 2.3, 12, '#a8a090', {lw: 1.6}); box(12.9, 8.85, 22, 0.1, 2.3, 12, '#a8a090', {lw: 1.6}); }));
  scatterTrees(t, o, 18);
  runObjs(o); ctx.restore(); cityLabel(ctx, 'Кам’яний Брід', 'брід і кам’яний міст через річку · ринкова площа');
}
function cityLazur(ctx){ // Порт Лазур: рівна набережна, причали прямо від її краю
  const W = 24, D = 18; citySetup(ctx, W, D, 0.42); seed(202); baseSlab(W, D, '#d0c088');
  const t = grid(W, D);
  fill(t, 16, 0, W - 1, D - 1, T.WATER);        // sea, straight coastline
  fill(t, 13, 0, 15, D - 1, T.PAVE);            // quay 3 cells wide
  fill(t, 0, 8, 12, 8, T.ROAD); fill(t, 6, 0, 6, D - 1, T.ROAD);
  const L = [[mTownhouse, 1, 1], [mTownhouse, 1, 4], [mMerchant, 7, 1], [mBank, 7, 4], [mPortWarehouse, 10, 1], [mPortWarehouse, 10, 4],
    [mTownhouse, 1, 10], [mTownhouse, 1, 14], [mTavern, 7, 10], [mMerchant, 7, 14], [mPortWarehouse, 10, 10], [mPortWarehouse, 10, 14]];
  lots(t, L); drawTiles(t); fill(t, 16, 2, 20, 2, T.ROAD); fill(t, 16, 8, 21, 8, T.ROAD); fill(t, 16, 14, 19, 14, T.ROAD);
  const o = []; for (const [f, x, y] of L) o.push(at(f, x, y));
  for (const [y, len] of [[2, 5], [8, 6], [14, 4]]) o.push(objAt(16 + y + 0.5, () => { // pier: deck starts at the quay edge (x=16)
    for (let k = 0.5; k <= len; k += 1){ poleZ(16 + k, y + 0.05, -14, 22, 0.1, '#5a3a22'); poleZ(16 + k, y + 0.95, -14, 22, 0.1, '#5a3a22'); }
    const b = box(16, y, 4, len, 1, 6, '#9a6a3c', {t: '#b8844c', lw: 2}); planks(fmap(b.top[0], b.top[1], b.top[3]), len * 4, '#7a5232', 1.2, 'v');
    for (let k = 1; k < len; k += 2) poleZ(16 + k, y + 0.95, 10, 10, 0.08, '#4a2e1a'); }));
  o.push(objAt(16 + 3.5 + 3, () => cShip(19.5, 5.3, 1.05))); o.push(objAt(16 + 10 + 4, () => cShip(20.5, 11.4, 1.2))); o.push(objAt(16 + 16 + 2, () => cShip(18.4, 16.9, 0.8)));
  for (const [x, y] of [[13.4, 2.4], [14.2, 3.4], [13.6, 9.2], [14.6, 13.3], [13.4, 15.6]]) o.push(objAt(x + y, () => crate(x, y, 0, 0.3)));
  for (const [x, y] of [[14.6, 7.4], [13.5, 12.4]]) o.push(objAt(x + y, () => barrel(x, y, 0)));
  o.push(Object.assign(objAt(14 + 0.5 + 6, () => { const ox = 13.3, oy = 6.1; const ISOX = ISO.OX, ISOY = ISO.OY; ISO.OX += (ox - oy) * ISO.HW; ISO.OY += (ox + oy) * ISO.HH; g.save(); const c = P(0, 0); g.translate(c[0], c[1]); g.scale(0.75, 0.75); g.translate(-c[0], -c[1]); mStalls(); g.restore(); ISO.OX = ISOX; ISO.OY = ISOY; }), {spr: 'b', gx: 13, gy: 5.8, kind: 'mStalls'}));
  o.push(objAt(14.2 + 16.2 + 1, () => { const b = box(14, 16.1, 0, 0.8, 0.8, 150, '#efe4cc', {lw: 2.2}); for (const v of [0.25, 0.6]){ poly(quadUV(b.mL, 0, v, 1, v + 0.12), '#c94a3a', 1.4); poly(quadUV(b.mR, 0, v, 1, v + 0.12), '#a83a2a', 1.4); } box(13.95, 16.05, 150, 0.9, 0.9, 26, '#3a4a5a', {lw: 2}); const p = P(14.4, 16.5, 166); glow(p[0], p[1], 70, 'rgba(255,220,120,A)', 0.6); ell(p[0], p[1], 12, 10, '#ffe08a', 1.6); }));
  scatterTrees(t, o, 10);
  runObjs(o); ctx.restore(); cityLabel(ctx, 'Порт Лазур', 'рівна набережна, причали, кораблі, склади й маяк');
}
function cityHan(ctx){ // Столиця Хань: мури, брами, площа з палатою
  const W = 24, D = 18; citySetup(ctx, W, D, 0.42); seed(203); baseSlab(W, D, '#b8b070');
  const t = grid(W, D); const x0 = 3, y0 = 1, x1 = 20, y1 = 16;
  fill(t, x0 + 1, y0 + 1, x1 - 1, y1 - 1, T.YARD);
  fill(t, 8, 5, 15, 12, T.PAVE);                       // palace square
  fill(t, 16, 8, W - 1, 9, T.ROAD); fill(t, 16, 8, x1, 9, T.PAVE);   // east street to the gate
  fill(t, 11, 13, 12, D - 1, T.ROAD); fill(t, 11, 13, 12, y1, T.PAVE); // south street to the gate
  const fc = {}; for (const [a, b, c, d, col] of [[0, 1, 1, 7, '#a8b04a'], [0, 9, 1, 15, '#c8a848'], [21, 11, 23, 17, '#9ab04a'], [21, 0, 23, 6, '#c8a848']]) for (let x = a; x <= c; x++) for (let y = b; y <= d; y++){ t[x][y] = T.FIELD; fc[x + ',' + y] = col; }
  const L = [[mTownhouse, 4, 2], [mTownhouse, 4, 5], [mTownhouse, 4, 9], [mTownhouse, 4, 12], [mBank, 9, 2], [mTownhouse, 13, 2], [mMerchant, 16, 2], [mTownhouse, 17, 5],
    [mMerchant, 16, 10], [mTavern, 17, 13], [mTownhouse, 7, 13], [mTownhouse, 14, 13]];
  lots(t, L); drawTiles(t, fc); for (let x = x0; x <= x1; x++){ if (x < 11 || x > 12) t[x][y1] = 6; t[x][y0] = 6; } for (let y = y0; y <= y1; y++){ t[x0][y] = 6; if (y < 8 || y > 9) t[x1][y] = 6; } fill(t, 10, 7, 13, 10, 6);
  const o = []; for (const [f, x, y] of L) o.push(at(f, x, y));
  o.push(Object.assign(objAt(11 + 8 + 2, () => { const ox = ISO.OX, oy = ISO.OY; ISO.OX += (10.5 - 7.5) * ISO.HW; ISO.OY += (10.5 + 7.5) * ISO.HH; g.save(); const c = P(1, 1); g.translate(c[0], c[1]); g.scale(1.45, 1.45); g.translate(-c[0], -c[1]); mPagoda(); g.restore(); ISO.OX = ox; ISO.OY = oy; }), {spr: 'b', gx: 10.5, gy: 7.5, kind: 'mPagoda'}));
  for (const [x, y] of [[8.4, 10.6], [13.6, 5.4]]) o.push(Object.assign(objAt(x + y + 1.4, () => { const ox = ISO.OX, oy = ISO.OY; ISO.OX += (x - y) * ISO.HW; ISO.OY += (x + y) * ISO.HH; g.save(); const c = P(0, 0); g.translate(c[0], c[1]); g.scale(0.7, 0.7); g.translate(-c[0], -c[1]); mStalls(); g.restore(); ISO.OX = ox; ISO.OY = oy; }), {spr: 'b', gx: x - 0.3, gy: y - 0.3, kind: 'mStalls'}));
  // walls on cell borders; gaps exactly where the streets pass
  const wl = 0.5; o.push(objAt(x0 + y0, () => wallSeg(x0 + 0.5, y0 + 0.5, x1 - x0, wl))); o.push(objAt(x0 + y0 + 0.1, () => wallSeg(x0 + 0.5, y0 + 0.5, wl, y1 - y0)));
  o.push(objAt(x1 + 8, () => wallSeg(x1 + 0.5 - wl, y0 + 0.5, wl, 8 - y0 - 0.5))); o.push(objAt(x1 + y1 + 0.5, () => wallSeg(x1 + 0.5 - wl, 10, wl, y1 - 9.5)));
  o.push(objAt(11 + y1 + 0.5, () => wallSeg(x0 + 0.5, y1 + 0.5 - wl, 11 - x0 - 0.5, wl))); o.push(objAt(x1 + y1 + 0.6, () => wallSeg(13, y1 + 0.5 - wl, x1 - 12.5, wl)));
  for (const [x, y] of [[x0 + 0.3, y0 + 0.3], [x1 - 0.2, y0 + 0.3], [x0 + 0.3, y1 - 0.2], [x1 - 0.2, y1 - 0.2]]) o.push(objAt(x + y + 1.9, () => tower(x, y)));
  const gate = (x, y, w, d) => () => { wallSeg(x, y, w, d, 96, '#a8a090'); upturnedRoof(x, y, 108, w, d, 30, '#2f9a6a', 0.12); };
  o.push(objAt(x1 + 8 + 1.5, gate(x1 - 0.1, 7.4, 0.8, 0.6))); o.push(objAt(x1 + 10 + 1.5, gate(x1 - 0.1, 10, 0.8, 0.6)));
  o.push(objAt(10.4 + y1 + 1.5, gate(10.4, y1 - 0.1, 0.6, 0.8))); o.push(objAt(13 + y1 + 1.5, gate(13, y1 - 0.1, 0.6, 0.8)));
  scatterTrees(t, o, 12);
  runObjs(o); ctx.restore(); cityLabel(ctx, 'Столиця Хань', 'мури з брамами, площа з Палатою, банк і ряди');
}

// small settlements (camp, farmstead) for the walk-in view
function campTent(x, y, col){ const a = P(x, y, 0), b = P(x + 0.8, y, 0), c2 = P(x + 0.8, y + 0.6, 0), d = P(x, y + 0.6, 0), r0 = P(x, y + 0.3, 46), r1 = P(x + 0.8, y + 0.3, 46);
  poly([a, b, r1, r0], shade(col, 0.75), 2.2); poly([d, c2, r1, r0], col, 2.2); poly([b, c2, r1], shade(col, 0.6), 2.2); const m = P(x + 0.8, y + 0.3, 0); poly([[m[0] - 4, m[1] - 2], [m[0] + 6, m[1] + 3], [r1[0] + 1, r1[1] + 10]], '#3a2414', 1.4); }
function mTent2(){ contact(0.2, 0.3, 1.5, 1.3); campTent(0.25, 0.3, '#d8c49a'); campTent(1.0, 1.05, '#c8b07a'); crate(1.3, 0.35, 0, 0.2); barrel(0.4, 1.4, 0); }
function cityVillage(ctx, kind){ const W = 14, D = 12; citySetup(ctx, W, D, 0.5); seed(kind === 'camp' ? 301 : 302); baseSlab(W, D, kind === 'camp' ? '#d0b878' : '#c0b870');
  const t = grid(W, D); fill(t, 6, 0, 6, D - 1, T.ROAD); fill(t, 0, 6, W - 1, 6, T.ROAD); fill(t, 5, 5, 7, 7, T.PAVE);
  const fc = {}; let L;
  if (kind === 'camp') L = [[mTent2, 1, 1], [mTent2, 8, 1], [mTent2, 2, 8], [mMerchant, 9, 8], [mTent2, 11, 3]];
  else { L = [[mTownhouse, 1, 1], [mTavern, 8, 1], [mMerchant, 1, 8], [mTownhouse, 11, 2]]; for (let x = 8; x < W; x++) for (let y = 8; y < D; y++){ t[x][y] = T.FIELD; fc[x + ',' + y] = (x >> 1) % 2 ? '#c8a848' : '#a8b04a'; } }
  lots(t, L); drawTiles(t, fc);
  const o = []; for (const [f, x, y] of L) o.push(at(f, x, y));
  o.push(objAt(12.5, () => { const p = P(6.5, 6.5, 0); for (let k = 0; k < 7; k++){ const a = k / 7 * 6.283; ell(p[0] + Math.cos(a) * 22, p[1] + Math.sin(a) * 11, 7, 5, '#8a8278', 1.4); } line([p[0] - 14, p[1] + 2], [p[0] + 14, p[1] - 4], '#5a3a22', 5); poly([[p[0] - 10, p[1]], [p[0], p[1] - 30], [p[0] + 10, p[1]]], '#f0902a', 1.6); poly([[p[0] - 5, p[1]], [p[0], p[1] - 16], [p[0] + 5, p[1]]], '#ffe08a', 0); }));
  fill(t, 5, 5, 7, 7, T.PAVE); t[6][6] = 6;
  scatterTrees(t, o, kind === 'camp' ? 5 : 8); runObjs(o); ctx.restore(); }
