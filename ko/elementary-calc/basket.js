// 담기: 초·중·고 공통 규격(12/01). 화면 쪽은 BasketUI.init(설정) 만 부른다. 규격은 handoff.md 「담기 공통 규격」
// 담은 것 한 줄 = {u: 단원 id, lv: 단계 숫자 글('12'), n: 문항 수}. 브라우저 localStorage 에 남는다
const BasketUI = (function () {
  'use strict';
  function init(o) {
    // o: key(저장 이름), max(합계 상한), label(e) -> 「단원 · 단계 · n문항」, check(e) -> 바른 줄 또는 null,
    //    make(entries), makeText, onLayout(), onRemove(뺀 줄들)
    const MAX = o.max || 100, el = (t, id) => { const e = document.createElement(t); e.id = id; return e; };
    const clean = list => { const out = []; let sum = 0; for (const x of Array.isArray(list) ? list : []) { const e = x && o.check(x); if (!e) continue; e.n = Math.min(e.n, MAX - sum); if (e.n < 1) break; sum += e.n; out.push(e); } return out; };
    let list = [], folded = innerWidth < 1100, warn = '';
    const load = () => { try { list = clean(JSON.parse(localStorage.getItem(o.key))); } catch (e) {} };
    const save = () => { try { localStorage.setItem(o.key, JSON.stringify(list)); } catch (e) {} };
    const total = () => list.reduce((a, e) => a + e.n, 0);
    const st = document.createElement('style');
    st.textContent = '#bk{position:fixed;right:16px;bottom:16px;z-index:20;width:262px;max-height:min(70vh,520px);display:flex;flex-direction:column;background:#fff;border:2px solid var(--o);border-radius:12px;box-shadow:0 4px 16px #0003;font-size:14px;color:#1f1f1f;overflow:hidden}#bk[hidden]{display:none}' +
      '#bk .hd{display:flex;align-items:center;gap:8px;padding:8px 10px;border-bottom:1px solid var(--line)}#bk .hd b{flex:1;color:var(--g)}#bk button{font-size:13px;padding:5px 10px}' +
      '#bk ol{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;list-style:none;margin:0;padding:0 10px}#bk li{display:flex;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid #eee}#bk li span{flex:1;min-width:0;line-height:1.5;word-break:keep-all;overflow-wrap:anywhere;font-size:13px}#bk li button{flex:none;width:30px;height:28px;padding:0;border-color:#ccd5d2}' +
      '#bk .ft{padding:8px 10px 10px;border-top:1px solid var(--line)}#bk .warn{color:#a22;font-size:12px;margin-bottom:5px}#bk .warn:empty{display:none}#bk .act{display:flex;gap:6px}#bkmake{flex:1}' +
      '#bkopen{display:none}#bk.folded{width:112px;border:0;background:none;box-shadow:none}#bk.folded>:not(#bkopen){display:none}#bk.folded #bkopen{display:block;width:100%;padding:9px 4px;line-height:1.4;background:var(--o);border-color:var(--o);color:#fff;font-weight:700;box-shadow:0 3px 10px #0004}#bkquick{display:none}' +
      // 폭 1100 이상은 펼쳐도 문제지를 비켜 놓고, 좁은 창은 접힌 폭만 비운다(펼친 창은 접으면 사라짐)
      '@media screen and (min-width:761px){body.bk-open #view,body.bk-fold #view{padding-right:136px}}@media screen and (min-width:1100px){body.bk-open #view{padding-right:292px}}' +
      '@media screen and (max-width:760px){#bk,#bk.folded{left:0;right:0;bottom:0;width:auto;max-height:70vh;max-height:70dvh;border:0;border-top:3px solid var(--o);border-radius:14px 14px 0 0;background:#fff;box-shadow:0 -2px 10px #0003;padding-bottom:env(safe-area-inset-bottom,0px)}' +
      '#bk.folded{flex-direction:row;gap:8px;padding:7px 10px calc(7px + env(safe-area-inset-bottom,0px));border-radius:0}#bk.folded #bkopen{flex:1;width:auto;background:#fff;color:var(--g);border-color:var(--g);box-shadow:none}#bk.folded #bkquick{display:block;flex:1;font-size:14px}' +
      'body.bk-open main,body.bk-fold main{padding-bottom:64px}body.bk-open #go,body.bk-fold #go{bottom:4px}}' +
      '@media print{#bk{display:none!important}body.bk-open #view,body.bk-fold #view,body.bk-open main,body.bk-fold main{padding:0!important}}';
    document.head.appendChild(st);
    const box = el('aside', 'bk'); box.setAttribute('aria-label', '담은 문제');
    box.innerHTML = '<button type="button" id="bkopen" aria-expanded="false"></button><button type="button" class="main" id="bkquick"></button><div class="hd"><b id="bksum" aria-live="polite"></b><button type="button" id="bkfold" aria-expanded="true">접기 ▼</button></div><ol id="bklist"></ol><div class="ft"><div class="warn" id="bkwarn" role="status"></div><div class="act"><button type="button" id="bkclear">비우기</button><button type="button" class="main" id="bkmake"></button></div></div>';
    document.body.appendChild(box);
    const q = id => box.querySelector('#' + id);
    q('bkmake').textContent = q('bkquick').textContent = o.makeText || '문제지 만들기';
    function paint() {
      const n = total(), on = list.length > 0;
      box.hidden = !on; box.classList.toggle('folded', folded);
      document.body.classList.toggle('bk-open', on && !folded); document.body.classList.toggle('bk-fold', on && folded);
      q('bksum').textContent = '담은 것 · 총 ' + n + '문항';
      q('bkopen').innerHTML = '담은 것<br>' + n + '문항 ▲';
      q('bkwarn').textContent = warn;
      const ol = q('bklist'), y = ol.scrollTop; ol.textContent = '';
      list.forEach((e, i) => { const li = document.createElement('li'), s = document.createElement('span'), b = document.createElement('button'); s.textContent = o.label(e); b.type = 'button'; b.textContent = '✕'; b.title = '삭제'; b.setAttribute('aria-label', o.label(e) + ' 삭제'); b.dataset.i = i; li.append(s, b); ol.append(li); });
      ol.scrollTop = y;
      if (o.onLayout) o.onLayout();
    }
    const change = () => { save(); paint(); };
    const gone = old => { const out = old.filter(e => !list.some(y => y.u === e.u && y.lv === e.lv)); if (out.length && o.onRemove) o.onRemove(out); };
    q('bklist').onclick = e => { const b = e.target.closest('button'); if (!b) return; const old = list.slice(); list.splice(+b.dataset.i, 1); warn = ''; change(); gone(old); };
    q('bkclear').onclick = () => { const old = list; list = []; warn = ''; change(); gone(old); };
    q('bkfold').onclick = () => { folded = true; paint(); };
    q('bkopen').onclick = () => { folded = false; paint(); };
    q('bkmake').onclick = q('bkquick').onclick = () => { if (!list.length) return; if (innerWidth <= 760) { folded = true; paint(); } o.make(list.map(e => Object.assign({}, e))); };
    // 다른 탭에서 바꾼 것도 따라온다
    addEventListener('storage', e => { if (e.key === o.key) { const old = list; load(); paint(); gone(old); } });
    load(); paint();
    return {
      clean,
      list: () => list.map(e => Object.assign({}, e)),
      total,
      add(x) {
        const e = o.check(x); if (!e) return 0;
        const room = MAX - total(), n = Math.min(e.n, room);
        warn = n < e.n ? '합계는 ' + MAX + '문항까지입니다.' + (n > 0 ? ' ' + n + '문항만 담았습니다.' : '') : '';
        if (n > 0) { const same = list.find(y => y.u === e.u && y.lv === e.lv); if (same) same.n += n; else list.push(Object.assign(e, { n })); }
        else folded = false;
        change(); return Math.max(0, n);
      },
      clear() { list = []; warn = ''; change(); }
    };
  }
  return { init };
})();
