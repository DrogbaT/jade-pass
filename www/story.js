// ===== Сюжет чотирьох глав: цілі, події, вибори, знахідки в шахті, відкриття міст, фінали =====
const STORY_Q = new URLSearchParams(location.search);
const STORY_OFF = STORY_Q.has('test') && STORY_Q.get('test') !== '22' || STORY_Q.has('demo') || STORY_Q.has('supshot') || STORY_Q.has('advshot') || STORY_Q.has('placeshot');
const TXT = (s) => (typeof L === 'function' ? L(s) : s);
function SC(){ if (!S.ch) S.ch = {n: 1, seen: {}, flags: {}, good: [], soldIn: {}}; const c = S.ch; c.seen = c.seen || {}; c.flags = c.flags || {}; c.good = c.good || []; c.soldIn = c.soldIn || {}; return c; }
const questsDone = () => Object.keys(QUESTS).reduce((a, k) => a + (typeof S.q[k] === 'number' ? S.q[k] : 0), 0);
const buyoutCost = () => PLOT_RULES[S.plot].rent * 200;
const hasMaster = () => (S.items || []).some(i => i.r >= 3);
// міста, що відкриваються главами
const TOWN_CH = {yar: 2, lazur: 3, han: 4};
const townLocked = (k) => !STORY_OFF && S && S.plot && TOWN_CH[k] && SC().n < TOWN_CH[k];

