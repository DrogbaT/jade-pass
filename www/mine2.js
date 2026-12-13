// ===== Mine interiors v2: organic tunnel from noisy rings, falloff lighting, log supports =====
function drawMineScene(ctx, W, H, o){
  setCtx(ctx); seed(o.seed || 1);
  const VPX = W / 2 + (o.vpx || 0), VPY = H * (o.vpy || 0.46), S = W * 0.5;
  const PR = (x, y, z) => [VPX + x * S / z, VPY - y * S / z];
  const K = o.rings || 11, z0 = 0.5, dz = o.dz || 0.12, N = 28;
  const FLOOR = -0.82, RAD = o.rad || 1.0;
  const ph = [R(0, 6), R(0, 6), R(0, 6), R(0, 6)];
  const rings = [];
  for (let k = 0; k <= K; k++){
    const z = z0 + k * dz; const pts = [];
    const drift = k * 0.35;
    for (let j = 0; j < N; j++){
      const a = j / N * Math.PI * 2;
      let r = RAD * (1 + 0.09 * Math.sin(a * 3 + ph[0] + drift) + 0.06 * Math.sin(a * 5 + ph[1] - drift * 1.3) + 0.04 * Math.sin(a * 9 + ph[2] + k));
      if (o.taper) r *= 1 - k / K * o.taper;
      let x = Math.cos(a) * r * 1.0 + (o.bend || 0) * k * k / (K * K), y = Math.sin(a) * r * (o.tall || 0.95) + 0.05;
      const fl = FLOOR * (o.taper ? 1 - k / K * o.taper : 1);
      let isFloor = false; if (y < fl){ y = fl + (o.water ? 0 : 0.015 * Math.sin(j * 2.3 + k)); isFloor = true; }
      pts.push({x, y, z, a, isFloor});
    }
    rings.push(pts);
  }
  const L = o.light || {x: 0.62, y: 0.55, z: 0.95, col: '255,170,70'};
  const pal = o.pal;
  const lightAt = (x, y, z, nx, ny) => { const dx = L.x - x, dy = L.y - y, dzl = L.z - z; const d = Math.hypot(dx, dy, dzl * 1.2); let lam = (dx * nx + dy * ny + dzl * 0.4) / d; lam = Math.max(0, lam) * 0.8 + 0.2; const fall = 1 / (1 + d * d * 0.9); return lam * fall * 1.8; };
  const fog = (col, z) => mix(col, pal.dark, Math.min(1, Math.max(0, (z - 0.7) / ((K * dz + z0) - 0.4))) * (o.fog ?? 0.75));
  const tone = (base, v) => { const q = v > 0.95 ? 1.18 : v > 0.62 ? 1.0 : v > 0.38 ? 0.8 : v > 0.2 ? 0.64 : 0.5; return shade(base, q); };
  SCN = {L, pal, fog, tone, PR, S,
    lit(base, x, y, z, nx, ny, nz){ const dx = L.x - x, dy = L.y - y, dzl = L.z - z; const d = Math.hypot(dx, dy, dzl); let lam = (dx * nx + dy * ny + dzl * nz) / d; lam = Math.max(0, lam) * 0.75 + 0.25; const v = lam * 1.8 / (1 + d * d * 0.9); return fog(mix(tone(base, v), rgb2hex(L.col.split(',').map(Number)), v > 0.9 ? 0.12 : 0.04), z); },
    lw(z){ return Math.max(1, 2.2 * 0.8 / z); }, ol: 'rgba(15,8,5,.85)' };
  ctx.fillStyle = pal.dark; ctx.fillRect(0, 0, W, H);
  const decals = [];
  // ---------- draw from far to near ----------
  // face (last ring)
  const face = rings[K].map(p => PR(p.x, p.y, p.z));
  path(face); g.fillStyle = fog(pal.face, rings[K][0].z - 0.15); g.fill();
  g.save(); path(face); g.clip();
  drawFace(ctx, face, o, pal, PR, rings[K][0].z, L);
  g.restore();
  path(face); g.lineWidth = 2.4; g.strokeStyle = 'rgba(15,8,5,.8)'; g.stroke();
  for (let k = K - 1; k >= 0; k--){
    const A = rings[k], B = rings[k + 1];
    for (let j = 0; j < N; j++){
      const j2 = (j + 1) % N; const p1 = A[j], p2 = A[j2], p3 = B[j2], p4 = B[j];
      const q = [PR(p1.x, p1.y, p1.z), PR(p2.x, p2.y, p2.z), PR(p3.x, p3.y, p3.z), PR(p4.x, p4.y, p4.z)];
      const floor = p1.isFloor && p2.isFloor;
      const cx = (p1.x + p2.x + p3.x + p4.x) / 4, cy = (p1.y + p2.y + p3.y + p4.y) / 4, cz = (p1.z + p3.z) / 2;
      let nx, ny; if (floor){ nx = 0; ny = 1; } else { const am = (p1.a + p2.a) / 2 + (j2 === 0 ? Math.PI : 0); nx = -Math.cos(am); ny = -Math.sin(am); }
      const v = lightAt(cx, cy, cz, nx, ny);
      let base = floor ? (o.water ? pal.water : pal.floor) : (cy > 0.55 ? pal.ceil : (k + j) % 3 === 0 ? pal.rock2 : pal.rock);
      const col = fog(tone(base, v), cz);
      path(q); g.fillStyle = col; g.fill(); g.lineWidth = 1.2; g.strokeStyle = col; g.stroke();
      // surface detail
      const m = bil(q[0], q[1], q[2], q[3]);
      if (!floor){
        if (rnd() < 0.55) line(m(R(0.1, 0.5), R(0.2, 0.8)), m(R(0.5, 0.9), R(0.2, 0.8)), fog(shade(base, 0.55), cz), 1.4);
        if (rnd() < 0.28){ const [x, y] = m(R(0.25, 0.75), R(0.25, 0.75)); const r = R(7, 13) / cz; const pts = irr(x, y, r, 6, 0.3, 0.75, Math.floor(x * 3 + y)); poly(pts, fog(tone(base, v * 0.85), cz), 0); poly([pts[0], pts[1], pts[2], [x, y]], fog(tone(base, v * 1.25), cz), 0); g.beginPath(); g.moveTo(...pts[3]); g.lineTo(...pts[4]); g.lineTo(...pts[5]); g.lineWidth = 1.3; g.strokeStyle = fog(shade(base, 0.5), cz); g.stroke(); }
        if (o.veins && rnd() < o.veins){ const a0 = m(0.1, R(0.3, 0.7)), a1 = m(0.9, R(0.3, 0.7)); line(a0, a1, fog('#3a2408', cz), 3.6 / cz); line(a0, a1, fog(shade(o.veinCol || '#e8b830', 0.6 + v * 0.4), cz), 1.8 / cz); if (rnd() < 0.3 && v > 0.5) decals.push(['spark', ...m(0.5, 0.5), 4 / cz]); }
        if (o.crystals && rnd() < o.crystals && cy > -0.5) decals.push(['crys', ...m(R(0.3, 0.7), R(0.3, 0.7)), 15 / cz, col]);
        if (o.stalactites && cy > 0.6 && rnd() < 0.5){ const [x, y] = m(R(0.2, 0.8), 0.5); const h = R(18, 50) / cz; poly([[x - 7 / cz, y], [x + 7 / cz, y], [x + R(-2, 2), y + h]], fog(tone(pal.rock2, v), cz), 1.4, 'rgba(15,8,5,.7)'); }
      } else {
        if (o.water){ if (rnd() < 0.4) line(m(R(0.1, 0.4), R(0.3, 0.7)), m(R(0.6, 0.9), R(0.3, 0.7)), 'rgba(200,230,240,.25)', 1.6); }
        else { for (let t = 0; t < 2; t++){ const [x, y] = m(R(0.1, 0.9), R(0.1, 0.9)); pebble(x, y, R(1.5, 4) / cz); } }
      }
    }
    // ring contour (cartoon form lines) — subtle
    if (k % 2 === 0){ const rp = A.map(p => PR(p.x, p.y, p.z)); g.beginPath(); rp.forEach((p, i) => { if (A[i].isFloor && A[(i + 1) % N].isFloor) g.moveTo(...p); else i ? g.lineTo(...p) : g.moveTo(...p); }); g.lineWidth = 1.6; g.strokeStyle = 'rgba(15,8,5,.28)'; g.stroke(); }
    // decals for this segment
    for (const d of decals.splice(0)){ if (d[0] === 'spark') sparkle2(d[1], d[2], d[3]); else pitStone(d[1], d[2], d[3], o.crysKind || 'jade', PR(L.x, L.y, L.z), d[4], 0.9, true); }
    // rails / walkway on the floor between rings k and k+1
    const zA = A[0].z, zB = B[0].z, fy = FLOOR;
    if (o.rails){ const sl = [PR(-0.42, fy, zA + dz * 0.3), PR(0.42, fy, zA + dz * 0.3), PR(0.42, fy, zA + dz * 0.55), PR(-0.42, fy, zA + dz * 0.55)]; poly(sl, fog('#5a3a22', zA), 1.6, 'rgba(15,8,5,.8)');
      for (const x of [-0.3, 0.3]){ const a = PR(x, fy + 0.02, zA), b = PR(x, fy + 0.02, zB); line(a, b, 'rgba(15,8,5,.9)', 7 / zA); line(a, b, fog('#8a8e96', zA), 4 / zA); line([a[0], a[1] - 1.5 / zA], [b[0], b[1] - 1.5 / zB], fog('#d0d4dc', zA), 1.4 / zA); } }
    if (o.water){ const wq = [PR(-0.56, fy, zA), PR(0.56, fy, zA), PR(0.56, fy, zB), PR(-0.56, fy, zB)]; const wc = fog(mix(pal.water, '#3a8aa8', Math.max(0, 1 - k / K) * 0.2), zA); poly(wq, wc, 0); line(wq[1], wq[2], 'rgba(15,8,5,.5)', 2); line(wq[0], wq[3], 'rgba(15,8,5,.5)', 2);
      const mz = (zA + zB) / 2; const rp = PR(L.x * 0.8, fy, mz); const rw = (18 + 10 * Math.sin(k * 2.1)) / mz; line([rp[0] - rw, rp[1]], [rp[0] + rw, rp[1]], `rgba(255,205,120,${0.75 - k * 0.05})`, 3 / mz);
      const lp2 = PR(-L.x * 0.6, fy, mz); line([lp2[0] - 12 / mz, lp2[1]], [lp2[0] + 12 / mz, lp2[1]], 'rgba(170,225,245,.35)', 1.6); }
    if (o.walkway){ const w = [PR(-0.22, fy + 0.04, zA), PR(0.22, fy + 0.04, zA), PR(0.22, fy + 0.04, zB - 0.01), PR(-0.22, fy + 0.04, zB - 0.01)]; poly(w, fog('#7a5232', zA), 1.6, 'rgba(15,8,5,.8)'); const mw = bil(...w); line(mw(0.5, 0), mw(0.5, 1), fog('#5a3a22', zA), 1.4); }
    if (o.props) o.props(PR, FLOOR, k);
    // supports at this ring
    if (o.frames && k % o.frames === 0 && k > 0) logFrame(PR, A[0].z, pal, fog, L, o.broken && k === o.frames ? 1 : 0, FLOOR, lightAt);
    if (o.lanternAt === k){ const p = PR(L.x, L.y + 0.08, L.z); lanternIcon(p[0], p[1], 1 / L.z); }
  }
  // lighting: warm additive glow from the lantern, then darkness falloff
  const lp = PR(L.x, L.y, L.z);
  glow(lp[0], lp[1], W * 0.6, `rgba(${L.col},A)`, 0.2);
  glow(lp[0], lp[1], W * 0.12, 'rgba(255,240,200,A)', 0.3);
  const vg = ctx.createRadialGradient(lp[0], lp[1], W * 0.25, VPX, VPY, W * 0.95); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(8,4,3,.72)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  if (o.dust){ seed(7); for (let k = 0; k < o.dust; k++){ const a = R(0, 6.28), d = Math.pow(R(0, 1), 0.6) * W * 0.45; ell(lp[0] + Math.cos(a) * d, lp[1] + Math.sin(a) * d * 0.8 + 40, R(1, 2.4), R(1, 2.4), `rgba(255,230,180,${R(0.15, 0.5)})`); } }
  if (o.after) o.after(PR, W, H);
}
let SCN = null;
function sparkle2(x, y, s){ g.save(); g.translate(x, y); for (const a of [0, Math.PI / 2]){ g.rotate(a); poly([[0, -s], [s * 0.2, 0], [0, s], [-s * 0.2, 0]], '#fff7d0', 0); } g.restore(); }
function crystalCluster(x, y, s, col, nx = 0, ny = 1, cz = 1){
  const F = c => SCN ? SCN.fog(c, cz) : c; const lw = SCN ? SCN.lw(cz) * 0.75 : 1.4;
  glow(x, y, s * 1.8, 'rgba(' + hex2rgb(col).join(',') + ',A)', 0.16 / cz);
  // rock socket they grow out of: dark AO crescent, no hard outline
  const ao = g.createRadialGradient(x, y, 0, x, y, s * 0.6); ao.addColorStop(0, 'rgba(12,6,4,.55)'); ao.addColorStop(1, 'rgba(12,6,4,0)'); g.fillStyle = ao; g.beginPath(); g.arc(x, y, s * 0.6, 0, 6.283); g.fill();
  const base = Math.atan2(-ny, nx) || -Math.PI / 2; const n = 3 + Math.floor(rnd() * 2);
  const list = []; for (let i = 0; i < n; i++) list.push({a: base + R(-0.6, 0.6), h: s * R(0.45, 1.0), w: s * R(0.13, 0.22), o: R(-0.25, 0.25) * s});
  list.sort((p, q) => p.h - q.h);
  for (const c of list){ const bx = x + Math.cos(base + 1.57) * c.o, by = y + Math.sin(base + 1.57) * c.o;
    const tx = bx + Math.cos(c.a) * c.h, ty = by + Math.sin(c.a) * c.h; const px = -Math.sin(c.a) * c.w, py = Math.cos(c.a) * c.w;
    const pts = [[bx - px, by - py], [tx - px * 0.75, ty - py * 0.75], [tx + Math.cos(c.a) * c.w * 1.1, ty + Math.sin(c.a) * c.w * 1.1], [tx + px * 0.75, ty + py * 0.75], [bx + px, by + py]];
    poly(pts, F(shade(col, 0.78)), 0); poly([pts[0], pts[1], pts[2], [bx + Math.cos(c.a) * c.h * 0.1, by + Math.sin(c.a) * c.h * 0.1]], F(shade(col, 1.35)), 0);
    poly(pts, null, lw, 'rgba(10,14,12,.7)'); }
}
function lanternIcon(x, y, s){
  line([x, y - 22 * s], [x, y], '#1e120a', 2 * s);
  poly([[x - 9 * s, y], [x + 9 * s, y], [x + 8 * s, y + 5 * s], [x - 8 * s, y + 5 * s]], '#3a3c42', 1.6);
  poly([[x - 8 * s, y + 5 * s], [x + 8 * s, y + 5 * s], [x + 9 * s, y + 26 * s], [x - 9 * s, y + 26 * s]], '#ffc85a', 1.8);
  ell(x, y + 15 * s, 3.5 * s, 6.5 * s, '#fff6c8');
  poly([[x - 10 * s, y + 26 * s], [x + 10 * s, y + 26 * s], [x + 8 * s, y + 31 * s], [x - 8 * s, y + 31 * s]], '#3a3c42', 1.6);
}
function logFrame(PR, z, pal, fog, L, broken, FLOOR, lightAt){
  const wood = pal.wood || '#8a6040';
  const post = (x, tilt) => {
    const top = 0.7; const w = 0.075;
    const a = PR(x - w, FLOOR, z), b = PR(x + w, FLOOR, z), c = PR(x + w + tilt, top, z), d = PR(x - w + tilt, top, z);
    const v = lightAt(x, 0, z, -Math.sign(x) || 1, 0);
    const base = fog(shade(wood, v > 0.6 ? 1.05 : v > 0.3 ? 0.85 : 0.65), z);
    // rounded log: base + highlight band + shadow band
    poly([a, b, c, d], base, 0);
    const m = bil(a, b, c, d);
    poly([m(0.08, 0), m(0.32, 0), m(0.32, 1), m(0.08, 1)], shade(base, 1.2), 0);
    poly([m(0.72, 0), m(1, 0), m(1, 1), m(0.72, 1)], shade(base, 0.7), 0);
    for (let k = 0; k < 4; k++){ const v2 = R(0.1, 0.9); line(m(R(0.2, 0.5), v2), m(R(0.5, 0.8), v2 + R(0.02, 0.06)), shade(base, 0.6), 1.2); }
    poly([a, b, c, d], null, 2, 'rgba(15,8,5,.9)');
    return [c, d];
  };
  const lt = broken ? 0.12 : 0;
  post(-0.86, lt); post(0.86, 0);
  // cap log, slightly sagging if broken
  const y0 = 0.7, y1 = 0.83; const sag = broken ? -0.12 : 0;
  const cap = [PR(-1.02, y0 + (broken ? -0.05 : 0), z), PR(0.0, y0 + sag, z), PR(1.02, y0, z), PR(1.02, y1, z), PR(0.0, y1 + sag, z), PR(-1.02, y1 + (broken ? -0.05 : 0), z)];
  const cb = fog(shade(wood, 0.95), z);
  poly(cap, cb, 0);
  poly([cap[5], cap[4], cap[3], PR(1.02, y1 - 0.035, z), PR(0, y1 - 0.035 + sag, z), PR(-1.02, y1 - 0.035, z)], shade(cb, 1.2), 0);
  poly([cap[0], cap[1], cap[2], PR(1.02, y0 + 0.035, z), PR(0, y0 + 0.035 + sag, z), PR(-1.02, y0 + 0.035 + (broken ? -0.05 : 0), z)], shade(cb, 0.65), 0);
  poly(cap, null, 2, 'rgba(15,8,5,.9)');
  if (broken){ const p = PR(0, y0 + sag, z); for (let k = 0; k < 4; k++) line(p, [p[0] + R(-14, 14) / z, p[1] - R(4, 14) / z], 'rgba(15,8,5,.9)', 1.6); }
  // end grain of cap
  for (const sx of [-1, 1]){ const p = PR(sx * 1.02, (y0 + y1) / 2, z); ell(p[0], p[1], 6 / z, 8 / z, fog('#c89a66', z), 1.4, 'rgba(15,8,5,.9)'); }
  // wedges
  for (const sx of [-1, 1]){ const p = PR(sx * 0.86, y0, z); poly([[p[0] - 8 / z, p[1]], [p[0] + 8 / z, p[1]], [p[0], p[1] + 12 / z]], fog('#6a4428', z), 1.4, 'rgba(15,8,5,.9)'); }
}
function flakeScar(cx, cy, rx, ry, lp, lit, sd){
  seed(sd); const toL = Math.atan2(lp[1] - cy, lp[0] - cx);
  // outer scar outline: jagged
  const outer = []; for (let i = 0; i < 11; i++){ const a = i / 11 * 6.283; const k = R(0.75, 1.05); outer.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  poly(outer, lit(0.8), 0);
  // nested flakes, each a curved shell shifted toward one side -> stepped, conchoidal look
  for (let n = 0; n < 4; n++){ const s = 0.8 - n * 0.18; const ox = R(-0.25, 0.25) * rx, oy = R(-0.2, 0.2) * ry; const pts = []; const off = R(0, 6.28);
    for (let i = 0; i < 8; i++){ const a = off + i / 8 * 6.283; pts.push([cx + ox + Math.cos(a) * rx * s * R(0.8, 1.1), cy + oy + Math.sin(a) * ry * s * R(0.75, 1.05)]); }
    // shell shading: gradient from the light-facing rim (shadow, concave) to the far rim (lit)
    const gr = g.createLinearGradient(cx + ox + Math.cos(toL) * rx * s, cy + oy + Math.sin(toL) * ry * s, cx + ox - Math.cos(toL) * rx * s, cy + oy - Math.sin(toL) * ry * s);
    gr.addColorStop(0, lit(0.66 + n * 0.05)); gr.addColorStop(0.5, lit(0.86 + n * 0.03)); gr.addColorStop(1, lit(1.02)); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = gr; g.fill();
    // ridge line: crisp on the far side (lit edge), soft dark on near side
    g.lineWidth = 1.2; g.strokeStyle = 'rgba(70,70,78,.45)'; g.stroke();
    g.beginPath(); for (let i = 0; i < 4; i++){ const p = pts[(Math.round(((toL + Math.PI - off) / 6.283) * 8) + i - 2 + 16) % 8]; i ? g.lineTo(...p) : g.moveTo(...p); } g.lineWidth = 1.4; g.strokeStyle = 'rgba(255,255,255,.75)'; g.stroke();
  }
  // ripple lines typical of conchoidal fracture
  for (let k = 1; k <= 3; k++){ g.beginPath(); g.ellipse(cx - Math.cos(toL) * rx * 0.2, cy - Math.sin(toL) * ry * 0.2, rx * 0.22 * k, ry * 0.2 * k, 0, toL + Math.PI - 0.9, toL + Math.PI + 0.9); g.lineWidth = 1; g.strokeStyle = 'rgba(90,92,100,.3)'; g.stroke(); }
  for (let k = 0; k < 30; k++){ const a = R(0, 6.283), d = Math.sqrt(R(0, 1)); ell(cx + Math.cos(a) * d * rx * 0.85, cy + Math.sin(a) * d * ry * 0.85, 1, 1, 'rgba(255,255,255,.85)'); }
  poly(outer, null, 1.6, 'rgba(50,50,58,.6)');
}
// ---------- raw quarried marble: sawn benches, split line with drill holes, fresh conchoidal breaks, grey veins, weathering ----------
function wob(xa, ya, xb, yb, amp, n){ const pts = []; const ph = R(0, 6), ph2 = R(0, 6); for (let k = 0; k <= n; k++){ const t = k / n; const nx = -(yb - ya), ny = xb - xa, L = Math.hypot(nx, ny) || 1; const o = (Math.sin(t * 7 + ph) * 0.5 + Math.sin(t * 17 + ph2) * 0.3 + R(-0.25, 0.25)) * amp; pts.push([xa + (xb - xa) * t + nx / L * o, ya + (yb - ya) * t + ny / L * o]); } return pts; }
function taper(pts, w0, col){ for (let k = 0; k < pts.length - 1; k++){ const t = k / (pts.length - 1); const w = w0 * (0.35 + 0.65 * Math.sin(Math.PI * t)) * (0.7 + 0.3 * Math.sin(k * 1.7)); line(pts[k], pts[k + 1], col, Math.max(0.6, w)); } }
function marbleFace(x0, y0, w, h, lp, pal, sd){
  seed(sd * 3 + 1);
  const W0 = '#e6e4de', lit = (f) => shade(W0, f);
  const ly = y0 + h * 0.4;
  // organic bench edge and ledge (wobbly, varying thickness)
  const edge = wob(x0 - 10, ly, x0 + w + 10, ly + R(-8, 8), h * 0.025, 28);
  const lower = edge.map((p, k) => [p[0] + R(-2, 2), p[1] + h * (0.045 + 0.03 * Math.sin(k * 0.6 + 1) + R(0, 0.012))]);
  // back (upper) plane: cooler, set back, soft tone patches
  poly([[x0 - 10, y0 - 10], [x0 + w + 10, y0 - 10], ...edge.slice().reverse()], mix(lit(0.8), '#b8c0c8', 0.22), 0);
  // front (lower) plane
  poly([...lower, [x0 + w + 10, y0 + h + 10], [x0 - 10, y0 + h + 10]], lit(0.92), 0);
  // ledge top band
  poly([...edge, ...lower.slice().reverse()], lit(1.04), 0);
  { g.save(); path([...edge, ...lower.slice().reverse()]); g.clip(); const gr = g.createLinearGradient(0, ly - 6, 0, ly + h * 0.08); gr.addColorStop(0, 'rgba(150,120,70,.3)'); gr.addColorStop(1, 'rgba(150,120,70,0)'); g.fillStyle = gr; g.fillRect(x0 - 10, ly - 20, w + 20, h * 0.15); g.restore(); }
  // soft mottling on both planes (natural stone is never flat)
  g.save(); g.beginPath(); g.rect(x0 - 10, y0 - 10, w + 20, h + 20); g.clip();
  for (let k = 0; k < 40; k++){ blob(R(x0, x0 + w), R(y0, y0 + h), R(20, 70), 9, 0.35, 0.6); g.fillStyle = pick(['rgba(255,255,255,.10)', 'rgba(120,128,140,.08)', 'rgba(160,140,110,.07)']); g.fill(); }
  g.restore();
  // a stepped-back split, but with a ragged, chipped edge
  const sx = x0 + w * 0.66; const split = wob(sx, lower[19] ? lower[19][1] : ly + h * 0.06, sx + w * 0.02, y0 + h + 10, w * 0.012, 16);
  const split2 = split.map(p => [p[0] + w * (0.045 + R(0, 0.015)), p[1] + 4]);
  poly([...split, ...split2.slice().reverse()], lit(0.7), 0);
  poly([...split2, [x0 + w + 10, y0 + h + 10], [x0 + w + 10, split2[0][1]]], lit(0.84), 0);
  g.beginPath(); split.forEach((p, k) => k ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = 1.6; g.strokeStyle = 'rgba(50,50,58,.55)'; g.stroke();
  g.beginPath(); split2.forEach((p, k) => k ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = 1.3; g.strokeStyle = 'rgba(255,255,255,.5)'; g.stroke();
  // faint saw streaks, broken and uneven
  for (let k = 0; k < 18; k++){ const y = R(lower[0][1] + 10, y0 + h - 8); const xa = R(x0, sx - 40); const pts = wob(xa, y, xa + R(40, 140), y + R(-2, 2), 1, 6); taper(pts, 1.2, 'rgba(120,122,130,.16)'); }
  // drill hole halves, irregular spacing and depth
  for (let y = split[0][1] + 12; y < y0 + h - 6; y += R(11, 17)){ const xx = split[0][0] + (split[split.length - 1][0] - split[0][0]) * ((y - split[0][1]) / (y0 + h - split[0][1])); g.beginPath(); g.ellipse(xx, y, R(2, 3.5), R(4, 6), 0, Math.PI * 0.5, Math.PI * 1.5); g.fillStyle = 'rgba(60,60,66,.42)'; g.fill(); }
  // fresh shell-like break
  flakeScar(x0 + w * 0.2, y0 + h * 0.78, w * 0.17, h * 0.12, lp, lit, sd + 5);
  // veins: tapered, varied thickness, branching, a fine hair net
  const vein = (xa, ya, ang, len, wd, alpha) => { let x = xa, y = ya, a = ang; const pts = [[x, y]]; for (let t = 0; t < len; t++){ a += R(-0.32, 0.32); x += Math.cos(a) * 13; y += Math.sin(a) * 13; pts.push([x, y]); } taper(pts, wd * 2.4, `rgba(150,158,170,${alpha * 0.25})`); taper(pts, wd, `rgba(82,90,104,${alpha})`); return pts; };
  for (let k = 0; k < 3; k++){ const pts = vein(x0 + R(-20, w * 0.3), y0 + R(0, h * 0.9), R(-0.6, 0.1), 30, R(2, 3.6), 0.85); for (let f = 0; f < 3; f++){ const p = pts[Math.floor(R(4, pts.length - 4))]; vein(p[0], p[1], R(-1.6, 1.6), Math.floor(R(5, 10)), R(0.8, 1.5), 0.6); } }
  for (let k = 0; k < 12; k++) vein(R(x0, x0 + w), R(y0, y0 + h), R(0, 6.28), Math.floor(R(3, 7)), 0.6, 0.4);
  // weathering streaks from the ledge, uneven
  for (let k = 0; k < 8; k++){ const p = lower[Math.floor(R(1, lower.length - 1))]; const len = R(25, 90); const gr = g.createLinearGradient(0, p[1], 0, p[1] + len); gr.addColorStop(0, 'rgba(140,115,75,.26)'); gr.addColorStop(1, 'rgba(140,115,75,0)'); g.fillStyle = gr; blob(p[0], p[1] + len / 2, R(3, 7), 6, 0.3, len / 10); g.fill(); }
  // edges: dark crease under the ledge (soft), light lip on top; with chips
  g.beginPath(); edge.forEach((p, k) => k ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = 1.8; g.strokeStyle = 'rgba(40,40,46,.55)'; g.stroke();
  g.beginPath(); lower.forEach((p, k) => k ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = 3; g.strokeStyle = 'rgba(40,40,46,.18)'; g.stroke();
  for (let k = 0; k < 6; k++){ const p = edge[Math.floor(R(1, edge.length - 2))]; poly(irr(p[0], p[1] + 4, R(5, 11), 5, 0.35, 0.7, sd + 50 + k), lit(0.74), 1, 'rgba(60,60,66,.45)'); }
}
// ---------- the rock face with embedded stones ----------
function drawFace(ctx, face, o, pal, PR, z, L){
  const xs = face.map(p => p[0]), ys = face.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), w = x1 - x0, h = y1 - y0;
  const lp = PR(L.x, L.y, L.z); window.MINE_FACE = {x0, y0, w, h};
  if (o.faceStyle === 'marble'){ marbleFace(x0, y0, w, h, lp, pal, o.seed || 1);
  } else {
    // strata bands
    const bands = 7; for (let b = 0; b < bands; b++){ const ya = y0 + h * b / bands, yb = y0 + h * (b + 1) / bands; g.beginPath(); g.moveTo(x0 - 10, ya); for (let t = 0; t <= 1.001; t += 0.1) g.lineTo(x0 + w * t, ya + Math.sin(t * 7 + b) * 8); g.lineTo(x1 + 10, yb + 10); g.lineTo(x0 - 10, yb + 10); g.closePath(); g.fillStyle = b % 2 ? pal.face : shade(pal.face, 0.9); g.fill(); }
    // rock masses with cel shading toward the lantern
    seed((o.seed || 1) * 7);
    for (let k = 0; k < 26; k++){ const x = R(x0, x1), y = R(y0, y1); const r = R(w * 0.06, w * 0.13); const n = 7; const pts = []; const off = R(0, 6); for (let i = 0; i < n; i++){ const a = off + i / n * 6.283; pts.push([x + Math.cos(a) * r * R(0.75, 1.1), y + Math.sin(a) * r * R(0.6, 0.9)]); }
      const toL = Math.atan2(lp[1] - y, lp[0] - x); const d = Math.hypot(lp[0] - x, lp[1] - y); const lit = Math.max(0, 1 - d / (w * 1.3));
      poly(pts, shade(pal.face, 0.78 + lit * 0.3), 0);
      g.save(); path(pts); g.clip(); poly([[x + Math.cos(toL) * r * 1.5, y + Math.sin(toL) * r * 1.5], [x + Math.cos(toL + 1.6) * r * 1.5, y + Math.sin(toL + 1.6) * r * 1.5], [x, y], [x + Math.cos(toL - 1.6) * r * 1.5, y + Math.sin(toL - 1.6) * r * 1.5]], shade(pal.face, 1.0 + lit * 0.5), 0); poly([[x - Math.cos(toL) * r * 1.6, y - Math.sin(toL) * r * 1.6], [x - Math.cos(toL + 1.4) * r * 1.6, y - Math.sin(toL + 1.4) * r * 1.6], [x - Math.cos(toL) * r * 0.2, y - Math.sin(toL) * r * 0.2], [x - Math.cos(toL - 1.4) * r * 1.6, y - Math.sin(toL - 1.4) * r * 1.6]], shade(pal.face, 0.55), 0); g.restore();
      // only partial outline (bottom/away side) for a softer, less "cobblestone" look
      g.beginPath(); const st = Math.floor(n * 0.3); for (let i = 0; i <= n * 0.6; i++){ const p = pts[(st + i) % n]; i ? g.lineTo(...p) : g.moveTo(...p); } g.lineWidth = 1.8; g.strokeStyle = 'rgba(15,8,5,.65)'; g.stroke(); }
    // cracks
    for (let k = 0; k < 5; k++){ let x = R(x0, x1), y = R(y0, y0 + h * 0.6); g.beginPath(); g.moveTo(x, y); for (let q = 0; q < 6; q++){ x += R(-16, 16); y += R(8, 22); g.lineTo(x, y); } g.lineWidth = 1.8; g.strokeStyle = 'rgba(15,8,5,.7)'; g.stroke(); }
  }
  if (o.faceVein){ const pts = []; for (let t = 0; t <= 1.001; t += 0.04) pts.push([x0 + w * t, y0 + h * (0.35 + 0.2 * t) + Math.sin(t * 12) * 10]); for (const [lw, c] of [[7, '#2a1a08'], [3.6, o.veinCol || '#e8b830'], [1.2, '#fff4b0']]){ g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.lineWidth = lw; g.strokeStyle = c; g.stroke(); } for (let k = 0; k < 5; k++){ const p = pts[Math.floor(R(0, pts.length))]; sparkle2(p[0], p[1], 7); } }
  // embedded stones, set into the rock with a lip
  for (const st of (o.stones || [])){ embedStone(x0 + w * st.u, y0 + h * st.v, w * st.r, st.kind, lp, pal); }
  // light falloff across the face
  { const fx = (x0 + x1) / 2 + (lp[0] - (x0 + x1) / 2) * 0.35, fy = (y0 + y1) / 2 + (lp[1] - (y0 + y1) / 2) * 0.35;
    const gr = g.createRadialGradient(fx, fy, w * 0.1, fx, fy, w * 0.75); gr.addColorStop(0, 'rgba(10,6,4,0)'); gr.addColorStop(1, 'rgba(10,6,4,.6)'); g.fillStyle = gr; g.fillRect(x0 - 5, y0 - 5, w + 10, h + 10); }
  // rubble at the foot
  seed(99); for (let k = 0; k < 18; k++){ const x = R(x0 + 10, x1 - 10), y = y1 - R(0, h * 0.08); blob(x, y, R(5, 13), 7, 0.3, 0.7); g.fillStyle = shade(pal.face, R(0.75, 1.1)); g.fill(); g.lineWidth = 1.4; g.strokeStyle = 'rgba(15,8,5,.7)'; g.stroke(); }
}
function irr(x, y, r, n, jit, sq, sd){ seed(sd); const off = R(0, 6.28), pts = []; for (let i = 0; i < n; i++){ const a = off + i / n * 6.283; const rr = r * (1 + R(-jit, jit)); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * sq]); } return pts; }
function facetMass(pts, x, y, r, base, toL, lit){ // same cel language as the face masses
  poly(pts, shade(base, 0.8 + lit * 0.25), 0);
  g.save(); path(pts); g.clip();
  poly([[x + Math.cos(toL) * r * 1.6, y + Math.sin(toL) * r * 1.6], [x + Math.cos(toL + 1.5) * r * 1.6, y + Math.sin(toL + 1.5) * r * 1.6], [x + Math.cos(toL) * r * 0.1, y + Math.sin(toL) * r * 0.1], [x + Math.cos(toL - 1.5) * r * 1.6, y + Math.sin(toL - 1.5) * r * 1.6]], shade(base, 0.98 + lit * 0.35), 0);
  poly([[x - Math.cos(toL) * r * 1.6, y - Math.sin(toL) * r * 1.6], [x - Math.cos(toL + 1.3) * r * 1.6, y - Math.sin(toL + 1.3) * r * 1.6], [x - Math.cos(toL) * r * 0.3, y - Math.sin(toL) * r * 0.3], [x - Math.cos(toL - 1.3) * r * 1.6, y - Math.sin(toL - 1.3) * r * 1.6]], shade(base, 0.58), 0);
  g.restore();
  // partial outline on the shadow half only, like the surrounding rock
  const n = pts.length; let best = 0, bd = -1e9; pts.forEach((p, i) => { const d = (p[0] - x) * -Math.cos(toL) + (p[1] - y) * -Math.sin(toL); if (d > bd){ bd = d; best = i; } });
  g.beginPath(); for (let i = -Math.floor(n * 0.35); i <= Math.floor(n * 0.35); i++){ const p = pts[(best + i + n) % n]; i === -Math.floor(n * 0.35) ? g.moveTo(...p) : g.lineTo(...p); } g.lineWidth = 1.9; g.strokeStyle = 'rgba(15,8,5,.7)'; g.lineJoin = 'round'; g.stroke();
}
// A stone half dug out of the rock: a pit is carved, the stone sits IN it, the rock rim overlaps it.
function hexEnd(cx, cy, rr, ang, col, toL){ // crystal seen end-on: hexagonal cap with 3-tone bevel
  const out = [], inn = []; for (let i = 0; i < 6; i++){ const a = ang + i * Math.PI / 3; out.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9]); inn.push([cx + Math.cos(a) * rr * 0.55, cy + Math.sin(a) * rr * 0.5]); }
  for (let i = 0; i < 6; i++){ const a = ang + (i + 0.5) * Math.PI / 3; const f = Math.cos(a - toL); poly([out[i], out[(i + 1) % 6], inn[(i + 1) % 6], inn[i]], shade(col, f > 0.4 ? 1.45 : f > -0.3 ? 1.0 : 0.62), 0); }
  poly(inn, shade(col, 1.15), 0); line(inn[0], inn[2], 'rgba(255,255,255,.35)', 1);
  poly(out, null, Math.max(1, rr * 0.12), 'rgba(10,12,10,.75)');
}
function pitStone(x, y, r, kind, lp, face, depthTone = 1, small = false){
  const toL = Math.atan2(lp[1] - y, lp[0] - x), lx = Math.cos(toL), ly = Math.sin(toL);
  const sd = Math.floor(x * 13 + y * 7);
  const GEM = {jade: '#3cbf76', ruby: '#d0344e', sapph: '#3f78e0', gold: '#e0b236', amethyst: '#9264d8'}[kind];
  // 1) pick marks & hairline cracks around the pit = signs of digging
  seed(sd + 2);
  if (!small) for (let k = 0; k < 4; k++){ const a = R(0, 6.283), d = r * R(1.2, 1.5); const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.9; const ta = a + R(-0.4, 0.4); line([px, py], [px + Math.cos(ta) * r * 0.22, py + Math.sin(ta) * r * 0.22], 'rgba(15,8,5,.45)', 1.3); }
  if (!small) for (let k = 0; k < 3; k++){ let a = R(0, 6.283), px = x + Math.cos(a) * r * 1.05, py = y + Math.sin(a) * r * 0.95; g.beginPath(); g.moveTo(px, py); for (let q = 0; q < 3; q++){ px += Math.cos(a) * r * 0.25 + R(-4, 4); py += Math.sin(a) * r * 0.25 + R(-4, 4); g.lineTo(px, py); } g.lineWidth = 1.3; g.strokeStyle = 'rgba(15,8,5,.55)'; g.stroke(); }
  // 2) the pit: irregular, concave -> the wall near the light is in shadow, the far wall is lit
  const pit = irr(x, y, r * 1.12, 10, 0.16, 0.86, sd);
  poly(pit, shade(face, 0.45 * depthTone), 0);
  g.save(); path(pit); g.clip();
  const gr = g.createLinearGradient(x + lx * r, y + ly * r, x - lx * r, y - ly * r); gr.addColorStop(0, shade(face, 0.32)); gr.addColorStop(0.55, shade(face, 0.55)); gr.addColorStop(1, shade(face, 0.85)); g.fillStyle = gr; g.fillRect(x - r * 1.3, y - r * 1.3, r * 2.6, r * 2.6);
  // 3) the stone, sunk in and slightly shifted away from the light (it is deeper than the rim)
  const sx = x - lx * r * 0.08, sy = y - ly * r * 0.08 + r * 0.06;
  const body = irr(sx, sy, r * 0.9, 9, 0.12, 0.84, sd + 1);
  let base = {marble: '#e2e0da', geode: mix(face, '#8e887c', 0.6), crusted: mix(face, '#7a6c52', 0.55)}[kind] || shade(face, 0.8);
  poly(body, shade(base, 0.92), 0);
  g.save(); path(body); g.clip();
  ell(sx + lx * r * 0.35, sy + ly * r * 0.3, r * 0.7, r * 0.55, shade(base, 1.12)); // lit dome
  if (kind === 'marble'){ flakeScar(sx, sy, r * 0.95, r * 0.82, lp, f => shade('#e6e4de', f), sd + 11); seed(sd + 12); let vx = sx - r, vy = sy - r * 0.35; g.beginPath(); g.moveTo(vx, vy); for (let t = 0; t < 8; t++){ vx += r * 0.27; vy += R(-0.1, 0.22) * r; g.lineTo(vx, vy); } g.lineWidth = 2.2; g.strokeStyle = 'rgba(90,98,112,.85)'; g.stroke(); }
  if (kind === 'crusted'){ seed(sd); for (let k = 0; k < 6; k++) poly(irr(sx + R(-0.6, 0.6) * r, sy + R(-0.5, 0.5) * r, r * R(0.14, 0.24), 6, 0.3, 0.8, sd + 30 + k), mix(base, pick(['#8a9a5a', '#5a4a3a', '#a09a70']), 0.45), 0); }
  if (kind === 'geode'){ g.beginPath(); g.moveTo(sx - r * 0.6, sy - r * 0.1); g.lineTo(sx - r * 0.15, sy + r * 0.08); g.lineTo(sx + r * 0.2, sy - r * 0.25); g.lineTo(sx + r * 0.6, sy); g.lineWidth = 1.6; g.strokeStyle = 'rgba(15,8,5,.6)'; g.stroke(); line([sx - r * 0.15, sy + r * 0.08], [sx + r * 0.2, sy - r * 0.25], 'rgba(205,175,255,.7)', 1.2); }
  if (GEM){ // crystals inside the matrix, cut flush: hex ends of several prisms
    glow(sx, sy, r * 0.9, 'rgba(' + hex2rgb(GEM).join(',') + ',A)', 0.25);
    seed(sd + 9); const cells = [[0, -0.05, 0.36], [-0.42, 0.12, 0.26], [0.4, 0.15, 0.24], [-0.12, 0.45, 0.2], [0.22, -0.42, 0.18]];
    for (const [u, v, rr] of cells) hexEnd(sx + u * r, sy + v * r, rr * r, R(0, 1), GEM, toL);
  }
  // shadow cast by the rim onto the stone (light-side rim shades the stone)
  const sh = g.createLinearGradient(x + lx * r, y + ly * r, x, y); sh.addColorStop(0, 'rgba(12,6,4,.6)'); sh.addColorStop(1, 'rgba(12,6,4,0)'); g.fillStyle = sh; g.fillRect(x - r, y - r, r * 2, r * 2);
  g.restore();
  poly(body, null, 1.4, 'rgba(15,8,5,.6)');
  g.restore();
  // 4) the rock lip in FRONT: the lower/away part of the rim overlaps the stone -> half buried
  seed(sd + 4);
  const lipPts = []; const a0 = Math.PI * 0.15, a1 = Math.PI * 0.85; // lower arc
  for (let t = 0; t <= 1.001; t += 0.125){ const a = a0 + (a1 - a0) * t; lipPts.push([x + Math.cos(a) * r * 1.14 + R(-2, 2), y + Math.sin(a) * r * 0.98 + R(-2, 2)]); }
  for (let t = 1; t >= -0.001; t -= 0.2){ const a = a0 + (a1 - a0) * t; lipPts.push([x + Math.cos(a) * r * (0.78 + R(-0.06, 0.06)), y + Math.sin(a) * r * (0.62 + R(-0.06, 0.06))]); }
  poly(lipPts, shade(face, 0.82), 0);
  g.beginPath(); for (let i = 9; i < lipPts.length; i++) i === 9 ? g.moveTo(...lipPts[i]) : g.lineTo(...lipPts[i]); g.lineWidth = 2; g.strokeStyle = shade(face, 1.12); g.stroke(); // top edge of lip catches light
  // rim outline: lit edge on the far side of the pit, dark crease on the near side
  g.beginPath(); pit.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.lineWidth = 1.8; g.strokeStyle = 'rgba(15,8,5,.7)'; g.stroke();
  for (let i = 0; i < pit.length; i++){ const p = pit[i], q = pit[(i + 1) % pit.length]; const mx = (p[0] + q[0]) / 2 - x, my = (p[1] + q[1]) / 2 - y; const d = (mx * lx + my * ly) / Math.hypot(mx, my); if (d < -0.35){ const ox = -lx * 2, oy = -ly * 2; line([p[0] + ox, p[1] + oy], [q[0] + ox, q[1] + oy], shade(face, 1.18), 2); } }
  // 5) a few chips knocked out, lying on the rubble line below
  seed(sd + 7); if (!small) for (let k = 0; k < 3; k++){ const cx = x + R(-r, r) * 0.9, cy = y + r * R(1.1, 1.35); const p = irr(cx, cy, R(2.5, 4.5), 5, 0.3, 0.7, sd + 20 + k); poly(p, shade(face, 0.9), 0); g.beginPath(); g.moveTo(...p[2]); g.lineTo(...p[3]); g.lineTo(...p[4]); g.lineWidth = 1.1; g.strokeStyle = 'rgba(15,8,5,.55)'; g.stroke(); }
}
function embedStone(x, y, r, kind, lp, pal){ pitStone(x, y, r, kind, lp, pal.face); }
// ---------- 9 presets ----------
const WARM = {x: 0.6, y: 0.5, z: 0.92, col: '255,165,70'};
const PALS = {
  sand:   {rock: '#8a6448', rock2: '#7a573e', ceil: '#6a4a36', floor: '#7a5a40', face: '#8e6a50', dark: '#140c09', water: '#2e5a6a', wood: '#8a6040'},
  cave:   {rock: '#6e6060', rock2: '#5e5254', ceil: '#544a4e', floor: '#5e5250', face: '#766868', dark: '#0c0a0e', water: '#285468', wood: '#7a5a40'},
  jade:   {rock: '#5e6a58', rock2: '#4e5a4a', ceil: '#46503e', floor: '#5a5a46', face: '#68745e', dark: '#081008', water: '#2a5a4a', wood: '#7a5a3a'},
  gold:   {rock: '#7a5a3e', rock2: '#6a4c34', ceil: '#5a4030', floor: '#6a4e36', face: '#80603e', dark: '#120a06', water: '#2e5a6a', wood: '#8a6040'},
  marble: {rock: '#a6a6a4', rock2: '#9a9a98', ceil: '#8a8a8a', floor: '#b4b2ac', face: '#c8c6c0', dark: '#0c0c0e', water: '#3a5a6a', wood: '#8a6a4a'},
  deep:   {rock: '#5a4a44', rock2: '#4a3c38', ceil: '#3e3230', floor: '#4e403a', face: '#5e4e46', dark: '#060404', water: '#203a46', wood: '#6a4a34'},
  geode:  {rock: '#5a5068', rock2: '#4a4258', ceil: '#40384e', floor: '#4e4656', face: '#625870', dark: '#08060c', water: '#2a3a5a', wood: '#7a5a40'},
};
const MINE_VARIANTS = [
  {title: 'Кріплена штольня', seed: 3, pal: PALS.sand, frames: 2, rails: true, lanternAt: 2, light: WARM, dust: 30, stones: [{u: .32, v: .38, r: .1, kind: 'jade'}, {u: .62, v: .55, r: .13, kind: 'marble'}, {u: .45, v: .74, r: .08, kind: 'geode'}]},
  {title: 'Природна печера', seed: 8, bend: 0.55, pal: PALS.cave, frames: 0, stalactites: true, light: {x: -0.55, y: 0.2, z: 0.9, col: '150,190,255'}, lanternAt: 1, rad: 1.08, stones: [{u: .55, v: .45, r: .11, kind: 'geode'}, {u: .3, v: .62, r: .09, kind: 'crusted'}, {u: .7, v: .7, r: .07, kind: 'sapph'}]},
  {title: 'Нефритова жила', seed: 12, pal: PALS.jade, frames: 3, crystals: 0.04, crysKind: 'jade', light: {x: 0.55, y: 0.45, z: 0.95, col: '120,255,170'}, lanternAt: 3, rails: true, stones: [{u: .5, v: .4, r: .14, kind: 'jade'}, {u: .25, v: .65, r: .08, kind: 'jade'}, {u: .72, v: .66, r: .09, kind: 'crusted'}]},
  {title: 'Золота жила', seed: 21, pal: PALS.gold, frames: 2, veins: 0.035, faceVein: true, light: WARM, lanternAt: 2, rails: true, dust: 40, stones: [{u: .38, v: .5, r: .1, kind: 'gold'}, {u: .66, v: .4, r: .08, kind: 'ruby'}, {u: .55, v: .74, r: .09, kind: 'crusted'}]},
  {title: 'Затоплений штрек', seed: 5, pal: PALS.cave, frames: 2, water: true, walkway: true, light: {x: 0.55, y: 0.5, z: 0.95, col: '255,180,90'}, lanternAt: 2, stones: [{u: .45, v: .42, r: .11, kind: 'sapph'}, {u: .66, v: .6, r: .09, kind: 'geode'}]},
  {title: 'Обвал: немає опори', seed: 17, props: (PR, FY, k) => { if (k === 6) propRubble(PR, FY, 1.3, 0.85, 0.5); if (k === 2) propRubble(PR, FY, 0.82, 0.35, 0.18); }, pal: PALS.sand, frames: 3, broken: true, light: {x: 0.5, y: 0.45, z: 0.95, col: '255,120,60'}, lanternAt: 3, dust: 70, rails: true, stones: [{u: .4, v: .45, r: .09, kind: 'marble'}, {u: .62, v: .62, r: .08, kind: 'crusted'}],
   after: (PR, W, H) => { seed(4); for (let k = 0; k < 14; k++){ const x = R(W * 0.2, W * 0.8), y = R(H * 0.15, H * 0.6); blob(x, y, R(2, 6), 6, 0.3, 0.8); g.fillStyle = '#6a4c36'; g.fill(); g.lineWidth = 1; g.strokeStyle = '#140c08'; g.stroke(); line([x, y - 8], [x, y - 22], 'rgba(255,220,180,.25)', 1.2); } g.fillStyle = 'rgba(180,60,30,.12)'; g.fillRect(0, 0, W, H); }},
  {title: 'Мармурова каменоломня', seed: 9, pal: PALS.marble, frames: 3, faceStyle: 'marble', veins: 0.07, veinCol: '#7a8290', light: {x: 0.6, y: 0.5, z: 0.95, col: '255,200,140'}, lanternAt: 3, rails: true, fog: 0.85, stones: [{u: .5, v: .5, r: .12, kind: 'marble'}]},
  {title: 'Глибокий горизонт', seed: 30, pal: PALS.deep, frames: 2, taper: 0.25, rails: true, light: {x: 0.58, y: 0.48, z: 0.9, col: '255,150,60'}, lanternAt: 2, fog: 0.9, stones: [{u: .42, v: .45, r: .12, kind: 'ruby'}, {u: .62, v: .65, r: .1, kind: 'geode'}],
   props: (PR, FY, k) => { if (k !== 8) return; // ladder up a raise at the face
     const z = 1.55; const lw = SCN.lw(z); for (const x of [-0.15, 0.15]){ const a = PR(x, FY, z), b = PR(x, 1.2, z); line(a, b, SCN.ol, 5 * 0.8 / z + lw * 2); line(a, b, SCN.lit('#7a5232', x, 0, z, 0, 0, -1), 5 * 0.8 / z); } for (let k = 0; k < 9; k++){ const y = FY + 0.1 + k * 0.22; const a = PR(-0.15, y, z), b = PR(0.15, y, z); line(a, b, SCN.ol, 3.5 * 0.8 / z + lw * 2); line(a, b, SCN.lit('#8a6040', 0, y, z, 0, 0.3, -1), 3.5 * 0.8 / z); } }},
  {title: 'Жеодова зала', seed: 44, bend: -0.4, pal: PALS.geode, frames: 0, rad: 1.3, tall: 1.05, crystals: 0.1, crysKind: 'amethyst', stalactites: true, light: {x: -0.4, y: 0.3, z: 0.85, col: '190,140,255'}, lanternAt: 1, stones: [{u: .5, v: .45, r: .15, kind: 'amethyst'}, {u: .28, v: .66, r: .09, kind: 'geode'}, {u: .72, v: .62, r: .09, kind: 'geode'}]},
];
function drawMineGrid(ctx){
  const TW = 600, TH = 780, pad = 24, top = 110;
  ctx.fillStyle = '#1e1714'; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
  ctx.fillStyle = '#f3e3c3'; ctx.font = '900 46px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Шахта зсередини: 9 варіантів', pad, 70);
  MINE_VARIANTS.forEach((v, i) => {
    const c = i % 3, r = Math.floor(i / 3); const x = pad + c * (TW + pad), y = top + r * (TH + 80);
    const off = document.createElement('canvas'); off.width = TW; off.height = TH; const oc = off.getContext('2d');
    drawMineScene(oc, TW, TH, v);
    setCtx(ctx);
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, TW, TH, 22); ctx.clip(); ctx.drawImage(off, x, y); ctx.restore();
    ctx.lineWidth = 4; ctx.strokeStyle = '#4a3428'; ctx.beginPath(); ctx.roundRect(x, y, TW, TH, 22); ctx.stroke();
    ctx.fillStyle = '#f3e3c3'; ctx.font = '900 30px Rubik, sans-serif'; ctx.textAlign = 'left'; ctx.fillText((i + 1) + '. ' + v.title, x + 6, y + TH + 44);
  });
}
function bil(a, b, c, d){ return (u, v) => { const t = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], s = [d[0] + (c[0] - d[0]) * u, d[1] + (c[1] - d[1]) * u]; return [t[0] + (s[0] - t[0]) * v, t[1] + (s[1] - t[1]) * v]; }; }

