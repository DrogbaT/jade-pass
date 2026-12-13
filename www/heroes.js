// ===== Chibi heroes in the map's cartoon style =====
// Local frame: feet at (0,0), up is negative y. Figure is ~140 units tall.
let HPOSE = {lL: 0, lR: 0, arm: 0};
const HEROES = {
  taras:  {name: 'Тарас',  role: 'Торговець',        skin: '#dba47c', hair: '#b9b5ad', hairStyle: 'wavy',   beard: 'mustache', brow: '#8e8a84', build: 1.08, belly: 1.15, h: 0.95,
           shirt: '#e8dfc6', sleeves: 'rolled', outfit: 'vest', vest: '#6e4228', pants: '#4a3424', boots: '#3a2416', prop: 'sack', mood: 'smile', age: true},
  bohdan: {name: 'Богдан', role: 'Старатель',        skin: '#d29870', hair: '#3a2618', hairStyle: 'short',  beard: 'full',     brow: '#2a1a10', build: 1.28, belly: 1.0, h: 1.04,
           shirt: '#ddd3b8', sleeves: 'none', outfit: 'torn', pants: '#3c3f48', boots: '#3e2818', prop: 'pickaxe', mood: 'neutral'},
  olena:  {name: 'Олена',  role: 'Майстриня розпилу', skin: '#e2ad86', hair: '#6a3c22', hairStyle: 'braids', beard: null,       brow: '#4a2814', build: 1.0, belly: 0.95, h: 0.98, fem: true,
           shirt: '#3c3a37', sleeves: 'none', outfit: 'apron', apron: '#7a4e2e', pants: '#4b4b38', boots: '#3e2818', gloves: '#5a3a22', bracers: '#5a3a22', head: 'goggles', prop: 'saw', mood: 'smirk'},
  lev:    {name: 'Лев',    role: 'Майстер огранки',   skin: '#d9a17a', hair: '#2f2520', hairStyle: 'short',  beard: 'stubble',  brow: '#2a1a10', build: 1.06, belly: 1.0, h: 1.0,
           shirt: '#e6dcc4', sleeves: 'rolled', outfit: 'toolapron', apron: '#7a4b2a', pants: '#3e3428', boots: '#3a2416', gloves: '#6a4426', head: 'loupe', prop: 'gem', mood: 'focus'},
  stepan: {name: 'Степан', role: 'Промивальник',      skin: '#e0a882', hair: '#5a3a22', hairStyle: 'short',  beard: null,       brow: '#3a2414', build: 1.3, belly: 1.4, h: 0.96,
           shirt: '#e2d6ba', sleeves: 'rolled', outfit: 'overalls', over: '#6b6142', pants: '#6b6142', boots: '#3d4a3d', rubber: true, gloves: '#6a5a2a', prop: 'pan', mood: 'grin'},
  mira:   {name: 'Міра',   role: 'Слідопит',          skin: '#c98f68', hair: '#2a1e18', hairStyle: 'tied',   beard: null,       brow: '#1e140e', build: 0.95, belly: 0.9, h: 0.97, fem: true,
           shirt: '#e8dcc4', sleeves: 'none', outfit: 'vestgreen', vest: '#4e5a32', pants: '#5c5338', boots: '#3e2818', gloves: '#4a3a26', head: 'bandana', prop: 'lantern', mood: 'smirk'},
  vasyl:  {name: 'Василь', role: 'Інженер-кріпильник', skin: '#d8a078', hair: '#2e2420', hairStyle: 'short',  beard: 'mustache', brow: '#2a1a10', build: 1.18, belly: 1.05, h: 1.0,
           shirt: '#e6dcc4', sleeves: 'rolled', outfit: 'vest', vest: '#6a4a2c', pants: '#55503a', boots: '#3a2416', gloves: '#6a4a2a', prop: 'hammer', mood: 'neutral'},
  zakhar: {name: 'Захар', role: 'Рудознавець', skin: '#dcaa84', hair: '#8a8478', hairStyle: 'short',  beard: 'full', brow: '#6a645a', build: 1.0, belly: 1.0, h: 0.99,
           shirt: '#e8e0cc', sleeves: 'rolled', outfit: 'vest', vest: '#6e4a2e', pants: '#3a3630', boots: '#3a2416', head: 'loupe', prop: 'gem', mood: 'focus', age: true},
  miner:  {name: 'Шахтар', role: 'NPC-робітник', skin: '#d39b74', hair: '#3a2a20', hairStyle: 'short', beard: 'stubble', brow: '#2a1a10', build: 1.12, belly: 1.0, h: 1.0,
           shirt: '#6a7a8a', sleeves: 'rolled', outfit: 'overalls', over: '#4a5a6a', pants: '#4a5a6a', boots: '#3a2416', gloves: '#5a4a32', head: 'helmet', prop: 'pickaxe', mood: 'neutral', dirt: true},
  cook:   {name: 'Ганна', role: 'NPC-кухарка', skin: '#e3b08a', hair: '#7a4a2a', hairStyle: 'tied', beard: null, brow: '#4a2814', build: 1.12, belly: 1.25, h: 0.94, fem: true,
           shirt: '#c85a4a', sleeves: 'rolled', outfit: 'dress', skirt: '#5a4a6a', apron: '#efe6cf', pants: '#5a4a6a', boots: '#4a2e1a', head: 'scarf', prop: 'ladle', mood: 'smile'},
  guard:  {name: 'Остап', role: 'NPC-вартовий', skin: '#c99068', hair: '#2a2018', hairStyle: 'short', beard: 'full', brow: '#1e140e', build: 1.15, belly: 1.05, h: 1.03,
           shirt: '#8a7a5a', sleeves: 'long', outfit: 'vest', vest: '#5a3a24', pants: '#4a4034', boots: '#2e1e14', gloves: '#3a2a1a', head: 'hat', prop: 'staff', mood: 'neutral'},
  woodcutter: {name: 'Микола', role: 'NPC-лісоруб', skin: '#d29a72', hair: '#6a3a1e', hairStyle: 'short', beard: 'full', brow: '#4a2412', build: 1.3, belly: 1.05, h: 1.06,
           shirt: '#a8342a', plaid: true, sleeves: 'rolled', outfit: 'overalls', over: '#4a4436', pants: '#4a4436', boots: '#3a2416', gloves: '#6a4a2a', head: 'hat', prop: 'axe', mood: 'grin'},
  carpenter: {name: 'Іван', role: 'NPC-тесля', skin: '#dca77e', hair: '#9a8a7a', hairStyle: 'wavy', beard: 'mustache', brow: '#6a5a4a', build: 1.04, belly: 1.1, h: 0.97, age: true,
           shirt: '#d8ccb0', sleeves: 'rolled', outfit: 'toolapron', apron: '#8a5a32', pants: '#5a4a3a', boots: '#3a2416', gloves: '#7a5a3a', head: 'pencil', prop: 'hammer', mood: 'smile'},
  gao:    {name: 'Ґао Лінь', role: 'NPC-інспектор', skin: '#e2b48c', hair: '#1a1410', hairStyle: 'tied', beard: 'mustache', brow: '#1a1410', build: 0.98, belly: 1.0, h: 1.0,
           shirt: '#2f6a4a', sleeves: 'long', outfit: 'dress', skirt: '#24533a', apron: '#c8a24a', pants: '#24533a', boots: '#1c1410', head: 'hat', prop: 'none', mood: 'neutral'},
  jadwiga: {name: 'Ядвіга Бродівська', role: 'NPC-орендодавиця', skin: '#e6b896', hair: '#d8d0c4', hairStyle: 'tied', beard: null, brow: '#9a9088', build: 1.0, belly: 1.05, h: 0.96, fem: true, age: true,
           shirt: '#6a2a3a', sleeves: 'long', outfit: 'dress', skirt: '#3a2a4a', apron: '#6a2a3a', pants: '#3a2a4a', boots: '#2a1a14', head: 'scarf', prop: 'none', mood: 'smirk'},
  kid:    {name: 'Петрик', role: 'NPC-малий', skin: '#e6b48e', hair: '#c08a40', hairStyle: 'short', beard: null, brow: '#8a5a2a', build: 0.85, belly: 0.95, h: 0.74,
           shirt: '#6a9a5a', sleeves: 'rolled', outfit: 'overalls', over: '#5a6a8a', pants: '#5a6a8a', boots: '#5a3a22', prop: 'none', mood: 'grin'},
};