const CHAPTERS = [
  {title: 'Перевал: вижити', reward: 300,
    intro: [{who: 'bohdan', t: 'Артіль у нас є, тепер треба вистояти. Бродівські чекають оренду щодня, а гора чекає, коли ми схибимо. Прокачай хоч одну будівлю, пробий тридцять метрів і допоможи людям у таборі.'}],
    goals: [
      {t: 'Прокачай будь-яку будівлю до 2-го рівня', ok: () => S.b.some(b => (b.lv || 1) >= 2)},
      {t: 'Пробий 30 м штольні', ok: () => S.mine.depth >= 30, prog: () => [Math.min(S.mine.depth, 30), 30]},
      {t: 'Виконай 6 завдань мешканців', ok: () => questsDone() >= 6, prog: () => [Math.min(questsDone(), 6), 6]}],
    outro: [{who: 'mira', t: 'Бачили ту раму на двадцятому метрі? Ні наш тесля, ні Бродівські такої не ставили. Дуб почорнів, як камінь, і на ньому різьба. Хтось копав цю гору задовго до нас.'},
      {who: 'taras', t: 'А тим часом на шляху пил. Зелений шовк, печатки, охорона. Палата їде, друзі. Їде до нас.'}]},
  {title: 'Золотий Яр: Палата приходить', reward: 800,
    intro: [{who: 'gao', t: 'Мир вашому табору. Я Ґао Лінь, інспектор Нефритової Палати. Указом двору весь зелений камінь належить імператорові. Відтепер ви продаєте нефрит лише Палаті, за твердою ціною. Це для вашого ж блага.'},
      {who: 'jadwiga', t: 'Чули, дорогенькі? Часи неспокійні. Захищати вас від Палати недешево, тож оренда тепер у півтора раза вища. Або викупіть ділянку, якщо маєте чим.'},
      {who: 'taras', t: 'Палата спершу купує, потім забирає. Я знаю, бо колись сам був її скупником. Шлях до Золотого Яру відкритий: там хліб на вагу золота, а наш товар у ціні. Збираймо на викуп.'}],
    goals: [
      {t: 'Продай товар у Золотому Яру', ok: () => (SC().soldIn.yar || 0) > 0},
      {t: 'Викупи ділянку в Бродівських', ok: () => !!SC().flags.owned, act: () => `<button onclick="buyPlot()">🏡 ${L('Викупити за {0} 🪙', buyoutCost())}</button>`},
      {t: 'Пробий 70 м штольні', ok: () => S.mine.depth >= 70, prog: () => [Math.min(S.mine.depth, 70), 70]},
      {t: 'Прокачай будь-яку будівлю до 3-го рівня', ok: () => S.b.some(b => (b.lv || 1) >= 3)}],
    outro: [{who: 'olena', t: 'Ділянка наша. Бачили б ви обличчя Ядвіги, коли я поклала гроші на стіл. Колись мене хотіли віддати за її сина, а тепер вона підписує мені купчу.'},
      {who: 'guard', t: 'Палата цього не забуде. Самоцвіти без печатки тепер можна збути лише за морем, у Лазурі. Я знаю ті стежки. Колись сам їх стеріг.'}]},
  {title: 'Порт Лазур: море й контрабанда', reward: 1500,
    intro: [{who: 'guard', t: 'Порт Лазур відкритий. Купці там платять за красу, а не за сирий камінь. Зроби добрі вироби, і їх розхоплять.'},
      {who: 'woodcutter', t: 'І ще одне. Ліс на схилах рідшає. Я рубаю вже за третім гребенем. Колись колоди возитимуть з Лазуру морем, і будуть вони недешеві.'}],
    goals: [
      {t: 'Дійди до Глибокого ярусу (120 м)', ok: () => S.mine.depth >= 120, prog: () => [Math.min(S.mine.depth, 120), 120]},
      {t: 'Зроби 4 вироби якості «Добрий» або краще', ok: () => SC().good.length >= 4, prog: () => [Math.min(SC().good.length, 4), 4]},
      {t: 'Продай виріб у Порту Лазур', ok: () => (SC().soldIn.lazur_item || 0) > 0},
      {t: 'Збудуй Дім гордості й виклади 5 виробів', ok: () => (S.pride || []).length >= 5, prog: () => [Math.min((S.pride || []).length, 5), 5]}],
    outro: [{who: 'lev', t: 'Знаки на стінах складаються в карту. Ші йшли за жилою до самого серця хребта. Там їхній останній зал.'},
      {who: 'gao', t: 'Ви розумніші, ніж я думав. Тому Палата подала позов: уся гора імператорська. Суд відбудеться в Столиці, під час Імператорського конкурсу різьбярів. Приїжджайте, якщо наважитесь.'}]},
  {title: 'Столиця Хань: суд за гору', reward: 3000,
    intro: [{who: 'carpenter', t: 'Я довго мовчав. Той пастух, що знайшов перший камінь і продав його за мішок солі, це я. Жилу відкрила вільна людина, а не Палата. Я скажу це на суді.'},
      {who: 'taras', t: 'Переможець конкурсу різьбярів має право на прохання до двору. Потрібен шедевр, такий, щоб сам імператор замовк. І потрібно дійти до серця гори, щоб знати, за що ми б\'ємось.'}],
    goals: [
      {t: 'Дійди до Нефритового серця (250 м)', ok: () => S.mine.depth >= 250, prog: () => [Math.min(S.mine.depth, 250), 250]},
      {t: 'Прокачай будь-яку будівлю до 5-го рівня', ok: () => S.b.some(b => (b.lv || 1) >= 5)},
      {t: 'Збери престиж 3000 у Домі гордості', ok: () => (S.pride || []).reduce((a, i) => a + i.val, 0) >= 3000 || !!SC().flags.end, prog: () => [Math.min((S.pride || []).reduce((a, i) => a + i.val, 0), 3000), 3000]},
      {t: 'Створи виріб якості «Шедевр»', ok: () => hasMaster() || !!SC().flags.contest},
      {t: 'Представ шедевр на конкурсі в Столиці Хань', ok: () => !!SC().flags.contest}],
    outro: null}
];