// ===== props that live in the scene light =====
function contactShadow(PR, FY, x0, x1, z0, z1){ // soft dark pad on the floor under an object
  const c = PR((x0 + x1) / 2, FY, (z0 + z1) / 2), a = PR(x0 - 0.06, FY, (z0 + z1) / 2), b = PR(x1 + 0.06, FY, (z0 + z1) / 2), f = PR((x0 + x1) / 2, FY, z0 - 0.04), k = PR((x0 + x1) / 2, FY, z1 + 0.04);
  const rx = (b[0] - a[0]) / 2, ry = Math.max(4, (f[1] - k[1]) / 2);
  g.save(); g.translate(c[0], c[1]); g.scale(1, ry / rx); const gr = g.createRadialGradient(0, 0, rx * 0.35, 0, 0, rx); gr.addColorStop(0, 'rgba(12,6,4,.6)'); gr.addColorStop(1, 'rgba(12,6,4,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 6.283); g.fill(); g.restore();
}
function pbox(PR, x0, x1, y0, y1, z0, z1, col, opt = {}){
  const c = (x, y, z) => PR(x, y, z), zc = (z0 + z1) / 2, lw = SCN.lw(z0), ol = SCN.ol;
  const sideX = (x0 + x1) / 2 < 0 ? x1 : x0, nx = (x0 + x1) / 2 < 0 ? 1 : -1;
  poly([c(sideX, y0, z0), c(sideX, y0, z1), c(sideX, y1, z1), c(sideX, y1, z0)], SCN.lit(col, sideX, (y0 + y1) / 2, zc, nx, 0, 0), lw, ol);
  if (!opt.noTop) poly([c(x0, y1, z0), c(x1, y1, z0), c(x1, y1, z1), c(x0, y1, z1)], opt.top || SCN.lit(col, (x0 + x1) / 2, y1, zc, 0, 1, 0), lw, ol);
  const front = [c(x0, y0, z0), c(x1, y0, z0), c(x1, y1, z0), c(x0, y1, z0)];
  const fc = SCN.lit(col, (x0 + x1) / 2, (y0 + y1) / 2, z0, 0, 0, -1);
  poly(front, fc, 0);
  // gentle AO toward the bottom of the front face and an edge light on the lit vertical edge
  const gr = g.createLinearGradient(0, front[3][1], 0, front[0][1]); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(12,6,4,.35)'); path(front); g.fillStyle = gr; g.fill();
  const le = SCN.L.x > (x0 + x1) / 2 ? [front[1], front[2]] : [front[0], front[3]]; line(le[0], le[1], 'rgba(255,225,170,.35)', lw * 1.2);
  poly(front, null, lw, ol);
  return {f: front, fc};
}
function propCart(PR, FY, x, z){
  contactShadow(PR, FY, x - 0.3, x + 0.3, z, z + 0.32);
  const lw = SCN.lw(z);
  for (const dx of [-0.17, 0.17]){ const p = PR(x + dx, FY + 0.065, z - 0.005); const rr = 0.065 * SCN.S / z; ell(p[0], p[1], rr, rr, SCN.lit('#4a4c52', x + dx, FY, z, 0, 0, -1), lw, SCN.ol); ell(p[0], p[1], rr * 0.62, rr * 0.62, null, lw * 0.6, 'rgba(15,8,5,.5)'); ell(p[0], p[1], rr * 0.25, rr * 0.25, SCN.lit('#8a8e96', x + dx, FY, z, 0, 0, -1)); }
  const top = SCN.lit('#2a1e16', x, FY + 0.38, z + 0.16, 0, 1, 0);
  const b = pbox(PR, x - 0.26, x + 0.26, FY + 0.09, FY + 0.38, z, z + 0.32, '#6e4e34', {top});
  const m = bil(...b.f);
  // planks on the front
  for (const v of [0.36, 0.66]) line(m(0, v), m(1, v), shade(b.fc, 0.7), lw * 0.7);
  // ore heap inside: stones lit like the rubble
  const t0 = PR(x - 0.24, FY + 0.38, z + 0.03), t1 = PR(x + 0.24, FY + 0.38, z + 0.03); const hh = 0.14 * SCN.S / z;
  g.beginPath(); g.moveTo(...t0); g.quadraticCurveTo((t0[0] + t1[0]) / 2, t0[1] - hh * 1.6, ...t1); g.closePath(); g.fillStyle = SCN.lit(shade(SCN.pal.face, 1.1), x, FY + 0.45, z - 0.1, 0.3, 1, -0.4); g.fill();
  seed(31); for (let k = 0; k < 9; k++){ const u = R(0.12, 0.88); const lift = (1 - Math.pow((u - 0.5) * 2, 2)) * hh * R(0.4, 0.9); const p = [t0[0] + (t1[0] - t0[0]) * u, t0[1] - lift]; const rr = R(0.025, 0.045) * SCN.S / z; const pts = irr(p[0], p[1], rr, 6, 0.3, 0.8, 40 + k); const bc = k === 4 ? mix(SCN.pal.face, '#3aa070', 0.5) : SCN.pal.face; poly(pts, SCN.lit(shade(bc, 0.95), x, FY + 0.45, z - 0.1, 0.3, 1, -0.4), 0); poly([pts[0], pts[1], pts[2], p], SCN.lit(shade(bc, 1.25), x, FY + 0.45, z, 0.3, 1, -0.3), 0); g.beginPath(); g.moveTo(...pts[3]); g.lineTo(...pts[4]); g.lineTo(...pts[5]); g.lineWidth = lw * 0.6; g.strokeStyle = SCN.ol; g.stroke(); }
  poly([t0, t1], null, lw, SCN.ol);
  // iron straps & rivets
  for (const u of [0.1, 0.9]){ line(m(u, 0.04), m(u, 0.96), SCN.lit('#3e4046', x, FY + 0.2, z, 0, 0, -1), lw * 2); }
  line(m(0.02, 0.1), m(0.98, 0.1), SCN.lit('#3e4046', x, FY + 0.35, z, 0, 0, -1), lw * 1.6);
  for (const u of [0.1, 0.9]) for (const v of [0.1, 0.5, 0.88]){ const p = m(u, v); ell(p[0], p[1], lw * 0.9, lw * 0.9, 'rgba(255,230,190,.55)'); }
}
function propBarrel(PR, FY, x, z, col = '#7a5232'){
  const r = 0.12, hh = 0.36; contactShadow(PR, FY, x - r, x + r, z - r * 0.4, z + r);
  const lw = SCN.lw(z), sx = SCN.S / z;
  const b = PR(x, FY, z), t = PR(x, FY + hh, z); const rx = r * sx;
  const ryOf = (y) => { const f = PR(x, y, z - r), k = PR(x, y, z + r); return Math.abs(f[1] - k[1]) / 2; };
  const ryT = ryOf(FY + hh), ryB = ryOf(FY);
  // silhouette with a bulge
  const bul = rx * 1.12;
  const body = () => { g.beginPath(); g.moveTo(b[0] - rx, b[1]); g.bezierCurveTo(b[0] - bul, b[1] - (b[1] - t[1]) * 0.33, t[0] - bul, t[1] + (b[1] - t[1]) * 0.33, t[0] - rx, t[1]); g.lineTo(t[0] + rx, t[1]); g.bezierCurveTo(t[0] + bul, t[1] + (b[1] - t[1]) * 0.33, b[0] + bul, b[1] - (b[1] - t[1]) * 0.33, b[0] + rx, b[1]); g.ellipse(b[0], b[1], rx, ryB, 0, 0, Math.PI); g.closePath(); };
  // cel bands across the width, lit side toward the lantern
  const toR = SCN.L.x > x; const cA = SCN.lit(col, x, FY + hh / 2, z, toR ? -0.9 : 0.9, 0, -0.3), cB = SCN.lit(col, x, FY + hh / 2, z, 0, 0, -1), cC = SCN.lit(col, x, FY + hh / 2, z, toR ? 0.8 : -0.8, 0, -0.5);
  body(); g.save(); g.clip(); const L0 = b[0] - bul, Wd = bul * 2;
  g.fillStyle = cA; g.fillRect(L0, t[1] - 5, Wd, b[1] - t[1] + ryB + 10);
  g.fillStyle = cB; g.fillRect(L0 + Wd * (toR ? 0.25 : 0.2), t[1] - 5, Wd * 0.55, b[1] - t[1] + ryB + 10);
  g.fillStyle = cC; g.fillRect(toR ? L0 + Wd * 0.62 : L0, t[1] - 5, Wd * 0.38, b[1] - t[1] + ryB + 10);
  for (let k = 1; k < 6; k++){ const xx = L0 + Wd * k / 6; line([xx, t[1]], [xx, b[1] + ryB], 'rgba(15,8,5,.22)', lw * 0.6); }
  // hoops follow the curvature
  for (const v of [0.18, 0.82]){ const y = b[1] + (t[1] - b[1]) * v; const rrx = rx + (bul - rx) * (1 - Math.abs(v - 0.5) * 2) * 0.75; const rry = ryB + (ryT - ryB) * v; g.beginPath(); g.ellipse(t[0], y, rrx, rry, 0, 0, Math.PI); g.lineWidth = lw * 2.2; g.strokeStyle = SCN.lit('#3a3c42', x, FY, z, 0, 0, -1); g.stroke(); }
  const ao = g.createLinearGradient(0, t[1], 0, b[1] + ryB); ao.addColorStop(0.6, 'rgba(0,0,0,0)'); ao.addColorStop(1, 'rgba(12,6,4,.35)'); g.fillStyle = ao; g.fillRect(L0, t[1], Wd, b[1] - t[1] + ryB);
  g.restore(); body(); g.lineWidth = lw; g.strokeStyle = SCN.ol; g.stroke();
  // lid seen from slightly above
  ell(t[0], t[1], rx, ryT, SCN.lit(shade(col, 1.05), x, FY + hh, z, 0, 1, 0), lw, SCN.ol);
  g.beginPath(); g.ellipse(t[0], t[1], rx * 0.82, ryT * 0.8, 0, Math.PI, 0); g.lineWidth = lw * 0.6; g.strokeStyle = 'rgba(15,8,5,.35)'; g.stroke();
}
function propRubble(PR, FY, z, w = 0.9, hgt = 0.45, col){
  col = col || SCN.pal.face; contactShadow(PR, FY, -w, w, z - 0.1, z + 0.1);
  seed(12); const items = [];
  for (let k = 0; k < 40; k++){ const u = R(-1, 1); items.push({x: u * w, y: FY + (1 - u * u) * hgt * R(0.15, 1), z: z + R(-0.09, 0.09), r: R(0.035, 0.09)}); }
  items.sort((a, b) => b.z - a.z || a.y - b.y);
  for (const it of items){ const p = PR(it.x, it.y, it.z); const rr = it.r * SCN.S / it.z; const pts = irr(p[0], p[1], rr, 6, 0.3, 0.75, Math.floor(p[0] * 7 + p[1]));
    const toL = Math.atan2(PR(SCN.L.x, SCN.L.y, SCN.L.z)[1] - p[1], PR(SCN.L.x, SCN.L.y, SCN.L.z)[0] - p[0]);
    poly(pts, SCN.lit(shade(col, 0.88), it.x, it.y, it.z, 0, 0.3, -1), 0);
    g.save(); path(pts); g.clip(); poly([[p[0] + Math.cos(toL) * rr * 1.6, p[1] + Math.sin(toL) * rr * 1.6], [p[0] + Math.cos(toL + 1.5) * rr * 1.6, p[1] + Math.sin(toL + 1.5) * rr * 1.6], p, [p[0] + Math.cos(toL - 1.5) * rr * 1.6, p[1] + Math.sin(toL - 1.5) * rr * 1.6]], SCN.lit(col, it.x, it.y, it.z, 0.4, 0.8, -0.4), 0); g.restore();
    g.beginPath(); for (let i = 2; i <= 5; i++) i === 2 ? g.moveTo(...pts[i]) : g.lineTo(...pts[i]); g.lineWidth = SCN.lw(it.z) * 0.8; g.strokeStyle = SCN.ol; g.stroke(); }
}
