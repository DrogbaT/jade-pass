// ===== "Нефритовий Перевал": wasteland, mountains, miners' village (isometric diorama) =====
let VN = 10; const LV = 30, BASE = 34; let PEXT = 0;
// розширення ділянки: +n клітинок по краях +x і +y; полотно й центр зсуваються, щоб усе влізло
const EXT_ADD = [0, 4, 8, 10];
function setExt(n){ n = Math.min(n || 0, EXT_ADD.length - 1); const c = EXT_ADD[n]; if (PEXT !== c) PEAKS = null; PEXT = c; VN = 10 + c; ISO.OX = 1000 + c * 90; if (typeof W0 !== 'undefined'){ W0 = 2000 + c * 180; H0 = 1520 + c * 90; } }
ISO.HW = 90; ISO.HH = 45; ISO.OX = 1000; ISO.OY = 440;
const H = [];
const ROCK = 6; // interior rock / outcrop marker (level >= ROCK is not buildable)
let PLOT = null; // current plot art config (set by setPlot)
function buildHeights(){
  H.length = 0;
  for (let i = 0; i < VN; i++){ H[i] = []; for (let j = 0; j < VN; j++) H[i][j] = Math.min(i, j) <= 1 ? 5 : (i < 10 && j < 10 ? PLOT.level(i, j) : null); }
  for (let i = 0; i < VN; i++) for (let j = 0; j < VN; j++) if (H[i][j] === null){ let h = H[Math.min(i, 9)][Math.min(j, 9)]; if (h >= ROCK) h = H[Math.min(i, 9) - (i >= 10 ? 0 : 0)][Math.min(j, 9)] >= ROCK ? 1 : h; if (h >= ROCK) h = 1; if (h === PLOT.riverLevel) h = PLOT.riverLevel + 1; H[i][j] = h; }
}
const hAt = (i, j) => (i < 0 || j < 0 || i >= VN || j >= VN) ? -99 : H[i][j];
let Z = (x, y) => hAt(Math.floor(x), Math.floor(y)) * LV;

const MAT = {
  rock:  {top: '#a5806a', l: '#a3644a', r: '#6e3c30', strata: '#5a2e24'},
  sand:  {top: '#d6a362', l: '#b96d3c', r: '#7e4029', strata: '#6a3420'},
  waste: {top: '#d9ae6e', l: '#bc723f', r: '#80442a', strata: '#6a3420'},
  river: {top: '#9a6c48', l: '#8a5636', r: '#5e3424', strata: '#4a2618'},
};
const matOf = h => (PLOT && PLOT.mat) ? PLOT.mat(h) : (h >= 4 ? MAT.rock : h === 0 ? MAT.river : h === 1 ? MAT.waste : MAT.sand);

function drawSky(ctx){
  const W = ctx.canvas.width, Hh = ctx.canvas.height;
  const gr = ctx.createLinearGradient(0, 0, 0, Hh);
  gr.addColorStop(0, '#2a1f3d'); gr.addColorStop(0.35, '#6a3550'); gr.addColorStop(0.6, '#c4643e'); gr.addColorStop(0.78, '#f0a656'); gr.addColorStop(1, '#3a2630');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, W, Hh);
  // sun low on the left
  const sx = 260, sy = 330;
  const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, 420); sg.addColorStop(0, 'rgba(255,236,170,.95)'); sg.addColorStop(0.12, 'rgba(255,200,110,.75)'); sg.addColorStop(0.4, 'rgba(255,150,70,.25)'); sg.addColorStop(1, 'rgba(255,120,60,0)');
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, Hh);
  ell(sx, sy, 62, 62, '#ffe7a8');
  // distant mountain ranges
  seed(77);
  const range = (y0, amp, col, step) => { ctx.beginPath(); ctx.moveTo(0, Hh); let x = 0, y = y0; ctx.lineTo(0, y); while (x < W){ x += R(step * 0.5, step); y = y0 - R(0, amp); ctx.lineTo(x, y); x += R(step * 0.4, step * 0.8); ctx.lineTo(x, y0 - R(0, amp * 0.35)); } ctx.lineTo(W, Hh); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); };
  range(640, 230, '#7a4660', 120); range(720, 180, '#5e3650', 110); range(800, 120, '#45283e', 90);
  // haze
  // desert plain reaching the horizon
  const hy = 860;
  const pl = ctx.createLinearGradient(0, hy, 0, Hh); pl.addColorStop(0, '#8a5a48'); pl.addColorStop(0.25, '#b07448'); pl.addColorStop(1, '#c98a52');
  ctx.fillStyle = pl; ctx.fillRect(0, hy, W, Hh - hy);
  // far mesas on the plain
  for (const [mx, mw, mh] of [[120, 160, 60], [1700, 220, 80], [1450, 90, 40], [420, 80, 34]]){ ctx.fillStyle = '#6e4048'; ctx.beginPath(); ctx.moveTo(mx - mw / 2 - 20, hy + 4); ctx.lineTo(mx - mw / 2, hy - mh); ctx.lineTo(mx + mw / 2, hy - mh); ctx.lineTo(mx + mw / 2 + 24, hy + 4); ctx.closePath(); ctx.fill(); }
  // dunes / wind streaks
  for (let k = 0; k < 40; k++){ const y = hy + 20 + Math.pow(rnd(), 0.7) * (Hh - hy); const x = R(0, W); ctx.strokeStyle = 'rgba(120,70,40,.25)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y - 6, x + R(60, 140), y); ctx.stroke(); }
  for (let k = 0; k < 60; k++){ const y = hy + 30 + rnd() * (Hh - hy); ell(R(0, W), y, R(2, 5), R(1, 2.5), 'rgba(90,50,30,.45)'); }
  const hz = ctx.createLinearGradient(0, 600, 0, 900); hz.addColorStop(0, 'rgba(240,150,90,0)'); hz.addColorStop(1, 'rgba(240,150,90,.25)'); ctx.fillStyle = hz; ctx.fillRect(0, 600, W, 300);
}

function crackedMud(cx, cy){ for (let k = 0; k < 5; k++){ let x = cx + R(-40, 40), y = cy + R(-18, 18); g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 3; q++){ x += R(-14, 14); y += R(-6, 6); g.lineTo(x, y); } g.lineWidth = 1.6; g.strokeStyle = '#5e3a22'; g.stroke(); } }

function drawCell(i, j){
  const h = H[i][j], z = h * LV, M = matOf(h);
  seed(i * 131 + j * 17 + 5);
  const top = [P(i, j, z), P(i + 1, j, z), P(i + 1, j + 1, z), P(i, j + 1, z)];
  const zb = -BASE;
  // left (+y) face and right (+x) face down to the base; painter's order hides the rest
  const lf = [P(i, j + 1, zb), P(i + 1, j + 1, zb), P(i + 1, j + 1, z), P(i, j + 1, z)];
  const rf = [P(i + 1, j, zb), P(i + 1, j + 1, zb), P(i + 1, j + 1, z), P(i + 1, j, z)];
  const lowL = Math.max(hAt(i, j + 1), -1), lowR = Math.max(hAt(i + 1, j), -1);
  const EL = (a, b) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineWidth = 2.2; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); };
  if (lowL < h){ poly(lf, M.l, 0); faceDetail(fmap(lf[0], lf[1], lf[3]), z - zb, M, 'l');
    EL(lf[0], lf[1]);
    if (!(hAt(i - 1, j) === h && hAt(i - 1, j + 1) === hAt(i, j + 1))) EL(lf[0], lf[3]);
    if (lowR < h) EL(lf[1], lf[2]); }
  if (lowR < h){ poly(rf, M.r, 0); faceDetail(fmap(rf[0], rf[1], rf[3]), z - zb, M, 'r');
    EL(rf[0], rf[1]);
    if (!(hAt(i, j - 1) === h && hAt(i + 1, j - 1) === hAt(i + 1, j))) EL(rf[0], rf[3]);
    if (lowL < h) EL(rf[1], rf[2]); }
  // top
  poly(top, M.top, 1.2, M.top);
  const m = fmap(top[0], top[1], top[3]);
  if (h === 0 && PLOT.riverLevel === 0){ const [cx, cy] = m(0.5, 0.5); for (let k = 0; k < 4; k++){ const [x, y] = m(R(0.1, 0.9), R(0.1, 0.9)); ell(x, y, R(3, 6), R(2, 3), '#b5b0a4', 1.2); } }
  else for (let k = 0; k < 9; k++){ const [x, y] = m(R(0.08, 0.92), R(0.08, 0.92)); pebble(x, y, R(1.6, 3.8)); }
  if (h >= ROCK) for (let k = 0; k < 3; k++){ const [x, y] = m(R(0.2, 0.8), R(0.2, 0.8)); line([x - 12, y], [x + 10, y + 4], shade(M.top, 0.75), 1.6); }
  // outline only real edges (height changes), so plates read as one terrain
  const E = (a, b) => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineWidth = 2.4; g.strokeStyle = OL; g.lineCap = 'round'; g.stroke(); };
  if (hAt(i + 1, j) !== h) E(top[1], top[2]);
  if (hAt(i, j + 1) !== h) E(top[2], top[3]);
  if (hAt(i - 1, j) !== h) E(top[0], top[3]);
  if (hAt(i, j - 1) !== h) E(top[0], top[1]);
  // sunlit lip on cliff edges
  if (lowL < h) line(top[3], top[2], 'rgba(255,210,140,.45)', 3);
}
function faceDetail(m, hpx, M, side){
  // strata: horizontal bands each level, rugged cracks, a few embedded stones
  const levels = hpx / LV;
  for (let k = 1; k < levels; k++){ const v = k / levels; g.beginPath(); for (let t = 0; t <= 1.001; t += 0.25){ const [x, y] = m(t, v + R(-0.02, 0.02)); if (t === 0) g.moveTo(x, y); else g.lineTo(x, y); } g.lineWidth = 1.8; g.strokeStyle = M.strata; g.stroke(); }
  for (let k = 0; k < Math.ceil(levels * 0.6); k++){ const u = R(0.1, 0.9), v = R(0.1, 0.9); line(m(u, v), m(u + R(-0.08, 0.08), v - R(0.08, 0.2)), M.strata, 1.6); }
  for (let k = 0; k < Math.ceil(levels * 0.5); k++){ const [x, y] = m(R(0.1, 0.9), R(0.15, 0.95)); blob(x, y, R(3, 6), 6, 0.3, 0.7); g.fillStyle = side === 'l' ? shade(M.l, 1.15) : shade(M.r, 1.2); g.fill(); g.lineWidth = 1.2; g.strokeStyle = M.strata; g.stroke(); }
  const [hx, hy] = m(0.5, 0.97); // top light band on sunlit faces
  if (side === 'l'){ g.save(); g.globalAlpha = 0.15; poly([m(0, 1), m(1, 1), m(1, 0.85), m(0, 0.85)], '#ffd9a0', 0); g.restore(); }
}

