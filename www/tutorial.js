// ===== Навчання через лор: вступ, провідники-NPC, кроки з нагородами, Літопис =====
const FACE = {};
const PHOTO_FACE = ['taras', 'bohdan', 'olena', 'lev', 'stepan', 'mira', 'vasyl', 'zakhar'];
function faceOf(k){ if (FACE[k]) return FACE[k]; if (PHOTO_FACE.includes(k)) return FACE[k] = 'assets/face_' + k + '.jpg'; const s = heroSprite(k, 1.6); const c = document.createElement('canvas'); c.width = 120; c.height = 120; const x = c.getContext('2d');
  x.fillStyle = '#e8c890'; x.beginPath(); x.arc(60, 60, 58, 0, 6.283); x.fill(); x.save(); x.beginPath(); x.arc(60, 60, 56, 0, 6.283); x.clip(); const hh = s.cv.height; const hk = (HEROES[k] && HEROES[k].h) || 1; x.drawImage(s.cv, 60 - s.ox, 112 - s.oy + hh * 0.42 - (hk < 1 ? 0.58 * hh * (1 / hk - 1) : 0)); x.restore(); x.lineWidth = 5; x.strokeStyle = '#1c120b'; x.beginPath(); x.arc(60, 60, 57, 0, 6.283); x.stroke(); return FACE[k] = c.toDataURL(); }

const INTRO = [
  {who: 'taras', name: 'Тарас, торговець', t: 'Перевал завжди був тихим місцем: пастухи, кілька хат і корчма на шляху до Столиці. Та одного дня пастух продав купцеві з Лазуру зелений камінь зі струмка. Через місяць у долині стояло п\'ятсот наметів.'},
  {who: 'cook', name: 'Ганна, кухарка', t: 'Нефрит не їстівний, синку. Хліб сюди возять з низин, і він дорогий. Ситий табір копає вдвічі веселіше, а голодний розбігається до сусіда, в якого казан повніший.'},
  {who: 'bohdan', name: 'Богдан, старатель', t: 'А шахта їсть дерево швидше, ніж люди хліб. Кожні п\'ять метрів штольні тримає рама з брусів, бо інакше стеля сяде тобі на голову. Орендуй ділянку на околиці, і почнемо твою артіль.'},
];
// кроки навчання: хто говорить, що сказати, як перевірити, що підсвітити, нагорода
const STEPS = [
  {who: 'cook', t: 'Спершу їжа. Відкрий «Магазин» і постав Город. Картопля росте навіть на камені.', ok: () => S.b.some(b => b.kind === 'garden'), hl: 'shopb', pay: 30},
  {who: 'cook', t: 'Коли над городом з\'явиться картопля, тапни по ній і збери урожай.', ok: () => S.st.col > 0, arrow: () => { const b = S.b.find(o => o.kind === 'garden'); return b && topOf(b); }, pay: 20},
  {who: 'woodcutter', t: 'Я Микола, лісоруб. Без колод не буде ні опор, ні дров. Постав Хату лісоруба.', ok: () => S.b.some(b => b.kind === 'wcHut'), hl: 'shopb', pay: 30},
  {who: 'carpenter', t: 'А я Іван, тесля. З колоди я витешу брус, а з брусів збираю раму для шахти. Збудуй Теслярню.', ok: () => S.b.some(b => b.kind === 'carpentry'), hl: 'shopb', pay: 40},
  {who: 'bohdan', t: 'Тепер ходімо під землю. Тапни по входу в шахту.', ok: () => mode === 'minev', arrow: () => P(2.1, PLOT.mine.y, PLOT.mine.lvl * LV + 110), pay: 0},
  {who: 'bohdan', t: 'Бачиш камені в стіні? Бий по кожному кілька разів, поки не випаде. Самоцвіти трапляються рідко, а жеоди частіше, і всередині може щось бути.', ok: () => S.st.clr > 0, pay: 20},
  {who: 'bohdan', t: 'Стіна чиста. Тепер бий просто по породі. Вона піде тріщинами й обвалиться, і ти пройдеш на метр глибше.', ok: () => S.mine.depth > 0, pay: 20},
  {who: 'carpenter', t: 'Не забувай про кріплення! Постав опору з бруса. Вона тримає 4 м уперед, далі порода стоїть сама ще 7–12 м, а потім може статися обвал.', ok: () => S.mine.sup > 0, hl: 'sup', pay: 30, help: () => { if (S.res.beams < 1) S.res.beams = 1; }},
  {who: 'taras', t: 'Породу й камінь продавай на Ринку. Тільки не все одразу: коли продаєш багато одного товару, ціна падає.', ok: () => S.st.sold > 0, hl: 'mktb', pay: 30, need: 'plotv', back: true},
  {who: 'kid', t: 'Бачиш знаки «!» над людьми? Тапни по комусь із нас і візьми завдання. За них платять!', ok: () => Object.entries(S.q).some(([k, v]) => v === true || (typeof v === 'number' && v > 0)), pay: 20, need: 'plotv'},
  {who: 'cook', t: 'Останнє, синку. Без дров мій казан холодний, а щодня треба хоч поліно. Постав Дровітню, і вона колотиме колоди на дрова.', ok: () => S.b.some(b => b.kind === 'woodshed'), hl: 'shopb', pay: 40, need: 'plotv'},
];
let LORE = `<p>Перевал завжди був тихим місцем: пастухи, кілька хат і корчма на шляху до Столиці. Усе змінилося, коли пастух продав купцеві з Лазуру зелений камінь, знайдений у струмку. Через місяць у долині стояло п'ятсот наметів.</p>
<h4>Чим живе селище</h4><p>Нефрит не їстівний, а хліб у Перевалі возять з низин, тому він дорогий. Хто кмітливіший, той розбиває город просто біля халупи. Картопля росте на кам'янистій землі, а пшеницю сіють на терасах, де менше вітру. Ганна каже, що найкращий куліш виходить, коли картоплі й пшона порівну.</p>
<p>Робітники снідають до світанку, обідають у шахті з вузликів і вечеряють разом. Ситий табір копає вдвічі веселіше, а голодний довго не тримається.</p>
<h4>Ліс, вода й тесля</h4><p>Шахта їсть дерево швидше, ніж люди хліб: кожні п'ять метрів штольні тримає рама з брусів. Тому за кожним табором стоїть хата лісоруба, а під навісом стукає тесля. Тріски й обрізки йдуть під казан. Хто купує кріплення в місті, той платить утричі.</p>
<p>Вода на Перевалі є лише в струмках, і влітку її не вистачає. Багатші табори ставлять водонапірну вежу або копають криницю, щоб поливати грядки. Під склом теплиць овочі ростуть навіть тоді, коли з перевалу дме суховій.</p>
<h4>Люди</h4>
<p>Тарас торгує всім, що можна зважити.</p><p>Богдан першим спустився в штольню.</p><p>Ганна варила для трьох артілей, і жодна не розорилась з голоду.</p><p>Микола валить ялини на схилах і носить сокиру на плечі навіть у корчмі.</p><p>Іван тесля, і з його рам ще жодна не тріснула.</p>`;

