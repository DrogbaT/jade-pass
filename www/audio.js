// ===== Звук і музика: усе синтезується Web Audio, без файлів =====
const AUD = {ctx: null, master: null, mus: null, sfx: null, on: Object.assign({mv: 60, sv: 80}, JSON.parse(localStorage.getItem('jp-audio') || '{}')), scene: null, next: 0, bar: 0, noise: null, wind: null};
function audInit(){ if (AUD.ctx) return AUD.ctx.state === 'suspended' && AUD.ctx.resume(); const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const a = AUD.ctx = new C();
  AUD.master = a.createGain(); AUD.master.gain.value = 0.9; AUD.master.connect(a.destination);
  const comp = a.createDynamicsCompressor(); comp.threshold.value = -18; comp.connect(AUD.master);
  AUD.mus = a.createGain(); AUD.mus.gain.value = musVol(); AUD.mus.connect(comp);
  AUD.sfx = a.createGain(); AUD.sfx.gain.value = sfxVol(); AUD.sfx.connect(comp);
  // м'яка «реверберація»: дві лінії затримки з фільтром
  const mkRev = (out) => { const r = a.createGain(); r.gain.value = 0.28; for (const t of [0.13, 0.29]){ const d = a.createDelay(1); d.delayTime.value = t; const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1800; const fb = a.createGain(); fb.gain.value = 0.35; r.connect(d); d.connect(f); f.connect(fb); fb.connect(d); f.connect(out); } return r; };
  AUD.revM = mkRev(AUD.mus); AUD.revS = mkRev(AUD.sfx); AUD.rev = AUD.revS;
  const len = a.sampleRate * 2, b = a.createBuffer(1, len, a.sampleRate), ch = b.getChannelData(0); for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1; AUD.noise = b;
  AUD.next = a.currentTime + 0.1; setInterval(musTick, 120); }
['pointerdown', 'keydown'].forEach(ev => addEventListener(ev, audInit, {capture: true}));
const musVol = () => 0.55 * Math.pow((AUD.on.mv || 0) / 100, 1.6), sfxVol = () => 0.9 * Math.pow((AUD.on.sv || 0) / 100, 1.6);
function audSave(){ localStorage.setItem('jp-audio', JSON.stringify(AUD.on)); if (AUD.ctx && AUD.mus && AUD.mus.gain.setTargetAtTime){ AUD.mus.gain.setTargetAtTime(musVol(), AUD.ctx.currentTime, 0.05); AUD.sfx.gain.setTargetAtTime(sfxVol(), AUD.ctx.currentTime, 0.02); } }
const N2F = (n) => 440 * Math.pow(2, (n - 69) / 12);
function env(g, t, a, d, peak){ g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function tone(dest, f, t, {type = 'triangle', a = 0.005, d = 0.4, v = 0.3, cut = 4000, slide = 0, rev = 0.4} = {}){ const x = AUD.ctx, o = x.createOscillator(), g = x.createGain(), fl = x.createBiquadFilter(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f * slide), t + a + d);
  fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut, t); fl.frequency.exponentialRampToValueAtTime(Math.max(200, cut * 0.25), t + a + d); env(g, t, a, d, v); o.connect(fl); fl.connect(g); g.connect(dest); if (rev) { const s = x.createGain(); s.gain.value = rev; g.connect(s); s.connect(dest === AUD.mus ? AUD.revM : AUD.revS); } o.start(t); o.stop(t + a + d + 0.05); }
