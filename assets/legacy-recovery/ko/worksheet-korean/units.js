(function(){
const mixedParticle=n=>[2,4,5,9].includes(Math.abs(Number(n))%10)?'와':'과',mixedText=s=>String(s).replace(/(-?\d+) +(\d+\/\d+)/g,(_,w,f)=>w+mixedParticle(w)+' '+f);
const C=KoCatalog,M=KoMath,$=s=>document.querySelector(s),E=s=>mixedText(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const rawGenerate=M.generate;
function finalizedQuestion(q){const out={...q},fix=globalThis.KoreanJosa&&globalThis.KoreanJosa.fix||((x)=>x);for(const key of ['prompt','visual','task','answer','reason','work','explanation'])if(typeof out[key]==='string')out[key]=fix(out[key]);return out}
function questionKey(q){const visual=String(q.visual||'').replace(/<span class="picture-badge"[^>]*>[\s\S]*?<\/span>/g,'').replace(/(<img\b[^>]*?)\s+(?:src|alt|data-art-id)="[^"]*"/gi,'$1').replace(/\s+/g,' ').trim();return JSON.stringify([q.prompt||'',visual,q.task||'',q.answer||'',q.reason||'',q.work||'',q.explanation||'',q.choices||''])}
M.generate=function(id,p,seed,n=8){const first=rawGenerate(id,p,seed,n);if(!Array.isArray(first))return first;const output=first.map(s=>({...s,questions:[]})),targets=first.map(s=>(s.questions||[]).length),seen=new Set();let idle=0;for(let attempt=0;attempt<64&&output.some((s,i)=>s.questions.length<targets[i]);attempt++){const candidates=attempt===0?first:rawGenerate(id,p,(Number(seed)+attempt*104729)>>>0,n);let added=0;candidates.forEach((section,i)=>{if(!output[i]||output[i].questions.length>=targets[i])return;for(const original of section.questions||[]){if(output[i].questions.length>=targets[i])break;const q=finalizedQuestion(original),key=questionKey(q);if(seen.has(key))continue;seen.add(key);output[i].questions.push(q);added++}});if(added)idle=0;else idle++;if(idle>=8)break}return output};
const params=new URLSearchParams(window.WORKSHEET_ENTRY?.query||location.search);
const replay=new URLSearchParams(location.search).get('set');if(replay&&/^\d{1,10}$/.test(replay))params.set('set',replay);
let grade=Math.min(6,Math.max(1,+params.get('grade')||1)),semester=+params.get('semester')===2?2:1;
let unit=C.units.find(u=>u.id===params.get('unit'))||C.units.find(u=>u.grade===grade&&u.semester===semester),profile=Math.max(0,+params.get('sheet')||0),seed=+params.get('set')||Math.floor(Math.random()*1e8),answer=false,sections=[],counts=[],compact=false;
grade=unit.grade;semester=unit.semester;
function mascot(kind){
 const face='<circle cx="45" cy="37" r="2" fill="#294552"/><circle cx="59" cy="37" r="2" fill="#294552"/><path d="M48 44Q52 48 56 44" stroke="#294552" fill="none" stroke-width="1.5"/>';
 const forms={
 rabbit:'<path d="M36 30Q24 2 35 4Q43 5 45 27M54 26Q64 0 71 7Q74 14 65 32" fill="#fff" stroke="currentColor" stroke-width="2"/><ellipse cx="52" cy="40" rx="24" ry="19" fill="#fff" stroke="currentColor" stroke-width="2"/>'+face,
 squirrel:'<path d="M70 60Q104 51 89 21Q75 12 74 28Q94 36 68 47" fill="#e7b17c" stroke="currentColor" stroke-width="2"/><path d="M32 31L32 15L44 24L60 24L70 15V37" fill="#d39b65" stroke="currentColor" stroke-width="2"/><ellipse cx="52" cy="41" rx="23" ry="19" fill="#f9d2a2"/>'+face,
 whale:'<path d="M17 45Q14 19 44 21Q74 20 77 46L95 33L93 54Q58 81 29 60Z" fill="#8ac9df" stroke="currentColor" stroke-width="2"/><path d="M37 16Q31 0 23 7M37 16Q39 0 49 7" stroke="currentColor" fill="none" stroke-width="3"/>'+face,
 bear:'<circle cx="32" cy="23" r="11" fill="#dbb079"/><circle cx="72" cy="23" r="11" fill="#dbb079"/><ellipse cx="52" cy="40" rx="27" ry="23" fill="#efd3a4"/>'+face+'<path d="M13 63L21 45L29 63Z" fill="#75a89c"/>',
 rocket:'<path d="M36 51L28 68L45 61M62 51L75 68L57 61" fill="#9b8cc8"/><path d="M40 60L50 78L59 60" fill="#efbb56"/><path d="M35 59Q31 25 50 7Q73 28 64 59Z" fill="#d9d3f1" stroke="currentColor" stroke-width="2"/><circle cx="50" cy="33" r="10" fill="#c7e7ee" stroke="currentColor"/>',
 dinosaur:'<path d="M24 63Q11 51 12 41L30 52Q29 25 48 24L48 14Q70 7 81 29L78 39L61 39V64L53 70L42 64L35 70Z" fill="#9ace91" stroke="currentColor" stroke-width="2"/><circle cx="69" cy="24" r="2" fill="#294552"/><path d="M29 43L20 37L30 32L25 24L38 26" fill="#e9bc69"/><path d="M64 33h10" stroke="#294552"/>',
 robot:'<rect x="29" y="18" width="47" height="36" rx="8" fill="#d2e5f2" stroke="currentColor" stroke-width="2"/><path d="M52 18V8" stroke="currentColor" stroke-width="2"/><circle cx="52" cy="7" r="4" fill="#edbb63"/><rect x="34" y="55" width="38" height="16" rx="4" fill="#a6c8dc"/>'+face+'<path d="M22 35V47M82 35V47M43 72V78M63 72V78" stroke="currentColor" stroke-width="5"/>',
 submarine:'<rect x="13" y="29" width="73" height="31" rx="16" fill="#edcd7f" stroke="currentColor" stroke-width="2"/><path d="M48 29V16H63" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="36" cy="44" r="9" fill="#b8e0e3" stroke="currentColor"/><circle cx="64" cy="44" r="9" fill="#b8e0e3" stroke="currentColor"/><path d="M87 44L98 30V58Z" fill="#9bc9c9"/>',
 compass:'<path d="M9 20L34 13L62 22L94 12V64L65 72L36 64L9 73Z" fill="#f4dfb5" stroke="currentColor"/><circle cx="52" cy="43" r="24" fill="#fffaf0" stroke="currentColor" stroke-width="2"/><path d="M52 20L43 46L52 42L60 46Z" fill="#d57b65"/><path d="M52 65L43 46L52 42L60 46Z" fill="#79a3ae"/>',
 city:'<path d="M12 72V37H34V72M39 72V15H66V72M72 72V28H92V72" fill="#ccd6ec" stroke="currentColor" stroke-width="2"/><path d="M46 25h6m5 0h3m-14 11h6m5 0h3m-14 11h6m5 0h3M18 47h9M18 58h9M78 39h8M78 51h8" stroke="#edb850" stroke-width="4"/>',
 telescope:'<path d="M45 47L29 76M45 47L64 76M45 47V78" stroke="currentColor" stroke-width="3"/><path d="M19 34L72 12L82 33L30 54Z" fill="#aed9cc" stroke="currentColor" stroke-width="2"/><path d="M71 10L81 6L93 32L83 37Z" fill="#79b6a6"/>',
 satellite:'<path d="M39 29L62 43L53 61L31 47Z" fill="#d7d0e8" stroke="currentColor"/><path d="M11 13L35 27L24 45L1 31ZM67 46L93 61L81 79L57 65Z" fill="#8daccd" stroke="currentColor"/><path d="M37 24Q61 11 69 37Z" fill="#ece6f5" stroke="currentColor"/><path d="M57 27L72 12" stroke="currentColor" stroke-width="2"/><circle cx="73" cy="11" r="3" fill="#efbc5a"/>'
 };
 return '<svg class="mascot" viewBox="0 0 105 82" aria-hidden="true" style="color:var(--accent)">'+forms[kind]+'</svg>';
}
function theme(){return C.themes[(grade-1)*2+semester-1]}
function title(){if(window.WORKSHEET_ENTRY?.assessment)return "단원평가";return M.profiles(unit.id)[profile].name}
function mixedMarkup(html){return String(html).split(/(<[^>]*>)/g).map((s,i)=>i%2?s:mixedText(s)).join('')}
function qHTML(q,i){return '<div class="question" data-method="'+E(q.methodId||q.skill)+'" data-art="'+E(q.artId||'')+'"><span class="qnumber">'+i+'</span><div class="prompt">'+E(q.prompt)+'</div><div class="visual">'+GDAnswerBoxes(mixedMarkup(q.visual))+'</div><div class="task">'+GDAnswerBoxes(mixedMarkup(q.task))+'</div><div class="solution">'+E(q.answer)+'<span class="explanation">'+E(q.reason)+'</span></div></div>'}
function sheetHTML(isAnswer){
 let n=0;const t=theme();
 return '<article class="sheet '+(compact?'compact ':'')+(isAnswer?'answer-key':'')+'" data-sections="'+sections.length+'" data-grade="'+grade+'" style="--accent:'+t[2]+';--light:'+t[3]+'"><div class="sheet-top"><span class="worksheet-brand"><small>무료로, 간편하게, 새 문제를 끝없이! · </small><b>구구단닷컴</b> <small>· googoodan.com</small></span><span>'+grade+'학년 '+semester+'학기 · '+(isAnswer?'정답과 풀이':'나의 수학 기록')+'</span></div><div class="hero"><div><small>'+E(t[0])+'</small><h2>'+unit.number+'. '+E(unit.name)+'</h2><small>'+title()+' · '+E(t[1])+'</small></div>'+mascot(t[4])+'</div><div class="fields"><span>이름: __________________</span><span>날짜: ______________</span></div><div class="activities">'+sections.map((s,i)=>'<section class="activity"><h3><span>'+(i+1)+'</span>'+E(s.title)+'</h3><div class="question-grid">'+s.questions.slice(0,counts[i]).map(q=>qHTML(q,++n)).join('')+'</div></section>').join('')+'</div><footer class="sheet-footer"><b>무료로, 간편하게, 새 문제를 끝없이! · 구구단닷컴 · googoodan.com</b><span>'+unit.id+' / '+(profile+1)+' · '+seed+'</span></footer><div class="art-credit">그림: Twemoji © Twitter 및 기여자 · CC BY 4.0 · googoodan.com/ko/art-gallery.html</div></article>';
}
function fit(){
 const holder=document.createElement('div');holder.className='measure';document.body.append(holder);
 function fits(){holder.innerHTML=sheetHTML(true);const a=holder.querySelector('.activities'),f=holder.querySelector('.sheet-footer');return a.scrollHeight<=a.clientHeight+0.5&&Math.max(...[...a.children].map(e=>e.getBoundingClientRect().bottom))<=f.getBoundingClientRect().top-8}
 let best=null;
 for(const small of [false,true]){
  compact=small;counts=sections.map(s=>window.WORKSHEET_ENTRY?.assessment?Math.min(2,s.questions.length):1);if(!fits())continue;
  let changed=true;
  while(changed){changed=false;for(let i=0;i<counts.length;i++){if(counts[i]>=sections[i].questions.length)continue;counts[i]++;if(fits())changed=true;else counts[i]--;}}
  const total=counts.reduce((a,b)=>a+b,0);
  if(!best||total>best.total)best={total,compact,counts:[...counts]};
 }
 holder.remove();
 if(!best)throw Error('최소 문제 수로도 한 장을 초과합니다: '+unit.id+' / '+profile);
 counts=best.counts;compact=best.compact;
}

function scale(){const s=$('#sheet-view .sheet');if(!s)return;const ratio=Math.min(1,$('#sheet-view').clientWidth/s.offsetWidth);s.style.transform=ratio<1?'scale('+ratio+')':'';$('#sheet-view').style.height=s.offsetHeight*ratio+'px'}
function draw(){
 $('#sheet-view').innerHTML=sheetHTML(answer);$('#worksheet').setAttribute('aria-pressed',!answer);$('#answer').setAttribute('aria-pressed',answer);scale();
 $('#status').textContent=counts.reduce((a,b)=>a+b,0)+'문제 · '+sections.length+'가지 활동 · 문제지 1장 / 정답지 1장';
}
function render(){
 profile=Math.min(profile,M.profiles(unit.id).length-1);sections=window.WORKSHEET_ENTRY?.assessment?KoAssessmentBase.generate(unit.id,0,seed,4,unit.skills.map((skill,i)=>({skill,mode:i%2}))):M.generate(unit.id,profile,seed,8);if(window.WORKSHEET_ENTRY?.assessment){const qk=q=>{if(!q)return'';const v=['prompt','visual','question','text'].map(k=>q[k]==null?'':String(q[k]).replace(/\s*알맞은 답을 고르세요\.?\s*$/,'')).join('|');if(/전개도에서 색칠하지 않은 면/.test(v))return '전개도 색칠하지 않은 면';if(/시간에 따른 기온의 변화를 나타내기에/.test(v))return '기온 그래프';const box=v.match(/직육면체의 (면|꼭짓점|모서리)[은는] 몇 개/);if(box)return '직육면체 '+box[1]+(/친구의 답/.test(JSON.stringify(q))?' 확인':'');if(/비율은 몇 %/.test(v))return v.split('|')[0]+'='+q.answer;return v.replace(/\|/g,'')?v:JSON.stringify(q);},seen=new Set(),specs=unit.skills.map((skill,i)=>({skill,mode:i%2}));const alt=(sp,s2)=>{try{return KoAssessmentBase.generate(unit.id,0,s2,4,[sp])[0].questions||[];}catch(e){return[];}};const keep=new Set();for(let i=sections.length-1;i>=0;i--)for(const q of sections[i].questions){const k=qk(q);if(!seen.has(k)){seen.add(k);keep.add(q);}}sections.forEach((sec,i)=>{sec.questions=sec.questions.map(q=>{if(keep.has(q))return q;for(let t=1;t<=24;t++){const sp=t%2?specs[i]:{skill:specs[i].skill,mode:1-specs[i].mode};for(const a of alt(sp,seed+t*7919))if(a&&!seen.has(qk(a))){seen.add(qk(a));return a;}}for(let t=1;t<=specs.length*3;t++){const sp=specs[(i+t)%specs.length];for(const a of alt(sp,seed+t*104729))if(a&&!seen.has(qk(a))){seen.add(qk(a));return a;}}for(let t=0;t<12;t++)for(let p=0;p<M.profiles(unit.id).length;p++){let list=[];try{list=M.generate(unit.id,p,(seed+t*15485863)>>>0,8).flatMap(x=>x.questions||[]);}catch(e){}for(const a of list)if(a&&!seen.has(qk(a))){seen.add(qk(a));return a;}}return null;}).filter(Boolean);});}if(window.WORKSHEET_ENTRY?.assessment){const all=sections;sections=[];for(let i=0;i<all.length;i+=2){sections.push({title:'종합 점검 '+(i/2+1),questions:Array.from({length:4},(_,j)=>all.slice(i,i+2).map(x=>x.questions[j])).flat().filter(Boolean)});}sections=sections.filter(x=>x.questions.length);}fit();draw();
 const t=theme();document.body.style.setProperty('--accent',t[2]);document.body.style.setProperty('--light',t[3]);
 $('#theme-scene').innerHTML=KoThemeScene(t[4],mascot);$('#theme-scene').setAttribute('aria-label',t[0]+' 테마 그림');$('#theme-name').textContent=t[0];$('#theme-motto').textContent=t[1];
 $('#coverage').textContent=sections.map(s=>s.title).join(' · ');
 document.title=window.WORKSHEET_ENTRY?.title||(grade+'학년 '+semester+'학기 '+unit.name+' '+title()+' | 구구단닷컴');
const canonical=document.querySelector('link[rel=canonical]');if(canonical)canonical.href=window.WORKSHEET_ENTRY?.assessment?'https://googoodan.com'+location.pathname:'https://googoodan.com'+'/ko/print/unit-'+unit.id+'-'+profile+'.html'; history.replaceState(null,'',window.WORKSHEET_ENTRY?location.pathname:('?grade='+grade+'&semester='+semester+'&unit='+unit.id+'&sheet='+profile+'&set='+seed));
 renderProfileMenu();

}

let browseUnit=unit,browseGrade=grade,browseSemester=semester;
function goProfile(p){if(browseUnit.id===unit.id&&p===profile)return;WorksheetNavigation.go('/ko/print/unit-'+browseUnit.id+'-'+p+'.html');}
function renderProfileMenu(){const active=browseUnit.id===unit.id;$('#profile-dots').innerHTML=M.profiles(browseUnit.id).map((item,i)=>'<button class="unit-type-choice" data-p="'+i+'" aria-pressed="'+(active&&i===profile)+'"><strong>'+E(item.name)+'</strong>'+(item.goal?'<small>'+E(item.goal)+'</small>':'')+'</button>').join('');$('#profile-dots').querySelectorAll('button').forEach(b=>b.onclick=()=>goProfile(+b.dataset.p));}
function menus(){
 $('#grades').innerHTML=[1,2,3,4,5,6].map(g=>'<button data-g="'+g+'" aria-pressed="'+(g===browseGrade)+'">'+g+'학년</button>').join('');
 $('#grades').querySelectorAll('button').forEach(b=>b.onclick=()=>{browseGrade=+b.dataset.g;browseUnit=C.units.find(u=>u.grade===browseGrade&&u.semester===browseSemester);menus();});
 $('#terms').innerHTML=[1,2].map(t=>'<button data-t="'+t+'" aria-pressed="'+(t===browseSemester)+'">'+t+'학기</button>').join('');
 $('#terms').querySelectorAll('button').forEach(b=>b.onclick=()=>{browseSemester=+b.dataset.t;browseUnit=C.units.find(u=>u.grade===browseGrade&&u.semester===browseSemester);menus();});
 $('#unit').innerHTML=C.units.filter(u=>u.grade===browseGrade&&u.semester===browseSemester).map(u=>'<option value="'+u.id+'">'+u.number+'. '+E(u.name)+'</option>').join('');$('#unit').value=browseUnit.id;renderProfileMenu();
}
$('#unit').onchange=()=>{browseUnit=C.units.find(u=>u.id===$('#unit').value);renderProfileMenu()};
$('#new').onclick=()=>{window.GDAnalytics?.track('worksheet_regenerate',{worksheet_id:unit.id+'-'+profile,edition:'ko'});M.excludeArt([...document.querySelectorAll('#sheet-view [data-art-id]')].map(x=>x.dataset.artId));seed=(seed+1+Math.floor(Math.random()*99999999))%100000000;render()};
// Preview follows the selected output; prepare() can still render both modes.
const printQuestions=$('#print-q'),printAnswers=$('#print-a');
function syncOutputPreview(){
 if(!window.GDPDFBusy)$('#print-bundle').replaceChildren();
 if(printQuestions.checked||printAnswers.checked)answer=printAnswers.checked;
 $('#print').disabled=!printQuestions.checked&&!printAnswers.checked;
 const pdf=$('#save-pdf');if(pdf)pdf.disabled=$('#print').disabled||!!window.GDPDFBusy;
 draw();
}
$('#worksheet').onclick=()=>{printQuestions.checked=true;printAnswers.checked=false;syncOutputPreview()};
$('#answer').onclick=()=>{printQuestions.checked=false;printAnswers.checked=true;syncOutputPreview()};
function prepare(){if(!$('#print-q').checked&&!$('#print-a').checked){$('#print-bundle').innerHTML='';$('#status').textContent='인쇄할 문제지 또는 정답지를 선택해 주세요.';return false}const originalSeed=seed,copies=Math.min(20,Math.max(1,Math.floor(Number(document.querySelector('#worksheet-copies')?.value)||1)));let pages='';try{for(let copy=0;copy<copies;copy++){seed=(originalSeed+copy)>>>0;render();pages+=($('#print-q').checked?sheetHTML(false):'')+($('#print-a').checked?sheetHTML(true):'');}}finally{seed=originalSeed;render();}$('#print-bundle').innerHTML=pages;return true}
printQuestions.onchange=syncOutputPreview;printAnswers.onchange=syncOutputPreview;
$('#print').onclick=async()=>{if(prepare()){await Promise.all([...document.querySelectorAll('#print-bundle img')].map(img=>img.decode().catch(()=>{})));window.print()}};window.GDPreparePDF=prepare;window.addEventListener('beforeprint',prepare);window.addEventListener('resize',scale);
window.GDWorksheetContext=()=>({grade,semester,unit:unit.id,sheet:profile,set:seed});
window.KoPreview={set:(id,p,s)=>{unit=C.units.find(u=>u.id===id);grade=unit.grade;semester=unit.semester;profile=p;seed=s;browseUnit=unit;browseGrade=grade;browseSemester=semester;menus();render()},prepare,inspect:()=>({unit:unit.id,profile,counts,sections}),sheetHTML};
menus();document.fonts.ready.then(()=>{render();syncOutputPreview()});
})();
