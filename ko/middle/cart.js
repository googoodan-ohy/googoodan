(function () {
'use strict';
var KEY = 'middlePick2', MAX = 40, FIRSTN = 5, box = {}, CM = null, folded = innerWidth < 1100, open = false, warn = '';
try { box = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) {}
var store = function () { try { sessionStorage.setItem(KEY, JSON.stringify(box)); } catch (e) {} };
var has = function (t) { return Object.prototype.hasOwnProperty.call(U.types, t); };
var mine = function () { return (box[U.id] || []).filter(function (x) { return has(x[0]) && x[1] > 0; }); };
var sum = function (L) { return L.reduce(function (a, x) { return a + x[1]; }, 0); };
var phone = function () { return matchMedia('screen and (max-width:760px)').matches; };
var st = document.createElement('style');
st.textContent = '.q .re{top:3px;width:25px;padding:0;font-size:13px;line-height:18px}' +
 '.pk{position:absolute;right:0;top:24px;width:25px;padding:0;font-size:11px;letter-spacing:-.5px;line-height:15px;border-radius:5px;border-color:var(--g);color:var(--g);white-space:nowrap;z-index:1}' +
 '.pk.has{background:var(--o);border-color:var(--o);color:#fff;font-weight:bold}.pk::after{content:"";position:absolute;inset:-2px -2px -5px -14px}' +
 '@media screen{.q.can{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.q.picked{background:#ed764b1c;box-shadow:inset 0 0 0 2px var(--o)}}' +
 '@media screen and (hover:hover){.q.can:hover{background:#ed764b12;outline:2px dashed var(--o);outline-offset:-2px}}' +
 '#cartback[hidden],#cartbar[hidden],#cartbox[hidden],#cartbar,#cartopen,#cartclose{display:none}' +
 '#cartbox{flex:none;width:274px;margin:8px;display:flex;flex-direction:column;min-height:0;background:#fff;border:2px solid var(--o);border-radius:12px;box-shadow:0 4px 16px #0003;font-size:14px;overflow:hidden}' +
 '.chead{display:flex;gap:6px;align-items:center;padding:9px 10px;border-bottom:1px solid #eadfc0}.chead b{flex:1;color:var(--g);font-size:16px}.chead button{font-size:12px;padding:4px 8px}' +
 '#cartlist{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;margin:0;padding:0 10px;list-style:none}#cartlist li{padding:7px 0;border-bottom:1px solid #eee}' +
 '.cnm{font-size:12.5px;line-height:2.5;max-height:5em;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere;word-break:keep-all}.cnm small{color:#fff;background:var(--g);border-radius:4px;padding:1px 5px;margin-right:5px}' +
 '.cct{display:flex;gap:6px;align-items:center;margin-top:4px}.cct button{width:32px;height:30px;padding:0;font-size:16px}.cct span{min-width:2.2em;text-align:center;font-weight:bold}.cct .cdel{margin-left:auto;font-size:13px;border-color:#ccc}.cct button:disabled{opacity:.35;cursor:default}' +
 '.cfoot{padding:8px 10px 10px;border-top:1px solid #eadfc0;text-align:center}#cartsum{font-weight:bold;margin-bottom:4px}#cartwarn{color:#a22;font-size:12px;margin-bottom:5px}#cartwarn:empty{display:none}#cartmake{width:100%;padding:12px;font-size:16px}' +
 '@media screen and (min-width:761px){body.cartopen #pick{width:max(230px,min(40%,calc(100% - 290px - 836px)))}body.cartfold #pick{width:max(230px,min(40%,calc(100% - 56px - 836px)))}body.cartopen #view,body.cartfold #view{flex:1;width:auto;min-width:0}' +
 '#cartbox.folded{width:44px;margin:8px 6px;align-self:flex-start}#cartbox.folded>:not(#cartopen){display:none}#cartbox.folded #cartopen{display:block;writing-mode:vertical-rl;border:0;border-radius:0;padding:14px 9px;background:var(--o);color:#fff;font-weight:bold}}' +
 '@media screen and (max-width:760px){.pk.low{top:100%;width:76px;font-size:21px;line-height:32px;letter-spacing:0;border-width:2px}.pk.low::after{inset:-2px -6px -8px -16px}.q.picked{box-shadow:inset 0 0 0 3px var(--o)}' +
 '#cartbar:not([hidden]){display:block;flex:none;width:100%;border:0;border-top:3px solid var(--o);border-radius:0;background:#fff;padding:11px 12px calc(11px + env(safe-area-inset-bottom,0px));font-weight:bold;color:var(--g);box-shadow:0 -2px 8px #0002}#cartbar small{display:block;color:#a22;font-weight:normal}' +
 '#cartbox{display:none;position:fixed;left:0;right:0;bottom:0;width:auto;margin:0;max-height:78vh;max-height:78dvh;z-index:20;border-width:3px 0 0;border-radius:16px 16px 0 0;box-shadow:0 0 0 100vmax #0006;padding-bottom:env(safe-area-inset-bottom,0px)}#cartbox.open:not([hidden]){display:flex}#cartfold{display:none}#cartclose{display:inline-block}.cct button{width:42px;height:36px}}' +
 '@media print{#cartbar,#cartbox,#cartback,.pk{display:none!important}}';
document.head.appendChild(st);
var el = function (tag, id) { var e = document.createElement(tag); e.id = id; return e; };
var aside = el('aside', 'cartbox'); aside.hidden = true; aside.setAttribute('aria-label', '담은 문제');
aside.innerHTML = '<button type="button" id="cartopen" aria-label="담은 문제 상자 펼치기"></button><div class="chead"><b>담은 문제</b><button type="button" id="cartclear">모두 비우기</button><button type="button" id="cartfold">접기 ▶</button><button type="button" id="cartclose">닫기 ▼</button></div><ol id="cartlist"></ol><div class="cfoot"><div id="cartsum" aria-live="polite"></div><div id="cartwarn" role="status"></div><button type="button" class="main" id="cartmake">이대로 시험지 만들기</button></div>';
document.querySelector('main').appendChild(aside);
var bar = el('button', 'cartbar'); bar.type = 'button'; bar.hidden = true;
document.body.insertBefore(bar, document.querySelector('main').nextSibling);
var back = el('button', 'cartback'); back.hidden = true; back.textContent = '단원 시험지로 돌아가기';
$('tools').insertBefore(back, $('again'));
function drawBox(L) {
 var total = sum(L), y = $('cartlist').scrollTop;
 $('cartlist').innerHTML = L.map(function (x, i) {
  return '<li data-i="' + i + '"><div class="cnm"><small>' + U.types[x[0]] + '단계</small>' + rich(String(x[2])) + '</div><div class="cct"><button type="button" data-a="-1" aria-label="한 문제 줄이기"' + (x[1] <= 1 ? ' disabled' : '') + '>−</button><span>' + x[1] + '</span><button type="button" data-a="1" aria-label="한 문제 늘리기"' + (total >= MAX ? ' disabled' : '') + '>+</button><button type="button" class="cdel" data-a="0" aria-label="빼기">✕</button></div></li>';
 }).join('');
 $('cartlist').scrollTop = y;
 $('cartsum').textContent = '합계 ' + total + '문제';
 $('cartwarn').textContent = warn || (total >= MAX ? '합계는 ' + MAX + '문제까지입니다.' : '');
 $('cartopen').textContent = '◀ 담은 문제 ' + total;
 bar.innerHTML = '담은 ' + L.length + '유형 · ' + total + '문제 ▲' + (warn ? '<small>' + esc(warn) + '</small>' : '');
}
function sync() {
 var L = mine(), shown = $('unit').value === U.id, on = !!L.length && shown, wide = !phone();
 if (!on) open = false;
 aside.hidden = !on; bar.hidden = !on;
 aside.classList.toggle('folded', folded); aside.classList.toggle('open', open);
 document.body.classList.toggle('cartopen', on && wide && !folded); document.body.classList.toggle('cartfold', on && wide && folded);
 back.hidden = !CM || !shown;
 drawBox(L);
 var picked = L.map(function (x) { return x[0]; });
 document.querySelectorAll('#pages .pk').forEach(function (b) {
  var p = picked.indexOf(items[+b.dataset.i].t) >= 0;
  b.parentNode.classList.toggle('picked', p); b.classList.toggle('has', p); b.textContent = p ? '담음' : '담기'; b.setAttribute('aria-pressed', p);
  b.parentNode.title = p ? '누르면 담은 유형에서 뺍니다' : '누르면 이 유형을 담습니다';
 });
 fit();
}
function decorate() {
 if (showAns) return;
 [].slice.call(document.querySelectorAll('#pages .q')).forEach(function (q, i) {
  var b = document.createElement('button'); b.type = 'button'; b.className = 'pk'; b.dataset.i = i;
  var c = q.parentNode, n = q.nextElementSibling, end = n ? n.offsetTop : c.offsetTop + c.clientHeight;
  if (end - q.offsetTop - q.offsetHeight >= 40) b.classList.add('low');
  q.classList.add('can'); q.appendChild(b);
 });
}
function toggle(r) {
 var L = mine(), k = L.map(function (x) { return x[0]; }).indexOf(r.t);
 warn = '';
 if (k >= 0) L.splice(k, 1);
 else {
  var n = Math.min(FIRSTN, MAX - sum(L));
  if (n <= 0) warn = MAX + '문제가 가득 차서 담지 못했습니다. 수를 줄여 주세요.';
  else { L.push([r.t, n, r.question.split('\n')[0]]); if (n < FIRSTN) warn = '남은 ' + n + '문제만 담았습니다.'; }
 }
 box[U.id] = L; store(); sync();
}
var baseRender = window.render, baseGenerate = window.generate, baseTitle = window.title, baseHash = window.hashStr, baseLoad = window.load, baseSet = window.setUnit, baseOpen = window.openUnit;
var keep = function () { if (CM) { CM = CM.filter(function (x) { return has(x[0]); }); if (!CM.length) CM = null; } };
window.render = function (msg) {
 if (CM && !msg && items.length < Math.min(MAX, sum(CM))) msg = '서로 다른 문제가 모자라 ' + items.length + '문제만 담겼습니다.';
 baseRender(msg); decorate(); sync();
};
window.setUnit = function (id) { baseSet(id); keep(); warn = ''; sync(); };
window.title = function () { return CM ? '중' + gradeOf(U) + ' ' + U.title + ' · 담은 유형' : baseTitle(); };
window.hashStr = function () { return baseHash() + (CM ? '&k=' + CM.map(function (x) { return x[0] + '.' + x[1]; }).join('_') : ''); };
window.openUnit = function (u) { CM = null; baseOpen(u); };
function parse(h) {
 var H = new URLSearchParams(h), split = function (s) { return (s || '').split('_').filter(Boolean); };
 var k = split(H.get('k')).map(function (x) { var a = x.lastIndexOf('.'); return [x.slice(0, a), Math.max(0, Math.min(MAX, parseInt(x.slice(a + 1), 10) || 0))]; }).filter(function (x) { return x[0] && x[1]; });
 if (k.length) return k;
 var c = split(H.get('c')); if (!c.length) return null;
 var p = split(H.get('p')).map(function (x) { return x.slice(0, x.lastIndexOf('.')); }), n = Math.min(MAX, parseInt(H.get('n'), 10) || 20);
 return c.map(function (t, i) { return [t, p.length ? p.filter(function (v) { return v === t; }).length : Math.floor(n / c.length) + (i < n % c.length ? 1 : 0)]; }).filter(function (x) { return x[1]; });
}
window.load = function (h) { CM = parse(h); baseLoad(h); };
function arrange(G) {
 var out = [], last = null;
 for (;;) {
  var A = shuffle(G.filter(function (g) { return g.length; })); if (!A.length) return out;
  var B = A.filter(function (g) { return g[0].t !== last; }); if (!B.length) B = A;
  var best = B.reduce(function (a, g) { return g.length > a.length ? g : a; });
  var r = best.shift(); out.push(r); last = r.t;
 }
}
window.generate = function () {
 keep();
 if (!CM) return baseGenerate();
 var used = new Set(), prev = $('diff').checked ? new Set(items.map(key)) : new Set(), sc = new Set(), psc = scenesOf(items), reused = 0, total = 0, short = [];
 var G = shuffle(CM.slice()).map(function (x) {
  var got = [], want = Math.min(x[1], MAX - total);
  [0, 1].forEach(function (pass) {
   var u = pass ? used : new Set([].concat(Array.from(used), Array.from(prev)));
   while (got.length < want) { var r = draw1(x[0], u, sc, psc); if (!r) break; used.add(key(r)); got.push(r); if (pass) reused++; }
  });
  total += got.length; if (got.length < want) short.push(want - got.length);
  return got;
 });
 items = arrange(G);
 var msg = short.length ? '유형 ' + short.length + '개는 서로 다른 문제가 모자라 모두 ' + items.length + '문제만 만들었습니다. ' : '';
 if (reused && prev.size) msg += '새 문제가 모자라 지난 장의 문제 ' + reused + '개를 다시 썼습니다.';
 render(msg); saveHash();
};
var ptr = {}, down = null, scrolled = 0;
document.addEventListener('scroll', function () { scrolled = Date.now(); if (down) down.bad = true; }, true);
$('pages').addEventListener('pointerdown', function (e) {
 ptr[e.pointerId] = 1;
 if (Object.keys(ptr).length > 1) { if (down) down.bad = true; return; }
 down = { x: e.clientX, y: e.clientY, t: Date.now(), touch: e.pointerType === 'touch', bad: e.pointerType === 'touch' && Date.now() - scrolled < 150 };
});
addEventListener('pointermove', function (e) { if (down && ptr[e.pointerId] && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 8) down.bad = true; }, true);
addEventListener('pointerup', function (e) { delete ptr[e.pointerId]; if (down && down.touch && Date.now() - down.t > 600) down.bad = true; }, true);
addEventListener('pointercancel', function (e) { delete ptr[e.pointerId]; if (down) down.bad = true; }, true);
$('pages').addEventListener('click', function (e) {
 var b = e.target.closest('.pk'), d = down; down = null;
 if (!b) {
  if (e.target.closest('button,a,input,select')) return;
  var q = e.target.closest('.q'); b = q && q.querySelector('.pk');
  if (!b || e.detail > 1 || (d && d.bad) || String(getSelection()).trim()) return;
 }
 toggle(items[+b.dataset.i]);
});
$('cartlist').onclick = function (e) {
 var b = e.target.closest('button'); if (!b) return;
 var L = mine(), i = +b.closest('li').dataset.i, a = +b.dataset.a;
 warn = '';
 if (!a) L.splice(i, 1); else if (a < 0) L[i][1] = Math.max(1, L[i][1] - 1); else if (sum(L) < MAX) L[i][1]++;
 box[U.id] = L; store(); sync();
 var f = a && document.querySelector('#cartlist li[data-i="' + i + '"] button[data-a="' + a + '"]'); if (f) f.focus({ preventScroll: true });
};
$('cartmake').onclick = function () {
 var L = mine(); if (!L.length) return;
 CM = L.map(function (x) { return [x[0], x[1]]; });
 setChecks([]); showAns = false; $('ans').textContent = '정답지'; warn = ''; open = false;
 document.body.dataset.screen = 'sheet'; sync(); generate();
 $('view').scrollTop = 0; document.querySelector('main').scrollTop = 0;
};
$('cartclear').onclick = function () { delete box[U.id]; warn = ''; store(); sync(); };
$('cartfold').onclick = function () { folded = true; sync(); };
$('cartopen').onclick = function () { folded = false; sync(); };
bar.onclick = function () { open = true; sync(); };
$('cartclose').onclick = function () { open = false; sync(); };
back.onclick = function () { CM = null; setChecks([]); items = []; generate(); sync(); $('view').scrollTop = 0; document.querySelector('main').scrollTop = 0; };
['list', 'n'].forEach(function (id) { var base = $(id).onchange; $(id).onchange = function (e) { CM = null; base.call(this, e); }; });
['grade', 'sem', 'unit'].forEach(function (id) { $(id).addEventListener('change', sync); });
$('go').addEventListener('click', sync);
$('back').addEventListener('click', sync);
addEventListener('resize', sync);
})();
