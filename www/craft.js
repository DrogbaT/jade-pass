// ===== Обробка сировини: цехи, продукти, ручна огранка й вироби з рідкістю =====
Object.assign(RES, {
  block: {n: 'Тесаний камінь', i: '🧱', p: 6}, slab: {n: 'Мармурова плита', i: '◻️', p: 20}, jadeP: {n: 'Полірований нефрит', i: '💚', p: 34},
  ingot: {n: 'Золотий злиток', i: '🥇', p: 52}, cutgem: {n: 'Огранений самоцвіт', i: '💠', p: 190},
});
SELLABLE.push('block', 'slab', 'jadeP', 'ingot', 'cutgem');
const CRAFT_RES = ['block', 'slab', 'jadeP', 'ingot', 'cutgem'];
const needOf = it => typeof it.inp === 'string' ? {[it.inp]: 1} : (it.inp || {});

// ---------- models (local 0..2 plate) ----------
function stoneBlock(x, y, z, w, d, h, col = '#c8c0b0'){ const b = box(x, y, z, w, d, h, col, {t: shade(col, 1.1), lw: 2}); line(b.mL(0.3, 0), b.mL(0.36, 1), shade(col, 0.75), 1.2); return b; }
function mMason(){ // Каменотесня: кам'яна майстерня з навісом, верстак з різцями, брила на санях, підйомна тринога, піддони тесаного каменю
  contact(0.15, 0.15, 1.7, 1.7); seed(51);
  // майстерня: цоколь з бутового каменю + дерев'яні стіни
  const bx = 0.2, by = 0.2, bw = 0.78, bd = 0.7;
  const base = box(bx, by, 0, bw, bd, 18, '#9a9082', {t: '#b4aa9a', lw: 2.2});
  for (const m of [base.mL, base.mR]) for (let r = 0; r < 2; r++) for (let k = 0; k < 5; k++){ const u = (k + (r % 2) * 0.5) / 5, v = r * 0.5; const a = m(u + 0.02, v + 0.06), b = m(Math.min(1, u + 0.18), v + 0.44); g.beginPath(); g.ellipse((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2 + 2, Math.abs(b[1] - a[1]) / 2 + 1.5, 0, 0, 6.283); g.fillStyle = pick(['#a89e8e', '#8e8476', '#b2a898']); g.fill(); g.lineWidth = 1; g.strokeStyle = 'rgba(40,30,20,.45)'; g.stroke(); }
  const w = walls(bx, by, 18, bw, bd, 44, '#8a6442', 6); windowOn(w.mL, 0.2, 0.3, 0.5, 0.7); doorOn(w.mR, 0.3, 0.62, 0.92);
  roofX(bx, by, 62, bw, bd, 30, '#6e665c', {wall: '#8a6442'});
  // верстак з брилою, різцями й молотком
  const wb = box(1.08, 0.38, 0, 0.42, 0.3, 24, '#7a5232', {t: '#a07448', lw: 2}); stoneBlock(1.16, 0.42, 24, 0.24, 0.2, 14, '#c9c0ae');
  const t0 = P(1.44, 0.46, 25); line(t0, [t0[0] + 12, t0[1] + 2], '#3a3a40', 2.2); line([t0[0] + 2, t0[1] + 5], [t0[0] + 13, t0[1] + 7], '#5a3a22', 2.6);
  const hm = P(1.12, 0.62, 25); line(hm, [hm[0] - 4, hm[1] - 14], '#5a3a22', 3); poly([[hm[0] - 9, hm[1] - 18], [hm[0] + 2, hm[1] - 20], [hm[0], hm[1] - 13], [hm[0] - 9, hm[1] - 12]], '#8a8a92', 1.4);
  for (let k = 0; k < 7; k++){ const q = P(R(1.05, 1.55), R(0.35, 0.75), 0); ell(q[0], q[1], R(1.5, 3.5), R(1, 2), '#d8d0c0', 0.6, '#9a9282'); } // скалки
  // навіс від майстерні вперед
  for (const [x, y] of [[1.6, 0.26], [1.6, 0.86]]) poleZ(x, y, 0, 58, 0.07, '#6a4428');
  const r = [P(bx + bw, 0.2, 66), P(1.68, 0.2, 60), P(1.68, 0.9, 60), P(bx + bw, 0.9, 66)];
  poly([r[1], r[2], [r[2][0], r[2][1] + 5], [r[1][0], r[1][1] + 5]], '#4a2e1a', 1.8); poly(r, '#7a5a3c', 2.2); planks(fmap(r[0], r[1], r[3]), 6, 'rgba(60,35,20,.45)', 1.3, 'h');
  // сира порода біля входу
  for (let k = 0; k < 5; k++){ const q = P(R(1.1, 1.55), R(0.85, 1.05), 0); ell(q[0], q[1], R(5, 9), R(3, 5), pick(['#9a9282', '#b0a896', '#8a8272']), 1.4); }
  // брила на дерев'яних санях
  box(1.02, 1.12, 0, 0.62, 0.08, 6, '#5a3a22', {lw: 1.4}); box(1.02, 1.42, 0, 0.62, 0.08, 6, '#5a3a22', {lw: 1.4});
  const big = box(1.08, 1.1, 6, 0.5, 0.42, 34, '#a8a090', {t: '#c0b8a8', r: '#8a8274', lw: 2.2}); line(big.mL(0.2, 0.1), big.mL(0.45, 0.9), 'rgba(60,50,40,.45)', 1.4); line(big.mR(0.6, 0.2), big.mR(0.75, 0.8), 'rgba(60,50,40,.4)', 1.2);
  // тринога з блоком і мотузкою над брилою
  const top = P(1.33, 1.31, 108); for (const [x, y] of [[1.0, 1.05], [1.68, 1.1], [1.32, 1.66]]) oline(P(x, y, 0), top, '#6a4428', 3.5, 1.4);
  ell(top[0], top[1] + 8, 4.5, 4.5, '#3a3a40', 1.2); line([top[0], top[1] + 12], P(1.33, 1.31, 40), '#c8b48a', 1.6); const hk = P(1.33, 1.31, 40); poly([[hk[0] - 3, hk[1]], [hk[0] + 3, hk[1]], [hk[0], hk[1] + 6]], '#5a5a60', 1);
  // піддон з тесаним каменем
  box(0.3, 1.15, 0, 0.58, 0.44, 5, '#7a5232', {t: '#9a6c44', lw: 1.6});
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) stoneBlock(0.33 + i * 0.18, 1.18 + j * 0.2, 5, 0.16, 0.18, 13, pick(['#d0c6b0', '#c8bea8', '#d6ccb8']));
  for (let i = 0; i < 2; i++) stoneBlock(0.39 + i * 0.2, 1.24, 18, 0.16, 0.18, 13, '#d4cab4');
  stoneBlock(0.45, 1.3, 31, 0.16, 0.18, 12, '#cfc5b0');
}
function mSaw(){ // Каменерізня: рама з пилкою, мармурова брила, нарізані плити
  contact(0.2, 0.2, 1.6, 1.5); seed(52);
  const w = walls(0.25, 0.25, 0, 0.7, 0.6, 58, '#8a6a4a', 6); windowOn(w.mR, 0.25, 0.4, 0.75, 0.75); roofX(0.25, 0.25, 58, 0.7, 0.6, 34, '#6a5a4a', {wall: '#8a6a4a'});
  box(1.05, 0.45, 0, 0.6, 0.06, 6, '#5a3a22', {lw: 1.4}); box(1.05, 1.15, 0, 0.6, 0.06, 6, '#5a3a22', {lw: 1.4});
  const mb = box(1.12, 0.6, 0, 0.46, 0.5, 40, '#ece6dc', {t: '#f6f2ea', r: '#cfc6b8', lw: 2.2}); for (let k = 0; k < 3; k++){ const v = R(0.2, 0.8); line(mb.mL(0, v), mb.mL(1, v + R(-0.2, 0.2)), 'rgba(120,130,150,.55)', 1.4); line(mb.mR(0, v), mb.mR(1, v + R(-0.2, 0.2)), 'rgba(110,120,140,.5)', 1.3); }
  for (const y of [0.5, 1.2]) poleZ(1.0, y, 0, 86, 0.06, '#5a3a22'), poleZ(1.7, y, 0, 86, 0.06, '#5a3a22');
  oline(P(1.0, 0.5, 86), P(1.7, 0.5, 86), '#7a5232', 4, 1.4); oline(P(1.0, 1.2, 86), P(1.7, 1.2, 86), '#7a5232', 4, 1.4);
  oline(P(1.35, 0.45, 44), P(1.35, 1.25, 44), '#b8bcc4', 2.5, 1.4); line(P(1.35, 0.5, 44), P(1.35, 0.5, 86), '#3a2a1a', 1.6); line(P(1.35, 1.2, 44), P(1.35, 1.2, 86), '#3a2a1a', 1.6);
  for (let k = 0; k < 3; k++){ const x = 0.3 + k * 0.14; const s = box(x, 1.25, 0, 0.1, 0.45, 34 - k * 3, '#f0eae0', {t: '#faf6ee', r: '#d4ccbe', lw: 1.8}); line(s.mL(0.1, 0.6), s.mL(0.9, 0.4), 'rgba(120,130,150,.5)', 1.2); }
  for (let k = 0; k < 8; k++){ const q = P(R(1.1, 1.6), R(1.2, 1.6), 0); ell(q[0], q[1], R(3, 6), R(1.5, 3), '#f2eee6', 0.8, '#b8b0a4'); }
}
function mGrinder(){ // Шліфувальня: хатка, точильне колесо з жолобом води
  contact(0.25, 0.25, 1.5, 1.4); seed(53);
  const w = walls(0.3, 0.3, 0, 0.8, 0.8, 62, '#9a7450', 7); windowOn(w.mL, 0.25, 0.4, 0.55, 0.75); doorOn(w.mR, 0.35, 0.65, 0.78); roofX(0.3, 0.3, 62, 0.8, 0.8, 40, '#4a7a5a', {wall: '#9a7450'});
  box(1.25, 0.95, 0, 0.12, 0.5, 30, '#6a4428', {lw: 1.8}); box(1.6, 0.95, 0, 0.12, 0.5, 30, '#6a4428', {lw: 1.8});
  const c = P(1.48, 1.2, 46); g.save(); g.translate(c[0], c[1]); g.transform(ISO.HW / 100, ISO.HH / 100, 0, 1, 0, 0); g.beginPath(); g.arc(0, 0, 34, 0, 6.283); g.fillStyle = OL; g.fill(); g.beginPath(); g.arc(0, 0, 31, 0, 6.283); g.fillStyle = '#a89c88'; g.fill(); for (let r = 8; r < 30; r += 7){ g.beginPath(); g.arc(0, 0, r, 0, 6.283); g.lineWidth = 1.2; g.strokeStyle = '#8a7e6a'; g.stroke(); } g.beginPath(); g.arc(0, 0, 5, 0, 6.283); g.fillStyle = '#4a3a2a'; g.fill(); g.restore();
  oline(P(1.2, 1.2, 46), P(1.75, 1.2, 46), '#5a3a22', 3, 1.2); line(P(1.78, 1.2, 46), P(1.78, 1.2, 66), '#5a3a22', 3);
  const tr = box(1.25, 1.5, 0, 0.5, 0.18, 12, '#7a5232', {t: '#4f8fb0', lw: 1.8});
  const jd = P(1.5, 1.2, 14); poly([[jd[0] - 10, jd[1]], [jd[0] + 10, jd[1] - 4], [jd[0] + 12, jd[1] + 4], [jd[0] - 8, jd[1] + 8]], '#3fae74', 1.6);
  for (const [x, y] of [[0.35, 1.35], [0.55, 1.5], [0.4, 1.62]]){ const p = P(x, y, 0); poly([[p[0] - 8, p[1]], [p[0], p[1] - 9], [p[0] + 9, p[1] - 2], [p[0] + 3, p[1] + 5]], pick(['#3fae74', '#2f9a64', '#5ac48a']), 1.4); }
}
function mSmelter(){ // Плавильня: кам'яна піч з високим комином, ковадло, вугілля
  contact(0.2, 0.2, 1.6, 1.5); seed(54);
  const f = box(0.3, 0.3, 0, 0.9, 0.8, 56, '#9a8a7a', {t: '#b0a090', lw: 2.2}); bricks(f.mL, 5, 6, '#6a5a4a', 1.2, 0.1); bricks(f.mR, 5, 5, '#5a4a3a', 1.2, 0.1);
  const mo = quadUV(f.mR, 0.3, 0.12, 0.7, 0.55); poly(mo, '#2a140a', 2); const c = f.mR(0.5, 0.3); glow(c[0], c[1], 60, 'rgba(255,140,40,A)', 0.55); poly(quadUV(f.mR, 0.36, 0.14, 0.64, 0.38), '#ff8a2a', 0); poly(quadUV(f.mR, 0.42, 0.14, 0.58, 0.28), '#ffd36a', 0);
  const ch = box(0.45, 0.45, 56, 0.35, 0.35, 70, '#8a7a6a', {lw: 2}); bricks(ch.mL, 7, 2, '#5a4a3a', 1.1); bricks(ch.mR, 7, 2, '#4a3a2a', 1.1); box(0.42, 0.42, 126, 0.41, 0.41, 8, '#6a5a4a', {lw: 1.8}); smoke(...P(0.62, 0.62, 140));
  box(1.3, 0.75, 0, 0.18, 0.18, 22, '#5a3a22', {lw: 1.6}); const a = box(1.24, 0.72, 22, 0.32, 0.16, 12, '#4a4a52', {t: '#6a6a74', lw: 1.8}); // ковадло
  const ig = P(1.4, 0.8, 36); poly([[ig[0] - 10, ig[1]], [ig[0] + 6, ig[1] - 6], [ig[0] + 12, ig[1] - 2], [ig[0] - 4, ig[1] + 4]], '#f3c84a', 1.4);
  for (let k = 0; k < 14; k++){ const p = P(R(0.35, 0.95), R(1.25, 1.6), 0); ell(p[0], p[1], R(4, 7), R(3, 5), pick(['#2a2a2e', '#3a3a40', '#1e1e22']), 1); }
  const bl = P(1.35, 1.35, 10); poly([[bl[0] - 22, bl[1]], [bl[0] + 18, bl[1] - 14], [bl[0] + 24, bl[1] - 2], [bl[0] - 14, bl[1] + 12]], '#7a5232', 2); // міх
}
function mJeweler(){ // Ювелірна майстерня: охайний дім, вивіска з самоцвітом
  contact(0.2, 0.25, 1.5, 1.35); seed(55);
  box(0.22, 0.27, 0, 1.16, 1.06, 8, '#a8a090', {lw: 1.8});
  const w = walls(0.25, 0.3, 8, 1.1, 1.0, 66, '#b08a5a', 7); windowOn(w.mL, 0.12, 0.35, 0.38, 0.75); windowOn(w.mL, 0.62, 0.35, 0.88, 0.75); doorOn(w.mR, 0.38, 0.62, 0.8, '#3a4a6a'); windowOn(w.mR, 0.08, 0.4, 0.26, 0.72);
  awningY(1.35, 0.32, 0.62, 66, 0.22, '#3a6a9a', '#f3e3c3');
  roofX(0.25, 0.3, 74, 1.1, 1.0, 50, '#3a5a7a', {wall: '#b08a5a', gableWin: true}); chimney(0.4, 0.45, 104, 30);
  const sp = P(1.36, 1.05, 70); line(sp, [sp[0] + 22, sp[1] + 11], '#3a2414', 3); const q = [sp[0] + 14, sp[1] + 7]; line(q, [q[0], q[1] + 10], '#3a2414', 1.4);
  poly([[q[0] - 10, q[1] + 18], [q[0], q[1] + 10], [q[0] + 10, q[1] + 18], [q[0], q[1] + 34]], '#5ad0e0', 2); poly([[q[0] - 10, q[1] + 18], [q[0] + 10, q[1] + 18], [q[0], q[1] + 34]], '#38a8c0', 0); line([q[0] - 10, q[1] + 18], [q[0] + 10, q[1] + 18], OL, 1.4);
  lantern(1.55, 0.3, 8);
}
Object.assign(SHOP, {
  mason:   {n: 'Каменотесня', f: mMason, w: 2, d: 2, s: 0.75, cost: 150, inp: {stone: 4}, out: 'block', q: 1, t: 30, desc: '4 породи → 1 тесаний камінь'},
  saw:     {n: 'Каменерізня', f: mSaw, w: 2, d: 2, s: 0.75, cost: 280, inp: {marble: 1}, out: 'slab', q: 1, t: 45, desc: '1 мармур → 1 мармурова плита'},
  grinder: {n: 'Шліфувальня', f: mGrinder, w: 2, d: 2, s: 0.75, cost: 320, inp: {jade: 1}, out: 'jadeP', q: 1, t: 50, desc: '1 нефрит → 1 полірований нефрит'},
  smelter: {n: 'Плавильня', f: mSmelter, w: 2, d: 2, s: 0.75, cost: 400, inp: {gold: 2, wood: 1}, out: 'ingot', q: 1, t: 60, desc: '2 золота + 1 дрова → 1 злиток'},
  jeweler: {n: 'Ювелірна майстерня', f: mJeweler, w: 2, d: 2, s: 0.75, cost: 450, craft: true, desc: 'Огранка самоцвітів і вироби з рідкістю'},
});
for (const k of ['mason', 'saw', 'grinder', 'smelter', 'jeweler']){ const it = SHOP[k]; const fw = Math.ceil(it.w * it.s * 2 - 0.05) / 2, fd = Math.ceil(it.d * it.s * 2 - 0.05) / 2; BKIND[k] = {name: it.n, fw, fd, draw: (x, y) => drawModelAt(it, x, y)}; }