function tutBox(){ let el = document.getElementById('tut'); if (!el){ el = document.createElement('div'); el.id = 'tut'; document.body.appendChild(el); } return el; }
let tutShown = -1;
function tutTick(){
  const el = tutBox(); document.querySelectorAll('.pulse').forEach(e => e.classList.remove('pulse'));
  if (!S || !S.plot || mode === 'start' || mode === 'menu' || mode === 'worldv' || mode === 'cityv' || S.tut >= STEPS.length){ el.style.display = 'none'; return; }
  const st = STEPS[S.tut];
  if (st.ok()){ S.coins += st.pay; if (st.pay) toast(L('Нагорода: +{0} 🪙', st.pay)); S.tut++; save(); tutShown = -1; if (S.tut >= STEPS.length){ el.style.display = 'none'; sheet(`<h3>${L('Артіль зібрано!')}</h3><p>${L('Ти навчився всього, що треба на перший час. Далі сам: годуй людей, кріпи штольню й шукай самоцвіти.')}</p><p class="hint">${L('У «Літописі» (📜) записана історія Перевалу.')}</p><div class="row"><button onclick="sheet()">${L('До роботи')}</button></div>`); } return; }
  if (st.help) st.help();
  const wrongScreen = (st.need && st.need !== mode) || (!st.need && S.tut >= 5 && S.tut <= 7 && mode !== 'minev');
  if (tutShown !== S.tut){ tutShown = S.tut; el.innerHTML = `<img src="${faceOf(st.who)}"><div><b>${HEROES[st.who].name}</b><span>${st.t}</span><small>${L('Крок {0} з {1}', S.tut + 1, STEPS.length)}${st.pay ? ' · ' + L('нагорода {0} 🪙', st.pay) : ''}</small></div>`; }
  el.style.display = 'flex'; el.classList.toggle('low', mode === 'minev');
  if (st.hl && !wrongScreen){ const t = document.getElementById(st.hl); if (t) t.classList.add('pulse'); }
  if (wrongScreen){ const t = document.getElementById(mode === 'minev' ? 'mback' : null); if (t) t.classList.add('pulse'); }
}
setInterval(tutTick, 400);
// стрілка-підказка на карті (малюється поверх кадру)
function tutArrow(c, now){ if (!S || S.tut >= STEPS.length || mode !== 'plotv' || placing || drag) return; const st = STEPS[S.tut]; if (!st.arrow) return; const p = st.arrow(); if (!p) return; const y = p[1] - 70 + Math.sin(now / 200) * 10;
  c.save(); c.translate(p[0], y); c.beginPath(); c.moveTo(-22, -40); c.lineTo(22, -40); c.lineTo(22, 0); c.lineTo(40, 0); c.lineTo(0, 40); c.lineTo(-40, 0); c.lineTo(-22, 0); c.closePath(); c.fillStyle = '#f3c86a'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#1c120b'; c.stroke(); c.restore(); }
// вступ перед вибором ділянки
function intro(done){ let i = 0; const el = document.createElement('div'); el.id = 'intro'; document.body.appendChild(el);
  const draw = () => { const p = INTRO[i]; el.innerHTML = `<div class="ib"><img src="${faceOf(p.who)}"><b>${p.name}</b><p>${p.t}</p><div class="row"><button class="ghost" id="iskip">${L('Пропустити')}</button><button id="inext">${i < INTRO.length - 1 ? L('Далі') : L('Обрати героя')}</button></div><small>${i + 1} / ${INTRO.length}</small></div>`;
    el.querySelector('#inext').onclick = () => { i++; if (i >= INTRO.length){ el.remove(); done(); } else draw(); }; el.querySelector('#iskip').onclick = () => { el.remove(); done(); }; };
  draw(); }