function _arm(sh, el, hd, upper, lower, w, handCol){
  oline(sh, el, upper, w, 2); oline(el, hd, lower, w * 0.9, 2);
  line(sh, el, upper, w); // re-cover the joint outline
  ell(hd[0], hd[1], w * 0.62, w * 0.6, handCol, 2);
}
function _hair(c, cy){
  const H = c.hair;
  if (c.hairStyle === 'short'){
    g.beginPath(); g.moveTo(-22, cy + 2); g.bezierCurveTo(-26, cy - 30, 24, cy - 32, 22, cy + 2);
    g.quadraticCurveTo(20, cy - 10, 12, cy - 12); g.quadraticCurveTo(4, cy - 8, -2, cy - 13); g.quadraticCurveTo(-10, cy - 8, -16, cy - 12); g.quadraticCurveTo(-21, cy - 8, -22, cy + 2); g.closePath();
    g.fillStyle = H; g.fill(); stroke(2);
    line([-10, cy - 20], [-2, cy - 23], shade(H, 1.5), 2);
  } else if (c.hairStyle === 'wavy'){ // receding grey hair: thin top, bushy sides
    g.beginPath(); g.moveTo(-21, cy + 2); g.bezierCurveTo(-24, cy - 28, 23, cy - 28, 21, cy + 2); g.quadraticCurveTo(18, cy - 12, 8, cy - 16); g.quadraticCurveTo(0, cy - 19, -8, cy - 16); g.quadraticCurveTo(-18, cy - 12, -21, cy + 2); g.closePath();
    g.fillStyle = H; g.fill(); stroke(2);
    for (const sx of [-1, 1]) for (const [x, y, r] of [[21, cy - 5, 4.5], [21.5, cy + 1, 4], [19, cy - 11, 4.5]]) ell(sx * x, y, r, r, H, 1.8);
    line([-10, cy - 20], [-3, cy - 22], shade(H, 1.3), 2); line([4, cy - 18], [10, cy - 17], shade(H, 0.75), 1.5);
  } else if (c.hairStyle === 'braids' || c.hairStyle === 'tied'){
    g.beginPath(); g.moveTo(-22, cy + 4); g.bezierCurveTo(-25, cy - 30, 24, cy - 30, 22, cy + 4);
    g.quadraticCurveTo(18, cy - 14, 2, cy - 15); g.quadraticCurveTo(-14, cy - 14, -22, cy + 4); g.closePath();
    g.fillStyle = H; g.fill(); stroke(2);
    line([-6, cy - 22], [-1, cy - 14], shade(H, 0.7), 1.5); line([6, cy - 22], [3, cy - 14], shade(H, 0.7), 1.5);
    line([-12, cy - 19], [-6, cy - 22], shade(H, 1.5), 2);
  }
}
function _braids(c, cy){
  for (const sx of [-1, 1]){
    for (let k = 0; k < 6; k++){ const x = sx * (19 - k * 0.6), y = cy + 6 + k * 7; ell(x, y, 5.2 - k * 0.3, 4.6, c.hair, 1.8); line([x - 3, y - 1], [x + 2, y + 2], shade(c.hair, 0.65), 1.2); }
    ell(sx * 15.8, cy + 49, 3, 2.5, '#c9963c', 1.5);
  }
}
function _face(c, cy){
  const S = c.skin, D = shade(S, 0.8);
  // ears
  ell(-21, cy + 1, 4, 5.5, S, 2); ell(21, cy + 1, 4, 5.5, D, 2);
  // head
  ell(0, cy, 21, 22, S, 2.2);
  // jaw/cheek shade (right side)
  g.save(); g.beginPath(); g.ellipse(0, cy, 21, 22, 0, 0, Math.PI * 2); g.clip();
  ell(16, cy + 6, 12, 20, 'rgba(120,50,20,.18)'); ell(-10, cy + 8, 5, 3, 'rgba(230,110,90,.25)'); ell(10, cy + 8, 5, 3, 'rgba(230,110,90,.2)');
  if (c.beard === 'stubble'){ g.fillStyle = 'rgba(40,30,25,.13)'; g.beginPath(); g.ellipse(0, cy + 13, 18, 10, 0, 0, Math.PI * 2); g.fill(); }
  g.restore();
  // eyes
  const ey = cy + 1;
  for (const ex of [-8, 8]){
    ell(ex, ey, 4, 3.2, '#fbf6ea', 1.2);
    ell(ex + 0.8, ey + 0.4, 2, 2.3, '#2b1c12'); ell(ex + 0.2, ey - 0.5, 0.7, 0.7, '#fff');
    g.beginPath(); g.ellipse(ex, ey, 4.4, 3.4, 0, Math.PI * 1.05, Math.PI * 1.95); g.lineWidth = c.fem ? 2.6 : 2.2; g.strokeStyle = '#1c120b'; g.stroke();
    if (c.fem){ line([ex + (ex > 0 ? 4 : -4), ey - 1.5], [ex + (ex > 0 ? 6.5 : -6.5), ey - 3.5], '#1c120b', 1.6); }
  }
  if (c.age){ line([-14, ey + 4], [-11, ey + 5], 'rgba(90,40,20,.5)', 1.2); line([14, ey + 4], [11, ey + 5], 'rgba(90,40,20,.5)', 1.2); }
  // brows
  const bt = c.mood === 'focus' ? 2 : c.mood === 'neutral' ? 1 : 0;
  const bw = c.fem ? 2.2 : 3.4;
  line([-13, ey - 6 + (c.mood === 'smirk' ? 0 : 0)], [-4, ey - 7 + bt], c.brow, bw); line([4, ey - 7 + bt], [13, ey - 6 - (c.mood === 'smirk' ? 2 : 0)], c.brow, bw);
  // nose
  g.beginPath(); g.moveTo(1, ey + 2); g.quadraticCurveTo(4, ey + 8, 0, ey + 9); g.lineWidth = 1.8; g.strokeStyle = shade(S, 0.62); g.stroke();
  // beard / mustache
  if (c.beard === 'full'){
    g.beginPath(); g.moveTo(-21, cy - 1); g.quadraticCurveTo(-20, cy + 26, 0, cy + 30); g.quadraticCurveTo(20, cy + 26, 21, cy - 1);
    g.quadraticCurveTo(16, cy + 6, 9, cy + 10); g.quadraticCurveTo(0, cy + 8, -9, cy + 10); g.quadraticCurveTo(-16, cy + 6, -21, cy - 1); g.closePath();
    g.fillStyle = c.hair; g.fill(); stroke(2);
    line([-8, cy + 18], [-4, cy + 24], shade(c.hair, 1.5), 1.5); line([6, cy + 19], [3, cy + 25], shade(c.hair, 0.6), 1.5);
    ell(0, cy + 15, 5, 2, '#6a2a1e');
  }
  if (c.beard === 'mustache'){
    g.beginPath(); g.moveTo(0, ey + 9); g.bezierCurveTo(-8, ey + 6, -16, ey + 10, -19, ey + 6); g.bezierCurveTo(-17, ey + 15, -6, ey + 15, 0, ey + 12);
    g.bezierCurveTo(6, ey + 15, 17, ey + 15, 19, ey + 6); g.bezierCurveTo(16, ey + 10, 8, ey + 6, 0, ey + 9); g.closePath();
    g.fillStyle = c.hair; g.fill(); stroke(1.8);
  }
  // mouth
  const my = ey + 14;
  if (c.beard !== 'full'){
    if (c.mood === 'grin'){ g.beginPath(); g.moveTo(-8, my - 1); g.quadraticCurveTo(0, my + 8, 8, my - 1); g.closePath(); g.fillStyle = '#7a2a1e'; g.fill(); stroke(1.6); line([-6, my], [6, my], '#fff', 2); }
    else if (c.mood === 'smile'){ g.beginPath(); g.moveTo(-6, my + 1); g.quadraticCurveTo(0, my + 5, 6, my + 1); g.lineWidth = 1.8; g.strokeStyle = '#5a2418'; g.stroke(); }
    else if (c.mood === 'smirk'){ g.beginPath(); g.moveTo(-5, my + 1); g.quadraticCurveTo(1, my + 3, 6, my - 1); g.lineWidth = 1.8; g.strokeStyle = '#6a2a1e'; g.stroke(); }
    else { line([-5, my + 1], [5, my + 1], '#5a2418', 1.8); }
    if (c.fem) ell(0.5, my + 1.5, 4, 1.4, 'rgba(170,60,50,.45)');
  }
}
function _headgear(c, cy){
  if (c.head === 'goggles'){
    g.beginPath(); g.moveTo(-22, cy - 6); g.quadraticCurveTo(0, cy - 17, 22, cy - 6); g.lineWidth = 7; g.strokeStyle = OL; g.stroke(); g.lineWidth = 4.5; g.strokeStyle = '#4a3a2a'; g.stroke();
    for (const x of [-8, 8]){ ell(x, cy - 15, 8, 6.5, '#7a7a80', 2); ell(x, cy - 15, 5.5, 4.4, '#6fb0a8', 1.5); ell(x - 2, cy - 17, 1.8, 1.2, '#e8fff8'); }
  }
  if (c.head === 'loupe'){
    g.beginPath(); g.moveTo(-22, cy - 7); g.quadraticCurveTo(0, cy - 18, 22, cy - 7); g.lineWidth = 8; g.strokeStyle = OL; g.stroke(); g.lineWidth = 5.5; g.strokeStyle = '#2e3236'; g.stroke();
    poly([[-12, cy - 21], [12, cy - 21], [13, cy - 11], [-13, cy - 11]], '#3a4046', 2);
    ell(-6, cy - 16, 4.5, 3.6, '#8fb8d0', 1.5); ell(6, cy - 16, 4.5, 3.6, '#8fb8d0', 1.5); ell(-7, cy - 17, 1.4, 1, '#fff');
  }
  if (c.head === 'helmet'){
    g.beginPath(); g.moveTo(-25, cy - 6); g.quadraticCurveTo(-24, cy - 34, 0, cy - 35); g.quadraticCurveTo(24, cy - 34, 25, cy - 6); g.closePath(); g.fillStyle = '#d8a83a'; g.fill(); stroke(2.2);
    ell(0, cy - 6, 27, 5, '#b88a2a', 2); line([-12, cy - 28], [-4, cy - 32], '#f6d878', 2.5);
    poly([[-6, cy - 22], [6, cy - 22], [6, cy - 12], [-6, cy - 12]], '#4a4d55', 1.8); ell(0, cy - 17, 4, 4, '#fff6c0', 1.4); glow(0, cy - 17, 22, 'rgba(255,240,170,A)', 0.5);
  }
  if (c.head === 'pencil'){ oline([14, -126], [30, -140], '#e8b830', 3, 1.2); line([28, -138], [31, -141], '#3a2a1a', 2); }
  if (c.head === 'hat'){
    ell(0, cy - 10, 34, 9, '#5a3e28', 2.2);
    g.beginPath(); g.moveTo(-17, cy - 10); g.quadraticCurveTo(-18, cy - 36, 0, cy - 36); g.quadraticCurveTo(18, cy - 36, 17, cy - 10); g.closePath(); g.fillStyle = '#6e4c32'; g.fill(); stroke(2.2);
    line([-17, cy - 15], [17, cy - 15], '#3a2414', 4); line([-10, cy - 30], [-2, cy - 33], '#8a6a4a', 2);
  }
  if (c.head === 'scarf'){
    g.beginPath(); g.moveTo(-24, cy + 2); g.quadraticCurveTo(-26, cy - 32, 0, cy - 32); g.quadraticCurveTo(26, cy - 32, 24, cy + 2); g.quadraticCurveTo(14, cy - 14, 0, cy - 16); g.quadraticCurveTo(-14, cy - 14, -24, cy + 2); g.closePath(); g.fillStyle = '#d8b04a'; g.fill(); stroke(2.2);
    for (const [x, y] of [[-12, cy - 22], [4, cy - 26], [14, cy - 16], [-2, cy - 18]]) ell(x, y, 2.5, 2.5, '#b8402a');
  }
  if (c.head === 'bandana'){
    g.beginPath(); g.moveTo(-22, cy - 4); g.quadraticCurveTo(0, cy - 16, 22, cy - 4); g.lineWidth = 9; g.strokeStyle = OL; g.stroke(); g.lineWidth = 6.5; g.strokeStyle = '#8a6a44'; g.stroke();
    line([-14, cy - 10], [-4, cy - 13], '#a8885e', 1.5);
  }
}
function _prop(c, part){
  const B = c.build;
  if (c.prop === 'sack' && part === 'back'){
    blob(-30 * B, -90, 22, 10, 0.12, 0.85); g.fillStyle = '#c4ae82'; g.fill(); stroke(2.2);
    for (const [x, y, col] of [[-36, -104, '#3fae5e'], [-26, -108, '#c8323a'], [-18, -102, '#3fae5e'], [-30, -100, '#4a7ad0']]){ poly([[x * B, y - 6], [x * B + 6, y], [x * B, y + 6], [x * B - 6, y]], col, 1.6); line([x * B - 2, y - 2], [x * B + 1, y - 4], '#fff', 1.2); }
    line([-48 * B, -84], [-14 * B, -80], '#9a8458', 2);
  }
  if (c.prop === 'axe' && part === 'back'){
    oline([28 * B, -70], [-26, -132], '#a8783c', 5.5, 2);
    g.beginPath(); g.moveTo(-34, -124); g.lineTo(-48, -142); g.quadraticCurveTo(-40, -152, -28, -150); g.lineTo(-20, -136); g.closePath(); g.fillStyle = '#8a8e96'; g.fill(); stroke(2.2);
    line([-46, -142], [-30, -150], '#d8dce4', 1.8);
  }
  if (c.prop === 'pickaxe' && part === 'back'){
    oline([28 * B, -70], [-30, -128], '#9a6a3c', 5, 2);
    g.beginPath(); g.moveTo(-50, -114); g.quadraticCurveTo(-34, -142, -6, -142); g.quadraticCurveTo(-30, -134, -44, -110); g.closePath(); g.fillStyle = '#8a8e96'; g.fill(); stroke(2.2);
    line([-40, -122], [-16, -138], '#c8ccd4', 1.6);
  }
}
function _propFront(c){
  const B = c.build;
  if (c.prop === 'hammer'){ oline([26 * B, -46], [30 * B, -88], '#9a6a3c', 3.5, 1.5); poly([[30 * B - 10, -96], [30 * B + 10, -94], [30 * B + 10, -86], [30 * B - 10, -88]], '#7e828a', 1.8); line([30 * B - 9, -94], [30 * B + 9, -92], '#c8ccd4', 1.2); }
  if (c.prop === 'ladle'){ oline([26 * B, -46], [34 * B, -96], '#8a5a34', 3, 1.5); g.beginPath(); g.ellipse(34 * B + 2, -100, 8, 5, 0.3, 0, Math.PI * 2); g.fillStyle = '#8a8e96'; g.fill(); stroke(1.8); }
  if (c.prop === 'staff'){ oline([28 * B, 0], [28 * B, -150], '#6a4428', 4, 1.8); const x = 28 * B, y = -150; line([x, y], [x + 10, y - 4], '#2a1a10', 2); poly([[x + 4, y], [x + 16, y], [x + 15, y + 16], [x + 5, y + 16]], '#ffcf6a', 1.6); glow(x + 10, y + 8, 30, 'rgba(255,200,80,A)', 0.5); }
  if (c.prop === 'sack'){ // small brass scale in right hand
    const hx = 26 * B, hy = -44;
    line([hx, hy], [hx, hy + 14], '#8a6a2a', 2); line([hx - 12, hy + 14], [hx + 12, hy + 14], '#b8902e', 2.5);
    for (const sx of [-12, 12]){ line([hx + sx, hy + 14], [hx + sx - 4, hy + 24], '#8a6a2a', 1); line([hx + sx, hy + 14], [hx + sx + 4, hy + 24], '#8a6a2a', 1); g.beginPath(); g.ellipse(hx + sx, hy + 24, 6, 2.5, 0, 0, Math.PI); g.fillStyle = '#c9a03a'; g.fill(); stroke(1.4); }
  }
  if (c.prop === 'saw'){
    const x = 22, y = -40;
    ell(x + 10, y + 4, 17, 17, '#c9ccd2', 2.2); for (let k = 0; k < 16; k++){ const a = k / 16 * 6.283; line([x + 10 + Math.cos(a) * 15, y + 4 + Math.sin(a) * 15], [x + 10 + Math.cos(a + 0.2) * 18, y + 4 + Math.sin(a + 0.2) * 18], '#6a6e76', 1.4); }
    ell(x + 10, y + 4, 4, 4, '#5a5e66', 1.5);
    poly([[x - 16, y - 6], [x + 6, y - 10], [x + 10, y + 2], [x - 12, y + 6]], '#d8642a', 2.2); line([x - 12, y - 4], [x + 4, y - 7], '#f0a060', 2);
    poly([[x - 16, y - 6], [x - 26, y - 4], [x - 24, y + 2], [x - 12, y + 6]], '#2e2e30', 2);
  }
  if (c.prop === 'gem'){
    const x = 24 * B, y = -100;
    glow(x, y, 26, 'rgba(80,255,140,A)', 0.4);
    poly([[x, y - 13], [x + 7, y - 3], [x + 4, y + 9], [x - 5, y + 9], [x - 7, y - 3]], '#36b860', 2); poly([[x, y - 13], [x + 7, y - 3], [x, y + 1]], '#7ee89a', 0); line([x - 3, y - 6], [x - 1, y + 4], '#c8ffd8', 1.5);
    line([x - 2, y + 9], [x - 8, y + 22], '#a8acb4', 2); line([x + 3, y + 9], [x - 4, y + 22], '#a8acb4', 2);
  }
  if (c.prop === 'pan'){
    const x = 0, y = -50;
    ell(x, y + 3, 40 * B, 11, '#4a2e1a'); ell(x, y, 40 * B, 11, '#7a5232', 2.2); ell(x, y + 1, 32 * B, 7.5, '#5a3a22', 1.5);
    seed(4); for (let k = 0; k < 22; k++) ell(x + R(-26, 26) * B, y + 1 + R(-5, 5), 1.8, 1.4, pick(['#e8c040', '#d0b070', '#c8c0a8', '#e8c040']));
    for (const [gx, gy] of [[-10, 0], [8, 2], [16, -1]]) ell(gx, y + gy, 3, 2.2, '#3fc070', 1.2);
    ell(-34 * B, y - 2, 7, 6, c.gloves, 2); ell(34 * B, y - 2, 7, 6, c.gloves, 2);
  }
  if (c.prop === 'lantern'){
    const x = -26 * c.build - 2, y = -36;
    line([x, y - 8], [x, y], '#2a1a10', 1.5);
    poly([[x - 8, y], [x + 8, y], [x + 7, y + 4], [x - 7, y + 4]], '#5a4a30', 1.6);
    poly([[x - 7, y + 4], [x + 7, y + 4], [x + 8, y + 20], [x - 8, y + 20]], '#ffcf6a', 1.6);
    line([x, y + 4], [x, y + 20], '#5a4a30', 1.5); ell(x, y + 13, 2.5, 4, '#fff6c0');
    poly([[x - 9, y + 20], [x + 9, y + 20], [x + 8, y + 25], [x - 8, y + 25]], '#5a4a30', 1.6);
    glow(x, y + 12, 34, 'rgba(255,200,80,A)', 0.5);
    // red gem in right hand
    const gx = 26 * c.build + 2, gy = -98;
    glow(gx, gy, 22, 'rgba(255,60,80,A)', 0.4);
    poly([[gx, gy - 10], [gx + 7, gy - 2], [gx + 3, gy + 8], [gx - 4, gy + 8], [gx - 7, gy - 2]], '#d02a40', 2); poly([[gx, gy - 10], [gx + 7, gy - 2], [gx, gy]], '#ff7a8a', 0);
  }
}