// події: умова, сцена (останній рядок може мати вибір)
const EVENTS = [
  {id: 'collapse', ch: 1, cond: () => S.mine.depth >= 8 || S.day >= 4, lines: [{who: 'kid', t: 'Біда! На сусідній ділянці обвал! Там троє людей під завалом!'},
    {who: 'bohdan', t: 'Як тоді, в Сухому руслі... Ні, цього разу всі вийдуть. Мені треба два бруси на раму, щоб підперти стелю. Даси?', opts: [
      {t: 'Віддати 2 бруси', need: () => S.res.beams >= 2, fn: () => { S.res.beams -= 2; SC().flags.kind = (SC().flags.kind || 0) + 1; S.coins += 120; toast(L('Людей врятовано! Сусіди віддячили: +120 🪙'), 3500); S.log.push(L('День {0}: врятували сусідів з-під завалу.', S.day)); }},
      {t: 'Брусів немає, не можу', fn: () => { S.morale = Math.min(S.morale || 1, 0.8); toast(L('Богдан пішов рятувати сам. Табір похмурий.'), 3500); S.log.push(L('День {0}: обвал у сусідів, допомогти не змогли.', S.day)); }}]}]},
  {id: 'find20', ch: 1, cond: () => S.mine.depth >= 20, mine: true, lines: [{who: 'bohdan', t: 'Стоп! Кайло вдарило в дерево. Тут, на двадцятому метрі, стара дубова рама, вся в різьбі. Вона старша за будь-який табір у долині.'},
    {who: 'carpenter', t: 'Таких рам ніхто вже не ставить. Шип без жодного цвяха, і досі тримає. Хто б це не робив, він знав гору краще за нас.'}], after: () => S.log.push(L('День {0}: на 20 м знайшли різьблену раму, старшу за всі табори.', S.day))},
  {id: 'petryk', ch: 2, cond: () => S.day >= (SC().seen.ch2day || 0) + 1, lines: [{who: 'kid', t: 'Я бачив уночі людей у зеленому шовку! Вони переставляли межові кілки біля Сухого русла. Тихо так, з ліхтарем під полою.'}], after: () => S.log.push(L('День {0}: Петрик бачив, як люди Палати вночі переставляли кілки.', S.day))},
  {id: 'vein', ch: 2, cond: () => S.mine.depth >= 45 || S.day >= (SC().seen.ch2day || 0) + 2, lines: [{who: 'gao', t: 'Ваша жила багата. Палата готова купити право на неї просто зараз: шістсот монет, чесно й одразу. Ви й далі копатимете, але руда відтепер траплятиметься рідше. Що скажете?',
    opts: [{t: 'Продати жилу Палаті (+600 🪙)', fn: () => { S.coins += 600; SC().flags.soldVein = true; SC().flags.palace = (SC().flags.palace || 0) + 1; toast(L('Жила тепер Палатська. Руди в стінах менше.'), 3500); S.log.push(L('День {0}: продали право на жилу Палаті.', S.day)); }},
      {t: 'Лишити жилу собі', fn: () => { SC().flags.free = (SC().flags.free || 0) + 1; toast(L('Жила твоя. Оренда лишається високою, доки не викупиш ділянку.'), 3500); S.log.push(L('День {0}: відмовили Палаті й лишили жилу собі.', S.day)); }}]}]},
  {id: 'smuggle', ch: 3, cond: () => S.day >= (SC().seen.ch3day || 0) + 1, lines: [{who: 'guard', t: 'Є стежка до Лазуру повз митницю. Камінь без печатки там піде на третину дорожче. Але якщо Палата дізнається, буде штраф. Ведемо чи йдемо чесно?',
    opts: [{t: 'Контрабандна стежка (+30% у Лазурі)', fn: () => { SC().flags.smuggle = true; SC().flags.free = (SC().flags.free || 0) + 1; toast(L('Самоцвіти й вироби в Лазурі тепер дорожчі на 30%.'), 3500); S.log.push(L('День {0}: Остап відкрив контрабандну стежку.', S.day)); }},
      {t: 'Чесно, з печаткою', fn: () => { SC().flags.palace = (SC().flags.palace || 0) + 1; S.coins += 150; toast(L('Палата оцінила чесність: +150 🪙'), 3500); S.log.push(L('День {0}: торгуємо з печаткою Палати.', S.day)); }}]}]},
  {id: 'signs45', ch: 3, cond: () => S.mine.depth >= 90, mine: true, lines: [{who: 'lev', t: 'Подивись на стіну. Це не тріщини, це різьба Ші. Я бачив такі знаки в книгах у Столиці. Стрілка, жила, і число... Вони рахували глибину.'}], after: () => S.log.push(L('День {0}: Лев прочитав знаки Ші на 90 м.', S.day))},
  {id: 'brother60', ch: 3, cond: () => S.mine.depth >= 120, mine: true, lines: [{who: 'mira', t: 'Цей знак... Його видряпав мій брат. Він завжди так малював ліхтар, три промені. Він дійшов сюди і пішов глибше. Я знайду його слід.'}], after: () => S.log.push(L('День {0}: на 120 м Міра знайшла знак свого брата.', S.day))},
  {id: 'fine', ch: 4, cond: () => SC().flags.smuggle, lines: [{who: 'gao', t: 'Наші люди в Лазурі бачили ваш камінь без печатки. Штраф двісті монет. Палата ввічлива, але пам\'ятає все.'}], after: () => { S.coins -= 200; S.log.push(L('День {0}: Палата оштрафувала артіль за контрабанду.', S.day)); }},
  {id: 'hall120', ch: 4, cond: () => S.mine.depth >= 250, mine: true, lines: [{who: 'mira', t: 'Зал Ші. Недорізьблені статуї, і всі дивляться на одну колону з чистого нефриту. Тут лист мого брата: «Жила тримає гору. Хто вибере її всю, обвалить хребет. Ші це зрозуміли й пішли».'},
    {who: 'lev', t: 'Значить, Ші не зникли. Вони просто вчасно зупинились. А Палата хоче вибрати все.'}], after: () => { SC().flags.hall = true; S.log.push(L('День {0}: знайшли зал Ші. Жила тримає гору.', S.day)); }}
];
const ENDINGS = [
  {k: 'free', t: 'Вільна гора', who: 'bohdan', line: 'Гора лишається за Артільним сходом. Кожен, хто має кайло й ставить опори, може копати. Палата поїхала ні з чим.', reward: () => { SC().flags.endFree = true; S.coins += 1000; }, perk: 'Оренди більше немає, а Сход дав 1000 🪙.'},
  {k: 'palace', t: 'Гора Палати', who: 'gao', line: 'Гора імператорська, а ваша артіль стала її першим підрядником. Палата платить щедро і стежить за кожним каменем.', reward: () => { SC().flags.endPalace = true; S.coins += 2500; }, perk: 'Палата виплатила 2500 🪙.'},
  {k: 'accord', t: 'Спільна угода', who: 'mira', line: 'Ви поклали на стіл лист мого брата. Жилу-опору не чіпає ніхто, ні артілі, ні Палата. Решту гори ділять чесно, а зал Ші стає святим місцем.', reward: () => { SC().flags.endAccord = true; S.coins += 1500; }, perk: 'Угода дала 1500 🪙, а самоцвіти трапляються частіше.'}
];

