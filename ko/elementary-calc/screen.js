// 화면: 선택(학년·학기·단원·단계) -> 문항 고르기 -> 문제집 꼴 배치. 그림 도구 코드는 고치지 않고 여기서 글꼴·크기만 맞춘다
const $=id=>document.getElementById(id);
const H0=new URLSearchParams(location.hash.slice(1));
let U,LV=new Set(),items=[],MIX=null,asked=0,showAns=false,counter=(+H0.get('seed')||Date.now()%1000000)>>>0;
const nextSeed=()=>Math.imul(++counter,2654435761)>>>0;
const rand=n=>{let t=nextSeed();t^=t>>>15;t=Math.imul(t,2246822519)>>>0;t^=t>>>13;return (t>>>0)%n;};
const shuffle=a=>{const c=a.slice();for(let i=c.length-1;i>0;i--){const j=rand(i+1);[c[i],c[j]]=[c[j],c[i]];}return c;};
const figWait={};
const VER=window.VER||{};
function loadScript(src,cb){const dp=(window.NADEPS||{})[src],ld=loadScript.ld||(loadScript.ld={});if(dp&&!ld[src]){const need=dp.filter(k=>!ld['shk/'+k]);let n=need.length;const go=()=>{ld[src]=1;loadScript0(src,cb);};if(!n)return go();need.forEach(k=>loadScript0('shk/'+k+'.js',()=>{ld['shk/'+k]=1;if(--n===0)go();}));return;}loadScript0(src,cb);}
function loadScript0(src,cb){if(figWait[src]){figWait[src].push(cb);return;}figWait[src]=[cb];const s=document.createElement('script');s.src=src+(VER[src]?'?v='+VER[src]:'');s.onload=()=>{const q=figWait[src];delete figWait[src];q.forEach(f=>f());};s.onerror=()=>{delete figWait[src];s.remove();$('note').textContent='필요한 파일을 불러오지 못했습니다: '+src;};document.body.appendChild(s);}
// 단원 데이터 지연 읽기: 게시판(window.LAZY)은 생성기 gen/호출.js, 그림 도구 fig/단원.js 를 고른 단원만 읽는다
function loadUnit(u,cb){const c=window.LAZY&&u.calls.find(c=>!CALLS[c]);if(c){const n=loadUnit.n||(loadUnit.n={});if((n[c]=(n[c]||0)+1)>3){n[c]=0;$('note').textContent='이 단원을 불러오지 못했습니다. 새로고침해 주세요.';return;}return loadScript('gen/'+c+'.js',()=>loadUnit(u,cb));}
 const f=u.figs.find(f=>!(window.FIGS&&window.FIGS[f]));if(f)return loadScript('fig/'+f+'.js',()=>loadUnit(u,cb));cb();}
const loadMany=(list,cb)=>list.length?loadUnit(list[0],()=>loadMany(list.slice(1),cb)):cb();
// wb(원교재 글 생성기)의 새 도구는 이름이 겹치지 않게 따로(WSW)
const rfFor=(figs,wb)=>(t,i)=>{const own=wb?WSW:WS;if(own[t])return own[t](JSON.parse(JSON.stringify(i)));let e=new Error('도구 없음');for(const f of figs){try{return window.FIGS[f](t,JSON.parse(JSON.stringify(i)));}catch(x){e=x;}}throw e;};

// ---- 문항 꼴 판정: h 가로 계산식, v 세로셈, f 그 밖(그림·글)
const PLAIN=/^(?![^㉠]*(그림|표를|표의|화살표|보기|과정|순서|잘못|바르게|차례|비교|검산|확인|반올림|이용|합이|공통|먼저|가장|더 |수직선|어림|나타|자리))[^㉠]*(계산|곱셈|나눗셈|덧셈|뺄셈|□ 안에 알맞은 (수|숫자)|몫)/;
function toTex(s){return String(s).replace(/ /g,' ').replace(/\\text\{\s*□\s*\}/g,'□').replace(/M\((\w+),(\w+),(\w+)\)/g,'$1\\frac{$2}{$3}').replace(/F\(([\w.]+),([\w.]+)\)/g,'\\frac{$1}{$2}').replace(/\[([□㉠-㉭])\]/g,'$1');}
const isExpr=s=>/\d/.test(s)&&/[+\-−×÷]|\\times|\\div/.test(s)&&/^(\\frac|\\times|\\div|\\square|\\cdots|[\d\s+\-−×÷=().{}\[\]□㉠-㉭…:,])+$/.test(s);
function figExpr(f){if(!f||!f.input)return null;const i=f.input,k=Object.keys(i).filter(x=>!['mode','boxed','rounded','style','align','center','color'].includes(x));
 if(k.length!==1)return null;if(/flow|tape|vert|grid|table|ribbon|arc/i.test(String(i.mode||'')))return null;let s=null;
 if(k[0]==='text'&&typeof i.text==='string')s=i.text;else if(k[0]==='lines'&&Array.isArray(i.lines)&&i.lines.length===1){const l=i.lines[0];s=Array.isArray(l)?l.join(' '):typeof l==='string'?l:null;}
 if(s===null)return null;s=toTex(s);return isExpr(s)?s:null;}
function classify(r){const q=r.question.split('\n'),first=q[0];let tex=null,own=false,m;
 if(!r.figure&&q.length===2){const s=toTex(q[1].replace(/\$/g,''));if(isExpr(s))tex=s;}
 else if(!r.figure&&q.length===1&&(m=first.match(/^\$([^$]+)\$(을|를) (계산하세요|계산해 보세요)\.$/))){const s=toTex(m[1]);if(isExpr(s)){tex=s;own=true;}}
 else if(r.figure&&q.length===1)tex=figExpr(r.figure);
 const plain=own||PLAIN.test(first);
 if(tex){if(!r.choices&&!/□/.test(tex))tex=tex.replace(/\s*=\s*$/,'')+' =';
  const instr=!plain?first:/몫을 (구|쓰)/.test(first)?'나눗셈의 몫을 구하세요.':r.choices?(/㉠/.test(first+tex)?first:/□/.test(tex)?'□ 안에 알맞은 수를 고르세요.':'계산한 값을 고르세요.'):/□/.test(tex)?'□ 안에 알맞은 수를 쓰세요.':'계산을 하세요.';
  const len=tex.replace(/\\frac\{(\w+)\}\{(\w+)\}/g,'$1').replace(/\\\w+/g,'x').length;
  return {kind:'h',tex,instr,cols:r.choices||len>15?1:2};}
 if(r.figure&&!r.choices&&q.length===1&&/vert|longdiv/i.test(r.figure.tool||'')&&PLAIN.test(first)&&!/[□㉠]/.test(JSON.stringify(r.figure.input)))
  return {kind:'v',instr:/몫/.test(first)?'나눗셈의 몫을 구하세요.':'계산을 하세요.',cols:2};
 return {kind:'f'};}

// ---- 세로셈: 자릿수 칸·줄 간격을 교과서 간격으로(좌표만 옮김, 그림 도구는 그대로)
const VERT=/VerticalWS|VertAdd|VertSub|VertMul|MulVert|VertCarry|BorrowVert|DecVert|DecCalcE144|VertCalcE117|PartialVert/;
const CELL=/^([0-9.,+\-−×]|\[?[㉠-㉭□]\]?)$/;
const num=(e,a)=>parseFloat(e.getAttribute(a))||0;
const median=a=>{const c=a.slice().sort((x,y)=>x-y);return c[c.length>>1];};
const fsOf=t=>parseFloat(getComputedStyle(t).fontSize);
function tightVert(s){const T=[...s.querySelectorAll('text')].filter(t=>t.textContent.trim());
 if(!T.length||s.querySelector('path,polygon,polyline,g[transform],tspan')||!T.every(t=>CELL.test(t.textContent.trim())))return false;
 const D=T.filter(t=>/[0-9㉠-㉭□]/.test(t.textContent)),fs=median(D.map(fsOf));
 const mid=t=>/central|middle/.test(t.getAttribute('dominant-baseline')||'')?0:.35*fsOf(t);
 const gap=(v,min)=>{const u=[...new Set(v.map(Math.round))].sort((a,b)=>a-b),d=u.slice(1).map((x,i)=>x-u[i]).filter(x=>x>min);return d.length?Math.min(...d):0;};
 const R=[...s.querySelectorAll('rect')],small=R.filter(e=>num(e,'width')>fs*.6&&num(e,'width')<=fs*2.4&&num(e,'height')<=fs*2.4),boxed=small.length>0||D.some(t=>t.textContent.includes('□'));
 // 계산 과정이 여러 덩이인 그림은 덩이 사이 간격을 지킨다
 const panels=T.filter(t=>/^[+\-−×]$/.test(t.textContent.trim())).length>1;
  const px=gap(T.filter(t=>/[0-9.㉠-㉭□]/.test(t.textContent)).map(t=>num(t,'x')),fs*.6),py=gap(D.map(t=>num(t,'y')-mid(t)),fs*.9);
 const sx=px?Math.min(1,fs*(boxed?1.5:1.25)/px):1,sy=py?Math.min(1,Math.max(panels?.95:0,fs*(boxed?1.6:1.4)/py)):1;
const X=x=>x*sx,Y=y=>y*sy,set=(e,o)=>{for(const k in o)e.setAttribute(k,Math.round(o[k]*10)/10);};
 for(const t of T){const m=mid(t);set(t,{x:X(num(t,'x')),y:Y(num(t,'y')-m)+m});}
 for(const e of R){const w=num(e,'width'),h=num(e,'height'),cx=X(num(e,'x')+w/2),cy=Y(num(e,'y')+h/2);let W=w*sx,H=h*sy;if(small.includes(e))W=H=fs*1.3;set(e,{x:cx-W/2,y:cy-H/2,width:W,height:H});}
 for(const e of s.querySelectorAll('circle,ellipse'))set(e,{cx:X(num(e,'cx')),cy:Y(num(e,'cy'))});
 for(const e of s.querySelectorAll('line')){const a=num(e,'x1'),b=num(e,'y1'),c=num(e,'x2'),d=num(e,'y2');
  // 지움표(짧은 빗금)는 크기를 지키고 자리만 옮긴다
  if(Math.hypot(c-a,d-b)<fs*2.2&&a!==c&&b!==d){const mx=(a+c)/2,my=(b+d)/2,k=.8,nx=X(mx),ny=Y(my);set(e,{x1:nx+(a-mx)*k,x2:nx+(c-mx)*k,y1:ny+(b-my)*k,y2:ny+(d-my)*k});}
  else{set(e,{x1:X(a),x2:X(c),y1:Y(b),y2:Y(d)});if(!e.getAttribute('stroke-dasharray')&&b===d){e.style.stroke='#1f1f1f';e.style.strokeWidth='1.4px';e.setAttribute('vector-effect','non-scaling-stroke');}}}
 // 숫자 크기·색은 한 가지
 for(const t of T){if(/^[0-9.+\-−×]$/.test(t.textContent.trim()))t.style.fill='#1f1f1f';if(fsOf(t)>fs*.8)t.style.fontSize=fs+'px';}
 set(s,{width:num(s,'width')*sx,height:num(s,'height')*sy});s.setAttribute('viewBox','0 0 '+num(s,'width')+' '+num(s,'height'));return true;}