// ---------- props ----------
function spire(x, y, s, seedv){ // mountain with an isometric footprint (diamond base following the terrain)
  seed(seedv);
  const z = Z(x, y); const ci = Math.floor(x), cj = Math.floor(y); const inner = hAt(ci + 1, cj) >= hAt(ci, cj) && hAt(ci, cj + 1) >= hAt(ci, cj); const r = inner ? 0.78 : 0.5;
  const L = P(x - r, y + r, z), F = P(x + r, y + r, z), Rt = P(x + r, y - r, z), C = P(x, y, z);
  const hgt = R(150, 250) * s;
  const peaks = Math.floor(R(1, 3.99));
  const sil = [L];
  let mainI = 1, best = 1e9;
  const n = peaks * 2 - 1;
  for (let k = 0; k < n; k++){
    const t = (k + 1) / (n + 1); const isPeak = k % 2 === 0;
    const hx = L[0] + (Rt[0] - L[0]) * t + R(-10, 10) * s;
    const env = Math.pow(Math.sin(t * Math.PI), 0.7);
    const hy = C[1] - (isPeak ? hgt * env * R(0.75, 1.0) : hgt * env * R(0.4, 0.6));
    sil.push([hx, hy]); if (hy < best){ best = hy; mainI = sil.length - 1; }
  }
  sil.push(Rt);
  let top = sil[mainI];
  // jagged crags between key points
  const jag = [sil[0]]; let newMain = 0;
  for (let k = 0; k < sil.length - 1; k++){ const a = sil[k], b = sil[k + 1]; const n2 = 3; for (let q = 1; q < n2; q++){ const t = q / n2; jag.push([a[0] + (b[0] - a[0]) * t + R(-5, 5), a[1] + (b[1] - a[1]) * t + R(-4, 9) * s]); } jag.push(b); if (k + 1 === mainI) newMain = jag.length - 1; }
  sil.length = 0; sil.push(...jag); mainI = newMain; top = sil[mainI];
  const shoulder = [F[0] + (top[0] - F[0]) * 0.45 + R(-6, 6), F[1] + (top[1] - F[1]) * 0.45];
  // lit face (left), shadow face (right)
  poly([...sil.slice(0, mainI + 1), shoulder, F], '#b97e5e', 0);
  poly([...sil.slice(mainI), Rt, F, shoulder], '#7a4536', 0);
  // secondary peaks also cast their own small shadow facets
  for (let k = 1; k < sil.length - 1; k += 2){ if (k === mainI) continue; const p = sil[k]; poly([p, sil[k + 1], [p[0] + 8, p[1] + 34 * s]], '#94573f', 0); }
  // gullies & strata
  for (let q = 0; q < 5; q++){ const t = R(0.25, 0.8); const p = [top[0] + (L[0] - top[0]) * t * R(0.3, 0.9), top[1] + (F[1] - top[1]) * t]; line(p, [p[0] - R(6, 16), p[1] + R(14, 28)], '#8e5440', 1.8); }
  for (let q = 0; q < 4; q++){ const t = R(0.25, 0.8); const p = [top[0] + (Rt[0] - top[0]) * t * R(0.3, 0.9), top[1] + (F[1] - top[1]) * t]; line(p, [p[0] + R(6, 16), p[1] + R(10, 20)], '#5a2e26', 1.8); }
  // rock bands on the faces
  g.save(); path([...sil, F]); g.clip();
  for (let q = 0; q < 6; q++){ const yy = top[1] + (F[1] - top[1]) * R(0.15, 0.9); g.fillStyle = q % 2 ? 'rgba(255,200,150,.10)' : 'rgba(70,30,30,.12)'; g.beginPath(); g.moveTo(L[0] - 10, yy); g.lineTo(Rt[0] + 10, yy + R(-10, 10)); g.lineTo(Rt[0] + 10, yy + 12); g.lineTo(L[0] - 10, yy + 10); g.fill(); }
  g.restore();
  line(top, [shoulder[0] - 3, shoulder[1]], 'rgba(255,214,160,.55)', 2.5);
  line([top[0] - 3, top[1] + 4], [top[0] - 18 * s, top[1] + 40 * s], 'rgba(255,214,160,.5)', 2);
  // rubble at the foot
  for (let q = 0; q < 4; q++){ const t = R(0.1, 0.9); const side = rnd() < 0.5; const a = side ? L : Rt; const p = [a[0] + (F[0] - a[0]) * t, a[1] + (F[1] - a[1]) * t - 2]; blob(p[0], p[1], R(4, 8), 6, 0.3, 0.6); g.fillStyle = side ? '#a8705a' : '#6e3e30'; g.fill(); g.lineWidth = 1.4; g.strokeStyle = OL; g.stroke(); }
  path([...sil, F]); g.lineWidth = 2.4; g.strokeStyle = OL; g.lineJoin = 'round'; g.stroke();
  line(top, shoulder, OL, 1.8); line(shoulder, F, OL, 1.8);
}
function deadTree(x, y, s){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  ell(bx + 10, by + 3, 30 * s, 10 * s, 'rgba(40,20,10,.3)');
  const br = (x0, y0, a, L, w, d) => { const x1 = x0 + Math.cos(a) * L, y1 = y0 + Math.sin(a) * L; oline([x0, y0], [x1, y1], '#5e4232', w, 1.8); line([x0 - w * 0.2, y0], [x1 - w * 0.2, y1], '#7e5e48', w * 0.3); if (d > 0){ br(x1, y1, a - R(0.3, 0.7), L * 0.68, w * 0.65, d - 1); br(x1, y1, a + R(0.3, 0.7), L * 0.68, w * 0.65, d - 1); } };
  br(bx, by, -Math.PI / 2 + R(-0.1, 0.1), 55 * s, 9 * s, 3);
}
function bush(x, y, s){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  ell(bx + 4, by + 2, 18 * s, 6 * s, 'rgba(40,20,10,.25)');
  for (let k = 0; k < 9; k++){ const a = -Math.PI * R(0.1, 0.9); line([bx, by], [bx + Math.cos(a) * 20 * s, by + Math.sin(a) * 18 * s], '#3a2414', 3); line([bx, by], [bx + Math.cos(a) * 20 * s, by + Math.sin(a) * 18 * s], '#8a6a3a', 1.6); }
  for (let k = 0; k < 4; k++){ blob(bx + R(-12, 12) * s, by - R(6, 16) * s, R(5, 8) * s, 7, 0.3, 0.8); g.fillStyle = pick(['#8a8a3a', '#a09040', '#6f7a34']); g.fill(); g.lineWidth = 1.4; g.strokeStyle = '#3a3a14'; g.stroke(); }
}
function rock(x, y, s, col = '#a39a8a'){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  ell(bx + 6, by + 3, 26 * s, 9 * s, 'rgba(40,20,10,.3)');
  const pts = [[bx - 24 * s, by], [bx - 20 * s, by - 20 * s], [bx - 4 * s, by - 32 * s], [bx + 14 * s, by - 28 * s], [bx + 24 * s, by - 8 * s], [bx + 20 * s, by + 3]];
  poly(pts, col, 2.2);
  poly([[bx - 2 * s, by - 31 * s], [bx + 14 * s, by - 28 * s], [bx + 24 * s, by - 8 * s], [bx + 20 * s, by + 3], [bx, by + 3]], shade(col, 0.72), 0);
  poly([[bx - 18 * s, by - 18 * s], [bx - 5 * s, by - 29 * s], [bx - 2 * s, by - 20 * s], [bx - 10 * s, by - 12 * s]], shade(col, 1.25), 0);
  poly(pts, null, 2.2);
}
function bones(x, y){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  // ox skull + ribs
  for (let k = 0; k < 4; k++){ g.beginPath(); g.arc(bx + 18 + k * 8, by + 2, 12, Math.PI * 1.05, Math.PI * 1.85); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3; g.strokeStyle = '#efe6cf'; g.stroke(); }
  poly([[bx - 14, by - 10], [bx + 6, by - 12], [bx + 8, by], [bx + 2, by + 8], [bx - 8, by + 8], [bx - 14, by]], '#efe6cf', 2);
  ell(bx - 6, by - 3, 3, 3, '#2a1a10'); ell(bx + 2, by - 4, 3, 3, '#2a1a10');
  for (const sx of [-1, 1]){ g.beginPath(); g.moveTo(bx - 4 + sx * 10, by - 10); g.quadraticCurveTo(bx - 4 + sx * 24, by - 14, bx - 4 + sx * 22, by - 26); g.lineWidth = 5; g.strokeStyle = OL; g.stroke(); g.lineWidth = 3; g.strokeStyle = '#e0d4b4'; g.stroke(); }
}
function crystals(x, y, s){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  glow(bx, by - 20 * s, 60 * s, 'rgba(70,255,150,A)', 0.35);
  for (const [dx, h, w, a] of [[-14, 34, 8, -0.35], [0, 50, 10, 0], [13, 30, 8, 0.4], [6, 20, 6, 0.7]]){
    const ax = bx + dx * s, ay = by; const tx = ax + Math.sin(a) * h * s, ty = ay - Math.cos(a) * h * s;
    const nx = Math.cos(a) * w * s, ny = Math.sin(a) * w * s;
    poly([[ax - nx, ay - ny], [tx - nx * 0.6, ty - ny * 0.6], [tx, ty - 6 * s], [tx + nx * 0.6, ty + ny * 0.6], [ax + nx, ay + ny]], '#2fb86a', 2);
    poly([[ax, ay], [tx, ty - 6 * s], [tx + nx * 0.6, ty + ny * 0.6], [ax + nx, ay + ny]], '#1f8a50', 0);
    line([ax - nx * 0.4, ay - 4], [tx - nx * 0.3, ty], '#b8ffd8', 1.6);
    poly([[ax - nx, ay - ny], [tx - nx * 0.6, ty - ny * 0.6], [tx, ty - 6 * s], [tx + nx * 0.6, ty + ny * 0.6], [ax + nx, ay + ny]], null, 2);
  }
}
function poleZ(x, y, z, h, w = 0.05, c = '#5d3c24'){ box(x - w / 2, y - w / 2, z, w, w, h, c, {lw: 2}); }