// ---------- items with rarity ----------
const RECIPES = {
  vase:     {n: "Кам'яна ваза", i: '🏺', need: {block: 3}, base: 30, mat: 'stone', skill: 'olena'},
  mtable:   {n: 'Мармуровий стіл', i: '🪑', need: {slab: 2, beams: 2}, base: 110, mat: 'marble', skill: 'olena'},
  bowl:     {n: 'Нефритова чаша', i: '🍵', need: {jadeP: 2}, base: 120, mat: 'jade', skill: 'lev'},
  jtable:   {n: 'Нефритовий стіл', i: '🟩', need: {jadeP: 3, slab: 1, beams: 2}, base: 260, mat: 'jade', skill: 'olena'},
  necklace: {n: 'Золоте намисто', i: '📿', need: {ingot: 1}, base: 130, mat: 'gold', skill: 'lev'},
  gemneck:  {n: 'Намисто з самоцвітом', i: '💎', need: {ingot: 1, cutgem: 1}, base: 330, mat: 'gem', skill: 'lev'},
};
// raw is cheap, processed a bit better, finished pieces pay by rarity
const RARITY = [{n: 'Звичайний', c: '#c8b8a0', m: 1, at: 0}, {n: 'Добрий', c: '#7be08f', m: 1.7, at: 0.5}, {n: 'Рідкісний', c: '#6ab4ff', m: 2.8, at: 0.75}, {n: 'Шедевр', c: '#f3c84a', m: 5, at: 0.92}];
const rarityOf = sc => { let r = 0; RARITY.forEach((x, i) => { if (sc >= x.at) r = i; }); return r; };
function ensureCraft(){ if (!S) return; for (const k of CRAFT_RES) S.res[k] = S.res[k] || 0; S.items = S.items || []; }
function itemVal(it, tw){ const m = tw ? catOf(tw, it.mat === 'stone' ? 'stone' : it.mat) * (heroIn(tw) ? HERO_TOWN_BONUS : 1) : 1; return Math.round(it.val * m); }
const canMake = need => Object.entries(need).every(([k, n]) => (S.res[k] || 0) >= n);
const needTxt = need => Object.entries(need).map(([k, n]) => `${RES[k].i}${n}`).join(' ');

