// 담기(중등·고등 공통, 12/01): 단원·단계·문제 수 묶음을 담아 문제지 한 벌로. 목록 창은 화면을 따라다니고 인쇄에는 안 나온다.
// screen.js 의 CART_API { key, current() -> {u,l}, info(b) -> {chip,name} 또는 null, make(list), removed(뺀 줄들) } 를 쓰고, refresh() 로 다시 그린다.
const CART = (function () {
'use strict';
const MAX = 80;
let API, list = [], fold = false, warn = '';
const el = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const phone = () => matchMedia('screen and (max-width:760px)').matches;
const total = () => list.reduce((a, b) => a + b.n, 0);
const lvText = l => l.split('').join('·') + '단계';
// 주소 꼴: 단원.단계.문제수_…
const encode = L => L.map(b => b.u + '.' + b.l + '.' + b.n).join('_');
function decode(s) {
  const out = []; let sum = 0;
  for (const x of String(s || '').split('_')) {
    const m = x.match(/^([\w-]+)\.([1-4]{1,4})\.(\d{1,3})$/); if (!m) continue;
    const b = { u: m[1], l: m[2], n: Math.min(+m[3], MAX - sum) };
    if (b.n > 0 && API.info(b)) { out.push(b); sum += b.n; }
  }
  return out;
}
const save = () => { try { sessionStorage.setItem(API.key, JSON.stringify({ p: encode(list), fold })); } catch (e) {} };
const CSS = '#addrow{display:flex;gap:6px;margin-top:14px}#addrow select{flex:none}#addrow button{flex:1;border-width:2px;border-color:var(--o);color:var(--g);font-weight:700;padding:9px}' +
 '#cart{display:flex;flex-direction:column;position:fixed;right:14px;bottom:14px;width:316px;max-height:min(62vh,520px);z-index:15;background:#fff;border:2px solid var(--o);border-radius:12px;box-shadow:0 5px 20px #0004;font-size:14px;overflow:hidden}' +
 '#cart[hidden],#cart.fold .cbody,#cart.fold #cartclear{display:none}' +
 '#cart .chead{display:flex;gap:6px;align-items:center;padding:7px 8px 7px 12px;background:#fff6f1}#cart .chead b{flex:1;color:var(--g);font-size:14px;white-space:nowrap}#cart .chead button{font-size:12px;padding:3px 8px}' +
 '#cart .cbody{display:flex;flex-direction:column;min-height:0;border-top:1px solid var(--line)}#cartlist{margin:0;padding:0 10px;list-style:none;overflow:auto;min-height:0;overscroll-behavior:contain}' +
 '#cartlist li{display:flex;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid #eee;font-size:12.5px;line-height:1.45}#cartlist li span{flex:1;min-width:0;word-break:keep-all}#cartlist small{color:#fff;background:var(--g);border-radius:4px;padding:0 5px;margin-right:5px;font-size:11px;white-space:nowrap}#cartlist button{flex:none;width:28px;height:28px;padding:0;border-color:#ccc;font-size:12px}' +
 '#cartwarn{color:#a22;font-size:12px;padding:4px 12px 0}#cartwarn:empty{display:none}#cartmake{margin:8px 10px 10px;padding:10px;font-size:15px}' +
 // PC: 문제지 오른쪽 바깥에 자리가 있으면 거기(cartside), 좁으면 아래에 창 높이만큼 여백. 접으면 작은 창
 '@media screen and (min-width:761px){body.cartopen #view,body.cartfolded #view{padding-bottom:var(--cartpad,30px)}body.cartside #view{padding-right:var(--cartroom);padding-bottom:30px}body.cartopen #pick,body.cartfolded #pick{padding-bottom:18px}' +
 '#cart{right:22px}body.cartside #cart{width:var(--cartw)}#cart.fold{width:auto}#cart.fold .chead{padding:4px 5px 4px 9px;gap:5px}#cart.fold .chead b{font-size:12px}#cart.fold .chead button{font-size:11px;padding:2px 6px}' +
 'body.cartside #cart .chead{flex-wrap:wrap}body.cartside #cart .chead b{flex-basis:100%}body.cartside #cart.fold{width:auto;max-width:var(--cartw)}body.cartside #cart.fold .chead{flex-wrap:wrap}}' +
 '@media screen and (max-width:760px){#cart .chead b{white-space:normal}#cart{position:static;flex:none;width:100%;max-height:62vh;max-height:62dvh;border-width:3px 0 0;border-radius:0;padding-bottom:env(safe-area-inset-bottom,0px)}#cart .chead button{font-size:13px;padding:7px 10px}#cartlist button{width:40px;height:34px}}' +
 '@media print{#cart,#addrow{display:none!important}}';
function draw() {
  const box = el('cart'), n = total();
  box.hidden = !list.length; box.classList.toggle('fold', fold);
  el('cartsum').textContent = '담은 ' + list.length + '묶음 · ' + n + '문항';
  el('cartlist').innerHTML = list.map((b, i) => { const x = API.info(b); return '<li><span><small>' + esc(x.chip) + '</small>' + esc(x.name) + ' · ' + lvText(b.l) + ' · <b>' + b.n + '문항</b></span><button type="button" data-i="' + i + '" aria-label="삭제" title="삭제">✕</button></li>'; }).join('');
  el('cartwarn').textContent = warn;
  el('cartfold').textContent = fold ? '펼치기 ▲' : '접기 ▼';
  el('cartfold').setAttribute('aria-expanded', !fold);
  // 접으면 머리 줄의 「문제지 만들기」만 남긴다
  el('cartmake2').hidden = !fold;
  document.body.classList.toggle('cartopen', !!list.length && !fold);
  document.body.classList.toggle('cartfolded', !!list.length && fold);
  place();
  save();
}
// 문제지(794px) 양옆에 남는 폭이 창 자리(최소 190)보다 넓으면 오른쪽 바깥에 둔다
function place() {
  const box = el('cart'), view = el('view'), b = document.body;
  const free = view.clientWidth - 24 - 794 - 14;
  const side = !!list.length && !phone() && free >= 190;
  const w = Math.min(316, free - 12);
  b.classList.toggle('cartside', side);
  if (side) { b.style.setProperty('--cartw', w + 'px'); b.style.setProperty('--cartroom', (w + 26) + 'px'); }
  b.style.setProperty('--cartpad', (box.offsetHeight + 40) + 'px');
}
function add() {
  const c = API.current(), want = +el('addn').value, n = Math.min(want, MAX - total());
  if (n <= 0) { warn = '한 벌에 ' + MAX + '문항까지 담을 수 있습니다.'; fold = false; return draw(); }
  const same = list.find(b => b.u === c.u && b.l === c.l);
  if (same) same.n += n; else list.push({ u: c.u, l: c.l, n });
  warn = n < want ? '한 벌에 ' + MAX + '문항까지라 ' + n + '문항만 담았습니다.' : '';
  // 휴대폰은 처음 담을 때 띠만 보여 고르기 화면을 가리지 않는다
  if (list.length === 1 && !same && phone()) fold = true;
  draw();
  const b = el('addbtn'); b.textContent = '담았습니다 ✓'; clearTimeout(add.t); add.t = setTimeout(() => { b.textContent = '담기'; }, 900);
}
function make() {
  if (!list.length) return;
  fold = true; warn = ''; draw();
  API.make(list.map(b => Object.assign({}, b)));
}
// 어색한 표기: 「(x)(x−3)」 꼴, 나눗셈·인수에서 상수항이 0 인 일차식(「x, x−3으로 나누었을 때」), 「x−0」. 걸린 판은 버리고 다음 seed 를 쓴다
const AWK = [
  ['(x)(', /(?<![A-Za-z'’′}\d_)\]])\([xyabt]\)(?:\^\{?\d+\}?)?\(|\([xyabt][+-]\d+\)(?:\^\{?\d+\}?)?\([xyabt]\)(?![\w(^_])/],
  ['x로 나눔', /(?<![A-Za-z\d)}\]^_+\-=\/])x(?:,|와|과)x[+-]\d+(?![\dxy^])[^.?]{0,20}?(?:나누|나눈|나눌|인수)|(?<![A-Za-z\d^_])x[+-]\d+(?:,|와|과)x(?:로|으로|을|를)[^.?]{0,20}?(?:나누|나눈|나눌|인수)|x[+-]\d+(?:로|으로),[^.?]{0,20}?(?<![\d^+\-])x(?:로|으로)(?:각각)?나[누눈눌]|[Pf]\(x\)를x(?:로|으로)(?:각각)?나[누눈눌]/],
  ['x±0', /(?<![A-Za-z\\])[xy][+-]0(?![.\d])/]
];
function awkward(r) {
  for (const t of [r.question, ...(r.choices || []), r.solution]) {
    const s = String(t || '').replace(/\\(?:left|right)(?![a-z])|\\[,;!: ]|[$\s~]/g, '');
    for (const [k, re] of AWK) { const m = s.match(re); if (m) return { k, s: s.slice(Math.max(0, m.index - 25), m.index + m[0].length + 15) }; }
  }
  return null;
}
function init(api) {
  API = api;
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const row = document.createElement('div'); row.id = 'addrow';
  row.innerHTML = '<select id="addn" aria-label="담을 문제 수">' + [2, 4, 6, 8, 10, 12, 16, 20, 30].map(n => '<option value="' + n + '"' + (n === 8 ? ' selected' : '') + '>' + n + '문항</option>').join('') + '</select><button type="button" id="addbtn">담기</button>';
  el('go').before(row);
  const box = document.createElement('aside'); box.id = 'cart'; box.hidden = true; box.setAttribute('aria-label', '담은 문제');
  box.innerHTML = '<div class="chead"><b id="cartsum" aria-live="polite"></b><button type="button" class="main" id="cartmake2">문제지 만들기</button><button type="button" id="cartclear">비우기</button><button type="button" id="cartfold"></button></div><div class="cbody"><ol id="cartlist"></ol><div id="cartwarn" role="status"></div><button type="button" class="main" id="cartmake">문제지 만들기</button></div>';
  document.querySelector('main').after(box);
  try { const s = JSON.parse(sessionStorage.getItem(API.key)) || {}; list = decode(s.p); fold = !!s.fold; } catch (e) {}
  el('addbtn').onclick = add;
  el('cartmake').onclick = make; el('cartmake2').onclick = make;
  el('cartclear').onclick = () => { const out = list; list = []; warn = ''; draw(); if (out.length && API.removed) API.removed(out); };
  el('cartfold').onclick = () => { fold = !fold; draw(); };
  el('cartlist').onclick = e => { const b = e.target.closest('button'); if (!b) return; const out = list.splice(+b.dataset.i, 1); warn = ''; draw(); if (API.removed) API.removed(out); };
  // 뒤로 가기로 돌아온 화면도 저장된 목록을 따른다
  addEventListener('pageshow', e => { if (!e.persisted) return; try { list = decode((JSON.parse(sessionStorage.getItem(API.key)) || {}).p); } catch (x) {} draw(); });
  addEventListener('resize', draw);
  draw();
}
return { init, encode, decode, awkward, MAX, list: () => list };
})();
