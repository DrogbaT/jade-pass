// ===== Об'ємні іконки ресурсів (малюються в коді, без файлів) =====
// Емодзі ресурсів у HTML і на полотні автоматично замінюються цими іконками.
const RI = (() => {
  const OLc = '#1c120b', S = 96;
  const sh = (hex, f) => { const n = parseInt(hex.slice(1), 16); const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(f >= 1 ? v + (255 - v) * (f - 1) : v * f)))); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
  let c;
  const pth = (pts) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
  const poly = (pts, fill, lw = 3) => { pth(pts); if (fill){ c.fillStyle = fill; c.fill(); } if (lw){ c.lineWidth = lw; c.strokeStyle = OLc; c.lineJoin = 'round'; c.stroke(); } };
  const ell = (x, y, rx, ry, fill, lw = 3, rot = 0) => { c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 6.283); if (fill){ c.fillStyle = fill; c.fill(); } if (lw){ c.lineWidth = lw; c.strokeStyle = OLc; c.stroke(); } };
  const ln = (a, b, col, w = 2) => { c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.stroke(); };
  const grad = (x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
  const shadow = (x, y, rx, ry = rx * 0.32) => ell(x, y, rx, ry, 'rgba(0,0,0,.28)', 0);
  // ізо-проєкція всередині іконки
  const K = 1; let CX = 48, CY = 60; const P = (x, y, z) => [CX + (x - y) * 0.866 * K, CY + (x + y) * 0.5 * K - z];
  const box = (x, y, z, w, d, h, top, left, right, lw = 3) => { const t = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
    const L = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)], Rr = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
    poly(L, left, lw); poly(Rr, right, lw); poly(t, top, lw); return {t, L, R: Rr}; };
  const D = {};
  D.coins = () => { shadow(48, 80, 30); const coin = (x, y, r = 22, th = 7) => { c.beginPath(); c.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI); c.lineTo(x - r, y - th); c.ellipse(x, y - th, r, r * 0.45, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = grad(x - r, 0, x + r, 0, ['#f6d878', '#c8922e', '#9a6a1a']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
      ell(x, y - th, r, r * 0.45, grad(x - r, y - th - 10, x + r, y - th + 10, ['#fff0a8', '#f3c84a', '#d9a030']), 3); ell(x, y - th, r * 0.62, r * 0.27, null, 0); c.strokeStyle = '#b07a20'; c.lineWidth = 2; c.stroke(); ell(x - r * 0.35, y - th - r * 0.12, r * 0.2, r * 0.07, 'rgba(255,255,255,.8)', 0); };
    coin(40, 78); coin(40, 70); coin(40, 62); coin(58, 72, 18, 6);
    // монета на ребрі
    c.save(); c.translate(66, 46); ell(0, 0, 9, 19, grad(-9, 0, 9, 0, ['#9a6a1a', '#c8922e']), 3); ell(3, 0, 9, 19, grad(-6, -19, 12, 19, ['#fff0a8', '#f3c84a', '#c8922e']), 3); ell(3, 0, 5, 12, null, 0); c.strokeStyle = '#b07a20'; c.lineWidth = 2; c.stroke(); ell(0, -8, 2, 5, 'rgba(255,255,255,.85)', 0); c.restore(); };
  D.ingot = () => { CX = 48; CY = 62; shadow(48, 80, 34); const bar = (x, y, z) => { const w = 34, d = 18, h = 14, ins = 5; const b0 = [P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)], t = [P(x + ins, y + ins * 0.6, z + h), P(x + w - ins, y + ins * 0.6, z + h), P(x + w - ins, y + d - ins * 0.6, z + h), P(x + ins, y + d - ins * 0.6, z + h)];
      poly([b0[3], b0[2], t[2], t[3]], grad(b0[3][0], 0, b0[2][0], 0, ['#e6b84a', '#c8922e']), 3); poly([b0[1], b0[2], t[2], t[1]], '#9a6a1a', 3); poly(t, grad(t[0][0], t[0][1], t[2][0], t[2][1], ['#fff4b8', '#f3c84a', '#d9a030']), 3);
      ln([t[0][0] + 6, t[0][1] + 3], [t[1][0] - 6, t[1][1] + 1], 'rgba(255,255,255,.75)', 2.5); };
    bar(-20, -6, 0); bar(-4, -16, 0); bar(-12, -12, 14);
    c.fillStyle = '#fff'; for (const [x, y, s] of [[70, 26, 5], [28, 40, 3]]){ c.beginPath(); c.moveTo(x, y - s * 2); c.lineTo(x + s * 0.5, y - s * 0.5); c.lineTo(x + s * 2, y); c.lineTo(x + s * 0.5, y + s * 0.5); c.lineTo(x, y + s * 2); c.lineTo(x - s * 0.5, y + s * 0.5); c.lineTo(x - s * 2, y); c.lineTo(x - s * 0.5, y - s * 0.5); c.closePath(); c.fill(); } };
  D.gold = () => { shadow(48, 78, 28); c.beginPath(); const pts = [[22, 66], [26, 48], [40, 36], [58, 34], [72, 46], [76, 62], [64, 76], [40, 78]]; c.moveTo(...pts[0]); for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i + 1) % pts.length]; c.quadraticCurveTo(a[0] + (b[0] - a[0]) * 0.2 + 3, a[1] + (b[1] - a[1]) * 0.2 - 3, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath();
    c.fillStyle = grad(24, 36, 74, 78, ['#fff0a0', '#f0c040', '#c08a20', '#8a5a10']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ell(38, 50, 8, 5, 'rgba(255,255,230,.8)', 0, -0.4); ell(58, 64, 6, 3, 'rgba(120,70,10,.5)', 0); ell(52, 46, 3, 2, 'rgba(255,255,255,.9)', 0); ell(66, 52, 4, 3, 'rgba(255,240,180,.7)', 0); };
  D.gem = () => { shadow(48, 80, 28); const cr = (x, h, w, col) => { const tip = [x, 82 - h - w * 0.8]; poly([[x - w, 82], [x - w, 82 - h], tip, [x + w, 82 - h], [x + w, 82]], grad(x - w, 0, x + w, 0, [sh(col, 1.3), col, sh(col, 0.6)]), 3); poly([[x - w, 82 - h], tip, [x, 82 - h + 4]], sh(col, 1.45), 0); ln([x, 82 - h + 4], [x, 80], sh(col, 0.75), 1.5); ln([x - w * 0.5, 80 - h * 0.2], [x - w * 0.5, 82 - h * 0.85], 'rgba(255,255,255,.6)', 2); };
    cr(34, 22, 9, '#4ab8d0'); cr(62, 26, 10, '#3aa0c0'); cr(48, 40, 12, '#5ad0e0'); ell(48, 82, 26, 6, '#8a8070', 3); };
  D.cutgem = () => { shadow(48, 84, 24); const col = '#5ad0e0'; const t = [[26, 40], [36, 28], [60, 28], [70, 40]]; const b = [48, 84];
    poly([t[0], t[3], b], grad(26, 40, 70, 84, ['#9af0ff', col, '#2a8aa8']), 3); poly([t[0], t[1], t[2], t[3]], grad(30, 28, 66, 40, ['#d8fcff', '#8ae8f6', col]), 3);
    ln([36, 28], [42, 40], '#3aa0c0', 1.5); ln([60, 28], [54, 40], '#3aa0c0', 1.5); ln([48, 28], [48, 40], '#3aa0c0', 1.5); ln([26, 40], [70, 40], OLc, 2.5); for (const x of [36, 48, 60]) ln([x, 40], b, 'rgba(30,110,140,.7)', 1.5);
    poly([[38, 30], [46, 30], [44, 38], [36, 38]], 'rgba(255,255,255,.85)', 0); c.fillStyle = '#fff'; const sp = (x, y, s) => { c.beginPath(); c.moveTo(x, y - s * 2); c.lineTo(x + s * 0.5, y - s * 0.5); c.lineTo(x + s * 2, y); c.lineTo(x + s * 0.5, y + s * 0.5); c.lineTo(x, y + s * 2); c.lineTo(x - s * 0.5, y + s * 0.5); c.lineTo(x - s * 2, y); c.lineTo(x - s * 0.5, y - s * 0.5); c.closePath(); c.fill(); }; sp(70, 24, 5); sp(24, 56, 3); };
  const rock = (col, hi, lo, veins) => { shadow(48, 80, 30); const pts = [[20, 68], [24, 46], [40, 32], [62, 30], [76, 46], [78, 66], [62, 80], [34, 80]]; poly(pts, col, 3);
    poly([[24, 46], [40, 32], [62, 30], [56, 50], [34, 54]], hi, 0); poly([[56, 50], [62, 30], [76, 46], [78, 66], [62, 80]], lo, 0); poly([[20, 68], [24, 46], [34, 54], [34, 80]], sh(col, 0.92), 0);
    ln([34, 54], [56, 50], sh(col, 0.6), 2); ln([56, 50], [62, 80], sh(col, 0.6), 2); ln([34, 54], [34, 80], sh(col, 0.65), 2); if (veins) veins(); pth(pts); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke(); };
  D.stone = () => { rock('#9a9282', '#bab2a0', '#7a7262'); ell(44, 42, 5, 3, 'rgba(255,255,255,.35)', 0); };
  D.jade = () => { rock('#3f8a62', '#6ac48e', '#2a6a48', () => { ln([30, 60], [50, 66], 'rgba(220,255,235,.45)', 2); ln([60, 40], [70, 56], 'rgba(220,255,235,.4)', 2); }); ell(42, 42, 6, 3, 'rgba(230,255,240,.7)', 0); };
  D.marble = () => { CX = 46; CY = 64; shadow(48, 80, 32); const b = box(-18, -14, 0, 32, 30, 26, '#f6f2ea', '#e2dcd2', '#c8c0b2'); const v = (pts) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.strokeStyle = 'rgba(110,125,150,.65)'; c.lineWidth = 1.6; c.stroke(); };
    v([[b.L[0][0] + 4, b.L[0][1] - 8], [b.L[0][0] + 14, b.L[0][1] - 16], [b.L[1][0] - 6, b.L[1][1] - 12]]); v([[b.R[0][0] + 4, b.R[0][1] - 18], [b.R[1][0] - 4, b.R[1][1] - 8]]); v([[b.t[0][0] + 8, b.t[0][1] + 6], [b.t[2][0] - 10, b.t[2][1] - 4]]); };
  D.slab = () => { CX = 46; CY = 62; shadow(48, 78, 34); box(-22, -16, 0, 40, 34, 8, '#f6f2ea', '#e2dcd2', '#c8c0b2'); const b = box(-18, -14, 8, 36, 30, 7, '#fbf8f2', '#e8e2d8', '#d0c8ba'); c.beginPath(); c.moveTo(b.t[0][0] + 8, b.t[0][1] + 4); c.quadraticCurveTo(b.t[1][0] - 10, b.t[1][1] + 10, b.t[2][0] - 8, b.t[2][1] - 4); c.strokeStyle = 'rgba(110,125,150,.6)'; c.lineWidth = 1.6; c.stroke(); ln([b.t[3][0] + 6, b.t[3][1] - 2], [b.t[3][0] + 16, b.t[3][1] - 8], 'rgba(255,255,255,.9)', 2.5); };
  D.block = () => { CX = 48; CY = 64; shadow(48, 80, 32); const b = box(-16, -16, 0, 30, 30, 30, '#d8ccb0', '#c0b294', '#9a8c70'); for (const m of [b.L, b.R]){ for (let k = 0; k < 4; k++){ const u = 0.2 + k * 0.2; const a = [m[0][0] + (m[1][0] - m[0][0]) * u, m[0][1] + (m[1][1] - m[0][1]) * u - 6]; ln(a, [a[0] + 2, a[1] - 16], 'rgba(80,60,40,.35)', 1.4); } } ln([b.t[0][0] + 6, b.t[0][1] + 2], [b.t[1][0] - 6, b.t[1][1] + 2], 'rgba(255,255,255,.5)', 2); };
  D.jadeP = () => { shadow(48, 80, 26); ell(48, 62, 26, 18, grad(22, 44, 74, 80, ['#2f8a5c', '#1f6e4c']), 3); ell(48, 56, 26, 18, grad(22, 38, 74, 74, ['#9af0c0', '#3fae74', '#1f7a50']), 3); ell(40, 49, 9, 5, 'rgba(240,255,245,.85)', 0, -0.3); ell(57, 62, 5, 2.5, 'rgba(240,255,245,.4)', 0, -0.3); };
  D.logs = () => { shadow(48, 82, 34); const log = (x, y, r = 12, len = 40) => { c.beginPath(); c.moveTo(x, y - r); c.lineTo(x - len * 0.87, y - r + len * 0.5); c.ellipse(x - len * 0.87, y + len * 0.5, r * 0.75, r, 0, -Math.PI / 2, Math.PI / 2, true); c.lineTo(x, y + r); c.closePath(); c.fillStyle = grad(0, y - r, 0, y + r, ['#a87a48', '#7a5232', '#5a3a22']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
      ell(x, y, r * 0.75, r, '#e0b880', 3); ell(x, y, r * 0.45, r * 0.6, null, 0); c.strokeStyle = '#a87a48'; c.lineWidth = 1.5; c.stroke(); ell(x, y, r * 0.15, r * 0.2, '#a87a48', 0); };
    log(58, 64); log(76, 55); log(66, 44); };
  D.beams = () => { CX = 50; CY = 62; shadow(48, 80, 34); const bm = (x, y, z) => { const b = box(x, y, z, 42, 11, 11, '#d8a868', '#c08a52', '#e0b880', 2.6); ln([b.L[0][0] + 6, b.L[0][1] - 5], [b.L[1][0] - 6, b.L[1][1] - 6], 'rgba(90,50,20,.35)', 1.3); };
    bm(-24, 2, 0); bm(-24, -10, 0); bm(-24, -4, 11); };
  D.wood = () => { shadow(48, 82, 30); const piece = (x, y, s, rot) => { c.save(); c.translate(x, y); c.rotate(rot); poly([[-22 * s, 8 * s], [16 * s, -12 * s], [22 * s, -2 * s], [-14 * s, 18 * s]], '#9a6a3c', 2.6); poly([[16 * s, -12 * s], [22 * s, -2 * s], [28 * s, -14 * s]], '#e0b880', 2.6); c.restore(); };
    piece(42, 70, 1, 0); piece(52, 62, 1, 0.1); piece(40, 58, 0.95, -0.05); piece(54, 74, 0.9, 0.05);
    c.beginPath(); c.ellipse(46, 66, 16, 22, -0.5, 0.2, 2.6); c.strokeStyle = '#c8a050'; c.lineWidth = 3; c.stroke(); };
  D.veg = () => { shadow(48, 82, 30); const pot = (x, y, rx, ry, rot) => { ell(x, y, rx, ry, grad(x - rx, y - ry, x + rx, y + ry, ['#e8c088', '#c89a5a', '#9a6a3a']), 3, rot); for (const [dx, dy] of [[-rx * 0.3, -ry * 0.2], [rx * 0.35, ry * 0.15], [0, ry * 0.45]]) ell(x + dx, y + dy, 1.8, 1.4, '#7a5030', 0); ell(x - rx * 0.35, y - ry * 0.45, rx * 0.25, ry * 0.18, 'rgba(255,240,210,.6)', 0, rot); };
    pot(36, 70, 16, 12, -0.3); pot(60, 72, 14, 11, 0.4); pot(48, 56, 15, 11, 0.1);
    c.save(); c.translate(66, 44); poly([[0, 0], [10, 22], [-6, 24]], '#e8742a', 2.6); for (const a of [-0.6, 0, 0.5]){ c.save(); c.rotate(a); ell(0, -10, 4, 10, '#5aa84a', 2); c.restore(); } c.restore(); };
  D.grain = () => { shadow(48, 84, 22); for (let k = -3; k <= 3; k++){ const a = k * 0.13; const tip = [48 + Math.sin(a) * 40, 70 - Math.cos(a) * 46]; ln([48, 82], tip, '#a8822e', 3.2); ln([48, 82], tip, '#d8b860', 1.6);
      for (let j = 0; j < 4; j++){ const t = 0.7 + j * 0.08; const p = [48 + (tip[0] - 48) * t, 82 + (tip[1] - 82) * t]; ell(p[0] - 3, p[1], 2.6, 4.5, '#e8c860', 1.2, a - 0.5); ell(p[0] + 3, p[1], 2.6, 4.5, '#e8c860', 1.2, a + 0.5); } }
    c.fillStyle = '#c8955a'; c.fillRect(38, 64, 20, 6); c.lineWidth = 2.5; c.strokeStyle = OLc; c.strokeRect(38, 64, 20, 6); };
  D.eggs = () => { shadow(48, 82, 32); c.beginPath(); c.ellipse(48, 72, 32, 12, 0, 0, Math.PI); c.lineTo(16, 66); c.ellipse(48, 66, 32, 11, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = '#c8a050'; c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke(); for (let k = 0; k < 10; k++){ const a = k / 10 * Math.PI; ln([48 + Math.cos(a) * 30, 66 + Math.sin(a) * 9], [48 + Math.cos(a + 0.3) * 32, 74 + Math.sin(a + 0.3) * 8], '#8a6a2a', 1.5); }
    const egg = (x, y, rot) => { c.save(); c.translate(x, y); c.rotate(rot); c.beginPath(); c.moveTo(0, -18); c.bezierCurveTo(13, -18, 14, 12, 0, 13); c.bezierCurveTo(-14, 12, -13, -18, 0, -18); c.fillStyle = grad(-12, -18, 12, 13, ['#fff8ee', '#f2e2c8', '#d8c09a']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke(); ell(-4, -8, 3.5, 6, 'rgba(255,255,255,.9)', 0); c.restore(); };
    egg(38, 58, -0.25); egg(58, 58, 0.2); egg(48, 54, 0); ell(48, 66, 30, 9, null, 0); };
  D.honey = () => { shadow(48, 84, 24); c.beginPath(); c.moveTo(28, 40); c.lineTo(26, 76); c.quadraticCurveTo(48, 88, 70, 76); c.lineTo(68, 40); c.closePath(); c.fillStyle = 'rgba(210,235,240,.55)'; c.fill();
    c.save(); c.clip(); c.fillStyle = grad(26, 50, 70, 84, ['#ffcf4a', '#e89a1a', '#b86a0a']); c.fillRect(20, 48, 60, 40); c.restore(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ln([32, 48], [32, 72], 'rgba(255,255,255,.7)', 3); ell(48, 40, 21, 6, '#f2e2c8', 3); poly([[26, 34], [70, 34], [74, 44], [22, 44]], '#c84a3a', 3); for (const x of [32, 42, 52, 62]) ell(x, 39, 2.5, 2, '#f2e2c8', 0); ln([22, 44], [74, 44], OLc, 2);
    c.save(); c.translate(72, 56); c.rotate(0.5); c.fillStyle = '#c8955a'; c.fillRect(-2, -26, 4, 26); c.strokeStyle = OLc; c.lineWidth = 2; c.strokeRect(-2, -26, 4, 26); ell(0, 4, 6, 7, '#c8955a', 2.4); c.restore(); };

  // вироби та їжа
  D.vase = () => { shadow(48, 84, 22); c.beginPath(); c.moveTo(40, 22); c.lineTo(56, 22); c.lineTo(54, 30); c.bezierCurveTo(74, 40, 72, 70, 58, 80); c.lineTo(38, 80); c.bezierCurveTo(24, 70, 22, 40, 42, 30); c.closePath(); c.fillStyle = grad(26, 0, 70, 0, ['#d8ccb0', '#b4a68a', '#7a6e58']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ell(48, 22, 9, 3, '#5a4e3e', 2.5); ln([32, 50], [64, 50], '#8a7a5a', 2); ln([34, 60], [62, 60], '#8a7a5a', 2); for (let k = 0; k < 5; k++) ell(36 + k * 6, 55, 1.6, 1.6, '#6a5a42', 0); ln([34, 40], [36, 66], 'rgba(255,255,255,.45)', 3);
    for (const d of [-1, 1]){ c.beginPath(); c.moveTo(48 + d * 7, 30); c.quadraticCurveTo(48 + d * 22, 28, 48 + d * 18, 44); c.lineWidth = 4.5; c.strokeStyle = OLc; c.stroke(); c.lineWidth = 2; c.strokeStyle = '#b4a68a'; c.stroke(); } };
  const table = (top, topL, topR, leg, gold) => { CX = 48; CY = 56; shadow(48, 82, 34); for (const [x, y] of [[-16, -14], [-16, 12], [14, -14], [14, 12]]) box(x, y, 0, 5, 5, 22, leg, sh(leg, 0.8), sh(leg, 0.65), 2.4); const t = box(-20, -18, 22, 40, 36, 6, top, topL, topR, 3); if (gold){ ln(t.L[3], t.L[2], '#f3c84a', 2.5); ln(t.R[3], t.R[2], '#f3c84a', 2.5); } return t; };
  D.mtable = () => { const t = table('#fbf8f2', '#e2dcd2', '#c8c0b2', '#e8e2d8'); c.beginPath(); c.moveTo(t.t[0][0] + 10, t.t[0][1] + 4); c.quadraticCurveTo(t.t[1][0] - 8, t.t[1][1] + 12, t.t[2][0] - 14, t.t[2][1] - 2); c.strokeStyle = 'rgba(110,125,150,.6)'; c.lineWidth = 1.5; c.stroke(); };
  D.jtable = () => { const t = table('#5ac48a', '#3fae74', '#2a7a52', '#d9b048', true); ln([t.t[3][0] + 8, t.t[3][1] - 3], [t.t[3][0] + 22, t.t[3][1] - 10], 'rgba(230,255,240,.7)', 2.5); };
  D.bowl = () => { shadow(48, 80, 28); c.beginPath(); c.moveTo(20, 50); c.bezierCurveTo(22, 80, 74, 80, 76, 50); c.closePath(); c.fillStyle = grad(20, 50, 76, 80, ['#7ae0a8', '#3fae74', '#1f6e4c']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ell(48, 50, 28, 9, '#2a7a52', 3); ell(48, 52, 22, 6, '#1f6e4c', 0); ell(48, 78, 10, 3, '#2a7a52', 2.4); ln([28, 56], [34, 68], 'rgba(230,255,240,.75)', 3); ln([30, 50], [66, 50], '#d9b048', 0); };
  const chain = (pend) => { shadow(48, 86, 18); c.beginPath(); c.ellipse(48, 40, 26, 24, 0, 0.15, Math.PI - 0.15); c.lineWidth = 6; c.strokeStyle = OLc; c.stroke(); c.lineWidth = 3.5; c.strokeStyle = '#f3c84a'; c.stroke(); for (let k = 0; k <= 10; k++){ const a = 0.15 + k / 10 * (Math.PI - 0.3); ell(48 + Math.cos(a) * 26, 40 + Math.sin(a) * 24, 2.6, 2.6, k % 2 ? '#fff0a8' : '#d9a030', 1.2); } ln([48, 64], [48, 68], OLc, 2.5); pend(); };
  D.necklace = () => chain(() => { ell(48, 76, 9, 9, grad(40, 68, 56, 84, ['#fff0a8', '#f3c84a', '#b07a20']), 3); ell(45, 73, 3, 2, 'rgba(255,255,255,.9)', 0); });
  D.gemneck = () => chain(() => { poly([[38, 70], [44, 66], [52, 66], [58, 70], [48, 86]], grad(38, 66, 58, 86, ['#c0f4ff', '#5ad0e0', '#2a8aa8']), 3); ln([38, 70], [58, 70], OLc, 2); poly([[44, 67], [48, 67], [46, 70]], 'rgba(255,255,255,.9)', 0); });
  D.stew = () => { shadow(48, 82, 30); for (let k = 0; k < 3; k++){ c.beginPath(); c.moveTo(38 + k * 10, 36); c.bezierCurveTo(32 + k * 10, 28, 46 + k * 10, 22, 38 + k * 10, 12); c.strokeStyle = 'rgba(240,235,225,.75)'; c.lineWidth = 3; c.stroke(); }
    c.beginPath(); c.moveTo(18, 50); c.bezierCurveTo(20, 82, 76, 82, 78, 50); c.closePath(); c.fillStyle = grad(18, 50, 78, 80, ['#d07a4a', '#a8542e', '#7a3a1e']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ell(48, 50, 30, 10, '#7a3a1e', 3); ell(48, 51, 25, 7, '#d8a04a', 0); for (const [x, y, col] of [[40, 50, '#f3d07a'], [52, 52, '#e8742a'], [58, 49, '#6ab04a'], [46, 53, '#f3d07a']]) ell(x, y, 3.5, 2.2, col, 1); ln([26, 58], [32, 70], 'rgba(255,220,190,.5)', 3); };
  // ---- v2: перероблені слабкі іконки ----
  const spark = (x, y, s) => { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x, y - s * 2); c.lineTo(x + s * 0.5, y - s * 0.5); c.lineTo(x + s * 2, y); c.lineTo(x + s * 0.5, y + s * 0.5); c.lineTo(x, y + s * 2); c.lineTo(x - s * 0.5, y + s * 0.5); c.lineTo(x - s * 2, y); c.lineTo(x - s * 0.5, y - s * 0.5); c.closePath(); c.fill(); };
  const lump = (pts, fill) => { c.beginPath(); c.moveTo((pts[0][0] + pts[pts.length - 1][0]) / 2, (pts[0][1] + pts[pts.length - 1][1]) / 2); for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i + 1) % pts.length]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.lineJoin = 'round'; c.stroke(); };
  D.gold = () => { shadow(48, 80, 30); lump([[18, 70], [20, 50], [34, 38], [44, 44], [54, 30], [70, 36], [80, 56], [74, 76], [52, 82], [34, 80]], grad(20, 30, 76, 82, ['#fff2a8', '#f3c84a', '#c8901e', '#7a5010']));
    lump([[30, 58], [36, 50], [46, 52], [44, 62], [36, 64]], 'rgba(255,240,170,.55)'); c.save(); c.globalCompositeOperation = 'source-atop'; c.restore();
    ell(54, 40, 7, 4, 'rgba(255,255,235,.9)', 0, -0.5); ell(36, 46, 4, 2.5, 'rgba(255,255,235,.75)', 0, -0.6); ell(62, 66, 9, 5, 'rgba(110,60,10,.45)', 0, 0.3); ell(44, 72, 5, 3, 'rgba(110,60,10,.35)', 0);
    for (const [x, y] of [[50, 58], [66, 50], [40, 66]]) ell(x, y, 1.6, 1.2, 'rgba(110,60,10,.6)', 0); spark(70, 30, 4); };
  D.gem = () => { shadow(48, 82, 32); lump([[16, 78], [20, 64], [34, 58], [62, 56], [80, 66], [78, 80], [48, 86]], grad(16, 56, 80, 86, ['#a39a8c', '#7a7262', '#5a5246']));
    const cr = (x, base, h, w, col, tilt = 0) => { const tx = x + tilt, tip = [tx, base - h - w * 0.9]; poly([[x - w, base], [x - w + tilt * 0.6, base - h], tip, [x + w + tilt * 0.6, base - h], [x + w, base]], grad(x - w, 0, x + w, 0, [sh(col, 1.35), col, sh(col, 0.55)]), 3); poly([[x - w + tilt * 0.6, base - h], tip, [x + tilt * 0.6, base - h + 5]], sh(col, 1.55), 0); ln([x + tilt * 0.6, base - h + 5], [x, base - 1], sh(col, 0.7), 1.5); ln([x - w * 0.55, base - 3], [x - w * 0.55 + tilt * 0.5, base - h + 2], 'rgba(255,255,255,.65)', 2); };
    cr(30, 70, 14, 8, '#4ab8d0', -6); cr(66, 70, 18, 9, '#3aa0c0', 6); cr(48, 66, 30, 12, '#5ad0e0'); ell(26, 76, 3, 2, 'rgba(255,255,255,.3)', 0); spark(70, 26, 4); spark(26, 40, 2.5); };
  D.jadeP = () => { shadow(48, 80, 30); const ring = (y, rx, ry, col, lw = 3) => ell(48, y, rx, ry, col, lw);
    c.beginPath(); c.ellipse(48, 62, 30, 15, 0, 0, Math.PI); c.lineTo(18, 54); c.ellipse(48, 54, 30, 15, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = grad(18, 0, 78, 0, ['#2f8a5c', '#1f6e4c', '#165238']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ring(54, 30, 15, grad(18, 40, 78, 70, ['#b8f8d4', '#5ac48a', '#2a8a5c']));
    c.beginPath(); c.ellipse(48, 54, 10, 5, 0, 0, 6.283); c.fillStyle = '#123a28'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = OLc; c.stroke(); c.beginPath(); c.ellipse(48, 57, 10, 3, 0, 0, Math.PI); c.fillStyle = '#2a7a52'; c.fill();
    c.beginPath(); c.ellipse(48, 54, 21, 10.5, 0, 0, 6.283); c.strokeStyle = 'rgba(20,80,50,.45)'; c.lineWidth = 1.5; c.stroke();
    ell(34, 48, 8, 3.5, 'rgba(255,255,255,.85)', 0, -0.35); ell(62, 60, 5, 2, 'rgba(230,255,240,.45)', 0, -0.35);
    c.beginPath(); c.moveTo(48, 39); c.lineTo(48, 26); c.strokeStyle = '#a83a2a'; c.lineWidth = 3; c.stroke(); ell(48, 25, 4, 3, '#c84a3a', 2); spark(72, 34, 3.5); };
  D.wood = () => { shadow(48, 84, 30);
    // полум'я позаду — щоб дрова відрізнялись від колод
    c.beginPath(); c.moveTo(30, 60); c.bezierCurveTo(22, 40, 40, 34, 36, 16); c.bezierCurveTo(48, 28, 52, 22, 54, 12); c.bezierCurveTo(66, 30, 74, 38, 66, 60); c.closePath(); c.fillStyle = grad(0, 12, 0, 60, ['#ffe08a', '#ff9a2a', '#e8542a']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    c.beginPath(); c.moveTo(40, 58); c.bezierCurveTo(36, 46, 46, 42, 46, 30); c.bezierCurveTo(54, 40, 60, 46, 56, 58); c.closePath(); c.fillStyle = '#fff2b0'; c.fill();
    const split = (x, y, w, h) => { poly([[x - w, y], [x, y - h], [x + w, y], [x + w * 0.4, y + h * 0.5], [x - w * 0.6, y + h * 0.4]], '#e0b880', 2.6); ln([x - w * 0.3, y - h * 0.1], [x + w * 0.4, y + h * 0.1], '#b8884a', 1.2); ell(x - w * 0.1, y + h * 0.05, 1.5, 1.2, '#a87a48', 0); };
    // бічні грані поліньєв (кора) йдуть ліворуч-вниз
    for (const [x, y] of [[40, 74], [58, 74], [49, 62], [31, 64], [67, 63]]){ poly([[x - 9, y], [x - 26, y + 9], [x - 26 + 5, y + 16], [x - 9 + 5, y + 8]], '#7a5232', 2.4); }
    for (const [x, y] of [[40, 74], [58, 74], [49, 62], [31, 64], [67, 63]]) split(x, y, 10, 9);
    c.beginPath(); c.moveTo(20, 70); c.quadraticCurveTo(48, 90, 78, 70); c.strokeStyle = OLc; c.lineWidth = 5; c.stroke(); c.strokeStyle = '#c8a050'; c.lineWidth = 2.6; c.stroke(); };
  D.stone = () => { shadow(48, 80, 32); lump([[16, 72], [18, 54], [30, 40], [50, 34], [70, 40], [80, 58], [76, 76], [54, 84], [30, 82]], grad(18, 34, 78, 84, ['#c8c0b0', '#9a9282', '#6a6254']));
    poly([[30, 44], [50, 36], [64, 42], [52, 52], [34, 54]], 'rgba(255,255,255,.22)', 0); ln([52, 52], [60, 76], 'rgba(40,30,20,.5)', 2); ln([52, 52], [34, 54], 'rgba(40,30,20,.35)', 2); ln([60, 64], [70, 60], 'rgba(40,30,20,.4)', 1.5);
    ell(26, 70, 6, 3, '#8a9a4a', 0); ell(30, 72, 4, 2, '#6a7a3a', 0); ell(42, 42, 5, 2.5, 'rgba(255,255,255,.45)', 0, -0.3); };
  D.jade = () => { shadow(48, 80, 32); lump([[16, 72], [20, 52], [34, 38], [56, 34], [74, 42], [80, 62], [70, 80], [44, 84], [26, 82]], grad(18, 34, 78, 84, ['#9a9282', '#7a7262', '#5a5246']));
    // зелена жила відкривається в зламі
    poly([[30, 50], [46, 40], [64, 44], [70, 60], [56, 72], [36, 70]], grad(30, 40, 70, 72, ['#b8f8d4', '#4ab884', '#1f6e4c']), 3); poly([[30, 50], [46, 40], [64, 44], [50, 54]], 'rgba(240,255,245,.45)', 0); ln([50, 54], [56, 72], 'rgba(20,80,50,.55)', 1.6); ln([50, 54], [70, 60], 'rgba(20,80,50,.4)', 1.4);
    ell(42, 46, 5, 2.5, 'rgba(255,255,255,.85)', 0, -0.4); spark(70, 30, 3.5); };
  D.block = () => { CX = 48; CY = 64; shadow(48, 80, 32); const b = box(-16, -16, 0, 30, 30, 30, '#e0d4b8', '#c4b698', '#9a8c70');
    const bev = (m, col) => { const [a, bb, cc, d] = m; const inset = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; const i0 = inset(a, cc, 0.08), i1 = inset(bb, d, 0.08), i2 = inset(cc, a, 0.08), i3 = inset(d, bb, 0.08); pth([i0, i1, i2, i3]); c.strokeStyle = col; c.lineWidth = 1.4; c.stroke(); };
    bev(b.L, 'rgba(255,255,255,.35)'); bev(b.R, 'rgba(255,255,255,.2)'); bev(b.t, 'rgba(255,255,255,.55)');
    for (const m of [b.L, b.R]) for (let k = 0; k < 5; k++){ const u = 0.18 + k * 0.16; const a = [m[0][0] + (m[1][0] - m[0][0]) * u, m[0][1] + (m[1][1] - m[0][1]) * u - 5]; ln(a, [a[0] + 1.5, a[1] - 18], 'rgba(80,60,40,.3)', 1.3); }
    // шматочки й долото поруч
    poly([[70, 78], [78, 74], [82, 80], [74, 84]], '#d0c4a8', 2); poly([[18, 80], [24, 77], [26, 82]], '#c4b698', 2); c.save(); c.translate(76, 52); c.rotate(0.6); c.fillStyle = '#8a8e96'; c.fillRect(-2, -4, 4, 14); c.strokeStyle = OLc; c.lineWidth = 2; c.strokeRect(-2, -4, 4, 14); c.fillStyle = '#7a5232'; c.fillRect(-3, -18, 6, 14); c.strokeRect(-3, -18, 6, 14); c.restore(); };
  D.coins = () => { shadow(48, 82, 32); const coin = (x, y, r = 22, th = 7) => { c.beginPath(); c.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI); c.lineTo(x - r, y - th); c.ellipse(x, y - th, r, r * 0.45, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = grad(x - r, 0, x + r, 0, ['#f6d878', '#c8922e', '#9a6a1a']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
      for (let k = -4; k <= 4; k++){ const u = k / 4.6; ln([x + r * u, y + r * 0.45 * Math.sqrt(1 - u * u)], [x + r * u, y - th + r * 0.45 * Math.sqrt(1 - u * u)], 'rgba(120,80,20,.45)', 1); }
      ell(x, y - th, r, r * 0.45, grad(x - r, y - th - 10, x + r, y - th + 10, ['#fff0a8', '#f3c84a', '#d9a030']), 3); ell(x, y - th, r * 0.62, r * 0.27, null, 0); c.strokeStyle = '#b07a20'; c.lineWidth = 2; c.stroke(); poly([[x - 4, y - th - 2], [x, y - th - 6], [x + 4, y - th - 2], [x, y - th + 2]], '#d9a030', 1.2); ell(x - r * 0.4, y - th - r * 0.13, r * 0.2, r * 0.07, 'rgba(255,255,255,.85)', 0); };
    // монета на ребрі, сперта на стос
    c.save(); c.translate(64, 52); c.rotate(0.22); ell(-2, 0, 10, 21, grad(-10, 0, 10, 0, ['#9a6a1a', '#c8922e']), 3); ell(2, 0, 10, 21, grad(-8, -21, 12, 21, ['#fff0a8', '#f3c84a', '#c8922e']), 3); ell(2, 0, 6, 13, null, 0); c.strokeStyle = '#b07a20'; c.lineWidth = 2; c.stroke(); ell(-1, -9, 2, 5, 'rgba(255,255,255,.85)', 0); c.restore();
    coin(38, 80); coin(38, 72); coin(38, 64); coin(62, 80, 17, 6); spark(22, 36, 3); };
  // ---- v3: прикраси на підставці, мед у глечику, мішок зерна ----
  const bust = () => { shadow(48, 86, 28); // оксамитова підставка-бюст
    poly([[30, 86], [34, 76], [62, 76], [66, 86]], grad(30, 76, 66, 86, ['#8a5a32', '#5a3a1e']), 3);
    c.beginPath(); c.moveTo(24, 78); c.quadraticCurveTo(22, 52, 36, 46); c.lineTo(40, 22); c.quadraticCurveTo(48, 16, 56, 22); c.lineTo(60, 46); c.quadraticCurveTo(74, 52, 72, 78); c.closePath();
    c.fillStyle = grad(24, 20, 72, 80, ['#7a2a4a', '#5a1a36', '#3a0e22']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ell(40, 32, 3, 8, 'rgba(255,200,230,.25)', 0, 0.1); ell(32, 60, 4, 10, 'rgba(255,200,230,.18)', 0, 0.4); };
  const bead = (x, y, r) => { ell(x, y, r, r, grad(x - r, y - r, x + r, y + r, ['#fff4b0', '#f3c84a', '#a0701a']), 1.6); ell(x - r * 0.35, y - r * 0.35, r * 0.35, r * 0.28, 'rgba(255,255,255,.9)', 0); };
  const chain2 = () => { for (let k = 0; k <= 16; k++){ const t = k / 16, a = Math.PI * (0.08 + 0.84 * t); const x = 48 - Math.cos(a) * 18, y = 40 + Math.sin(a) * 22; bead(x, y, 2.8); } };
  D.necklace = () => { bust(); chain2(); ell(48, 70, 9, 9, grad(40, 62, 56, 78, ['#fff4b0', '#f3c84a', '#a0701a']), 3); ell(48, 70, 5, 5, null, 0); c.strokeStyle = '#b07a20'; c.lineWidth = 1.6; c.stroke(); ell(45, 67, 3, 2, 'rgba(255,255,255,.9)', 0); spark(70, 28, 3.5); };
  D.gemneck = () => { bust(); chain2(); poly([[40, 64], [44, 60], [52, 60], [56, 64], [48, 80]], grad(40, 60, 56, 80, ['#d0f8ff', '#5ad0e0', '#1a7a98']), 3); poly([[40, 64], [44, 60], [52, 60], [56, 64]], '#b8f0ff', 1.4); ln([44, 64], [48, 80], 'rgba(20,90,120,.5)', 1.2); ln([52, 64], [48, 80], 'rgba(20,90,120,.5)', 1.2); ell(44, 62, 2, 1.2, '#fff', 0); spark(68, 26, 4); spark(30, 64, 2.5); };
  D.honey = () => { shadow(48, 86, 26);
    c.beginPath(); c.moveTo(34, 38); c.quadraticCurveTo(18, 50, 22, 70); c.quadraticCurveTo(28, 86, 48, 86); c.quadraticCurveTo(68, 86, 74, 70); c.quadraticCurveTo(78, 50, 62, 38); c.closePath();
    c.fillStyle = grad(22, 0, 74, 0, ['#e09a5a', '#b86a34', '#7a4220']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ell(30, 58, 4, 12, 'rgba(255,220,180,.35)', 0, 0.2); ln([24, 64], [72, 64], 'rgba(90,40,10,.4)', 2);
    // горло й мед, що стікає
    ell(48, 38, 15, 6, '#7a4220', 3); ell(48, 37, 12, 4.5, grad(36, 33, 60, 41, ['#ffe08a', '#f0a020']), 0);
    c.beginPath(); c.moveTo(36, 38); c.quadraticCurveTo(34, 50, 37, 52); c.quadraticCurveTo(40, 52, 40, 42); c.lineTo(52, 42); c.quadraticCurveTo(54, 48, 57, 47); c.quadraticCurveTo(60, 46, 60, 39); c.closePath(); c.fillStyle = '#f5b42a'; c.fill(); c.lineWidth = 2; c.strokeStyle = OLc; c.stroke(); ell(37, 47, 1.2, 2.5, 'rgba(255,255,255,.8)', 0);
    // ложка-мішалка і стільник
    ln([58, 34], [74, 14], OLc, 6); ln([58, 34], [74, 14], '#a87a48', 3.5); ell(75, 13, 5, 4, '#c08a50', 2.5);
    const hex = (x, y, r) => { const pts = []; for (let i = 0; i < 6; i++){ const a = Math.PI / 3 * i + Math.PI / 6; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]); } poly(pts, '#f7c23a', 1.6); ell(x, y, r * 0.45, r * 0.45, '#e09a1a', 0); };
    hex(74, 74, 6); hex(84, 80, 6); hex(70, 84, 6); };
  D.grain = () => { shadow(48, 86, 28);
    // колоски стирчать з мішка (позаду)
    for (let k = -3; k <= 3; k++){ const a = k * 0.16, bx = 48 + k * 3, tip = [bx + Math.sin(a) * 30, 40 - Math.cos(a) * 30]; ln([bx, 44], tip, '#a8822e', 2.4); for (let j = 0; j < 4; j++){ const u = 0.62 + j * 0.11, x = bx + (tip[0] - bx) * u, y = 44 + (tip[1] - 44) * u; ell(x - 2, y, 2, 3.4, '#f0cc5a', 1.2, a - 0.5); ell(x + 2, y, 2, 3.4, '#e0b444', 1.2, a + 0.5); } }
    // мішок
    c.beginPath(); c.moveTo(32, 44); c.quadraticCurveTo(18, 60, 22, 76); c.quadraticCurveTo(26, 88, 48, 88); c.quadraticCurveTo(70, 88, 74, 76); c.quadraticCurveTo(78, 60, 64, 44); c.closePath();
    c.fillStyle = grad(22, 44, 74, 88, ['#e8d4a4', '#c8ac74', '#8a7046']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    ell(48, 45, 17, 5, '#f0cc5a', 2.5); for (let i = 0; i < 9; i++) ell(36 + i * 3, 44 + (i % 2) * 2, 1.6, 1.1, '#c89a30', 0);
    c.beginPath(); c.moveTo(30, 52); c.quadraticCurveTo(48, 58, 66, 52); c.strokeStyle = OLc; c.lineWidth = 4.5; c.stroke(); c.strokeStyle = '#8a5a32'; c.lineWidth = 2.4; c.stroke();
    ln([34, 64], [36, 80], 'rgba(90,60,30,.35)', 1.5); ln([60, 62], [58, 80], 'rgba(90,60,30,.35)', 1.5); ell(32, 66, 3, 8, 'rgba(255,250,230,.35)', 0, 0.2);
    // розсип зерна
    for (const [x, y] of [[74, 86], [78, 82], [70, 88], [20, 84]]) ell(x, y, 2, 1.3, '#f0cc5a', 1); };
  // ---- v4: акуратні злиток, бруси, яйця, багаття (строгий порядок малювання, без накладань) ----
  D.ingot = () => { CX = 48; CY = 58; shadow(48, 82, 34);
    const bar = (x, y, z) => { const w = 34, d = 15, h = 11, i = 4;
      const A = P(x, y, z), B = P(x + w, y, z), C = P(x + w, y + d, z), Dd = P(x, y + d, z);
      const a = P(x + i, y + i, z + h), b = P(x + w - i, y + i, z + h), cc = P(x + w - i, y + d - i, z + h), dd = P(x + i, y + d - i, z + h);
      poly([Dd, C, cc, dd], grad(Dd[0], 0, C[0], 0, ['#e8b030', '#c88a1c']), 2.6);
      poly([B, C, cc, b], grad(0, b[1], 0, C[1], ['#b07a18', '#8a5a10']), 2.6);
      poly([a, b, cc, dd], grad(a[0], a[1], cc[0], cc[1], ['#fff4b0', '#f6d060', '#e0a830']), 2.6);
      ell(a[0] + (b[0] - a[0]) * 0.3, a[1] + (b[1] - a[1]) * 0.3 + 2, 4, 1.6, 'rgba(255,255,255,.8)', 0, 0.5);
      const m = [(a[0] + cc[0]) / 2, (a[1] + cc[1]) / 2]; ell(m[0], m[1], 5, 2.4, null, 0); c.strokeStyle = 'rgba(160,100,20,.6)'; c.lineWidth = 1.3; c.stroke(); };
    bar(-17, -16, 0); bar(-17, 1, 0); bar(-17, -7.5, 11); spark(72, 26, 4); spark(26, 38, 2.5); };
  D.beams = () => { CX = 48; CY = 56; shadow(48, 82, 36);
    const bm = (x, y, z) => { const b = box(x, y, z, 40, 10, 10, '#e8c088', '#c08a52', '#9a6a3c', 2.6);
      // торець з кільцями — на правій грані (+x), волокна на лівій (+y)
      const r = b.R, m = [(r[0][0] + r[2][0]) / 2, (r[0][1] + r[2][1]) / 2]; ell(m[0], m[1], 2.4, 2.8, null, 0); c.strokeStyle = 'rgba(70,40,15,.55)'; c.lineWidth = 1.2; c.stroke();
      const l = b.L; for (const u of [0.35, 0.65]){ ln([l[0][0] + (l[3][0] - l[0][0]) * u + 4, l[0][1] + (l[3][1] - l[0][1]) * u + 2], [l[1][0] + (l[2][0] - l[1][0]) * u - 4, l[1][1] + (l[2][1] - l[1][1]) * u - 2], 'rgba(120,70,30,.4)', 1.2); }
    };
    // нижній ряд від дальнього до ближнього, потім верхній
    bm(-20, -15, 0); bm(-20, -5, 0); bm(-20, 5, 0); bm(-20, -10, 10); bm(-20, 0, 10); };
  D.eggs = () => { shadow(48, 84, 34);
    // гніздо: внутрішня частина (позаду яєць)
    ell(48, 62, 31, 12, '#5a3e1c', 3); ell(48, 64, 26, 8, '#3e2a12', 0);
    const egg = (x, y, r, col) => { c.beginPath(); c.moveTo(x, y - r * 1.3); c.bezierCurveTo(x + r * 1.05, y - r * 1.3, x + r, y + r * 0.9, x, y + r * 0.9); c.bezierCurveTo(x - r, y + r * 0.9, x - r * 1.05, y - r * 1.3, x, y - r * 1.3); c.closePath();
      c.fillStyle = grad(x - r, y - r, x + r, y + r, [sh(col, 1.25), col, sh(col, 0.72)]); c.fill(); c.lineWidth = 2.6; c.strokeStyle = OLc; c.stroke(); ell(x - r * 0.38, y - r * 0.55, r * 0.28, r * 0.42, 'rgba(255,255,255,.85)', 0, -0.3); };
    // дальні яйця першими, ближнє — останнім
    egg(36, 56, 10, '#f4ead6'); egg(60, 56, 10, '#e8c8a0'); egg(48, 62, 11, '#fbf4e6');
    // передній край гнізда перекриває низ яєць
    c.beginPath(); c.ellipse(48, 62, 31, 12, 0, 0, Math.PI); c.lineTo(17, 70); c.ellipse(48, 70, 31, 13, 0, Math.PI, 0, true); c.closePath();
    c.fillStyle = grad(0, 62, 0, 83, ['#d8b060', '#a8803a', '#7a5a24']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    for (let k = 1; k < 12; k++){ const a = k / 12 * Math.PI, x = 48 + Math.cos(a) * 30; ln([x, 62 + Math.sin(a) * 11.5 + 1], [x + 3, 70 + Math.sin(a) * 12.5 - 1], 'rgba(90,60,20,.55)', 1.4); }
    c.beginPath(); c.ellipse(48, 66, 30, 11.5, 0, 0.15, Math.PI - 0.15); c.strokeStyle = 'rgba(255,230,160,.5)'; c.lineWidth = 1.4; c.stroke();
  };
  D.wood = () => { shadow(48, 84, 34);
    const stone = (x, y, s = 1) => { lump([[x - 7 * s, y + 3 * s], [x - 6 * s, y - 3 * s], [x, y - 5 * s], [x + 7 * s, y - 2 * s], [x + 7 * s, y + 3 * s], [x, y + 5 * s]], grad(x - 7, y - 5, x + 7, y + 5, ['#b8b0a0', '#8a8272', '#5e5648'])); };
    const log = (x1, y1, x2, y2, r) => { c.lineCap = 'round'; ln([x1, y1], [x2, y2], OLc, r * 2 + 5); ln([x1, y1], [x2, y2], '#8a5a32', r * 2); ln([x1, y1 - r * 0.45], [x2, y2 - r * 0.45], '#a87446', r * 0.7);
      ell(x2, y2, r * 0.85, r, '#e8c088', 2.4); ell(x2, y2, r * 0.45, r * 0.55, null, 0); c.strokeStyle = 'rgba(120,70,30,.6)'; c.lineWidth = 1.2; c.stroke(); };
    // задні камені кола
    stone(30, 64, 0.9); stone(48, 60, 0.9); stone(66, 64, 0.9);
    // заднє поліно
    log(66, 76, 32, 60, 6);
    // полум'я
    c.beginPath(); c.moveTo(34, 68); c.bezierCurveTo(26, 48, 40, 42, 38, 22); c.bezierCurveTo(46, 32, 50, 28, 50, 14); c.bezierCurveTo(60, 30, 70, 42, 62, 68); c.closePath();
    c.fillStyle = grad(0, 14, 0, 68, ['#ffe48a', '#ffa030', '#e05a28']); c.fill(); c.lineWidth = 3; c.strokeStyle = OLc; c.stroke();
    c.beginPath(); c.moveTo(42, 68); c.bezierCurveTo(38, 54, 46, 48, 47, 36); c.bezierCurveTo(54, 46, 60, 54, 55, 68); c.closePath(); c.fillStyle = '#fff3b8'; c.fill();
    // переднє поліно навхрест
    log(30, 76, 64, 62, 6.5);
    // передні камені
    stone(22, 76); stone(48, 82); stone(74, 76);
    for (const [x, y] of [[30, 30], [66, 24], [58, 10]]) ell(x, y, 1.6, 1.6, '#ffd060', 0); };
  const IMG = {}, URL = {};
  const make = (k) => { if (URL[k]) return URL[k]; const f = D[k]; if (!f) return null; const cv = document.createElement('canvas'); cv.width = cv.height = S; c = cv.getContext('2d'); CX = 48; CY = 60; c.scale(S / 96, S / 96); c.translate(48, 50); c.scale(1.16, 1.16); c.translate(-48, -50); const sh0 = {logs: [5, -5, 0.84], wood: [0, 0, 0.92]}[k]; if (sh0){ c.translate(48, 50); c.scale(sh0[2], sh0[2]); c.translate(-48 + sh0[0], -50 + sh0[1]); } try { f(); } catch (e){ console.log('icon ' + k, e); } URL[k] = cv.toDataURL(); IMG[k] = cv; return URL[k]; };
  return {make, IMG, URL, keys: Object.keys(D)};
})();
// --- заміна емодзі ресурсів ---
const RI_MAP = {}; let RI_RE = null;
function riInit(){ if (RI_RE) return; for (const k of RI.keys){ const r = (typeof RES !== 'undefined') && RES[k]; if (!r || !r.i) continue; RI_MAP[r.i] = k; RI.make(k); }
  RI_MAP['💰'] = RI_MAP['💰'] || 'coins';
  if (typeof RECIPES !== 'undefined'){ if (RECIPES.gemneck) RECIPES.gemneck.i = '💍'; for (const [k, r] of Object.entries(RECIPES)) if (RI.make(k)) RI_MAP[r.i] = k; }
  RI.make('stew'); RI_MAP['🍲'] = 'stew';
  const esc = Object.keys(RI_MAP).sort((a, b) => b.length - a.length).map(e => e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')); RI_RE = new RegExp('(' + esc.join('|') + ')\\uFE0F?', 'g'); }
// HTML: текстові вузли з емодзі → <img>
function riNode(n){ if (n.nodeType === 3){ const t = n.nodeValue; if (!t || !RI_RE.test(t)) return; RI_RE.lastIndex = 0; const p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(p.nodeName)) return;
    const frag = document.createDocumentFragment(); let last = 0; t.replace(RI_RE, (m, e, off) => { if (off > last) frag.appendChild(document.createTextNode(t.slice(last, off))); const im = document.createElement('img'); im.className = 'ri'; im.alt = e; im.src = RI.URL[RI_MAP[e]]; frag.appendChild(im); last = off + m.length; return m; });
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last))); p.replaceChild(frag, n); return; }
  if (n.nodeType === 1){ if (/^(SCRIPT|STYLE|CANVAS|TEXTAREA|SELECT)$/.test(n.nodeName)) return; for (const ch of Array.from(n.childNodes)) riNode(ch); } }
// полотно: fillText/strokeText малюють іконку замість емодзі
(() => { const CP = CanvasRenderingContext2D.prototype, ft = CP.fillText, st = CP.strokeText;
  const layout = (ctx, s, x, y) => { const m = /(\d+(?:\.\d+)?)px/.exec(ctx.font); const fs = m ? +m[1] : 16; const parts = []; let last = 0, w = 0; s.replace(RI_RE, (mm, e, off) => { if (off > last){ const t = s.slice(last, off); parts.push({t, w: ctx.measureText(t).width}); } parts.push({k: RI_MAP[e], w: fs * 1.15}); last = off + mm.length; return mm; }); if (last < s.length){ const t = s.slice(last); parts.push({t, w: ctx.measureText(t).width}); }
    for (const p of parts) w += p.w; const a = ctx.textAlign; let x0 = a === 'center' ? x - w / 2 : (a === 'right' || a === 'end') ? x - w : x; const b = ctx.textBaseline; const iy = b === 'middle' ? y - fs * 0.62 : b === 'top' || b === 'hanging' ? y - fs * 0.05 : b === 'bottom' || b === 'ideographic' ? y - fs * 1.2 : y - fs * 1.02; return {parts, x0, iy, fs}; };
  const draw = (fn, isFill) => function(s, x, y, mw){ if (!RI_RE || typeof s !== 'string' || !(RI_RE.lastIndex = 0, RI_RE.test(s))){ return fn.call(this, s, x, y, mw); } RI_RE.lastIndex = 0;
    const L = layout(this, s, x, y); const al = this.textAlign; this.textAlign = 'left'; let cx = L.x0; for (const p of L.parts){ if (p.t) fn.call(this, p.t, cx, y); else if (isFill && RI.IMG[p.k]){ const ga = this.globalAlpha; this.drawImage(RI.IMG[p.k], cx - p.w * 0.05, L.iy - p.w * 0.08, p.w * 1.1, p.w * 1.1); this.globalAlpha = ga; } cx += p.w; } this.textAlign = al; };
  CP.fillText = draw(ft, true); CP.strokeText = draw(st, false); })();
function riStart(){ riInit(); const st = document.createElement('style'); st.textContent = 'img.ri,#tut img.ri,.talk img.ri,.item img.ri,#intro img.ri,.hpic img.ri{display:inline-block!important;height:1.4em!important;width:1.4em!important;min-width:0!important;max-width:none!important;flex:none!important;vertical-align:-0.36em!important;margin:-0.2em 0.06em -0.1em!important;padding:0!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;object-fit:contain!important;filter:drop-shadow(0 1px 0 rgba(0,0,0,.25))}#toast{width:max-content}'; document.head.appendChild(st);
  riNode(document.body); new MutationObserver((ms) => { for (const m of ms){ for (const n of m.addedNodes) riNode(n); if (m.type === 'characterData') riNode(m.target); } }).observe(document.body, {childList: true, subtree: true, characterData: true}); }
riInit();
if (document.readyState === 'loading') addEventListener('DOMContentLoaded', riStart); else riStart();
// тест: ?test=42 — аркуш усіх іконок
addEventListener('load', () => { if (new URLSearchParams(location.search).get('test') !== '42') return; const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#2a2026;display:flex;flex-wrap:wrap;gap:14px;padding:20px;align-content:flex-start;font:700 18px Rubik,sans-serif;color:#f3e3c3';
  d.innerHTML = RI.keys.map(k => `<div style="width:150px;text-align:center"><img src="${RI.make(k)}" style="width:120px;height:120px;background:#3a2c30;border-radius:14px"><br>${(RES[k] || (typeof RECIPES !== 'undefined' && RECIPES[k]) || {}).n || k}</div>`).join('') + `<div style="width:100%;font-size:28px">HUD: ${Object.keys(RI_MAP).join(' ')}</div>`; document.body.appendChild(d); document.title = 'T42 icons=' + RI.keys.length + ' map=' + Object.keys(RI_MAP).length; });
// аркуш маленьких іконок (?test=42&small=1) — перевірка читабельності в розмірі HUD
addEventListener('load', () => { const q = new URLSearchParams(location.search); if (q.get('test') !== '42' || !q.get('small')) return; const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#3a2c30;padding:20px;font:700 22px Rubik,sans-serif;color:#f3e3c3;line-height:2.4';
  d.innerHTML = RI.keys.map(k => `<span style="display:inline-block;background:#1c120b;border-radius:20px;padding:0 12px;margin:4px">${(RES[k] || {}).i ? RES[k].i + ' 12' : ''}</span>`).join(''); document.body.appendChild(d); });
