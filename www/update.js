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
    sheet(`<h3>⬇️ ${L('Доступне оновлення {0}', ver)}</h3><p>${L('У тебе версія {0}. Оновлення необов\'язкове, прогрес збережеться.', APP_VERSION)}</p><div class="row col"><button onclick="window.open('${url}','_blank');sheet()">⬇️ ${L('Оновити')}</button><button class="ghost" onclick="sheet()">${L('Пізніше')}</button><button class="ghost" onclick="localStorage.setItem('jp-upd-skip','${ver}');sheet()">${L('Пропустити цю версію')}</button></div>`);
  } catch (e){ if (manual) toast(L('Не вдалося перевірити оновлення')); } }
(function(){
  const inApp = !!window.Capacitor || new URLSearchParams(location.search).has('upd');
  document.querySelectorAll('.ver').forEach(el => el.textContent = 'v' + APP_VERSION);
  if (inApp){ if (!document.getElementById('boot')) setTimeout(() => checkUpdate(false), 2500); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - (+localStorage.getItem('jp-upd-last') || 0) > 15 * 60e3) checkUpdate(false); }); }
  const _set = settings; settings = function(){ _set(); const rows = $('sheet').querySelectorAll('.row'), last = rows[rows.length - 1];
    last.insertAdjacentHTML('beforebegin', `<h4>${L('Версія')} ${APP_VERSION}</h4><div class="row"><button class="ghost" onclick="checkUpdate(true)">🔄 ${L('Перевірити оновлення')}</button></div>`); };
})();
