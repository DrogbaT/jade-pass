// ===== Food & timber models: garden, field, greenhouse, coop, cellar, water tower, well, woodcutter, carpenter =====
function hull(pts){ pts = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]); const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); const lo = [], up = [];
  for (const p of pts){ while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of pts.slice().reverse()){ while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
  return lo.slice(0, -1).concat(up.slice(0, -1)); }
const UPX = () => ISO.HW * 1.118;
function endGrain(pts, c, cap){ // log end: rings, pith, radial crack
  poly(pts, cap, 1.8); const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  for (const f of [0.82, 0.6, 0.38]){ g.beginPath(); pts.forEach((p, i) => { const q = [cx + (p[0] - cx) * f, cy + (p[1] - cy) * f]; i ? g.lineTo(...q) : g.moveTo(...q); }); g.closePath(); g.lineWidth = 0.9; g.strokeStyle = shade(cap, 0.78); g.stroke(); }
  ell(cx, cy, 1.4, 1.2, shade(cap, 0.6)); const p = pts[Math.floor(rnd() * pts.length)]; line([cx, cy], [cx + (p[0] - cx) * 0.7, cy + (p[1] - cy) * 0.7], shade(cap, 0.55), 1);
  g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.lineWidth = 2.6; g.strokeStyle = shade(c, 0.8); g.stroke(); path(pts); stroke(1.6);
}
function logA(ax, x, y, z, len, r, col = '#7a5034', o = {}){
  const ru = r / UPX(); const sec = t => { const pts = []; for (let k = 0; k < 22; k++){ const a = k / 22 * 6.283, c = Math.cos(a) * ru, s = Math.sin(a) * r; pts.push(ax === 'x' ? P(x + t, y + c, z + r + s) : P(x + c, y + t, z + r + s)); } return pts; };
  const A = sec(0), Bp = sec(len), h = hull(A.concat(Bp));
  poly(h, col, 0);
  const top = ax === 'x' ? P(x + len / 2, y, z + 2 * r) : P(x, y + len / 2, z + 2 * r), bot = ax === 'x' ? P(x + len / 2, y + ru, z) : P(x + ru, y + len / 2, z);
  const gr = g.createLinearGradient(...top, ...bot); gr.addColorStop(0, 'rgba(255,225,180,.3)'); gr.addColorStop(0.45, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(20,8,4,.5)'); path(h); g.fillStyle = gr; g.fill();
  g.save(); path(h); g.clip(); seed(o.seed ?? Math.floor(x * 97 + y * 31 + z));
  for (let k = 0; k < Math.max(3, len * 14); k++){ const a = R(-1.3, 2.0); const t0 = R(0, len * 0.8), t1 = Math.min(len, t0 + R(0.08, 0.35)); const pt = t => { const c = Math.cos(a) * ru, s = Math.sin(a) * r; return ax === 'x' ? P(x + t, y + c, z + r + s) : P(x + c, y + t, z + r + s); }; line(pt(t0), pt(t1), shade(col, R(0.55, 0.75)), R(0.9, 1.6)); }
  if (len > 0.4) for (let k = 0; k < 2; k++){ const t = R(0.15, len - 0.1), a = R(-0.2, 1.2); const c = Math.cos(a) * ru, s = Math.sin(a) * r; const p = ax === 'x' ? P(x + t, y + c, z + r + s) : P(x + c, y + t, z + r + s); ell(p[0], p[1], r * 0.28, r * 0.2, shade(col, 0.5)); ell(p[0] - 0.5, p[1] - 0.5, r * 0.14, r * 0.1, '#c89a62'); }
  g.restore(); path(h); stroke(1.8);
  if (!o.noCap) endGrain(Bp, col, o.cap || '#dcb27a');
}
function stump(x, y, ru, h, col = '#6e4a30'){
  const ring = z => { const p = []; for (let k = 0; k < 22; k++){ const a = k / 22 * 6.283; p.push(P(x + Math.cos(a) * ru, y + Math.sin(a) * ru, z)); } return p; };
  const [sx, sy] = P(x, y, 0); g.save(); g.filter = 'blur(4px)'; ell(sx + 6, sy + 3, ru * UPX() * 1.3, ru * UPX() * 0.6, 'rgba(30,14,6,.4)'); g.restore();
  for (let k = 0; k < 4; k++){ const a = 0.4 + k * 1.6 + R(-0.3, 0.3); const p0 = P(x + Math.cos(a) * ru * 0.8, y + Math.sin(a) * ru * 0.8, h * 0.3), p1 = P(x + Math.cos(a) * ru * 1.7, y + Math.sin(a) * ru * 1.7, 0); oline(p0, p1, col, 6, 1.6); }
  const b = ring(0), t = ring(h); const hh = hull(b.concat(t)); poly(hh, col, 0);
  const gr = g.createLinearGradient(P(x - ru, y + ru, 0)[0], 0, P(x + ru, y - ru, 0)[0] + 20, 0); gr.addColorStop(0, 'rgba(255,220,170,.22)'); gr.addColorStop(1, 'rgba(15,6,2,.45)'); path(hh); g.fillStyle = gr; g.fill();
  g.save(); path(hh); g.clip(); for (let k = 0; k < 9; k++){ const a = R(0, 3.14); line(P(x + Math.cos(a) * ru, y + Math.sin(a) * ru, R(0, h * 0.3)), P(x + Math.cos(a) * ru, y + Math.sin(a) * ru, h - 1), shade(col, 0.6), 1.2); } g.restore();
  path(hh); stroke(1.8); endGrain(t, col, '#d8ae76');
}
function chicken(x, y, s = 1, col = '#f2ebdc', flip = false){
  const [cx, cy] = P(x, y, 0); g.save(); g.translate(cx, cy); g.scale(flip ? -s : s, s);
  ell(2, 1, 10, 3.5, 'rgba(30,14,6,.35)'); line([-2, -6], [-3, 0], '#d8902a', 1.6); line([3, -6], [3, 0], '#d8902a', 1.6);
  g.beginPath(); g.moveTo(-11, -14); g.quadraticCurveTo(-14, -24, -8, -26); g.quadraticCurveTo(-6, -16, -3, -15); g.closePath(); g.fillStyle = shade(col, 0.8); g.fill(); stroke(1.4);
  g.beginPath(); g.ellipse(0, -11, 10, 7, 0.1, 0, 6.283); g.fillStyle = col; g.fill(); stroke(1.5);
  g.beginPath(); g.moveTo(-6, -11); g.quadraticCurveTo(0, -5, 6, -12); g.lineWidth = 1.1; g.strokeStyle = shade(col, 0.7); g.stroke();
  ell(8, -19, 5, 5.5, col, 1.5); poly([[12, -20], [16, -18.5], [12, -17]], '#e8a030', 1); poly([[5, -24], [7, -27.5], [9, -24.5], [11, -27], [11, -23]], '#d8322a', 1); ell(10, -16, 1.6, 2.2, '#d8322a'); ell(9.4, -20, 1, 1, '#1a0e08');
  g.restore();
}
function picketRun(a, b, h = 26, n = 8, col = '#a88a62'){ // a,b world [x,y]; rails + pickets
  for (const zz of [h * 0.35, h * 0.75]) oline(P(a[0], a[1], zz), P(b[0], b[1], zz), shade(col, 0.8), 3, 1.2);
  seed(Math.floor(a[0] * 50 + b[1] * 70)); for (let k = 0; k <= n; k++){ const t = k / n, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; const hh = h * R(0.85, 1.08); const [px, py] = P(x, y, 0); const c = shade(col, R(0.85, 1.1)); poly([[px - 2.5, py], [px + 2.5, py], [px + 2.5, py - hh], [px, py - hh - 4], [px - 2.5, py - hh]], c, 1.3); }
}
function leafClump(sx, sy, r, base = '#4e8a32'){ // potato / veg plant, lit from left
  ell(sx + 3, sy + 1, r * 1.2, r * 0.45, 'rgba(30,14,6,.35)');
  for (let k = 0; k < 5; k++){ const a = k / 5 * 6.283 + R(-0.3, 0.3); const lx = sx + Math.cos(a) * r * 0.55, ly = sy - r * 0.6 + Math.sin(a) * r * 0.3; g.beginPath(); g.ellipse(lx, ly, r * 0.55, r * 0.36, a, 0, 6.283); g.fillStyle = shade(base, Math.sin(a) > 0 ? 0.78 : 0.95); g.fill(); g.lineWidth = 1.2; g.strokeStyle = OL; g.stroke(); }
  g.beginPath(); g.ellipse(sx - r * 0.15, sy - r * 0.9, r * 0.5, r * 0.34, -0.3, 0, 6.283); g.fillStyle = shade(base, 1.2); g.fill(); g.lineWidth = 1.2; g.stroke();
  line([sx - r * 0.4, sy - r * 0.95], [sx + r * 0.05, sy - r * 1.05], shade(base, 1.45), 1.2);
}
function soilBed(x0, y0, x1, y1, z = 0){ // raised furrow ridge along x
  const yc = (y0 + y1) / 2; const pts = []; for (let k = 0; k <= 10; k++){ const x = x0 + (x1 - x0) * k / 10; pts.push(P(x, y0, z + 1)); } for (let k = 10; k >= 0; k--){ const x = x0 + (x1 - x0) * k / 10; pts.push(P(x, yc, z + 9)); }
  poly(pts, '#6a4428', 1.2);
  const fr = []; for (let k = 0; k <= 10; k++){ const x = x0 + (x1 - x0) * k / 10; fr.push(P(x, yc, z + 9)); } for (let k = 10; k >= 0; k--){ const x = x0 + (x1 - x0) * k / 10; fr.push(P(x, y1, z + 1)); }
  poly(fr, '#4e3020', 1.2); seed(Math.floor(x0 * 13 + y0 * 77)); for (let k = 0; k < 14; k++){ const p = P(R(x0, x1), R(y0, y1), 5); ell(p[0], p[1], R(1, 2.2), R(0.8, 1.6), pick(['#8a5e3a', '#3a2214', '#9a6a44'])); }
}
function groundPatch(x0, y0, x1, y1, col, z = 0){ g.save(); g.filter = 'blur(2px)'; poly([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], col, 0); g.restore(); }

// ---------------- FOOD ----------------
function mGarden(){ // Город (картопля, овочі)
  contact(0.2, 0.2, 1.6, 1.6); groundPatch(0.22, 0.22, 1.78, 1.78, 'rgba(90,55,30,.55)');
  picketRun([0.2, 0.2], [1.8, 0.2], 24, 12); picketRun([0.2, 0.2], [0.2, 1.8], 24, 12);
  const rows = [0.35, 0.62, 0.89, 1.16, 1.43];
  rows.forEach((y, ri) => { soilBed(0.35, y, 1.65, y + 0.22); seed(ri * 11 + 3); for (let k = 0; k < 6; k++){ const x = 0.45 + k * 0.21 + R(-0.03, 0.03); const [sx, sy] = P(x, y + 0.11, 9); if (ri === 4 && k > 3){ for (let q = 0; q < 3; q++) ell(sx + R(-8, 8), sy + R(-2, 3), 4, 3, '#c89a5a', 1.2); continue; } leafClump(sx, sy, R(10, 13), ri === 1 ? '#5a9a2a' : ri === 3 ? '#3e7a3a' : '#4e8a32'); if (ri === 1 && rnd() < 0.7){ ell(sx - 3, sy - 16, 2, 2, '#f0f0f0', 1); ell(sx + 4, sy - 14, 2, 2, '#c8a0e0', 1); } if (ri === 3){ ell(sx, sy - 4, 4, 3.5, '#e05a2a', 1.2); } } });
  // hoe and basket of potatoes at the front
  oline(P(1.72, 1.68, 0), P(1.4, 1.9, 70), '#9a6a3c', 3.5, 1.4); poly([P(1.72, 1.66, 0), P(1.8, 1.66, 0), P(1.8, 1.7, 10), P(1.72, 1.7, 10)].map(p => [p[0], p[1]]), '#8a8e96', 1.4);
  const [bx, by] = P(1.85, 1.2, 0); g.beginPath(); g.moveTo(bx - 16, by - 18); g.lineTo(bx - 12, by); g.quadraticCurveTo(bx, by + 5, bx + 12, by); g.lineTo(bx + 16, by - 18); g.closePath(); g.fillStyle = '#b08a52'; g.fill(); stroke(1.8);
  for (let k = 0; k < 4; k++) line([bx - 14 + k * 1, by - 14 + k * 4], [bx + 14 - k, by - 14 + k * 4], '#7a5a32', 1.2);
  for (const [dx, dy] of [[-8, -20], [0, -22], [8, -20], [-3, -17], [5, -16]]) ell(bx + dx, by + dy, 5, 4, '#c89a5a', 1.3);
  ell(bx - 18, by - 18, 15, 16, null, 0); g.beginPath(); g.ellipse(bx, by - 20, 16, 20, 0, Math.PI, 0); g.lineWidth = 2.6; g.strokeStyle = '#7a5a32'; g.stroke();
  picketRun([0.2, 1.8], [1.1, 1.8], 24, 6); picketRun([1.8, 0.2], [1.8, 0.95], 24, 5);
  // gate post gap at the corner, watering can
  const [wx, wy] = P(1.35, 1.92, 0); poly([[wx - 9, wy], [wx + 9, wy], [wx + 8, wy - 16], [wx - 8, wy - 16]], '#7e8a92', 1.6); ell(wx, wy - 16, 8, 3, '#5e6a72', 1.4); oline([wx + 8, wy - 6], [wx + 20, wy - 18], '#7e8a92', 3, 1.2);
}
function wheatRow(x0, x1, y, d, h, seedv){
  seed(seedv); const N = 16, top = [], bot = [];
  for (let k = 0; k <= N; k++){ const x = x0 + (x1 - x0) * k / N; top.push(P(x, y + d * 0.35, h + R(-3, 3))); bot.push(P(x, y + d, 0)); }
  const back = top.map((p, k) => P(x0 + (x1 - x0) * k / N, y, 0));
  poly(back.concat(top.slice().reverse()), '#a8822e', 1.2);
  const face = top.concat(bot.slice().reverse()); poly(face, '#d8aa44', 1.4);
  const gr = g.createLinearGradient(0, top[8][1], 0, bot[8][1]); gr.addColorStop(0, 'rgba(255,240,170,.35)'); gr.addColorStop(1, 'rgba(90,50,10,.45)'); path(face); g.fillStyle = gr; g.fill();
  g.save(); path(face); g.clip(); for (let k = 0; k < (x1 - x0) * 60; k++){ const t = rnd(); const x = x0 + (x1 - x0) * t; const p = P(x, y + d * R(0.35, 1), 0); line([p[0], p[1] - R(0, 6)], [p[0] + R(-2, 3), p[1] - h * R(0.5, 1)], rnd() < 0.5 ? '#b88a32' : '#e8c060', 1); } g.restore();
  for (let k = 0; k < (x1 - x0) * 34; k++){ const t = rnd(); const i = Math.min(N - 1, Math.floor(t * N)); const f = t * N - i; const p = [top[i][0] + (top[i + 1][0] - top[i][0]) * f, top[i][1] + (top[i + 1][1] - top[i][1]) * f]; const a = R(-0.5, 0.3); g.save(); g.translate(p[0] + R(-2, 2), p[1] + R(-2, 4)); g.rotate(a); g.beginPath(); g.ellipse(0, -6, 2.4, 6.5, 0, 0, 6.283); g.fillStyle = pick(['#e8c25a', '#f0d070', '#d8a840']); g.fill(); g.lineWidth = 1; g.strokeStyle = '#6a4414'; g.stroke(); line([0, -12], [1, -18], '#8a6420', 0.8); g.restore(); }
}
function sheaf(x, y, s = 1){ const [cx, cy] = P(x, y, 0); ell(cx + 4, cy + 2, 14 * s, 5 * s, 'rgba(30,14,6,.4)'); g.beginPath(); g.moveTo(cx - 10 * s, cy); g.lineTo(cx - 4 * s, cy - 18 * s); g.lineTo(cx - 12 * s, cy - 36 * s); g.lineTo(cx + 12 * s, cy - 36 * s); g.lineTo(cx + 4 * s, cy - 18 * s); g.lineTo(cx + 10 * s, cy); g.closePath(); g.fillStyle = '#d8aa44'; g.fill(); stroke(1.6); for (let k = 0; k < 6; k++) line([cx - 8 * s + k * 3 * s, cy - 1], [cx - 3 * s + k * s, cy - 18 * s], '#a87a28', 1); poly([[cx - 5 * s, cy - 21 * s], [cx + 5 * s, cy - 21 * s], [cx + 5 * s, cy - 16 * s], [cx - 5 * s, cy - 16 * s]], '#8a5a2a', 1.2); for (let k = 0; k < 7; k++){ const ex = cx - 11 * s + k * 3.6 * s; g.beginPath(); g.ellipse(ex, cy - 39 * s, 2.2 * s, 5 * s, (k - 3) * 0.12, 0, 6.283); g.fillStyle = '#f0d070'; g.fill(); g.lineWidth = 0.9; g.strokeStyle = '#6a4414'; g.stroke(); } }
function mField(){ // Поле (пшениця на зерно)
  contact(0.1, 0.15, 2.8, 1.7); groundPatch(0.12, 0.15, 2.9, 1.85, 'rgba(120,80,35,.5)');
  for (let k = 0; k < 6; k++) wheatRow(0.2, 2.05, 0.2 + k * 0.27, 0.22, 34, 40 + k);
  // harvested strip: stubble + sheaves
  seed(5); for (let k = 0; k < 120; k++){ const p = P(R(2.15, 2.85), R(0.2, 1.8), 0); line(p, [p[0] + R(-1, 1), p[1] - R(3, 6)], pick(['#c8a050', '#a8822e']), 1); }
  for (const [x, y] of [[2.35, 0.45], [2.6, 0.9], [2.35, 1.25], [2.65, 1.6]]) sheaf(x, y, 0.95);
  // scythe leaning on a sheaf and a cart path
  oline(P(2.85, 1.15, 0), P(2.85, 1.0, 80), '#9a6a3c', 3.2, 1.3); const [sx, sy] = P(2.85, 1.0, 80); g.beginPath(); g.moveTo(sx, sy); g.quadraticCurveTo(sx - 30, sy - 12, sx - 46, sy + 4); g.quadraticCurveTo(sx - 26, sy - 4, sx, sy + 5); g.closePath(); g.fillStyle = '#b8bcc4'; g.fill(); stroke(1.5);
}
function glassPane(pts, a = 0.32){ poly(pts, `rgba(190,226,236,${a})`, 0); const m = fmap(pts[0], pts[1], pts[3]); g.save(); path(pts); g.clip(); line(m(0.15, 0.1), m(0.5, 0.9), 'rgba(255,255,255,.45)', 5); line(m(0.55, 0.1), m(0.7, 0.5), 'rgba(255,255,255,.3)', 3); g.restore(); }
function mGreenhouse(){ // Теплиця
  const x = 0.3, y = 0.4, w = 1.4, d = 1.0, H = 52, R2 = 34; contact(x, y, w, d);
  box(x - 0.03, y - 0.03, 0, w + 0.06, d + 0.06, 10, '#8a8378', {lw: 2});
  const z = 10, fr = '#7a5232';
  // back panes (seen through the front)
  glassPane([P(x, y + d, z), P(x, y, z), P(x, y, z + H), P(x, y + d, z + H)], 0.22); glassPane([P(x, y, z), P(x + w, y, z), P(x + w, y, z + H), P(x, y, z + H)], 0.22);
  // inside: two beds with tomatoes & greens
  for (const [yy, base] of [[y + 0.12, '#3e8a3a'], [y + 0.6, '#4e9a32']]){ const b = box(x + 0.1, yy, z, w - 0.2, 0.28, 10, '#6a4428', {t: '#4e3020', lw: 1.6}); seed(Math.floor(yy * 100)); for (let k = 0; k < 6; k++){ const [sx, sy] = P(x + 0.2 + k * 0.2, yy + 0.14, z + 10); oline([sx, sy], [sx, sy - 34], '#8a6a3a', 2, 0.8); leafClump(sx, sy - 6, 9, base); leafClump(sx + 1, sy - 22, 8, shade(base, 1.08)); if (yy < 1) for (let q = 0; q < 3; q++) ell(sx + R(-6, 6), sy - R(10, 26), 3.4, 3.4, '#e0402a', 1); } }
  // frame posts
  for (const [px, py] of [[x, y], [x + w, y], [x, y + d], [x + w, y + d], [x + w / 2, y], [x + w / 2, y + d], [x + w, y + d / 2]]) oline(P(px, py, z), P(px, py, z + H), fr, 4, 1.4);
  // front panes (+y and +x faces)
  const fl = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + H), P(x, y + d, z + H)]; glassPane(fl); const fm = fmap(...[fl[0], fl[1], fl[3]]);
  for (const u of [0.25, 0.5, 0.75]) line(fm(u, 0), fm(u, 1), fr, 2.4); line(fm(0, 0.5), fm(1, 0.5), fr, 2.4);
  const fr2 = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + H), P(x + w, y, z + H)]; glassPane(fr2, 0.28); const rm = fmap(fr2[0], fr2[1], fr2[3]);
  poly(quadUV(rm, 0.32, 0, 0.68, 0.85), 'rgba(120,80,40,.5)', 2); line(rm(0.5, 0), rm(0.5, 0.85), fr, 2); ell(...rm(0.62, 0.42), 1.8, 1.8, '#d8b04a', 1); line(rm(0, 0.5), rm(0.32, 0.5), fr, 2.4); line(rm(0.68, 0.5), rm(1, 0.5), fr, 2.4);
  path(fl); stroke(2.2); path(fr2); stroke(2.2);
  // gable glass roof along x
  const g1 = [P(x + w, y, z + H), P(x + w, y + d, z + H), P(x + w, y + d / 2, z + H + R2)]; glassPane([g1[0], g1[1], g1[2], g1[2]], 0.3); path(g1); stroke(2);
  const back = [P(x, y, z + H), P(x + w, y, z + H), P(x + w, y + d / 2, z + H + R2), P(x, y + d / 2, z + H + R2)]; glassPane(back, 0.2); path(back); stroke(2);
  const front = [P(x, y + d / 2, z + H + R2), P(x + w, y + d / 2, z + H + R2), P(x + w, y + d, z + H), P(x, y + d, z + H)]; glassPane(front, 0.36); const rf = fmap(front[0], front[1], front[3]);
  for (const u of [0.25, 0.5, 0.75]) line(rf(u, 0), rf(u, 1), fr, 2.2); line(front[0], front[1], shade(fr, 0.8), 4); path(front); stroke(2.2);
  poly(quadUV(rf, 0.52, 0.12, 0.72, 0.5), 'rgba(140,100,60,.7)', 1.6); // propped vent
  // watering barrel outside
  barrel(1.85, 0.6, 0); const [bx, by] = P(1.88, 0.66, 30); ell(bx, by, 10, 4, '#4a7a9a');
}
function mCoop(){ // Курник
  contact(0.25, 0.2, 1.6, 1.6); groundPatch(0.3, 0.9, 1.8, 1.8, 'rgba(150,120,60,.45)');
  const x = 0.3, y = 0.25, w = 0.8, d = 0.6, L = 20;
  for (const [lx, ly] of [[x, y], [x + w - 0.05, y], [x, y + d - 0.05], [x + w - 0.05, y + d - 0.05]]) box(lx, ly, 0, 0.05, 0.05, L, '#5a3a22', {lw: 1.5});
  const wl = walls(x, y, L, w, d, 40, '#a8743a', 5); doorOn(wl.mL, 0.62, 0.86, 0.55, '#3a2212'); windowOn(wl.mR, 0.35, 0.45, 0.65, 0.75, false);
  box(x + w, y + 0.1, L + 6, 0.16, 0.35, 18, '#8a5a34', {lw: 1.6}); // nest box
  roofX(x, y, L + 40, w, d, 24, '#8a4a2e', {wall: '#a8743a'});
  // ramp down to the run
  const r = [P(x + 0.55, y + d, L), P(x + 0.75, y + d, L), P(x + 0.75, y + d + 0.45, 0), P(x + 0.55, y + d + 0.45, 0)]; poly(r, '#9a6c44', 1.8); const rm = fmap(r[0], r[1], r[3]); for (let k = 1; k < 6; k++) line(rm(0, k / 6), rm(1, k / 6), '#5a3a22', 1.6);
  // run: wire mesh fence
  const run = [[0.3, 0.95], [1.8, 0.95], [1.8, 1.8], [0.3, 1.8]];
  const mesh = (a, b, h = 30) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 10); for (let k = 0; k <= n; k++){ const t = k / n; const p = P(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0); line(p, [p[0], p[1] - h], 'rgba(200,205,210,.5)', 0.8); } for (const zz of [0, 10, 20, 30]) line(P(...a, zz), P(...b, zz), 'rgba(200,205,210,.55)', 0.9); for (const pt of [a, b]) oline(P(...pt, 0), P(...pt, h + 4), '#5a3a22', 3, 1.2); };
  mesh(run[1], [1.8, 0.95]); mesh([1.1, 0.95], run[1]);
  seed(3); for (let k = 0; k < 40; k++){ const p = P(R(0.4, 1.7), R(1.0, 1.75), 0); line(p, [p[0] + R(-5, 5), p[1] + R(-2, 2)], '#d8b860', 1); }
  const [tx, ty] = P(1.4, 1.1, 0); box(1.25, 1.05, 0, 0.35, 0.1, 8, '#7a5232', {t: '#5a3a22', lw: 1.5}); for (let k = 0; k < 6; k++) ell(tx - 8 + k * 4, ty - 8, 1.4, 1, '#e8d080');
  chicken(0.75, 1.35, 1.05); chicken(1.05, 1.55, 1.0, '#c86a2a', true); chicken(1.45, 1.35, 0.95); chicken(0.55, 1.65, 1.0, '#8a5a3a'); chicken(1.35, 1.7, 1.05, '#f2ebdc', true);
  const [ex, ey] = P(1.65, 1.55, 0); for (const [dx, dy] of [[0, 0], [6, 2], [3, -2]]) ell(ex + dx, ey + dy, 3.2, 2.4, '#f6efe0', 1);
  mesh(run[3], run[2]); mesh([0.3, 0.95], run[3]);
}
function mCellar(){ // Погріб (комора для овочів)
  contact(0.25, 0.25, 1.5, 1.5); const cx = 0.95, cy = 0.9, rr = 0.65, Hd = 52;
  const rings = []; for (let i = 0; i <= 6; i++){ const t = i / 6, z = Hd * Math.sin(t * Math.PI / 2), r = rr * Math.cos(t * Math.PI / 2) + 0.02; for (let k = 0; k < 24; k++){ const a = k / 24 * 6.283; rings.push(P(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9, z)); } }
  const dome = hull(rings); poly(dome, '#8a7a44', 2.2);
  const [ox, oy] = P(cx - 0.3, cy - 0.3, Hd); const rg = g.createRadialGradient(ox, oy, 5, ox + 30, oy + 30, 110); rg.addColorStop(0, 'rgba(255,240,180,.35)'); rg.addColorStop(1, 'rgba(30,20,5,.4)'); path(dome); g.fillStyle = rg; g.fill();
  g.save(); path(dome); g.clip(); seed(8); for (let k = 0; k < 40; k++){ const a = R(0, 6.283), r = R(0, rr); const p = P(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9, Hd * Math.cos(r / rr * Math.PI / 2)); tuft(p[0], p[1], R(0.5, 0.8)); } g.restore();
  // vent pipe
  oline(P(cx - 0.15, cy - 0.15, Hd - 4), P(cx - 0.15, cy - 0.15, Hd + 22), '#6a5a4a', 7, 1.6); box(cx - 0.21, cy - 0.21, Hd + 22, 0.12, 0.12, 5, '#7a6a5a', {lw: 1.5});
  // stone portal on +x side with plank door
  const px = cx + rr - 0.12; const wall = box(px, cy - 0.32, 0, 0.18, 0.64, 46, '#9a9286', {t: '#7a8a44'}); bricks(wall.mR, 5, 4, '#6a645a', 1.3, 0.3); bricks(wall.mL, 5, 1, '#5a544a', 1.2);
  const dm = wall.mR; poly(quadUV(dm, 0.25, 0, 0.75, 0.72), '#3a2212', 2); poly(quadUV(dm, 0.29, 0, 0.71, 0.68), '#6a4428', 1.6); planks(fmap(dm(0.29, 0), dm(0.71, 0), dm(0.29, 0.68)), 3, '#4a2e1a', 1.2, 'v'); line(dm(0.3, 0.2), dm(0.7, 0.5), '#4a2e1a', 2.4); ell(...dm(0.64, 0.35), 2, 2, '#8a8e96', 1);
  // stone steps down to the door
  for (let k = 0; k < 3; k++) box(px + 0.18 + k * 0.1, cy - 0.2, 0, 0.1, 0.4, 6 - k * 2, '#8a8276', {lw: 1.4});
  // produce: sacks, a basket of carrots, barrel of pickles
  sack(1.45, 1.6, 0); sack(1.25, 1.72, 0); barrel(1.7, 0.25, 0); crate(0.55, 1.55, 0, 0.18, '#9a6a3c');
  const [kx, ky] = P(0.64, 1.64, 18); for (let k = 0; k < 6; k++){ const dx = -10 + k * 4; poly([[kx + dx - 2, ky - 2], [kx + dx + 2, ky - 2], [kx + dx, ky + 6]], '#e06a2a', 0.9); line([kx + dx, ky - 2], [kx + dx - 1, ky - 8], '#4e8a32', 1.6); }
}
function mWaterTower(){ // Водонапірна вежа
  contact(0.6, 0.6, 0.6, 0.6); waterTower(0.75, 0.75);
  // pipe to a trough
  oline(P(1.0, 1.15, 4), P(1.0, 1.55, 4), '#5e6a72', 5, 1.4);
  const t = box(0.75, 1.5, 0, 0.75, 0.22, 16, '#7a5232', {t: '#3e6a8a'}); planks(t.mL, 2, '#5a3a22', 1.2, 'h');
  const [wx, wy] = P(1.1, 1.61, 16); ell(wx, wy, 24, 4, 'rgba(255,255,255,.25)');
  // hand pump
  const pb = box(1.45, 1.1, 0, 0.1, 0.1, 40, '#4a5058', {lw: 1.8}); const [hx, hy] = P(1.5, 1.15, 40); oline([hx, hy], [hx + 26, hy - 14], '#3a3f46', 3.5, 1.3); oline(P(1.42, 1.15, 34), P(1.32, 1.15, 30), '#4a5058', 4, 1.3);
  bucket(1.3, 1.35);
  seed(2); for (let k = 0; k < 4; k++) puddle(R(0.9, 1.5), R(1.35, 1.8), R(8, 14));
}
function bucket(x, y){ const [bx, by] = P(x, y, 0); poly([[bx - 8, by - 14], [bx + 8, by - 14], [bx + 6, by], [bx - 6, by]], '#8a6a44', 1.5); ell(bx, by - 14, 8, 3, '#3e6a8a', 1.4); line([bx - 8, by - 9], [bx + 7, by - 9], '#4a4d55', 1.5); g.beginPath(); g.ellipse(bx, by - 14, 8, 10, 0, Math.PI, 0); g.lineWidth = 1.4; g.strokeStyle = OL; g.stroke(); }
function mWell(){ // Криниця
  contact(0.55, 0.55, 0.9, 0.9); const cx = 1.0, cy = 1.0, ru = 0.36, h = 34;
  const ring = z => { const p = []; for (let k = 0; k < 28; k++){ const a = k / 28 * 6.283; p.push(P(cx + Math.cos(a) * ru, cy + Math.sin(a) * ru, z)); } return p; };
  // posts behind
  oline(P(cx - 0.42, cy - 0.05, 0), P(cx - 0.42, cy - 0.05, 96), '#6a4428', 6, 1.8);
  oline(P(cx - 0.42, cy - 0.05, 86), P(cx + 0.42, cy + 0.05, 86), '#7a5232', 5, 1.8);
  const b = ring(0), t = ring(h), hh = hull(b.concat(t)); poly(hh, '#9a9286', 0); g.save(); path(hh); g.clip();
  for (let r = 0; r < 4; r++){ const z0 = r * h / 4; for (let k = 0; k < 10; k++){ const a0 = (k + (r % 2) * 0.5) / 10 * 3.14 - 0.2, a1 = a0 + 0.31; const q = [P(cx + Math.cos(a0) * ru, cy + Math.sin(a0) * ru, z0), P(cx + Math.cos(a1) * ru, cy + Math.sin(a1) * ru, z0), P(cx + Math.cos(a1) * ru, cy + Math.sin(a1) * ru, z0 + h / 4), P(cx + Math.cos(a0) * ru, cy + Math.sin(a0) * ru, z0 + h / 4)]; poly(q, shade('#a49c90', 0.75 + 0.35 * Math.cos(a0 + 0.9) * 0.5 + R(-0.06, 0.06)), 1.2); } } g.restore();
  path(hh); stroke(2); poly(t, '#8a8276', 2); const ti = t.map(p => [p[0] + (P(cx, cy, h)[0] - p[0]) * 0.2, p[1] + (P(cx, cy, h)[1] - p[1]) * 0.2]); poly(ti, '#1e2a30', 1.5); ell(...P(cx, cy, h), 18, 7, 'rgba(80,140,170,.35)');
  logA('x', cx - 0.42, cy, 70, 0.84, 6, '#7a5232'); // windlass drum
  line(P(cx, cy, 70), P(cx, cy, 50), '#4a3a2a', 1.6); { const [bx, by] = P(cx, cy, 50); poly([[bx - 7, by], [bx + 7, by], [bx + 5, by + 13], [bx - 5, by + 13]], '#8a6a44', 1.4); line([bx - 7, by + 4], [bx + 6, by + 4], '#4a4d55', 1.3); }
  oline(P(cx + 0.42, cy + 0.05, 0), P(cx + 0.42, cy + 0.05, 96), '#6a4428', 6, 1.8); oline(P(cx + 0.46, cy + 0.05, 76), P(cx + 0.46, cy + 0.2, 64), '#4a4d55', 3, 1.2);
  // small roof
  const z = 96; const roof = [P(cx - 0.55, cy - 0.3, z - 6), P(cx + 0.55, cy - 0.3, z - 6), P(cx + 0.55, cy, z + 22), P(cx - 0.55, cy, z + 22)]; poly(roof, '#6a4a3a', 2); const roof2 = [P(cx - 0.55, cy, z + 22), P(cx + 0.55, cy, z + 22), P(cx + 0.55, cy + 0.3, z - 6), P(cx - 0.55, cy + 0.3, z - 6)]; poly(roof2, '#8a5e44', 2.2); const rm = fmap(roof2[0], roof2[1], roof2[3]); for (let k = 1; k < 8; k++) line(rm(k / 8, 0), rm(k / 8, 1), '#6a4434', 1.4); line(roof2[0], roof2[1], '#b07a54', 3);
  bucket(1.55, 1.25); const [bx, by] = P(1.55, 1.25, 14); ell(bx, by, 7, 2.5, '#3e6a8a');
}
function mApiary(){ // Пасіка (мед до кулішу)
  contact(0.2, 0.3, 1.6, 1.3); seed(4); for (let k = 0; k < 10; k++){ const p = P(R(0.3, 1.8), R(0.4, 1.8), 0); flowers(...[R(0.3, 1.8), R(0.4, 1.8)]); }
  for (const [x, y, c] of [[0.35, 0.4, '#c8a04a'], [0.95, 0.4, '#5a8aa0'], [0.35, 1.0, '#c86a4a'], [0.95, 1.0, '#d8c8a0']]){
    box(x, y, 0, 0.36, 0.3, 10, '#5a3a22', {lw: 1.5}); const b = box(x + 0.02, y + 0.02, 10, 0.32, 0.26, 34, c); line(b.mR(0, 0.5), b.mR(1, 0.5), shade(c, 0.7), 1.6); line(b.mL(0, 0.5), b.mL(1, 0.5), shade(c, 0.7), 1.6);
    poly(quadUV(b.mR, 0.3, 0.08, 0.7, 0.16), '#2a1a10', 1); box(x - 0.01, y - 0.01, 44, 0.34, 0.28, 6, '#7a6a5a', {lw: 1.6});
    for (let k = 0; k < 4; k++){ const p = b.mR(R(0, 1.4), R(0.2, 1.4)); ell(p[0], p[1], 2, 1.6, '#e8b020', 0.8); }
  }
  const [hx, hy] = P(1.6, 1.4, 0); poly([[hx - 12, hy], [hx + 12, hy], [hx + 10, hy - 22], [hx - 10, hy - 22]], '#c8a060', 1.6); ell(hx, hy - 22, 10, 3.5, '#e8a020', 1.2); poly([[hx - 4, hy - 26], [hx + 4, hy - 26], [hx + 5, hy - 22], [hx - 5, hy - 22]], '#efe6cf', 1);
}