// ---- сцени ----
let SCENE = null;
function playScene(lines, done){ SCENE = true; let i = 0; const el = document.createElement('div'); el.id = 'intro'; el.className = 'story'; document.body.appendChild(el);
  const end = () => { el.remove(); SCENE = null; if (done) done(); save(); hud(); };
  const draw = () => { const p = lines[i], h = HEROES[p.who]; const last = i >= lines.length - 1;
    const btns = p.opts ? p.opts.map((o, j) => `<button data-o="${j}" ${o.need && !o.need() ? 'disabled' : ''}>${L(o.t)}</button>`).join('') : `<button id="inext">${last ? L('Далі') : L('Далі')} →</button>`;
    el.innerHTML = `<div class="ib"><img src="${faceOf(p.who)}"><b>${L(h.name)}</b><p>${L(p.t)}</p><div class="row col">${btns}</div></div>`;
    if (p.opts) el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { p.opts[+b.dataset.o].fn(); if (last) end(); else { i++; draw(); } });
    else el.querySelector('#inext').onclick = () => { if (last) end(); else { i++; draw(); } }; };
  draw(); }
function chHead(){ const c = SC(); return c.n > CHAPTERS.length ? L('Сюжет пройдено') : L('Глава {0}', c.n); }
function chapterSheet(){ const c = SC(); if (c.n > CHAPTERS.length){ sheet(`<h3>📖 ${L('Сюжет пройдено')}</h3><p>${L('Фінал: {0}', L(ENDINGS.find(e => e.k === c.flags.end).t))}</p><p class="hint">${L('Гра триває: копай глибше, роби вироби й торгуй.')}</p><div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`); return; }
  const ch = CHAPTERS[c.n - 1];
  const rows = ch.goals.map(g => { const ok = g.ok(), p = g.prog && g.prog(); return `<div class="mrow"><span>${ok ? '✅' : '⬜'} ${L(g.t)}${p && !ok ? ` <small>${p[0]} / ${p[1]}</small>` : ''}</span>${!ok && g.act ? g.act() : ''}</div>`; }).join('');
  const lock = Object.entries(TOWN_CH).filter(([, n]) => n > c.n).map(([k, n]) => `${L(TOWNS[k].name)} — ${L('глава {0}', n)}`).join(', ');
  sheet(`<h3>📖 ${L('Глава {0}', c.n)}. ${L(ch.title)}</h3>${rows}<p class="hint">${L('Нагорода за главу: {0} 🪙', ch.reward)}</p>${lock ? `<p class="hint">🔒 ${lock}</p>` : ''}${ch.goals.every(g => g.ok()) && EVENTS.some(e => e.ch === c.n && e.mine && !c.seen[e.id] && e.cond()) ? `<p>⛏ ${L('Спустись у шахту: там на тебе щось чекає.')}</p>` : ''}${c.n === 4 && heroIn('han') && hasMaster() && !c.flags.contest ? `<div class="row"><button onclick="contest()">🏆 ${L('Представити шедевр')}</button></div>` : ''}<div class="row"><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`, true); }