// wooden cabin with gable roof; ridge along x (alongX) or y
function cabin(x, y, w, d, wallH, roofH, o){
  const z = Z(x + w / 2, y + d / 2);
  ell(...P(x + w / 2 + 0.15, y + d / 2 + 0.15, z), (w + d) * 60, (w + d) * 22, 'rgba(40,20,10,.3)');
  // stone footing
  box(x - 0.03, y - 0.03, z, w + 0.06, d + 0.06, 8, '#8a8378', {lw: 2});
  const b = box(x, y, z + 8, w, d, wallH, o.wall, {noTop: true});
  planks(b.mL, 6, shade(o.wall, 0.7), 1.4, 'h'); planks(b.mR, 6, shade(o.wall, 0.55), 1.4, 'h');
  // corner logs
  for (const [cx, cy] of [[x + w, y + d], [x, y + d], [x + w, y]]){ const p0 = P(cx, cy, z + 8), p1 = P(cx, cy, z + 8 + wallH); oline(p0, p1, shade(o.wall, 0.8), 5, 1.6); }
  // door + window
  const dm = o.doorOnLeft ? b.mL : b.mR;
  poly(quadUV(dm, 0.36, 0, 0.62, 0.72), '#4a2c18', 2); line(dm(0.36, 0.72), dm(0.62, 0.72), '#2a1a10', 2); ell(...dm(0.57, 0.36), 1.8, 1.8, '#c9a03a');
  const wm = o.doorOnLeft ? b.mR : b.mL;
  poly(quadUV(wm, 0.35, 0.35, 0.65, 0.72), '#ffcf6a', 2.2); line(wm(0.5, 0.35), wm(0.5, 0.72), '#4a2c18', 2); line(wm(0.35, 0.53), wm(0.65, 0.53), '#4a2c18', 2);
  glow(...wm(0.5, 0.53), 34, 'rgba(255,190,90,A)', 0.4);
  poly(quadUV(wm, 0.3, 0.3, 0.7, 0.34), '#5a3a22', 1.5);
  // gable roof
  const zt = z + 8 + wallH, ov = 0.06, R0 = o.roof;
  if (o.ridgeX){
    const g1 = [P(x + w, y, zt), P(x + w, y + d, zt), P(x + w, y + d / 2, zt + roofH)];
    poly(g1, shade(o.wall, 0.6), 2.2); planks(fmap(g1[0], g1[1], [g1[2][0], g1[2][1]]), 3, shade(o.wall, 0.45), 1.2, 'v');
    const back = [P(x - ov, y - ov, zt - 4), P(x + w + ov, y - ov, zt - 4), P(x + w + ov, y + d / 2, zt + roofH), P(x - ov, y + d / 2, zt + roofH)];
    poly(back, shade(R0, 0.7), 2.4);
    const front = [P(x - ov, y + d / 2, zt + roofH), P(x + w + ov, y + d / 2, zt + roofH), P(x + w + ov, y + d + ov, zt - 4), P(x - ov, y + d + ov, zt - 4)];
    poly(front, R0, 2.4); const fm = fmap(front[0], front[1], front[3]);
    for (let k = 1; k < 7; k++) line(fm(k / 7, 0), fm(k / 7, 1), shade(R0, 0.75), 1.6);
    if (o.rust) for (let k = 0; k < 3; k++) poly(quadUV(fm, R(0.1, 0.8), R(0.2, 0.7), 0, 0).map((p, q) => q < 1 ? p : [p[0] + 18 + q * 2, p[1] + 6]), 'rgba(90,40,20,.3)', 0);
    line(fm(0, 0), fm(1, 0), shade(R0, 1.3), 3);
  } else {
    const g1 = [P(x, y + d, zt), P(x + w, y + d, zt), P(x + w / 2, y + d, zt + roofH)];
    poly(g1, shade(o.wall, 0.85), 2.2);
    const back = [P(x + w / 2, y - ov, zt + roofH), P(x - ov, y - ov, zt - 4), P(x - ov, y + d + ov, zt - 4), P(x + w / 2, y + d + ov, zt + roofH)];
    poly(back, shade(R0, 1.05), 2.4);
    const front = [P(x + w / 2, y - ov, zt + roofH), P(x + w + ov, y - ov, zt - 4), P(x + w + ov, y + d + ov, zt - 4), P(x + w / 2, y + d + ov, zt + roofH)];
    poly(front, shade(R0, 0.72), 2.4); const fm = fmap(front[0], front[3], front[1]);
    for (let k = 1; k < 7; k++) line(fm(k / 7, 0), fm(k / 7, 1), shade(R0, 0.55), 1.6);
    line(front[0], front[3], shade(R0, 1.3), 3);
  }
  if (o.chimney){ const cz = zt + roofH * 0.4; box(x + w * 0.25, y + d * 0.2, cz - 10, 0.12, 0.12, 40, '#8a7a6a', {lw: 2}); smoke(...P(x + w * 0.25 + 0.06, y + d * 0.2 + 0.06, cz + 34)); }
}
function smoke(x, y){ for (let k = 0; k < 5; k++){ ell(x + k * 9 + R(-3, 3), y - k * 18, 7 + k * 3, 6 + k * 2.5, `rgba(220,200,190,${0.45 - k * 0.07})`); } }

