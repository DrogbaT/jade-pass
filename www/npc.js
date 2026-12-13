// ===== Головний герой (вибір, бафи/дебафи), живі NPC, діалоги та квести =====
const HERO_MODS = {
  taras:  {sell: 1.25, hit: 0.6, coins: 50,
           plus: ['Продає на ринку на 25% дорожче', '+50 🪙 на старті'], minus: ['Слабкий удар у шахті (−40%)'],
           story: 'Колись скуповував камінь для Нефритової Палати і знає всі її хитрощі. Тепер торгує сам на себе.'},
  bohdan: {hit: 2, collapse: 0.7, eat: 1,
           plus: ['Подвійний удар кайлом', 'Обвали на 30% рідші'], minus: ['Їсть за двох: +1 їжа на день'],
           story: 'Першим спустився в штольню. У ніч Великого обвалу був бригадиром і досі винить себе.'},
  olena:  {conv: 1.4, ore: 1.3, farm: 0.8,
           plus: ['Теслярня й дровітня на 40% швидші', 'Більше руди в стінах (+30%)'], minus: ['Ферми ростуть на 20% повільніше'],
           story: 'Дочка каменяра з Броду. Втекла від шлюбу з Бродівським і ріже брили краще за будь-якого чоловіка.'},
  lev:    {gem: 1.8, geode: 2, hit: 0.8, coins: -40,
           plus: ['Самоцвіти трапляються в 1,8 раза частіше', 'Жеоди вдвічі частіше з самоцвітом'], minus: ['Удар слабший (−20%)', '−40 🪙 на старті'],
           story: 'Учився огранки в Столиці. Бачить камінь наскрізь і впізнає різьбу давніх Ші.'},
  stepan: {farm: 1.35, eat: -1, wood: 0.8,
           plus: ['Ферми на 35% швидші', 'Скромний: −1 їжа на день'], minus: ['Колоди рубаються на 20% повільніше'],
           story: 'Добряк у гумових чоботях. Знає, що золото в струмку вимиває вода зі старих ходів.'},
  mira:   {collapse: 0.4, stones: 1, sell: 0.9,
           plus: ['Обвали в 2,5 раза рідші', '+1 камінь у кожній стіні'], minus: ['Погано торгується: ціни −10%'],
           story: 'Ходить нічними стежками з ліхтарем. Шукає брата, що пішов углиб гори в рік Лихоманки.'},
  vasyl:  {hold: 3, upcost: 0.8, farm: 0.85,
           plus: ['Опора тримає на 3 м довше', 'Прокачка будівель на 20% дешевша'], minus: ['Ферми ростуть на 15% повільніше'],
           story: 'Будував підйомники в Порту Лазур. Після Великого обвалу сам накреслив кріплення, що тепер звуть Законом п’яти метрів.'},
  zakhar: {ore: 1.4, geode: 1.5, hit: 0.85,
           plus: ['Більше руди в стінах (+40%)', 'Жеоди в 1,5 раза частіше з самоцвітом'], minus: ['Удар слабший (−15%)'],
           story: 'Колишній рудознавець Нефритової Палати. Пішов, коли побачив, що Палата ховає справжні карти жил від артілей.'},
};
const HERO_ORDER = ['taras', 'bohdan', 'olena', 'lev', 'stepan', 'mira', 'vasyl', 'zakhar'];
function chooseHero(done){
  const el = document.createElement('div'); el.id = 'heroes';
  el.innerHTML = `<h1>${L('Хто ти?')}</h1><p class="sub">${L('Восьмеро прийшли в долину першими. Обери, за кого граєш: у кожного свої сильні й слабкі сторони.')}</p><div class="hgrid">${HERO_ORDER.map(k => { const m = HERO_MODS[k], h = HEROES[k]; return `<div class="hcard" data-k="${k}"><div class="hpic"><img src="assets/body_${k}.jpg" alt=""></div><div class="hinfo"><b>${h.name}</b><i>${h.role}</i><p>${m.story}</p><ul>${m.plus.map(t => `<li class="pl">▲ ${t}</li>`).join('')}${m.minus.map(t => `<li class="mi">▼ ${t}</li>`).join('')}</ul><button>${L('Обрати')}</button></div></div>`; }).join('')}</div>`;
  document.body.appendChild(el);
  el.onclick = (e) => { const c = e.target.closest('.hcard'); if (!c || !e.target.closest('button')) return; PICKED = c.dataset.k; el.remove(); toast(L('Ти граєш за: {0}', HEROES[PICKED].name)); done(); };
}

