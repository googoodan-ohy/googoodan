/* 구구단닷컴 「담기」 포스트잇. 화면 파일을 고치지 않고 별도 script로 불러온다. */
(() => {
  'use strict';
  if (window.__ggdDamTip) return;
  window.__ggdDamTip = true;

  const KEY = 'ggd.damTip.dismissed.v1';
  try { if (sessionStorage.getItem(KEY)) return; } catch (_) {}

  const style = document.createElement('style');
  style.textContent = `
    #ggd-dam-tip-layer{position:fixed;inset:0;z-index:10000;pointer-events:none;font-family:inherit;color:#30270c}
    #ggd-dam-tip{position:absolute;box-sizing:border-box;width:210px;padding:17px 14px 15px;background:#fff2a8;border:1px solid #e2c95c;border-radius:2px;box-shadow:2px 5px 13px #0004, inset 0 1px #fff9;transform:rotate(-2.2deg);pointer-events:auto;font-size:12px;line-height:1.45}
    #ggd-dam-tip::before{content:"";position:absolute;left:10px;top:-7px;width:48px;height:13px;background:#fff8c8b8;box-shadow:0 1px 2px #0002;transform:rotate(-5deg)}
    #ggd-dam-tip p{margin:0;padding:0 12px 0 0;font-weight:650}
    #ggd-dam-tip .dam-x{position:absolute;right:5px;top:4px;border:0;background:transparent;color:#5c501f;font:700 18px/1 Arial,sans-serif;padding:3px 5px;cursor:pointer}
    #ggd-dam-arrow{position:fixed;inset:0;width:100vw;height:100vh;overflow:visible;pointer-events:none;z-index:9999}
    #ggd-dam-arrow .dam-arrow{fill:none;stroke:#735f15;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:5 4}
    #ggd-dam-tip.dam-fly{animation:ggd-dam-enter .58s cubic-bezier(.2,.85,.3,1) both}
    @keyframes ggd-dam-enter{from{opacity:0;translate:var(--fly-x,80px) var(--fly-y,0);rotate:7deg}to{opacity:1;translate:0 0;rotate:0deg}}
    .ggd-dam-glow{animation:ggd-dam-glow .95s ease-in-out 5!important;outline:3px solid #ffd432!important;outline-offset:2px!important}
    @keyframes ggd-dam-glow{0%,100%{filter:brightness(1);box-shadow:0 0 0 0 #ffdb38aa}50%{filter:brightness(1.2);box-shadow:0 0 14px 5px #ffdb38cc}}
    #ggd-dam-tip-layer.dam-mobile #ggd-dam-tip{left:12px!important;right:12px!important;bottom:12px!important;top:auto!important;width:auto;max-width:340px;margin:auto;padding:12px 38px 12px 14px;font-size:13px;transform:rotate(-1deg)}
    #ggd-dam-tip-layer.dam-mobile #ggd-dam-arrow{display:none}
    @media print{#ggd-dam-tip-layer{display:none!important}}
    @media(prefers-reduced-motion:reduce){#ggd-dam-tip.dam-fly{animation:none!important}.ggd-dam-glow{animation:none!important;outline:3px solid #ffd432!important;filter:none!important}}
  `;
  (document.head || document.documentElement).appendChild(style);

  const layer = document.createElement('div');
  layer.id = 'ggd-dam-tip-layer';
  const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  arrow.id = 'ggd-dam-arrow';
  arrow.setAttribute('aria-hidden', 'true');
  arrow.innerHTML = '<path class="dam-arrow"></path><path class="dam-arrow dam-head" style="stroke-dasharray:none"></path>';
  layer.appendChild(arrow);
  const tip = document.createElement('aside');
  tip.id = 'ggd-dam-tip';
  tip.setAttribute('role', 'note');
  tip.setAttribute('aria-label', '담기 사용법');
  tip.innerHTML = '<button class="dam-x" type="button" aria-label="닫기">×</button><p>「담기」로 문제를 모으고<br>「문제지 만들기」를 누르면<br>내 문제지가 완성돼요.</p>';
  layer.appendChild(tip);
  document.body.appendChild(layer);

  let firstPlacement = true;
  let activeButton = null;
  let observerTimer = 0;
  const button = (side = 'right') => {
    const paper = document.querySelector('#pages .page:first-child');
    if (!paper) return null;
    const pr = paper.getBoundingClientRect(), mid = pr.left + pr.width / 2;
    const all = [...paper.querySelectorAll('.q>.qt button[data-a="add"]')].filter(e => {
      const r=e.getBoundingClientRect();
      return e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && r.bottom>0 && r.top<innerHeight;
    });
    const half = all.filter(e => { const r=e.getBoundingClientRect(), x=r.left+r.width/2; return side==='right' ? x>mid : x<=mid; });
    const pool = half.length ? half : all;
    pool.sort((a,b) => side==='right'
      ? b.getBoundingClientRect().right-a.getBoundingClientRect().right
      : a.getBoundingClientRect().left-b.getBoundingClientRect().left);
    return pool[0] || null;
  };
  function mobileMode() { return innerWidth <= 760 || innerWidth - document.documentElement.clientWidth > 0 && innerWidth <= 800; }
  function hideArrow() { arrow.style.display = 'none'; }
  function highlight(target) {
    if (!target || target === activeButton) return;
    if (activeButton) activeButton.classList.remove('ggd-dam-glow');
    activeButton = target;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      target.classList.add('ggd-dam-glow');
      setTimeout(() => target.classList.remove('ggd-dam-glow'), 5000);
    }
  }
  function place() {
    if (!tip.isConnected) return;
    const small = mobileMode();
    layer.classList.toggle('dam-mobile', small);
    let target = button('right');
    if (!target) { tip.style.display = 'none'; return; }
    tip.style.display = '';
    const paper = target.closest('.page');
    if (!paper || small) { tip.style.width = ''; highlight(target); hideArrow(); return; }

    const pr = paper.getBoundingClientRect();
    const gap = 12, edge = 8;
    const rightRoom = innerWidth - edge - pr.right;
    const pick = document.querySelector('#pick');
    const leftRoom = pr.left - Math.max(edge, pick?.getBoundingClientRect().right || edge);
    // 회색 여백 폭에 맞춰 쪽지를 줄인다. 어느 쪽도 좁으면 문제를 가리지 않게 띄우지 않는다
    let side = rightRoom >= 142 ? 'right' : leftRoom >= 142 ? 'left' : '';
    const width = Math.min(210, Math.floor(side === 'left' ? leftRoom : rightRoom) - gap);
    if (!side) { highlight(target); hideArrow(); tip.style.display = 'none'; return; }
    tip.style.width = `${width}px`; tip.style.fontSize = width < 185 ? "11px" : "";
    target = button(side) || target;
    highlight(target);
    const tr = target.getBoundingClientRect();
    layer.classList.remove('dam-mobile');
    const x = side === 'right' ? pr.right + gap : pr.left - gap - width;
    const h = tip.offsetHeight || 104;
    const y = Math.max(70, Math.min(innerHeight - h - 24, tr.top + tr.height / 2 - h / 2));
    tip.style.left = `${Math.round(x)}px`;
    tip.style.right = 'auto'; tip.style.top = `${Math.round(y)}px`; tip.style.bottom = 'auto';
    arrow.style.display = 'block';
    // 화살표는 단추 글자를 가리지 않게 단추 바로 옆에서 멈춘다. 왼쪽 쪽지는 문제 글을 가로지르므로 그리지 않는다
    if (side === 'left') hideArrow();
    const tx = tr.right + 6, ty = tr.top + tr.height / 2;
    const tipEdgeX = side === 'right' ? x : x + width;
    const tipEdgeY = y + Math.max(22, Math.min(h - 18, ty - y));
    arrow.querySelector('path').setAttribute('d', `M ${tipEdgeX} ${tipEdgeY} Q ${(tipEdgeX + tx) / 2} ${tipEdgeY} ${tx} ${ty}`);
    arrow.querySelector('.dam-head').setAttribute('d', `M ${tx + 8} ${ty - 5} L ${tx} ${ty} L ${tx + 8} ${ty + 5}`);
    if (firstPlacement) {
      const dx = side === 'right' ? -80 : 80;
      tip.style.setProperty('--fly-x', `${dx}px`); tip.style.setProperty('--fly-y', '0px');
      tip.classList.add('dam-fly'); firstPlacement = false;
      setTimeout(() => tip.classList.remove('dam-fly'), 650);
    }
  }
  const schedule = () => { clearTimeout(observerTimer); observerTimer = setTimeout(place, 80); };
  tip.querySelector('.dam-x').addEventListener('click', () => {
    try { sessionStorage.setItem(KEY, '1'); } catch (_) {}
    layer.remove(); if (activeButton) activeButton.classList.remove('ggd-dam-glow');
  });
  document.addEventListener('click', e => {
    if (!e.target.closest('#pages .q>.qt button[data-a="add"]')) return;
    const p = tip.querySelector('p');
    p.innerHTML = '좋아요! 더 담아도 돼요.<br>다 모으면 「문제지 만들기」.';
    schedule();
  }, true);
  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  addEventListener('resize', schedule, { passive: true });
  addEventListener('scroll', schedule, { passive: true, capture: true });
  setTimeout(place, 0);
})();