// ---------------- TIMBER ----------------
function axeIn(x, y, z){ const p = P(x, y, z); oline(p, [p[0] + 18, p[1] - 30], '#9a6a3c', 3.5, 1.3); poly([[p[0] - 8, p[1] + 4], [p[0] + 6, p[1] - 2], [p[0] + 4, p[1] + 6], [p[0] - 6, p[1] + 9]], '#8a8e96', 1.3); }
function mWoodcutterHut(){ // Хата лісоруба
  contact(0.2, 0.25, 1.65, 1.5);
  const w = walls(0.25, 0.25, 0, 0.85, 0.65, 54, '#7a5232', 7);
  // log-cabin corners: crossed log ends at the front corners
  for (let k = 0; k < 6; k++){ const z = 4 + k * 9; for (const [cx, cy] of [[1.1, 0.9]]){ const [ex, ey] = P(cx + 0.03, cy + 0.03, z); ell(ex, ey, 5, 4, '#d8ae76', 1.2); ell(ex, ey, 2, 1.5, '#a87a48'); } }
  doorOn(w.mL, 0.58, 0.85, 0.78); windowOn(w.mR, 0.3, 0.42, 0.62, 0.74);
  roofX(0.25, 0.25, 54, 0.85, 0.65, 34, '#6a5a3e', {wall: '#7a5232'}); chimney(0.42, 0.35, 74, 34, '#7a7064');
  // log pile against the right wall (Колоди)
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3 - r; k++) logA('y', 1.3 + k * 0.13 + r * 0.065, 0.3, r * 11, 0.62, 6.5, '#7a5034', {seed: r * 5 + k + 1});
  // chopping block, axe, split pieces
  stump(1.45, 1.35, 0.12, 18); axeIn(1.43, 1.33, 18);
  seed(2); for (let k = 0; k < 6; k++){ const p = P(R(1.1, 1.8), R(1.2, 1.75), 0); const a = R(-1, 1); g.save(); g.translate(p[0], p[1]); g.rotate(a); poly([[-9, -3], [9, -3], [9, 3], [-9, 3]], '#d8b07a', 1.2); line([-9, 3], [9, 3], '#7a5034', 2); g.restore(); }
  oline(P(0.35, 1.25, 0), P(0.3, 1.0, 70), '#8a5e34', 3, 1.2); // leaning buck saw
  const [sx, sy] = P(0.33, 1.12, 36); g.beginPath(); g.moveTo(sx - 4, sy + 30); g.lineTo(sx + 26, sy + 10); g.lineTo(sx + 2, sy - 30); g.lineWidth = 3; g.strokeStyle = '#8a5e34'; g.stroke(); line([sx - 4, sy + 30], [sx + 2, sy - 30], '#c0c4cc', 1.6);
}
function mLumberLot(){ // Лісосіка
  contact(0.1, 0.1, 1.8, 1.8);
  pine(0.45, 0.4, 0.55); pine(1.2, 0.3, 0.5); stump(0.9, 0.75, 0.13, 14); stump(0.45, 1.1, 0.11, 12);
  // felled trunk with branch stubs, sawn in half
  logA('x', 0.6, 1.25, 0, 0.75, 11, '#6e4a30'); logA('x', 1.42, 1.27, 0, 0.42, 11, '#6e4a30');
  // sawhorse
  for (const yy of [0.55, 0.8]){ const a = P(1.55, yy, 0), b = P(1.75, yy, 0), c = P(1.65, yy, 34); oline(a, c, '#7a5232', 3.5, 1.2); oline(b, c, '#7a5232', 3.5, 1.2); }
  logA('y', 1.65, 0.45, 32, 0.5, 6, '#7a5034');
  seed(9); for (let k = 0; k < 20; k++){ const p = P(R(0.6, 1.8), R(0.9, 1.6), 0); ell(p[0], p[1], R(2, 4), R(1.2, 2), pick(['#d8b07a', '#c89a62', '#a87a48'])); }
  bush(0.25, 1.7, 0.6); tuft(...P(1.85, 1.75, 0), 0.6);
}
function mWoodshed(){ // Дровітня
  contact(0.2, 0.3, 1.6, 1.0);
  const x = 0.25, y = 0.35, w = 1.4, d = 0.6, Hb = 70, Hf = 56;
  // back wall
  const bw = box(x, y, 0, w, 0.05, Hb, '#7a5232', {lw: 2}); planks(bw.mL, 6, '#5a3a22', 1.2, 'v');
  // stacked split firewood (end grain wall)
  seed(4); const fz = 4; for (let r = 0; r < 7; r++){ for (let k = 0; k < 15; k++){ const u = (k + (r % 2) * 0.5) / 15; if (u > 0.98) continue; const p = P(x + 0.05 + u * (w - 0.1), y + d - 0.05, fz + r * 8 + 4); const sz = R(4, 6); const a = R(0, 6.28); g.beginPath(); g.moveTo(p[0], p[1]); g.arc(p[0], p[1], sz, a, a + R(1.8, 3.4)); g.closePath(); g.fillStyle = pick(['#dcb27a', '#d0a46a', '#e4be88']); g.fill(); g.lineWidth = 2; g.strokeStyle = '#6e4a30'; g.stroke(); g.lineWidth = 0.8; g.strokeStyle = OL; g.stroke(); } }
  box(x, y + d - 0.05, 0, w, 0.04, 4, '#5a3a22', {lw: 1.4});
  // top of the stack (bark)
  const tp = [P(x + 0.05, y + 0.05, 62), P(x + w - 0.05, y + 0.05, 62), P(x + w - 0.05, y + d - 0.05, 62), P(x + 0.05, y + d - 0.05, 62)]; poly(tp, '#6e4a30', 1.4);
  // posts and lean-to roof
  for (const px of [x + 0.02, x + w - 0.04]) poleZ(px, y + d, 0, Hf, 0.05, '#6a4428');
  const roof = [P(x - 0.08, y - 0.05, Hb + 6), P(x + w + 0.08, y - 0.05, Hb + 6), P(x + w + 0.08, y + d + 0.15, Hf), P(x - 0.08, y + d + 0.15, Hf)]; poly([roof[3], roof[2], [roof[2][0], roof[2][1] + 6], [roof[3][0], roof[3][1] + 6]], '#4a3424', 2); poly([roof[1], roof[2], [roof[2][0], roof[2][1] + 6], [roof[1][0], roof[1][1] + 6]], '#3a2a1c', 2); poly(roof, '#7a6250', 2.2); const rm = fmap(roof[0], roof[1], roof[3]); for (let k = 1; k < 10; k++) line(rm(k / 10, 0), rm(k / 10, 1), '#5a4a3a', 1.4); line(roof[3], roof[2], '#9a8270', 3);
  // chopping block and split logs at the front
  stump(1.3, 1.3, 0.12, 20); axeIn(1.28, 1.28, 20); logA('x', 0.45, 1.3, 0, 0.35, 8, '#7a5034'); sack(0.4, 1.6, 0);
  const [bx, by] = P(0.95, 1.55, 0); for (let k = 0; k < 5; k++){ const a = R(-0.8, 0.8); g.save(); g.translate(bx + R(-16, 16), by + R(-6, 6)); g.rotate(a); poly([[-10, -3], [10, -3], [10, 3], [-10, 3]], '#d8b07a', 1.2); line([-10, 3], [10, 3], '#6e4a30', 2); g.restore(); }
}
function beam(ax, x, y, z, len, s = 0.08, col = '#c08a52'){ const b = ax === 'x' ? box(x, y, z, len, s, s * 70, col, {t: shade(col, 1.12), l: shade(col, 0.92), r: '#e0b27a', lw: 1.5}) : box(x, y, z, s, len, s * 70, col, {t: shade(col, 1.12), l: '#e0b27a', r: shade(col, 0.72), lw: 1.5}); const m = ax === 'x' ? b.mL : b.mR; for (let k = 0; k < 2; k++){ const v = R(0.25, 0.75); line(m(0.05, v), m(0.95, v + R(-0.1, 0.1)), shade(col, 0.78), 0.9); } return b; }
function mCarpentry(){ // Теслярня
  contact(0.2, 0.2, 1.6, 1.5);
  // open shed on posts with a tin roof
  const x = 0.25, y = 0.25, w = 1.2, d = 0.75, H = 66;
  const bw = box(x, y, 0, w, 0.05, H, '#7a5232', {lw: 2}); planks(bw.mL, 6, '#5a3a22', 1.2, 'v');
  // tools on the back wall
  for (const [u, c, len] of [[0.12, '#b8bcc4', 26], [0.2, '#9a6a3c', 30], [0.28, '#b8bcc4', 20]]){ const p = bw.mL(u, 0.85); line(p, [p[0], p[1] + len], c, 3); }
  const sw = bw.mL(0.7, 0.75); g.beginPath(); g.arc(sw[0], sw[1], 12, 0, 6.283); g.lineWidth = 2; g.strokeStyle = '#8a8e96'; g.stroke();
  // workbench with plane and shavings
  for (const [lx, ly] of [[x + 0.15, y + 0.15], [x + 0.95, y + 0.15], [x + 0.15, y + 0.42], [x + 0.95, y + 0.42]]) box(lx, ly, 0, 0.05, 0.05, 36, '#4c301c', {lw: 1.4});
  const tb = box(x + 0.1, y + 0.12, 36, 0.95, 0.36, 8, '#9a6c44', {t: '#c0905a'}); planks(tb.mT, 4, '#7a5232', 1, 'h');
  beam('x', x + 0.25, y + 0.2, 44, 0.6, 0.07, '#d09a62');
  const pl = box(x + 0.55, y + 0.3, 49, 0.14, 0.06, 6, '#8a5a34', {lw: 1.3}); const [hx, hy] = P(x + 0.6, y + 0.33, 55); ell(hx, hy - 3, 3, 3, '#6a4428', 1);
  seed(6); for (let k = 0; k < 12; k++){ const p = P(R(x + 0.1, x + 1.1), R(y + 0.5, y + 1.0), 0); g.beginPath(); g.arc(p[0], p[1] - 2, R(2.5, 4.5), R(0, 3), R(3.5, 6)); g.lineWidth = 1.6; g.strokeStyle = '#e8c890'; g.stroke(); }
  for (const [px, py] of [[x + w - 0.03, y + 0.03], [x + 0.03, y + d], [x + w - 0.03, y + d]]) poleZ(px, py, 0, H, 0.05, '#6a4428');
  const roof = [P(x - 0.08, y - 0.06, H + 8), P(x + w + 0.08, y - 0.06, H + 8), P(x + w + 0.08, y + d + 0.1, H - 6), P(x - 0.08, y + d + 0.1, H - 6)]; poly([roof[3], roof[2], [roof[2][0], roof[2][1] + 5], [roof[3][0], roof[3][1] + 5]], '#4a4640', 2); poly([roof[1], roof[2], [roof[2][0], roof[2][1] + 5], [roof[1][0], roof[1][1] + 5]], '#3a3630', 2); poly(roof, '#8a8478', 2.2); const rm = fmap(roof[0], roof[1], roof[3]); for (let k = 1; k < 10; k++) line(rm(k / 10, 0), rm(k / 10, 1), '#6e6a62', 1.6); for (let k = 0; k < 3; k++){ const u = R(0.1, 0.8); poly(quadUV(rm, u, 0.05, u + 0.1, 0.95), 'rgba(140,70,30,.25)', 0); }
  // sawhorses with a log being squared into a beam (Колода → Брус)
  for (const xx of [0.55, 1.15]){ const a = P(xx, 1.25, 0), b = P(xx, 1.5, 0), c = P(xx, 1.37, 26); oline(a, c, '#7a5232', 3.2, 1.2); oline(b, c, '#7a5232', 3.2, 1.2); }
  logA('x', 0.4, 1.37, 24, 0.95, 9, '#7a5034');
  const half = box(1.05, 1.31, 24, 0.0, 0.0, 0, '#000', {lw: 0});
  // finished mine support frame leaning on the right post
  const fx = 1.7; oline(P(fx, 0.35, 0), P(fx, 0.35, 74), '#c08a52', 7, 1.8); oline(P(fx, 0.95, 0), P(fx, 0.95, 74), '#c08a52', 7, 1.8); oline(P(fx, 0.28, 76), P(fx, 1.02, 76), '#b07a42', 8, 1.8);
}
function mBeamYard(){ // Склад брусів і колод
  contact(0.15, 0.2, 1.7, 1.6);
  // log stack on chocks (Колоди)
  box(0.3, 0.3, 0, 0.08, 0.9, 6, '#5a3a22', {lw: 1.4}); box(0.95, 0.3, 0, 0.08, 0.9, 6, '#5a3a22', {lw: 1.4});
  for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++) logA('x', 0.2, 0.36 + k * 0.2 + r * 0.1, 6 + r * 17, 0.95, 9, '#6e4a30', {seed: r * 7 + k + 1});
  // beams stacked crosswise (Бруси)
  for (let r = 0; r < 5; r++){ const z = r * 6.3; if (r % 2 === 0) for (let k = 0; k < 4; k++) beam('y', 1.3 + k * 0.12, 0.35, z, 0.7, 0.09); else for (let k = 0; k < 2; k++) beam('x', 1.28, 0.42 + k * 0.48, z, 0.5, 0.09, '#a87a48'); }
  // a hand cart with planks
  const cx = 1.25, cy = 1.4; const bed = box(cx, cy, 14, 0.55, 0.3, 6, '#8a5a34', {t: '#a87a48', lw: 1.6}); for (let k = 0; k < 3; k++) beam('x', cx + 0.02, cy + 0.03 + k * 0.09, 20, 0.6, 0.08);
  for (const yy of [cy + 0.3]){ const [wx, wy] = P(cx + 0.27, yy, 13); ell(wx, wy, 7, 13, '#6a4428', 2); ell(wx, wy, 2, 3, '#3a2a1a'); }
  oline(P(cx, cy + 0.15, 20), P(cx - 0.35, cy + 0.15, 4), '#7a5232', 3, 1.2);
  // tally sign
  poleZ(0.25, 1.55, 0, 40, 0.04); const sg = box(0.15, 1.55, 30, 0.3, 0.02, 18, '#b08a5a', {lw: 1.4}); for (let k = 0; k < 4; k++) line(sg.mL(0.15 + k * 0.12, 0.2), sg.mL(0.17 + k * 0.12, 0.8), '#3a2212', 1.4); line(sg.mL(0.12, 0.3), sg.mL(0.6, 0.7), '#3a2212', 1.4);
}

