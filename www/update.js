// ===== Необов'язкові оновлення через GitHub Releases (лише в APK або з ?upd=1) =====
const APP_VERSION = '0.6.0';
const UPDATE_REPO = 'DrogbaT/jade-pass';
const vParse = (v) => String(v || '').replace(/^v/i, '').split('.').map(x => parseInt(x, 10) || 0);
const vNewer = (a, b) => { const x = vParse(a), y = vParse(b); for (let i = 0; i < 3; i++){ if ((x[i] || 0) > (y[i] || 0)) return true; if ((x[i] || 0) < (y[i] || 0)) return false; } return false; };
async function checkUpdate(manual){
  try { const r = await fetch(`https://api.github.com/repos/${UPDATE_REPO}/releases/latest`, {headers: {Accept: 'application/vnd.github+json'}, cache: 'no-store'}); if (!r.ok) throw new Error(r.status);
    const rel = await r.json(), ver = (rel.tag_name || '').replace(/^v/i, ''); localStorage.setItem('jp-upd-last', String(Date.now()));
    if (!vNewer(ver, APP_VERSION)){ if (manual) toast(L('У тебе остання версія ✓')); return; }
    if (!manual && localStorage.getItem('jp-upd-skip') === ver) return;
    const apk = (rel.assets || []).find(a => /\.apk$/i.test(a.name)), url = apk ? apk.browser_download_url : rel.html_url;
    sheet(`<h3>⬇️ ${L('Доступне оновлення {0}', ver)}</h3><p>${L('У тебе версія {0}. Оновлення необов\'язкове, прогрес збережеться.', APP_VERSION)}</p><div class="row col"><button onclick="startUpdate('${url}','${ver}')">⬇️ ${L('Оновити')}</button><button class="ghost" onclick="sheet()">${L('Пізніше')}</button><button class="ghost" onclick="localStorage.setItem('jp-upd-skip','${ver}');sheet()">${L('Пропустити цю версію')}</button></div>`);
  } catch (e){ if (manual) toast(L('Не вдалося перевірити оновлення')); } }
(function(){
  const inApp = !!window.Capacitor || new URLSearchParams(location.search).has('upd');
  document.querySelectorAll('.ver').forEach(el => el.textContent = 'v' + APP_VERSION);
  if (inApp){ if (!document.getElementById('boot')) setTimeout(() => checkUpdate(false), 2500); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - (+localStorage.getItem('jp-upd-last') || 0) > 15 * 60e3) checkUpdate(false); }); }
  const _set = settings; settings = function(){ _set(); const rows = $('sheet').querySelectorAll('.row'), last = rows[rows.length - 1];
    last.insertAdjacentHTML('beforebegin', `<h4>${L('Версія')} ${APP_VERSION}</h4><div class="row"><button class="ghost" onclick="checkUpdate(true)">🔄 ${L('Перевірити оновлення')}</button></div>`); };
})();

// ===== Завантаження оновлення всередині гри (у фоні) і встановлення =====
const capPlug = (n) => { const C = window.Capacitor; if (!C) return null; try { return (C.Plugins && C.Plugins[n]) || (C.registerPlugin && C.registerPlugin(n)); } catch (e){ return null; } };
let UPD_DL = null; // {ver, pct, uri, err}
function updPill(){ let el = document.getElementById('updpill'); if (!UPD_DL){ if (el) el.remove(); return; }
  if (!el){ el = document.createElement('div'); el.id = 'updpill'; el.style.cssText = 'position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 108px);z-index:12;background:#1c120bee;color:#f3e3c3;font:900 14px Rubik,sans-serif;padding:8px 12px;border-radius:14px;border:2px solid #2fae72;cursor:pointer'; el.onclick = () => UPD_DL.uri ? installUpdate() : null; document.body.appendChild(el); }
  el.textContent = UPD_DL.err ? '⚠️ ' + L('Оновлення не скачалось') : UPD_DL.uri ? '✅ ' + L('Встановити {0}', UPD_DL.ver) : '⬇️ ' + UPD_DL.ver + ' · ' + UPD_DL.pct + '%'; }
async function startUpdate(url, ver){ sheet(); const FS = capPlug('Filesystem');
  if (!FS || !window.Capacitor || !Capacitor.isNativePlatform || !Capacitor.isNativePlatform()){ window.open(url, '_blank'); return; }
  if (UPD_DL && !UPD_DL.err) { updPill(); return; }
  UPD_DL = {ver, pct: 0}; updPill(); toast(L('Оновлення качається у фоні, можна грати'));
  try { const lis = FS.addListener && await FS.addListener('progress', (p) => { if (p && p.contentLength){ UPD_DL.pct = Math.min(99, Math.round(p.bytes / p.contentLength * 100)); updPill(); } });
    const r = await FS.downloadFile({url, path: 'JadePass-' + ver + '.apk', directory: 'CACHE', progress: true, recursive: true});
    if (lis && lis.remove) lis.remove();
    let uri = null; try { uri = (await FS.getUri({path: 'JadePass-' + ver + '.apk', directory: 'CACHE'})).uri; } catch (e){} if (!uri) uri = r && r.path;
    UPD_DL.uri = uri; UPD_DL.pct = 100; updPill();
    sheet(`<h3>✅ ${L('Оновлення {0} скачано', ver)}</h3><p>${L('Натисни «Встановити». Якщо Android попросить — дозволь грі встановлювати застосунки. Прогрес збережеться.')}</p><div class="row col"><button onclick="installUpdate()">📲 ${L('Встановити')}</button><button class="ghost" onclick="sheet()">${L('Пізніше')}</button></div>`);
  } catch (e){ UPD_DL.err = String(e && e.message || e); updPill(); toast(L('Оновлення не скачалось')); setTimeout(() => { UPD_DL = null; updPill(); }, 8000); } }
async function installUpdate(){ if (!UPD_DL || !UPD_DL.uri) return; sheet(); try { typeof save === 'function' && S && S.plot && save(); } catch (e){}
  const FO = capPlug('FileOpener'); try { await FO.openFile({path: UPD_DL.uri, mimeType: 'application/vnd.android.package-archive'}); } catch (e){ toast(L('Не вдалося відкрити встановлення: {0}', String(e && e.message || e).slice(0, 60))); } }