function buyPlot(){ const p = buyoutCost(); if (S.coins < p){ toast(L('Не вистачає монет')); return; } S.coins -= p; SC().flags.owned = true; toast(L('Ділянка тепер твоя! Оренди більше немає.'), 3500); S.log.push(L('День {0}: викупили ділянку в Бродівських.', S.day)); save(); hud(); chapterSheet(); }
function contest(){ const i = S.items.findIndex(x => x.r >= 3); if (i < 0) return; const it = S.items.splice(i, 1)[0]; SC().flags.contest = true; sheet(); S.log.push(L('День {0}: шедевр артілі переміг на Імператорському конкурсі.', S.day));
  playScene([{who: 'taras', t: 'Зал затих. Імператор підвівся й довго дивився на наш виріб. Перше місце! Тепер у нас є право на прохання до двору.'}]); }
function finalChoice(){ playScene([{who: 'gao', t: 'Суд вислухав теслю Івана, лист з залу Ші й прохання переможця конкурсу. Двір чекає вашого слова. Кому належатиме гора?', opts: ENDINGS.map(e => ({t: e.t, fn: () => { SC().flags.end = e.k; e.reward(); setTimeout(() => playScene([{who: e.who, t: e.line}], () => { sheet(`<h3>🏔 ${L('Кінець четвертої глави')}</h3><p><b>${L(e.t)}</b></p><p>${L(e.perk)}</p><p class="hint">${L('Гра триває: копай глибше, роби вироби й торгуй.')}</p><div class="row"><button onclick="sheet()">${L('Далі')}</button></div>`); }), 50); S.log.push(L('День {0}: фінал — {1}.', S.day, L(e.t))); }}))}]); }
function completeChapter(){ const c = SC(), ch = CHAPTERS[c.n - 1]; S.coins += ch.reward; toast(L('Главу завершено! +{0} 🪙', ch.reward), 4000); S.log.push(L('День {0}: завершено главу «{1}».', S.day, L(ch.title)));
  if (c.n === 4){ c.n = 5; finalChoice(); return; }
  const nx = c.n + 1; playScene(ch.outro, () => { c.n = nx; c.seen['ch' + nx + 'day'] = S.day; const t = Object.entries(TOWN_CH).find(([, n]) => n === nx); if (t) toast('🗺 ' + L('Відкрито місто: {0}', L(TOWNS[t[0]].name)), 4000); }); }
function storyTick(){ if (STORY_OFF || !S || !S.plot || SCENE || typeof STEPS === 'undefined' || S.tut < STEPS.length) return;
  if (['start', 'menu'].includes(mode) || document.getElementById('intro') || $('sheet').style.display === 'block' || (typeof placing !== 'undefined' && placing) || window.CUT) return;
  const c = SC(); if (c.n > CHAPTERS.length) return;
  // відмітити гарні вироби
  for (const it of S.items || []) if (it.r >= 1 && !c.good.includes(it.id)) c.good.push(it.id);
  if (!c.seen['intro' + c.n]){ c.seen['intro' + c.n] = true; if (!c.seen['ch' + c.n + 'day']) c.seen['ch' + c.n + 'day'] = S.day; playScene(CHAPTERS[c.n - 1].intro, chapterSheet); return; }
  for (const e of EVENTS){ if (e.ch !== c.n || c.seen[e.id]) continue; if (e.mine && mode !== 'minev') continue; if (!e.mine && mode !== 'plotv') continue; if (!e.cond()) continue; c.seen[e.id] = true; playScene(e.lines, e.after); return; }
  if (mode === 'plotv' && CHAPTERS[c.n - 1].goals.every(g => g.ok()) && EVENTS.filter(e => e.ch === c.n && e.mine).every(e => c.seen[e.id] || !e.cond())) completeChapter(); }
setInterval(storyTick, 700);

