// 문제마다 담기·해설보기 (초·중·고 공통). 담은 문제는 이 브라우저(localStorage)에만 남고 인쇄에는 나오지 않는다.
const PickUI=(function(){
 function init(o){
  const MAX=o.max||100;let list=[],folded=false,warn='',nid=0;
  const load=()=>{try{const a=JSON.parse(localStorage.getItem(o.key));list=(Array.isArray(a)?a:[]).filter(e=>e&&o.info(e.t)).slice(0,MAX);}catch(e){}};
  const save=()=>{try{localStorage.setItem(o.key,JSON.stringify(list.map(e=>({t:e.t,s:e.s}))));}catch(e){}};
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const st=document.createElement('style');
  st.textContent='.re{display:none!important}#addrow,#cart,#bk{display:none!important}.q{position:relative}.qt{position:absolute;right:0;bottom:0;display:flex;gap:4px;z-index:2;}.qt button{font:inherit;font-size:12px;line-height:1.2;padding:4px 9px;border:1px solid #9bbab0;border-radius:6px;background:#fff!important;color:#0f5a49!important;cursor:pointer;opacity:.85}.qt button:hover{opacity:1;background:#e9f5f0!important}'+
  '#pk{position:fixed;right:16px;bottom:16px;z-index:30;width:270px;max-height:min(70vh,520px);display:flex;flex-direction:column;background:#fff;border:2px solid #ee7a4a;border-radius:12px;box-shadow:0 4px 16px #0003;font-size:14px;color:#1f1f1f;overflow:hidden}#pk[hidden]{display:none}'+
  '#pk .hd{display:flex;align-items:center;gap:6px;padding:8px 10px;border-bottom:1px solid #e3e3e3}#pk .hd b{flex:1;color:#0f5a49}#pk button{font:inherit;font-size:13px;padding:5px 10px;border:1px solid #9bbab0;border-radius:6px;background:#fff!important;color:#0f5a49!important;cursor:pointer}'+
  '#pk ol{flex:1;min-height:0;overflow:auto;list-style:none;margin:0;padding:0 10px}#pk li{display:flex;align-items:center;gap:6px;padding:7px 0;border-bottom:1px solid #eee}#pk li span{flex:1;min-width:0;font-size:13px;line-height:1.5}#pk .ft{padding:8px 10px 10px;border-top:1px solid #e3e3e3}#pk .warn{color:#a22;font-size:12.5px;margin-bottom:6px}#pk .warn:empty{display:none}#pk .mk{width:100%;padding:10px;font-size:15px;font-weight:700;background:#ee7a4a!important;border-color:#ee7a4a!important;color:#fff!important}'+
  '#pk.folded ol,#pk.folded .ft{display:none}#pk.pulse{animation:pkp .5s}@keyframes pkp{40%{transform:scale(1.08)}}'+
  '.pkfly{position:fixed;z-index:50;width:24px;height:30px;border:2px solid #0f5a49;border-radius:3px;background:#fff;box-shadow:0 2px 6px #0004;pointer-events:none}.pkfly:before{content:"";position:absolute;left:4px;right:4px;top:6px;height:2px;background:#0f5a49;box-shadow:0 6px #0f5a49,0 12px #0f5a49}'+
    '@media(max-width:760px){#pk{left:0;right:0;bottom:0;width:auto;border-radius:14px 14px 0 0;border-width:3px 0 0}}'+
  '.qt button[data-a=add]{background:#0f5a49!important;border-color:#0f5a49;color:#fff!important;font-weight:700;opacity:1}.qt button[data-a=add]:hover{background:#0a4234!important}#pages .q .rp{border-color:#e0524d;color:#c62828;background:#fff;font-weight:700}#pages .q .rp:hover{background:#fdecea}.qt button[data-a=sol]{border-color:#e0524d;color:#c62828!important;border-radius:999px;font-weight:700}.qt button[data-a=sol]:hover{background:#fdecea!important}'+
  '.pknote{position:absolute;z-index:40;width:min(300px,86%);background:#fff6b0;border:1px solid #e3cf5e;border-radius:3px;box-shadow:0 6px 14px #0004,0 1px 0 #fff8 inset;color:#c62828;font-size:14px;line-height:1.65;padding:0 12px 10px}.pknote .pkh{display:flex;align-items:center;gap:6px;margin:0 -12px 6px;padding:5px 8px 5px 12px;background:#f5e47a;border-bottom:1px solid #e3cf5e;cursor:move;touch-action:none}.pknote .pkh b{flex:1;color:#8a2a1c;font-size:13px}.pknote .pkh button{font:inherit;font-size:12px;line-height:1;padding:3px 7px;border:1px solid #c9b64a;border-radius:4px;background:#fffbd0!important;color:#8a2a1c!important;cursor:pointer}.pknote .pkn .a,.pknote .pkn .sol{color:#c62828}.pknote .pkn .ans{margin:0;padding:0;border:0;background:none}'+
  '@media screen{#pages .col{overflow:clip;overflow-clip-margin:26px}}.q>.qt{left:0;right:0;bottom:-23px;height:0;display:block}.qt button{position:absolute;bottom:0;white-space:nowrap}.qt button[data-a=add]{right:0}.qt button[data-a=sol]{left:38%;transform:translateX(-50%)}'+
  '@media print{.qt,#pk,.pknote,.pkfly{display:none!important}}';
  document.head.appendChild(st);
  const box=document.createElement('aside');box.id='pk';box.hidden=true;box.setAttribute('aria-label','담은 문제');
  box.innerHTML='<div class="hd"><b id="pksum" aria-live="polite"></b><button type="button" id="pkclear">비우기</button><button type="button" id="pkfold">접기 ▼</button></div><ol id="pklist"></ol><div class="ft"><div class="warn" id="pkwarn" role="status"></div><button type="button" class="mk" id="pkmake">문제지 만들기</button></div>';
  document.body.appendChild(box);
  const notes=new Map(),view=document.getElementById('view')||document.body;
  function closeNotes(only){for(const [c,n] of notes)if(!only||c===only||!c.isConnected){n.remove();notes.delete(c);const b=c.querySelector('[data-a=sol]');if(b)b.textContent='📖 해설 보기';}}
  function openNote(c,html,no){
   if(getComputedStyle(view).position==='static')view.style.position='relative';
   const n=document.createElement('div');n.className='pknote';n.innerHTML='<div class="pkh"><b>'+esc(no)+' 해설</b><button type="button" aria-label="해설 닫기">✕</button></div><div class="pkn">'+html+'</div>';view.appendChild(n);
   const vr=view.getBoundingClientRect(),r=c.getBoundingClientRect(),w=n.offsetWidth;
   let left=r.left-vr.left+view.scrollLeft+Math.min(34,Math.max(0,r.width-w)/2+10),top=r.top-vr.top+view.scrollTop+Math.min(r.height*.45,70);
   left=Math.max(6,Math.min(left,view.scrollWidth-w-6));n.style.left=left+'px';n.style.top=top+'px';n.style.transform='rotate('+((notes.size%2?1:-1)*.7)+'deg)';
   const h=n.querySelector('.pkh');let dx,dy,mv=0;
   h.onpointerdown=e=>{if(e.target.closest('button'))return;mv=1;dx=e.clientX-n.offsetLeft;dy=e.clientY-n.offsetTop;h.setPointerCapture(e.pointerId);n.style.zIndex=45;};
   h.onpointermove=e=>{if(mv){n.style.left=e.clientX-dx+'px';n.style.top=e.clientY-dy+'px';}};h.onpointerup=()=>{mv=0;};
   n.querySelector('button').onclick=()=>closeNotes(c);notes.set(c,n);}
  const $=id=>box.querySelector('#'+id);
  function groups(){const g=new Map();for(const e of list){const k=o.info(e.t).label;g.set(k,(g.get(k)||0)+1);}return g;}
  function paint(){
   box.hidden=!list.length;box.classList.toggle('folded',folded);
   $('pksum').textContent='담은 문제 · 총 '+list.length+'문항';$('pkfold').textContent=folded?'펼치기 ▲':'접기 ▼';$('pkwarn').textContent=warn;
   const ol=$('pklist');ol.textContent='';
   for(const [k,n] of groups()){const li=document.createElement('li'),s=document.createElement('span'),b=document.createElement('button');s.innerHTML=esc(k)+' · <b>'+n+'문항</b>';b.type='button';b.textContent='✕';b.title='빼기';b.dataset.k=k;li.append(s,b);ol.append(li);}
  }
  const change=()=>{save();paint();};
  $('pklist').onclick=e=>{const b=e.target.closest('button');if(!b)return;list=list.filter(x=>o.info(x.t).label!==b.dataset.k);warn='';change();};
  $('pkclear').onclick=()=>{list=[];warn='';change();};
  $('pkfold').onclick=()=>{folded=!folded;paint();};
  $('pkmake').onclick=()=>{if(!list.length)return;const seen=new Map(),ids=[];
   for(const e of list){const k=e.t+'.'+e.s,c=seen.get(k)||0;seen.set(k,c+1);ids.push(e.t+'.'+(c?(((parseInt(e.s,36)+c*7919)>>>0).toString(36)):e.s));}
   const h=o.href(list,ids);try{location.hash=h;location.reload();}catch(x){}};
  function fly(from){
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){box.classList.add('pulse');setTimeout(()=>box.classList.remove('pulse'),500);return;}
   const a=from.getBoundingClientRect(),b=box.getBoundingClientRect(),f=document.createElement('div');f.className='pkfly';f.style.left=a.left+a.width/2-12+'px';f.style.top=a.top+a.height/2-15+'px';document.body.appendChild(f);
   const dx=b.left+b.width/2-(a.left+a.width/2),dy=b.top+24-(a.top+a.height/2);
   const an=f.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:'translate('+dx*.5+'px,'+(dy*.5-60)+'px) scale(1.15) rotate(-8deg)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+dy+'px) scale(.45) rotate(0)',opacity:.7}],{duration:650,easing:'ease-in'});
   an.onfinish=()=>{f.remove();box.classList.add('pulse');setTimeout(()=>box.classList.remove('pulse'),500);};
  }
  function decorate(){const P=document.getElementById('pages');if(!P)return;for(const c of P.querySelectorAll('.q')){if(c.querySelector(':scope>.qt')||!c.dataset.t||!c.dataset.s)continue;const d=document.createElement('div');d.className='qt';d.innerHTML='<button type="button" data-a="add">담기</button><button type="button" data-a="sol">📖 해설 보기</button>';c.appendChild(d);}}
  const P=document.getElementById('pages');if(P){new MutationObserver(()=>decorate()).observe(P,{childList:true,subtree:true});decorate();
   P.addEventListener('click',e=>{const b=e.target.closest('.qt button');if(!b)return;e.stopPropagation();const c=b.closest('.q'),t=c.dataset.t,s=c.dataset.s,i=o.info(t);if(!i)return;
    if(b.dataset.a==='add'){
     if(list.length&&o.info(list[0].t).g!==i.g){warn='한 번에 한 학년만 담을 수 있어요. 지금은 '+o.info(list[0].t).gl+' 문제를 담고 있습니다.';folded=false;paint();box.classList.add('pulse');setTimeout(()=>box.classList.remove('pulse'),500);return;}
     if(list.length>=MAX){warn='한 벌에 '+MAX+'문항까지 담을 수 있습니다.';folded=false;paint();return;}
     warn='';list.push({id:++nid,t,s});folded=false;change();fly(b);
    }else{
     if(notes.has(c))return closeNotes(c);const r=o.find(t,s);if(!r)return;openNote(c,o.ans(r),(c.querySelector('.no')?c.querySelector('.no').textContent+'번':''));b.textContent='📖 해설 접기';
    }
   },true);}
  new MutationObserver(()=>{for(const c of [...notes.keys()])if(!c.isConnected)closeNotes();}).observe(document.getElementById('pages')||document.body,{childList:true,subtree:true});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeNotes();});
  load();paint();
 }
 return {init};
})();