const FARM = [
  {t: 'Город', s: 'Овочі · картопля', f: mGarden, w: 2, d: 2},
  {t: 'Поле', s: 'зерно для кулішу', f: mField, w: 3, d: 2, sc: 0.78},
  {t: 'Теплиця', s: 'Овочі цілий рік', f: mGreenhouse, w: 2, d: 2},
  {t: 'Курник', s: 'яйця', f: mCoop, w: 2, d: 2},
  {t: 'Погріб', s: 'зберігає Овочі', f: mCellar, w: 2, d: 2},
  {t: 'Водонапірна вежа', s: 'полив, швидший ріст', f: mWaterTower, w: 2, d: 2, yo: 40, sc: 0.9},
  {t: 'Криниця', s: 'вода', f: mWell, w: 2, d: 2},
  {t: 'Пасіка', s: 'мед', f: mApiary, w: 2, d: 2},
  {t: 'Хата лісоруба', s: 'Колоди', f: mWoodcutterHut, w: 2, d: 2},
  {t: 'Лісосіка', s: 'рубка дерев', f: mLumberLot, w: 2, d: 2},
  {t: 'Дровітня', s: 'Дрова', f: mWoodshed, w: 2, d: 2},
  {t: 'Теслярня', s: 'Колоди → Бруси, опори', f: mCarpentry, w: 2, d: 2},
];
function drawFarm(ctx, only){
  setCtx(ctx); const W = ctx.canvas.width, Hh = ctx.canvas.height;
  const bg = ctx.createLinearGradient(0, 0, 0, Hh); bg.addColorStop(0, '#3a2a3e'); bg.addColorStop(1, '#2a2026'); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, Hh);
  ctx.fillStyle = '#f3e3c3'; ctx.font = '900 46px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Їжа й дерево', 50, 70);
  ctx.font = '700 22px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText('Будівлі для харчування селища та лісоруб і тесля', 52, 104);
  ISO.HW = 80; ISO.HH = 40; const cw = 500, ch = 510, S = 1.38;
  const list = only != null ? [FARM[only]] : FARM;
  list.forEach((it, k) => {
    const col = k % 4, row = Math.floor(k / 4); const cx = col * cw + cw / 2, cy = 140 + row * ch;
    ctx.fillStyle = 'rgba(255,240,210,.05)'; ctx.beginPath(); ctx.roundRect(col * cw + 14, cy, cw - 28, ch - 20, 22); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.roundRect(col * cw + 14, cy, cw - 28, ch - 20, 22); ctx.clip();
    ctx.translate(cx, cy + 200 + (it.yo || 0)); ctx.scale(S * (it.sc || 1), S * (it.sc || 1)); ISO.OX = -(it.w - it.d) * ISO.HW / 2; ISO.OY = (it.w === 3 ? 20 : 0);
    plate(it.w, it.d); try { it.f(); } catch (e){ ctx.fillStyle = 'red'; ctx.font = '14px monospace'; ctx.fillText(e.message, -150, 0); console.log(e.stack); }
    ctx.restore();
    ctx.fillStyle = '#f3e3c3'; ctx.font = '900 30px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(it.t, cx, cy + ch - 62);
    ctx.font = '700 18px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText(it.s, cx, cy + ch - 36);
  });
  if (only != null) return;
  const y0 = 140 + 3 * ch + 10; ctx.fillStyle = '#f3e3c3'; ctx.font = '900 34px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Нові NPC', 50, y0 + 20);
  ['woodcutter', 'carpenter', 'cook'].forEach((k, i) => { const x = 180 + i * 300, y = y0 + 330; ctx.fillStyle = '#d6a362'; ctx.beginPath(); ctx.ellipse(x, y, 80, 32, 0, 0, 6.283); ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = OL; ctx.stroke(); ell(x + 6, y + 2, 34, 11, 'rgba(30,15,10,.45)'); const s = heroSprite(k, 1.75); ctx.drawImage(s.cv, x - s.ox, y - s.oy); ctx.fillStyle = '#f3e3c3'; ctx.font = '900 26px Rubik, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(HEROES[k].name, x, y + 70); ctx.font = '700 16px Rubik, sans-serif'; ctx.fillStyle = '#c8a880'; ctx.fillText(HEROES[k].role, x, y + 92); });
}