function minePortal(){
  // carved into the +x cliff face of cells (1,3)-(1,5); village floor z = 60
  const x = 2, y0 = PLOT.mine.y - 0.4, y1 = PLOT.mine.y + 0.4, z0 = PLOT.mine.lvl * LV, hh = 88;
  const a = P(x, y0, z0), b2 = P(x, y1, z0);
  poly([a, b2, [b2[0], b2[1] - hh], [a[0], a[1] - hh]], '#0b0806', 2);
  glow((a[0] + b2[0]) / 2, (a[1] + b2[1]) / 2 - 30, 50, 'rgba(255,170,80,A)', 0.25);
  // timber frame
  poleZ(x + 0.04, y0, z0, hh + 6, 0.08, '#6a4428'); poleZ(x + 0.04, y1, z0, hh + 6, 0.08, '#6a4428');
  const lt = box(x, y0 - 0.12, z0 + hh, 0.1, (y1 - y0) + 0.24, 14, '#7a5232');
  line(lt.mR(0.1, 0.5), lt.mR(0.9, 0.5), '#4a2e1a', 1.5);
  // little lantern + sign
  const [lx, ly] = P(x + 0.1, y1 + 0.1, z0 + hh - 6); line([lx, ly - 12], [lx, ly], '#2a1a10', 1.5); poly([[lx - 5, ly], [lx + 5, ly], [lx + 4, ly + 12], [lx - 4, ly + 12]], '#ffcf6a', 1.6); glow(lx, ly + 6, 30, 'rgba(255,200,80,A)', 0.5);
  const sg = [P(x + 0.11, y0 + 0.15, z0 + hh + 34), P(x + 0.11, y1 - 0.15, z0 + hh + 34), P(x + 0.11, y1 - 0.15, z0 + hh + 14), P(x + 0.11, y0 + 0.15, z0 + hh + 14)];
  poleZ(x + 0.1, y0 + 0.25, z0 + hh + 14, 6, 0.03); poleZ(x + 0.1, y1 - 0.25, z0 + hh + 14, 6, 0.03);
  poly(sg, '#8a5e3a', 2); const sm = fmap(sg[3], sg[2], sg[0]);
  g.save(); const c = sm(0.5, 0.45); g.translate(c[0], c[1]); g.transform(1, 0.5 * -1, 0, 1, 0, 0); g.restore();
  g.fillStyle = '#2a1a10'; g.font = '900 13px Rubik, sans-serif'; g.textAlign = 'center';
  g.save(); g.translate(...sm(0.5, 0.3)); g.transform(1, -0.5, 0, 1, 0, 0); g.fillText(L('ШАХТА'), 0, 4); g.restore();
}
function rails(x0, x1, y, z){
  // rails along x
  for (let x = x0; x < x1; x += 0.14){ const s = box(x, y - 0.18, z, 0.05, 0.36, 3, '#6a4428', {lw: 1.4}); }
  for (const dy of [-0.11, 0.11]){ oline(P(x0, y + dy, z + 4), P(x1, y + dy, z + 4), '#8a8e96', 2.4, 1.4); }
}
function oreCart(x, y){
  const z = Z(x, y) + 6;
  for (const [wx, wy] of [[x + 0.06, y + 0.16], [x + 0.28, y + 0.16]]){ const [cx, cy] = P(wx, wy, z + 4); ell(cx, cy, 6, 7, '#3a3c42', 1.8); ell(cx, cy, 2, 2.4, '#8a8e96'); }
  const b = box(x, y - 0.14, z + 6, 0.34, 0.3, 26, '#6e6e74', {l: '#7a7a80', r: '#55555c', t: '#3a3a3e'});
  line(b.mL(0, 0.8), b.mL(1, 0.8), '#3a3a3e', 2); line(b.mR(0, 0.8), b.mR(1, 0.8), '#2a2a2e', 2);
  for (const u of [0.15, 0.85]) ell(...b.mL(u, 0.5), 1.8, 1.8, '#2a2a2e');
  // ore heap with jade
  const [hx, hy] = P(x + 0.17, y + 0.01, z + 32); blob(hx, hy, 20, 9, 0.2, 0.55); g.fillStyle = '#6a5e52'; g.fill(); stroke(1.8);
  seed(33); for (let k = 0; k < 6; k++) ell(hx + R(-12, 12), hy + R(-6, 2), R(2.5, 4.5), R(2, 3.5), pick(['#3fae6a', '#8a7a68', '#5a5048', '#3fae6a', '#e0c040']), 1.2);
}
function headframe(x, y){
  const z = Z(x, y), w = 0.36, hh = 190;
  ell(...P(x + w / 2 + 0.1, y + w / 2 + 0.1, z), 60, 22, 'rgba(40,20,10,.3)');
  const legs = [[x, y], [x + w, y], [x, y + w], [x + w, y + w]].map(([lx, ly]) => [lx, ly]);
  const topC = [x + w / 2, y + w / 2];
  const T = (lx, ly, t) => [lx + (topC[0] - lx) * t * 0.55, ly + (topC[1] - ly) * t * 0.55];
  const leg = ([lx, ly]) => { const tp = T(lx, ly, 1); oline(P(lx, ly, z), P(tp[0], tp[1], z + hh), '#6a4428', 6, 2); };
  leg(legs[0]); leg(legs[1]); leg(legs[2]);
  // cross braces
  for (const t of [0.3, 0.6, 0.85]){ const zz = z + hh * t; const a = T(...legs[2], t), b2 = T(...legs[3], t), c = T(...legs[1], t); oline(P(a[0], a[1], zz), P(b2[0], b2[1], zz), '#7a5232', 4, 1.6); oline(P(c[0], c[1], zz), P(b2[0], b2[1], zz), '#5a3a24', 4, 1.6); }
  { const a = T(...legs[2], 0.3), b2 = T(...legs[3], 0.6); oline(P(a[0], a[1], z + hh * 0.3), P(b2[0], b2[1], z + hh * 0.6), '#7a5232', 3, 1.4); }
  leg(legs[3]);
  // platform + wheel
  const tp = T(x, y, 1); box(tp[0] - 0.04, tp[1] - 0.04, z + hh, w * 0.45 + 0.08, w * 0.45 + 0.08, 8, '#7a5232', {lw: 2});
  const [wx, wy] = P(topC[0], topC[1], z + hh + 34);
  g.save(); g.translate(wx, wy); g.transform(1, 0.5, 0, 1, 0, 0);
  ell(0, 0, 28, 28, null, 7); g.lineWidth = 4; g.strokeStyle = '#4a4d55'; g.beginPath(); g.arc(0, 0, 28, 0, 6.283); g.stroke();
  for (let k = 0; k < 6; k++){ const a = k / 6 * 3.1416; line([Math.cos(a) * 26, Math.sin(a) * 26], [-Math.cos(a) * 26, -Math.sin(a) * 26], '#4a4d55', 2.5); }
  ell(0, 0, 5, 5, '#2a2a2e', 1.6);
  g.restore();
  oline(P(topC[0], topC[1], z + hh + 8), [wx, wy], '#5a3a24', 4, 1.5);
}
function waterTower(x, y){
  // proper iso build: 4 battered legs, X-braces on the two visible faces, plank deck, stave tank, cone roof that covers the rim
  const z = Z(x + 0.2, y + 0.2), W = 0.4, HL = 96, ins = 0.05;
  const legB = [[x, y], [x + W, y], [x + W, y + W], [x, y + W]];
  const legT = [[x + ins, y + ins], [x + W - ins, y + ins], [x + W - ins, y + W - ins], [x + ins, y + W - ins]];
  ell(...P(x + W / 2 + 0.08, y + W / 2 + 0.08, z), 58, 22, 'rgba(40,20,10,.3)');
  const leg = (k, col) => { const a = P(legB[k][0], legB[k][1], z), b = P(legT[k][0], legT[k][1], z + HL); line(a, b, OL, 9); line(a, b, col, 5.5); line([a[0] - 1.5, a[1]], [b[0] - 1.5, b[1]], shade(col, 1.25), 1.4); ell(a[0], a[1] + 1, 6, 3, '#8a8378', 1.6); };
  const lerp = (k, t) => [legB[k][0] + (legT[k][0] - legB[k][0]) * t, legB[k][1] + (legT[k][1] - legB[k][1]) * t, z + HL * t];
  const brace = (k1, k2, col) => { for (const [t0, t1] of [[0.08, 0.5], [0.5, 0.92]]){ oline(P(...lerp(k1, t0)), P(...lerp(k2, t1)), col, 2.6, 1.2); oline(P(...lerp(k2, t0)), P(...lerp(k1, t1)), col, 2.6, 1.2); } oline(P(...lerp(k1, 0.5)), P(...lerp(k2, 0.5)), shade(col, 0.9), 3.2, 1.3); };
  leg(0, '#4e321e');                                // back leg (hidden mostly)
  brace(0, 1, '#5a3a22'); brace(0, 3, '#5a3a22');   // back faces (seen through)
  leg(1, '#5d3c24'); leg(3, '#6a4428');
  brace(3, 2, '#7a5232'); brace(1, 2, '#6a4428');   // front-left and front-right faces
  leg(2, '#5d3c24');
  // ladder on the right face up to the deck
  const la = (t, o) => P(x + W + 0.04, y + 0.12 + o, z + HL * t);
  line(la(0, 0), la(1, 0), OL, 5); line(la(0, 0.12), la(1, 0.12), OL, 5); line(la(0, 0), la(1, 0), '#8a6040', 2.4); line(la(0, 0.12), la(1, 0.12), '#8a6040', 2.4);
  for (let t = 0.1; t < 1; t += 0.11) line(la(t, 0), la(t, 0.12), '#8a6040', 2);
  // deck
  const d = box(x - 0.05, y - 0.05, z + HL, W + 0.1, W + 0.1, 7, '#7a5232', {t: '#9a6c44', lw: 2}); planks(d.mT, 5, '#5a3a22', 1.2, 'v');
  // tank (cylinder): centre, radii of the ground-plane circle
  const c = P(x + W / 2, y + W / 2, z + HL + 7), R = 0.24, rx = R * ISO.HW * Math.SQRT2, ry = R * ISO.HH * Math.SQRT2, th = 54;
  const body = () => { g.beginPath(); g.moveTo(c[0] - rx, c[1] - th); g.lineTo(c[0] - rx, c[1]); g.ellipse(c[0], c[1], rx, ry, 0, Math.PI, 0, true); g.lineTo(c[0] + rx, c[1] - th); g.closePath(); };
  body(); const gr = g.createLinearGradient(c[0] - rx, 0, c[0] + rx, 0); gr.addColorStop(0, '#a8784a'); gr.addColorStop(0.35, '#946a42'); gr.addColorStop(0.75, '#6e4a2e'); gr.addColorStop(1, '#5a3a24'); g.fillStyle = gr; g.fill();
  g.save(); body(); g.clip();
  for (let k = 1; k < 12; k++){ const th2 = Math.PI - k * Math.PI / 12; const sx = c[0] + Math.cos(th2) * rx; const by = c[1] + Math.sin(th2) * ry; line([sx, c[1] - th - 2], [sx, by], 'rgba(45,25,12,.55)', 1.2); }
  for (const t of [0.18, 0.55, 0.9]){ g.beginPath(); g.ellipse(c[0], c[1] - th * t, rx, ry, 0, 0, Math.PI); g.lineWidth = 3.4; g.strokeStyle = '#34363c'; g.stroke(); g.beginPath(); g.ellipse(c[0], c[1] - th * t - 1.5, rx, ry, 0, Math.PI * 0.6, Math.PI * 0.85); g.lineWidth = 1; g.strokeStyle = 'rgba(220,225,235,.5)'; g.stroke(); }
  g.restore(); body(); stroke(2.2);
  // cone roof: base ellipse bigger than the tank, so the eave hides the rim
  const tc = [c[0], c[1] - th], Rx = rx * 1.16, Ry = ry * 1.16, ap = [tc[0], tc[1] - 44];
  const cone = () => { g.beginPath(); g.moveTo(tc[0] - Rx, tc[1]); g.lineTo(ap[0], ap[1]); g.lineTo(tc[0] + Rx, tc[1]); g.ellipse(tc[0], tc[1], Rx, Ry, 0, 0, Math.PI); g.closePath(); };
  // eave thickness
  g.beginPath(); g.ellipse(tc[0], tc[1] + 3, Rx, Ry, 0, 0, Math.PI); g.lineTo(tc[0] - Rx, tc[1]); g.ellipse(tc[0], tc[1], Rx, Ry, 0, Math.PI, 0, true); g.closePath(); g.fillStyle = '#5a2a16'; g.fill(); stroke(2);
  cone(); const rg = g.createLinearGradient(tc[0] - Rx, 0, tc[0] + Rx, 0); rg.addColorStop(0, '#c0683a'); rg.addColorStop(0.45, '#a0552e'); rg.addColorStop(1, '#6e3418'); g.fillStyle = rg; g.fill();
  g.save(); cone(); g.clip(); for (let k = 1; k < 10; k++){ const a = Math.PI - k * Math.PI / 10; line(ap, [tc[0] + Math.cos(a) * Rx, tc[1] + Math.sin(a) * Ry], 'rgba(60,25,10,.4)', 1.2); } g.restore();
  cone(); stroke(2.2);
  oline([ap[0], ap[1]], [ap[0], ap[1] - 9], '#3a3c42', 2, 1.2); ell(ap[0], ap[1] - 10, 3, 3, '#3a3c42', 1.4);
}
function crate(x, y, z, s = 0.16, c = '#9a6a3c'){ const b = box(x, y, z, s, s, s * 160, c, {lw: 2}); for (const m of [b.mL, b.mR]){ line(m(0.08, 0.1), m(0.92, 0.9), shade(c, 0.6), 1.6); } return b; }
function barrel(x, y, z){
  const [cx, cy] = P(x, y, z);
  path([[cx - 11, cy], [cx - 12, cy - 30], [cx + 12, cy - 30], [cx + 11, cy]]); g.fillStyle = '#7a4a2a'; g.fill(); stroke(2);
  g.save(); path([[cx - 11, cy], [cx - 12, cy - 30], [cx + 12, cy - 30], [cx + 11, cy]]); g.clip(); g.fillStyle = 'rgba(30,15,5,.3)'; g.fillRect(cx + 3, cy - 32, 12, 34); g.restore();
  for (const t of [0.2, 0.8]) line([cx - 12, cy - 30 * t], [cx + 12, cy - 30 * t], '#3a3c42', 2.5);
  ell(cx, cy - 30, 12, 5, '#9a6a44', 2);
}
function storage(x, y){
  const z = Z(x, y);
  // open lean-to shed with crates/barrels
  ell(...P(x + 0.4, y + 0.35, z), 80, 28, 'rgba(40,20,10,.3)');
  const back = box(x, y, z, 0.06, 0.65, 70, '#7a5232'); planks(back.mR, 5, '#4a2e1a', 1.3, 'h');
  crate(x + 0.1, y + 0.08, z); crate(x + 0.1, y + 0.26, z, 0.16, '#8a5e34'); crate(x + 0.12, y + 0.12, z + 26, 0.13, '#a87a48');
  barrel(x + 0.2, y + 0.52, z); barrel(x + 0.36, y + 0.42, z);
  poleZ(x + 0.62, y + 0.02, z, 66); poleZ(x + 0.62, y + 0.63, z, 66);
  const rf = [P(x - 0.05, y - 0.05, z + 78), P(x + 0.7, y - 0.05, z + 62), P(x + 0.7, y + 0.7, z + 62), P(x - 0.05, y + 0.7, z + 78)];
  poly(rf, '#8a6a4a', 2.4); const m = fmap(rf[0], rf[1], rf[3]); for (let k = 1; k < 6; k++) line(m(0, k / 6), m(1, k / 6), '#5e4632', 1.6);
  poly([rf[3], rf[2], [rf[2][0], rf[2][1] + 7], [rf[3][0], rf[3][1] + 7]], '#5e4632', 2);
  crate(x + 0.74, y + 0.5, z, 0.15, '#9a6a3c');
}
function sack(x, y, z){ const [cx, cy] = P(x, y, z); blob(cx, cy - 10, 12, 9, 0.12, 0.95); g.fillStyle = '#c4ae82'; g.fill(); stroke(2); line([cx - 4, cy - 20], [cx + 4, cy - 20], '#8a7450', 2); }
function campfireSmall(x, y){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  blob(bx, by, 58, 12, 0.08, 0.5); g.fillStyle = 'rgba(120,70,40,.35)'; g.fill();
  for (let k = 0; k < 8; k++){ const a = k / 8 * 6.283; ell(bx + Math.cos(a) * 18, by + Math.sin(a) * 8, 5, 3.5, '#8b8a84', 1.4); }
  ell(bx, by, 13, 6, '#2a140a', 1.6);
  oline([bx - 12, by + 2], [bx + 10, by - 4], '#6a4026', 4, 1.6); oline([bx - 8, by - 5], [bx + 12, by + 3], '#7d5030', 4, 1.6);
  glow(bx, by - 8, 80, 'rgba(255,130,40,A)', 0.5); flame(bx, by, 0.7);
  // log seats
  for (const [dx, dy, a] of [[-46, -4, 0.45], [40, 10, -0.4], [-8, 30, 0.1]]){ g.save(); g.translate(bx + dx, by + dy); g.rotate(a); path([[-18, -5], [18, -5], [18, 5], [-18, 5]]); g.fillStyle = '#6a4228'; g.fill(); stroke(2); ell(18, 0, 3.5, 5, '#c89a66', 1.6); g.restore(); }
}
function lanternString(a, b){
  const pa = P(a[0], a[1], Z(a[0], a[1]) + a[2]), pb = P(b[0], b[1], Z(b[0], b[1]) + b[2]);
  const mx = (pa[0] + pb[0]) / 2, my = (pa[1] + pb[1]) / 2 + 26;
  g.beginPath(); g.moveTo(pa[0], pa[1]); g.quadraticCurveTo(mx, my, pb[0], pb[1]); g.lineWidth = 1.6; g.strokeStyle = '#2a1a10'; g.stroke();
  for (let k = 1; k < 6; k++){ const t = k / 6; const x = (1 - t) * (1 - t) * pa[0] + 2 * (1 - t) * t * mx + t * t * pb[0], y = (1 - t) * (1 - t) * pa[1] + 2 * (1 - t) * t * my + t * t * pb[1]; glow(x, y + 4, 18, 'rgba(255,200,90,A)', 0.55); ell(x, y + 4, 3.5, 4.5, '#ffd36a', 1.2); }
}
function signpost(x, y, text){
  const z = Z(x, y); const [bx, by] = P(x, y, z);
  oline([bx, by], [bx, by - 70], '#6a4428', 5, 1.8);
  g.save(); g.translate(bx, by - 56); g.transform(1, -0.5, 0, 1, 0, 0);
  poly([[-6, -12], [64, -12], [76, 0], [64, 12], [-6, 12]], '#a8784a', 2.2);
  g.fillStyle = '#2a1a10'; g.font = '900 11px Rubik, sans-serif'; g.textAlign = 'left'; g.fillText(L(text), 0, 4);
  g.restore();
}
function stairs(x, y, zTop, zBot, n, len, wid){
  for (let k = 0; k < n; k++){ const t = k / n; box(x + t * len, y, zBot, len / n + 0.01, wid, (zTop - zBot) * (1 - t), '#8a5e3a', {t: '#a87a48', lw: 1.8}); }
}
function bridge(x0, x1, y, z){
  for (const yy of [y, y + 0.42]){ poleZ(x0 + 0.15, yy, 0, z + 26, 0.05); poleZ(x1 - 0.15, yy, 0, z + 26, 0.05); }
  const d = box(x0, y - 0.02, z, x1 - x0, 0.46, 8, '#8a5e3a', {t: '#a87a48'});
  planks(d.mT, 12, '#5a3a22', 1.4, 'v');
  for (const yy of [y, y + 0.42]) oline(P(x0 + 0.15, yy, z + 26), P(x1 - 0.15, yy, z + 26), '#c99a3c', 2.2, 1.4);
}
function bridgeY(y0, y1, x, z){
  for (const xx of [x, x + 0.42]){ for (const yy of [y0 + 0.25, (y0 + y1) / 2, y1 - 0.25]) poleZ(xx, yy, 0, z + (yy === (y0 + y1) / 2 ? 0 : 26), 0.06); }
  const d = box(x - 0.02, y0, z, 0.46, y1 - y0, 8, '#8a5e3a', {t: '#a87a48'});
  planks(d.mT, 14, '#5a3a22', 1.4, 'h');
  for (const yy of [y0 + 0.25, y1 - 0.25]) for (const xx of [x, x + 0.42]) poleZ(xx, yy, z + 8, 22, 0.05);
  for (const xx of [x, x + 0.42]) oline(P(xx, y0 + 0.25, z + 28), P(xx, y1 - 0.25, z + 28), '#c99a3c', 2.2, 1.4);
}
function tumble(x, y){ const z = Z(x, y); const [bx, by] = P(x, y, z); for (let k = 0; k < 10; k++){ g.beginPath(); g.arc(bx + R(-4, 4), by - 12 + R(-4, 4), R(6, 11), R(0, 6), R(0, 6) + 3); g.lineWidth = 1.6; g.strokeStyle = '#8a6a3a'; g.stroke(); } }

