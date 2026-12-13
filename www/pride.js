// ===== Дім гордості: вітрина виробів, престиж, щоденний дохід від гостей =====
function mPride(){ // мармурова зала з вітринами, портиком і нефритовим дахом
  contact(0.1, 0.12, 1.8, 1.7); seed(77);
  const pl = box(0.08, 0.1, 0, 1.74, 1.62, 12, '#d8d4cc', {t: '#ece8e0', lw: 2}); // цоколь
  for (let k = 0; k < 3; k++) box(1.82 + k * 0.07, 0.62, 0, 0.07, 0.56, 12 - k * 4, '#e2ded6', {lw: 1.4}); // сходи
  const w = box(0.18, 0.2, 12, 1.3, 1.36, 92, '#efe6d2', {noTop: true, l: '#efe6d2', r: '#c8bca4', lw: 2.2});
  for (const m of [w.mL, w.mR]) for (let r = 1; r < 6; r++) line(m(0, r / 6), m(1, r / 6), 'rgba(120,100,70,.25)', 1.2);
  const vit = (m, u0, u1, items) => { poly(quadUV(m, u0 - 0.03, 0.12, u1 + 0.03, 0.8), '#7a5a2a', 2); poly(quadUV(m, u0, 0.16, u1, 0.76), '#bfe0e6', 1.6);
    poly(quadUV(m, u0, 0.16, u1, 0.3), 'rgba(255,255,255,.55)', 0); poly(quadUV(m, u0, 0.16, u1, 0.24), '#d9b048', 0); // полиця
    items.forEach((c, i) => { const p = m(u0 + (u1 - u0) * (0.25 + i * 0.5), 0.34); if (c === 'vase'){ ell(p[0], p[1] - 9, 5, 8, '#c86a3a', 1.4); } else if (c === 'neck'){ g.beginPath(); g.arc(p[0], p[1] - 10, 6, 0.2, Math.PI - 0.2); g.lineWidth = 2.4; g.strokeStyle = '#f3c84a'; g.stroke(); ell(p[0], p[1] - 4, 2.5, 2.5, '#5ad0e0', 1); } else { poly([[p[0] - 6, p[1] - 4], [p[0], p[1] - 14], [p[0] + 6, p[1] - 4], [p[0], p[1]]], '#3fae74', 1.4); } });
    glow(...m((u0 + u1) / 2, 0.45), 34, 'rgba(255,240,200,A)', 0.35); line(m((u0 + u1) / 2, 0.16), m((u0 + u1) / 2, 0.76), '#7a5a2a', 1.6); };
  vit(w.mL, 0.08, 0.42, ['vase', 'jade']); vit(w.mL, 0.58, 0.92, ['neck', 'vase']);
  poly(quadUV(w.mR, 0.36, 0, 0.64, 0.66), '#5a3418', 2); poly(quadUV(w.mR, 0.39, 0, 0.61, 0.62), '#3a6a5a', 1.6); // двері
  vit(w.mR, 0.06, 0.28, ['jade']); vit(w.mR, 0.72, 0.94, ['neck']);
  for (const yy of [0.3, 0.62, 0.98, 1.3]){ box(1.6, yy, 12, 0.12, 0.12, 92, '#f4efe4', {lw: 1.8}); box(1.57, yy - 0.03, 100, 0.18, 0.18, 6, '#e0dacc', {lw: 1.4}); box(1.57, yy - 0.03, 12, 0.18, 0.18, 6, '#e0dacc', {lw: 1.4}); }
  box(1.5, 0.22, 104, 0.36, 1.26, 10, '#e8e2d4', {t: '#f4efe4', lw: 1.8}); // антаблемент
  upturnedRoof(0.16, 0.18, 114, 1.72, 1.4, 44, '#3f8a62', 0.1);
  const bp = P(0.3, 1.5, 12); line(bp, [bp[0], bp[1] - 150], '#3a2414', 3); poly([[bp[0], bp[1] - 148], [bp[0] + 34, bp[1] - 140], [bp[0] + 30, bp[1] - 118], [bp[0], bp[1] - 112]], '#3f8a62', 2); ell(bp[0] + 15, bp[1] - 130, 6, 6, '#f3c84a', 1.4);
  lantern(1.9, 0.5, 0); lantern(1.9, 1.3, 0);
}
Object.assign(SHOP, {pride: {n: 'Дім гордості', f: mPride, w: 2.1, d: 2, s: 0.8, cost: 1500, desc: 'Вітрина виробів: гості платять щодня, артіль здобуває славу'}});
{ const it = SHOP.pride; const fw = Math.ceil(it.w * it.s * 2 - 0.05) / 2, fd = Math.ceil(it.d * it.s * 2 - 0.05) / 2; BKIND.pride = {name: it.n, fw, fd, draw: (x, y) => drawModelAt(it, x, y)}; }