function drawHeroLocal(c){
  const B = c.build, sw = 24 * B, ww = 18 * B * c.belly, ty = -86, by = -40;
  // shadow
  ell(4, 0, 30 * B, 9, 'rgba(25,20,10,.35)');
  if (c.hairStyle === 'tied'){ const cy = -112; ell(-14, cy - 6, 9, 8, c.hair, 2); g.beginPath(); g.moveTo(-18, cy - 2); g.quadraticCurveTo(-34, cy + 10, -26, cy + 32); g.quadraticCurveTo(-20, cy + 14, -10, cy + 2); g.closePath(); g.fillStyle = c.hair; g.fill(); stroke(2); }
  _prop(c, 'back');
  // legs
  const legW = 11 * B;
  for (const sx of [-1, 1]){
    const x0 = sx < 0 ? -ww + 3 : 1.5, x1 = sx < 0 ? -1.5 : ww - 3; g.save(); g.translate(0, -(sx < 0 ? HPOSE.lL : HPOSE.lR));
    poly([[x0, by - 4], [x1, by - 4], [x1 - sx * 1, -10], [x0 + sx * 1, -10]], c.pants, 2.2);
    if (c.prop === 'lantern' || c.outfit === 'vestgreen') poly([[x0 + 1, -30], [x1 - 1, -30], [x1 - 1, -20], [x0 + 1, -20]], shade(c.pants, 0.7), 1.6); // knee pads
    if (sx > 0) poly([[x1 - 4, by - 3], [x1 - 0.5, by - 3], [x1 - 1.5, -11], [x1 - 4.5, -11]], shade(c.pants, 0.72), 0);
    line([sx * 6, by], [sx * 7, -14], shade(c.pants, 0.75), 1.4); g.restore();
  }
  // boots
  for (const sx of [-1, 1]){
    const x0 = sx < 0 ? -ww : 0.5, x1 = sx < 0 ? -0.5 : ww; const top = c.rubber ? -26 : -16; g.save(); g.translate(0, -(sx < 0 ? HPOSE.lL : HPOSE.lR));
    g.beginPath(); g.moveTo(x0, top); g.lineTo(x1, top); g.lineTo(x1 + (sx > 0 ? 3 : 0), -3); g.quadraticCurveTo((x0 + x1) / 2, 2, x0 - (sx < 0 ? 3 : 0), -3); g.closePath(); g.fillStyle = c.boots; g.fill(); stroke(2.2);
    line([x0 - (sx < 0 ? 3 : 0), -2], [x1 + (sx > 0 ? 3 : 0), -2], shade(c.boots, 0.6), 2.5);
    line([x0 + 2, top + 3], [x0 + 5, top + 3], shade(c.boots, 1.4), 1.5); g.restore();
  }
  // torso
  const torso = () => { g.beginPath(); g.moveTo(-sw, ty + 6); g.quadraticCurveTo(-sw - 2, ty - 2, -sw + 8, ty - 3); g.lineTo(sw - 8, ty - 3); g.quadraticCurveTo(sw + 2, ty - 2, sw, ty + 6);
    g.quadraticCurveTo(ww + 4 * (c.belly - 0.9), (ty + by) / 2 + 8, ww, by); g.lineTo(-ww, by); g.quadraticCurveTo(-ww - 4 * (c.belly - 0.9), (ty + by) / 2 + 8, -sw, ty + 6); g.closePath(); };
  torso(); g.fillStyle = c.shirt; g.fill(); stroke(2.2);
  if (c.plaid){ g.save(); torso(); g.clip(); for (let k = -40; k <= 40; k += 9){ line([k, ty - 10], [k, by + 10], 'rgba(30,10,10,.45)', 3); line([-40, ty + 40 + k], [40, ty + 40 + k], 'rgba(30,10,10,.4)', 3); line([k + 3, ty - 10], [k + 3, by + 10], 'rgba(255,220,180,.15)', 1); } g.restore(); torso(); stroke(2.2); }
  g.save(); torso(); g.clip();
  if (c.outfit === 'torn'){ line([-14, ty + 12], [-4, ty + 16], shade(c.shirt, 0.75), 1.5); line([4, ty + 16], [14, ty + 12], shade(c.shirt, 0.75), 1.5); poly([[-6, ty + 14], [2, ty + 10], [0, ty + 22], [-8, ty + 20]], shade(c.skin, 0.9), 1.2); line([8, ty + 26], [14, ty + 34], shade(c.shirt, 0.7), 1.5); line([-14, ty + 30], [-8, ty + 36], shade(c.shirt, 0.7), 1.5); }
  if (c.outfit === 'vest' || c.outfit === 'vestgreen'){
    const V = c.vest;
    poly([[-sw - 2, ty - 4], [-6, ty - 4], [-5, by + 2], [-ww - 6, by + 2]], V, 2); poly([[sw + 2, ty - 4], [6, ty - 4], [5, by + 2], [ww + 6, by + 2]], shade(V, 0.95), 2);
    if (c.outfit === 'vestgreen'){ for (const sx of [-1, 1]){ poly([[sx * 8, ty + 18], [sx * (sw - 4), ty + 18], [sx * (sw - 4), ty + 30], [sx * 8, ty + 30]], shade(V, 0.85), 1.6); line([sx * 8, ty + 22], [sx * (sw - 4), ty + 22], shade(V, 0.6), 1.4); } }
    else { for (let k = 0; k < 3; k++) ell(5, ty + 12 + k * 9, 1.8, 1.8, '#c9a03a', 1); line([-sw + 4, ty + 26], [-10, ty + 26], shade(V, 0.7), 1.5); }
  }
  if (c.outfit === 'overalls'){
    poly([[-15 * B, ty + 12], [15 * B, ty + 12], [ww + 2, by + 2], [-ww - 2, by + 2]], c.over, 2);
    poly([[-8, ty + 16], [8, ty + 16], [8, ty + 26], [-8, ty + 26]], shade(c.over, 0.88), 1.5);
    for (const sx of [-1, 1]){ line([sx * 13 * B, ty + 12], [sx * (sw - 6), ty - 2], OL, 7); line([sx * 13 * B, ty + 12], [sx * (sw - 6), ty - 2], c.over, 4.5); ell(sx * 12 * B, ty + 13, 2.4, 2.4, '#c9a03a', 1.2); }
  }
  if (c.outfit === 'apron' || c.outfit === 'toolapron'){
    // neck straps
    for (const sx of [-1, 1]){ line([sx * 11, ty + 8], [sx * 7, ty - 4], OL, 6); line([sx * 11, ty + 8], [sx * 7, ty - 4], shade(c.apron, 0.8), 3.5); }
  }
  if (c.fem && c.outfit === 'apron'){ ell(-sw + 2, ty + 8, 8, 9, c.skin); } // bare shoulders
  // cel shadow on right
  g.fillStyle = 'rgba(60,25,10,.2)'; g.fillRect(sw * 0.35, ty - 10, 60, 80);
  g.restore();
  torso(); stroke(2.2);
  // belt
  if (c.outfit !== 'overalls'){ poly([[-ww - 1, by - 9], [ww + 1, by - 9], [ww + 1, by - 2], [-ww - 1, by - 2]], '#3e2616', 2); poly([[-4, by - 10], [4, by - 10], [4, by - 1], [-4, by - 1]], '#c9a03a', 1.6); ell(ww - 4, by + 3, 6, 7, '#5a3a22', 1.8); }
  // apron over legs
  if (c.outfit === 'apron' || c.outfit === 'toolapron'){
    const A = c.apron;
    g.beginPath(); g.moveTo(-13 * B, ty + 8); g.lineTo(13 * B, ty + 8); g.lineTo(ww + 3, by - 4); g.lineTo(ww + 1, -18); g.quadraticCurveTo(0, -14, -ww - 1, -18); g.lineTo(-ww - 3, by - 4); g.closePath();
    g.fillStyle = A; g.fill(); stroke(2.2);
    line([-10, ty + 14], [-9, -22], shade(A, 1.25), 2); line([ww - 2, by - 2], [ww - 3, -20], shade(A, 0.7), 2.5);
    if (c.outfit === 'toolapron'){
      poly([[-14, by - 2], [14, by - 2], [14, by + 12], [-14, by + 12]], shade(A, 0.85), 1.8);
      for (let k = 0; k < 5; k++){ const x = -11 + k * 5.5; line([x, by - 10], [x, by - 1], '#b8bcc4', 2.2); }
      line([-8, by + 2], [-8, by + 20], '#8a6a3c', 2.5); line([8, by + 2], [9, by + 22], '#b8bcc4', 2);
    } else {
      poly([[-12, by + 4], [10, by + 4], [10, by + 16], [-12, by + 16]], shade(A, 0.85), 1.8);
      line([-6, by - 2], [-6, by + 12], '#b8bcc4', 2); line([2, by - 4], [3, by + 12], '#8a6a3c', 2.2);
    }
    line([-ww - 3, by - 6], [ww + 3, by - 6], OL, 3);
  }
  if (c.outfit === 'dress'){
    g.beginPath(); g.moveTo(-ww - 2, by - 4); g.lineTo(ww + 2, by - 4); g.quadraticCurveTo(ww + 10, -20, ww + 8, -14); g.quadraticCurveTo(0, -8, -ww - 8, -14); g.quadraticCurveTo(-ww - 10, -20, -ww - 2, by - 4); g.closePath(); g.fillStyle = c.skirt; g.fill(); stroke(2.2);
    for (const x of [-10, 0, 10]) line([x * 0.6, by], [x, -14], shade(c.skirt, 0.75), 1.5);
    g.beginPath(); g.moveTo(-12, ty + 14); g.lineTo(12, ty + 14); g.lineTo(14, -24); g.quadraticCurveTo(0, -20, -14, -24); g.closePath(); g.fillStyle = c.apron; g.fill(); stroke(2);
  }
  if (c.dirt){ for (const [x, y] of [[-8, -70], [10, -58], [-12, -30], [6, -24]]) ell(x, y, 4, 2.5, 'rgba(40,30,20,.3)'); }
  // arms
  const upperCol = c.sleeves === 'none' ? c.skin : c.shirt;
  const foreCol = c.sleeves === 'long' ? c.shirt : c.skin;
  const hand = c.gloves || c.skin;
  const aw = 10 * B;
  let L, Rr;
  switch (c.prop){
    case 'sack': L = [[-sw + 2, ty + 4], [-sw - 8, ty + 4], [-sw + 2, ty - 8]]; Rr = [[sw - 2, ty + 4], [sw + 5, ty + 24], [26 * B, -46]]; break;
    case 'axe': case 'pickaxe': L = [[-sw + 2, ty + 4], [-sw - 6, ty + 24], [-sw - 3, -48]]; Rr = [[sw - 2, ty + 4], [sw + 10, ty + 10], [28 * B, -72]]; break;
    case 'saw': L = [[-sw + 2, ty + 4], [-sw - 6, ty + 24], [-sw - 2, -48]]; Rr = [[sw - 2, ty + 4], [sw + 6, ty + 22], [18, -44]]; break;
    case 'gem': L = [[-sw + 2, ty + 4], [-sw - 6, ty + 24], [-sw - 2, -48]]; Rr = [[sw - 2, ty + 4], [sw + 12, ty + 18], [24 * B - 4, -88]]; break;
    case 'pan': L = [[-sw + 2, ty + 4], [-sw - 4, ty + 24], [-34 * B, -52]]; Rr = [[sw - 2, ty + 4], [sw + 4, ty + 24], [34 * B, -52]]; break;
    case 'hammer': case 'ladle': L = [[-sw + 2, ty + 4], [-sw - 6, ty + 24], [-sw - 2, -48]]; Rr = [[sw - 2, ty + 4], [sw + 8, ty + 22], [26 * B, -46]]; break;
    case 'staff': L = [[-sw + 2, ty + 4], [-sw - 6, ty + 24], [-sw - 2, -48]]; Rr = [[sw - 2, ty + 4], [sw + 8, ty + 18], [28 * B, -66]]; break;
    case 'none': L = [[-sw + 2, ty + 4], [-sw - 8, ty + 22], [-sw - 6, -46]]; Rr = [[sw - 2, ty + 4], [sw + 8, ty + 22], [sw + 6, -46]]; break;
    case 'lantern': L = [[-sw + 2, ty + 4], [-sw - 6, ty + 24], [-26 * B - 2, -46]]; Rr = [[sw - 2, ty + 4], [sw + 12, ty + 18], [26 * B, -90]]; break;
  }
  if (HPOSE.arm){ L = L.map((p, i) => i ? [p[0] - HPOSE.arm * i * 0.5, p[1] - Math.abs(HPOSE.arm) * 0.2 * i] : p); if (c.prop === 'none') Rr = Rr.map((p, i) => i ? [p[0] + HPOSE.arm * i * 0.5, p[1] - Math.abs(HPOSE.arm) * 0.2 * i] : p); }
  for (const A of [L, Rr]){
    _arm(A[0], A[1], A[2], upperCol, foreCol, aw, hand);
    if (c.sleeves === 'rolled'){ const t = 0.75; const p = [A[0][0] + (A[1][0] - A[0][0]) * t, A[0][1] + (A[1][1] - A[0][1]) * t]; oline([p[0] - aw * 0.1, p[1] - aw * 0.25], [p[0] + aw * 0.1, p[1] + aw * 0.25], shade(c.shirt, 0.9), aw * 0.75, 1.6); }
    if (c.bracers){ const p = [A[1][0] + (A[2][0] - A[1][0]) * 0.55, A[1][1] + (A[2][1] - A[1][1]) * 0.55]; ell(p[0], p[1], aw * 0.55, aw * 0.6, c.bracers, 1.6); }
    if (c.sleeves === 'none'){ const m = [(A[0][0] + A[1][0]) / 2, (A[0][1] + A[1][1]) / 2]; ell(m[0] + aw * 0.2, m[1], aw * 0.22, aw * 0.5, 'rgba(110,50,20,.25)'); }
    if (c.sleeves === 'none' && B > 1.2){ line([A[0][0] - 2, A[0][1] + 6], [A[1][0] - 2, A[1][1] - 4], shade(c.skin, 0.8), 1.6); }
  }
  // head
  const cy = -112;
  poly([[-6, ty - 4], [6, ty - 4], [6, ty - 12], [-6, ty - 12]], shade(c.skin, 0.8), 2);
  if (c.hairStyle === 'braids') _braids(c, cy);
  _face(c, cy);
  _hair(c, cy);
  _headgear(c, cy);
  _propFront(c);
}