function jewelerSheet(){ ensureCraft();
  let h = `<h3>💠 ${L('Ювелірна майстерня')}</h3><p class="hint">${L('Влучай різцем у зелені зони. Що точніше, то рідкісніший виріб.')}</p>`;
  h += `<div class="mrow"><span>💎 → 💠 <b>${L('Огранка самоцвіту')}</b> <small>${L('є')} ${S.res.gem}</small></span><span class="pr">${RES.cutgem.p} 🪙</span><button ${S.res.gem ? '' : 'disabled'} onclick="startCut('gem')">${L('Гранити')}</button></div>`;
  for (const [k, r] of Object.entries(RECIPES)) h += `<div class="mrow"><span>${r.i} <b>${L(r.n)}</b> <small>${needTxt(r.need)}</small></span><span class="pr">${L('від {0} 🪙', r.base)}</span><button ${canMake(r.need) ? '' : 'disabled'} onclick="startCut('${k}')">${L('Зробити')}</button></div>`;
  if (S.items.length) h += `<h4>${L('Твої вироби')}</h4>` + S.items.slice(-8).reverse().map(it => `<p>${RECIPES[it.k].i} ${L(RECIPES[it.k].n)} · <b style="color:${RARITY[it.r].c}">${L(RARITY[it.r].n)}</b> · ${it.val} 🪙</p>`).join('');
  sheet(h + `<div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`, true); }

