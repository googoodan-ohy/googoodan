(function(root){
const C=root.KoCatalog||(typeof require!=='undefined'?require('./catalog.js'):null);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),fmt=n=>String(Number(n.toFixed(6))),frac=(n,d)=>{const g=gcd(n,d);return d/g===1?String(n/g):n/g+'/'+(d/g)};
const E=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),F=(n,d)=>d===1?String(n):'<span class="kf"><span>'+n+'</span><span>'+d+'</span></span>';
const svg=(s,w=230,h=80)=>'<svg class="concept-art" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="문제 그림">'+s+'</svg>';
function particleSound(number,unit){
 const u=String(unit||'').trim().toLowerCase();
 if(/^(?:cm|mm|km|m|ml|l|\u339d|\u339c|\u33a1|\u33a5)$/.test(u))return{coda:false,rieul:false};
 if(/^(?:kg|g|\u338f)$/.test(u))return{coda:true,rieul:false};
 if(u==='%')return{coda:false,rieul:false};
 if(/[\uac00-\ud7a3]/.test(u)){
  const tail=(u.charCodeAt(u.length-1)-0xac00)%28;
  return{coda:tail!==0,rieul:tail===8};
 }
 let v=String(number).replace(/,/g,'').trim();
 const mixed=v.match(/^[-+]?\d+\s+(\d+)\s*\/\s*\d+$/),fraction=v.match(/^[-+]?(\d+)\s*\/\s*\d+$/);
 if(mixed)v=mixed[1];else if(fraction)v=fraction[1];
 if(v.includes('.')){const d=Number(v.slice(-1));return{coda:[0,1,3,6,7,8].includes(d),rieul:[1,7,8].includes(d)}}
 const n=Math.abs(Number(v));if(!Number.isFinite(n))return{coda:false,rieul:false};
 const digit=Math.floor(n)%10;if(digit!==0)return{coda:[1,3,6,7,8].includes(digit),rieul:[1,7,8].includes(digit)};
 if(n===0)return{coda:true,rieul:false};
 const zeros=(String(Math.floor(n)).match(/0+$/)||[''])[0].length;
 if(zeros>=12&&zeros<=15)return{coda:false,rieul:false};
 if(zeros>=16&&zeros<=19)return{coda:true,rieul:false};
 return{coda:true,rieul:false};
}
function fixParticles(value){
 const re=/(-?\d[\d,]*(?:\.\d+)?(?:\s+\d+\s*\/\s*\d+|\s*\/\s*\d+)?)(\s*(?:mL|ml|cm|mm|km|kg|g|L|m|%|\u339d|\u339c|\u33a1|\u33a5|\uAC1C\uC529|\uC81C\uACF1\uC13C\uD2F0\uBBF8\uD130|\uC81C\uACF1\uBBF8\uD130|\uBC00\uB9AC\uB9AC\uD130|\uC13C\uD2F0\uBBF8\uD130|\uD0A4\uB85C\uBBF8\uD130|\uD0A4\uB85C\uADF8\uB7A8|\uB9AC\uD130|\uADF8\uB7A8|\uBBF8\uD130|\uAC1C|\uBA85|\uB9C8\uB9AC|\uC7A5|\uB300|\uC790\uB8E8|\uBB36\uC74C|\uBAA8\uB460|\uAC00\uC871|\uACF3|\uCE78|\uBC30|\uC6D0|\uC2DC|\uBD84|\uCD08|\uC0B4|\uD3EC\uAE30|\uADF8\uB8E8|\uC870\uAC01|\uCABD|\uBC88|\uAC00\uC9C0|\uB2E8|\uD300|\uD1B5|\uBCD1|\uAD8C|\uC794|\uC904|\uC0AC\uB78C|\uBC88\uC9F8|\uCC28\uB840)?)(\uC744|\uB97C|\uC640|\uACFC|\uC774|\uAC00|\uC740|\uB294|\uC73C\uB85C|\uB85C)(?![\uAC00-\uD7A3])/g;
 return String(value).replace(re,(all,number,unit,particle)=>{
  const sound=particleSound(number,unit);let fixed=particle;
  if(particle==='\uC744'||particle==='\uB97C')fixed=sound.coda?'\uC744':'\uB97C';
  else if(particle==='\uC640'||particle==='\uACFC')fixed=sound.coda?'\uACFC':'\uC640';
  else if(particle==='\uC774'||particle==='\uAC00')fixed=sound.coda?'\uC774':'\uAC00';
  else if(particle==='\uC740'||particle==='\uB294')fixed=sound.coda?'\uC740':'\uB294';
  else if(particle==='\uC73C\uB85C'||particle==='\uB85C')fixed=sound.coda&&!sound.rieul?'\uC73C\uB85C':'\uB85C';
  return number+unit+fixed;
 });
}
const text=(x,y,t)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="12" fill="#304b5b">'+E(t)+'</text>';
const dots=n=>svg(Array.from({length:n},(_,i)=>'<circle cx="'+(16+(i%10)*20)+'" cy="'+(18+Math.floor(i/10)*23)+'" r="7" fill="#edb65c" stroke="#a86d2d"/>').join(''),220,Math.ceil(n/10)*23+10);
const additionDots=(a,b)=>svg('<rect x="8" y="3" width="96" height="48" rx="7" fill="#f1f8f6" stroke="#8fc6c1"/><rect x="116" y="3" width="96" height="48" rx="7" fill="#fff8ed" stroke="#d9ae6c"/>'+text(56,12,'첫째 묶음')+text(164,12,'둘째 묶음')+Array.from({length:a},(_,i)=>'<circle cx="'+(21+(i%4)*21)+'" cy="'+(25+Math.floor(i/4)*13)+'" r="5" fill="#8fc6c1" stroke="#527b83"/>').join('')+Array.from({length:b},(_,i)=>'<circle cx="'+(129+(i%4)*21)+'" cy="'+(25+Math.floor(i/4)*13)+'" r="5" fill="#e9b35d" stroke="#a86d2d"/>').join(''),220,56);
const bar=(n,d)=>svg(Array.from({length:d},(_,i)=>'<rect x="'+(10+i*200/d)+'" y="17" width="'+200/d+'" height="32" fill="'+(i<n?'#8fc6c1':'white')+'" stroke="#527b83"/>').join(''),220,65);
const poly=n=>svg('<polygon points="'+Array.from({length:n},(_,i)=>{const t=2*Math.PI*i/n-Math.PI/2;return (110+35*Math.cos(t))+','+(45+35*Math.sin(t))}).join(' ')+'" fill="#e8d9f3" stroke="#7d6197" stroke-width="2"/>',230,90);
const rect=(a,b)=>svg('<rect x="35" y="20" width="150" height="48" fill="#dcefea" stroke="#42756e" stroke-width="2"/>'+text(110,14,a)+text(208,48,b),245,85);
const cubeArt=()=>svg('<path d="M50 30L83 9H161V55L128 76H50Z M50 30H128L161 9 M128 30V76" fill="#dfebf6" stroke="#527999" stroke-width="2"/>',220,85);
const grid=(rows,cols)=>svg(Array.from({length:rows*cols},(_,i)=>'<rect x="'+(8+i%cols*18)+'" y="'+(8+Math.floor(i/cols)*18)+'" width="18" height="18" fill="#e4f2ef" stroke="#688d87"/>').join(''),Math.max(120,cols*18+16),rows*18+16);
const clock=(h,m)=>{const ha=(h%12+m/60)*Math.PI/6,ma=m*Math.PI/30;return svg('<circle cx="110" cy="47" r="39" fill="white" stroke="#6a8293"/>'+Array.from({length:12},(_,i)=>{const t=(i+1)*Math.PI/6;return text(110+31*Math.sin(t),51-31*Math.cos(t),i+1)}).join('')+'<path d="M110 47L'+(110+21*Math.sin(ha))+' '+(47-21*Math.cos(ha))+'M110 47L'+(110+30*Math.sin(ma))+' '+(47-30*Math.cos(ma))+'" stroke="#375d78" stroke-width="3"/>',220,95)};
function generate(unitId,profile,seed,perSection=6,customSpecs=null){
const u=C.units.find(x=>x.id===unitId);if(!u)throw Error('Unknown unit '+unitId);if(profile<0||profile>=12)throw Error('Profile');
let state=seed>>>0;const r=n=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state/4294967296*n)},pick=a=>a[r(a.length)],between=(a,b)=>a+r(b-a+1);
function make(skill,mode){
const [kind,param]=skill.split(':'),max=Number(param)||9;let a=between(2,9),b=between(2,9),c=between(2,6),prompt='',visual='',answer='',reason='',task='',open=false,check=null;
function finish(stem,art,result,explanation,options={}){
 if(typeof result==='number')result=Number(result.toFixed(6));prompt=stem;visual=art;answer=String(result);reason=explanation||'조건을 차례로 확인합니다.';task='<span class="kblank"></span>';
 const numeric=typeof result==='number',wrong=options.wrong??(numeric?result+1:'0');
 const choices=options.choices||(numeric?[result,Math.max(0,result-1),result+1]:[result,wrong]);const list=[...new Set(choices.map(String))];if(list.length>1){const shift=r(list.length);list.push(...list.splice(0,shift))}
 if(mode===1||options.showChoices){if(mode===1){prompt=stem.replace(/쓰세요\.|구하세요\.|나타내세요\./g,'고르세요.');if(!prompt.includes('고르세요'))prompt+=' 알맞은 답을 고르세요.';}task='<div class="kchoices">'+list.map(E).join(' / ')+'</div>';}
 if(mode===2){const correct=r(2)===0,claim=correct?String(result):String(wrong);task='<div class="kclaim">친구의 답: '+E(claim)+'</div>맞으면 ○, 틀리면 ×. 틀린 답은 고치세요.<div class="kshort-space"></div>';answer=correct?'○':'×, 바른 답: '+result;}
 if(mode===3)prompt=options.story||stem;
 if(mode===4){prompt=stem+' 방법도 설명하세요.';task+='<div class="kreason">이유: ____________________</div>';open=true}
}
function calc(x,y,op,opts={}){
 const result=op==='+'?x+y:op==='−'?x-y:op==='×'?x*y:x/y,value=fmt(result),expr=fmt(x)+' '+op+' '+fmt(y);
 finish('계산하세요.',opts.art||'',value,expr+' = '+value,{wrong:fmt(result+1),story:op==='+'?'구슬 '+fmt(x)+'개에 '+fmt(y)+'개를 더 넣었습니다. 모두 몇 개인가요?':op==='−'?'색종이 '+fmt(x)+'장 중 '+fmt(y)+'장을 썼습니다. 몇 장이 남았나요?':op==='×'?'한 묶음에 '+fmt(x)+'개씩 '+fmt(y)+'묶음입니다. 모두 몇 개인가요?':fmt(x)+'개를 '+fmt(y)+'명에게 똑같이 나누면 한 명이 몇 개를 받나요?'});
 if(mode===0||mode===4)task='<div class="kequation">'+expr+' = □</div>'+(mode===4?'<div class="kreason">풀이: __________________</div>':'');
 if(mode===1){prompt='빈칸에 알맞은 수를 쓰세요.';task='<div class="kequation">'+fmt(x)+' '+op+' □ = '+value+'</div>';answer=fmt(y);reason=expr+' = '+value+'이므로 □ = '+fmt(y)}
 if(mode===2)prompt=expr+'의 계산을 확인하세요.';
 check={kind:'calc',x,y,op,result,mode,expected:mode===1?fmt(y):value};
}
if(['add','sub','unknown','three'].includes(kind)){
 a=between(1,max-1);b=between(1,max-a);
 if(kind==='three'){c=between(1,Math.max(1,Math.floor(max/3)));a=between(1,c);b=between(1,c);finish('세 수의 합을 구하세요.','<div class="kequation">'+a+' + '+b+' + '+c+'</div>',a+b+c,a+' + '+b+' + '+c+' = '+(a+b+c),{story:'세 바구니에 사과가 '+a+'개, '+b+'개, '+c+'개 있습니다. 모두 몇 개인가요?'})}
 else calc(kind==='sub'?a+b:a,b,kind==='sub'?'−':'+',{art:u.grade===1&&mode===0?(kind==='sub'?dots(a+b):additionDots(a,b)):''});
}
else if(['mul','mul-two','unknown-mul','groups','array','groups-div','div','div-remainder','div-two','inverse'].includes(kind)){
 a=kind==='mul'?between(Math.max(2,Math.floor(max/10)),max):between(2,9);b=between(2,9);
 if(kind==='mul-two'){a=between(12,u.grade>=4?999:99);b=between(12,39)}
 if(kind==='div-two'){b=between(11,29);a=between(2,Math.floor(999/b))}
 if(kind==='div-remainder'){const rem=between(1,b-1),total=a*b+rem;finish(total+' ÷ '+b+'의 몫과 나머지는 무엇인가요?','',a+' 나머지 '+rem,b+' × '+a+' + '+rem+' = '+total,{wrong:(a+1)+' 나머지 '+rem,story:'공 '+total+'개를 '+b+'개씩 상자에 담습니다. 가득 찬 상자는 몇 개이고 몇 개가 남나요?'});check={kind:'remainder',total,divisor:b,quotient:a,remainder:rem}}
 else if(['div','groups-div','div-two','inverse'].includes(kind)){if(kind==='div'&&max>9)a=between(10,Math.min(99,Math.floor(999/b)));calc(a*b,b,'÷')}
 else {if(kind==='groups'||kind==='array')a=between(2,6);calc(a,b,'×',{art:['groups','array'].includes(kind)?grid(a,b):''})}
}
else if(['number','count','place','compare','bond','large-number','sequence'].includes(kind)){
 if(kind==='count'){a=between(1,max);finish('그림은 모두 몇 개인가요?',dots(a),a,'하나씩 세면 '+a+'개입니다.')}
 else if(kind==='bond'){a=between(2,max);b=between(1,a-1);finish(a+'을 '+b+'과 □로 가르세요.',max<=10?dots(a):'',a-b,b+' + '+(a-b)+' = '+a)}
 else if(kind==='compare'){a=between(1,max);b=between(1,max);const ans=a>b?'>':a<b?'<':'=';finish('□에 알맞은 기호를 쓰세요.','<div class="kequation">'+a+' □ '+b+'</div>',ans,'가장 높은 자리부터 비교합니다.',{choices:['>','<','='],wrong:ans==='>'?'<':'>'})}
 else if(kind==='sequence'){const step=max>99999?10000:max>999?100:max>100?10:1,start=between(1,Math.max(1,max-4*step));finish('빠진 수를 쓰세요.','<div class="kequation">'+[start,start+step,'□',start+3*step].join(' → ')+'</div>',start+2*step,step+'씩 커집니다.')}
 else if(kind==='large-number'){const un=pick(['만','억','조']),n=between(11,99);finish(un+'이 '+n+'개인 수를 쓰세요.','',n+un,n+' × 1'+un+' = '+n+un,{wrong:(n+1)+un})}
 else if(kind==='number'&&max===9){a=between(1,8);finish(a+'보다 1 큰 수를 쓰세요.',dots(a),a+1,a+' 다음 수는 '+(a+1)+'입니다.')}
 else {const digits=kind==='place'?max:String(max===100?99:max).length,n=between(10**(digits-1),Math.min(10**digits-1,kind==='number'?max:u.id==='1-1-5'?50:u.grade===1?99:99999999)),pos=r(digits),v=Math.floor(n/10**pos)%10,names=['일','십','백','천','만','십만','백만','천만'];finish(n+'에서 '+names[pos]+'의 자리 숫자는 무엇인가요?','',v,'오른쪽에서 '+(pos+1)+'번째 숫자입니다.')}
}
else if(['pattern','array-pattern','correspond','equal'].includes(kind)){
 if(kind==='pattern'){const symbols=['●','▲','■'],pat=r(2)?[0,1,2]:[0,0,1],at=between(4,8),ans=symbols[pat[at%pat.length]];finish('규칙을 보고 □를 채우세요.','<div class="kequation">'+Array.from({length:at},(_,i)=>symbols[pat[i%pat.length]]).join(' ')+' □</div>',ans,pat.map(i=>symbols[i]).join(' ')+'가 반복됩니다.',{choices:symbols,wrong:symbols.find(x=>x!==ans)})}
 else if(kind==='equal')finish('양쪽이 같도록 □를 채우세요.','<div class="kequation">'+a+' + '+b+' = '+(a-1)+' + □</div>',b+1,'한 수가 1 작아지면 다른 수는 1 커져야 합니다.');
 else {const k=u.grade===1?1:between(2,5),offset=0,vals=[1,2,3,4];visual='<table class="ktable"><tr><th>입력</th>'+vals.map(x=>'<td>'+x+'</td>').join('')+'</tr><tr><th>출력</th>'+vals.map(x=>'<td>'+(x===4?'□':x*k+offset)+'</td>').join('')+'</tr></table>';finish('규칙을 찾아 □를 채우세요.',visual,4*k+offset,'입력 × '+k+(offset?' + '+offset:'')+' = 출력입니다.')}
}
else if(kind==='solid-features'){
 const descriptions=['평평한 면으로만 둘러싸인 모양','평평하고 둥근 면 두 개와 굽은 옆면이 있는 모양','평평한 면 없이 모든 쪽이 둥근 모양'],order=[0,1,2],shift=r(3);order.push(...order.splice(0,shift));const target=r(3),names=['가','나','다'];
 const arts=[cubeArt(),svg('<path d="M72 18V65Q110 89 148 65V18" fill="#f1e3c7" stroke="#997f53"/><ellipse cx="110" cy="18" rx="38" ry="12" fill="#fff6df" stroke="#997f53"/>'),svg('<circle cx="110" cy="42" r="34" fill="#dcecf5" stroke="#66869a"/><path d="M76 42Q110 63 144 42" fill="none" stroke="#66869a"/><path d="M76 42Q110 21 144 42" fill="none" stroke="#66869a" stroke-dasharray="3 3"/>')];
 visual='<div style="display:flex">'+order.map((v,i)=>'<div style="width:33%">'+names[i]+arts[v].replace('문제 그림',descriptions[v])+'</div>').join('')+'</div>';finish(descriptions[target]+'을 찾아 기호를 쓰세요.',visual,names[order.indexOf(target)],descriptions[target]+'을 찾습니다.',{choices:names,wrong:names[(order.indexOf(target)+1)%3]});
}
else if(['flat-basic','flat-count','flat-build','solid-basic','solid-sort','sort','table'].includes(kind)){
 if(kind.startsWith('solid')){const names=u.grade===1?['상자 모양','둥근 기둥 모양','공 모양']:['직육면체','원기둥','구'],i=r(3),art=i===0?cubeArt():i===1?svg('<path d="M72 18V65Q110 89 148 65V18" fill="#f1e3c7" stroke="#997f53"/><ellipse cx="110" cy="18" rx="38" ry="12" fill="#fff6df" stroke="#997f53"/>'):svg('<circle cx="110" cy="42" r="34" fill="#dcecf5" stroke="#66869a"/><path d="M76 42Q110 63 144 42" fill="none" stroke="#66869a"/><path d="M76 42Q110 21 144 42" fill="none" stroke="#66869a" stroke-dasharray="3 3"/>');finish('그림과 같은 모양의 이름을 쓰세요.',art.replace('문제 그림',['평평한 면으로만 둘러싸인 입체','평평하고 둥근 위아래 면과 굽은 옆면이 있는 입체','평평한 면 없이 모든 쪽이 둥근 입체'][i]),names[i],'평평한 부분과 둥근 부분을 살펴봅니다.',{choices:names,wrong:names[(i+1)%3]})}
 else if(kind==='sort'||kind==='table'){const vals=[between(1,6),between(1,6),between(1,6)],which=r(3),labels=kind==='sort'?['●','▲','■']:['사과','배','귤'];visual=kind==='sort'?'<div class="ksymbols">'+vals.flatMap((n,i)=>Array(n).fill(labels[i])).join(' ')+'</div>':'<table class="ktable"><tr>'+labels.map(x=>'<th>'+x+'</th>').join('')+'</tr><tr>'+vals.map(x=>'<td>'+x+'</td>').join('')+'</tr></table>';finish(labels[which]+((labels[which].charCodeAt(labels[which].length-1)>=44032&&labels[which].charCodeAt(labels[which].length-1)<=55203&&(labels[which].charCodeAt(labels[which].length-1)-44032)%28!==0)?'\uC740':'\uB294')+' 모두 몇 개인가요?',visual,vals[which],'같은 기준으로 분류해 개수를 셉니다.')}
 else {const names=['삼각형','사각형','원'],i=r(3);let art=i<2?poly(i+3):svg('<circle cx="110" cy="43" r="33" fill="#f5e3b7" stroke="#9d855b"/>');art=art.replace('문제 그림',i===2?'곧은 변 없이 둥근 선으로 둘러싸인 도형':'곧은 변 '+(i+3)+'개로 둘러싸인 도형');if(kind==='flat-count')finish('곧은 변은 몇 개인가요?',art,i===2?0:i+3,i===2?'원은 곧은 변이 없어 0개입니다.':names[i]+'에는 곧은 변이 '+(i+3)+'개 있습니다.');else if(kind==='flat-build'){finish('삼각형 2개를 붙여 사각형을 그리세요.',grid(2,4),'삼각형 2개의 한 변을 붙인 사각형','사각형 안에 대각선 하나를 그으면 삼각형 2개입니다.',{wrong:'삼각형 1개'});if(mode!==1&&mode!==2){task='<div class="kdraw"></div>';open=true}}else finish('도형의 이름을 쓰세요.',art,names[i],'곧은 변과 굽은 선을 살펴봅니다.',{choices:names,wrong:names[(i+1)%3]})}
}
else if(['length-compare','area-compare','capacity-compare','weight-compare'].includes(kind)){
 a=between(3,8);b=between(1,a-1);const swap=r(2),vals=swap?[b,a]:[a,b],names=['가','나'],word=kind==='length-compare'?'길이':kind==='area-compare'?'넓이':kind==='capacity-compare'?'들이':'무게';
 visual=svg(vals.map((v,i)=>'<rect x="45" y="'+(12+i*35)+'" width="'+v*18+'" height="17" fill="'+(i?'#edd2ac':'#abd5cc')+'"/>'+text(20,25+i*35,names[i])).join('')+text(125,90,'막대가 길수록 '+word+'가 큽니다.'),250,102);
 finish(word+'가 더 큰 것을 고르세요.',visual,names[swap?1:0],word+'를 나타내는 막대를 비교합니다.',{choices:names,wrong:names[swap?0:1]});
}
else if(['clock','elapsed','calendar','time-seconds'].includes(kind)){
 if(kind==='clock'){a=between(1,12);b=param==='30'?r(2)*30:param==='5'?r(12)*5:r(60);finish('시각을 쓰세요.',clock(a,b),a+'시 '+b+'분','짧은바늘은 시, 긴바늘은 분입니다.',{wrong:a+'시 '+((b+5)%60)+'분'})}
 else if(kind==='calendar'){a=between(1,4);finish(a+'주일은 며칠인가요?','',a*7,'1주일은 7일입니다.')}
 else if(kind==='time-seconds'){a=between(1,4);b=between(1,59);finish(a+'분 '+b+'초는 몇 초인가요?','',a*60+b,a+' × 60 + '+b+'입니다.')}
 else {a=between(1,10);b=r(6)*10;const delta=between(1,6)*10,total=a*60+b+delta;finish(a+'시 '+b+'분에 시작하여 '+Math.floor(total/60)+'시 '+total%60+'분에 끝났습니다. 걸린 시간은 몇 분인가요?',clock(a,b),delta+'분','끝난 시각에서 시작한 시각을 빼면 '+delta+'분입니다. 60분은 1시간입니다.',{wrong:(delta+10)+'분'})}
}
else if(['ruler','measure','convert','measure-add'].includes(kind)){
 const units={mm:['cm','mm',10],m:['m','cm',100],km:['km','m',1000],L:['L','mL',1000],kg:['kg','g',1000],t:['t','kg',1000],cm:['cm','cm',1]},[big,small,factor]=units[param]||units.cm;
 if(kind==='ruler'){a=between(1,7);b=between(a+1,10);visual=svg('<path d="M15 55H215" stroke="#607b83"/>'+Array.from({length:11},(_,i)=>'<path d="M'+(15+i*20)+' 50V60" stroke="#607b83"/>'+text(15+i*20,75,i)).join('')+'<rect x="'+(15+a*20)+'" y="25" width="'+(b-a)*20+'" height="15" fill="#efc17c"/>'+text(200,15,'cm'),230,90);finish('막대의 길이는 몇 cm인가요?',visual,b-a,b+' − '+a+' = '+(b-a))}
 else if(kind==='measure'){const targets=[['연필의 길이','cm'],['지우개의 길이','cm'],['교과서의 길이','cm'],['책상 가로의 길이','cm'],['칠판 가로의 길이','m'],['교실의 길이','m'],['운동장의 길이','m'],['복도의 길이','m'],['교실 문의 높이','m'],['손톱의 너비','cm'],['종이의 너비','cm'],['색연필의 길이','cm']],target=pick(targets);finish(target[0]+'를 잴 때 알맞은 단위를 고르세요.','',target[1],'짧은 길이는 cm, 긴 길이는 m로 나타냅니다.',{choices:['cm','m'],wrong:target[1]==='cm'?'m':'cm',showChoices:true});}
 else {a=between(1,8);b=between(1,9)*(factor/10);const total=a*factor+b,extra=kind==='measure-add'?between(1,4)*(factor/10):0;finish(a+big+' '+b+small+(extra?'에 '+extra+small+'를 더하면':'는')+' 몇 '+small+'인가요?','',total+extra,'1'+big+' = '+factor+small+'입니다. '+a+' × '+factor+' + '+b+(extra?' + '+extra:'')+' = '+(total+extra))}
}
else if(['fraction-model','fraction-form','fraction-compare','decimal-model','decimal-compare','decimal-place','decimal-fraction','reduce','common-denominator','fraction-compare-unlike'].includes(kind)){
 const d=between(2,9),n=between(1,d-1),m=between(1,d-1);
 if(kind==='fraction-model')finish('색칠한 부분을 분수로 쓰세요.',bar(n,d),n+'/'+d,'전체 '+d+'칸 중 '+n+'칸입니다.',{wrong:d+'/'+n});
 if(kind==='fraction-form'){const w=between(1,4);finish('가분수를 대분수로 나타내세요.','<div class="kequation">'+F(w*d+n,d)+'</div>',w+' '+n+'/'+d,d+'개씩 '+w+'묶음과 '+n+'개가 남습니다.',{wrong:(w+1)+' '+n+'/'+d})}
 if(kind==='fraction-compare'||kind==='fraction-compare-unlike'){const e=kind==='fraction-compare'?d:d+1,ans=n*e>m*d?'>':n*e<m*d?'<':'=';finish('두 분수를 비교하세요.','<div class="kequation">'+F(n,d)+' □ '+F(m,e)+'</div>',ans,kind==='fraction-compare'?'분모가 같으면 분자를 비교합니다.':'공통분모로 바꾸어 분자를 비교합니다.',{choices:['>','<','='],wrong:ans==='>'?'<':'>'})}
 if(kind==='decimal-model'){a=between(1,9);finish('색칠한 부분을 소수로 쓰세요.',bar(a,10),a/10,a+'/10 = '+a/10)}
 if(kind==='decimal-compare'){const scale=10**max;a=between(1,scale*3)/scale;b=between(1,scale*3)/scale;const ans=a>b?'>':a<b?'<':'=';finish('알맞은 기호를 쓰세요.','<div class="kequation">'+a+' □ '+b+'</div>',ans,'소수점을 맞추고 높은 자리부터 비교합니다.',{choices:['>','<','='],wrong:ans==='>'?'<':'>'})}
 if(kind==='decimal-place'){a=between(101,999);const pos=r(3),names=['첫째','둘째','셋째'],v=Number(String(a)[pos]);finish((a/1000).toFixed(3)+'에서 소수 '+names[pos]+' 자리 숫자는 무엇인가요?','',v,'소수점 오른쪽부터 자리를 확인합니다.')}
 if(kind==='decimal-fraction'){a=between(1,99);finish(a+'/100을 소수로 나타내세요.','',a/100,'100분의 1이 '+a+'개입니다.')}
 if(kind==='reduce'){a=between(2,5);finish('기약분수로 약분하세요.','<div class="kequation">'+F(n*a,d*a)+'</div>',frac(n,d),'분자와 분모를 최대공약수 '+gcd(n*a,d*a)+'로 나눕니다.',{wrong:(n*a)+'/'+(d*a+1)})}
 if(kind==='common-denominator'){const e=d+1,l=d*e/gcd(d,e);finish('가장 작은 공통분모로 통분하세요.','<div class="kequation">'+F(n,d)+' , '+F(1,e)+'</div>',(n*l/d)+'/'+l+', '+(l/e)+'/'+l,'분모의 최소공배수는 '+l+'입니다.',{wrong:n+'/'+l+', 1/'+l})}
}
else if(kind.startsWith('fraction-')||kind==='whole-div-fraction'||kind==='whole-div-fraction-result'){
 let d=between(2,9),e=kind.includes('same')?d:between(2,9),n=between(1,d-1),m=between(1,e-1);
 if(kind.includes('mixed')){n+=d*between(1,3);m+=e*between(1,2)}
 let op=kind.includes('sub')?'−':kind.includes('mul')?'×':kind.includes('div')?'÷':'+';
 if(kind==='fraction-div-whole'||kind==='fraction-mul-whole'){m=between(2,5);e=1}
 if(kind==='whole-div-fraction'){n=between(1,6);d=1}
 if(kind==='whole-div-fraction-result'){n=between(1,9);d=1;m=between(2,9);e=1}
 if(op==='−'&&n*e<m*d){[n,m]=[m,n];[d,e]=[e,d]}
 let num=op==='+'?n*e+m*d:op==='−'?n*e-m*d:op==='×'?n*m:n*e,den=op==='÷'?d*m:d*e;if(u.grade===4&&(op==='+'||op==='−')){num=op==='+'?n+m:n-m;den=d}const ans=u.grade===4?(num%den===0?String(num/den):frac(num,den)):frac(num,den),expr=frac(n,d)+' '+op+' '+frac(m,e);
 finish(u.grade===4?'계산하세요.':'계산하고 기약분수 또는 자연수로 쓰세요.','<div class="kequation">'+F(n,d)+' '+op+' '+F(m,e)+'</div>',ans,expr+' = '+frac(num,den),{wrong:frac(num+1,den),story:op==='+'?'리본 '+n+'/'+d+' m와 '+m+'/'+e+' m를 이으면 몇 m인가요?':op==='−'?n+'/'+d+' m 중 '+m+'/'+e+' m를 쓰면 몇 m가 남나요?':op==='×'?n+'/'+d+'의 '+m+'/'+e+'배는 얼마인가요?':n+'/'+d+' m를 '+m+'/'+e+' m씩 나누면 몇 조각 분량인가요?'});
 if(mode===1){prompt='결과의 빈칸을 채우세요.';task='<div class="kequation">= '+F('□',den)+'</div>';answer=String(num);reason=expr+' = '+num+'/'+den}
 check={kind:'fraction',n,d,m,e,op,num,den};
}
else if(kind.startsWith('decimal-')){
 let x=between(11,199)/10,y=between(11,99)/10,op=kind.includes('sub')?'−':kind.includes('mul')||kind==='decimal-scale'?'×':kind.includes('div')?'÷':'+';
 if(kind.includes('whole'))y=between(2,9);if(kind==='decimal-add'||kind==='decimal-sub'){if(Number.isInteger(x))x=Number((x+0.1).toFixed(1));if(Number.isInteger(y))y=Number((y+0.1).toFixed(1));}if(kind==='decimal-scale')y=pick([10,100]);if(op==='−'&&x<y)[x,y]=[y,x];
 if(op==='÷'){y=kind.includes('whole')?between(2,9):between(1,99)/10;x=Number((y*between(1,99)/10).toFixed(2))}
 calc(x,y,op);
 if(mode===3)prompt='길이가 '+x+' m인 리본을 '+(op==='+'?y+' m 더 이으면 전체 길이는 몇 m인가요?':op==='−'?y+' m 자르면 몇 m가 남나요?':op==='×'?y+'배로 늘리면 몇 m인가요?':y+' m씩 나누면 몇 조각 분량인가요?');
}
else if(['mixed','mixed-bracket','mixed-story','factor','multiple','gcd','lcm','range','round-up','round-down','round-nearest'].includes(kind)){
 if(kind.startsWith('mixed')){const bracket=kind==='mixed-bracket'||mode===4,value=bracket?(a+b)*c:a+b*c,expr=bracket?'('+a+' + '+b+') × '+c:a+' + '+b+' × '+c;finish('순서에 따라 계산하세요.','<div class="kequation">'+expr+'</div>',value,bracket?'괄호 안을 먼저 계산한 뒤 곱합니다.':'곱셈을 먼저 계산한 뒤 더합니다.',{story:bracket?'연필 '+a+'자루와 '+b+'자루를 한 상자에 담아 '+c+'상자를 준비했습니다. 모두 몇 자루인가요?':'연필 '+a+'자루에 '+b+'자루씩 든 묶음 '+c+'개를 더했습니다. 모두 몇 자루인가요?'})}
 else if(kind==='factor'){a=between(4,36);const f=Array.from({length:a},(_,i)=>i+1).filter(i=>a%i===0);finish(a+'의 약수를 모두 쓰세요.','',f.join(', '),a+'을 나누어떨어지게 하는 자연수를 찾습니다.',{wrong:f.slice(1).join(', ')})}
 else if(kind==='multiple'){a=between(2,12);finish(a+'의 배수를 작은 수부터 3개 쓰세요.','',[a,a*2,a*3].join(', '),a+'에 1, 2, 3을 각각 곱합니다.',{wrong:[a,a+1,a+2].join(', ')})}
 else if(kind==='gcd'||kind==='lcm'){a=between(4,24);b=between(4,24);const ans=kind==='gcd'?gcd(a,b):a*b/gcd(a,b);finish(a+'과 '+b+'의 '+(kind==='gcd'?'최대공약수':'최소공배수')+'는 무엇인가요?','',ans,kind==='gcd'?'공통인 약수 중 가장 큰 수를 찾습니다.':'공통인 배수 중 가장 작은 수를 찾습니다.')}
 else if(kind==='range'){a=between(10,30);const labels=['이상','이하','초과','미만'],idx=r(4),vals=[a-1,a,a+1],ok=vals.filter(n=>idx===0?n>=a:idx===1?n<=a:idx===2?n>a:n<a);finish('다음에 제시된 수 중에서 '+a+' '+labels[idx]+'인 수를 모두 쓰세요.','<div class="kequation">'+vals.join(', ')+'</div>',ok.join(', '),'이상·이하는 기준을 포함하고 초과·미만은 포함하지 않습니다.',{wrong:vals.filter(n=>!ok.includes(n)).join(', ')})}
 else {a=between(101,999);const f=pick([10,100]),ans=(kind==='round-up'?Math.ceil(a/f):kind==='round-down'?Math.floor(a/f):Math.round(a/f))*f,verb=kind==='round-up'?'올림':kind==='round-down'?'버림':'반올림';finish(a+'을 '+verb+'하여 '+(f===10?'십':'백')+'의 자리까지 나타내세요.','',ans,'남길 자리 아래를 보고 '+verb+'합니다.')}
}
else if(['ratio','percent','ratio-compare','proportion','share-ratio','ratio-simplify','average','average-missing','chance'].includes(kind)){
 if(kind==='ratio')finish('빨간 구슬 '+a+'개의 파란 구슬 '+b+'개에 대한 비를 쓰세요.','',a+' : '+b,'비교하는 양을 앞에, 기준량을 뒤에 씁니다.',{wrong:b+' : '+(a+1)});
 else if(kind==='percent'){const total=pick([20,25,50,100]),part=between(1,total);finish('전체 '+total+'개 중 '+part+'개는 몇 %인가요?','',Number((part/total*100).toFixed(6)),'비교하는 양 ÷ 기준량 × 100입니다.')}
 else if(kind==='ratio-compare'){const x=a/b,y=c/b;finish('비율이 더 큰 것을 고르세요.','<div class="kequation">가: '+a+' : '+b+'　나: '+c+' : '+b+'</div>',x>y?'가':x<y?'나':'같다','기준량이 같으므로 비교하는 양을 비교합니다.',{choices:['가','나','같다'],wrong:x>y?'나':'가'})}
 else if(kind==='proportion')finish('비례식의 □를 구하세요.','<div class="kequation">'+a+' : '+b+' = □ : '+b*c+'</div>',a*c,'두 수에 같은 수 '+c+'를 곱합니다.');
 else if(kind==='share-ratio'){const total=(a+b)*c;finish(total+'개를 '+a+' : '+b+'로 나눌 때 앞쪽 몫은 몇 개인가요?','',a*c,total+' × '+a+'/('+a+' + '+b+') = '+a*c)}
 else if(kind==='ratio-simplify'){const g=gcd(a,b);finish(a*c+' : '+b*c+'를 가장 간단한 자연수의 비로 나타내세요.','',a/g+' : '+b/g,'두 수를 최대공약수 '+g*c+'로 나눕니다.',{wrong:a/g+' : '+(b/g+1)})}
 else if(kind==='chance'){const ans=pick(['불가능하다','확실하다','반반이다']),stem=ans==='불가능하다'?'빨간 공만 있는 상자에서 파란 공을 뽑을 가능성은 어떤가요?':ans==='확실하다'?'파란 공만 있는 상자에서 파란 공을 뽑을 가능성은 어떤가요?':'빨간 공 1개와 파란 공 1개 중 보지 않고 하나를 뽑을 때 빨간 공일 가능성은 어떤가요?';finish(stem,'',ans,'상자 안의 공 종류와 개수를 비교합니다.',{choices:['불가능하다','확실하다','반반이다'],wrong:ans==='확실하다'?'불가능하다':'확실하다'})}
 else {a=between(5,15);b=between(1,4);const vals=[a-b,a,a+b];if(kind==='average')finish('세 수의 평균을 구하세요.','<div class="kequation">'+vals.join(', ')+'</div>',a,'합 '+a*3+'을 자료 수 3으로 나눕니다.');else finish('평균이 '+a+'일 때 □를 구하세요.','<div class="kequation">'+(a-b)+', □, '+(a+b)+'</div>',a,'합 '+a*3+'에서 알려진 두 수를 뺍니다.')}
}
else if(kind==='graph'||kind==='graph-choice'){
 const vals=[between(1,4)*10,between(1,4)*10,between(1,4)*10],labels=['가','나','다'],idx=r(3);let art='';
 if(param==='line')art=svg(Array.from({length:5},(_,i)=>'<path d="M35 '+(85-i*15)+'H210" stroke="#dce6ea"/>'+text(18,89-i*15,i*10)).join('')+'<polyline points="'+vals.map((v,i)=>(55+i*65)+','+(85-v*1.5)).join(' ')+'" fill="none" stroke="#568cac" stroke-width="2"/>'+vals.map((v,i)=>'<circle cx="'+(55+i*65)+'" cy="'+(85-v*1.5)+'" r="3" fill="#568cac"/>'+text(55+i*65,105,(i+1)+'일')).join('')+text(120,13,'기온 (℃)'),235,115);
 else if(param==='pie'||param==='strip'){vals[0]=20;vals[1]=30;vals[2]=50;const colors=['#a8d6ca','#eec487','#b8b0db'];art=param==='strip'?svg(vals.map((v,i)=>'<rect x="'+(10+vals.slice(0,i).reduce((x,y)=>x+y,0)*2)+'" y="20" width="'+v*2+'" height="32" fill="'+colors[i]+'" stroke="white"/>'+text(10+(vals.slice(0,i).reduce((x,y)=>x+y,0)+v/2)*2,66,labels[i]+' '+v+'%')).join(''),230,85):svg('<circle cx="80" cy="55" r="34" fill="none" stroke="'+colors[2]+'" stroke-width="24"/><circle cx="80" cy="55" r="34" fill="none" stroke="'+colors[0]+'" stroke-width="24" stroke-dasharray="'+(.2*2*Math.PI*34)+' '+(2*Math.PI*34)+'" transform="rotate(-90 80 55)"/><circle cx="80" cy="55" r="34" fill="none" stroke="'+colors[1]+'" stroke-width="24" stroke-dasharray="'+(.3*2*Math.PI*34)+' '+(2*Math.PI*34)+'" stroke-dashoffset="'+(-.2*2*Math.PI*34)+'" transform="rotate(-90 80 55)"/>'+vals.map((v,i)=>text(175,30+i*24,labels[i]+' '+v+'%')).join(''),240,112)}
 else if(param==='picture'){const scale=u.grade===2?1:10;if(scale===1)vals.forEach((v,i)=>vals[i]=v/10);art=svg(vals.map((v,i)=>text(15,22+i*25,labels[i])+Array.from({length:v/(u.grade===2?1:10)},(_,j)=>'<circle cx="'+(48+j*25)+'" cy="'+(18+i*25)+'" r="7" fill="#8fc6bc"/>').join('')).join('')+text(120,100,'● 한 개는 '+scale+'명'),240,112);}
 else art=svg(Array.from({length:5},(_,i)=>'<path d="M35 '+(85-i*15)+'H215" stroke="#dce6ea"/>'+text(18,89-i*15,i*10)).join('')+vals.map((v,i)=>'<rect x="'+(50+i*55)+'" y="'+(85-v*1.5)+'" width="27" height="'+v*1.5+'" fill="#91c6ba"/>'+text(64+i*55,103,labels[i])).join('')+text(125,12,'선택한 사람 수 (명)'),240,115);
 if(kind==='graph-choice')finish('시간에 따른 기온의 변화를 나타내기에 알맞은 그래프는 무엇인가요?','','꺾은선그래프','시간에 따라 변하는 모습을 선으로 연결합니다.',{choices:['꺾은선그래프','원그래프','띠그래프'],wrong:'원그래프'});
 else if(mode<2)finish((param==='line'?(idx+1)+'일의 기온은 몇 ℃':labels[idx]+(param==='pie'||param==='strip'?'의 비율은 몇 %':'를 선택한 사람은 몇 명'))+'인가요?',art,vals[idx],'눈금이나 범례에서 해당 항목의 값을 읽습니다.');
 else if(mode===2)finish(param==='line'?'첫째 날과 둘째 날의 기온 합을 구하세요.':'가와 나의 값을 더하세요.',art,vals[0]+vals[1],vals[0]+' + '+vals[1]+' = '+(vals[0]+vals[1]));
 else if(mode===3)finish('가장 큰 값과 가장 작은 값의 차이를 구하세요.',art,Math.max(...vals)-Math.min(...vals),'최댓값에서 최솟값을 뺍니다.');
 else {finish('그래프의 자료를 표로 정리하세요.',art,vals.map((v,i)=>(param==='line'?(i+1)+'일':labels[i])+': '+v).join(', '),'항목별 값을 표에 옮깁니다.',{wrong:'모두 0'});task='<table class="ktable"><tr>'+labels.map(x=>'<th>'+x+'</th>').join('')+'</tr><tr><td>　</td><td>　</td><td>　</td></tr></table>';open=true}
}
else if(['angle-right','lines','angle-type','angle-measure','angle-sum','triangle-angle','quad-angle','parallel','triangle-side','triangle-type','quad-type','polygon','diagonal','tile'].includes(kind)){
 if(kind==='angle-right'){const yes=r(2)===0;finish('직각인 그림인가요?',svg('<path d="M65 15V67H165" fill="none" stroke="#547b92" stroke-width="3" transform="'+(yes?'':'translate(25 0) skewX(-25)')+'"/>'),yes?'예':'아니요','종이의 반듯한 모서리와 겹쳐 확인합니다.',{choices:['예','아니요'],wrong:yes?'아니요':'예'})}
 else if(kind==='lines'){const idx=r(3),names=['선분','반직선','직선'];visual=svg('<path d="M35 42H190" stroke="#537e8d" stroke-width="3"/>'+(idx===0?'<circle cx="35" cy="42" r="4" fill="#537e8d"/><circle cx="190" cy="42" r="4" fill="#537e8d"/>':idx===1?'<circle cx="35" cy="42" r="4" fill="#537e8d"/><path d="M181 35L190 42L181 49" fill="none" stroke="#537e8d" stroke-width="2"/>':'<path d="M44 35L35 42L44 49M181 35L190 42L181 49" fill="none" stroke="#537e8d" stroke-width="2"/>'));finish('그림의 이름을 쓰세요.',visual,names[idx],'끝점과 뻗는 방향을 확인합니다.',{choices:names,wrong:names[(idx+1)%3]})}
 else if(kind==='angle-type'||kind==='angle-measure'){
 const angle=pick([30,40,60,90,120,130,150]),rad=angle*Math.PI/180,cx=110,cy=82,R=67;
 const ticks=Array.from({length:19},(_,i)=>{const t=i*Math.PI/18;return '<path d="M'+(cx+(R-6)*Math.cos(t))+' '+(cy-(R-6)*Math.sin(t))+'L'+(cx+R*Math.cos(t))+' '+(cy-R*Math.sin(t))+'" stroke="#7c929e"/>'+(i%3===0?text(cx+(R-17)*Math.cos(t),cy-(R-17)*Math.sin(t)+3,i*10):'')}).join('');
 visual=svg((kind==='angle-measure'?'<path d="M43 82A67 67 0 0 1 177 82" fill="#f7fafb" stroke="#a6bdc8"/>'+ticks:'')+'<path d="M110 82H181M110 82L'+(cx+R*Math.cos(rad))+' '+(cy-R*Math.sin(rad))+'" stroke="#486b98" stroke-width="2" fill="none"/>',230,98);
 finish(kind==='angle-type'?'각의 종류를 고르세요.':'각도기의 눈금을 읽어 각도를 구하세요.',visual,kind==='angle-type'?(angle<90?'예각':angle===90?'직각':'둔각'):angle,kind==='angle-measure'?'오른쪽 0°부터 시작해 다른 변이 가리키는 눈금 '+angle+'°를 읽습니다.':'90°보다 작으면 예각, 같으면 직각, 크고 180°보다 작으면 둔각입니다.',{choices:kind==='angle-type'?['예각','직각','둔각']:undefined,wrong:kind==='angle-type'?(angle===90?'예각':'직각'):angle+10})
}
 else if(kind==='angle-sum'){a=between(2,8)*10;b=between(1,8)*10;finish('이웃한 두 각 '+a+'°와 '+b+'°를 합치면 몇 도인가요?','',a+b,a+' + '+b+' = '+(a+b)+'°')}
 else if(kind==='triangle-angle'||kind==='quad-angle'){const tri=kind==='triangle-angle',sum=tri?180:360,vals=tri?[between(3,7)*10,between(3,7)*10]:[90,90,between(6,12)*10];finish((tri?'삼각형':'사각형')+'의 각 중 '+vals.map(v=>v+'°').join(', ')+'를 알고 있습니다. 나머지 각은 몇 도인가요?','',sum-vals.reduce((x,y)=>x+y),'각의 합 '+sum+'°에서 알려진 각을 뺍니다.')}
 else if(kind==='triangle-side'){a=between(3,9);finish('세 변이 모두 '+a+' cm인 삼각형의 이름은 무엇인가요?',poly(3),'정삼각형','세 변의 길이가 모두 같습니다.',{choices:['정삼각형','직각삼각형','둔각삼각형'],wrong:'둔각삼각형'})}
 else if(kind==='triangle-type'){const idx=r(3),angles=[[60,60,60],[30,60,90],[30,30,120]][idx];finish('세 각이 '+angles.join('°, ')+'°인 삼각형을 각에 따라 분류하세요.','',['예각삼각형','직각삼각형','둔각삼각형'][idx],'직각 또는 둔각이 있는지 확인합니다.',{choices:['예각삼각형','직각삼각형','둔각삼각형'],wrong:['둔각삼각형','예각삼각형','직각삼각형'][idx]})}
 else if(kind==='quad-type'){const idx=r(4),names=['직사각형','정사각형','마름모','평행사변형'],facts=['네 각이 직각이고 가로 6 cm, 세로 3 cm','네 각이 직각이고 네 변이 모두 4 cm','네 변이 같고 한 각이 60°','마주 보는 두 쌍의 변이 평행하고 이웃한 변이 4 cm와 6 cm, 한 각이 60°'];finish(facts[idx]+'인 사각형의 이름은 무엇인가요?','',names[idx],'변의 길이와 각의 조건을 확인합니다.',{choices:names,wrong:names[(idx+1)%4]})}
 else if(kind==='parallel')finish('직사각형에서 마주 보는 두 변의 관계를 쓰세요.',rect('6 cm','3 cm'),'평행','아무리 늘여도 만나지 않는 두 직선입니다.',{choices:['평행','수직'],wrong:'수직'});
 else if(kind==='tile'){a=between(2,5);b=between(2,6);finish('한 칸에 조각 하나를 놓습니다. 몇 개가 필요한가요?',grid(a,b),a*b,a+' × '+b+' = '+a*b)}
 else {const n=between(3,8);if(kind==='diagonal')finish('한 꼭짓점에서 그을 수 있는 대각선은 몇 개인가요?',poly(n),n-3,'자기 자신과 이웃한 두 꼭짓점을 제외합니다.');else finish('다각형의 변은 몇 개인가요?',poly(n),n,'둘레를 따라 변을 하나씩 셉니다.')}
}
else if(['circle-parts','circle-size','circle-draw','circle-circumference','circle-area','circle-half'].includes(kind)){
 a=between(2,12);visual=svg('<circle cx="80" cy="45" r="34" fill="#edf5fa" stroke="#678aa1"/><circle cx="80" cy="45" r="3" fill="#678aa1"/><path d="M80 45H114" stroke="#678aa1" stroke-width="2"/>'+text(180,48,kind==='circle-parts'?'':('반지름 '+a+' cm')),250,90);
 if(kind==='circle-parts')finish('중심에서 원 위의 한 점까지 이은 선분의 이름은 무엇인가요?',visual,'반지름','중심에서 원 위의 점까지 이은 선분입니다.',{choices:['반지름','지름','꼭짓점'],wrong:'지름'});
 else if(kind==='circle-size')finish('원의 지름은 몇 cm인가요?',visual,a*2,'지름은 반지름의 2배입니다.');
 else if(kind==='circle-draw')finish('반지름 '+a+' cm인 원을 그리려면 컴퍼스 두 발 사이를 몇 cm로 벌려야 하나요?','',a,'컴퍼스 두 발 사이는 반지름과 같습니다.');
 else {const result=kind==='circle-circumference'?2*a*3.14:kind==='circle-half'?a*a*3.14/2:a*a*3.14;finish((kind==='circle-circumference'?'원의 둘레(cm)':kind==='circle-half'?'이 원의 절반인 반원의 넓이(cm²)':'원의 넓이(cm²)')+'를 구하세요. (원주율: 3.14)',visual,Number(result.toFixed(2)),kind==='circle-circumference'?'지름 × 3.14 = '+a*2+' × 3.14':'반지름 × 반지름 × 3.14'+(kind==='circle-half'?' ÷ 2':''))}
}
else if(['move','flip','turn','congruent','symmetry-line','symmetry-point'].includes(kind)){
 if(kind==='move'){a=between(1,4);b=between(1,4);finish('오른쪽 '+a+'칸, 다시 오른쪽 '+b+'칸 움직이면 처음에서 오른쪽 몇 칸인가요?',grid(2,8),a+b,a+' + '+b+'칸입니다.')}
 else if(kind==='flip')finish('화살표를 좌우로 뒤집으면 어느 쪽을 향하나요?','<div class="kequation">→</div>','왼쪽','좌우가 바뀝니다.',{choices:['왼쪽','오른쪽','위쪽'],wrong:'오른쪽'});
 else if(kind==='turn'){const turns=between(1,3),names=['오른쪽','아래쪽','왼쪽'];finish('시계 방향으로 직각만큼 '+turns+'번 돌리면 어느 쪽을 향하나요?','<div class="kequation">↑</div>',names[turns-1],'위→오른쪽→아래→왼쪽으로 바뀝니다.',{choices:names,wrong:'위쪽'})}
 else if(kind==='congruent'){a=between(3,9);finish('합동인 두 삼각형에서 한 변이 '+a+' cm입니다. 대응하는 변은 몇 cm인가요?',poly(3),a,'대응변의 길이는 같습니다.')}
 else if(kind==='symmetry-line')finish('정사각형의 대칭축은 몇 개인가요?',poly(4),4,'마주 보는 변의 중점을 잇는 2개와 대각선 2개입니다.');
 else finish('점대칭인 도형을 대칭의 중심 둘레로 몇 도 돌리면 처음과 겹치나요?','',180,'반 바퀴는 180°입니다.');
}
else if(kind.startsWith('area-')||['perimeter','surface','volume','volume-convert'].includes(kind)){
 a=between(3,12);b=between(2,9);c=between(2,8);let result,stem,art,why;
 if(kind==='perimeter'){result=2*(a+b);stem='직사각형의 둘레는 몇 cm인가요?';art=rect(a+' cm',b+' cm');why='(가로 + 세로) × 2'}
 else if(kind==='surface'){result=2*(a*b+b*c+a*c);stem='가로 '+a+' cm, 세로 '+b+' cm, 높이 '+c+' cm인 직육면체의 겉넓이는 몇 cm²인가요?';art=cubeArt();why='(가로×세로 + 세로×높이 + 가로×높이) × 2'}
 else if(kind==='volume'){result=a*b*c;stem='가로 '+a+' cm, 세로 '+b+' cm, 높이 '+c+' cm인 직육면체의 부피는 몇 cm³인가요?';art=cubeArt();why='가로 × 세로 × 높이'}
 else if(kind==='volume-convert'){result=a*1000000;stem=a+' m³는 몇 cm³인가요?';art='';why='1 m³ = 1,000,000 cm³'}
 else {b=2*between(2,5);if(kind==='area-trapezoid')c=a+between(1,5);result=kind==='area-triangle'?a*b/2:kind==='area-trapezoid'?(a+c)*b/2:kind==='area-rhombus'?a*b/2:a*b;stem=kind==='area-triangle'?'밑변 '+a+' cm, 높이 '+b+' cm인 삼각형':kind==='area-trapezoid'?'윗변 '+a+' cm, 아랫변 '+c+' cm, 높이 '+b+' cm인 사다리꼴':kind==='area-rhombus'?'두 대각선이 '+a+' cm, '+b+' cm인 마름모':kind==='area-parallelogram'?'밑변 '+a+' cm, 높이 '+b+' cm인 평행사변형':'가로 '+a+' cm, 세로 '+b+' cm인 직사각형';stem+='의 넓이는 몇 cm²인가요?';art=kind==='area-rectangle'?rect(a+' cm',b+' cm'):svg('<path d="'+(kind==='area-triangle'?'M35 70L95 12L180 70Z':kind==='area-trapezoid'?'M35 70L65 15H140L180 70Z':kind==='area-rhombus'?'M35 43L105 10L180 43L105 77Z':'M35 70L65 15H185L155 70Z')+'" fill="#e6edf8" stroke="#6d86a5" stroke-width="2"/>'+text(110,91,'길이는 문제의 조건을 보세요'),220,100);why=kind==='area-triangle'?'밑변 × 높이 ÷ 2':kind==='area-trapezoid'?'(윗변 + 아랫변) × 높이 ÷ 2':kind==='area-rhombus'?'대각선 × 다른 대각선 ÷ 2':'밑변(가로) × 높이(세로)'}
 finish(stem,art,result,why+' = '+result);check={kind:'measure',skill:kind,a,b,c,result};
}
else if(['cuboid','cuboid-edges','cube-net','prism','pyramid','prism-net','cylinder','cone','sphere','cylinder-net','cube-count','cube-view','cube-missing'].includes(kind)){
 if(['cube-count','cube-view','cube-missing'].includes(kind)){
 const hs=[between(1,3),between(0,3),between(1,3),between(0,3)],sum=hs.reduce((x,y)=>x+y),front=r(2)===0;
 visual='<div class="height-map">'+hs.map(n=>'<span>'+n+'</span>').join('')+'</div><small class="diagram-note">위에서 본 모양 · 숫자는 그 자리의 개수 · 아래쪽이 앞</small>';
 if(u.grade===2){const n=between(2,5);visual=svg(Array.from({length:n},(_,i)=>'<g transform="translate('+(i*29)+' 0)"><path d="M8 30L20 20H43V43L31 53H8ZM8 30H31L43 20M31 30V53" fill="#d9eaf3" stroke="#608397"/></g>').join(''),n*29+20,65);finish('쌓기나무는 모두 몇 개인가요?',visual,n,'나란히 놓인 쌓기나무를 하나씩 셉니다.')}
 else {const result=kind==='cube-view'?(front?Math.max(hs[0],hs[2])+Math.max(hs[1],hs[3]):Math.max(hs[0],hs[1])+Math.max(hs[2],hs[3])):kind==='cube-missing'?sum-hs[0]:sum;finish(kind==='cube-view'?(front?'앞':'오른쪽 옆')+'에서 보이는 정사각형은 몇 개인가요?':kind==='cube-missing'?'왼쪽 위 자리의 쌓기나무를 모두 빼면 몇 개가 남나요?':'쌓기나무는 모두 몇 개인가요?',visual,result,kind==='cube-view'?'보는 방향에서 겹친 줄마다 가장 높은 개수를 더하면 '+result+'개입니다.':hs.join(' + ')+' = '+sum+(kind==='cube-missing'?', '+sum+' − '+hs[0]+' = '+result:''))}
}
 else if(kind==='cube-net'){const cells=[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],idx=r(6);visual=svg(cells.map(([x,y],i)=>'<rect x="'+(30+x*24)+'" y="'+(5+y*24)+'" width="24" height="24" fill="'+(i===idx?'#efca80':'#e7eff5')+'" stroke="#64879a"/>').join(''),170,85);finish('정육면체 전개도에서 색칠하지 않은 면은 몇 개인가요?',visual,5,'정사각형 6개 중 색칠한 1개를 빼면 5개입니다.');if(mode===4){prompt='이 전개도를 접어 정육면체가 되는 까닭을 설명하세요.';answer='6개의 정사각형이 겹치지 않고 정육면체의 6개 면을 만듭니다.';reason='직접 오려 접어 확인해도 좋습니다.'}}
 else if(['cuboid','cuboid-edges'].includes(kind)){const attr=kind==='cuboid-edges'?['모서리',12]:kind==='cube-net'?['전개도에 필요한 정사각형',6]:pick([['면',6],['꼭짓점',8],['모서리',12]]);finish((kind==='cube-net'?'정육면체':'직육면체')+'의 '+attr[0]+(attr[0]==='모서리'?'는':'은')+' 몇 개인가요?',cubeArt(),attr[1],'면 6개, 꼭짓점 8개, 모서리 12개입니다.')}
 else if(kind==='prism-net'){const n=Number(param)||between(3,6),side=30,h=42,x0=20,y0=65;const polygon=(top)=>{let px=x0+between(0,n-1)*side,py=top?y0:y0+h,angle=0,points=[[px,py]];for(let z=1;z<n;z++){px+=side*Math.cos(angle);py+=side*Math.sin(angle);points.push([px,py]);angle+=(top?-1:1)*2*Math.PI/n;}return '<polygon points="'+points.map(p=>p.map(v=>v.toFixed(2)).join(',')).join(' ')+'" fill="#dce9f3" stroke="#62879c"/>'};visual=svg(Array.from({length:n},(_,z)=>'<rect x="'+(x0+z*side)+'" y="'+y0+'" width="'+side+'" height="'+h+'" fill="#dce9f3" stroke="#62879c"/>').join('')+polygon(true)+polygon(false),n*side+40,174).replace('문제 그림',n+'개의 직사각형이 띠처럼 이어지고, 띠의 위와 아래에 각각 변이 '+n+'개인 같은 다각형이 한 개씩 붙은 전개도');const names=['삼각기둥','사각기둥','오각기둥','육각기둥'];finish('이 전개도를 접어 만든 입체도형의 이름을 쓰세요.',visual,names[n-3],'변이 '+n+'개인 밑면 2개와 직사각형인 옆면 '+n+'개입니다.',{choices:names,wrong:names[(n-2)%4]})}
 else if(['prism','pyramid'].includes(kind)){const n=between(3,6),pyr=kind==='pyramid',attr=pick(['면','꼭짓점','모서리']),result=attr==='면'?(pyr?n+1:n+2):attr==='꼭짓점'?(pyr?n+1:2*n):(pyr?2*n:3*n),name=['','','','삼','사','오','육'][n]+(pyr?'각뿔':'각기둥');finish(name+'의 '+attr+(attr==='모서리'?'는':'은')+' 몇 개인가요?','',result,pyr?'밑면과 꼭대기 꼭짓점을 구분하여 셉니다.':'위아래 밑면과 옆면을 구분하여 셉니다.')}
 else {const facts={cylinder:['원기둥의 밑면은 몇 개인가요?',2,'합동인 원 2개입니다.'],cone:['원뿔의 꼭짓점은 몇 개인가요?',1,'꼭대기 꼭짓점은 1개입니다.'],sphere:['구의 중심에서 겉면까지의 거리는 무엇이라고 하나요?','반지름','반지름은 어느 방향이나 같습니다.'],'cylinder-net':['원기둥의 옆면을 높이 방향으로 잘라 펼치면 무슨 모양인가요?','직사각형','평행한 두 밑면 사이를 높이 방향으로 자릅니다.']};const [stem,result,why]=facts[kind];finish(stem,'',result,why,{wrong:typeof result==='number'?result+1:'삼각형',choices:typeof result==='number'?undefined:[result,'삼각형','꼭짓점']})}
}
else throw Error('Unimplemented '+skill);
if(!prompt||answer==='')throw Error('Empty '+skill);
prompt=fixParticles(prompt);visual=fixParticles(visual);task=fixParticles(task);answer=fixParticles(answer);reason=fixParticles(reason);return {skill,mode,prompt,visual,task,answer,reason,open,check};
}
return (customSpecs||C.recipes[profile].map((mode,i)=>({mode,skill:u.skills[(Math.floor(profile/3)+i)%u.skills.length]}))).map(({mode,skill})=>({title:C.modeNames[mode],skill,mode,questions:Array.from({length:perSection},()=>make(skill,mode))}));
}
const PROFILE_NAMES={"1-1-1":[{"name":"세기·표시하기·수 읽기"},{"name":"순서와 크기 살펴보기"},{"name":"수가 나타내는 뜻"},{"name":"조건을 읽고 수 찾기"}],"1-1-2":[{"name":"핵심 개념과 적용"}],"1-1-3":[{"name":"핵심 개념과 적용"},{"name":"무엇을 구하는 이야기일까요?","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"같은 숫자, 다른 질문","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"이야기와 식 연결하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"필요한 정보 골라 쓰기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"그림으로 관계 나타내기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"질문을 만들고 확인하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"}],"1-1-4":[{"name":"핵심 개념과 적용"}],"1-1-5":[{"name":"핵심 개념과 적용"}],"1-2-1":[{"name":"핵심 개념과 적용"}],"1-2-2":[{"name":"세 수와 10의 짝"},{"name":"10을 먼저 만드는 전략"},{"name":"10에서 빼는 전략"},{"name":"무엇을 구하는 이야기일까요?","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"같은 숫자, 다른 질문","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"이야기와 식 연결하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"필요한 정보 골라 쓰기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"그림으로 관계 나타내기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"질문을 만들고 확인하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"}],"1-2-3":[{"name":"핵심 개념과 적용"},{"name":"시곗바늘 그리기 · 몇 시와 몇 시 반"}],"1-2-4":[{"name":"받아올림과 받아내림"},{"name":"서로 연결되는 식"},{"name":"이야기 속 가려진 수"},{"name":"무엇을 구하는 이야기일까요?","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"같은 숫자, 다른 질문","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"이야기와 식 연결하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"필요한 정보 골라 쓰기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"그림으로 관계 나타내기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"질문을 만들고 확인하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"}],"1-2-5":[{"name":"핵심 개념과 적용"}],"1-2-6":[{"name":"두 자리 수의 계산"},{"name":"표와 이야기로 계산"},{"name":"관계로 생각하는 연산"},{"name":"무엇을 구하는 이야기일까요?","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"같은 숫자, 다른 질문","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"이야기와 식 연결하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"필요한 정보 골라 쓰기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"그림으로 관계 나타내기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"질문을 만들고 확인하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"}],"2-1-1":[{"name":"핵심 개념과 적용"}],"2-1-2":[{"name":"핵심 개념과 적용"}],"2-1-3":[{"name":"핵심 개념과 적용"},{"name":"무엇을 구하는 이야기일까요?","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"같은 숫자, 다른 질문","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"이야기와 식 연결하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"필요한 정보 골라 쓰기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"그림으로 관계 나타내기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"질문을 만들고 확인하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"받아올림 없이 계산하기"},{"name":"받아올림1번 계산하기"},{"name":"받아올림2번 계산하기"},{"name":"받아내림 없이 계산하기"},{"name":"받아내림1번 계산하기"}],"2-1-4":[{"name":"핵심 개념과 적용"}],"2-1-5":[{"name":"핵심 개념과 적용"}],"2-1-6":[{"name":"핵심 개념과 적용"}],"2-2-1":[{"name":"핵심 개념과 적용"}],"2-2-2":[{"name":"2단 익히기"},{"name":"3단 익히기"},{"name":"4단 익히기"},{"name":"5단 익히기"},{"name":"6단 익히기"},{"name":"7단 익히기"},{"name":"8단 익히기"},{"name":"9단 익히기"},{"name":"2·3·4단 함께 익히기"},{"name":"4·5·6단 함께 익히기"},{"name":"6·7·8단 함께 익히기"},{"name":"7·8·9단 함께 익히기"},{"name":"2~9단 모두 익히기"},{"name":"그림을 구구단으로 바꾸기"},{"name":"가족과 모둠의 구구단"},{"name":"구구단 탐정"},{"name":"구구단의 연결과 규칙"},{"name":"생활 속 구구단 해결하기"},{"name":"1단 · 한 개씩 묶기"},{"name":"0의 곱셈 · 아무것도 없는 묶음"}],"2-2-3":[{"name":"핵심 개념과 적용"},{"name":"m와 cm · 단위 바꾸고 비교하기"}],"2-2-4":[{"name":"핵심 개념과 적용"},{"name":"시계로 나타내기 · 5분 단위"}],"2-2-5":[{"name":"핵심 개념과 적용"},{"name":"표에서 그래프로, 그래프에서 질문으로"}],"2-2-6":[{"name":"핵심 개념과 적용"}],"3-1-1":[{"name":"핵심 개념과 적용"},{"name":"무엇을 구하는 이야기일까요?","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"같은 숫자, 다른 질문","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"이야기와 식 연결하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"필요한 정보 골라 쓰기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"그림으로 관계 나타내기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"질문을 만들고 확인하기","goal":"문장에서 구하는 양과 알려진 양의 관계를 판단하기"},{"name":"받아올림 없이 계산하기"},{"name":"받아올림1번 계산하기"},{"name":"받아올림2번 계산하기"},{"name":"받아올림3번 계산하기"},{"name":"받아내림 없이 계산하기"},{"name":"받아내림1번 계산하기"},{"name":"받아내림2번 계산하기"}],"3-1-2":[{"name":"핵심 개념과 적용"}],"3-1-3":[{"name":"핵심 개념과 적용"}],"3-1-4":[{"name":"핵심 개념과 적용"},{"name":"한 자리 수 곱하기 · 받아올림 0번"},{"name":"한 자리 수 곱하기 · 받아올림 1번"},{"name":"한 자리 수 곱하기 · 받아올림 2번"}],"3-1-5":[{"name":"핵심 개념과 적용"},{"name":"cm와 mm · 단위 바꾸고 비교하기"},{"name":"km와 m · 단위 바꾸고 비교하기"},{"name":"시작·끝·걸린 시간의 관계"}],"3-1-6":[{"name":"핵심 개념과 적용"}],"3-2-1":[{"name":"핵심 개념과 적용"},{"name":"한 자리 수 곱하기 · 받아올림 0번"},{"name":"한 자리 수 곱하기 · 받아올림 1번"},{"name":"한 자리 수 곱하기 · 받아올림 2번"},{"name":"한 자리 수 곱하기 · 받아올림 3번"}],"3-2-2":[{"name":"핵심 개념과 적용"}],"3-2-3":[{"name":"핵심 개념과 적용"},{"name":"2자리 ÷ 1자리 · 나누어떨어지는 경우"},{"name":"2자리 ÷ 1자리 · 나머지가 있는 경우"},{"name":"3자리 ÷ 1자리 · 나누어떨어지는 경우"},{"name":"3자리 ÷ 1자리 · 나머지가 있는 경우"}],"3-2-4":[{"name":"핵심 개념과 적용"},{"name":"L와 mL · 단위 바꾸고 비교하기"},{"name":"kg와 g · 단위 바꾸고 비교하기"}],"3-2-5":[{"name":"핵심 개념과 적용"}],"3-2-6":[{"name":"핵심 개념과 적용"},{"name":"그림 한 개의 값과 자료 읽기"}],"4-1-1":[{"name":"핵심 개념과 적용"}],"4-1-2":[{"name":"핵심 개념과 적용"}],"4-1-3":[{"name":"핵심 개념과 적용"},{"name":"2자리 ÷ 2자리 · 나누어떨어지는 경우"},{"name":"2자리 ÷ 2자리 · 나머지가 있는 경우"},{"name":"3자리 ÷ 2자리 · 나누어떨어지는 경우"},{"name":"3자리 ÷ 2자리 · 나머지가 있는 경우"}],"4-1-4":[{"name":"핵심 개념과 적용"},{"name":"격자에서 밀어서 옮기기"},{"name":"거울선으로 뒤집기"},{"name":"중심 주위로 90도 돌리기"}],"4-1-5":[{"name":"핵심 개념과 적용"},{"name":"표에서 그래프로, 그래프에서 질문으로"}],"4-1-6":[{"name":"핵심 개념과 적용"}],"4-2-1":[{"name":"핵심 개념과 적용"},{"name":"진분수 덧셈 · 같은 분모"},{"name":"진분수 뺄셈 · 같은 분모"},{"name":"대분수 덧셈 · 같은 분모"},{"name":"대분수 뺄셈 · 같은 분모"}],"4-2-2":[{"name":"핵심 개념과 적용"}],"4-2-3":[{"name":"핵심 개념과 적용"}],"4-2-4":[{"name":"핵심 개념과 적용"}],"4-2-5":[{"name":"핵심 개념과 적용"},{"name":"변화량을 비교하는 꺾은선그래프"}],"4-2-6":[{"name":"핵심 개념과 적용"}],"5-1-1":[{"name":"핵심 개념과 적용"}],"5-1-2":[{"name":"핵심 개념과 적용"}],"5-1-3":[{"name":"핵심 개념과 적용"}],"5-1-4":[{"name":"약분과 같은 크기의 분수"},{"name":"통분과 크기 비교"},{"name":"조건에 맞는 분수 찾기"},{"name":"분수 탐구 · 거꾸로 생각하기"}],"5-1-5":[{"name":"핵심 개념과 적용"},{"name":"진분수 덧셈 · 다른 분모"},{"name":"진분수 뺄셈 · 다른 분모"},{"name":"대분수 덧셈 · 다른 분모"},{"name":"대분수 뺄셈 · 다른 분모"}],"5-1-6":[{"name":"기본 개념 연결"},{"name":"여러 조건에 적용"},{"name":"m²와 cm² · 단위 바꾸고 비교하기"},{"name":"넓이로 도형의 길이 찾기"}],"5-2-1":[{"name":"핵심 개념과 적용"}],"5-2-2":[{"name":"핵심 개념과 적용"},{"name":"진분수 × 진분수"},{"name":"대분수 × 진분수"},{"name":"자연수 × 진분수"},{"name":"진분수 × 자연수"}],"5-2-3":[{"name":"핵심 개념과 적용"}],"5-2-4":[{"name":"핵심 개념과 적용"}],"5-2-5":[{"name":"핵심 개념과 적용"}],"5-2-6":[{"name":"핵심 개념과 적용"},{"name":"평균에서 빠진 자료 찾기"},{"name":"자료 수가 다른 두 모둠 비교"}],"6-1-1":[{"name":"핵심 개념과 적용"},{"name":"진분수 ÷ 자연수"},{"name":"대분수 ÷ 자연수"},{"name":"자연수 ÷ 자연수 · 분수로 나타내기"}],"6-1-2":[{"name":"핵심 개념과 적용"}],"6-1-3":[{"name":"핵심 개념과 적용"}],"6-1-4":[{"name":"핵심 개념과 적용"},{"name":"기준량이 달라지면 비율은?"}],"6-1-5":[{"name":"핵심 개념과 적용"},{"name":"자료의 비율과 띠그래프"}],"6-1-6":[{"name":"핵심 개념과 적용"},{"name":"m³와 cm³ · 단위 바꾸고 비교하기"},{"name":"부피·겉넓이에서 길이 구하기"}],"6-2-1":[{"name":"핵심 개념과 적용"},{"name":"진분수 ÷ 진분수"},{"name":"대분수 ÷ 진분수"},{"name":"자연수 ÷ 진분수"}],"6-2-2":[{"name":"핵심 개념과 적용"}],"6-2-3":[{"name":"핵심 개념과 적용"}],"6-2-4":[{"name":"핵심 개념과 적용"},{"name":"전체와 부분을 오가는 비례배분"}],"6-2-5":[{"name":"핵심 개념과 적용"},{"name":"원에서 반지름과 둘레 연결"}],"6-2-6":[{"name":"핵심 개념과 적용"}]};
function profiles(unitId){const list=PROFILE_NAMES[unitId];if(list)return list.slice(0,12).map(p=>({...p}));const u=C.units.find(x=>x.id===unitId);return u?[{name:'핵심 개념과 적용'}]:[]}
root.KoreanJosa={fix:fixParticles};root.KoMath={generate,frac,gcd,profiles};root.KoLegacyMath=root.KoMath;if(typeof module!=='undefined')module.exports=root.KoMath;
})(globalThis);