function aTent(x, y, s = 1){
  const z = Z(x, y);
  ell(...P(x + 0.2, y + 0.2, z), 46 * s, 16 * s, 'rgba(40,20,10,.3)');
  const L = 0.5 * s, W2 = 0.2 * s, hh = 52 * s;
  const back = [P(x, y - W2, z), P(x + L, y - W2, z), P(x + L, y, z + hh), P(x, y, z + hh)];
  poly(back, '#b8a274', 2.2);
  const end = [P(x + L, y - W2, z), P(x + L, y + W2, z), P(x + L, y, z + hh)];
  poly(end, '#8a7650', 2.2); poly([P(x + L, y - W2 * 0.35, z), P(x + L, y + W2 * 0.35, z), P(x + L, y, z + hh * 0.6)], '#2a1a10', 1.6);
  const front = [P(x, y, z + hh), P(x + L, y, z + hh), P(x + L, y + W2, z), P(x, y + W2, z)];
  poly(front, '#e2cf9e', 2.2); const fm = fmap(front[0], front[1], front[3]); for (let k = 1; k < 4; k++) line(fm(k / 4, 0.05), fm(k / 4 + 0.03, 0.95), '#c4ae7a', 1.6);
  oline(P(x + L + 0.04, y, z + hh + 8), P(x + L + 0.16, y + 0.18, z), '#2a1a10', 0.8, 0.6);
}
function puddle(x, y, r){ const [px, py] = P(x, y, Z(x, y)); blob(px, py, r, 10, 0.2, 0.5); g.fillStyle = '#4f8fa8'; g.fill(); g.lineWidth = 2; g.strokeStyle = '#2a4a5a'; g.stroke(); blob(px - r * 0.2, py - r * 0.1, r * 0.5, 8, 0.2, 0.4); g.fillStyle = 'rgba(255,200,150,.45)'; g.fill(); }
function sluice(x, y){
  const z = Z(x, y);
  for (const [lx, ly, hh] of [[x, y, 22], [x, y + 0.16, 22], [x + 0.6, y, 8], [x + 0.6, y + 0.16, 8]]) poleZ(lx, ly, z, hh, 0.03);
  const a = [P(x - 0.05, y - 0.02, z + 24), P(x + 0.65, y - 0.02, z + 10), P(x + 0.65, y + 0.18, z + 10), P(x - 0.05, y + 0.18, z + 24)];
  poly(a, '#4f8fa8', 2); const m = fmap(a[0], a[1], a[3]); for (let k = 1; k < 6; k++) line(m(k / 6, 0.05), m(k / 6, 0.95), '#2a4a5a', 1.5);
  poly([a[3], a[2], [a[2][0], a[2][1] + 10], [a[3][0], a[3][1] + 10]], '#8a5e3a', 2);
}
function wheel(x, y){ const [px, py] = P(x, y, Z(x, y)); g.save(); g.translate(px, py - 4); g.transform(1, -0.5, 0, 0.5, 0, 0); ell(0, 0, 24, 24, null, 6); g.lineWidth = 4; g.strokeStyle = '#7a5232'; g.beginPath(); g.arc(0, 0, 24, 0, 6.283); g.stroke(); for (let k = 0; k < 5; k++){ const an = k / 5 * 3.1416; line([Math.cos(an) * 22, Math.sin(an) * 22], [-Math.cos(an) * 22, -Math.sin(an) * 22], '#7a5232', 3); } ell(0, 0, 5, 5, '#5a3a22', 1.6); g.restore(); }
// ---------- mountains as one continuous heightfield ----------
const MS = 0.1, ZS = 70; // grid step (world), px per world unit vertically for normals
let PEAKS = null;
function inMount(x, y){ return x < 2 || y < 2; }
function baseH(x, y){ // smooth terrace height in front of the mountains
  const cx = Math.min(Math.max(x, 2.5), VN - 0.5) - 0.5, cy = Math.min(Math.max(y, 2.5), VN - 0.5) - 0.5;
  const i0 = Math.floor(cx), j0 = Math.floor(cy), fx = cx - i0, fy = cy - j0;
  const c = (i, j) => H[Math.min(Math.max(i, 2), VN - 1)][Math.min(Math.max(j, 2), VN - 1)] * LV;
  return c(i0, j0) * (1 - fx) * (1 - fy) + c(i0 + 1, j0) * fx * (1 - fy) + c(i0, j0 + 1) * (1 - fx) * fy + c(i0 + 1, j0 + 1) * fx * fy;
}
function vnoise(x, y){ const f = (a, b) => { const s2 = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s2 - Math.floor(s2); }; const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; const sm = t => t * t * (3 - 2 * t); return (f(i, j) * (1 - sm(u)) + f(i + 1, j) * sm(u)) * (1 - sm(v)) + (f(i, j + 1) * (1 - sm(u)) + f(i + 1, j + 1) * sm(u)) * sm(v); }
function hm(x, y){
  if (!PEAKS){ const M = PLOT.mount; seed(M.seed); PEAKS = []; for (let k = 0; k < M.n; k++){ let px, py; if (rnd() < 0.5){ px = R(0.1, 1.6); py = R(0, 10); } else { px = R(0, 10); py = R(0.1, 1.6); } PEAKS.push([px, py, R(M.amp[0], M.amp[1]), R(0.5, 0.85)]); }
    if (VN > 10){ seed(M.seed + 77); const k2 = Math.round(M.n * (VN - 10) / 10) + 1; for (let k = 0; k < k2 * 2; k++){ let px, py; if (k % 2){ px = R(0.1, 1.6); py = R(9.5, VN); } else { px = R(9.5, VN); py = R(0.1, 1.6); } PEAKS.push([px, py, R(M.amp[0], M.amp[1]), R(0.5, 0.85)]); } } }
  const d = Math.hypot(Math.max(0, 2 - x), Math.max(0, 2 - y));
  const sm = t => { t = Math.min(Math.max(t, 0), 1); return t * t * (3 - 2 * t); };
  let h = baseH(x, y) + 16 + PLOT.mount.wall * sm(d / 0.7) + 40 * d;
  // the rock buttress that holds the mine
  const mb = sm(1 - Math.abs(y - PLOT.mine.y) / 0.75) * sm(1 - Math.max(0, 2 - x - 0.15) / 0.6);
  h += 92 * mb;
  let pk = 0; for (const [px, py, a, sg] of PEAKS){ const r2 = ((x - px) ** 2 + (y - py) ** 2) / (sg * sg); pk = Math.max(pk, a * Math.exp(-r2) * sm(d / 0.9)); }
  h += pk + (vnoise(x * 2.2, y * 2.2) - 0.5) * 34 * sm(d / 0.5) + (vnoise(x * 4, y * 4) - 0.5) * 4;
  // кінці хребта сходять схилом до рівня ділянки, а не обрізані стіною
  const bh = baseH(x, y) + 16, tail = 2.6; let f = 1;
  if (y < 2) f = Math.min(f, sm((VN - x) / tail + 0.08)); if (x < 2) f = Math.min(f, sm((VN - y) / tail + 0.08));
  return bh + (h - bh) * f;
}
function rockCol(z, lam){
  // smooth strata colour (no per-triangle band jumps -> no confetti)
  const t1 = 0.5 + 0.5 * Math.sin(z * 2 * Math.PI / 66), t2 = 0.5 + 0.5 * Math.sin(z * 2 * Math.PI / 150 + 1.3);
  const RC = PLOT.rock; let c = mix(mix(RC[0], RC[1], t1), RC[2], t2 * 0.5);
  c = mix(c, RC[3], Math.min(Math.max((z - 200) / 260, 0), 0.6));
  return shade(c, lam);
}
// desert geology: horizontal strata wrap the mountain as contour ledges. Every 3rd layer is a hard cliff band.
const STRATA = 22;
function strata(A, B, C){
  const zs = [A[2], B[2], C[2]], lo = Math.min(...zs), hi = Math.max(...zs);
  for (let L = Math.ceil(lo / STRATA) * STRATA; L < hi; L += STRATA){
    const pts = []; const E = [[A, B], [B, C], [C, A]];
    for (const [p, q] of E){ if ((p[2] - L) * (q[2] - L) < 0){ const t = (L - p[2]) / (q[2] - p[2]); pts.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, L]); } }
    if (pts.length < 2) continue;
    const hard = Math.round(L / STRATA) % 3 === 0; if (!hard) continue;
    const mx = (pts[0][0] + pts[1][0]) / 2, my = (pts[0][1] + pts[1][1]) / 2;
    const n1 = vnoise(mx * 3.1 + L * 0.05, my * 3.1), n2 = vnoise(mx * 6 + 3, my * 6 + L * 0.02);
    if (n1 < 0.38 || (hi - lo) / MS < 90) continue; // broken ledges, only on steep ground
    const a = P(...pts[0]), b = P(...pts[1]); const wd = 1 + 3 * (n1 - 0.38) + n2;
    line([a[0], a[1] + wd * 0.6], [b[0], b[1] + wd * 0.6], `rgba(80,32,20,${0.25 + 0.35 * n1})`, wd);
    if (n2 > 0.45) line([a[0], a[1] - wd * 0.5], [b[0], b[1] - wd * 0.5], 'rgba(255,214,170,.28)', 1.2);  }
}
function drawMountains(){
  const n = Math.round(VN / MS);
  const V = []; for (let a = 0; a <= n; a++){ V[a] = []; for (let b = 0; b <= n; b++){ const x = a * MS, y = b * MS; V[a][b] = inMount(x - 1e-6, y - 1e-6) || inMount(x - MS / 2, y - MS / 2) ? hm(x, y) : null; } }
  const Lt = [-0.35, 0.75, 0.75]; const ln = Math.hypot(...Lt); Lt[0] /= ln; Lt[1] /= ln; Lt[2] /= ln;
  const quads = [];
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++){ const cx = (a + 0.5) * MS, cy = (b + 0.5) * MS; if (!inMount(cx, cy)) continue; quads.push([a, b]); }
  quads.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]));
  const vis = {};
  const tri = (A, B, C) => {
    const u = [B[0] - A[0], B[1] - A[1], (B[2] - A[2]) / ZS], v = [C[0] - A[0], C[1] - A[1], (C[2] - A[2]) / ZS];
    let nx = u[1] * v[2] - u[2] * v[1], ny = u[2] * v[0] - u[0] * v[2], nz = u[0] * v[1] - u[1] * v[0]; if (nz < 0){ nx = -nx; ny = -ny; nz = -nz; }
    const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    const facing = nx + ny + nz * 1.3 > 0;
    { // smoothed normal from the heightfield at a larger scale -> coherent light shapes instead of confetti
      const cx = (A[0] + B[0] + C[0]) / 3, cy = (A[1] + B[1] + C[1]) / 3, e = 0.22;
      const dzx = (hm(cx + e, cy) - hm(cx - e, cy)) / (2 * e) / ZS, dzy = (hm(cx, cy + e) - hm(cx, cy - e)) / (2 * e) / ZS;
      let sx = -dzx, sy = -dzy, sz = 1; const sl = Math.hypot(sx, sy, sz); sx /= sl; sy /= sl; sz /= sl;
      nx = nx * 0.1 + sx * 0.9; ny = ny * 0.1 + sy * 0.9; nz = nz * 0.1 + sz * 0.9; const l2 = Math.hypot(nx, ny, nz); nx /= l2; ny /= l2; nz /= l2; }
    const raw = Math.max(0, nx * Lt[0] + ny * Lt[1] + nz * Lt[2]); const sst = (a, b, t) => { t = Math.min(1, Math.max(0, (t - a) / (b - a))); return t * t * (3 - 2 * t); }; const lam = 0.7 + 0.24 * sst(0.25, 0.5, raw) + 0.14 * sst(0.62, 0.8, raw); // soft cel: two soft steps, no jagged tone borders
    const pts = [P(A[0], A[1], A[2]), P(B[0], B[1], B[2]), P(C[0], C[1], C[2])];
    const col = rockCol((A[2] + B[2] + C[2]) / 3, lam);
    path(pts); g.fillStyle = col; g.fill(); g.lineWidth = 1; g.strokeStyle = col; g.stroke();
    return facing;
  };
  for (const [a, b] of quads){
    const x0 = a * MS, y0 = b * MS, x1 = x0 + MS, y1 = y0 + MS;
    const A = [x0, y0, V[a][b]], B = [x1, y0, V[a + 1][b]], C = [x1, y1, V[a + 1][b + 1]], D = [x0, y1, V[a][b + 1]];
    vis[a + ',' + b] = [tri(A, B, C), tri(A, C, D)];
    strata(A, B, C); strata(A, C, D);
  }
  // cartoon outlines: silhouettes (front/back facing change) along view direction and creases
  g.lineCap = 'round';
  for (const [a, b] of quads){
    const x0 = a * MS, y0 = b * MS;
    const here = vis[a + ',' + b];
    // ridge crease: compare with the quad in front-left (+y) and front-right (+x)
    for (const [da, db] of [[1, 0], [0, 1]]){
      const nb = vis[(a + da) + ',' + (b + db)]; if (!nb) continue;
      if (false && (here[0] !== nb[0] || here[1] !== nb[1])){ const p = da ? [P(x0 + MS, y0, V[a + 1][b]), P(x0 + MS, y0 + MS, V[a + 1][b + 1])] : [P(x0, y0 + MS, V[a][b + 1]), P(x0 + MS, y0 + MS, V[a + 1][b + 1])]; line(p[0], p[1], OL, 2.2); }
    }
    // skyline along the back edges
    if (a === 0) line(P(0, y0, V[0][b]), P(0, y0 + MS, V[0][b + 1]), OL, 2.4);
    if (b === 0) line(P(x0, 0, V[a][0]), P(x0 + MS, 0, V[a + 1][0]), OL, 2.4);
  }
  // desert varnish: dark streaks running down from the hard ledges on steep faces
  seed(67);
  for (let k = 0; k < 420; k++){ const x = rnd() < 0.5 ? R(0.05, 1.9) : R(0.05, VN - 0.1), y = x < 2 ? R(0.05, VN - 0.1) : R(0.05, 1.9); const z0 = hm(x, y); const Lh = Math.floor(z0 / (STRATA * 3)) * STRATA * 3; if (z0 - Lh > 10) continue; const steep = z0 - hm(x + 0.06, y + 0.06); if (steep < 7) continue; const p = P(x, y, z0); const len = R(10, 30) * Math.min(2, steep / 10); const gr = g.createLinearGradient(0, p[1], 0, p[1] + len); gr.addColorStop(0, 'rgba(60,24,22,.35)'); gr.addColorStop(1, 'rgba(60,24,22,0)'); g.fillStyle = gr; g.fillRect(p[0] - R(1, 3), p[1], R(2, 5), len); }
  // skirts: front boundary (down to the terrace) and the two outer visible sides (down to the base)
  const skirt = (x0, y0, x1, y1, zb0, zb1, col, side) => {
    const t0 = hm(x0 - (side === 'r' ? 1e-4 : 0), y0 - (side === 'l' ? 1e-4 : 0)), t1 = hm(x1 - (side === 'r' ? 1e-4 : 0), y1 - (side === 'l' ? 1e-4 : 0));
    if (t0 - zb0 < 1 && t1 - zb1 < 1) return;
    const q = [P(x0, y0, zb0), P(x1, y1, zb1), P(x1, y1, t1), P(x0, y0, t0)];
    path(q); g.fillStyle = col; g.fill(); g.lineWidth = 1; g.strokeStyle = col; g.stroke();
    for (let z = Math.ceil(Math.min(zb0, zb1) / 26) * 26; z < Math.max(t0, t1); z += 26){ if (z < zb0 || z > t0) continue; line(P(x0, y0, z), P(x1, y1, z + R(-2, 2)), side === 'l' ? '#8a4a2c' : '#5a2c1c', 1.4); }
    line(q[3], q[2], OL, 2.4);
    return q;
  };
  for (let y = 2; y < VN - 1e-6; y += MS) skirt(2, y, 2, y + MS, hAt(2, Math.floor(y)) * LV, hAt(2, Math.floor(y + MS - 1e-6)) * LV, PLOT.skirt[1], 'r');
  for (let x = 2; x < VN - 1e-6; x += MS) skirt(x, 2, x + MS, 2, hAt(Math.floor(x), 2) * LV, hAt(Math.floor(x + MS - 1e-6), 2) * LV, PLOT.skirt[0], 'l');
  for (let x = 0; x < 2 - 1e-6; x += MS){ const q = skirt(x, VN, x + MS, VN, -BASE, -BASE, PLOT.skirt[0], 'l'); if (q) line(q[0], q[1], OL, 2.2); }
  for (let y = 0; y < 2 - 1e-6; y += MS){ const q = skirt(VN, y, VN, y + MS, -BASE, -BASE, PLOT.skirt[1], 'r'); if (q) line(q[0], q[1], OL, 2.2); }
  line(P(2, 2, hm(2 - 1e-4, 2)), P(2, 2, hAt(2, 2) * LV), OL, 2.2);
  line(P(0, VN, hm(0, VN - 1e-4)), P(0, VN, -BASE), OL, 2.2); line(P(VN, 0, hm(VN - 1e-4, 0)), P(VN, 0, -BASE), OL, 2.2);
  line(P(2, VN, hm(2 - 1e-4, VN - 1e-4)), P(2, VN, -BASE), OL, 2.2); line(P(VN, 2, hm(VN - 1e-4, 2 - 1e-4)), P(VN, 2, -BASE), OL, 2.2);
}
function irrTri(x, y, r){ return [[x - r, y + r * 0.3], [x + R(-0.3, 0.3) * r, y - r * 0.6], [x + r, y + r * 0.2]]; }
function groundTexture(){
  // tone variation painted across plate borders, per height level, so no grid shows
  for (const lvl of [0, 1, 2, 3, 4, 5]){
    if (!H.some(r => r.includes(lvl))) continue;
    g.save(); g.beginPath();
    for (let i = 2; i < VN; i++) for (let j = 2; j < VN; j++) if (H[i][j] === lvl){ const z = lvl * LV; const t = [P(i, j, z), P(i + 1, j, z), P(i + 1, j + 1, z), P(i, j + 1, z)]; g.moveTo(...t[0]); for (let k = 1; k < 4; k++) g.lineTo(...t[k]); g.closePath(); }
    g.clip();
    const M = matOf(lvl); seed(1000 + lvl);
    for (let k = 0; k < 140 * ((VN - 2) * (VN - 2) / 64); k++){ const x = R(2, VN), y = R(2, VN); if (H[Math.floor(x)][Math.floor(y)] !== lvl) continue; const [px, py] = P(x, y, lvl * LV); blob(px, py, R(30, 80), 9, 0.3, 0.5); g.fillStyle = pick([shade(M.top, 0.9), shade(M.top, 1.07), shade(M.top, 0.95)]); g.globalAlpha = 0.35; g.fill(); g.globalAlpha = 1; }
    const T = PLOT.tex || {};
    if (T.grass && T.grass.includes(lvl)){ seed(3000 + lvl); for (let k = 0; k < 60 * ((VN - 2) * (VN - 2) / 64); k++){ const x = R(2, VN), y = R(2, VN); if (H[Math.floor(x)][Math.floor(y)] !== lvl) continue; const [px, py] = P(x, y, lvl * LV); blob(px, py, R(20, 60), 9, 0.35, 0.5); g.fillStyle = pick(['rgba(110,140,60,.45)', 'rgba(130,160,70,.35)', 'rgba(90,120,50,.4)']); g.fill(); } }
    if (T.ripples !== false && lvl > 0 && !(T.grass && T.grass.includes(lvl)) && !(T.stone && T.stone.includes(lvl))){
      // wind ripples: groups of parallel soft arcs, lighter crest + darker trough
      seed(2000 + lvl);
      for (let k = 0; k < 26 * ((VN - 2) * (VN - 2) / 64); k++){ const x = R(2.2, VN - 0.2), y = R(2.2, VN - 0.2); if (H[Math.floor(x)][Math.floor(y)] !== lvl) continue; const [px, py] = P(x, y, lvl * LV);
        for (let r = 0; r < 4; r++){ const oy = r * 6, len = R(30, 55); g.beginPath(); g.moveTo(px - len, py + oy); g.quadraticCurveTo(px, py + oy - 7, px + len, py + oy + 2); g.lineWidth = 1.6; g.strokeStyle = 'rgba(255,225,170,.35)'; g.stroke(); g.beginPath(); g.moveTo(px - len, py + oy + 2); g.quadraticCurveTo(px, py + oy - 5, px + len, py + oy + 4); g.lineWidth = 1.2; g.strokeStyle = 'rgba(120,70,35,.22)'; g.stroke(); } }
      // gravel patches (desert pavement): dense small dark stones in a soft patch
      for (let k = 0; k < 10 * ((VN - 2) * (VN - 2) / 64); k++){ const x = R(2.2, VN - 0.2), y = R(2.2, VN - 0.2); if (H[Math.floor(x)][Math.floor(y)] !== lvl) continue; const [px, py] = P(x, y, lvl * LV); blob(px, py, R(30, 50), 9, 0.3, 0.5); g.fillStyle = 'rgba(120,75,40,.18)'; g.fill(); for (let q = 0; q < 26; q++){ const a = R(0, 6.28), d = Math.sqrt(R(0, 1)) * 40; ell(px + Math.cos(a) * d, py + Math.sin(a) * d * 0.5, R(1, 2.4), R(0.8, 1.6), pick(['#6a4428', '#7a5232', '#5a4a3a'])); } }
    }
    if (T.stone && T.stone.includes(lvl)){ // quarried / bare rock floor: slab joints and chips
      seed(4000 + lvl); for (let k = 0; k < 40 * ((VN - 2) * (VN - 2) / 64); k++){ const x = R(2, VN), y = R(2, VN); if (H[Math.floor(x)][Math.floor(y)] !== lvl) continue; const a = P(x, y, lvl * LV), b = P(x + R(0.3, 0.8), y, lvl * LV); line(a, b, 'rgba(90,90,96,.35)', 1.4); const c2 = P(x, y + R(0.3, 0.8), lvl * LV); line(a, c2, 'rgba(90,90,96,.3)', 1.2); }
      for (let k = 0; k < 50 * ((VN - 2) * (VN - 2) / 64); k++){ const x = R(2, VN), y = R(2, VN); if (H[Math.floor(x)][Math.floor(y)] !== lvl) continue; const [px, py] = P(x, y, lvl * LV); poly(irrTri(px, py, R(2, 5)), pick(['#f0eee8', '#d8d6d0', '#c8c6c0']), 1, 'rgba(60,60,66,.5)'); } }
    if (PLOT.channel && lvl === PLOT.channel.lvl){
      // winding channel along the riverbed: damp (dry river) or flowing water (stream)
      const C = PLOT.channel; const pts = []; for (let t = 0; t <= 1.0001; t += 0.02){ const [x, y] = C.at(t); pts.push(P(x, y, lvl * LV)); }
      const stroke2 = (w, c) => { g.beginPath(); g.moveTo(...pts[0]); for (const p of pts) g.lineTo(...p); g.lineWidth = w; g.strokeStyle = c; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); };
      if (C.water){ stroke2(C.w + 22, 'rgba(110,80,55,.6)'); stroke2(C.w + 8, '#5a8a9a'); stroke2(C.w, '#3e7a92'); stroke2(C.w * 0.45, 'rgba(140,200,220,.55)');
        seed(5000); for (let k = 0; k < 40; k++){ const [px, py] = pts[Math.floor(R(0, pts.length))]; line([px - R(4, 12), py + R(-4, 4)], [px + R(4, 12), py + R(-4, 4)], 'rgba(230,250,255,.6)', 1.4); } }
      else { stroke2(46, 'rgba(120,80,50,.55)'); stroke2(28, '#6e4a32'); stroke2(10, 'rgba(90,120,130,.55)');
        for (let k = 0; k < 18; k++){ const [px, py] = pts[Math.floor(R(0, pts.length))]; crackedMud(px + R(-60, 60), py + R(-30, 30)); } }
    }
    g.restore();
  }
}
function talus(){
  // scree at the foot of the mountains so slopes grow out of the terrace
  seed(4040);
  const out = [];
  for (let k = 0; k < (PLOT.talus ?? 70); k++){
    let x, y; if (rnd() < 0.5){ x = 2.04 + Math.pow(rnd(), 2) * 0.35; y = R(2.05, VN - 0.1); if (Math.abs(y - PLOT.mine.y) < 0.65) continue; } else { y = 2.04 + Math.pow(rnd(), 2) * 0.35; x = R(2.05, VN - 0.1); if (x > 2.9 && x < 3.5) continue; if (x > 6.1 && x < 6.6) continue; }
    const s = R(0.25, 0.6) * (1.2 - Math.min(x, y) + 2) / 1.2;
    if (typeof BUILDINGS !== 'undefined' && BUILDINGS.some(b => x > b.x - 0.15 && x < b.x + b.fw + 0.15 && y > b.y - 0.15 && y < b.y + b.fd + 0.15)) continue; // keep scree clear of buildings
    out.push({d: x + y, f: () => rock(x, y, s, pick(['#a8684a', '#b97a55', '#8e5a40']))});
  }
  return out;
}
function drawValley(ctx, heroes = [], opts = {}){
  setCtx(ctx);
  drawSky(ctx);
  if (!PLOT) setPlot('pereval');
  // ground shadow under the diorama
  // contact shadow where the plateau meets the plain (cast to the right, away from the sun)
  { const a = P(0, VN, -BASE), b = P(VN, VN, -BASE), c = P(VN, 0, -BASE); g.save(); g.filter = 'blur(14px)'; poly([[a[0] + 10, a[1] - 4], [b[0], b[1] + 18], [c[0] + 60, c[1] + 10], [c[0] + 30, c[1] - 30], b, a], 'rgba(60,25,20,.45)', 0); g.restore(); }
  const cells = []; for (let i = 0; i < VN; i++) for (let j = 0; j < VN; j++) cells.push([i, j]);
  cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]) || a[0] - b[0]);
  drawMountains();
  for (const [i, j] of cells) if (i >= 2 && j >= 2) drawCell(i, j);
  groundTexture();
  // trodden road
  seed(88);
  const road = PLOT.road || [];
  for (let k = 0; k < road.length - 1; k++){ const [x0, y0] = road[k], [x1, y1] = road[k + 1]; for (let t = 0; t < 1; t += 0.08){ const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; const [px, py] = P(x, y, Z(x, y)); blob(px, py, R(20, 28), 8, 0.2, 0.5); g.fillStyle = 'rgba(150,95,55,.28)'; g.fill(); } }
  const O = [];
  const add = (x, y, f) => O.push({d: x + y, f});
  add(2.05, PLOT.mine.y - 0.05, minePortal);
  for (const b of BUILDINGS) if (!(opts.skip && opts.skip.has(b.id))) O.push({d: b.x + b.fw / 2 + 0.2 + b.y + b.fd / 2 + 0.2, r: [b.x, b.y, b.x + b.fw, b.y + b.fd], f: () => (window.drawLv ? drawLv(b) : BKIND[b.kind].draw(b.x, b.y))});
  // background decor (tents, wheels, bushes, bones…) disappears under a placed building; fixed structures (FIXED) can't be built over anyway
  const inFixed = (x, y) => FIXED.some(f => x >= f.rect[0] - 0.05 && x <= f.rect[2] + 0.05 && y >= f.rect[1] - 0.05 && y <= f.rect[3] + 0.05);
  const underB = (x, y) => BUILDINGS.some(b => !(opts.skip && opts.skip.has(b.id)) && x > b.x - 0.35 && x < b.x + b.fw + 0.35 && y > b.y - 0.35 && y < b.y + b.fd + 0.35);
  PLOT.props((x, y, f) => { if (inFixed(x, y) || !underB(x, y)) add(x, y, f); });
  O.push(...talus());
  for (const h of heroes) O.push(h);
  if (opts.extra) O.push(...opts.extra);
  O.sort((a, b) => a.d - b.d); sortFootprints(O);
  for (const o of O) o.f();
  // warm sunset wash from the left
  const wash = ctx.createLinearGradient(0, 0, ctx.canvas.width, 0); wash.addColorStop(0, 'rgba(255,170,90,.12)'); wash.addColorStop(0.5, 'rgba(255,170,90,0)'); wash.addColorStop(1, 'rgba(60,20,60,.14)');
  ctx.fillStyle = wash; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
}
// будівлі між собою: порядок за відбитками (той, хто повністю позаду по осі x чи y, малюється раніше), а не за центром
function sortFootprints(O){ const slots = [], B = []; O.forEach((o, i) => { if (o.r){ slots.push(i); B.push(o); } }); if (B.length < 2) return;
  const e = 0.01, ov = (a1, a2, b1, b2) => a1 < b2 - e && b1 < a2 - e;
  const behind = (a, b) => { const A = a.r, Bq = b.r; if (A[2] <= Bq[0] + e && ov(A[1], A[3], Bq[1], Bq[3])) return true; if (A[3] <= Bq[1] + e && ov(A[0], A[2], Bq[0], Bq[2])) return true;
    if (!ov(A[0], A[2], Bq[0], Bq[2]) && !ov(A[1], A[3], Bq[1], Bq[3])){ if (A[2] <= Bq[0] + e && A[3] <= Bq[1] + e) return true; if (Bq[2] <= A[0] + e && Bq[3] <= A[1] + e) return false; return A[0] + A[1] < Bq[0] + Bq[1] - e; } return false; };
  const n = B.length, indeg = new Array(n).fill(0), adj = B.map(() => []);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && behind(B[i], B[j])){ adj[i].push(j); indeg[j]++; }
  const out = [], used = new Array(n).fill(false);
  while (out.length < n){ let k = -1; for (let i = 0; i < n; i++) if (!used[i] && indeg[i] === 0 && (k < 0 || B[i].d < B[k].d)) k = i;
    if (k < 0) for (let i = 0; i < n; i++) if (!used[i] && (k < 0 || B[i].d < B[k].d)) k = i;
    used[k] = true; out.push(B[k]); for (const j of adj[k]) indeg[j]--; }
  slots.forEach((si, t) => { O[si] = out[t]; }); }
