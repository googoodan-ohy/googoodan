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
  '.qt button{font-size:11px;line-height:15px;padding:1px 8px;border:1px solid #d3ddd9;border-radius:5px;color:#5b7169!important;opacity:1;font-weight:400}.qt button[data-a=add]{color:#0f5a49!important;border-color:#b9d0c8;background:#f2f8f6!important}#pages .q .rp{border-color:#dcdcdc;color:#999;background:#fff;font-weight:400}#pages .q .rp:hover{color:#c62828;border-color:#e0a5a3;background:#fdf3f2}'+
  '.pknote{box-sizing:border-box;position:relative;margin:28px 0 8px;border:2px dashed #e1352b;border-radius:8px;background:#fff;color:#e1352b;font-size:15px;line-height:1.75;padding:8px 36px 8px 12px;overflow-x:auto;animation:pkdown .25s ease-out}'+
  '@keyframes pkdown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){.pknote{animation:none}}'+
  '.pknote .pkx{position:absolute;right:5px;top:5px;font:inherit;font-size:12px;line-height:1;padding:4px 7px;border:1px solid #ddd;border-radius:4px;background:#fff!important;color:#777!important;cursor:pointer}'+
  '.pknote .a,.pknote .sol{color:#e1352b}.pknote .a{display:block;font-size:1.13em;margin-bottom:4px}.pknote .sol{font-size:1em;line-height:1.75}.pknote .ans{margin:0;padding:0;border:0;background:none}'+
  // 해설을 편 쪽은 화면에서만 길어져 아래 문제가 밀려 내려간다(인쇄는 그대로 한 장)
  '@media screen{.page.pkopen{height:auto!important;min-height:1122px;overflow:visible}.page.pkopen .body{flex:1 0 auto!important}.page.pkopen .col{overflow:visible!important;min-height:auto!important}}'+
  '@media screen{#pages .col{overflow:clip;overflow-clip-margin:32px}}.q>.qt{left:0;right:0;bottom:-22px;height:0;display:block}.qt button{position:absolute;bottom:0;white-space:nowrap}.qt button[data-a=add]{right:0}.qt button[data-a=sol]{right:44px}'+
  // 문제마다 네모 테두리(화면에서만, 자리를 차지하지 않는다)
  '@media screen{#pages .q::before{content:"";position:absolute;inset:0;border:1px solid transparent;border-image-source:url(\'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2224%22 height=%2224%22%3E%3Crect x=%22.5%22 y=%22.5%22 width=%2223%22 height=%2223%22 rx=%228%22 fill=%22none%22 stroke=%22%23d5e0dc%22/%3E%3C/svg%3E\');border-image-slice:9;border-image-width:9px;border-image-outset:7px 6px 27px 9px;pointer-events:none}#pages .c2>.q::before{border-image-outset:7px 5px 27px 7px}}'+
  
  // 번호 밑 단계 표시(화면·인쇄 모두)
  '.q>.lvt{position:absolute;left:-6px;top:24px;width:31px;box-sizing:border-box;text-align:center;font-size:9.5px;font-weight:700;line-height:13px;border:1px solid #9cc3e0;border-radius:999px;background:#eaf4fc;color:#1f5f8f;letter-spacing:-.3px;white-space:nowrap;-webkit-print-color-adjust:exact;print-color-adjust:exact}'+
  '@media print{.qt,#pk,.pknote,.pkfly{display:none!important}.q>.lvt{left:0;width:29px}}';
  document.head.appendChild(st);
  const box=document.createElement('aside');box.id='pk';box.hidden=true;box.setAttribute('aria-label','담은 문제');
  box.innerHTML='<div class="hd"><b id="pksum" aria-live="polite"></b><button type="button" id="pkclear">비우기</button><button type="button" id="pkfold">접기 ▼</button></div><ol id="pklist"></ol><div class="ft"><div class="warn" id="pkwarn" role="status"></div><button type="button" class="mk" id="pkmake">문제지 만들기</button></div>';
  document.body.appendChild(box);
  const notes=new Map();
  function closeNotes(only){for(const [c,n] of notes)if(!only||c===only||!c.isConnected){const p=n.closest('.page');n.remove();notes.delete(c);if(p&&!p.querySelector('.pknote'))p.classList.remove('pkopen');const b=c.querySelector('[data-a=sol]');if(b)b.textContent='해설 보기';}}
  function openNote(c,html,no){
   // 문제 바로 밑에 끼워 넣어 아래 문제를 밀어 내린다
   const blk=c.closest('.blk'),page=c.closest('.page'),z=parseFloat(document.getElementById('pages').style.zoom)||1;
   const n=document.createElement('div');n.className='pknote';n.setAttribute('aria-label',no+' 해설');n.innerHTML='<button type="button" class="pkx" aria-label="해설 닫기">✕</button><div class="pkn">'+html+'</div>';
   if(z<1)n.style.fontSize=15*Math.min(1.4,1/z)+'px';
   let at=c;while(blk&&at.parentElement!==blk)at=at.parentElement;at.after(n);if(page)page.classList.add('pkopen');
   n.querySelector('.pkx').onclick=()=>closeNotes(c);notes.set(c,n);}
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
  function decorate(){const P=document.getElementById('pages');if(!P)return;for(const c of P.querySelectorAll('.q')){if(c.querySelector(':scope>.qt')||!c.dataset.t||!c.dataset.s)continue;const d=document.createElement('div');d.className='qt';d.innerHTML='<button type="button" data-a="add">담기</button><button type="button" data-a="sol">해설 보기</button>';c.appendChild(d);}}
  const P=document.getElementById('pages');if(P){new MutationObserver(()=>decorate()).observe(P,{childList:true,subtree:true});decorate();
   P.addEventListener('click',e=>{const b=e.target.closest('.qt button');if(!b)return;e.stopPropagation();const c=b.closest('.q'),t=c.dataset.t,s=c.dataset.s,i=o.info(t);if(!i)return;
    if(b.dataset.a==='add'){
     if(list.length&&o.info(list[0].t).g!==i.g){warn='한 번에 한 학년만 담을 수 있어요. 지금은 '+o.info(list[0].t).gl+' 문제를 담고 있습니다.';folded=false;paint();box.classList.add('pulse');setTimeout(()=>box.classList.remove('pulse'),500);return;}
     if(list.length>=MAX){warn='한 벌에 '+MAX+'문항까지 담을 수 있습니다.';folded=false;paint();return;}
     warn='';list.push({id:++nid,t,s});folded=false;change();fly(b);
    }else{
     if(notes.has(c))return closeNotes(c);const r=o.find(t,s);if(!r)return;openNote(c,o.ans(r),(c.querySelector('.no')?c.querySelector('.no').textContent+'번':''));b.textContent='해설 접기';
    }
   },true);}
  new MutationObserver(()=>{for(const c of [...notes.keys()])if(!c.isConnected)closeNotes();}).observe(document.getElementById('pages')||document.body,{childList:true,subtree:true});
  addEventListener('keydown',e=>{if(e.key==='Escape')closeNotes();});
  load();paint();
 }
 return {init};
})();