// ---------- «Різець»: tap when the cutter sweeps through a green zone ----------
let CUT = null;
function startCut(k){ ensureCraft(); const gem = k === 'gem'; const r = RECIPES[k]; if (gem ? S.res.gem < 1 : !canMake(r.need)) return;
  if (gem) S.res.gem--; else for (const [rk, n] of Object.entries(r.need)) S.res[rk] -= n; hud(); save();
  const N = 5; const zones = []; const a0 = Math.random() * 6.283; for (let i = 0; i < N; i++) zones.push({a: a0 + i * 6.283 / N + (Math.random() - 0.5) * 0.5, w: 0.42 - i * 0.03, hit: null});
  CUT = {k, gem, zones, i: 0, ang: 0, sp: 2.2, score: [], t0: performance.now(), done: false};
  sheet(`<h3>${gem ? '💠 ' + L('Огранка самоцвіту') : RECIPES[k].i + ' ' + L(RECIPES[k].n)}</h3><p class="hint">${L('Тапай, коли різець у зеленій зоні. Ударів: {0}', N)}</p><canvas id="cutc" width="420" height="420" style="width:min(80vw,340px);display:block;margin:6px auto;touch-action:none"></canvas><p id="cutmsg" style="text-align:center" class="hint"></p>`, true);
  const cv = $('cutc'); cv.onpointerdown = cutTap; requestAnimationFrame(cutLoop); }
