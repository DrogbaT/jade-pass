// ===== Носій і запас готової продукції =====
// Кожне виробництво зберігає в собі готові партії: рівень 1 — 1, 2 — 2, 3 — 4, 4 — 6, 5 — 8.
// Носій (з глави 2) раз на 15/13/10/8/5 с забирає все готове з однієї будівлі.
const ST_CAP = [0, 1, 2, 4, 6, 8];
const HAUL_T = [0, 15, 13, 10, 8, 5];
const stCap = (b) => ST_CAP[(b && b.lv) || 1];
SHOP.hauler = {n: 'Носій', w: 2, d: 2, s: 0.75, cost: 700, ch: 2, f: () => {}, desc: 'Сам забирає готове з будівель: раз на 15 с, з рівнем частіше'};
{ const it = SHOP.hauler; BKIND.hauler = {name: it.n, fw: 1.5, fd: 1.5, draw: (x, y, lv) => drawModelAt(it, x, y, lv)}; }
const chLocked = (it) => !!(it && it.ch && typeof SC === 'function' && !(typeof STORY_OFF !== 'undefined' && STORY_OFF) && S && SC().n < it.ch);
// забрати готове з будівлі; повертає кількість забраних партій
function collectB(b, sx, sy){ const it = SHOP[b.kind]; if (!it || !it.out) return 0; const n = b.st || (b.ready ? 1 : 0); if (!n) return 0;
  const room = cap() - (S.res[it.out] || 0); if (room <= 0) return -1;
  const k = Math.min(n, Math.ceil(room / it.q)); add(it.out, k * it.q, sx, sy); b.st = n - k; b.ready = b.st > 0; S.st.col += k; return k; }
function haulTick(dt){ if (!S || !S.plot || !S.b) return;
  for (const h of S.b){ if (h.kind !== 'hauler') continue; h.ht = (h.ht || 0) + dt; const iv = HAUL_T[h.lv || 1]; if (h.ht < iv) continue; h.ht = 0;
    const t = S.b.filter(b => SHOP[b.kind] && SHOP[b.kind].out && (b.st || (b.ready ? 1 : 0)) > 0).sort((a, b) => (b.st || 1) - (a.st || 1))[0]; if (!t) continue;
    let sx = null, sy = null; if (mode === 'plotv'){ try { [sx, sy] = topOf(t); const [hx, hy] = topOf(h); fx.push({x: hx, y: hy, t: 0, s: '🧺', c: '#fff2c0'}); } catch (e){} }
    const got = collectB(t, sx, sy); if (got > 0){ hud(); save(); } }
}
{ const _tick = tick; tick = function(dt){ _tick(dt); haulTick(dt); }; }
function haulInfo(b){ return L('Забирає готове раз на {0} с', HAUL_T[b.lv || 1]) + (b.lv < 5 ? ' · ' + L('на наступному рівні: {0} с', HAUL_T[(b.lv || 1) + 1]) : ''); }