function noise(dest, t, {d = 0.2, v = 0.3, f = 1200, q = 1, type = 'bandpass', a = 0.003, rev = 0.2} = {}){ const x = AUD.ctx, s = x.createBufferSource(), g = x.createGain(), fl = x.createBiquadFilter(); s.buffer = AUD.noise; s.playbackRate.value = 0.7 + Math.random() * 0.6; fl.type = type; fl.frequency.value = f; fl.Q.value = q; env(g, t, a, d, v); s.connect(fl); fl.connect(g); g.connect(dest); if (rev){ const r = x.createGain(); r.gain.value = rev; g.connect(r); r.connect(dest === AUD.mus ? AUD.revM : AUD.revS); } s.start(t, Math.random()); s.stop(t + a + d + 0.05); }
// гучиння «гуцінь/цитра»: щипок з обертоном
function pluck(dest, n, t, v = 0.22, d = 1.4){ const f = N2F(n); tone(dest, f, t, {type: 'triangle', d, v, cut: 3200}); tone(dest, f * 2, t, {type: 'sine', d: d * 0.5, v: v * 0.25, cut: 5000}); }
// ---- звукові ефекти ----
const SFX = {
  hit(){ const t = AUD.ctx.currentTime; noise(AUD.sfx, t, {d: 0.09, v: 0.5, f: 2400, q: 2}); tone(AUD.sfx, 180 + Math.random() * 60, t, {type: 'square', d: 0.07, v: 0.12, cut: 1600, slide: 0.5, rev: 0.2}); },
  wall(){ const t = AUD.ctx.currentTime; noise(AUD.sfx, t, {d: 0.16, v: 0.55, f: 700, q: 1.2}); tone(AUD.sfx, 90, t, {type: 'sine', d: 0.18, v: 0.35, slide: 0.6, rev: 0.3}); },
  crumble(){ const t = AUD.ctx.currentTime; for (let i = 0; i < 6; i++) noise(AUD.sfx, t + i * 0.04 + Math.random() * 0.03, {d: 0.12, v: 0.35, f: 900 + Math.random() * 1600, q: 1.5}); },
  gem(){ const t = AUD.ctx.currentTime; [84, 88, 91, 96].forEach((n, i) => tone(AUD.sfx, N2F(n), t + i * 0.07, {type: 'sine', d: 0.6, v: 0.16, rev: 0.7})); },
  advance(){ const t = AUD.ctx.currentTime; noise(AUD.sfx, t, {d: 1.0, v: 0.35, f: 300, q: 0.7, a: 0.2, type: 'lowpass'}); for (let i = 0; i < 3; i++) noise(AUD.sfx, t + 0.25 + i * 0.3, {d: 0.08, v: 0.25, f: 500, q: 2}); },
  collapse(){ const t = AUD.ctx.currentTime; noise(AUD.sfx, t, {d: 2.2, v: 0.8, f: 160, q: 0.6, a: 0.05, type: 'lowpass', rev: 0.5}); tone(AUD.sfx, 55, t, {type: 'sawtooth', d: 1.8, v: 0.3, cut: 300, slide: 0.5}); for (let i = 0; i < 10; i++) noise(AUD.sfx, t + 0.2 + Math.random() * 1.4, {d: 0.1, v: 0.3, f: 600 + Math.random() * 1200, q: 2}); },
  coin(){ const t = AUD.ctx.currentTime; tone(AUD.sfx, N2F(88), t, {type: 'square', d: 0.08, v: 0.08, cut: 6000}); tone(AUD.sfx, N2F(95), t + 0.07, {type: 'square', d: 0.25, v: 0.08, cut: 6000, rev: 0.5}); },
  pop(){ const t = AUD.ctx.currentTime; tone(AUD.sfx, 520 + Math.random() * 120, t, {type: 'sine', d: 0.12, v: 0.18, slide: 1.8, rev: 0.2}); },
  click(){ const t = AUD.ctx.currentTime; tone(AUD.sfx, 900, t, {type: 'triangle', d: 0.04, v: 0.08, cut: 3000, rev: 0}); noise(AUD.sfx, t, {d: 0.02, v: 0.08, f: 3000, rev: 0}); },
  build(){ const t = AUD.ctx.currentTime; for (let i = 0; i < 3; i++){ noise(AUD.sfx, t + i * 0.16, {d: 0.06, v: 0.5, f: 1100, q: 3}); tone(AUD.sfx, 140, t + i * 0.16, {type: 'sine', d: 0.1, v: 0.3, slide: 0.7}); } [67, 71, 74].forEach((n, i) => pluck(AUD.sfx, n, t + 0.55 + i * 0.09, 0.16, 0.8)); },
  chime(){ const t = AUD.ctx.currentTime; pluck(AUD.sfx, 74, t, 0.14, 1.2); pluck(AUD.sfx, 81, t + 0.12, 0.12, 1.2); },
  fanfare(){ const t = AUD.ctx.currentTime; [62, 66, 69, 74, 78, 81].forEach((n, i) => pluck(AUD.sfx, n, t + i * 0.11, 0.2, 1.8)); tone(AUD.sfx, N2F(50), t, {type: 'sine', d: 2.4, v: 0.25, a: 0.05}); },
  tick(){ const t = AUD.ctx.currentTime; tone(AUD.sfx, 1500, t, {type: 'sine', d: 0.05, v: 0.12, rev: 0.1}); },
  crack(){ const t = AUD.ctx.currentTime; noise(AUD.sfx, t, {d: 0.4, v: 0.5, f: 2600, q: 4}); tone(AUD.sfx, 300, t, {type: 'sawtooth', d: 0.3, v: 0.1, slide: 0.3}); },
  step(){ const t = AUD.ctx.currentTime; noise(AUD.sfx, t, {d: 0.05, v: 0.12, f: 500, q: 1, rev: 0}); }
};
function sfx(k){ if (!AUD.ctx || !(AUD.on.sv > 0) || AUD.ctx.state !== 'running') return; try { SFX[k](); } catch (e) {} }
// ---- музика: генеративна пентатоніка під кожну сцену ----
const SCENES = {
  plotv: {bpm: 76, root: 62, scale: [0, 2, 4, 7, 9], drone: [38, 45], pluckP: 0.55, drum: true, mood: 'warm'},
  minev: {bpm: 56, root: 57, scale: [0, 3, 5, 7, 10], drone: [33, 40], pluckP: 0.28, drum: false, wind: true, drip: true},
  worldv: {bpm: 84, root: 64, scale: [0, 2, 4, 7, 9], drone: [40, 47], pluckP: 0.6, drum: true, flute: true},
  cityv: {bpm: 92, root: 65, scale: [0, 2, 4, 7, 9], drone: [41, 48], pluckP: 0.7, drum: true, bell: true},
  menu: {bpm: 64, root: 62, scale: [0, 2, 5, 7, 9], drone: [38, 50], pluckP: 0.45, drum: false, flute: true}
};
let MEL = 0;
function musTick(){ const a = AUD.ctx; if (!a || a.state !== 'running') return; const sc = SCENES[document.getElementById('menu') && document.getElementById('menu').style.display === 'flex' ? 'menu' : mode];
  if (AUD.wind){ AUD.wind.g.gain.setTargetAtTime(sc && sc.wind ? 0.06 : 0, a.currentTime, 0.8); }
  if (!sc || !(AUD.on.mv > 0)){ AUD.next = a.currentTime + 0.2; return; }
  if (sc.wind && !AUD.wind){ const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); s.buffer = AUD.noise; s.loop = true; f.type = 'bandpass'; f.frequency.value = 400; f.Q.value = 0.6; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(AUD.mus); s.start(); AUD.wind = {s, f, g}; setInterval(() => { if (AUD.wind) AUD.wind.f.frequency.setTargetAtTime(250 + Math.random() * 400, a.currentTime, 1.5); }, 2000); }
  const beat = 60 / sc.bpm / 2; // вісімки
  while (AUD.next < a.currentTime + 0.4){ const t = AUD.next, i = AUD.bar++, inBar = i % 16;
    if (inBar === 0){ for (const n of sc.drone) tone(AUD.mus, N2F(n), t, {type: 'sine', a: 0.8, d: beat * 16, v: 0.07, cut: 800, rev: 0.3}); if ((i / 16) % 2 === 1) tone(AUD.mus, N2F(sc.drone[0] + 7), t, {type: 'sine', a: 1, d: beat * 14, v: 0.04, rev: 0.4}); }
    if (Math.random() < sc.pluckP * (inBar % 2 ? 0.55 : 1)){ MEL = Math.max(-3, Math.min(9, MEL + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)])); const deg = ((MEL % 5) + 5) % 5, oct = Math.floor(MEL / 5); pluck(AUD.mus, sc.root + 12 + sc.scale[deg] + oct * 12, t, 0.13 + Math.random() * 0.05, beat * 6);
      if (Math.random() < 0.15) pluck(AUD.mus, sc.root + sc.scale[(deg + 2) % 5], t + beat * 0.5, 0.08, beat * 4); }
    if (sc.drum && (inBar === 0 || inBar === 6 || inBar === 10)){ tone(AUD.mus, 70, t, {type: 'sine', d: 0.25, v: 0.22, slide: 0.5, rev: 0.1}); noise(AUD.mus, t, {d: 0.04, v: 0.06, f: 300, rev: 0}); }
    if (sc.drum && inBar % 4 === 2 && Math.random() < 0.5) noise(AUD.mus, t, {d: 0.03, v: 0.05, f: 5000, q: 1, rev: 0});
    if (sc.flute && inBar === 8 && Math.random() < 0.5){ const n = sc.root + 24 + sc.scale[Math.floor(Math.random() * 5)]; tone(AUD.mus, N2F(n), t, {type: 'sine', a: 0.25, d: beat * 6, v: 0.05, cut: 2500, rev: 0.6}); }
    if (sc.bell && inBar === 12 && Math.random() < 0.4) tone(AUD.mus, N2F(sc.root + 31), t, {type: 'sine', d: 2.5, v: 0.05, rev: 0.8});
    if (sc.drip && Math.random() < 0.06) tone(AUD.mus, 1200 + Math.random() * 900, t, {type: 'sine', d: 0.15, v: 0.06, slide: 1.6, rev: 0.9});
    AUD.next += beat * (inBar % 2 ? 0.92 : 1.08); } // легкий свінг
}
// ---- підключення до гри ----
(function(){
  mc.addEventListener('pointerdown', () => { if (mode !== 'minev' || !window.MINE_FACE) return; const n0 = S.mine.face.length, w0 = S.mine.wall || 0, d0 = S.mine.depth, g0 = S.res.gem;
    setTimeout(() => { if (S.mine.depth !== d0) return; if (S.mine.face.length < n0){ sfx('crumble'); if (S.res.gem > g0) sfx('gem'); } else if (!n0 && (S.mine.wall || 0) !== w0) sfx('wall'); else sfx('hit'); }, 0); });
  const _dig = digOn; digOn = function(){ const d0 = S.mine.depth; const r = _dig.apply(this, arguments); sfx(S.mine.depth > d0 ? 'advance' : 'collapse'); return r; };
  const _add = add; add = function(k, q, sx, sy){ const r = _add.apply(this, arguments); if (sx != null && mode === 'plotv') sfx('pop'); return r; };
  let lastC = null; setInterval(() => { if (!S) return; if (lastC != null && S.coins > lastC + 0.5) sfx('coin'); lastC = S.coins; }, 250);
  document.addEventListener('click', (e) => { if (e.target.closest('button, .lang, .card, .slot, .hcard, .pill.chp')) sfx('click'); }, true);
  $('pok').addEventListener('click', () => setTimeout(() => { if (!placing) sfx('build'); }, 0));
  if (typeof cutTap === 'function'){ const _ct = cutTap; cutTap = function(){ const r = _ct.apply(this, arguments); sfx('tick'); return r; }; }
  if (typeof completeChapter === 'function'){ const _cc = completeChapter; completeChapter = function(){ sfx('fanfare'); return _cc.apply(this, arguments); }; }
  if (typeof playScene === 'function'){ const _ps = playScene; playScene = function(){ sfx('chime'); return _ps.apply(this, arguments); }; }
  if (typeof upgradeB === 'function'){ const _ub = upgradeB; upgradeB = function(){ const r = _ub.apply(this, arguments); sfx('build'); return r; }; }
  const _set = settings; settings = function(){ _set(); const el = $('sheet'); const rows = el.querySelectorAll('.row'), row = rows[rows.length - 1];
    row.insertAdjacentHTML('beforebegin', `<h4>${L('Звук')}</h4><div class="vol"><label>🎵 ${L('Музика')}</label><input type="range" min="0" max="100" step="1" value="${AUD.on.mv}" oninput="audInit();AUD.on.mv=+this.value;this.nextElementSibling.textContent=this.value+'%';audSave()"><b>${AUD.on.mv}%</b></div><div class="vol"><label>🔊 ${L('Звуки')}</label><input type="range" min="0" max="100" step="1" value="${AUD.on.sv}" oninput="audInit();AUD.on.sv=+this.value;this.nextElementSibling.textContent=this.value+'%';audSave()" onchange="sfx('coin')"><b>${AUD.on.sv}%</b></div>`); };
})();
// тест: ?test=24 — синтез у OfflineAudioContext, перевірка, що звуки й музика не мовчать
async function selfTest24(){ const out = []; const OC = window.OfflineAudioContext; const sr = 22050; const oc = new OC(1, sr * 6, sr); const saved = AUD.ctx;
  AUD.ctx = oc; AUD.master = oc.destination; AUD.mus = oc.createGain(); AUD.mus.connect(oc.destination); AUD.sfx = oc.createGain(); AUD.sfx.connect(oc.destination); AUD.rev = AUD.revM = AUD.revS = oc.createGain(); AUD.rev.connect(oc.destination);
  const len = sr * 2, b = oc.createBuffer(1, len, sr), ch = b.getChannelData(0); for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1; AUD.noise = b;
  for (const k of Object.keys(SFX)) { try { SFX[k](); } catch (e) { out.push('ERR ' + k + ' ' + e.message); } }
  mode = 'plotv'; AUD.next = 0.5; const sv = oc.currentTime; Object.defineProperty(oc, 'state', {value: 'running'}); musTick(); mode = 'minev'; AUD.next = 2; musTick();
  AUD.ctx = saved; settings(); out.push('sliders=' + $('sheet').querySelectorAll('input[type=range]').length); document.title = out.join(' | ') + ' | rendering...'; AUD.ctx = oc;
  const buf = await oc.startRendering(); const d = buf.getChannelData(0); let peak = 0, rms = 0; for (const v of d){ peak = Math.max(peak, Math.abs(v)); rms += v * v; } rms = Math.sqrt(rms / d.length);
  out.push('sfx=' + Object.keys(SFX).length + ' peak=' + peak.toFixed(2) + ' rms=' + rms.toFixed(3) + ' clip=' + (peak > 1)); AUD.ctx = saved;
  settings(); out.push('sliders=' + $('sheet').querySelectorAll('input[type=range]').length); document.title = out.join(' | '); }
if (new URLSearchParams(location.search).get('test') === '24') setTimeout(() => { PICKED = 'bohdan'; rent('ledge'); setTimeout(selfTest24, 500); }, 300);
