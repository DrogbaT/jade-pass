// ===== Купівля сировини на ринку Перевалу: дорожче за продаж, ціна росте від попиту =====
const BUYABLE = ['logs', 'beams', 'stone', 'jade', 'marble', 'gold', 'gem'];
const BUY_MARK = 1.8;
const bmul = (k) => ((S.bmult = S.bmult || {})[k] ?? 1);
const buyPrice = (k) => Math.ceil(RES[k].p * BUY_MARK * bmul(k));
function buyRes(k, n){ let paid = 0, got = 0; for (let i = 0; i < n; i++){ const p = buyPrice(k); if (S.coins < p || S.res[k] >= cap()) break; S.coins -= p; paid += p; S.res[k]++; got++; S.bmult[k] = Math.min(3, bmul(k) * (RES[k].p > 20 ? 1.08 : 1.04)); }
  if (!got) toast(S.res[k] >= cap() ? L('Склад повний') : L('Не вистачає монет')); else toast(`${RES[k].i} +${got} · −${paid} 🪙`); hud(); save(); market(); }
(function(){
  const _m = market; market = function(){ _m(); const el = $('sheet'); const rows = el.querySelectorAll('.row'), last = rows[rows.length - 1];
    last.insertAdjacentHTML('beforebegin', `<h4>${L('Купити товар')}</h4><p class="hint">${L('Купувати дорожче, ніж продавати. Коли купуєш багато, ціна росте, а потім поволі спадає.')}</p>` + BUYABLE.map(k => `<div class="mrow"><span>${RES[k].i} ${L(RES[k].n)} <small>${L('на складі')} ${S.res[k]}</small></span><span class="pr ${bmul(k) > 1.2 ? 'low' : ''}">${buyPrice(k)} 🪙</span><button onclick="buyRes('${k}',1)">${L('Купити 1')}</button><button onclick="buyRes('${k}',5)">${L('Купити 5')}</button></div>`).join('')); };
  const _t = tick; tick = function(dt){ _t(dt); if (S && S.bmult) for (const k in S.bmult) if (S.bmult[k] > 1) S.bmult[k] = Math.max(1, S.bmult[k] - dt * 0.004); };
})();
if (new URLSearchParams(location.search).get('test') === '25') setTimeout(() => { PICKED = 'bohdan'; rent('ledge'); setTimeout(() => { const out = []; S.coins = 1000; const p0 = buyPrice('marble'); buyRes('marble', 5); out.push('marble=' + S.res.marble + ' p0=' + p0 + ' p1=' + buyPrice('marble') + ' coins=' + S.coins); out.push('sheet=' + /Купити товар|Buy goods/.test($('sheet').innerHTML)); tick(60); out.push('after60s p=' + buyPrice('marble')); document.title = out.join(' | ');
  if (new URLSearchParams(location.search).get('shot')){ $('menu').style.display = 'none'; const t = document.getElementById('tut'); if (t) t.remove(); market(); } }, 500); }, 300);
