// ===== Isometric toolkit (canvas 2D) =====
const ISO = {OX: 1000, OY: 300, HW: 180, HH: 90};
const OL = '#1c120b';
let g; // context
function setCtx(c){ g = c; }
function P(x, y, z = 0){ return [ISO.OX + (x - y) * ISO.HW, ISO.OY + (x + y) * ISO.HH - z]; }
let _seed = 7;
function seed(s){ _seed = s; }
function rnd(){ _seed = (_seed * 16807) % 2147483647; if (!(_seed > 1)) _seed = 987654 + Math.abs(Math.floor(_seed || 0)) % 1000; return (_seed - 1) / 2147483646; }
function R(a, b){ return a + rnd() * (b - a); }
function pick(a){ return a[Math.floor(rnd() * a.length)]; }

function hex2rgb(h){ h = h.replace('#',''); return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)]; }
function rgb2hex(r){ return '#' + r.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2,'0')).join(''); }
function shade(h, f){ const c = hex2rgb(h); return f < 1 ? rgb2hex(c.map(v => v * f)) : rgb2hex(c.map(v => v + (255 - v) * (f - 1))); }
function mix(a, b, t){ const A = hex2rgb(a), B = hex2rgb(b); return rgb2hex(A.map((v, i) => v + (B[i] - v) * t)); }

function path(pts){ g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); }
function stroke(lw = 2.5, c = OL){ g.lineWidth = lw; g.strokeStyle = c; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke(); }
function poly(pts, fill, lw = 2.5, sc = OL){ path(pts); if (fill){ g.fillStyle = fill; g.fill(); } if (lw) stroke(lw, sc); }
function line(a, b, c, w){ g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineWidth = w; g.strokeStyle = c; g.lineCap = 'round'; g.stroke(); }
function oline(a, b, c, w, ow = 2){ line(a, b, OL, w + ow * 2); line(a, b, c, w); }
function ell(cx, cy, rx, ry, fill, lw = 0, sc = OL){ g.beginPath(); g.ellipse(cx, cy, Math.abs(rx), Math.abs(ry), 0, 0, Math.PI * 2); if (fill){ g.fillStyle = fill; g.fill(); } if (lw) stroke(lw, sc); }
function blob(cx, cy, r, n, jit, squash = 0.5){ // irregular closed shape (smooth)
  const pts = []; const off = R(0, 6.28);
  for (let i = 0; i < n; i++){ const a = off + i / n * Math.PI * 2; const rr = r * (1 + R(-jit, jit)); pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * squash]); }
  g.beginPath();
  for (let i = 0; i <= n; i++){ const p = pts[i % n], q = pts[(i + 1) % n]; const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (i === 0) g.moveTo(m[0], m[1]); else g.quadraticCurveTo(p[0], p[1], m[0], m[1]); }
  g.closePath();
}
// face map: parallelogram p0 + u*(pu-p0) + v*(pv-p0)
function fmap(p0, pu, pv){ return (u, v) => [p0[0] + u * (pu[0] - p0[0]) + v * (pv[0] - p0[0]), p0[1] + u * (pu[1] - p0[1]) + v * (pv[1] - p0[1])]; }
function quadUV(m, u0, v0, u1, v1){ return [m(u0, v0), m(u1, v0), m(u1, v1), m(u0, v1)]; }

// box: x,y,z world (z px), w,d world, h px. c = base color. Light from the left: +y face lighter, +x face darker.
function box(x, y, z, w, d, h, c, opt = {}){
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const rf = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  const lf = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const lw = opt.lw ?? 2.5;
  poly(lf, opt.l || shade(c, 0.85), lw);
  poly(rf, opt.r || shade(c, 0.62), lw);
  if (!opt.noTop) poly(top, opt.t || shade(c, 1.12), lw);
  return {
    top, rf, lf,
    // u along the face horizontally, v upward
    mR: fmap(P(x + w, y, z), P(x + w, y + d, z), P(x + w, y, z + h)),
    mL: fmap(P(x, y + d, z), P(x + w, y + d, z), P(x, y + d, z + h)),
    mT: fmap(P(x, y, z + h), P(x + w, y, z + h), P(x, y + d, z + h)),
  };
}
// bricks on a face map
function bricks(m, rows, cols, c, lw = 1.5, jitter = 0){
  for (let r = 1; r < rows; r++) line(m(0, r / rows), m(1, r / rows), c, lw);
  for (let r = 0; r < rows; r++){
    const off = (r % 2) * 0.5;
    for (let k = 0; k <= cols; k++){ const u = (k + off) / cols; if (u <= 0.02 || u >= 0.98) continue; line(m(u, r / rows), m(u, (r + 1) / rows), c, lw); }
  }
}
// planks: lines along u
function planks(m, n, c, lw = 1.5, dir = 'v'){
  for (let k = 1; k < n; k++){ if (dir === 'v') line(m(k / n, 0), m(k / n, 1), c, lw); else line(m(0, k / n), m(1, k / n), c, lw); }
}
function glow(x, y, r, col, a = 0.6){
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, col.replace('A', a)); gr.addColorStop(1, col.replace('A', 0));
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
}
function flame(x, y, s){
  glow(x, y - 10 * s, 70 * s, 'rgba(255,150,40,A)', 0.55);
  const f = (w, h, c) => { g.beginPath(); g.moveTo(x - w, y); g.bezierCurveTo(x - w * 1.1, y - h * 0.5, x - w * 0.2, y - h * 0.6, x, y - h); g.bezierCurveTo(x + w * 0.3, y - h * 0.55, x + w * 1.1, y - h * 0.5, x + w, y); g.quadraticCurveTo(x, y + w * 0.5, x - w, y); g.fillStyle = c; g.fill(); };
  f(14 * s, 40 * s, '#d8401a'); g.lineWidth = 2; g.strokeStyle = '#5a1606'; g.stroke();
  f(10 * s, 30 * s, '#f7902a'); f(6 * s, 19 * s, '#ffd94a'); f(3 * s, 9 * s, '#fff6c0');
}