// Render a hero into an offscreen canvas, apply cel shading + rim, return canvas.
function heroSprite(key, scale){
  const c = HEROES[key];
  const W = 170, H = 200; // local units
  const cv = document.createElement('canvas'); cv.width = Math.ceil(W * scale); cv.height = Math.ceil(H * scale);
  const ctx = cv.getContext('2d'); const prev = g; setCtx(ctx);
  ctx.setTransform(scale * c.h, 0, 0, scale * c.h, W / 2 * scale, (H - 12) * scale);
  drawHeroLocal(c);
  // warm rim light from the left (sunset) on top of everything
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-atop';
  const gr = ctx.createLinearGradient(0, 0, cv.width, 0);
  gr.addColorStop(0, 'rgba(255,200,120,.10)'); gr.addColorStop(0.42, 'rgba(255,200,120,0)'); gr.addColorStop(0.53, 'rgba(40,20,10,0)'); gr.addColorStop(0.58, 'rgba(40,20,10,.16)'); gr.addColorStop(1, 'rgba(40,20,10,.24)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.globalCompositeOperation = 'source-over';
  setCtx(prev);
  return {cv, ox: W / 2 * scale, oy: (H - 12) * scale};
}
function placeHero(key, x, y, scale = 0.62){
  return {d: x + y, f: () => { const s = heroSprite(key, scale * 2); const [px, py] = P(x, y, 0); g.drawImage(s.cv, px - s.ox / 2, py - s.oy / 2, s.cv.width / 2, s.cv.height / 2); }};
}