const angd = (a, b) => { let d = (a - b) % 6.283; if (d < -Math.PI) d += 6.283; if (d > Math.PI) d -= 6.283; return d; };
function cutTap(){ if (!CUT || CUT.done) return; const z = CUT.zones[CUT.i]; const d = Math.abs(angd(CUT.ang, z.a)); const acc = d < z.w / 2 ? 1 - d / (z.w / 2) * 0.6 : 0; z.hit = acc > 0; CUT.score.push(acc); CUT.i++; CUT.sp *= 1.18;
  if (navigator.vibrate) navigator.vibrate(acc ? 15 : 40); if (CUT.i >= CUT.zones.length) cutFinish(); }
function cutFinish(){ const c = CUT; c.done = true; let sc = c.score.reduce((a, b) => a + b, 0) / c.score.length; const r = RECIPES[c.k]; if (S.hero === (c.gem ? 'lev' : r.skill)) sc = Math.min(1, sc + 0.08);
  let msg;
  if (c.gem){ if (sc < 0.25){ S.res.stone += 2; msg = L('Камінь тріснув від невдалого удару. Лишилась тільки крихта.'); S.log.push(L('День {0}: самоцвіт тріснув під час огранки.', S.day)); }
    else { S.res.cutgem++; S.st.cut = (S.st.cut || 0) + 1; msg = L('Огранено! Точність {0}%.', Math.round(sc * 100)); if (sc >= 0.92){ S.coins += 60; msg += ' ' + L('Ідеальна огранка: майстри доплатили {0} 🪙.', 60); } } }
  else { const ri = rarityOf(sc); const val = Math.round(r.base * RARITY[ri].m * (0.92 + Math.random() * 0.16)); S.items.push({id: 'i' + S.nid++, k: c.k, r: ri, val, mat: r.mat}); S.st.items = (S.st.items || 0) + 1;
    msg = `${r.i} ${L(r.n)}: <b style="color:${RARITY[ri].c}">${L(RARITY[ri].n)}</b>, ${L('ціна {0} 🪙', val)}`; if (ri === 3) S.log.push(L('День {0}: створено шедевр «{1}».', S.day, L(r.n))); }
  save(); hud(); setTimeout(() => { const m = $('cutmsg'); if (m && CUT === c) m.innerHTML = msg + `<br><br><button onclick="jewelerSheet()">${L('Далі')}</button>`; }, 350); }