const PRIDE_RATE = 0.03;
const PRIDE_TITLES = [[0, 'Нікому не відома артіль'], [150, 'Скромна артіль'], [600, 'Знана артіль'], [2000, 'Славетна артіль'], [6000, 'Легендарна артіль']];
const prideList = () => (S.pride = S.pride || []);
const prideB = () => S.b.find(b => b.kind === 'pride');
const prideSlots = () => { const b = prideB(); return b ? 3 + ((b.lv || 1) - 1) : 0; };
const prestige = () => prideList().reduce((a, it) => a + it.val, 0);
const prideTitle = () => { let t = PRIDE_TITLES[0][1]; for (const [v, n] of PRIDE_TITLES) if (prestige() >= v) t = n; return t; };
const prideIncome = () => Math.round(prestige() * PRIDE_RATE);
function itemRow(it, btn){ const r = RECIPES[it.k], ra = RARITY[it.r]; return `<div class="mrow"><span>${r.i} ${L(r.n)} <small style="color:${ra.c}">${L(ra.n)}</small></span><span class="pr">${it.val} 🪙</span>${btn}</div>`; }
function prideSheet(){ const sl = prideSlots(), list = prideList();
  let h = `<h3>🏛 ${L('Дім гордості')}</h3><p><b>${L(prideTitle())}</b> · ${L('Престиж {0}', prestige())}</p><p class="hint">${L('Гості й купці платять за огляд: {0} 🪙 щодня. Чим цінніші вироби, тим більше слави.', prideIncome())}</p>`;
  h += `<h4>${L('На вітрині ({0} з {1})', list.length, sl)}</h4>` + (list.length ? list.map(it => itemRow(it, `<button class="ghost" onclick="prideTake('${it.id}')">${L('Забрати')}</button>`)).join('') : `<p class="hint">${L('Вітрина порожня.')}</p>`);
  const inv = (S.items || []).slice().sort((a, b) => b.val - a.val);
  h += `<h4>${L('Твої вироби')}</h4>` + (inv.length ? inv.map(it => itemRow(it, list.length < sl ? `<button onclick="pridePut('${it.id}')">${L('Поставити на вітрину')}</button>` : '')).join('') : `<p class="hint">${L('Немає виробів. Зроби їх у Ювелірній майстерні.')}</p>`);
  if (list.length >= sl) h += `<p class="hint">${L('Більше місць на вітрині дає прокачка Дому гордості.')}</p>`;
  sheet(h + `<div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`, true); }
function pridePut(id){ const i = (S.items || []).findIndex(x => x.id === id); if (i < 0 || prideList().length >= prideSlots()) return; prideList().push(S.items.splice(i, 1)[0]); toast('🏛 ' + L('Виріб на вітрині')); save(); prideSheet(); }
function prideTake(id){ const i = prideList().findIndex(x => x.id === id); if (i < 0) return; (S.items = S.items || []).push(prideList().splice(i, 1)[0]); save(); prideSheet(); }
(function(){
  const _tap = tapBuilding; tapBuilding = function(b){ if (b.kind === 'pride' && !build) return prideSheet(); return _tap.apply(this, arguments); };
  const _nd = newDay; newDay = function(){ const r = _nd.apply(this, arguments); const inc = prideIncome(); if (inc > 0 && prideB()){ S.coins += inc; setTimeout(() => toast('🏛 ' + L('Гості Дому гордості заплатили {0} 🪙', inc), 3000), 3800); } return r; };
})();
// тест: ?test=23
function selfTest23(){ const out = []; S.coins = 5000; placeAuto('pride'); const b = prideB(); out.push('n=' + S.b.filter(x => x.kind === 'pride').length + ' built=' + !!b + ' slots=' + prideSlots());
  S.items = [{id: 'p1', k: 'vase', r: 0, val: 30, mat: 'stone'}, {id: 'p2', k: 'bowl', r: 2, val: 330, mat: 'jade'}, {id: 'p3', k: 'gemneck', r: 3, val: 1600, mat: 'gem'}, {id: 'p4', k: 'mtable', r: 1, val: 190, mat: 'marble'}];
  tapBuilding(b, 0, 0); out.push('sheet=' + /Дім гордості|Pride/.test($('sheet').innerHTML)); for (const id of ['p1', 'p2', 'p3', 'p4']) pridePut(id); out.push('shown=' + prideList().length + ' left=' + S.items.length + ' prestige=' + prestige() + ' title=' + prideTitle() + ' inc=' + prideIncome());
  b.lv = 2; pridePut('p4'); out.push('lv2 shown=' + prideList().length); const c0 = S.coins; newDay(); out.push('day coins +' + Math.round(S.coins - c0 + rentNow())); prideTake('p1'); out.push('take items=' + S.items.length);
  const sh = new URLSearchParams(location.search).get('shot'); if (sh){ $('menu').style.display = 'none'; const t = document.getElementById('tut'); if (t) t.remove(); if (sh === '1'){ sheet(); b.lv = +(new URLSearchParams(location.search).get('lv') || 1); syncBuildings(); rerender(); } else prideSheet(); }
  document.title = out.join(' | '); }
if (new URLSearchParams(location.search).get('test') === '23') setTimeout(() => { PICKED = 'bohdan'; rent('ledge'); setTimeout(selfTest23, 500); }, 300);
// підказка навчання завжди над нижніми кнопками, хоч би скільки рядків вони займали
setInterval(() => { const el = document.getElementById('tut'); if (!el || el.style.display === 'none') return; const bar = mode === 'minev' ? ($('mback') && $('mback').parentElement) : $('tools'); if (!bar) return;
  const r = bar.getBoundingClientRect(); if (!r.height) return; el.style.bottom = Math.max(10, innerHeight - r.top + 8) + 'px'; }, 300);
