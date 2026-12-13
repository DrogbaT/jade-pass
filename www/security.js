// ===== Екран завантаження: перевірка файлів, захист збережень, пошук оновлень =====
(function(){
  // --- хеш для підпису збережень (синхронний, швидкий) ---
  const SALT = 'jp❦' + 'Ші-' + 0x5f3a;
  const h53 = (str, seed = 7) => { let a = 0xdeadbeef ^ seed, b = 0x41c6ce57 ^ seed; for (let i = 0; i < str.length; i++){ const c = str.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36); };
  const sign = (k, txt) => h53(SALT + k + '|' + txt, txt.length);
  window.JP_SEC = {tampered: false};
  // підписуємо кожне збереження й тримаємо резервну копію останнього чесного
  const _save = save; save = function(){ _save(); try { const txt = localStorage.getItem(KEY); if (txt){ const sg = sign(KEY, txt); localStorage.setItem(KEY + '-sig', sg); localStorage.setItem(KEY + '-bak', txt); localStorage.setItem(KEY + '-bak-sig', sg); } } catch (e){} };
  const _load = load; load = function(){ try { const txt = localStorage.getItem(KEY), sg = localStorage.getItem(KEY + '-sig');
      if (txt && sg && sign(KEY, txt) !== sg){ // збереження змінили поза грою
        JP_SEC.tampered = true; const bak = localStorage.getItem(KEY + '-bak'), bs = localStorage.getItem(KEY + '-bak-sig');
        if (bak && bs && sign(KEY, bak) === bs && bak !== txt){ localStorage.setItem(KEY, bak); localStorage.setItem(KEY + '-sig', bs); JP_SEC.restored = true; }
        setTimeout(() => toast(JP_SEC.restored ? L('Збереження було змінене поза грою — відновлено чесну копію') : L('Збереження змінене поза грою')), 600); }
      else if (txt && !sg) localStorage.setItem(KEY + '-sig', sign(KEY, txt)); // старі збереження — підписуємо при першому запуску
    } catch (e){} return _load(); };

  // --- екран завантаження ---
  const ld = document.getElementById('boot'); if (!ld) return;
  const bar = ld.querySelector('i'), msg = ld.querySelector('p');
  const step = (t, p) => { msg.textContent = t; bar.style.width = Math.round(p * 100) + '%'; };
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const fail = (t) => { ld.classList.add('bad'); msg.textContent = t; bar.style.width = '100%'; };
  async function sha(url){ const b = await (await fetch(url, {cache: 'no-store'})).arrayBuffer(); const d = await crypto.subtle.digest('SHA-256', b); return Array.from(new Uint8Array(d)).map(x => x.toString(16).padStart(2, '0')).join(''); }
  async function run(){ const h1 = ld.querySelector('h1'); if (h1) h1.textContent = L('Нефритовий Перевал');
    step(L('Завантаження світу…'), 0.1); await wait(250);
    // 1) цілісність файлів (список хешів додає збірка APK)
    const H = window.JP_HASHES;
    if (H && window.crypto && crypto.subtle){ const names = Object.keys(H); let i = 0;
      for (const n of names){ step(L('Перевірка файлів {0}/{1}', ++i, names.length), 0.1 + 0.5 * i / names.length); let got = ''; try { got = await sha(n); } catch (e){}
        if (got !== H[n]){ fail(L('Файли гри пошкоджені або змінені. Перевстанови гру.')); return; } } }
    else { step(L('Перевірка файлів…'), 0.5); await wait(200); }
    // 2) захист збережень
    step(L('Перевірка збережень…'), 0.7); try { for (let s = 1; s <= 5; s++){ const k = SLOT_KEY(s), t = localStorage.getItem(k), g = localStorage.getItem(k + '-sig'); if (t && g && sign(k, t) !== g) JP_SEC.tampered = true; } } catch (e){} await wait(200);
    // 3) пошук оновлень (завжди під час запуску)
    let upd = null; step(L('Пошук оновлень…'), 0.85);
    if (typeof UPDATE_REPO !== 'undefined' && (window.Capacitor || new URLSearchParams(location.search).has('upd'))){ try { const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 5000); const r = await fetch(`https://api.github.com/repos/${UPDATE_REPO}/releases/latest`, {headers: {Accept: 'application/vnd.github+json'}, cache: 'no-store', signal: ac.signal}); clearTimeout(tm); if (r.ok){ const rel = await r.json(); upd = (rel.tag_name || '').replace(/^v/i, ''); } } catch (e){} }
    step(upd && vNewer(upd, APP_VERSION) ? L('Знайдено оновлення {0}', upd) : L('Готово'), 1); await wait(350);
    ld.classList.add('out'); setTimeout(() => ld.remove(), 400);
    if (upd && vNewer(upd, APP_VERSION) && typeof checkUpdate === 'function') checkUpdate(false);
  }
  if (document.readyState === 'complete') run(); else addEventListener('load', run);
})();
// тест: ?test=43 — підробка збереження відновлюється з чесної копії
addEventListener('load', () => { if (new URLSearchParams(location.search).get('test') !== '43') return; setTimeout(() => { const out = []; try {
  hideMenu && hideMenu(); S = fresh(); S.plot = S.plot || 'slope'; S.coins = 100; save(); const ok1 = localStorage.getItem(KEY + '-sig') ? 'signed' : 'nosig'; out.push(ok1);
  const j = JSON.parse(localStorage.getItem(KEY)); j.coins = 999999; localStorage.setItem(KEY, JSON.stringify(j)); const s2 = load(); out.push('coinsAfter=' + (s2 && s2.coins), 'tampered=' + JP_SEC.tampered, 'restored=' + !!JP_SEC.restored);
  JP_SEC.tampered = false; S.coins = 150; save(); const s3 = load(); out.push('honest=' + s3.coins + ' flag=' + JP_SEC.tampered);
} catch (e){ out.push('ERR ' + e.message); } document.title = 'T43 ' + out.join(' | '); }, 2500); });