// 답 쓰는 빈칸(㉠·□ 하나만 든 작은 상자, 세로셈의 빈 상자)은 모든 그림에서 같은 선·색
function blankBoxes(s,vert,diagram){const T=[...s.querySelectorAll('text')].map(t=>({t,x:t.getBoundingClientRect(),v:t.textContent.trim()})).filter(o=>o.v);
 for(const e of s.querySelectorAll('rect')){const w=num(e,'width'),h=num(e,'height'),mark=e.hasAttribute('data-blank');if(w<10||h<10||(!mark&&(w>(diagram?135:100)||h>70)))continue;const b=e.getBoundingClientRect();
  const inside=T.filter(o=>{const cx=o.x.left+o.x.width/2,cy=o.x.top+o.x.height/2;return cx>b.left&&cx<b.right&&cy>b.top&&cy<b.bottom;});
  const label=inside.length===1&&/^\[?[㉠-㉭□]\]?$/.test(inside[0].v);
  const empty=!inside.length&&(vert||(diagram&&w>=22&&h>=22&&num(e,'rx')>0&&e.getAttribute('stroke')&&e.getAttribute('stroke')!=='none'));
  // 식 가운데 비워 둔 칸(= 와 같은 줄)
  const inEq=!inside.length&&w<=70&&h>=20&&T.some(o=>o.v==='='&&Math.abs(o.x.top+o.x.height/2-b.top-b.height/2)<b.height*.3);
  if(label||empty||inEq||(mark&&!inside.length)){e.setAttribute('rx',Math.max(3,num(e,'rx')));e.style.stroke='var(--g)';e.style.fill='#fff';e.style.strokeWidth='1.4px';e.setAttribute('vector-effect','non-scaling-stroke');e.removeAttribute('stroke-dasharray');if(label)inside[0].t.style.fill='#1f1f1f';}}}

// ---- 그림 크기: 그림 속 보통 글자(중앙값)가 어느 문항에서나 같은 크기(17px)가 되도록
const FS=15;
// 같은 그림·같은 폭은 한 번만 맞춘다(글자 맞춤은 여러 번 재야 해서 느림)
const FIT=new Map();
function fitFig(box,maxW,maxH){if(box._src===undefined)box._src=box.innerHTML;const key=[box.dataset.tool,maxW,maxH,[...SAME].join(';'),box._src].join('|');let c=FIT.get(key);
 if(!c){box.innerHTML=box._src;box.classList.remove('framed');delete box.dataset.small;const q=fitOne(box,maxW,maxH),d=box.dataset;c={q,html:box.innerHTML,framed:box.classList.contains('framed'),need:d.need,tall:d.tall,small:d.small,shape:d.shape};if(FIT.size>600)FIT.clear();FIT.set(key,c);return q;}
 box.innerHTML=c.html;box.classList.toggle('framed',c.framed);for(const k of ['need','tall','small','shape']){if(c[k]===undefined)delete box.dataset[k];else box.dataset[k]=c[k];}return c.q;}