// ---------- NPC ----------
// хто живе на ділянці: кухарка, лісоруб, тесля, малий, вартовий + один зі старателів (не той, за кого граєш)
const QUESTS = {
  cook: [
    {t: 'Куліш на всіх', d: 'Принеси 10 овочів, зварю куліш на всю артіль.', give: {veg: 10}, pay: 0, lore: 'У Голодну зиму я варила з одного мішка картоплі на сорок ротів. Відтоді нікого не відпускаю голодним.'},
    {t: 'Свіжі яйця', d: 'Збудуй курник. Яйце вранці — і робітник копає до обіду.', has: 'coop', pay: 30, lore: 'Бродівські брали з мене оренду навіть за казан. Я пішла від них до вільних артілей.'},
    {t: 'Запас на зиму', d: 'Зима на Перевалі довга. Принеси 15 зерна в комору.', give: {grain: 15}, pay: 0, lore: 'Бережи погріб, синку. Перша зима відсіяла тих, хто думав лише про камінь.'},
  ],
  woodcutter: [
    {t: 'Перші колоди', d: 'Наруби 6 колод, хочу глянути, яке тут дерево.', give: {logs: 6}, pay: 0, lore: 'Ялина на схилах смолиста, тримає раму довго. Але росте вона повільно, ой повільно.'},
    {t: 'Тріски під казан', d: 'Постав дровітню, щоб обрізки не гнили.', has: 'woodshed', pay: 20, lore: 'Я рахував пні. Якщо рубатимемо так і далі, за десять років на схилах не лишиться жодного дерева.'},
    {t: 'Дрова на зиму', d: 'Принеси 10 дров. Ганна просила.', give: {wood: 10}, pay: 0, lore: 'Кажуть, у Лазурі ліс возять морем. Дорого, та, може, колись доведеться.'},
  ],
  carpenter: [
    {t: 'Майстерня', d: 'Збудуй теслярню. Без неї я просто старий з рубанком.', has: 'carpentry', pay: 30, lore: 'Моя рама тримає три тонни породи. Я перевіряв. Не питай як.'},
    {t: 'Бруси для рами', d: 'Принеси 3 бруси, зберу тобі добру раму.', give: {beams: 3}, pay: 0, lore: 'Після Великого обвалу сход постановив: опора кожні п\'ять метрів. Я тесав тієї осені без сну.'},
    {t: 'Глибше за всіх', d: 'Пройди в шахті 10 метрів і жодного разу без опори понад 5.', cond: () => S.mine.depth >= 10, prog: () => L('{0}/{1} м', S.mine.depth, 10), pay: 40, lore: 'Добре. Тепер скажу. Той пастух, що знайшов перший камінь і продав його за мішок солі… то був я. Жила відкрита вільною людиною, а не Палатою. Пам\'ятай це.'},
  ],
  kid: [
    {t: 'На цукерки', d: 'Дай 2 яйця, я їх виміняю на цукерки в корчмі!', give: {eggs: 2}, pay: 0, lore: 'А я бачив, як уночі якісь люди в зеленому шовку пересували межові кілки. Тільки нікому!'},
    {t: 'Ярмарок', d: 'Продай щось на ринку 5 разів. Я дивитимусь, як ти торгуєшся.', cond: () => S.st.sold >= 5, prog: () => `${Math.min(5, S.st.sold)}/5`, pay: 15, lore: 'Тарас каже: хто продає все одразу, той продає задарма. Ціна ж падає!'},
  ],
  guard: [
    {t: 'Огорожа', d: 'Принеси 5 породи, складу стінку біля входу в шахту.', give: {stone: 5}, pay: 0, lore: 'У Столиці я стеріг склади Палати. Відпустив одного хлопця з мішком каміння. Його мати голодувала. Мене вигнали.'},
    {t: 'Самоцвіт', d: 'Знайди в шахті самоцвіт і покажи мені. Хочу знати, чи варто тут вартувати.', give: {gem: 1}, pay: 0, lore: 'Справжній. Тепер до тебе прийдуть і злодії, і чиновники. Я буду поруч.'},
  ],
  _miner: [
    {t: 'П\'ять метрів', d: 'Пройди 5 метрів у шахті. Я подивлюсь, як ти тримаєш кайло.', cond: () => S.mine.depth >= 5, prog: () => L('{0}/{1} м', Math.min(5, S.mine.depth), 5), pay: 20, lore: 'У Сухому руслі ми копали без кріплення. Сімнадцять людей. Я був бригадиром.'},
    {t: 'Закон п\'яти метрів', d: 'Постав у шахті 2 опори.', cond: () => (S.st.sup || 0) >= 2, prog: () => `${Math.min(2, S.st.sup || 0)}/2`, pay: 25, lore: 'Ось так. Опора — це не витрата. Це люди, які ввечері повертаються до казана.'},
    {t: 'Що там, на двадцятому?', d: 'Кажуть, на 20 метрах натрапляють на старі ходи. Дійди туди.', cond: () => S.mine.depth >= 20, prog: () => L('{0}/{1} м', Math.min(20, S.mine.depth), 20), pay: 60, lore: 'Дубова рама з різьбою… Їй сотні років. Тут копали задовго до нас. Ші. Лев знатиме, що це означає.'},
  ],
};
// здача товару платить трохи більше за ринкову ціну (×1.2)
for (const list of Object.values(QUESTS)) for (const q of list) if (q.give) q.pay = Math.ceil(Object.entries(q.give).reduce((a, [k, n]) => a + RES[k].p * n, 0) * 1.2);