// ---- movable buildings on a uniform voxel grid (cell = GS world units) ----
const GS = 0.5;
const BKIND = {
  hutRust: {name: 'Хатина', fw: 1, fd: 1, draw: (x, y) => cabin(x + 0.05, y + 0.18, 0.9, 0.65, 60, 42, {wall: '#8a5a36', roof: '#9a5a34', ridgeX: true, chimney: true, rust: true})},
  hutSmall: {name: 'Халупа', fw: 1, fd: 1, draw: (x, y) => cabin(x + 0.15, y + 0.1, 0.7, 0.8, 56, 40, {wall: '#7a5232', roof: '#7a6a5a', ridgeX: false, doorOnLeft: false})},
  hutBig: {name: 'Хата', fw: 1, fd: 1, draw: (x, y) => cabin(x + 0.05, y + 0.1, 0.9, 0.8, 66, 46, {wall: '#9a6a40', roof: '#8a4a2a', ridgeX: true, doorOnLeft: true, chimney: true})},
  storage: {name: 'Склад', fw: 1, fd: 1, draw: (x, y) => storage(x + 0.1, y + 0.15)},
  tower: {name: 'Водонапірна вежа', fw: 0.5, fd: 0.5, draw: (x, y) => waterTower(x + 0.08, y + 0.08)},
};
let BUILDINGS = [
  {id: 'b1', kind: 'hutRust', x: 4.0, y: 2.5}, {id: 'b2', kind: 'hutSmall', x: 2.5, y: 5.5}, {id: 'b3', kind: 'hutBig', x: 5.0, y: 5.0},
  {id: 'b4', kind: 'storage', x: 5.5, y: 3.0}, {id: 'b5', kind: 'tower', x: 6.5, y: 2.5},
].map(b => Object.assign(b, {fw: BKIND[b.kind].fw, fd: BKIND[b.kind].fd}));
// fixed things that occupy ground (world rects [x0, y0, x1, y1]); the mine and its yard can never move
let FIXED = [
  {name: 'Шахта', rect: [2.0, 3.5, 4.5, 4.5], mine: true}, {name: 'Підйомник', rect: [2.5, 2.0, 3.5, 3.0], mine: true},
  {name: 'Вогнище', rect: [3.5, 3.5, 4.5, 4.5]}, {name: 'Сходи', rect: [6.5, 4.0, 7.5, 5.0]}, {name: 'Міст', rect: [8.0, 4.5, 9.0, 7.5]},
  {name: 'Вказівник', rect: [7.5, 3.5, 8.0, 4.0]}, {name: 'Лоток', rect: [7.0, 6.0, 7.5, 7.0]},
];
// voxel level of a grid cell (-99 outside); mountains are level 5 = rock
function cellLevel(x, y){ return hAt(Math.floor(x + 1e-6), Math.floor(y + 1e-6)); }
function placeCheck(b, x, y, ignoreId){
  if (x < 0 || y < 0 || x + b.fw > VN + 1e-6 || y + b.fd > VN + 1e-6) return {ok: false, why: L('за межами ділянки')};
  let lvl = null;
  for (let cx = x; cx < x + b.fw - 1e-6; cx += GS) for (let cy = y; cy < y + b.fd - 1e-6; cy += GS){
    const l = cellLevel(cx, cy);
    if (l >= ROCK || inMount(cx + GS / 2, cy + GS / 2)) return {ok: false, why: L('у скелі')};
    if (l === PLOT.riverLevel) return {ok: false, why: PLOT.channel && PLOT.channel.water ? L('у воді') : L('у руслі річки')};
    if (lvl === null) lvl = l; else if (l !== lvl) return {ok: false, why: L('частина висить у повітрі')};
  }
  const hit = (r) => x < r[2] - 1e-6 && x + b.fw > r[0] + 1e-6 && y < r[3] - 1e-6 && y + b.fd > r[1] + 1e-6;
  for (const f of FIXED) if (hit(f.rect)) return {ok: false, why: L('тут {0}', lcName(L(f.name)))};
  for (const o of BUILDINGS) if (o.id !== ignoreId && hit([o.x, o.y, o.x + o.fw, o.y + o.fd])) return {ok: false, why: L('зайнято: {0}', lcName(BKIND[o.kind].name))};
  return {ok: true, lvl};
}
// grid overlay: every buildable voxel top gets a thin cell outline; rock and riverbed are hatched
function drawBuildGrid(){
  for (let x = 0; x < VN; x += GS) for (let y = 0; y < VN; y += GS){
    const l = cellLevel(x, y); if (l >= ROCK || inMount(x + GS / 2, y + GS / 2)) continue;
    const z = l * LV; const q = [P(x, y, z), P(x + GS, y, z), P(x + GS, y + GS, z), P(x, y + GS, z)];
    if (l === PLOT.riverLevel){ poly(q, 'rgba(60,120,200,.16)', 0); continue; }
    poly(q, null, 1, 'rgba(255,245,220,.45)');
  }
  for (const f of FIXED){ const [x0, y0, x1, y1] = f.rect; const z = cellLevel(x0, y0) * LV; poly([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)], f.mine ? 'rgba(80,60,200,.22)' : 'rgba(40,20,10,.22)', 1.4, f.mine ? 'rgba(160,140,255,.8)' : 'rgba(40,20,10,.5)'); }
}
function drawFootprint(b, x, y, res, lvl, outlineOnly){
  const z = lvl * LV;
  const col = res.ok ? 'rgba(80,220,120,' : 'rgba(240,70,60,';
  const q = [P(x, y, z), P(x + b.fw, y, z), P(x + b.fw, y + b.fd, z), P(x, y + b.fd, z)];
  if (outlineOnly){ poly(q, null, 3, col + '.95)'); return; }
  poly(q, col + '.35)', 3, col + '.95)');
  // voxel column so the level is readable
  for (const c of [q[1], q[2], q[3]]) line(c, [c[0], c[1] - 70], col + '.5)', 2);
  poly([[q[1][0], q[1][1] - 70], [q[2][0], q[2][1] - 70], [q[3][0], q[3][1] - 70], [q[0][0], q[0][1] - 70]], null, 1.5, col + '.6)');
}
// screen -> world on the visible voxel top (highest level whose cell matches)
function pickGround(sx, sy){
  // try every voxel level from the top; exact top hit wins, otherwise the closest level (pointer over a cliff face)
  let best = null;
  for (const l of [5, 4, 3, 2, 1, 0]){ const z = l * LV; const a = (sx - ISO.OX) / ISO.HW, bb = (sy - ISO.OY + z) / ISO.HH; const x = (bb + a) / 2, y = (bb - a) / 2;
    if (!(x >= 0 && y >= 0 && x < VN && y < VN) || inMount(x, y)) continue; const cl = cellLevel(x, y); if (cl >= ROCK) continue;
    if (cl === l) return {x, y, l}; const d = Math.abs(cl - l); if (!best || d < best.d) best = {x, y, l: cl, d}; }
  return best;
}
function heroAt(key, x, y, scale = 0.58){
  return {d: x + y, f: () => { const s = heroSprite(key, scale * 2); const [px, py] = P(x, y, Z(x, y)); ell(px + 3, py + 1, 20, 7, 'rgba(30,15,10,.45)'); g.drawImage(s.cv, px - s.ox / 2, py - s.oy / 2, s.cv.width / 2, s.cv.height / 2); }};
}