function fitOne(box,maxW,maxH){const s=box.querySelector('svg');if(!s)return 1;
 if(box.dataset.raw)return fitRaw(box,s,maxW,maxH);
 if(!s.dataset.fit){const v=s.viewBox.baseVal;let w=v&&v.width||parseFloat(s.getAttribute('width'))||300,h=v&&v.height||parseFloat(s.getAttribute('height'))||200;
  if(!s.getAttribute('viewBox'))s.setAttribute('viewBox','0 0 '+w+' '+h);
  const vert=VERT.test(box.dataset.tool||'');s.style.cssText='';
  if(vert){const vb=s.getAttribute('viewBox').split(/[ ,]+/).map(Number);if(!vb[0]&&!vb[1]){s.setAttribute('width',vb[2]);s.setAttribute('height',vb[3]);
    for(const e of s.querySelectorAll('rect'))if(num(e,'width')>=vb[2]*.7&&num(e,'height')>=vb[3]*.7&&!(e.getAttribute('stroke-dasharray')))e.remove();
    if(tightVert(s)){w=s.viewBox.baseVal.width;h=s.viewBox.baseVal.height;}}}
  s.removeAttribute('width');s.removeAttribute('height');s.style.width=w+'px';s.style.height=h+'px';blankBoxes(s,vert,/Diagram|SplitMerge|CalcLayout|NumberLine/.test(box.dataset.tool||''));
  const T=[...s.querySelectorAll('text,tspan')].filter(t=>{const x=t.textContent.trim();return x&&x!=='□';});
  const px=e=>parseFloat(getComputedStyle(e).fontSize),sz=T.filter(t=>t.tagName==='text').flatMap(t=>Array(Math.min(20,t.textContent.trim().length)).fill(px(t))).sort((a,b)=>a-b),med=sz.length?sz[Math.floor(sz.length/2)]:0;
  // 한 그림 안의 지나치게 큰·작은 글자를 중앙값 근처로
  if(med)for(const e of T){const v=px(e);if(v>med*1.18)e.style.fontSize=(med*1.18)+'px';else if(v<med*.82&&e.tagName==='text')e.style.fontSize=(med*.82)+'px';}
  // 흰 바탕 칸을 빼고 실제 그린 범위만 남긴다(둘레 여백 제거)
  for(const e of s.querySelectorAll('rect')){const f=(e.getAttribute('fill')||'').toLowerCase(),st=e.getAttribute('stroke');if((!st||st==='none')&&/^(#fff|#ffffff|white|none|transparent)$/.test(f)){const b=e.getBBox();if(b.width>=w*.9&&b.height>=h*.9)e.style.display='none';}}
  let b=null;try{b=s.getBBox();}catch(e){}
  // 굵은 선(팔 등)은 선 두께만큼 둘레를 더 남긴다
  const thick=Math.max(0,...[...s.querySelectorAll('line,path,polyline')].map(e=>parseFloat(getComputedStyle(e).strokeWidth)||0));
  let W=w,H=h;if(b&&b.width>5&&b.height>5){const p=4+thick/2;W=b.width+2*p;H=b.height+2*p;s.setAttribute('viewBox',[b.x-p,b.y-p,W,H].join(' '));}
  s.dataset.fit=[med,W,H].join(' ');}
 const [med,w,h]=s.dataset.fit.split(' ').map(Number);
 let k=med?FS/med:Math.min(1,300/w);const want=k;k=Math.min(k,maxW/w,maxH/h);
 if(!VERT.test(box.dataset.tool||'')){const key=shapeKey(box,w,h),H=Math.max(capH(h,w,med),SAME.get(key)||0);k=Math.min(k,H/h);box.dataset.shape=key;}
 const q=med?typeset(s,box,w,h,k,Math.max(k,Math.min(maxW/w,420/h)),maxW):1;
 if(!med){s.style.width=(w*k)+'px';s.style.height=(h*k)+'px';}box.dataset.need=Math.round(w*want);box.dataset.tall=Math.round(h*want);return q;}
// 완성된 SVG 는 글자·좌표를 건드리지 않고 비율대로 크기만 맞춘다
function fitRaw(box,s,maxW,maxH){const all=[...box.querySelectorAll('svg')].filter(e=>!e.parentElement.closest('svg'));
 // 보기 그림이 여러 장이면 한 줄에 두 장
 const many=all.length>1,W=many?Math.floor((maxW-46)/2):box.firstElementChild===s?maxW:maxW-20,H=many?128:Math.min(maxH,300);let need=0,tall=0;
 for(const e of all){if(!e.dataset.wh){const v=e.viewBox.baseVal,w=v&&v.width||parseFloat(e.getAttribute('width'))||300,h=v&&v.height||parseFloat(e.getAttribute('height'))||200;
   if(!e.getAttribute('viewBox'))e.setAttribute('viewBox','0 0 '+w+' '+h);e.removeAttribute('width');e.removeAttribute('height');e.dataset.wh=w+' '+h;}
  const [w,h]=e.dataset.wh.split(' ').map(Number),k=Math.min(1,W/w,H/h);e.style.width=w*k+'px';e.style.height=h*k+'px';e.style.maxWidth='100%';need=Math.max(need,Math.min(w,maxW));tall=Math.max(tall,h*k);}
 box.dataset.need=Math.round(need);box.dataset.tall=Math.round(tall);return 1;}
// ---- 그림·상자 안 글자도 화면에서 본문과 같은 크기(FS). 첨자·눈금처럼 원래 훨씬 작은 글자만 AUX 배.
// 글자끼리 겹치거나 상자를 넘으면 그림(상자)을 단 폭까지 키우고, 그래도 안 되면 글자를 조금씩 줄여 data-small 로 남긴다
const AUX=.87,pxOf=e=>parseFloat(getComputedStyle(e).fontSize);
function clashes(s){const E=[...s.querySelectorAll('text')].filter(t=>t.textContent.trim()),one=E.map(t=>t.textContent.trim().length<2),T=E.map(t=>t.getBoundingClientRect()),R=[...s.querySelectorAll('rect,ellipse,circle')].map(e=>e.getBoundingClientRect()).filter(r=>r.width>14&&r.height>10);let n=0;
 // 표의 세로줄이 글자를 가로지르는 것
 const L=[...s.querySelectorAll('line,path,polyline')].map(e=>e.getBoundingClientRect()).filter(r=>r.width<2.5&&r.height>14);
 for(let i=0;i<T.length;i++){const a=T[i],cx=a.left+a.width/2,cy=a.top+a.height/2;
  let c=null;for(const r of R)if(cx>r.left&&cx<r.right&&cy>r.top&&cy<r.bottom&&(!c||r.width*r.height<c.width*c.height))c=r;
  if(c){const m=one[i]?-3:2;if(a.left<c.left+m||a.right>c.right-m)n++;}
  for(const l of L){const x=l.left+l.width/2;if(x>a.left+.5&&x<a.right-.5&&Math.min(a.bottom,l.bottom)-Math.max(a.top,l.top)>.5*a.height)n++;}
  for(let j=i+1;j<T.length;j++){const b=T[j],ox=Math.min(a.right,b.right)-Math.max(a.left,b.left),oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if((ox>-1&&oy>.6*Math.min(a.height,b.height))||(ox>1&&oy>0&&ox*oy>.2*Math.min(a.width*a.height,b.width*b.height)))n++;}}
 return n;}
function typeset(s,box,w,h,k0,kmax,maxW){const vb=s.getAttribute('viewBox').split(/[ ,]+/).map(Number),[med]=s.dataset.fit.split(' ').map(Number);
 const T=[...s.querySelectorAll('text')],P=[...s.querySelectorAll('tspan')];
 if(!s.dataset.base){s.dataset.base=vb.join(' ');for(const t of T){t.dataset.o=pxOf(t);t.dataset.s=t.style.fontSize;}
  for(const p of P){const up=pxOf(p.parentNode),r=pxOf(p)/up;p.dataset.s=p.textContent.trim()==='□'?'1.1em':r<.85?AUX+'em':'1em';}}
 let base=s.dataset.base.split(' ').map(Number);
 // 시계가 여럿인 그림(숫자 수십 개)은 글자를 본문 크기로 못 키운다: 여러 번 재지 않고 바로 단 폭 원래 모양(시계 단원이 몇 초씩 걸림)
 const manyClocks=/Clock/.test(box.dataset.tool||'')&&T.length>40;
 const apply=(k,px)=>{s.setAttribute('viewBox',base.join(' '));let W=base[2],H=base[3];
  for(let pass=0;pass<3;pass++){s.style.width=(W*k)+'px';s.style.height=(H*k)+'px';
   const deco=/CompareBundlesAndRings/.test(box.dataset.tool||'');
   for(const t of T){if(deco&&t.textContent.trim()==='10'){t.dataset.aux='deco';t.style.fontSize=t.dataset.s;continue;}const aux=!deco&&+t.dataset.o<med*.7;if(aux)t.dataset.aux=1;t.style.fontSize=px?(aux?AUX:1)*px/k+'px':t.dataset.s;}
   for(const p of P)if(px)p.style.fontSize=p.dataset.s;
   const b=s.getBBox(),x=Math.min(base[0],b.x-1),y=Math.min(base[1],b.y-1);W=Math.max(base[0]+base[2],b.x+b.width+1)-x;H=Math.max(base[1]+base[3],b.y+b.height+1)-y;
   s.setAttribute('viewBox',[x,y,W,H].join(' '));s.style.width=(W*k)+'px';s.style.height=(H*k)+'px';
   if(W*k<=maxW+.5)break;k=maxW/W;}
  return k;};
 if(manyClocks){apply(kmax,0);box.dataset.small='orig';return med*kmax/FS;}
 const k1=apply(k0,0),was=clashes(s);
 const K=[k0];while(K[K.length-1]<kmax-.001)K.push(Math.min(kmax,K[K.length-1]*1.12));
 const tries=[...K.map(k=>[k,FS]),[kmax,FS*.95],[kmax,FS*.9],[kmax,FS*.85]];
 for(const [k,px] of tries){apply(k,px);if(clashes(s)<=was){if(px<FS*.949)box.dataset.small=(px/FS).toFixed(2);else delete box.dataset.small;return px/FS;}}
 // 넓은 바깥 상자 때문에 못 키우면 상자 테두리를 화면 틀(.framed)로 바꾸고 안의 내용만 단 폭까지 키운다
 if(!s.dataset.unframed){const F=[...s.querySelectorAll('rect')].filter(r=>num(r,'width')>=base[2]*.85&&num(r,'height')>=base[3]*.6&&r.style.display!=='none');
  if(F.length){apply(k0,0);for(const r of F)r.style.display='none';const b=s.getBBox();
   if(b.width>5&&b.width<base[2]*.85){const nb=[b.x-3,b.y-3,b.width+6,b.height+6];s.dataset.unframed=1;s.dataset.base=nb.join(' ');s.dataset.fit=[med,nb[2],nb[3]].join(' ');box.classList.add('framed');s.setAttribute('viewBox',s.dataset.base);
    const m2=maxW-14,top=Math.max(Math.min(k0,m2/nb[2]),Math.min(m2/nb[2],420/nb[3]));return typeset(s,box,nb[2],nb[3],Math.min(k0,m2/nb[2]),top,m2);}
   for(const r of F)r.style.display='';}}
 apply(kmax,0);box.dataset.small='orig';return med*kmax/FS;}

const N='①②③④⑤';
const vis=x=>String(x).replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g,(m,a,b)=>a.length>b.length?a:b).replace(/\\\w+/g,'x').replace(/[$ {}]/g,'').length;
function choiceHtml(r,w){const L=Math.max(...r.choices.map(vis));const k=L<=(w<250?3:4)?'k5':L<=(w<250?0:8)?'k3':L<=(w<250?7:16)?'k2':'k1';
 const labels=new Set((String(r.svg||'').replace(/<[^>]*>/g,' ').match(/[\u2460-\u2464]/g)||[]));const figureHasChoiceLabels=labels.size>=4&&['\u2460','\u2461','\u2462','\u2463','\u2464'].filter(x=>labels.has(x)).length>=4;
 return '<div class="ch '+k+'">'+r.choices.map((x,i)=>'<div>'+(figureHasChoiceLabels?'':N[i])+(String(x).trim()===N[i]?'':' '+RD.rich(x))+'</div>').join('')+'</div>';}
const solHtml=r=>'<div class="sol">'+RD.rich(bookText(r.solution))+'</div>';
const ansHtml=r=>'<div class="ans"><span class="a">정답 '+(r.choices&&N[r.answer-1]||RD.rich(String(r.answer)))+'</span>'+solHtml(r)+'</div>';
// 문항 하나. grouped 면 지시문은 묶음 머리에만
function cell(r,no,width,grouped){const d=document.createElement('div'),L=r.L;d.className='q'+(L.kind!=='f'?' calc':'');d.dataset.t=r.t;if(r.s!==undefined)d.dataset.s=(r.s>>>0).toString(36);d.dataset.kind=L.kind;
 let h=grouped?'':'<div class="stem">'+RD.rich(instr(r))+'</div>';
 if(L.kind==='h'){let tx=RD.rich('$'+L.tex.replace(/\s*([+\-−=…]|\\times|\\div)\s*/g,' $1 ').trim()+'$');
  if(!r.choices){const blank=/□/.test(L.tex);if(showAns){const a='<span class="fill">'+RD.rich('$'+r.answer+'$')+'</span>';tx=blank?tx.replace('<span class="bx"></span>',a):tx+' '+a;}else if(!blank)tx+=' <span class="blank"></span>';}
  h+='<div class="expr">'+tx+'</div>';if(r.choices)h+=choiceHtml(r,width);if(showAns)h+=r.choices?ansHtml(r):solHtml(r);}
 else{const c=r.question.split('\n').filter((x,i)=>!i||x.trim());if(L.kind==='f'&&c.length>1)h+='<div class="box">'+c.slice(1).map(RD.rich).join('<br>')+'</div>';
  if(r.svg)h+='<div class="fig"'+(r.raw?' data-raw="1"':'')+' data-tool="'+((r.figure&&r.figure.tool)||'')+'">'+r.svg+'</div>';if(r.choices)h+=choiceHtml(r,width);if(showAns)h+=ansHtml(r);else if(L.kind==='v')h+='<div class="work"></div>';}
 d.innerHTML='<span class="no">'+no+'</span><div class="qb">'+h+'</div><button class="re" hidden aria-hidden="true" tabindex="-1"></button>'+(r.lv?'<span class="lvt">'+r.lv+'단계</span>':'');return d;}
// 2단 편집: 단 폭 348, 반 칸 2열(사이 14), 번호 자리 29
const COL=348,colW=c=>(c===2?(COL-14)/2:COL)-29;
const figMax=(L,w)=>L.kind==='v'?[w,230]:[w,360];
const WIDEN=.86;
// 큰 그림 높이 상한. 그림 글자가 BIGPX 보다 작아지면 그만큼은 높인다. 같은 도구·같은 비율의 그림은 한 문제지에서 같은 높이(SAME)
const CAP=200,BIGPX=13;let SAME=new Map();
const capH=(h,w,med)=>Math.max(CAP,med?h*BIGPX/med:0);
const shapeKey=(box,w,h)=>box.dataset.tool+':'+Math.round(w/h*5);
// 보기가 칸에서 꺾이면 5열 -> 2열 -> 1열
function fixChoices(el){for(const c of el.querySelectorAll('.ch')){const D=[...c.children];for(const d of D)d.style.whiteSpace='nowrap';
 const bad=()=>c.scrollWidth>c.clientWidth+1||D.some(d=>d.scrollWidth>d.clientWidth+1);
 const wrapped=()=>D.some(d=>d.offsetTop>D[0].offsetTop+14);
 if(c.classList.contains('k5')&&wrapped()){c.style.columnGap='11px';if(wrapped()){c.style.columnGap='';c.className='ch k3';}}
 if(c.classList.contains('k3')&&bad())c.className='ch k2';
 if(c.classList.contains('k2')&&bad())c.className='ch k1';if(c.classList.contains('k1')&&bad()){for(const d of D)if(d.scrollWidth>d.clientWidth+1)d.style.fontSize=Math.max(.8,d.clientWidth/d.scrollWidth-.02)+'em';if(bad())for(const d of D){d.style.fontSize='';d.style.whiteSpace='';}}}}
const wider=d=>[...d.querySelectorAll('.qb,.expr,.ch>div,.stem,.box')].some(e=>e.scrollWidth>e.clientWidth+2);
// 문항 만들기 + 몇 칸 폭에 들어가는지 재기
// 이름·사물·숫자 읽기·점 이름 뒤에 받침과 맞지 않게 붙은 조사(은/는, 이/가, 을/를)만 바로잡는다. 맞는 문장은 그대로 둔다.
const JOSA_NAMES='가영|경민|경준|도윤|도현|민준|민혁|서연|성민|세민|수빈|승민|승현|승환|예솔|은철|인준|재영|정민|준성|지민|지영|지원|지윤|지훈|태경|태민|태현|하영|하윤|하준|한별|효정|희민|하은|다은|예은|지호|민지|수아|서준|시우|지아|리사|도하|유진|채원|지안|하린|서윤|예준|윤서|현우|민서|재현|태호|지후|민재|소라|선화|민수';
const JOSA_NOUNS='종이배|딸기|쿠키|사과|젤리|당근|연필|야구공|축구공|클립|공책|공깃돌|귤|사탕|삼촌|크루아상|와플|베이글|필통|수박|양동이|수조|유람선|손가락|뉴욕|지역|꼭짓점|리본|끈|부분|고양이|지우개|토마토|바나나|구슬|초과|이상|이하|미만';
const JOSA_UNITS='개|명|장|권|자루|가지|곳|마리|송이|판|봉지|상자|묶음|번|대|그루|켤레|병|통|캔|쌍|줄|분|초|시간|일|배|원|점|층|칸|조각';
const JB=(c)=>(c.charCodeAt(0)-0xAC00)%28;
const JP={\uC740:['\uC740','\uB294'],\uB294:['\uC740','\uB294'],\uC774:['\uC774','\uAC00'],\uAC00:['\uC774','\uAC00'],\uC744:['\uC744','\uB97C'],\uB97C:['\uC744','\uB97C'],\uACFC:['\uACFC','\uC640'],\uC640:['\uACFC','\uC640']};
const jfix=(w,p)=>{const c=w.charCodeAt(w.length-1);if(c>=0xAC00&&c<=0xD7A3)return JP[p][JB(w[w.length-1])?0:1];if(/[\u3131-\u314e]/.test(w[w.length-1]))return JP[p][0];if(/[\u314f-\u3163]/.test(w[w.length-1]))return JP[p][1];return p;}
const NUM_END=['\uC601','\uC77C','\uC774','\uC0BC','\uC0AC','\uC624','\uC721','\uCE60','\uD314','\uAD6C'];
function numEnd(s){if(s.includes('/'))return NUM_END[+(s.split('/')[0].slice(-1))]||NUM_END[0];if(s.includes('.'))return NUM_END[+(s.split('.')[1].slice(-1))]||NUM_END[0];const n=Math.trunc(Math.abs(Number(s)));if(!Number.isFinite(n)||n===0)return NUM_END[0];const t=String(n),z=(t.match(/0+$/)||[''])[0].length;if(!z)return NUM_END[+t.slice(-1)]||NUM_END[0];if(z<=3)return ['','\uC2ED','\uBC31','\uCC9C'][z];const units=['','\uB9CC','\uC5B5','\uC870','\uACBD','\uD574','\uC790','\uC591'];return units[Math.floor(z/4)]?.slice(-1)||'\uC591';}
function fixNumericJosa(s){return s.replace(/(?<![\w])([0-9]+(?:\.[0-9]+)?(?:\/[0-9]+)?)(\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640|\uC73C\uB85C|\uB85C|\uC774\uB77C\uACE0|\uB77C\uACE0)(?=[\s,.?)]|$)/g,(all,n,p)=>{const end=numEnd(n),hasBatchim=JB(end)!==0;const map={\uC740:hasBatchim?'\uC740':'\uB294',\uB294:hasBatchim?'\uC740':'\uB294',\uC774:hasBatchim?'\uC774':'\uAC00',\uAC00:hasBatchim?'\uC774':'\uAC00',\uC744:hasBatchim?'\uC744':'\uB97C',\uB97C:hasBatchim?'\uC744':'\uB97C',\uACFC:hasBatchim?'\uACFC':'\uC640',\uC640:hasBatchim?'\uACFC':'\uC640',\uC73C\uB85C:(end==='\uC77C'||!hasBatchim)?'\uB85C':'\uC73C\uB85C',\uB85C:(end==='\uC77C'||!hasBatchim)?'\uB85C':'\uC73C\uB85C'};map['\uC774\uB77C\uACE0']=(end==='\uC77C'||!hasBatchim)?'\uB77C\uACE0':'\uC774\uB77C\uACE0';map['\uB77C\uACE0']=(end==='\uC77C'||!hasBatchim)?'\uB77C\uACE0':'\uC774\uB77C\uACE0';return n+map[p];});}
const JRE=[
 [/(?<![\uAC00-\uD7A3])([\uAC00-\uD7A3]{1,16})(\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640)(?=[\s,.?)]|$)/g,1],
 [/([\u3131-\u314e])(\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640)(?=[\s,.?)]|$)/g,1],
 [new RegExp('(?<![가-힣])((?:'+JOSA_NAMES+'|'+JOSA_NOUNS+'))(은|는|이|가|을|를)(?=[\\s,.?)]|$)','g'),1],
 [new RegExp('(\\$[^$]*\\$)('+JOSA_UNITS+')(은|는|이|가|을|를)(?=[\\s,.?)]|$)','g'),2],
 [new RegExp('(몇 )('+JOSA_UNITS+')(은|는|이|가|을|를)(?=[\\s,.?)]|$)','g'),2],
 [/(?<![가-힣])([가나다라마바사아자차카타파하ㅇ]{2,5})(은|는|을|를)(?=[\s,.?)]|$)/g,1],
 [/(?<![가-힣])([일이삼사오육칠팔구십백천만억조영]{2,12})(은|는|을|를)(?=[\s,.?)]|$)/g,1],
 [/(?<![가-힣])(양|무게|길이|값)(는|를)(?=[\s,.?)]|$)/g,1],
 [/(점 [일이삼사오육칠팔구영]{1,6})(은|는|을|를)(?=[\s,.?)]|$)/g,1],
 [/((?:주일|달|해|년|월|일|시간|분) 전)(는|를)(?=[\s,.?)]|$)/g,1]
];
function fixNameDuplicateI(s){const re=new RegExp('(?<![\\uAC00-\\uD7A3])('+JOSA_NAMES+')\\uC774(\\uB294|\\uAC00|\\uC640)(?=[\\s,.?)]|$)','g');return s.replace(re,(a,w,p)=>JB(w.slice(-1))===0?w+p:a);}
function fixHangulNumericJosa(s){return s.replace(/(?<![\uAC00-\uD7A3])([일이삼사오육칠팔구영십백천만억조]+?(?:\s*점\s*[일이삼사오육칠팔구영]+?)?)(은|는|이|가|을|를|과|와|으로|로|이라고|라고)(?=[\s,.?)]|$)/g,(a,n,p)=>{if(n==='\uC0AC'&&p==='\uC774')return a;const end=n.trim().slice(-1),has=JB(end)!==0,map={은:has?'은':'는',는:has?'은':'는',이:has?'이':'가',가:has?'이':'가',을:has?'을':'를',를:has?'을':'를',과:has?'과':'와',와:has?'과':'와',으로:end==='일'||!has?'로':'으로',로:end==='일'||!has?'로':'으로',이라고:has?'이라고':'라고',라고:has?'이라고':'라고'};return n+map[p];});}
function fixNativeAge(s){return s.replace(/열(하나|둘|셋|넷|다섯|여섯|일곱|여덟|아홉)\s*살/g,(_,n)=>'열'+({하나:'한',둘:'두',셋:'세',넷:'네',다섯:'다섯',여섯:'여섯',일곱:'일곱',여덟:'여덟',아홉:'아홉'}[n])+' 살');}
function fixNativeNumberSaying(s){return s.replace(/(?<![\uAC00-\uD7A3])((?:\uC5F4|\uC2A4\uBB3C|\uC11C\uB978|\uB9C8\uD754|\uC2E0|\uC608\uC21C|\uC77C\uD754|\uC5EC\uB4E0|\uC544\uD754)?(?:\uD558\uB098|\uB458|\uC14B|\uB137|\uB2E4\uC12F|\uC5EC\uC12F|\uC77C\uACF1|\uC5EC\uB35F|\uC544\uD649|\uC5F4|\uC2A4\uBB3C|\uC11C\uB978|\uB9C8\uD754|\uC2E0|\uC608\uC21C|\uC77C\uD754|\uC5EC\uB4E0|\uC544\uD754))(\uC774\uB77C\uACE0|\uB77C\uACE0)(?=[\s,.?)]|$)/g,(a,n,p)=>n+(JB(n.slice(-1))?'\uC774\uB77C\uACE0':'\uB77C\uACE0'));}
function fixQuotedNumericJosa(s){return s.replace(/(['\"\u2018\u201C])([^'\"\u2019\u201D]*?)([0-9]+(?:\.[0-9]+)?(?:\/[0-9]+)?)(['\"\u2019\u201D])(\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640)(?=[\s,.?)]|$)/g,(a,q,b,n,e,p)=>q+b+n+e+fixNumericJosa(n+p).slice(n.length));}
function fixKo(x){if(typeof x!=='string')return x;const protectedWords=['\uB9DE\uB294','\uB9C8\uC744','\uC0AC\uACFC','\uC99D\uAC00','\uB098\uC774','\uBAA8\uC740','\uADF8\uC740','\uC9C0\uC740'];let y=x.replace(/\uC9DD\s*\uC9C0(?:\uB294|\uC740)/g,'\uC9DD\uC9C0\uC740').replace(/\uB9DE\uB294|\uB9C8\uC744|\uC0AC\uACFC|\uC99D\uAC00|\uB098\uC774|\uBAA8\uC740|\uADF8\uC740|\uC9C0\uC740/g,w=>'\uE100'+protectedWords.indexOf(w)+'\uE101').replace(/\uC624\uC774/g,'\uE000');for(const [re,k] of JRE)y=y.replace(re,(a,p1,p2,p3)=>{const w=k===2?p2:p1,p=k===2?p3:p2;if(w==='\uC0AC'&&p==='\uC774')return a;if((p==='\uC740'||p==='\uB294')&&/(\uC788|\uC5C6)$/.test(w))return a;const q=jfix(w,p);return q===p?a:(k===2?p1+p2+q:p1+q);});y=fixNameDuplicateI(y);y=fixQuotedNumericJosa(y);y=y.replace(/([0-9]+)(\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640)\((?:\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640)\)/g,(_,n,j)=>fixNumericJosa(n+j)).replace(/([\uAC00-\uD7A3\u3260-\u327B])(\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640)\((?:\uC740|\uB294|\uC774|\uAC00|\uC744|\uB97C|\uACFC|\uC640)\)/g,(_,w,j)=>w+jfix(w,j)).replace(/(\uC218 )([0-9]+)(\uC744|\uB97C)\((?:\uC744|\uB97C)\)/g,(_,a,n,j)=>a+fixNumericJosa(n+j)).replace(/\uC9C0\uB97C\s*\uB54C/g,'\uC9C0\uC744 \uB54C').replace(/\uADF8\uB97C \uC218/g,'\uADF8\uC744 \uC218').replace(/\uC810\uC744 \uC774\uB97C \uB54C/g,'\uC810\uC744 \uC774\uC744 \uB54C');y=fixNumericJosa(y);y=fixHangulNumericJosa(y);y=fixNativeNumberSaying(y);y=fixNativeAge(y);y=y.replace(/(\x27[^\x27]*[\uC77C\uC774\uC0BC\uC0AC\uC624\uC721\uCE60\uD314\uAD6C\uC601])(\x27)(\uC774\uB77C\uACE0|\uB77C\uACE0)/g,(a,q,n,p)=>{const end=q.slice(-1),has=JB(end)!==0;return q+n+(has?'\uC774\uB77C\uACE0':'\uB77C\uACE0');});y=y.replace(/(?<![\d])([0-9]+)\uBBC0\uB85C(?=[\s,.?)]|$)/g,'$1\uC774\uBBC0\uB85C');return y.replace(/\uAC00\uBC00\uC6B4/g,'\uAC00\uBCBC\uC6B4').replace(/\uE000/g,'\uC624\uC774').replace(/\uE100([0-7])\uE101/g,(_,i)=>protectedWords[Number(i)]);}
function fixParenJosa(s){if(typeof s!=='string'||s.indexOf('(')<0)return s;const F={'은(는)':['은','는'],'는(은)':['은','는'],'이(가)':['이','가'],'가(이)':['이','가'],'을(를)':['을','를'],'를(을)':['을','를'],'과(와)':['과','와'],'와(과)':['과','와'],'(으)로':['으로','로'],'(이)':['이','']};
const end=(t)=>{const fr=t.match(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{[^{}]*\}\s*\$$/);const u=(fr?fr[1]:t).replace(/\\(?:text|mathrm|left|right|circ)/g,'').match(/[0-9A-Za-z\u3260-\u327B\uAC00-\uD7A3\u3131-\u3163](?=[^0-9A-Za-z\u3260-\u327B\uAC00-\uD7A3]*$)/);if(!u)return null;const c=u[0];if(/[0-9]/.test(c))return '013678'.includes(c)?('178'.includes(c)?8:1):0;if(/[A-Za-z]/.test(c))return /[lr]/i.test(c)?8:(/[mn]/i.test(c)?1:0);if(c.charCodeAt(0)>=0x3131&&c.charCodeAt(0)<=0x314e)return 1;if(c.charCodeAt(0)>=0x314f&&c.charCodeAt(0)<=0x3163)return 0;if(c>='\u3260'&&c<='\u326D')return 1;if(c>='\u326E'&&c<='\u327B')return 0;return (c.charCodeAt(0)-0xAC00)%28;};
return s.replace(/(\$[^$]*\$|(?:\[\s*[0-9A-Za-z\u3260-\u327B\uAC00-\uD7A3\u3131-\u3163]\s*\]|[0-9A-Za-z\u3260-\u327B\uAC00-\uD7A3\u3131-\u3163])['’」』\)\]\u0022]*)[ ]?(은\(는\)|는\(은\)|이\(가\)|가\(이\)|을\(를\)|를\(을\)|과\(와\)|와\(과\)|\(으\)로|\(이\)(?=라))/g,(a,w,j)=>{const e=end(w);if(e===null)return a;const has=j==='(으)로'?(e!==0&&e!==8):e!==0;return w+F[j][has?0:1];});}
function fixKoR(r){r.question=fixParenJosa(r.question);r.solution=fixParenJosa(r.solution);if(r.choices)r.choices=r.choices.map(fixParenJosa);r.question=fixKo(r.question);r.solution=fixKo(r.solution);if(typeof r.raw==='string')r.raw=fixKo(r.raw);if(r.choices)r.choices=r.choices.map((x)=>{const y=fixKo(x);return typeof y==='string'?y.replace(/^\s*(?:[\u2460-\u2464]\s*)+/,''):y;});return r;}
function prepare(r,t){applyEdits(r,t.id);fixKoR(r);r.t=t.id;r.lv=t.lv;r.wb=t.wb;r.L=r.raw===undefined?classify(r):{kind:'f'};const base=rfFor(t.f,t.wb),rf=t.nw?(n,i)=>WS.__colors(n,base(n,i)):base;r.svg=r.raw!==undefined?r.raw:r.figure&&r.L.kind!=='h'?fixKo(RD.figSvg(r,rf)):'';RD.label(r,r.svg);
 const m=$('meas'),keep=showAns;showAns=false;
 const test=cols=>{const w=colW(cols);m.style.width=(w+29)+'px';m.innerHTML='';const d=cell(r,88,w,false);m.appendChild(d);fixChoices(d);const fg=d.querySelector('.fig');let ok=true;
  if(fg){fitFig(fg,w,figMax(r.L,w)[1]);ok=+fg.dataset.need<=w*1.05;}if(wider(d))ok=false;return ok;};
 if(r.L.cols===2){let ok=test(2);if(ok){showAns=true;ok=test(2);showAns=false;}if(!ok)r.L.cols=1;}if(r.L.kind==='f')r.L.cols=1;
 test(r.L.cols);r.H=m.firstChild.offsetHeight;m.innerHTML='';showAns=keep;return r;}
// 계산식 문항은 화면에 보이는 식이 같으면 같은 문항
const key=r=>(r.L&&r.L.kind==='h'?'h'+r.L.tex.replace(/\s/g,''):r.question+JSON.stringify(r.figure||'')+(r.raw||''))+(r.choices?[...r.choices].sort().join():'');
function draw(t,used){for(let k=0;k<120;k++){let r;const s=nextSeed();try{r=REG[t.id].make(t.id,s);}catch(e){continue;}r.s=s;prepare(r,t);if(used.has(key(r)))continue;used.add(key(r));return r;}return null;}
const instr=r=>r.L.kind==='f'?r.question.split('\n')[0]:r.L.instr;
// 담아 만든 문제지(MIX)는 담은 줄(seg)이 다르면 묶지 않는다
const group=r=>(r.seg||0)+'|'+r.L.kind+r.L.cols+instr(r);
// 같은 지시가 이어질 때 묶을 수 있는 문항: 계산식·세로셈, 또는 발문 아래에 그림·글이 따로 있는 문항
const groupable=r=>!r.solo&&(r.L.kind!=='f'||!!r.svg||r.question.split('\n').filter(x=>x.trim()).length>1);
const calc=r=>r.L.kind!=='f'&&r.L.cols===2;
const need=r=>r.L.kind==='h'?6:4;
// 단계 -> 원래 꼴·원교재 글 꼴(wb)·새 꼴을 번갈아 -> 묶음 -> 유형 순으로 돌아가며 고른다. 직전 문제지에 없던 것부터.
// 유형은 모두 한 번씩 쓴 뒤에만 되풀이한다(유형이 적은 단계의 같은 꼴이 몰리지 않게)
function pickFrom(u,lvs,n,used,here,prev){
 const old=a=>shuffle(a).sort((x,y)=>x.old-y.old);
 const spread=T=>{const b=new Map();for(const t of T){if(!b.has(t.b))b.set(t.b,[]);b.get(t.b).push({t,old:prev.has(t.id)?1:0});}
  const B=old([...b.values()].map(v=>{const q=old(v);return {q,old:q[0].old};})),o=[];for(let k=0;B.some(x=>k<x.q.length);k++)for(const x of B)if(k<x.q.length)o.push(x.q[k].t);return o;};
 const levels=shuffle([...lvs]).map(lv=>{const T=u.types.filter(t=>t.lv===lv),G=[T.filter(t=>!t.nw&&!t.wb),T.filter(t=>t.wb),T.filter(t=>t.nw)].filter(g=>g.length).map(spread),order=[];
  for(let k=0;G.some(g=>k<g.length);k++)for(const g of shuffle(G))if(g[k])order.push(g[k]);
  return {order,i:0};}).filter(l=>l.order.length);
 const out=[];let miss=0,li=0,round=1;
 const take=r=>{here.add(key(r));used.add(key(r));out.push(r);};
 while(out.length<n&&levels.length&&miss<200){if(levels.every(l=>l.i>=round*l.order.length))round++;
  const l=levels[li++%levels.length];if(l.i>=round*l.order.length)continue;const t=l.order[l.i++%l.order.length];
  const r=draw(t,used)||draw(t,here);if(!r){miss++;continue;}
  const have=out.some(x=>group(x)===group(r));take(r);
  // 작은 계산 문항은 한 묶음(가로셈 6개, 세로셈 4개, 단 안 2열)을 한 번에
  if(calc(r)&&!have&&n-out.length>=need(r)-1){let k=1,pool=shuffle(u.types.filter(x=>x.lv===t.lv));
   for(let m=0;k<need(r)&&pool.length&&m<60;m++){const p=pool[m%pool.length],q=draw(p,used);if(q&&group(q)===group(r)){take(q);k++;}else{if(q)used.delete(key(q));pool=pool.filter(x=>x!==p||x===t);}}}}
 return out;}
function generate(){const used=new Set(items.map(key)),here=new Set(),prev=new Set(items.map(r=>r.t));let list=[];
 if(MIX){asked=0;MIX.forEach((e,s)=>{asked+=e.n;const part=pickFrom(unitById(e.u),new Set([...e.lv].map(Number)),e.n,used,here,prev);for(const r of part){r.seg=s;r.u=e.u;}list.push(...arrange(part));});}
 else{asked=+$('n').value;list=arrange(pickFrom(U,LV,asked,used,here,prev));}
 items=list;const a=showAns;showAns=false;render(true);
 // 짠 순서로 한 번 더 그린다: 전환·새로고침 때의 배치와 같게
 render();if(a){showAns=true;render();}}
// 배치: 낮은 단계부터. 같은 지시는 붙인다. 혼자 남은 반 칸 계산 문항은 단 폭으로
function arrange(list){for(const r of list)r.solo=false;const out=[];
 for(const lv of [1,2,3,4]){const g=new Map();let u=0;for(const r of shuffle(list.filter(x=>x.lv===lv))){const k=groupable(r)?group(r):'s'+(u++);if(!g.has(k))g.set(k,[]);g.get(k).push(r);}
  const G=[...g.values()];for(const v of G)if(v.length===1){v[0].solo=true;v[0].L.cols=1;}
  for(const v of shuffle(G))out.push(...v);}
 return out;}
function blocks(){const B=[];let i=0;const run=i=>{let j=i+1;if(groupable(items[i]))while(j<items.length&&groupable(items[j])&&group(items[j])===group(items[i]))j++;return j-i;};
 while(i<items.length){const n=run(i),cols=items[i].L.cols;
  if(n>1){const g={n,text:instr(items[i])};for(let s=0;s<n;s+=cols){const list=items.slice(i+s,i+Math.min(s+cols,n));B.push({cols:list.length<cols?1:cols,list,g,first:s===0});}i+=n;}
  else{B.push({cols:1,list:[items[i]]});i++;}}
 return B;}
const title=()=>'초'+U.grade+' '+U.sem+'학기';
const unitLabel=u=>u.grade+'-'+u.sem+' '+u.big;
// 문제지 머리: 한 단원이면 그 단원, 여러 단원이면 「초N 연산 모음」
function headHtml(){const ids=MIX?[...new Set(MIX.map(e=>e.u))]:[U.id],a=showAns?' 정답':'';
 if(ids.length===1){const u=unitById(ids[0]);return '<em>초'+u.grade+' '+u.sem+'학기</em>'+RD.esc(u.big)+a;}
 return '초'+[...new Set(ids.map(i=>unitById(i).grade))].sort().join('·')+' 연산 모음'+a;}
// pack: 문제지를 처음 짤 때만, 쪽 끝에 안 들어가는 줄 대신 뒤의 짧은 줄을 당겨 온다(그 순서가 번호가 되고 정답지도 같다)
function same(){SAME=new Map();const m=$('meas'),M=new Map();m.style.width=(COL+29)+'px';
 for(const r of items){if(!r.svg)continue;const w=colW(r.L.cols);m.innerHTML='';const d=cell(r,88,w,false);m.appendChild(d);const fg=d.querySelector('.fig');if(!fg)continue;const mx=figMax(r.L,w);const q=fitFig(fg,mx[0],mx[1]);if(r.L.cols===1&&(q<.999||+fg.dataset.need>w))fitFig(fg,COL,mx[1]);
  const k=fg.dataset.shape;if(k)M.set(k,Math.max(M.get(k)||0,parseFloat(fg.querySelector('svg').style.height)));}
 m.innerHTML='';SAME=M;}
function render(pack){const box=$('pages');box.innerHTML='';box.style.zoom=1;$('note').textContent=items.length<asked?'서로 다른 문제가 '+items.length+'개까지만 나옵니다.':'';
 let body,page=0,side=1,minK=1,no=0;const lvText=[...(MIX?new Set(items.map(r=>r.lv)):LV)].sort().join('·')+'단계',order=[],heads=new Map();
 // 다음 단: 왼쪽 -> 오른쪽 -> 새 쪽 왼쪽
 const add=()=>{if(!side){side=1;body=body.nextElementSibling;return;}side=0;page++;const p=document.createElement('div');p.className='page';p.innerHTML='<div class="ph"><h1>'+headHtml()+'</h1><span>'+(page===1&&!showAns?'이름 ______________      월      일':'')+'</span></div><div class="body"><div class="col"></div><div class="col"></div></div><div class="pf"><b>googoodan<i>.com</i></b><span>'+lvText+'　'+page+'</span></div>';box.appendChild(p);body=p.querySelector('.col');};
 const over=()=>body.scrollHeight>body.clientHeight+1;
 const place=b=>{const el=document.createElement('div');el.className='blk';const row=document.createElement('div');row.className='row c'+b.cols;el.appendChild(row);
  // 묶음 지시문은 묶음 처음과, 새 쪽으로 이어질 때
  let head=null;if(b.g&&(b.first||(!side&&!body.children.length))){head=document.createElement('div');head.className='gh';head.innerHTML='<i>00 ~ 00</i><span>'+RD.rich(b.g.text)+'</span>';el.prepend(head);}
  b.list.forEach((r,k)=>row.appendChild(cell(r,no+k+1,colW(b.cols),!!b.g)));
  body.appendChild(el);fixChoices(el);
  b.list.forEach((r,k)=>{const c=row.children[k],fg=c.querySelector('.fig');if(fg){const w=colW(b.cols),m=figMax(r.L,w);let q=fitFig(fg,m[0],m[1]);
   // 단 폭에서 글자가 작아지는 그림은 번호 자리까지 넓힌다(↻ 단추 아래에서 시작)
   if(b.cols===1&&(q<.999||+fg.dataset.need>w)){fg.classList.add('wide');q=fitFig(fg,COL,m[1]);const top=fg.getBoundingClientRect().top-c.getBoundingClientRect().top;if(top<72)fg.style.marginTop=(5+72-top)+'px';}
   c.dataset.k=q.toFixed(2);}});
  return {el,head};};
 // 넘친 만큼 그림을 줄인다(글자 크기가 FS 의 floor 배 아래로는 안 줄임)
 const shrink=(el,floor)=>{for(const c of el.querySelectorAll('.q')){const s=c.querySelector('.fig svg'),e=body.scrollHeight-body.clientHeight;if(!s||e<=0)continue;const h=parseFloat(s.style.height),w=parseFloat(s.style.width),q=+c.dataset.k||1,f=Math.max(Math.min(1,floor/q),(h-e-2)/h);if(f<1){s.style.height=h*f+'px';s.style.width=w*f+'px';c.dataset.k=(q*f).toFixed(2);}}};
 // 한 번 놓아 보기: 조금(글자 13px 까지) 줄이면 들어가는 경우도 넣는다
 const fits=b=>{const p=place(b);if(over())shrink(p.el,.95);if(over()){p.el.remove();return null;}return p;};
 const commit=(b,p)=>{if(b.g){if(!heads.has(b.g))heads.set(b.g,{a:no+1,H:[]});if(p.head)heads.get(b.g).H.push(p.head);}
  for(const c of p.el.querySelectorAll('.q')){c.querySelector('.re').dataset.i=no++;if(c.dataset.k)minK=Math.min(minK,+c.dataset.k);}order.push(...b.list);};
 same();add();const Q=blocks();
 while(Q.length){const b=Q[0];let p=fits(b);
  if(!p&&body.children.length){let found=false;
   // 단 끝에 안 들어가는 줄 대신 뒤의 짧은 문항을 당겨 온다(낱 문항 또는 한 줄짜리 묶음)
   if(pack&&!(b.g&&!b.first))for(let k=1;k<Math.min(Q.length,16)&&!found;k++){const c=Q[k];if((c.list[0].seg||0)!==(b.list[0].seg||0))break;if(c.g&&c.g.n>c.list.length)continue;if(c.list[0].lv>b.list[0].lv+1)continue;
    const t=fits(c);if(t){commit(c,t);Q.splice(k,1);found=true;}}
   if(found)continue;add();continue;}
  // 한 줄이 한 단보다 길면(정답지의 긴 풀이 등) 그림을 더 줄인다
  if(!p){p=place(b);shrink(p.el,.4);
   // 그래도 넘치면 긴 풀이 글을 조금 작게
   if(over()){for(const s of p.el.querySelectorAll('.sol')){s.style.fontSize='13px';s.style.lineHeight='1.4';}shrink(p.el,.4);}}
  commit(b,p);Q.shift();}
 items=order;for(const [g,v] of heads)for(const h of v.H)h.querySelector('i').textContent=v.a+' ~ '+(v.a+g.n-1);
 // 남는 높이는 단마다 문항 줄 사이에 고르게(풀이 쓸 자리). 마지막 쪽은 조금만
 const P=[...box.querySelectorAll('.col')],used=p=>[...p.children].reduce((a,c)=>a+c.offsetHeight,0),fill=P.map(p=>Math.round(100*used(p)/p.clientHeight));
 P.forEach((p,i)=>{const left=p.clientHeight-used(p);if(left>0&&p.children.length){const x=Math.min(left/p.children.length,i<P.length-2?260:40);for(const c of p.children)c.style.paddingBottom=((c===p.lastElementChild?31:2)+Math.max(0,Math.floor(x)-1))+'px';}});
 let wide=0,tall=0;for(const q of box.querySelectorAll('.q'))if(wider(q))wide++;
 for(const p of P)if(p.scrollHeight>p.clientHeight+1){tall++;document.body.dataset.px=(p.scrollHeight-p.clientHeight)+':'+p.children.length;}
 Object.assign(document.body.dataset,{n:items.length,wide,over:tall,pages:page,err:window.__err,mink:minK.toFixed(2),fill:fill.join(',')});fit();keep();}
// 주소: 단원·단계·문제 수, 담아 만든 문제지면 담은 것(k=단원.단계.수), 문항(유형.씨앗.폭[.담은 줄]) 전부. 새로고침해도 같은 문제지
function hashStr(){return new URLSearchParams({u:U.id,lv:[...LV].sort().join(','),n:$('n').value,...(MIX?{k:MIX.map(e=>[e.u,e.lv,e.n].join('.')).join('_')}:{}),p:items.map(r=>[r.t,r.s.toString(36),r.L.cols+(r.solo?'s':''),...(MIX?[r.seg]:[])].join('.')).join('_'),...(showAns?{ans:1}:{}),...($('gk').value==='bw'?{gk:'bw'}:{})}).toString().replace(/%2C/g,',');}
function keep(){if(H0.get('selftest')||H0.get('gallery')||!items.length||items.some(r=>r.s===undefined))return;try{history.replaceState(null,'','#'+hashStr());}catch(e){}}
const parseK=s=>(s||'').split('_').map(x=>{const [u,lv,n]=x.split('.');return checkEntry({u,lv,n:+n});}).filter(Boolean);
// 주소에 든 문항이 필요한 단원
function unitsOf(q){const out=new Set();for(const e of parseK(q.get('k')))out.add(unitById(e.u));for(const x of (q.get('p')||'').split('_')){const m=TYPE.get(x.split('.')[0]);if(m)out.add(m.u);}return [...out];}
function restore(h){const q=new URLSearchParams(h.replace(/^#/,'')),K=parseK(q.get('k')),list=[];
 for(const x of (q.get('p')||'').split('_')){const [id,s,w,seg]=x.split('.'),m=TYPE.get(id);if(!m||!s)continue;let r;try{r=REG[id].make(id,parseInt(s,36)>>>0);}catch(e){continue;}r.s=parseInt(s,36)>>>0;prepare(r,m.t);if(w){r.L.cols=+w[0];r.solo=w.endsWith('s');}
  if(K.length){const e=K[+seg];if(!e)continue;r.seg=+seg;r.u=e.u;}list.push(r);}
 if(!list.length)return false;MIX=K.length?K:null;asked=MIX?MIX.reduce((a,e)=>a+e.n,0):list.length;
 // 문항 하나만 든 주소(신고 주소)는 그 문항의 단원으로
 if(!MIX){const m=TYPE.get(list[0].t);if(m.u!==U){U=m.u;LV=new Set(U.types.map(t=>t.lv));paintPick();}}
 const a=showAns;items=list;showAns=false;render();if(a){showAns=true;render();}return true;}
function fit(){const v=$('view'),c=getComputedStyle(v),w=v.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);$('pages').style.zoom=w>0?Math.min(1,w/794):1;}
// ---- 선택: 학년 -> 학기 -> 단원 -> 단계
function btns(box,list,on,cb){box.innerHTML='';for(const x of list){const b=document.createElement('button');b.textContent=x.label;b.className=on(x.v)?'on':'';b.disabled=!!x.off;b.setAttribute('aria-pressed',on(x.v));b.onclick=()=>cb(x.v);box.appendChild(b);}}
const has=u=>u.types.length>0;
// 화면은 대단원까지만. 안의 유형은 소단원 구분 없이 섞는다(연결표는 UNITS 에 남김)
const HIDE2=new Set(["ja11be6c6a65800b3","j9d44910d2b427652","j06f8b4befa87de8f","j55f826aa3ccfdb7b","j91f916aa9e466101","ja27cb5a7145674db","jdc5e0925ab033519","j5c7e6a8a9f7c0461","jd9dbbd959ee4e572","j526cb580f17b79dc","jc9c7e0fbee1b001c","ja9441505cc5fb7ee","j6c9d05db7988a942","jc98c2bf8350ad1d8","jaca5fab1f0fe2f4f","j7b8ca5c41c7c5544","j4354ffb241fcb91e","jc84c49edbabf722a","jac9ebe5f902dda86","j07c0c5e299160e6c","j25d4679898f04ac3","j2fa313a2e767dec2","ja3b693ac385af343","j7ac6d05006ccf5eb","j0d7353b9ac85da50","j095b35cf70ee266e","jc06dc476144b388b","j8ceb3dc57703d7e6","j803414575a869784","jbb4f265343941547","jcc5083824d339ef7","j7aa5aeee9209da85","jfbf8e4ef77bd3efc","j9313dccaf236bfda","j7abf90c5145e4baf","j1a7c608fab14a6e5","j20f057e0cd6e6450","jc0e006d77e654563","e10115", "e301b09", "e605b11", "i1103021", "i1103044", "i1104025", "i1104036", "i1201005", "i1203044", "i2101007", "i2104030", "i3102039", "i3103061", "i3103072", "i4101043", "i4104037", "i4202086", "i5102022", "i6101056", "i6103065", "w10108", "w30611", "w40230", "w50804", "w50919", "w51422", "w51508", "w52615", "w53619", "w60702", "w60804", "w61204", "w61301", "w62305", "w62407", "e306a06", "e606a14", "i1105057", "i1203016", "i1205076", "i1205096", "i4107041", "i4201052", "i4202035", "i4202065", "i4203049", "i5203118", "i6106014", "i6201023", "i6201100", "w20501", "w21725", "w50801", "w51116", "w53203", "w53906", "w60310", "w61001", "w63017"]);
const EDITS={"i2105024":[["choices","털의 있고 없음","털이 있고 없음",0]],"i4105018":[["question","(를)","",0],["solution","(를)","",0]],"i5204101":[["solution","곱하는 두 수의 소수점 아래 자릿수의 합은 \\d+ \\+ \\d+ = \\d+자리이므로 ","곱셈식에서 소수점을 옮기면 ",1]],"i2101012":[["solution","만들 수 있는 세 자리 수는 .*로 모두 (\\d+)개입니다\\.","만들 수 있는 세 자리 수는 모두 $1개입니다.",1]],"i6103058":[["question","방울토마토","토마토",0],["solution","방울토마토","토마토",0]],"i1105002":[["solution","은(는)","는",0]],"i2202035":[["question","([13678])와 같은","$1과 같은",1]],"i2102045":[["question","진한색","진한 색",0],["solution","진한색","진한 색",0]],"i4105051":[["question","(를)","",0],["solution","(를)","",0],["question","몇 일","며칠",0],["solution","몇 일","며칠",0]],"i4105049":[["question","(를)","",0],["solution","(를)","",0],["question","몇 일","며칠",0],["solution","몇 일","며칠",0]],"i4105021":[["question","(를)","",0],["solution","(를)","",0],["question","몇 일","며칠",0],["solution","몇 일","며칠",0]],"i4105003":[["question","(를)","",0],["solution","(를)","",0],["question","몇 일","며칠",0],["solution","몇 일","며칠",0]],"i2101042":[["solution","([0-9]+[2459])이라 쓰고","$1라 쓰고",1],["solution","([가-힣]*(?:이|사|오|구))'이라고","$1'라고",1]],"i2101043":[["question","('([^']+)')\\2","$1",1],["solution","('([^']+)')\\2","$1",1]],"i2101008":[["solution","('([^']+)')\\2","$1",1]],"i1105005":[["solution","나머지 셋은 모두 .*?을\\(를\\) 나타내지만 (㉠|㉡|㉢|㉣)은\\(는\\) .*?을\\(를\\) 나타냅니다\\. 따라서 정답은 (㉠|㉡|㉢|㉣)입니다\\.","나머지 셋과 다른 수를 나타내는 것은 $1입니다. 따라서 정답은 $2입니다.",1]],"i1105042":[["solution","은\\(는\\)","은",1],["solution","또는 '(.+?)'\\(으\\)로 읽어야 하므로 정답은 ([①-⑤])입니다\\.","또는 '$1'이라는 말로 읽으므로 정답은 $2입니다.",1]],"i1105043":[["solution","그림과 나머지 넷은 모두 .*?을\\(를\\) 나타내지만 '(.+?)'은\\(는\\) .*?을\\(를\\) 나타냅니다\\. 따라서 정답은 ([①-⑤])입니다\\.","그림과 나머지 넷이 나타내는 수와 다른 것은 '$1'입니다. 따라서 정답은 $2입니다.",1]],"i1203015":[["question","줄넘기를 (.+?)(은|는) ([0-9]+)번, (.+?)(은|는) ([0-9]+)번 넘었습니다\\.","$1$2 줄넘기를 $3번, $4$5 $6번 넘었습니다.",1]],"i2201024":[["solution","1000이 (\\d+)인 수인","1000이 $1개인 수인",1]],"i4203036":[["question","숫자 ([0-9]*[013678])가","숫자 $1이",1],["solution","숫자 ([0-9]*[013678])는","숫자 $1은",1]],"i4107047":[["solution","([①③])과\\(와\\)","$1과",1],["solution","([②④⑤])과\\(와\\)","$1와",1]],"i5102044":[["question","([0-9]*[013678]|[1-9][0-9]*0)와","$1과",1],["question","([0-9]*[013678]|[1-9][0-9]*0)는","$1은",1],["solution","([0-9]*[013678]|[1-9][0-9]*0)와","$1과",1],["solution","([0-9]*[013678]|[1-9][0-9]*0)는","$1은",1]],"i5102057":[["question","([0-9]*[013678]|[1-9][0-9]*0)와","$1과",1],["solution","([0-9]*[2459])과(?= [0-9])","$1와",1]],"j8b24e31f8269b18f":[["question","♣을(를) ","♣ ÷ ",0],["question","로 나누면 ♠이 되고, ♠에 ","= ♠, ♠ × ",0],["question","를 곱하면 ♣이 됩니다.","= ♣입니다.",0],["solution","♣을(를) ","♣ ÷ ",0],["solution","로 나누면 ♠이 되고, ♠에 ","= ♠, ♠ × ",0],["solution","를 곱하면 ♣이 됩니다.","= ♣입니다.",0]],"jb46ac7f1b19e9433":[["question","두 밑면 사이의 수직인 거리를","두 밑면 사이의 수직인 거리의 이름은",0],["question","\\(\\s*㉢\\s*\\)\\(이\\)라고 합니다\\.","(㉢)입니다.",1],["solution","두 밑면 사이의 수직인 거리를","두 밑면 사이의 수직인 거리의 이름은",0],["solution","(㉢)(이)라고 합니다.","(㉢)입니다.",0]],"je8ec902e0de93933":[["question","선분을","선분의 이름은",0],["question","\\(\\s*㉡\\s*\\)\\(이\\)라고 합니다\\.","(㉡)입니다.",1],["solution","선분을","선분의 이름은",0],["solution","(㉡)(이)라고 합니다.","(㉡)입니다.",0]],"jc4933db0ac2aaf95":[["question","● ● ○이(가) 반복되는 규칙으로","● ● ○ 순서를 반복하여",0]],"jd3753175c10b9e5c":[["question","● ○이(가) 반복되는 규칙으로","● ○ 순서를 반복하여",0]],"i2204001":[["question","긴바늘이 □을\\(를\\) 가리키면 (\\d+)분을 나타냅니다\\.","긴바늘이 가리키는 숫자는 □입니다. 이 시계는 $1분을 나타냅니다.",1]],"i2204027":[["question","를 □(이)라고 합니다.","는 □에 해당합니다.",0]],"ja5d91b8a0ed864ca":[["choices","\\s*\\(\\uC624\\uB2F5\\)","",1]],"jd1901faa208d9fd3":[["choices","\\s*\\(\\uC624\\uB2F5\\)","",1]],"jeb43ebcb8097bf33":[["choices","\\s*\\(\\uC624\\uB2F5\\)","",1]],"ja7f5e0c96a75f6f3":[["choices","\\s*\\(\\uC624\\uB2F5\\)","",1]],"j2b53dfd7ae6a9cf4":[["choices","\\s*\\(\\uC624\\uB2F5\\)","",1]],"j65c4a619c2094267":[["choices","\\s*\\(\\uC624\\uB2F5\\)","",1]]};
function applyEdits(r,id){const L=EDITS[id];if(!L||r.edited)return r;r.edited=1;for(const [f,a,b,x] of L){const g=t=>typeof t!=='string'?t:x?t.replace(new RegExp(a,'g'),b):t.split(a).join(b);if(f==='choices'){if(r.choices)r.choices=r.choices.map(g);}else r[f]=g(r[f]);}return r;}
for(const u of UNITS)u.types=u.types.filter(t=>!HIDE2.has(t.id));
const BOOK=[];for(const u of UNITS.filter(has)){const k=u.id.slice(0,5);let g=BOOK.find(x=>x.id===k);if(!g)BOOK.push(g={id:k,grade:u.grade,sem:u.sem,big:u.big,title:u.big,types:[],figs:[],calls:[],subs:[]});g.subs.push(u);g.types.push(...u.types);for(const f of u.figs)if(!g.figs.includes(f))g.figs.push(f);for(const c of u.calls)if(!g.calls.includes(c))g.calls.push(c);}
// 옛 소단원 주소(31-01-02)는 그 대단원으로
const unitById=id=>id?BOOK.find(g=>g.id===id.slice(0,5)):undefined;
const TYPE=new Map();for(const u of BOOK)for(const t of u.types)TYPE.set(t.id,{t,u});
const first=(g,s)=>BOOK.find(u=>u.grade===g&&u.sem===s)||BOOK.find(u=>u.grade===g);
function paintPick(){btns($('grades'),[1,2,3,4,5,6].map(g=>({v:g,label:'초'+g,off:!UNITS.some(u=>has(u)&&u.grade===g)})),g=>g===U.grade,g=>setUnit(first(g,U.sem).id));
 btns($('sems'),[1,2].map(s=>({v:s,label:s+'학기',off:!UNITS.some(u=>has(u)&&u.grade===U.grade&&u.sem===s)})),s=>s===U.sem,s=>setUnit(first(U.grade,s).id));
 btns($('units'),BOOK.filter(g=>g.grade===U.grade&&g.sem===U.sem).map(g=>({v:g.id,label:g.big})),id=>id===U.id,id=>setUnit(id));
 btns($('levels'),[1,2,3,4].map(l=>({v:l,label:l+'단계',off:!U.types.some(t=>t.lv===l)})),l=>LV.has(l),l=>{if(LV.has(l)){if(LV.size>1)LV.delete(l);else return;}else LV.add(l);paintPick();single();});}
// 고른 단원만으로 바로 보기(담아 만든 문제지에서 나옴). 그사이 다른 것을 고르면 앞 것은 버린다
let ticket=0;
const later=f=>requestAnimationFrame(()=>setTimeout(f,0));
function single(cb){const t=++ticket,u=U;MIX=null;later(()=>loadUnit(u,()=>{if(t!==ticket)return;generate();if(cb)cb();}));}
function setUnit(id,want,cb){U=unitById(id);const have=[...new Set(U.types.map(t=>t.lv))];LV=new Set((want||[]).filter(l=>have.includes(l)));if(!LV.size)LV=new Set(have);items=[];paintPick();single(cb);}
// 담아 만든 문제지를 보는 중의 문제 수는 담기에만 쓴다
$('n').onchange=()=>{if(!MIX)single();};$('again').onclick=()=>later(generate);
// ---- 담기 (basket.js, 초·중·고 공통 규격)
function checkEntry(e){const u=e&&unitById(String(e.u||''));if(!u||u.id!==e.u)return null;const lv=[...new Set(String(e.lv||''))].sort().filter(l=>u.types.some(t=>t.lv===+l)).join(''),n=Math.floor(+e.n);return lv&&n>=1?{u:u.id,lv,n:Math.min(n,100)}:null;}
const BK=BasketUI.init({key:'ggdBasket.elem',max:100,check:checkEntry,label:e=>unitLabel(unitById(e.u))+' · '+[...e.lv].join('·')+'단계 · '+e.n+'문항',makeText:'문제지 만들기',
 onLayout:()=>fit(),onRemove:out=>dropEntries(out),make:list=>{const t=++ticket;document.body.dataset.screen='sheet';loadMany(list.map(e=>unitById(e.u)),()=>{if(t!==ticket)return;const now=BK.list();list=list.filter(e=>now.some(x=>x.u===e.u&&x.lv===e.lv));if(!list.length)return closeMix();MIX=list;showAns=false;$('ans').textContent='정답지';generate();$('view').scrollTop=0;document.querySelector('main').scrollTop=0;fit();});}});
// 담은 줄을 빼면 만들어 둔 시험지에서도 바로 뺀다(남는 문제의 숫자는 그대로)
function dropEntries(out){if(!MIX)return;const dead=e=>out.some(x=>x.u===e.u&&x.lv===e.lv),map=new Map(),left=[];MIX.forEach((e,s)=>{if(!dead(e)){map.set(s,left.length);left.push(e);}});if(left.length===MIX.length)return;
 if(!left.length)return closeMix();
 items=items.filter(r=>map.has(r.seg));for(const r of items)r.seg=map.get(r.seg);MIX=left;asked=left.reduce((a,e)=>a+e.n,0);const a=showAns;showAns=false;render(true);render();if(a){showAns=true;render();}fit();}
function closeMix(){MIX=null;items=[];showAns=false;$('ans').textContent='정답지';document.body.dataset.screen='pick';$('pages').innerHTML='';single(fit);}
$('add').onclick=()=>$('go').click();
const nth=i=>document.querySelectorAll('#pages .q')[i];
$('ans').onclick=()=>{const top=$('tools').getBoundingClientRect().bottom,Q=[...document.querySelectorAll('#pages .q')],sc=[$('view'),document.querySelector('main')].find(e=>e.scrollTop>0);
 const at=sc?Q.findIndex(c=>c.getBoundingClientRect().top>=top-4):-1,y=at<0?0:Q[at].getBoundingClientRect().top;
 showAns=!showAns;$('ans').textContent=showAns?'문제지':'정답지';render();if(at>=0)sc.scrollTop+=nth(at).getBoundingClientRect().top-y;};
$('print').onclick=()=>window.print();$('go').onclick=()=>{document.body.dataset.screen='sheet';fit();};$('back').onclick=()=>{document.body.dataset.screen='pick';};
$('gk').onchange=()=>{document.body.classList.toggle('bw',$('gk').value==='bw');if(U&&items.length)keep();};
function replace(i){const cur=items[i],u=cur.u?unitById(cur.u):U,here=new Set(items.map(r=>r.t));
 const same=u.types.filter(t=>t.lv===cur.lv),cand=[...shuffle(same.filter(t=>!here.has(t.id))),...shuffle(same.filter(t=>here.has(t.id)&&t.id!==cur.t)),...same.filter(t=>t.id===cur.t)],used=new Set(items.map(key));
 const mine=t=>{const r=draw(t,used);if(r&&MIX){r.seg=cur.seg;r.u=cur.u;}return r;};
 // 계산 묶음 안의 문항은 같은 지시의 문항으로 바꿔 묶음이 깨지지 않게
 if(calc(cur))for(const t of [u.types.find(t=>t.id===cur.t),...shuffle(same)]){const r=mine(t);if(r&&group(r)===group(cur)){items[i]=r;return render();}}
  // 아니면 단 폭 문항으로
 for(const t of cand){const r=mine(t);if(!r)continue;r.L.cols=1;r.solo=cur.solo||!(cur.L.cols===1&&group(r)===group(cur));items[i]=r;render();return;}}
$('pages').onclick=e=>{const b=e.target.closest('.re');if(b)replace(+b.dataset.i);};
addEventListener('resize',fit);addEventListener('beforeprint',()=>$('pages').style.zoom=1);addEventListener('afterprint',fit);
// 주소 뒤 #u=단원id&lv=1,2&ans=1&gk=bw&n=&seed=&again=&re=번호 (확인용)
function start(){if(H0.get('ans')){showAns=true;$('ans').textContent='문제지';}if(H0.get('gk')){$('gk').value=H0.get('gk');$('gk').onchange();}if(H0.get('n'))$('n').value=H0.get('n');
 const u=unitById(H0.get('u'))||BOOK[0],done=()=>{document.body.dataset.ready=1;};
 if(u&&H0.get('p')){U=u;const have=[...new Set(u.types.map(t=>t.lv))],want=(H0.get('lv')||'').split(',').map(Number).filter(l=>have.includes(l));LV=new Set(want.length?want:have);paintPick();
  const t=++ticket;loadMany([u,...unitsOf(H0)],()=>{if(t!==ticket)return;if(!restore(location.hash))generate();if(innerWidth<=760){document.body.dataset.screen='sheet';fit();}done();});return;}
 setUnit(u.id,(H0.get('lv')||'').split(',').map(Number),()=>{for(let k=+H0.get('again')||0;k>0;k--)generate();if(H0.get('re'))replace(+H0.get('re')-1);
  document.body.dataset.types=items.map(r=>r.t+':'+r.L.kind+r.L.cols).join(' ');const m=H0.get('selftest');if(m==='sheet')sheettest();else if(m==='mix')mixtest(+H0.get('cnt')||60);else if(m)selftest(m);if(H0.get('gallery'))gallery(+H0.get('gallery'),+H0.get('from')||0,+H0.get('cnt')||48);done();});}
// 담기 조합 검사: 여러 학년·단원·단계를 담아 만든 문제지의 문제·정답·바꾸기, 주소 왕복
function mixtest(cnt){const out=[];let i=0,seed=99;const rnd=n=>{seed=(Math.imul(seed,1103515245)+12345)>>>0;return (seed>>>16)%n;};
 const snap=()=>JSON.stringify([items.map(r=>[r.t,r.s,r.question,r.figure||0,r.choices||0,r.answer,r.seg]),[...document.querySelectorAll('#pages .page')].map(p=>p.textContent),$('pages').querySelectorAll('svg').length]);
 const step=()=>{if(i>=cnt){const p=document.createElement('pre');p.id='st';p.textContent=JSON.stringify(out);document.body.appendChild(p);return;}
  const c=i++,rows=[],k=1+rnd(6),g=1+rnd(6);
  for(let j=0;j<k;j++){const L=c%2?BOOK.filter(u=>u.grade===g):BOOK,u=L[rnd(L.length)],have=[...new Set(u.types.map(t=>t.lv))].sort(),lv=have.filter(()=>rnd(2));rows.push({u:u.id,lv:(lv.length?lv:have).join(''),n:[1,4,8,12,16,20][rnd(k>4?4:6)]});}
  BK.clear();for(const r of rows)BK.add(r);const list=BK.list(),o={c,k:list.length,units:new Set(list.map(e=>e.u)).size,n:BK.total()};
  loadMany(list.map(e=>unitById(e.u)),()=>{try{window.__err=0;counter=(c+1)*7919;MIX=list;items=[];showAns=false;generate();
   const look=a=>{const d=document.body.dataset,p=checkPages();if(+d.err||+d.wide||+d.over||p)o.bad=(o.bad||'')+a+':e'+d.err+'w'+d.wide+'o'+d.over+p+' '+(d.cut||'');delete d.cut;if(items.some((r,j)=>j&&r.seg<items[j-1].seg))o.bad=(o.bad||'')+a+':순서 ';
    if(items.some(r=>{const e=MIX[r.seg];return !e||e.u!==r.u||!e.lv.includes(String(r.lv))||TYPE.get(r.t).u.id!==r.u;}))o.bad=(o.bad||'')+a+':단원 ';};
   look('Q');o.got=items.length;o.dup=items.length-new Set(items.map(key)).size;o.title=document.querySelector('#pages h1').textContent;
   const Q=snap(),h=hashStr();showAns=true;render();look('A');showAns=false;render();if(snap()!==Q)o.bad=(o.bad||'')+'전환 ';
   items=[];MIX=null;if(!restore('#'+h)||snap()!==Q||hashStr()!==h)o.bad=(o.bad||'')+'복원 ';
   const j=rnd(items.length),was=key(items[j]),seg=items[j].seg;replace(j);replace(0);look('R');if(items.length!==o.got)o.bad=(o.bad||'')+'R수 ';const R=snap(),h2=hashStr();items=[];restore('#'+h2);if(snap()!==R)o.bad=(o.bad||'')+'R복원 ';
   generate();look('G');if(items.length!==o.got)o.bad=(o.bad||'')+'G수'+items.length+' ';o.len=h.length;}catch(e){o.bad='throw '+e.stack;}out.push(o);step();});};step();}
// 눈 확인용: 한 학년의 유형을 하나씩 이어서 문제지 꼴로
function gallery(g,from,cnt){const only=H0.get('only'),G=BOOK.filter(u=>u.grade===g||g===9),T=G.flatMap(u=>u.types.map(t=>({t,u}))).filter(x=>{if(!only)return true;if(only==='new')return x.t.nw;if(only==='wb')return x.t.wb;if(only==='vert'){const f=REG[x.t.id]&&REG[x.t.id].make(x.t.id,5).figure;return !!f&&VERT.test(f.tool||'');}return only.split(',').includes(x.t.id);}).slice(from,from+cnt);let n=0;
 loadMany([...new Set(T.map(x=>x.u))],()=>{U=G[0];LV=new Set([1,2,3,4]);items=T.map(x=>{const s=(+H0.get('seed')||5)+n++,r=REG[x.t.id].make(x.t.id,s);r.s=s;return prepare(r,x.t);});render();$('pages').style.cssText='flex-direction:row;flex-wrap:wrap;align-items:flex-start;zoom:1';document.querySelectorAll('#pages .q').forEach((q,i)=>{const s=document.createElement('i');s.textContent=items[i].t;s.style.cssText='position:absolute;right:26px;bottom:0;font:10px monospace;color:#c0c';q.appendChild(s);});document.body.classList.add('gal');});}
// 문제지 검사: 단원마다 문제 수·seed 를 바꿔 만든 문제지의 넘침·번호·새 꼴 비율·쪽 채움
function sheettest(){const out=[],g=+H0.get('grade')||0,L=BOOK.filter(u=>!g||u.grade===g);let i=0,run=0;
 const step=()=>{if(i>=L.length){const p=document.createElement('pre');p.id='st';p.textContent=JSON.stringify(out);document.body.appendChild(p);return;}
  const u=L[i++];loadUnit(u,()=>{U=u;MIX=null;const have=[1,2,3,4].filter(l=>u.types.some(t=>t.lv===l));
   for(let mask=1;mask<1<<have.length;mask++){const lv=have.filter((l,k)=>mask>>k&1),n=[16,30,8,40,20,12][run%6],s=++run;counter=s*7919;LV=new Set(lv);items=[];$('n').value=n;MIX=null;showAns=false;const o={u:u.id,lv:lv.join(''),n,s};
    try{window.__err=0;generate();for(const a of ['Q','A','R']){if(a==='R'){showAns=false;render();replace(rand(items.length));replace(0);}else if(a==='A'){showAns=true;render();}
      const d=document.body.dataset,c=checkPages();if(+d.err||+d.wide||+d.over||c)o.bad=(o.bad||'')+a+':e'+d.err+'w'+d.wide+'o'+d.over+c+' ';
      if(a==='Q'){o.got=items.length;o.fill=d.fill;o.k=+d.mink;o.dup=items.length-new Set(items.map(key)).size;}o.gap=window.__gap;}}catch(e){o.bad='throw '+e.message;}out.push(o);}step();});};step();}
// 번호 순서(쪽 -> 왼쪽 단 -> 오른쪽 단, 위 -> 아래), 단 밖으로 잘림, 문항끼리·문항 속 덩이끼리 겹침
function checkPages(){const q=[...document.querySelectorAll('#pages .q')],PG=[...document.querySelectorAll('#pages .page')];let num=0,cut=0,lap=0,prev=null;
 if(q.length!==items.length)num++;
 const at=q.map((c,k)=>{const col=c.closest('.col'),pg=c.closest('.page'),r=c.getBoundingClientRect(),b=col.getBoundingClientRect();if(+c.querySelector('.no').textContent!==k+1)num++;
  const inner=[r,...[...c.querySelectorAll('.stem,.expr,.box,.fig svg,.ch>div,.sol,.a')].map(e=>e.getBoundingClientRect())];if(inner.some(x=>x.left<b.left-2.5||x.right>b.right+1.5||x.bottom>b.bottom+1.5||x.top<b.top-1.5)){cut++;document.body.dataset.cut=items[k].t+'.'+items[k].s.toString(36)+' '+inner.map(x=>[Math.round(b.left-x.left),Math.round(x.right-b.right),Math.round(x.bottom-b.bottom),Math.round(b.top-x.top)].join('/')).filter((v,i)=>{const x=inner[i];return x.left<b.left-2.5||x.right>b.right+1.5||x.bottom>b.bottom+1.5||x.top<b.top-1.5}).join(';');}
  const now=[PG.indexOf(pg),[...pg.querySelectorAll('.col')].indexOf(col),r.top,r.left];
  if(prev){const d=now[0]-prev[0]||now[1]-prev[1]||(Math.abs(now[2]-prev[2])>2?now[2]-prev[2]:now[3]-prev[3]);if(d<=0)num++;}prev=now;return {col,r,c};});
 for(let a=0;a<at.length;a++){for(let b=a+1;b<at.length&&at[b].col===at[a].col;b++){const A=at[a].r,B=at[b].r;if(Math.min(A.right,B.right)-Math.max(A.left,B.left)>1&&Math.min(A.bottom,B.bottom)-Math.max(A.top,B.top)>1)lap++;}
  const E=[...at[a].c.querySelectorAll('.stem,.expr,.box,.fig,.ch,.ans')].map(e=>e.getBoundingClientRect());for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(Math.min(E[i].bottom,E[j].bottom)-Math.max(E[i].top,E[j].top)>2&&Math.min(E[i].right,E[j].right)-Math.max(E[i].left,E[j].left)>2)lap++;}
 // 문항 줄 사이 최소 여백(44px)
 for(const col of document.querySelectorAll('#pages .col')){const B=[...col.children];for(let i=1;i<B.length;i++){const g=(B[i].firstElementChild.getBoundingClientRect().top-B[i-1].lastElementChild.getBoundingClientRect().bottom)/(+$('pages').style.zoom||1);window.__gap=Math.min(window.__gap??999,Math.round(g));if(g<40)lap++;}}
 return num||cut||lap?'/번호'+num+'잘림'+cut+'겹침'+lap:'';}
// 전 유형 검사: 유형마다 seed 3개를 문제·정답 두 가지로 그려 그림 오류·넘침·글자 크기를 모은다
function selftest(only){const out=[];const all=UNITS.filter(u=>has(u)&&(only==='all'||(only==='wb'?u.types.some(t=>t.wb):String(u.grade)===only)));let i=0;
 const step=()=>{if(i>=all.length){const p=document.createElement('pre');p.id='st';p.textContent=JSON.stringify(out);document.body.appendChild(p);return;}
  const u=all[i++];loadUnit(u,()=>{U=u;MIX=null;asked=1;for(const t of u.types.filter(t=>only!=='wb'||t.wb)){LV=new Set([t.lv]);for(const s of [11,222,3333]){const o={id:t.id,s};try{window.__err=0;showAns=false;const r=prepare(REG[t.id].make(t.id,s),t);o.kind=r.L.kind+r.L.cols;
     for(const a of [false,true]){r.s=s;showAns=a;items=[r];render();const d=document.body.dataset;if(+d.err||+d.wide||+d.over||(r.figure&&r.L.kind!=='h'&&!document.querySelector('#pages .fig svg')))o.bad=(o.bad||'')+(a?'A':'Q')+':e'+d.err+'w'+d.wide+'o'+d.over+' ';
      if(!a){o.k=+d.mink;const sv=document.querySelector('#pages .fig svg');if(sv){const T=[...sv.querySelectorAll('text')].filter(x=>x.textContent.trim()&&x.textContent.trim()!=='□');const sc=sv.getBoundingClientRect().width/sv.viewBox.baseVal.width;const v=T.map(x=>parseFloat(getComputedStyle(x).fontSize)*sc).sort((a,b)=>a-b);const R=T.filter(x=>x.dataset.aux!=='deco').map(x=>[parseFloat(getComputedStyle(x).fontSize)*sc/FS,x.dataset.aux]);const out=R.filter(([r,a])=>a?r<.845||r>1.05:r<.945||r>1.055);if(out.length){o.lo=+Math.min(...out.map(x=>x[0])).toFixed(2);o.hi=+Math.max(...out.map(x=>x[0])).toFixed(2);o.why=sv.closest('.fig').dataset.small||'?';o.tool=sv.closest('.fig').dataset.tool;}
     if(v.length){o.px=Math.round(v[v.length>>1]*10)/10;o.min=Math.round(v[0]*10)/10;o.w=Math.round(sc*sv.viewBox.baseVal.width);}
        // 글자끼리 겹침(두 글자 상자가 절반 넘게 겹치면 표시)
        const B=T.map(x=>x.getBoundingClientRect());let ov=0;for(let p=0;p<B.length;p++)for(let q=p+1;q<B.length;q++){const A=B[p],C=B[q],w=Math.min(A.right,C.right)-Math.max(A.left,C.left),h=Math.min(A.bottom,C.bottom)-Math.max(A.top,C.top);if(w>0&&h>0&&w*h>.25*Math.min(A.width*A.height,C.width*C.height))ov++;}if(ov)o.ov=ov;}}}}catch(e){o.bad='throw '+e.message;}out.push(o);}}step();});};step();}
// 글꼴을 다 받을 때까지 기다리되, 늦거나 멈추면 6초 뒤에는 먼저 화면을 그린다(빈 화면 방지). 한 번만 실행.
const onceFonts=(p,fn,ms)=>{let d=false;const g=()=>{if(!d){d=true;fn();}};p.then(g,g);setTimeout(g,ms);};
onceFonts(Promise.all([['400 16px GGDk','1'],['700 16px GGDk','1'],['400 16px GGDx','−']].map(f=>document.fonts.load(...f))),start,6000);

// ---- 문제마다 담기·해설보기 (pick.js)
PickUI.init({key:'ggdPick.elem',max:100,
 info:t=>{const m=TYPE.get(t);return m?{g:'e'+m.u.grade,gl:'초등 '+m.u.grade+'학년',label:'초'+m.u.grade+'-'+m.u.sem+' '+m.u.big}:null;},
 find:(t,s)=>{const m=TYPE.get(t);if(!m||!REG[t])return null;const n=parseInt(s,36)>>>0,r=REG[t].make(t,n);r.s=n;prepare(r,m.t);return r;},
 ans:r=>ansHtml(r),
 href:(list,ids)=>'#'+new URLSearchParams({u:TYPE.get(list[0].t).u.id,p:ids.join('_')}).toString()});