// ---- механіка: оренда, жила, контрабанда, продажі в містах, замки міст, плашка глави ----
(function(){
  const _rent = rentNow; rentNow = function(){ if (STORY_OFF) return _rent(); const f = SC().flags; if (f.owned || f.endFree) return 0; return SC().n >= 2 ? Math.round(_rent() * 1.5) : _rent(); };
  const _face = newFace; newFace = function(){ const r = PLOT_RULES[S.plot], f = S.ch && S.ch.flags || {}; const o = r.pOre, g = r.pGem; if (f.soldVein) r.pOre = o * 0.6; if (f.endAccord) r.pGem = g * 1.5; try { return _face(); } finally { r.pOre = o; r.pGem = g; } };
  const _st = sellTown; sellTown = function(k, r){ const c0 = S.coins; const res = _st(k, r); if (S.coins > c0) SC().soldIn[k] = (SC().soldIn[k] || 0) + 1; return res; };
  const _si = sellItem; sellItem = function(id, tw){ const c0 = S.coins; const it = (S.items || []).find(x => x.id === id); const res = _si(id, tw);
    if (S.coins > c0 && tw){ SC().soldIn[tw] = (SC().soldIn[tw] || 0) + 1; SC().soldIn[tw + '_item'] = (SC().soldIn[tw + '_item'] || 0) + 1; if (tw === 'lazur' && SC().flags.smuggle){ const b = Math.round((S.coins - c0) * 0.3); S.coins += b; toast(L('Контрабандна надбавка: +{0} 🪙', b)); } }
    return res; };
  const _ts = townSheet; townSheet = function(k){ if (townLocked(k) && !Object.values(stockOf(k)).some(n => n > 0)){ sheet(`<h3>🔒 ${L(TOWNS[k].name)}</h3><p>${L('Шлях до цього міста відкриється в главі {0}.', TOWN_CH[k])}</p><div class="row"><button onclick="chapterSheet()">📖 ${L('Цілі глави')}</button><button class="ghost" onclick="sheet()">${L('Закрити')}</button></div>`); return; } _ts(k);
    if (k === 'han' && !STORY_OFF && SC().n === 4 && heroIn('han') && hasMaster() && !SC().flags.contest){ const el = $('sheet'); el.insertAdjacentHTML('beforeend', `<div class="row"><button onclick="contest()">🏆 ${L('Представити шедевр на конкурсі')}</button></div>`); } };
  const _walk = walkTo; walkTo = function(k){ if (townLocked(k)){ townSheet(k); return; } return _walk(k); };
  const _wg = wagonSheet; wagonSheet = function(k){ if (townLocked(k)){ townSheet(k); return; } return _wg(k); };
  const _badges = drawTownBadges; drawTownBadges = function(c, now){ _badges(c, now); if (STORY_OFF) return; for (const k of Object.keys(TOWN_CH)) if (townLocked(k)){ const [x, y] = TP(k); const yy = y - 20; c.save(); c.beginPath(); c.arc(x, yy, 44, 0, 6.283); c.fillStyle = 'rgba(28,18,11,.82)'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#f3c86a'; c.stroke();
      c.lineWidth = 7; c.strokeStyle = '#f3c86a'; c.beginPath(); c.arc(x, yy - 8, 12, Math.PI, 0); c.lineTo(x + 12, yy + 2); c.moveTo(x - 12, yy - 8); c.lineTo(x - 12, yy + 2); c.stroke();
      c.beginPath(); c.roundRect(x - 20, yy, 40, 28, 6); c.fillStyle = '#f3c86a'; c.fill(); c.fillStyle = '#1c120b'; c.beginPath(); c.arc(x, yy + 11, 5, 0, 6.283); c.fill(); c.fillRect(x - 2, yy + 12, 4, 10);
      c.font = '900 20px Rubik, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 5; c.strokeStyle = 'rgba(28,18,11,.9)'; const tx = L('глава {0}', TOWN_CH[k]); c.strokeText(tx, x, yy + 60); c.fillStyle = '#f3c86a'; c.fillText(tx, x, yy + 60); c.restore(); } };
  const _hud = hud; hud = function(){ _hud(); if (STORY_OFF || !S || !S.plot || S.tut < STEPS.length) return; const c = SC(); const ch = CHAPTERS[c.n - 1]; const done = ch ? ch.goals.filter(g => g.ok()).length : 0;
    $('hud').insertAdjacentHTML('beforeend', `<span class="pill chp" onclick="chapterSheet()">📖 ${chHead()}${ch ? ` <small>${done}/${ch.goals.length}</small>` : ''}</span>`); };
})();

// ---- тест: ?test=22 ----
function selfTest22(){ const out = []; S.tut = STEPS.length; const c = SC(); out.push('ch=' + c.n + ' yarLocked=' + townLocked('yar'));
  const auto = () => { const el = document.getElementById('intro'); if (!el) return false; const b = el.querySelector('[data-o]:not([disabled])') || el.querySelector('#inext'); if (b) b.click(); return true; };
  let n = 0; const run = () => { n++; while (auto()); sheet(); storyTick(); while (auto()); sheet(); };
  run(); out.push('intro1=' + !!c.seen.intro1);
  S.res.beams = 5; S.day = 5; run(); out.push('collapse=' + !!c.seen.collapse + ' beams=' + S.res.beams);
  S.b[0].lv = 2; S.q.cook = 3; S.q.woodcutter = 3; S.mine.depth = 30; show('minev'); run(); out.push('find20=' + !!c.seen.find20); show('plotv'); sheet(); run(); out.push('ch=' + c.n + ' yarLocked=' + townLocked('yar') + ' rent=' + rentNow());
  run(); run(); S.day += 3; run(); run(); out.push('petryk=' + !!c.seen.petryk + ' vein=' + !!c.seen.vein + ' soldVein=' + !!c.flags.soldVein);
  sheet(); S.coins = 5000; buyPlot(); sheet(); out.push('owned=' + !!c.flags.owned + ' rent=' + rentNow()); c.soldIn.yar = 1; S.mine.depth = 70; S.b[0].lv = 3; run(); out.push('ch=' + c.n);
  run(); S.day += 2; run(); out.push('smuggle=' + !!c.flags.smuggle); S.mine.depth = 120; show('minev'); run(); run(); show('plotv'); sheet();
  S.items.push({id: 'tA', k: 'vase', r: 1, val: 50, mat: 'stone'}, {id: 'tB', k: 'vase', r: 2, val: 80, mat: 'stone'}); run(); S.trip = {to: 'lazur', state: 'in', t0: 0, dur: 1}; sellItem('tA', 'lazur'); S.pride = [{val: 1}, {val: 1}, {val: 1}, {val: 1}, {val: 1}]; S.items.push({id: 'tC', k: 'vase', r: 1, val: 50}, {id: 'tD', k: 'vase', r: 1, val: 50}); sheet(); run(); out.push('ch=' + c.n + ' signs=' + !!c.seen.signs45 + ' bro=' + !!c.seen.brother60);
  run(); run(); out.push('fine=' + !!c.seen.fine); S.mine.depth = 250; S.b[0].lv = 5; S.pride.push({val: 3000}); show('minev'); run(); show('plotv'); sheet(); S.items.push({id: 'tM', k: 'vase', r: 3, val: 150, mat: 'stone'}); S.trip = {to: 'han', state: 'in', t0: 0, dur: 1}; contest(); while (auto()); sheet(); run(); while (auto()); sheet();
  out.push('hall=' + !!c.flags.hall + ' contest=' + !!c.flags.contest + ' end=' + c.flags.end + ' n=' + c.n + ' rent=' + rentNow());
  document.title = out.join(' | '); }
if (STORY_Q.get('stshot')) setTimeout(() => { PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { $('menu').style.display = 'none'; S.tut = STEPS.length; const c = SC(); c.seen.intro1 = true; const k = STORY_Q.get('stshot');
  if (k === '1'){ S.res.beams = 3; S.day = 5; storyTick(); setTimeout(() => $('inext').click(), 100); }
  if (k === '2'){ c.n = 2; c.seen.intro2 = true; c.seen.petryk = c.seen.vein = true; c.soldIn.yar = 1; S.mine.depth = 52; hud(); chapterSheet(); }
  if (k === '3'){ c.n = 2; c.seen.intro2 = true; enterWorld(); }
  if (k === '4'){ c.n = 4; c.seen.intro4 = true; show('minev'); S.mine.depth = 250; storyTick(); }
  if (k === '5'){ c.n = 1; hud(); }
  const t = document.getElementById('tut'); if (t) t.remove(); }, 600); }, 300);
if (STORY_Q.get('test') === '22') setTimeout(() => { PICKED = 'bohdan'; rent('ledge'); setTimeout(selfTest22, 500); }, 300);