function cutLoop(now){ const cv = $('cutc'); if (!cv || !CUT) return; const c = cv.getContext('2d'), dt = Math.min(0.05, (now - (CUT.last || now)) / 1000); CUT.last = now; if (!CUT.done) CUT.ang += CUT.sp * dt;
  const cx = 210, cy = 210, R0 = 150; c.clearRect(0, 0, 420, 420); const prev = g; setCtx(c);
  c.beginPath(); c.arc(cx, cy, R0 + 34, 0, 6.283); c.fillStyle = '#2a1e18'; c.fill();
  CUT.zones.forEach((z, i) => { c.beginPath(); c.arc(cx, cy, R0 + 18, z.a - z.w / 2, z.a + z.w / 2); c.lineWidth = 22; c.strokeStyle = z.hit === true ? '#f3c84a' : z.hit === false ? '#a83a2a' : i === CUT.i ? '#5ad08a' : 'rgba(90,208,138,.3)'; c.stroke(); });
  // the piece in the middle: facets appear as hits land
  const hits = CUT.zones.filter(z => z.hit).length, n = CUT.zones.filter(z => z.hit !== null).length;
  if (CUT.gem){ const pts = []; for (let k = 0; k < 8; k++){ const a = k / 8 * 6.283 + 0.39; pts.push([cx + Math.cos(a) * 90, cy + Math.sin(a) * 90]); } poly(pts, hits ? '#5ad0e0' : '#7a6a8a', 3); for (let k = 0; k < Math.min(8, hits * 2); k++){ line([cx, cy], pts[k], 'rgba(255,255,255,.55)', 2); } if (hits >= 4){ c.beginPath(); c.arc(cx - 30, cy - 30, 14, 0, 6.283); c.fillStyle = 'rgba(255,255,255,.5)'; c.fill(); } }
  else { const r = RECIPES[CUT.k]; c.font = '120px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.globalAlpha = 0.35 + 0.65 * (n / CUT.zones.length); c.fillText(r.i, cx, cy + 8); c.globalAlpha = 1; }
  const ex = cx + Math.cos(CUT.ang) * (R0 + 26), ey = cy + Math.sin(CUT.ang) * (R0 + 26); c.save(); c.translate(ex, ey); c.rotate(CUT.ang + Math.PI / 2); poly([[-8, -16], [8, -16], [3, 14], [-3, 14]], '#d8dce4', 2.4); c.restore();
  setCtx(prev); if (!CUT.done || now - CUT.t0 < 1e9) requestAnimationFrame(cutLoop); }

// ---------- selling items ----------
function itemsRows(tw){ ensureCraft(); if (!S.items.length) return ''; return `<h4>${L('Вироби')}</h4>` + S.items.map(it => `<div class="mrow"><span>${RECIPES[it.k].i} ${L(RECIPES[it.k].n)} <small style="color:${RARITY[it.r].c}">${L(RARITY[it.r].n)}</small></span><span class="pr">${itemVal(it, tw)} 🪙</span><button onclick="sellItem('${it.id}'${tw ? `,'${tw}'` : ''})">${L('Продати')}</button><span></span></div>`).join(''); }
function sellItem(id, tw){ const i = S.items.findIndex(x => x.id === id); if (i < 0) return; const it = S.items[i]; const v = itemVal(it, tw); S.items.splice(i, 1); S.coins += v; S.st.sold++; toast(`+${v} 🪙`); S.log.push(L('День {0}: продано «{1}» за {2} 🪙.', S.day, L(RECIPES[it.k].n), v)); save(); hud(); tw ? townMarket(tw) : market(); }

// ---------- wiring ----------
(function(){
  const _hud = hud; hud = function(){ ensureCraft(); return _hud.apply(this, arguments); };
  const _tap = tapBuilding; tapBuilding = function(b, sx, sy){ if (b.kind === 'jeweler' && !build) return jewelerSheet(); return _tap.apply(this, arguments); };
  const _market = market; market = function(){ _market(); const el = $('sheet'); const rows = itemsRows(); if (rows){ const row = el.querySelector('.row:last-child'); row.insertAdjacentHTML('beforebegin', rows); } }; $('mktb').onclick = market;
  const _tm = townMarket; townMarket = function(k){ _tm(k); const el = $('sheet'); const rows = heroIn(k) ? itemsRows(k) : (S.items && S.items.length ? `<p class="hint">${L('Вироби продаються тут, коли ти сам у місті.')}</p>` : ''); if (rows){ const row = el.querySelector('.row:last-child'); row.insertAdjacentHTML('beforebegin', rows); } };
})();
function placeAuto(kind){ const p = {id: '_', kind, fw: BKIND[kind].fw, fd: BKIND[kind].fd}; syncBuildings(); for (let y = 1; y < 11; y += 0.5) for (let x = 1; x < 11; x += 0.5) if (placeCheck(p, x, y, '_').ok){ const b = {id: 'b' + S.nid++, kind, shop: kind, x, y, p: 0, ready: false, started: false}; S.b.push(b); syncBuildings(); return b; } return null; }
function selfTest20(){ const out = []; ensureCraft(); S.coins = 5000; Object.assign(S.res, {stone: 20, marble: 4, jade: 6, gold: 4, wood: 4, gem: 2, beams: 6, logs: 0});
  const bs = ['mason', 'saw', 'grinder', 'smelter', 'jeweler'].map(placeAuto); out.push('placed=' + bs.map(b => b ? 1 : 0).join('')); rerender();
  for (let i = 0; i < 400; i++) tick(0.5); const r0 = bs.slice(0, 4).map(b => b.ready); out.push('ready=' + r0.join(','));
  for (const b of bs.slice(0, 4)) tapBuilding(b, 100, 100); out.push('got block=' + S.res.block + ' slab=' + S.res.slab + ' jadeP=' + S.res.jadeP + ' ingot=' + S.res.ingot + ' stone=' + S.res.stone + ' gold=' + S.res.gold);
  Object.assign(S.res, {block: 6, slab: 3, jadeP: 5, ingot: 2});
  const perfect = () => { while (CUT && !CUT.done){ CUT.ang = CUT.zones[CUT.i].a; cutTap(); } }, bad = () => { while (CUT && !CUT.done){ CUT.ang = CUT.zones[CUT.i].a + 3; cutTap(); } };
  tapBuilding(bs[4], 0, 0); out.push('jsheet=' + /Ювелірна|Jewel/.test($('sheet').innerHTML));
  startCut('gem'); perfect(); out.push('cut ok gem=' + S.res.gem + ' cutgem=' + S.res.cutgem);
  startCut('gem'); bad(); out.push('cut bad gem=' + S.res.gem + ' cutgem=' + S.res.cutgem);
  startCut('gemneck'); perfect(); startCut('vase'); bad(); startCut('mtable'); CUT.zones.forEach((z, i) => { CUT.ang = z.a + (i % 2 ? 0.1 : 0); cutTap(); });
  out.push('items=' + S.items.map(i => i.k + ':' + RARITY[i.r].n + ':' + i.val).join(','));
  const c0 = S.coins; market(); const n0 = S.items.length; sellItem(S.items[1].id); out.push('sold local +' + (S.coins - c0) + ' items ' + n0 + '->' + S.items.length);
  S.trip = {to: 'han', t0: 0, dur: 1, state: 'in'}; const it = S.items[0]; out.push('gemneck local=' + itemVal(it) + ' han=' + itemVal(it, 'han')); townMarket('han'); out.push('townRows=' + /Вироби|Products|Items/.test($('sheet').innerHTML)); S.trip = null; sheet();
  const sh = new URLSearchParams(location.search).get('shot'); if (sh === '1'){ sheet(); NPCS_LIVE.length = 0; rerender(); } if (sh === '2'){ S.res.jadeP = 4; startCut('bowl'); CUT.ang = CUT.zones[0].a; cutTap(); CUT.ang = CUT.zones[1].a + 0.05; cutTap(); CUT.ang = CUT.zones[2].a - 0.6; } if (sh === '3') jewelerSheet(); if (sh === '4'){ $('shopb').onclick(); const el = $('sheet'); el.scrollTop = el.scrollHeight; }
  document.title = out.join(' | '); }