const IDLE = {
  cook: ['Голодний табір довго не тримається.', 'Найкращий куліш: картоплі й пшона порівну.', 'Дрова скінчаться — і мій казан холодний.'],
  woodcutter: ['Ялина любить, коли її рубають з розумом.', 'Сокира тупиться об смолу, а не об дерево.'],
  carpenter: ['Мовчи і тещи.', 'З колоди — брус, з бруса — рама, з рами — життя.'],
  kid: ['А в мене є новина! Але за цукерку.', 'Мама передала картоплю. Не всю, я трохи з\'їв.'],
  guard: ['Ніч тиха. Поки що.', 'Злодії впізнають мене по кроках.'],
  _miner: ['Слухай гору. Вона тріщить перед обвалом.', 'Кайло в руки, і пішли.'],
};
let NPCS_LIVE = [];
const SPR = {};
const POSES = [{lL: 12, lR: 0, arm: 13}, {lL: 3, lR: 3, arm: 0}, {lL: 0, lR: 12, arm: -13}, {lL: 3, lR: 3, arm: 0}, {lL: 0, lR: 0, arm: 0}];
function sprites(k){ if (SPR[k]) return SPR[k]; const out = POSES.map(p => { HPOSE = p; return heroSprite(k, 1.16); }); HPOSE = {lL: 0, lR: 0, arm: 0}; return SPR[k] = out; }
function minerKey(){ return S.hero === 'bohdan' ? 'mira' : 'bohdan'; }
function npcInit(){
  const keys = ['cook', 'woodcutter', 'carpenter', 'kid', 'guard', '_miner'];
  NPCS_LIVE = keys.map((q, i) => { const k = q === '_miner' ? minerKey() : q; const p = randSpot(i * 7 + 3) || [5, 5]; return {q, k, x: p[0], y: p[1], tx: p[0], ty: p[1], wait: Math.random() * 3, face: 1, ph: Math.random() * 6}; });
}
function walkable(x, y){ if (x < 2.3 || y < 2.3 || x > 9.7 || y > 9.7) return false; if (inMount(x, y)) return false; const l = cellLevel(x, y); if (l >= 6) return false; if (PLOT.riverLevel != null && l <= PLOT.riverLevel) return false; for (const b of BUILDINGS) if (x > b.x - 0.18 && x < b.x + b.fw + 0.12 && y > b.y - 0.18 && y < b.y + b.fd + 0.12) return false; for (const f of FIXED) if (x > f.rect[0] - 0.1 && x < f.rect[2] + 0.1 && y > f.rect[1] - 0.1 && y < f.rect[3] + 0.1) return false; if (nearEdge(x, y)) return false; return true; }
function nearEdge(x, y){ const l = cellLevel(x, y); for (const [dx, dy] of [[0.15, 0], [-0.15, 0], [0, 0.15], [0, -0.15]]){ const l2 = cellLevel(x + dx, y + dy); if (l2 !== l) return true; } return false; }
function randSpot(sd){ for (let t = 0; t < 60; t++){ const x = 2.5 + Math.random() * 7, y = 2.5 + Math.random() * 7; if (walkable(x, y)) return [x, y]; } return null; }
function stepNpc(n, dt){
  if (n.talking) return;
  if (!walkable(n.x, n.y)){ const p = randSpot(); if (p){ n.x = n.tx = p[0]; n.y = n.ty = p[1]; } return; }
  if (n.wait > 0){ n.wait -= dt; return; }
  const dx = n.tx - n.x, dy = n.ty - n.y, d = Math.hypot(dx, dy);
  if (d < 0.05){ n.wait = 2 + Math.random() * 5; // next target: short hop on the same level
    for (let t = 0; t < 20; t++){ const a = Math.random() * 6.283, r = 0.6 + Math.random() * 1.8; const x = n.x + Math.cos(a) * r, y = n.y + Math.sin(a) * r; if (walkable(x, y) && cellLevel(x, y) === cellLevel(n.x, n.y) && pathOk(n.x, n.y, x, y)){ n.tx = x; n.ty = y; break; } } return; }
  const v = 0.45 * dt, nx = n.x + dx / d * Math.min(v, d), ny = n.y + dy / d * Math.min(v, d);
  if (!walkable(nx, ny) || NPCS_LIVE.some(o => o !== n && Math.hypot(o.x - nx, o.y - ny) < 0.28 && Math.hypot(o.x - n.x, o.y - n.y) > Math.hypot(o.x - nx, o.y - ny))){ n.tx = n.x; n.ty = n.y; n.wait = 0.5; return; }
  const sxOld = P(n.x, n.y)[0], sxNew = P(nx, ny)[0]; if (Math.abs(sxNew - sxOld) > 0.01) n.face = sxNew > sxOld ? 1 : -1; n.x = nx; n.y = ny; n.ph += dt * 9;
}
function pathOk(x0, y0, x1, y1){ const l = cellLevel(x0, y0); for (let t = 0; t <= 1; t += 0.1){ const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; if (!walkable(x, y) || cellLevel(x, y) !== l) return false; } return true; }
function npcScreen(n){ const z = cellLevel(n.x, n.y) * LV; return P(n.x, n.y, z); }
const QCD = 120; // секунд між квестами одного NPC
const cdLeft = (k) => Math.max(0, Math.ceil(((S.q[k + '_cd'] || 0) - Date.now()) / 1000));
const mmss = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
function questState(n){ const list = QUESTS[n.q], i = S.q[n.q] || 0; const st = S.q[n.q + '_a']; if (i >= list.length) return 'done'; if (!st && cdLeft(n.q) > 0) return 'cd'; if (!st) return 'offer'; return questReady(list[i]) ? 'ready' : 'active'; }
function questReady(q){ if (q.give) return Object.entries(q.give).every(([k, v]) => S.res[k] >= v); if (q.has) return S.b.some(b => b.kind === q.has); return q.cond(); }
function questProg(q){ if (q.give) return Object.entries(q.give).map(([k, v]) => `${RES[k].i} ${Math.min(S.res[k], v)}/${v}`).join(' '); if (q.has) return S.b.some(b => b.kind === q.has) ? L('збудовано') : L('ще не збудовано'); return q.prog ? q.prog() : ''; }
function drawNpcs(c, dt, now){
  if (!NPCS_LIVE.length) return; for (const n of NPCS_LIVE) stepNpc(n, dt);
  // painter's order with buildings: a building in front of an NPC is drawn again over it, so nobody walks "on" a roof
  const items = NPCS_LIVE.map(n => ({d: n.x + n.y, n}));
  for (const bs of (window.BSPR || [])) if (NPCS_LIVE.some(n => { const [px, py] = npcScreen(n); return n.x + n.y < bs.d && px + 26 > bs.x && px - 26 < bs.x + bs.cv.width && py > bs.y && py - 100 < bs.y + bs.cv.height; })) items.push({d: bs.d, bs});
  items.sort((a, b) => a.d - b.d);
  for (const it of items){ if (it.bs){ c.drawImage(it.bs.cv, it.bs.x, it.bs.y); continue; } drawNpc(c, it.n, now); }
}
function drawNpc(c, n, now){
  const [px, py] = npcScreen(n); const fr = sprites(n.k); const walking = n.wait <= 0 && !n.talking && Math.hypot(n.tx - n.x, n.ty - n.y) > 0.05;
  const s = walking ? fr[Math.floor(n.ph / 1.6) % 4] : fr[4]; const bob = walking ? Math.abs(Math.sin(n.ph * 0.98)) * 2.5 : 0;
  const breathe = walking ? 1 : 1 + Math.sin(now / 520 + n.ph) * 0.018; const talkHop = n.talking ? Math.abs(Math.sin(now / 160)) * 3 : 0;
  c.beginPath(); c.ellipse(px + 3, py + 1, walking ? 18 : 20, 7, 0, 0, 6.283); c.fillStyle = 'rgba(30,15,10,.45)'; c.fill();
  c.save(); c.translate(px, py - bob - talkHop); c.scale(n.face, breathe); c.drawImage(s.cv, -s.ox / 2, -s.oy / 2, s.cv.width / 2, s.cv.height / 2); c.restore();
  const qs = questState(n); if (qs === 'offer' || qs === 'ready'){ const y = py - 92 + Math.sin(now / 250 + n.ph) * 4; c.beginPath(); c.arc(px, y, 15, 0, 6.283); c.fillStyle = qs === 'ready' ? '#7be08f' : '#f3c86a'; c.fill(); c.lineWidth = 3.5; c.strokeStyle = '#1c120b'; c.stroke(); c.font = '900 22px Rubik, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#1c120b'; c.fillText(qs === 'ready' ? '?' : '!', px, y + 1); }
  else if (qs === 'cd'){ const t = mmss(cdLeft(n.q)), y = py - 90; c.font = '900 15px Rubik, sans-serif'; const w = c.measureText(t).width + 30; c.beginPath(); c.roundRect(px - w / 2, y - 12, w, 24, 12); c.fillStyle = 'rgba(28,18,11,.82)'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#f3c86a'; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f3e3c3'; c.fillText('⏳ ' + t, px, y + 1); }
}
function hitNpc(sx, sy){ let best = null, bd = 1e9; for (const n of NPCS_LIVE){ const [px, py] = npcScreen(n); if (sx > px - 28 && sx < px + 28 && sy > py - 100 && sy < py + 8){ const d = Math.abs(sy - (py - 45)); if (d < bd){ bd = d; best = n; } } } return best; }
function talk(n){
  S.st.talk = (S.st.talk || 0) + 1; n.talking = true; const h = HEROES[n.k]; const list = QUESTS[n.q]; const i = S.q[n.q] || 0; const qs = questState(n); const q = list[i];
  const said = (S.q[n.q + '_lore'] || []); let body;
  if (qs === 'offer') body = `<p class="say">${qq(q.d)}</p><p class="hint">${L('Завдання')}: <b>${q.t}</b> · ${L('нагорода {0} 🪙', q.pay)}</p><div class="row"><button onclick="takeQ('${n.q}')">${L('Взятися')}</button><button class="ghost" onclick="closeTalk()">${L('Не зараз')}</button></div>`;
  else if (qs === 'active') body = `<p class="say">${qq(pick2(IDLE[n.q]))}</p><p class="hint">${L('Завдання')}: <b>${q.t}</b> — ${q.d}<br>${L('Прогрес')}: ${questProg(q)}</p><div class="row"><button class="ghost" onclick="closeTalk()">${L('Бувай')}</button></div>`;
  else if (qs === 'ready') body = `<p class="say">${qq(q.give ? L('О, приніс! Давай сюди.') : L('Бачу, зроблено. Дякую.'))}</p><p class="hint">${L('«{0}» виконано', q.t)} · ${questProg(q)}</p><div class="row"><button onclick="turnQ('${n.q}')">${L('Здати (+{0} 🪙)', q.pay)}</button></div>`;
  else if (qs === 'cd') body = `<p class="say">${qq(pick2(IDLE[n.q]) + ' ' + L('Приходь трохи згодом, матиму для тебе нову справу.'))}</p><p class="hint">${L('Наступне завдання через')} ⏳ ${mmss(cdLeft(n.q))}</p><div class="row"><button class="ghost" onclick="closeTalk()">${L('Бувай')}</button></div>`;
  else body = `<p class="say">${qq(pick2(IDLE[n.q]))}</p><p class="hint">${L('Усі завдання виконано.')}</p><div class="row"><button class="ghost" onclick="closeTalk()">${L('Бувай')}</button></div>`;
  const story = said.length ? `<details><summary>${L(h.fem ? 'Що вона розповідала ({0})' : 'Що він розповідав ({0})', said.length)}</summary>${said.map(t => `<p class="hint">${qq(t)}</p>`).join('')}</details>` : '';
  sheet(`<div class="talk"><img src="${faceOf(n.k)}"><div><h3>${h.name}</h3><small>${h.role.replace(/^NPC-/, '')}</small></div></div>${body}${story}`);
}
const pick2 = (a) => a[Math.floor(Math.random() * a.length)];
function closeTalk(){ sheet(); for (const n of NPCS_LIVE) n.talking = false; }
function takeQ(k){ S.q[k + '_a'] = true; save(); closeTalk(); toast(L('Завдання взято')); }
function turnQ(k){ const list = QUESTS[k], i = S.q[k] || 0, q = list[i]; if (!questReady(q)){ toast(L('Ще не готово')); return; }
  if (q.give) for (const [r, v] of Object.entries(q.give)) S.res[r] -= v; S.coins += q.pay; S.q[k] = i + 1; S.q[k + '_a'] = false; S.q[k + '_cd'] = Date.now() + QCD * 1000; (S.q[k + '_lore'] = S.q[k + '_lore'] || []).push(q.lore);
  const n = NPCS_LIVE.find(o => o.q === k); S.log.push(L('День {0}: {1} — «{2}» виконано.', S.day, HEROES[n.k].name, q.t)); save(); hud();
  sheet(`<div class="talk"><img src="${faceOf(n.k)}"><div><h3>${HEROES[n.k].name}</h3><small>+${q.pay} 🪙</small></div></div><p class="say">${qq(q.lore)}</p><div class="row"><button onclick="closeTalk()">${L('Далі')}</button></div>`); }
function selfTest5(){ const out = []; try {
  out.push('hero=' + S.hero + ' sell×' + MOD().sell + ' gem×' + MOD().gem, 'npcs=' + NPCS_LIVE.map(n => n.k).join(','));
  let moved = 0; const p0 = NPCS_LIVE.map(n => [n.x, n.y]); for (let t = 0; t < 400; t++) for (const n of NPCS_LIVE) stepNpc(n, 0.1); NPCS_LIVE.forEach((n, i) => { if (Math.hypot(n.x - p0[i][0], n.y - p0[i][1]) > 0.1) moved++; }); out.push('moved=' + moved);
  out.push('allWalkable=' + NPCS_LIVE.every(n => walkable(n.x, n.y)));
  const cook = NPCS_LIVE.find(n => n.q === 'cook'); cook.wait = 99; const [px, py] = npcScreen(cook); const hit = hitNpc(px, py - 40); out.push('hit=' + (hit && hit.q)); talk(cook); out.push('offer=' + /Взятися/.test($('sheet').innerHTML)); takeQ('cook'); S.res.veg = 12; out.push('state=' + questState(cook)); turnQ('cook'); out.push('after veg=' + S.res.veg + ' q=' + S.q.cook + ' coins=' + S.coins, 'cd=' + questState(cook) + ' ' + cdLeft('cook') + 's'); S.q.cook_cd = Date.now() - 1; out.push('afterCd=' + questState(cook));
  closeTalk(); S.mine.depth = 6; const m = NPCS_LIVE.find(n => n.q === '_miner'); talk(m); takeQ('_miner'); out.push('miner=' + questState(m));
} catch (e){ out.push('ERR ' + e.stack.replace(/\n/g, ' ').slice(0, 300)); } document.title = out.join(' | '); }
function selfTest7(){ const out = []; let bad = 0, lvlChange = 0; const l0 = NPCS_LIVE.map(n => cellLevel(n.x, n.y));
  for (let t = 0; t < 3000; t++) for (const n of NPCS_LIVE){ stepNpc(n, 0.1); for (const b of BUILDINGS) if (n.x > b.x && n.x < b.x + b.fw && n.y > b.y && n.y < b.y + b.fd) bad++; if (inMount(n.x, n.y)) bad++; }
  NPCS_LIVE.forEach((n, i) => { if (cellLevel(n.x, n.y) !== l0[i]) lvlChange++; });
  out.push('insideBuildingOrRock=' + bad, 'levelJumps=' + lvlChange);
  // staging for the screenshot: one NPC tucked behind a hut, one walking in front
  const b = S.b.find(o => o.kind === 'wcHut') || S.b[0]; const n0 = NPCS_LIVE[0]; n0.x = n0.tx = b.x + 0.5; n0.y = n0.ty = b.y - 0.3; n0.wait = 999; n0.talking = true;
  document.title = out.join(' | ');
  setTimeout(() => { const c = ctx; setCtx(c); for (const [i, k] of ['woodcutter', 'carpenter', 'cook'].entries()) sprites(k).forEach((s, j) => { const x = 60 + j * 70, y = 110 + i * 120; c.fillStyle = 'rgba(243,227,195,.9)'; c.fillRect(x - 32, y - 100, 64, 108); c.drawImage(s.cv, x - s.ox / 2, y - s.oy / 2, s.cv.width / 2, s.cv.height / 2); }); paused = true; }, 600);
}

// ---------- активні завдання ----------
function activeQuests(){ if (!S || !S.q) return []; const out = []; for (const n of NPCS_LIVE){ if (!S.q[n.q + '_a']) continue; const q = (QUESTS[n.q] || [])[S.q[n.q] || 0]; if (q) out.push({n, q}); } return out; }
function questsSheet(){ const a = activeQuests();
  sheet(`<h3>📋 ${L('Активні завдання')}</h3>` + (a.length ? a.map(({n, q}) => { const h = HEROES[n.k] || {}; const ok = questReady(q);
    return `<div class="lvbox"><b>${q.t}</b> <small>· ${h.name || ''}</small><p class="hint">${q.d}</p><p>${questProg(q)} ${ok ? '✅ ' + L('можна здавати') : ''}</p><p class="hint">${L('нагорода {0} 🪙', q.pay)}</p></div>`; }).join('') : `<p class="hint">${L('Немає взятих завдань. Підійди до жителя зі знаком «!».')}</p>`) +
    (window.chapterSheet ? `<div class="row"><button onclick="chapterSheet()">📖 ${L('Цілі глави')}</button><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>` : `<div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`)); }
