const later=f=>requestAnimationFrame(()=>setTimeout(f,0));
// 화면: 선택(과목·단원·단계) -> 문항 고르기 -> A4 2단 배치. 초등 연산 문제지(ggd_elem_argon/screen.js)와 같은 모양·흐름, 수식만 KaTeX
const $=id=>document.getElementById(id);
const H0=new URLSearchParams(location.hash.slice(1));
let U,LV=new Set(),items=[],showAns=false,counter=(+H0.get('seed')||Date.now()%1000000)>>>0;
const nextSeed=()=>Math.imul(++counter,2654435761)>>>0;
const rand=n=>{let t=nextSeed();t^=t>>>15;t=Math.imul(t,2246822519)>>>0;t^=t>>>13;return (t>>>0)%n;};
const shuffle=a=>{const c=a.slice();for(let i=c.length-1;i>0;i--){const j=rand(i+1);[c[i],c[j]]=[c[j],c[i]];}return c;};
const N='①②③④⑤';
// 생성기는 과목별 파일(gen/과목.js)로, 고른 과목만 읽는다
// 그래프에 세로 눈금이 없어 풀 수 없는 유형은 내지 않고, 꼭짓점 높이만 빠진 것은 문장에 적어 준다
const HIDE=new Set(['h2m0236']);for(const u of UNITS)u.types=u.types.filter(t=>!HIDE.has(t.id));
const PEAK={h2m0240:'(1,\\,2)',h2m0238:'(3,\\,6)',h2m0239:'(3,\\,6)'};
// 눈검수에서 확인된 오류: 간단히 못 고치는 유형은 내지 않고, 문장·표기 오류는 만든 뒤 바로잡는다
const HIDE2=new Set(["cm1f05083", "h2o0151", "h2c0467", "h4l0260", "h2n0603", "h4e0393", "c3kbn130", "cm1f00467", "cm1f00481", "cm1f05082", "cm1f05471", "h2a0546", "h2c0228", "h2c0353", "h2c0361", "h2c0419", "h2c0439", "h2c0446", "h2c0447", "h2d0008", "h2d0576", "h2f0226", "h2g0078", "h2g0166", "h2g0318", "h2g0333", "h2g0337", "h2g0417", "h2g0425", "h2g0469", "h2h0104", "h2h0222", "h2h0357", "h2h0804", "h2i0315", "h2k0054", "h2k0337", "h2l0031", "h2l0487", "h2m0538", "h2m0540", "h2n0628", "h2p0579", "h3b0361", "h3b0362", "h3b0363", "h3f0089", "h3f0230", "h3h0565", "h3h0566", "h3i0118", "h3i0503", "h3i0504", "h3k0492", "h3k0493", "h3k0499", "h4a0059", "h4a0596", "h4a0701", "h4a0856", "h4a0907", "h4b0280", "h4b0404", "h4c0019", "h4e0064", "h4e0173", "h4e0368", "h4e0389", "h4e0453", "h4f0052", "h4f0058", "h4f0132", "h4g0096", "h4i0015", "h4i0230", "h4k0192", "h4k0195", "h4k0359", "h4k0458", "h4k0552", "h4k0620", "h4l0227", "h4l0228", "h4l0257", "h4l0403", "h4l0570", "h4l0665", "h4l0944", "c2kbn063", "cm1f00079", "cm1f00549", "cm1f00856", "cm1f00857", "cm1f01118", "cm1f01172", "cm1f01178", "cm1f01196", "cm1f01399", "cm1f01437", "cm1f01443", "cm1f01451", "cm1f01459", "cm1f01538", "cm1f01633", "cm1f01634", "cm1f01756", "cm1f01763", "cm1f01783", "cm1f02009", "cm1f02313", "cm1f03005", "cm1f03124", "cm1f03159", "cm1f03464", "cm1f03661", "cm1f04244", "cm1f04539", "cm1f04543", "cm1f04544", "cm1f04552", "cm1f05130", "cm1f05345", "h2b0007", "h2b0438", "h2c0026", "h2c0226", "h2c0227", "h2c0343", "h2c0344", "h2c0345", "h2c0349", "h2c0350", "h2c0351", "h2c0352", "h2c0355", "h2c0356", "h2c0357", "h2c0362", "h2c0371", "h2c0417", "h2c0418", "h2c0465", "h2d0577", "h2d0578", "h2f0227", "h2f0647", "h2f0691", "h2g0007", "h2g0008", "h2g0009", "h2g0167", "h2g0339", "h2g0401", "h2g0422", "h2h0892", "h2h0914", "h2h0916", "h2h0939", "h2h0954", "h2h1005", "h2j0304", "h2j0324", "h2k0061", "h2k0318", "h2k0319", "h2l0559", "h2m0238", "h2m0436", "h2m0486", "h2m0487", "h2n0074", "h2n0210", "h2n0286", "h2n0287", "h2n0288", "h2n0294", "h2n0534", "h2n0602", "h2n0625", "h2n0629", "h2o0095", "h2o0867", "h2o1183", "h2o1184", "h2p0637", "h2p0655", "h2p0861", "h2p1008", "h3a0829", "h3f0091", "h3f0092", "h3f0202", "h3f0214", "h3f0215", "h3g0242", "h3h0306", "h3h0443", "h3h0576", "h3h1145", "h3k0500", "h3l0116", "h3l0459", "h4a0112", "h4a0113", "h4a0595", "h4a0597", "h4a0601", "h4b0061", "h4b0297", "h4b0405", "h4c0015", "h4c0021", "h4c0157", "h4c0220", "h4c0383", "h4d0317", "h4e0075", "h4e0390", "h4e0784", "h4e0797", "h4e0813", "h4e0858", "h4f0086", "h4g0052", "h4g0095", "h4h0008", "h4h0092", "h4h0124", "h4h0125", "h4h0134", "h4h0137", "h4h0143", "h4h0144", "h4h0162", "h4h0184", "h4h0399", "h4h0400", "h4h0406", "h4h0502", "h4h0503", "h4i0052", "h4i0069", "h4i0229", "h4j0016", "h4j0132", "h4j0268", "h4j0271", "h4j0378", "h4j0382", "h4j0412", "h4j0514", "h4k0183", "h4k0190", "h4k0194", "h4k0256", "h4k0343", "h4k0345", "h4k0360", "h4k0451", "h4k0453", "h4k0459", "h4k0472", "h4k0474", "h4k0545", "h4k0555", "h4k0625", "h4k0627", "h4k0633", "h4k0635", "h4k0814", "h4k0999", "h4l0068", "h4l0069", "h4l0121", "h4l0158", "h4l0159", "h4l0187", "h4l0226", "h4l0250", "h4l0251", "h4l0405", "h4l0702", "h4l0932"]);
const EDITS={"cm1f00705":[["solution","따라서 $Q(1)=-13$ 이다.","따라서 $Q(2)=-13$ 이다.",0]],"cm1f01416":[["solution","$123-3-2$\n$252$\n$2520$","조립제법 결과 몫은 $2x^{2}+5x+2$이고 나머지는 $0$이다.",0]],"h4j0379":[["solution"," - ((?:\\d+)?x)\\+C"," + $1+C",1]],"cm1f03591":[["solution","[①②③④⑤]\\s*","",1]],"cm1f05111":[["solution","$ABCD$\n$adc$\n$bcda$\n$dac$\n$adb$\n$cdba$\n$dab$\n$abc$\n$dcba$\n$cab$","$badc$, $bcda$, $bdac$, $cadb$, $cdab$, $cdba$, $dabc$, $dcab$, $dcba$",0]],"cm1f00450":[["question","나머지를 $R$ 라 할 때","나머지를 $R$ 이라 할 때",0],["solution","를 $x-a$ 로 나누었을 때의 몫은","를 $x+a$ 로 나누었을 때의 몫은",0]],"h2g0369":[["question","$5 \\subset A$","$\\{4\\} \\subset A$",0]],"cm1f04407":[["question",", $4$ )"," )",0]],"cm1f04540":[["question",", $5$ )"," )",0]],"h2j0082":[["question","전체집합 $U$","전체집합 $\\Omega$",0]],"h2o0868":[["choices","^(?!.*\\$)(.*)$","$$$1$$",1]],"cm1f04416":[["question","하 나를","하나를",0]],"cm1f04417":[["question","수필 집","수필집",0]],"cm1f04418":[["question","종류 를","종류를",0],["question","택하 는","택하는",0],["question","정 십이면체","정십이면체",0]],"cm1f04419":[["question","카 드","카드",0]],"cm1f04420":[["question","두 자 리","두 자리",0]],"h3f0196":[["question","다음 식의 값의 부호의 값을 구하여라.","다음 식의 값의 부호를 + 또는 -로 쓰시오.",0]],"h3h0402":[["question","인 예각삼각형 \\$([A-Z])([A-Z])([A-Z])\\$","이고 $$\\angle $1$2$3$$이 예각인 삼각형 $$$1$2$3$$",1]],"h2c0224":[["solution","주어진 원의 중심은 \\$\\([^$]+\\)\\$이다\\.","원에 내접하는 직사각형의 대각선은 원의 중심을 지난다.",1]],"h2c0223":[["solution","주어진 원의 중심은 \\$\\([^$]+\\)\\$이다\\.","원에 내접하는 직사각형의 대각선은 원의 중심을 지난다.",1]],"h2c0225":[["solution","주어진 원의 중심은 \\$\\([^$]+\\)\\$이다\\.","원에 내접하는 직사각형의 대각선은 원의 중심을 지난다.",1]],"h3h0407":[["question","인 예각삼각형 \\$([A-Z]{3})\\$","이고 $$\\angle $1$$이 예각인 삼각형 $$$1$$",1]],"h3h0434":[["question","인 예각삼각형 \\$([A-Z]{3})\\$","이고 $$\\angle $1$$이 예각인 삼각형 $$$1$$",1]],"h4j0461":[["solution","f'\\(x\\)=3\\(x ([+-]) (\\d+)\\)","f'(x)=3x-3($1$2)",1]],"h4j0217":[["solution","f'\\(x\\)=3\\(x ([+-]) (\\d+)\\)","f'(x)=3x-3($1$2)",1]],"h4j0218":[["solution","f'\\(x\\)=3\\(x ([+-]) (\\d+)\\)","f'(x)=3x-3($1$2)",1]],"h4j0219":[["solution","f'\\(x\\)=3\\(x ([+-]) (\\d+)\\)","f'(x)=3x-3($1$2)",1]],"h4j0462":[["solution","f'\\(x\\)=3\\(x ([+-]) (\\d+)\\)","f'(x)=3x-3($1$2)",1]],"cm1f03451":[["solution","이 부등식의 해가 $x<1$","이 부등식의 해가 $x<3$",0]],"h2l0613":[["question","그래프에 대하여 다음을 있는 대로 고른 것을 <보기2>에서 찾아라.","그래프 중에서 다음 (1)~(4)에 해당하는 것을 각각 모두 골라 <보기2>에서 찾아라.",0]],"h2j0005":[["solution","ㄴ\\. 반례 \\$x=\\d+, y=\\d+/2\\$ \\(거짓\\)\\.","ㄴ. 두 음수 $x,y$의 절댓값을 충분히 크게 택하면 $xy$는 주어진 양수보다 크지만 $x,y$는 모두 음수이므로 거짓이다.",1]],"cm1f01632":[["question","\\frac{\\overline{z}-1}{\\square}","\\frac{\\overline{z}-1}{\\overline{z}}",0],["question","의 값은? $\\overline{z}$","의 값은?",0],["solution","^[\\s\\S]*$","$\\frac{z+1}{z}-\\frac{\\overline{z}-1}{\\overline{z}}=\\frac{1}{z}+\\frac{1}{\\overline{z}}=\\frac{z+\\overline{z}}{z\\overline{z}}=\\frac{4}{20}=\\frac{1}{5}$이다.",1]],"cm1f04588":[["solution","여학생이 설 수 있는 곳은 다음 그림의 자리이다.","여학생이 설 수 있는 곳은 두 번째 남학생의 뒤부터 마지막 남학생의 뒤까지인 $5$곳이다.",0]],"cm1f01705":[["question","\\sqrt{x+2}=-\\sqrt{\\frac{x+2}{x-2}}","\\frac{\\sqrt{x+2}}{\\sqrt{x-2}}=-\\sqrt{\\frac{x+2}{x-2}}",0],["question","를 간 $\\sqrt{x-2}$\n단히 하면?","를 간단히 하면?",0],["solution","^[\\s\\S]*$","음수의 제곱근 성질에 의해 $x+2>0$, $x-2<0$이므로 $-2<x<2$이다. 따라서 $|x+2|+|x-2|=x+2-(x-2)=4$이다.",1]],"cm1f04327":[["solution","(ⅱ) $m=3$","(ⅲ) $m=3$",0]],"cm1f05112":[["solution","경우는 다음 그림과 같다.","경우는 $(A,B,C)$가 각각 $(b,c,a)$ 또는 $(c,a,b)$를 받는 두 가지이다.",0]],"h2j0327":[["question","전체집합 $U$","전체집합 $\\Omega$",0]],"cm1f00594":[["solution","조립제법을 이용하면\n$21-1-29$\n$220$\n$1109$\n","다항식의 나눗셈으로\n",0]],"cm1f04870":[["question","경우의 수가 구","경우의 수를 구",0]],"cm1f01930":[["question","\\frac{\\overline{z}+1}{\\square}","\\frac{\\overline{z}+1}{\\overline{z}}",0],["question","의 값은? $\\overline{z}$","의 값은?",0],["solution","^[\\s\\S]*$","$\\frac{z-1}{z}-\\frac{\\overline{z}+1}{\\overline{z}}=-\\frac{1}{z}-\\frac{1}{\\overline{z}}=-\\frac{z+\\overline{z}}{z\\overline{z}}=-\\frac{8}{25}$이다.",1]]};
for(const id of ['h2i0211','h2i0212','h2i0213'])(EDITS[id]=EDITS[id]||[]).push(['choices','\\$\\{(\\d[\\d, ]*)\\}\\$','$\\{$1\\}$',1]);
(EDITS.cm1f04780=EDITS.cm1f04780||[]).push(['solution','학생 $10$ 명','학생 $8$ 명',0],['solution','a=44','a=42',0]);
(EDITS.h2o0096=EDITS.h2o0096||[]).push(['question','세 실수 $x, y, z$','$0$이 아닌 세 실수 $x, y, z$',0]);
function applyEdits(r,id){const L=EDITS[id];if(!L||r.edited)return r;r.edited=1;for(const [f,a,b,x] of L){const g=t=>typeof t!=='string'?t:x?t.replace(new RegExp(a,'g'),b):t.split(a).join(b);if(f==='choices'){if(r.choices)r.choices=r.choices.map(g);}else r[f]=g(r[f]);}return r;}
for(const u of UNITS)u.types=u.types.filter(t=>!HIDE2.has(t.id));
const UNITOF={},TYPE={};for(const u of UNITS)for(const t of u.types){UNITOF[t.id]=u;TYPE[t.id]=t;}
const unitsOf=L=>[...new Set(L)];
const done={},wait={};
function loadScript(src,cb){if(done[src])return cb();if(wait[src])return void wait[src].push(cb);wait[src]=[cb];const s=document.createElement('script');s.src=src;
 s.onload=()=>{done[src]=1;const q=wait[src];delete wait[src];q.forEach(f=>f());};s.onerror=()=>{delete wait[src];s.remove();$('note').textContent='문제를 불러오지 못했습니다. 인터넷 연결을 확인하고 새로고침해 주세요.';};document.body.appendChild(s);}
function loadSubjects(L,cb){const q=unitsOf(L);const go=()=>{if(!q.length)return cb();const f=GENFILES[q.shift()];f?loadScript(f,go):go();};go();}
// 과목 파일을 읽은 뒤, 필요한 단원의 추가 유형 파일만 더 읽는다
function loadFor(units,cb){loadSubjects(units.map(u=>u.subject),()=>{const q=unitsOf(units.flatMap(u=>[EXTRA[u.id],...(MOREGEN[u.id]||[])]).filter(Boolean));const go=()=>q.length?loadScript(q.shift(),go):cb();go();});}
// 담아서 만든 문제지: MIX = 묶음 목록(없으면 고른 단원 하나)
let MIX=null,busy=false,want=0;
const itemUnit=r=>UNITOF[r.t].id;
const unitById=id=>UNITS.find(u=>u.id===id&&u.types.length);
// 문제지 머리: 한 단원이면 그 단원, 여럿이면 「공통수학1 모음」「고등 수학 모음」
function head(){if(!MIX)return {em:U.subject,name:U.title,lv:[...LV]};
 const G=MIX.map(b=>unitById(b.u)),lv=unitsOf(MIX.flatMap(b=>b.l.split('').map(Number)));
 if(unitsOf(G).length===1)return {em:G[0].subject,name:G[0].title,lv};
 const s=unitsOf(G.map(x=>x.subject));return s.length===1?{em:s[0],name:'모음',lv}:{em:'고등',name:'수학 모음',lv};}
const title=()=>{const h=head();return h.em+' '+h.name+' · '+h.lv.sort().join('·')+'단계';};

// ---- 글·수식. 문장 속 수식도 분수·시그마·극한은 교과서 크기(displaystyle). 짧은 수식은 뒤의 조사와 붙여 둔다
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const mcache=new Map();
function math(t){let h=mcache.get(t);if(h===undefined){h='<span class="m">'+katex.renderToString('\\displaystyle '+t,{throwOnError:false,strict:'ignore'})+'</span>';if(mcache.size>4000)mcache.clear();mcache.set(t,h);}return h;}
function rich(t){const p=bookText(String(t)).split('$');let o='';
 for(let i=0;i<p.length;i++){if(!(i%2)){o+=esc(p[i]).replace(/\n/g,'<br>');continue;}
  let m=math(p[i]);const tail=(p[i+1]||'').match(/^[^\s$]{1,6}(?=\s|$)/);
  if(tail&&p[i].length<28){m='<span class="nb">'+m+esc(tail[0])+'</span>';p[i+1]=p[i+1].slice(tail[0].length);}
  o+=m;}
 return o;}

// ---- 발문 묶음: 식만 다른 발문은 지시문 + 식, 여러 줄 발문은 첫 줄이 지시문
const VERB='(계산하세요|전개하세요|인수분해하세요|간단히 하세요|푸세요)';
const NOUN='(다항식|식|방정식|부등식|연립방정식|연립부등식)';
function parts(q){const c=[];let m;
 // 「(단, …)」만 있는 줄은 상자로 만들지 않고 앞 줄에 붙인다
 for(const x of String(q).split('\n').map(x=>x.trim()).filter(Boolean)){if(c.length&&/^\(\s*단[,.\s]/.test(x))c[c.length-1]+=' '+x;else c.push(x);}
 if(c.length===1){
  if(m=c[0].match(new RegExp('^(?:'+NOUN+' )?\\$([^$]+)\\$(?:을|를)? '+VERB+'\\.$'))){const noun=m[1]||'식';
   return {instr:'다음 '+noun+(/식$/.test(noun)?'을 ':'를 ')+m[3]+'.',body:['$'+m[2]+'$']};}
  if(m=c[0].match(/^\$([^$]+)\$의 값(?:은\?|을 구하세요\.)$/))return {instr:'다음 식의 값을 구하세요.',body:['$'+m[1]+'$']};
  return {instr:c[0],body:[],one:true};}
 return {instr:c[0],body:c.slice(1)};}

const vis=x=>String(x).replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,(m,a,b)=>a.length>b.length?a:b).replace(/\\(left|right|,|;|!|mathrm|text)/g,'').replace(/\\\w+/g,'x').replace(/[$ {}^_]/g,'').length;
function choiceHtml(r){const L=Math.max(...r.choices.map(vis));const k=L<=4?'k5':L<=8?'k3':L<=16?'k2':'k1';
 return '<div class="ch '+k+'">'+r.choices.map((x,i)=>'<div>'+N[i]+' '+rich(x)+'</div>').join('')+'</div>';}
function answerText(r){if(r.choices)return N[r.answer-1];const a=String(r.answer);return rich(a.includes('$')||/[가-힣]/.test(a)?a:'$'+a+'$');}
const ansHtml=r=>'<div class="ans"><span class="a">정답 '+answerText(r)+'</span><div class="sol">'+rich(r.solution)+'</div></div>';
// 그림(추가 유형만). 그림 속 번호(id)는 문항마다 다르게 해 서로 섞이지 않게 한다
let figN=0;
// 그림 속 「y=5^(x+a)」 「log_5」 는 위·아래 첨자로 그린다
function figScript(t){const sc=(x,up)=>'<tspan baseline-shift="'+(up?'super':'sub')+'" font-size="72%">'+x+'</tspan>';
 return t.replace(/\^\(([^()]*)\)|\^([a-z0-9]+)/g,(m,a,b)=>sc(a??b,true)).replace(/_(\d+|[a-z])\s?/g,(m,a)=>sc(a,false)+' ');}
function figHtml(r){const f=r.figure;if(!/^h[234][a-z]\d{4}$/.test(r.t)||typeof f!=='string'||!f.startsWith('<svg')||/<script|<foreignObject|\son\w+=|href=["'](?!#)/i.test(f))return '';
 const g=f.replace(/(<text\b[^>]*>)([^<]*[\^_][^<]*)(<\/text>)/g,(m,o,t,c)=>o+figScript(t)+c);
 const n=++figN;return '<div class="fig">'+g.replace(/(\sid=["']|url\(["']?#|href=["']#)/g,'$1f'+n+'-')+'</div>';}
// 그림은 칸 폭과 높이 300 안에 맞춘다
function fitFig(el){for(const s of el.querySelectorAll('.fig svg')){const v=s.viewBox.baseVal,a=s.getAttribute('width')||'',w=/^[\d.]+(px)?$/.test(a)?parseFloat(a):v&&v.width,h=v&&v.width?w*v.height/v.width:parseFloat(s.getAttribute('height'));
 if(!(w>0&&h>0))continue;const k=Math.min(1,s.parentElement.clientWidth/w,300/h);Object.assign(s.style,{maxWidth:'none',width:w*k+'px',height:h*k+'px',margin:'0'});}}
// 문항 하나. grouped 면 지시문은 묶음 머리에만
// 그림 속: 뺄셈표는 en dash 두 개를 겹쳐 본문과 같은 길이(.543em)로, 한 글자 단위(㎞ 등)는 풀어 쓴다. 수식의 | 는 굵게
const UNIT={'\u339e':'km','\u339d':'cm','\u339c':'mm','\u338f':'kg','\u3396':'mL'},SIGN=/([\u2212\u2013]|-(?=\s*[0-9a-z]|$)|[\u339e\u339d\u339c\u338f\u3396])/;
function fixFig(d){const bw=document.createTreeWalker(d,NodeFilter.SHOW_TEXT),B=[];for(let n;n=bw.nextNode();)if(n.data.includes('\u2223')&&n.parentElement.closest('.katex-html'))B.push(n);
 for(const n of B){const f=document.createDocumentFragment();n.data.split(/(\u2223)/).forEach(x=>{if(x==='\u2223'){const e=document.createElement('span');e.className='vb';e.textContent=x;f.appendChild(e);}else if(x)f.appendChild(document.createTextNode(x));});n.replaceWith(f);}
 for(const svg of d.querySelectorAll('.fig svg')){const w=document.createTreeWalker(svg,NodeFilter.SHOW_TEXT),L=[];for(let n;n=w.nextNode();)if(n.parentElement.closest('text')&&SIGN.test(n.data))L.push(n);
  for(const n of L){const f=document.createDocumentFragment(),span=(t,a)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','tspan');e.textContent=t;for(const k in a)e.setAttribute(k,a[k]);f.appendChild(e);};
   n.data.split(SIGN).forEach((x,i)=>{if(!x)return;if(!(i%2))f.appendChild(document.createTextNode(x));else if(UNIT[x])span(UNIT[x],{style:'font-style:normal',dx:'0.08em'});else{span('\u2013',{stroke:'none'});span('\u2013',{stroke:'none',dx:'-0.159em'});}});n.replaceWith(f);}}}
// 뺄셈표(−)는 나눔고딕에 없어 같은 글꼴의 en dash 를 + 가로폭만큼 늘려 그린다
function fixMinus(d){const w=document.createTreeWalker(d,NodeFilter.SHOW_TEXT),L=[];for(let n;n=w.nextNode();)if(n.data.includes('−')&&!n.parentElement.closest('.katex-mathml'))L.push(n);
 for(const n of L){if(n.parentElement.closest('svg'))continue;
  const f=document.createDocumentFragment();n.data.split('−').forEach((x,i)=>{if(i){const s=document.createElement('span');s.className='mn';s.textContent='–';f.appendChild(s);}if(x)f.appendChild(document.createTextNode(x));});n.replaceWith(f);}}
function cell(r,no,grouped){const d=document.createElement('div'),P=r.P;d.className='q';d.dataset.t=r.t;if(r.s!==undefined)d.dataset.s=(r.s>>>0).toString(36);
 let h=grouped?'':'<div class="stem">'+rich(P.instr)+'</div>';
 if(P.body.length){const plain=P.body.length===1&&/^\$[^$]+\$$/.test(P.body[0]);h+=plain?'<div class="'+(grouped?'stem':'body2')+'">'+rich(P.body[0])+'</div>':'<div class="box">'+P.body.map(rich).join('<br>')+'</div>';}
 h+=figHtml(r);
 if(r.choices)h+=choiceHtml(r);
 if(showAns)h+=ansHtml(r);else h+='<div class="work'+(r.choices?' short':'')+'"></div>';
 d.innerHTML='<span class="no">'+no+'</span><div class="qb">'+h+'</div><button class="re" hidden aria-hidden="true" tabindex="-1"></button>'+(r.lv?'<span class="lvt">'+r.lv+'단계</span>':'');fixMinus(d);fixFig(d);return d;}
// 보기가 칸에서 꺾이면 5열 -> 3열 -> 2열 -> 1열
function fixChoices(el){for(const c of el.querySelectorAll('.ch')){const D=[...c.children];for(const d of D)d.style.whiteSpace='nowrap';
 const bad=()=>c.scrollWidth>c.clientWidth+1||D.some(d=>d.scrollWidth>d.clientWidth+1);
 const wrapped=()=>D.some(d=>Math.abs(d.offsetTop+d.offsetHeight/2-D[0].offsetTop-D[0].offsetHeight/2)>14);
 if(c.classList.contains('k5')&&wrapped()){c.style.columnGap='11px';if(wrapped()){c.style.columnGap='';c.className='ch k3';}}
 if(c.classList.contains('k3')&&bad())c.className='ch k2';
 if(c.classList.contains('k2')&&bad())c.className='ch k1';if(c.classList.contains('k1'))for(const d of D)d.style.whiteSpace='';}}
// 긴 수식은 단 폭에 맞춘다. KaTeX 는 관계·연산 기호에서 줄이 바뀌고, 한 덩이가 칸보다 넓으면 그 수식만 줄인다. 가장 많이 줄인 비율을 돌려준다
function fitMath(el){let low=1;for(const m of el.querySelectorAll('.m')){const host=m.closest('.ch>div,.box,.sol,.stem,.body2,.a,.gh>span,.qb');if(!host)continue;
  const cs=getComputedStyle(host),H=host.getBoundingClientRect();const right=H.right-parseFloat(cs.paddingRight)-parseFloat(cs.borderRightWidth),left=H.left+parseFloat(cs.paddingLeft)+parseFloat(cs.borderLeftWidth);
  let avail=right-left;if(host.matches('.ch>div')){const c=host.parentElement;avail=(c.classList.contains('k5')?c.clientWidth:host.clientWidth)-22;}if(host.matches('.a'))avail=m.closest('.ans').clientWidth-40;
  const base=parseFloat(getComputedStyle(m).fontSize);let k=1;
  for(let t=0;t<3;t++){const B=[...m.querySelectorAll('.base,.tag')].map(b=>b.getBoundingClientRect()),w=Math.max(0,...B.map(b=>b.width));if(w<=avail+.5)break;k*=avail/w*.985;m.style.fontSize=(base*k)+'px';const n=m.parentElement;if(n.classList.contains('nb'))n.style.whiteSpace='normal';}
  // 짝 지은 조사 때문에 넘치면 줄바꿈 허용
  const n=m.parentElement;if(n.classList.contains('nb')&&n.getBoundingClientRect().right>right+1)n.style.whiteSpace='normal';
  low=Math.min(low,k);}
 return low;}
const COL=348;
const wider=d=>{const col=d.closest('.col').getBoundingClientRect();return [...d.querySelectorAll('.base,.ch>div,.stem,.box,.sol,.a')].some(e=>{const r=e.getBoundingClientRect();return r.width&&(r.right>col.right+1.5||r.left<col.left-1.5);})||[...d.querySelectorAll('.qb,.ch>div,.stem,.box,.sol')].some(e=>e.scrollWidth>e.clientWidth+3);};

// ---- 문항 만들기
const key=r=>r.question+(r.choices?[...r.choices].sort().join():'');
// 표기 흠(계수 1, 0항, 겹부호 …; 공개 준비본 fmt.js 규칙)이 있는 판은 버리고 정해진 다음 seed 를 쓴다
function flawed(r){const P=[['Q',r.question],...(r.choices||[]).map(c=>['C',c]),['S',r.solution],...(r.choices?[]:[['C','$'+r.answer+'$']])];
 return P.some(([w,x])=>String(x).split('$').some((y,i)=>i%2&&flaws(y,w).length));}
function clean(id,seed){for(let k=0;k<60;k++){const r=REG[id].make(id,(seed+Math.imul(k,40503))>>>0);if(!flawed(r)&&!CART.awkward(r))return r;}throw new Error('표기 흠 없는 판 없음');}
function make(t,seed){const r=applyEdits(clean(t.id,seed),t.id);if(PEAK[t.id])r.question+=' (단, 그래프의 꼭짓점의 좌표는 $'+PEAK[t.id]+'$이다.)';r.s=seed>>>0;r.t=t.id;r.lv=t.lv;r.P=parts(r.question);return r;}
function draw(t,used){for(let k=0;k<60;k++){let r;try{r=make(t,nextSeed());}catch(e){continue;}if(used.has(key(r)))continue;used.add(key(r));return r;}return null;}
const group=r=>r.P.instr;
const groupable=r=>!r.solo&&!r.P.one&&r.P.body.length>0;
// 단계를 돌아가며, 단계 안에서는 학습지 -> 유형 순으로 돌아가며 고른다. 직전 문제지에 없던 유형부터, 모두 한 번씩 쓴 뒤에만 되풀이
// 주소: 단원·단계·문제 수·문항(id.씨앗, 낱 문항은 !s)·정답지·흑백. 새로고침해도 같은 문제지
function hashStr(){return 'u='+U.id+'&lv='+[...LV].sort().join(',')+'&n='+$('n').value+'&p='+items.map(r=>r.t+'.'+r.s.toString(36)+(r.solo?'!s':'')).join('_')+(MIX?'&m='+CART.encode(MIX):'')+(showAns?'&ans=1':'')+($('gk').value==='bw'?'&gk=bw':'');}
function saveHash(){try{history.replaceState(null,'','#'+hashStr());}catch(e){}}
function parseIds(p){return String(p||'').split('_').map(x=>{const m=x.match(/^(.+)\.([0-9a-z]+)(!s)?$/);return m&&Object.prototype.hasOwnProperty.call(TYPE,m[1])?{t:TYPE[m[1]],u:UNITOF[m[1]],s:parseInt(m[2],36)>>>0,solo:!!m[3]}:null;});}
// 주소의 문항을 그대로 되살린다. 필요한 과목 파일을 먼저 읽는다
function restore(p,cb){const ids=parseIds(p),ok=ids.filter(Boolean).slice(0,CART.MAX);if(!ok.length)return false;
 const mix=CART.decode(H0.get('m')),only=unitsOf(ok.map(x=>x.u));
 U=(!mix.length&&only.length===1?only[0]:unitById(H0.get('u')))||only[0];const w=++want;busy=true;
 loadFor([...ok.map(x=>x.u),...mix.map(b=>unitById(b.u)),U],()=>{if(w!==want)return;busy=false;MIX=mix.length?mix:null;
  const lv=(H0.get('lv')||'').split(',').map(Number).filter(l=>U.types.some(t=>t.lv===l));LV=new Set(lv.length?lv:ok.map(x=>x.t.lv));
  items=ok.map(x=>{try{const r=make(x.t,x.s);r.solo=x.solo;return r;}catch(e){return null;}}).filter(Boolean);paintPick();
  if(!items.length)generate();else{render();if(items.length<ids.length)$('note').textContent='주소에 있는 문제 가운데 일부는 지금 낼 수 없어 빼고 보여 드립니다.';saveHash();}
  document.body.dataset.screen='sheet';fit();cb();});return true;}
// 한 단원에서 n 문항
function pick(unit,lvs,n,used,here,prev){
 const old=a=>shuffle(a).sort((x,y)=>x.old-y.old);
 const spread=T=>{const b=new Map();for(const t of T){if(!b.has(t.s))b.set(t.s,[]);b.get(t.s).push({t,old:prev.has(t.id)?1:0});}
  const B=old([...b.values()].map(v=>{const q=old(v);return {q,old:q[0].old};})),o=[];for(let k=0;B.some(x=>k<x.q.length);k++)for(const x of B)if(k<x.q.length)o.push(x.q[k].t);return o;};
 const levels=lvs.slice().sort().map(lv=>({order:spread(unit.types.filter(t=>t.lv===lv)),i:0})).filter(l=>l.order.length);
 const out=[],concepts=new Map();let miss=0,li=rand(levels.length||1),round=1;
 while(out.length<n&&levels.length&&miss<200){if(levels.every(l=>l.i>=round*l.order.length))round++;
  const l=levels[li++%levels.length];if(l.i>=round*l.order.length)continue;
  // 같은 개념은 되도록 한 번
  let t;for(let k=0;k<l.order.length;k++){t=l.order[l.i++%l.order.length];if((concepts.get(t.c)||0)<round||l.i>=round*l.order.length)break;}
  const r=draw(t,used)||draw(t,here);if(!r){miss++;continue;}concepts.set(t.c,(concepts.get(t.c)||0)+1);here.add(key(r));used.add(key(r));out.push(r);}
 return arrange(out);}
const wanted=()=>MIX?MIX.reduce((a,b)=>a+b.n,0):+$('n').value;
function generate(){if(busy)return;const used=new Set(items.map(key)),here=new Set(),prev=new Set(items.map(r=>r.t));
 items=MIX?MIX.flatMap(b=>pick(unitById(b.u),b.l.split('').map(Number),b.n,used,here,prev).map(r=>(r.m=b.u+'.'+b.l,r))):pick(U,[...LV],+$('n').value,used,here,prev);
 const a=showAns;showAns=false;render(true);if(a){showAns=true;render();}saveHash();}
// 배치: 낮은 단계부터. 같은 지시는 붙인다
function arrange(list){for(const r of list)r.solo=false;const out=[];
 for(const lv of [1,2,3,4]){const g=new Map();let u=0;for(const r of shuffle(list.filter(x=>x.lv===lv))){const k=groupable(r)?group(r):'s'+(u++);if(!g.has(k))g.set(k,[]);g.get(k).push(r);}
  const G=[...g.values()];for(const v of G)if(v.length===1)v[0].solo=true;
  for(const v of shuffle(G))out.push(...v);}
 return out;}
function blocks(){const B=[];let i=0;
 while(i<items.length){let j=i+1;if(groupable(items[i]))while(j<items.length&&groupable(items[j])&&group(items[j])===group(items[i]))j++;
  if(j-i>1){const g={n:j-i,text:group(items[i])};for(let s=i;s<j;s++)B.push({r:items[s],g,first:s===i});}else B.push({r:items[i]});i=j;}
 return B;}
// pack: 문제지를 처음 짤 때만, 단 끝에 안 들어가는 문항 대신 뒤의 짧은 낱 문항을 당겨 온다(그 순서가 번호가 되고 정답지도 같다)
function render(pack){const box=$('pages');box.innerHTML='';box.style.zoom=1;$('note').textContent=items.length<wanted()?'서로 다른 문제가 '+items.length+'개까지만 나옵니다.':'';
 let body,page=0,side=1,no=0,minK=1;const lvText=head().lv.sort().join('·')+'단계(추정)',order=[],heads=new Map();
 // 다음 단: 왼쪽 -> 오른쪽 -> 새 쪽 왼쪽
 const add=()=>{if(!side){side=1;body=body.nextElementSibling;return;}side=0;page++;const p=document.createElement('div');p.className='page';p.innerHTML='<div class="ph"><h1><em>'+esc(head().em)+'</em>'+esc(head().name)+(showAns?' 정답':'')+'</h1><span>'+(page===1&&!showAns?'이름 ______________      월      일':'')+'</span></div><div class="body"><div class="col"></div><div class="col"></div></div><div class="pf"><b>googoodan<i>.com</i></b><span>'+lvText+'　'+page+'</span></div>';box.appendChild(p);body=p.querySelector('.col');};
 const over=()=>body.scrollHeight>body.clientHeight+1;
 const place=b=>{const el=document.createElement('div');el.className='blk';const row=document.createElement('div');row.className='row c1';el.appendChild(row);
  // 묶음 지시문은 묶음 처음과, 새 쪽으로 이어질 때
  let head=null;if(b.g&&(b.first||(!side&&!body.children.length))){head=document.createElement('div');head.className='gh';head.innerHTML='<i>00 ~ 00</i><span>'+rich(b.g.text)+'</span>';fixMinus(head);el.prepend(head);}
  row.appendChild(cell(b.r,no+1,!!b.g));body.appendChild(el);fitFig(el);fixChoices(el);const k=fitMath(el);return {el,head,k};};
 const fits=b=>{const p=place(b);if(over()){p.el.remove();return null;}return p;};
 const commit=(b,p)=>{if(b.g){if(!heads.has(b.g))heads.set(b.g,{a:no+1,H:[]});if(p.head)heads.get(b.g).H.push(p.head);}
  p.el.querySelector('.re').dataset.i=no++;minK=Math.min(minK,p.k);order.push(b.r);};
 add();const Q=blocks();let tall=0;
 while(Q.length){const b=Q[0];let p=fits(b);
  if(!p&&body.children.length){let found=false;
   if(pack&&!(b.g&&!b.first))for(let k=1;k<Math.min(Q.length,12)&&!found;k++){const c=Q[k];if(c.g||c.r.lv>b.r.lv+1||itemUnit(c.r)!==itemUnit(b.r))continue;const t=fits(c);if(t){commit(c,t);Q.splice(k,1);found=true;}}
   if(found)continue;add();continue;}
  if(!p){p=place(b);
   // 한 문항이 한 단보다 길면(긴 풀이) 풀이 쓰는 칸을 없애고 글자를 조금씩 줄인다
   const q=p.el.querySelector('.q'),w=q.querySelector('.work');if(w)w.remove();
   for(let z=.95;over()&&z>.7;z-=.05)q.style.zoom=z;if(over())tall++;}
  commit(b,p);Q.shift();}
 items=order;for(const [g,v] of heads)for(const h of v.H)h.querySelector('i').textContent=v.a+' ~ '+(v.a+g.n-1);
 // 남는 높이는 단마다 문항 사이에 고르게(풀이 쓸 자리). 마지막 쪽·정답지는 조금만
 const P=[...box.querySelectorAll('.col')],used=p=>[...p.children].reduce((a,c)=>a+c.offsetHeight,0),fill=P.map(p=>Math.round(100*used(p)/p.clientHeight));
 P.forEach((p,i)=>{const left=p.clientHeight-used(p);if(left>0&&p.children.length){const x=Math.min(left/p.children.length,showAns?24:i<P.length-2?240:60);const e=Math.max(0,Math.floor(x)-1);for(const c of p.children)c.style.paddingBottom=((c===p.lastElementChild?28:60)+e)+'px';}});
 // 마지막 쪽의 빈 단은 그대로 둔다
 // 번호를 채운 뒤 몇 px 넘치는 단은 문항 사이에서 그만큼만 줄인다
 for(const p of P){const d=p.scrollHeight-p.clientHeight,c=[...p.children];if(d>0&&d<=8&&c.length>1){const each=Math.ceil(d/(c.length-1));for(const e of c.slice(0,-1))e.style.paddingBottom=(parseFloat(getComputedStyle(e).paddingBottom)-each)+'px';}}
 let wide=0;for(const q of box.querySelectorAll('.q'))if(wider(q))wide++;
 for(const p of P)if(p.scrollHeight>p.clientHeight+1)tall++;
 Object.assign(document.body.dataset,{n:items.length,wide,over:tall,pages:page,err:window.__err+box.querySelectorAll('.katex-error').length,mink:minK.toFixed(2),fill:fill.join(',')});fit();}
function fit(){const w=$('view').clientWidth-24;$('pages').style.zoom=w>0?Math.min(1,w/794):1;}
// ---- 선택: 과목 -> 단원(대단원) -> 단계
function btns(box,list,on,cb){box.innerHTML='';for(const x of list){const b=document.createElement('button');b.textContent=x.label;b.className=on(x.v)?'on':'';b.disabled=!!x.off;b.setAttribute('aria-pressed',on(x.v));b.onclick=()=>cb(x.v);box.appendChild(b);}}
const has=u=>u.types.length>0;
const first=s=>UNITS.find(u=>u.subject===s&&has(u));
function paintPick(){btns($('subjects'),SUBJECTS.map(s=>({v:s,label:s,off:!first(s)})),s=>s===U.subject,s=>setUnit(first(s).id));
 btns($('units'),UNITS.filter(u=>u.subject===U.subject).map(u=>({v:u.id,label:u.title+(has(u)?'':' (준비 중)'),off:!has(u)})),id=>id===U.id,id=>setUnit(id));
 btns($('levels'),[1,2,3,4].map(l=>({v:l,label:l+'단계',off:!U.types.some(t=>t.lv===l)})),l=>LV.has(l),l=>{if(LV.has(l)){if(LV.size>1)LV.delete(l);else return;}else LV.add(l);MIX=null;paintPick();later(generate);});}
function setUnit(id,lvs,cb){U=unitById(id)||UNITS.find(has);const have=[...new Set(U.types.map(t=>t.lv))];LV=new Set((lvs||[]).filter(l=>have.includes(l)));if(!LV.size)LV=new Set(have);
 const w=++want;busy=true;MIX=null;items=[];paintPick();$('pages').innerHTML='';delete document.body.dataset.n;$('note').textContent='문제를 불러오는 중입니다.';
 loadFor([U],()=>{if(w!==want)return;busy=false;generate();if(cb)cb();});}
// 담은 줄을 빼면 만들어 둔 시험지에서도 바로 뺀다(남는 문제의 숫자는 그대로). r.m = 그 문항을 낸 담은 줄
const mixId=b=>b.u+'.'+b.l;
function dropEntries(out){if(!MIX||busy)return;const dead=new Set(out.map(mixId)),left=MIX.filter(b=>!dead.has(mixId(b)));if(left.length===MIX.length)return;
 if(!left.length){showAns=false;$('ans').textContent='정답지';document.body.dataset.screen='pick';setUnit(U.id,[...LV]);return;}
 const keep=new Set();for(const b of left){let need=b.n;const lv=b.l.split('').map(Number),u=unitById(b.u).id;
  // 표시가 있는 문항을 먼저, 주소로 되살린 문항(표시 없음)은 단원·단계로 고른다
  for(const marked of [true,false])for(const r of items){if(need<=0||keep.has(r))continue;if(marked?r.m!==mixId(b):(r.m!==undefined||itemUnit(r)!==u||!lv.includes(r.lv)))continue;keep.add(r);need--;}}
 items=items.filter(r=>keep.has(r));MIX=left;const a=showAns;showAns=false;render(true);if(a){showAns=true;render();}saveHash();fit();}
// 담기
function makeMix(list){const w=++want;busy=true;items=[];$('pages').innerHTML='';delete document.body.dataset.n;$('note').textContent='문제를 불러오는 중입니다.';
 document.body.dataset.screen='sheet';showAns=false;$('ans').textContent='정답지';
 loadFor(list.map(b=>unitById(b.u)),()=>{if(w!==want)return;busy=false;const now=new Set(CART.list().map(mixId));list=list.filter(b=>now.has(mixId(b)));if(!list.length)return setUnit(U.id,[...LV]);MIX=list;generate();$('view').scrollTop=0;document.querySelector('main').scrollTop=0;scrollTo(0,0);});}
const CART_API={key:'ggdHighCart1',
 current:()=>({u:U.id,l:[...LV].sort().join('')}),
 info:b=>{const u=unitById(b.u);return u&&b.l.split('').every(l=>u.types.some(t=>t.lv===+l))?{chip:u.subject,name:u.title}:null;},
 make:makeMix,removed:dropEntries};
$('n').onchange=()=>{MIX=null;later(generate);};$('again').onclick=()=>later(generate);
$('ans').onclick=()=>{showAns=!showAns;$('ans').textContent=showAns?'문제지':'정답지';render();saveHash();};
$('print').onclick=()=>window.print();$('go').onclick=()=>{document.body.dataset.screen='sheet';fit();};$('back').onclick=()=>{document.body.dataset.screen='pick';};
$('gk').onchange=()=>{document.body.classList.toggle('bw',$('gk').value==='bw');if(items.length)saveHash();};
function replace(i){if(busy)return;const cur=items[i],here=new Set(items.map(r=>r.t));
 const same=UNITOF[cur.t].types.filter(t=>t.lv===cur.lv),cand=[...shuffle(same.filter(t=>!here.has(t.id))),...shuffle(same.filter(t=>here.has(t.id)&&t.id!==cur.t)),...same.filter(t=>t.id===cur.t)],used=new Set(items.map(key));
 for(const t of cand){const r=draw(t,used);if(!r)continue;r.solo=cur.solo||group(r)!==group(cur);r.m=cur.m;items[i]=r;render();saveHash();return;}}
$('pages').onclick=e=>{const b=e.target.closest('.re');if(b)replace(+b.dataset.i);};
addEventListener('hashchange',()=>location.reload());
addEventListener('resize',fit);addEventListener('beforeprint',()=>$('pages').style.zoom=1);addEventListener('afterprint',fit);
// 주소 뒤 #u=단원id&lv=1,2&ans=1&gk=bw&n=&seed=&again=&re=번호 (확인용)
function start(){if(H0.get('ans')){showAns=true;$('ans').textContent='문제지';}if(H0.get('gk')){$('gk').value=H0.get('gk');$('gk').onchange();}if(H0.get('n'))$('n').value=H0.get('n');
 const T=H0.get('selftest');
 CART.init(CART_API);
 const after=()=>{for(let k=+H0.get('again')||0;k>0;k--)generate();if(H0.get('re'))replace(+H0.get('re')-1);
  if(H0.get('mobile'))document.body.dataset.screen=H0.get('mobile');
  const go=()=>{if(T==='sheet')sheettest();else if(T==='all')selftest();document.body.dataset.ready=1;};
  T?loadFor(UNITS.filter(u=>u.types.length),go):go();};
 if(!(H0.get('p')&&restore(H0.get('p'),after)))setUnit(H0.get('u'),(H0.get('lv')||'').split(',').map(Number),after);}
function report(o){const p=document.createElement('pre');p.id='st';p.textContent=JSON.stringify(o);document.body.appendChild(p);}
// 번호 순서(쪽 -> 왼쪽 단 -> 오른쪽 단, 위 -> 아래), 단 밖으로 잘림, 문항끼리 겹침
function checkPages(){const q=[...document.querySelectorAll('#pages .q')],PG=[...document.querySelectorAll('#pages .page')];let num=0,cut=0,lap=0,prev=null;
 if(q.length!==items.length)num++;
 const at=q.map((c,k)=>{const col=c.closest('.col'),pg=c.closest('.page'),r=c.getBoundingClientRect(),b=col.getBoundingClientRect();if(+c.querySelector('.no').textContent!==k+1)num++;
  const inner=[r,...[...c.querySelectorAll('.stem,.box,.base,.ch>div,.sol,.a')].map(e=>e.getBoundingClientRect())].filter(x=>x.width);if(inner.some(x=>x.left<b.left-2.5||x.right>b.right+1.5||x.bottom>b.bottom+2.5||x.top<b.top-3))cut++;
  const now=[PG.indexOf(pg),[...pg.querySelectorAll('.col')].indexOf(col),r.top];
  if(prev){const d=now[0]-prev[0]||now[1]-prev[1]||now[2]-prev[2];if(d<=0)num++;}prev=now;return {col,r};});
 for(let a=0;a+1<at.length;a++)if(at[a+1].col===at[a].col&&at[a].r.bottom-at[a+1].r.top>1)lap++;
 return num||cut||lap?'/번호'+num+'잘림'+cut+'겹침'+lap:'';}
// 전 생성기 검사: 생성기마다 seed 여러 개를 문제·정답으로 그려 오류·넘침·수식 축소를 모은다. #selftest=all&from=&cnt=&seeds=
function selftest(){const all=UNITS.flatMap(u=>u.types.map(t=>({t,u}))),from=+H0.get('from')||0,cnt=+H0.get('cnt')||all.length,S=+H0.get('seeds')||10,out=[];
 for(const {t,u} of all.slice(from,from+cnt)){U=u;LV=new Set([t.lv]);const o={id:t.id,n:0,k:1,bad:{}};$('n').value=8;
  for(let s=0;s<S;s++){const seed=s<3?[3101,7717,11][s]:Math.imul(s+17,2654435761)>>>0;let r;
   const hit=k=>{if(!o.bad[k])o.bad[k]=seed;};
   try{r=make(t,seed);}catch(e){hit('만들기:'+e.message.slice(0,60));continue;}
   try{if(r.figure)hit('그림(화면 미지원)');
    for(const a of [false,true]){showAns=a;items=[r];window.__err=0;render();const d=document.body.dataset,A=a?'정답':'문제';
     if(+d.err)hit(A+':수식오류');if(document.querySelector('#pages .katex br')||[...document.querySelectorAll('#pages .katex path')].some(p=>!p.getAttribute('d')||p.getAttribute('d').includes('<')))hit(A+':근호·기호 깨짐');if(+d.wide)hit(A+':가로넘침');if(+d.over)hit(A+':세로넘침');const c=checkPages();if(c)hit(A+':'+c);if(document.querySelector('#pages .q').style.zoom)hit(A+':단보다 긺');
     const text=[...document.querySelectorAll('#pages .q')].map(q=>{const x=q.cloneNode(true);x.querySelectorAll('.katex,.re').forEach(e=>e.remove());return x.textContent;}).join(' ');
     if(/undefined|NaN|Infinity|\[object|\\[a-zA-Z]|\$|\^|\{|\}_/.test(text.replace(/[{}](?=)/g,m=>m))&&/undefined|NaN|Infinity|\[object|\\[a-zA-Z]|\$|\^/.test(text))hit(A+':글 깨짐');
     if([...document.querySelectorAll('#pages .katex-mathml annotation')].some(e=>/NaN|undefined|Infinity/.test(e.textContent)))hit(A+':수식 값없음');
     o.k=Math.min(o.k,+d.mink);}
    o.n++;}catch(e){hit('화면:'+e.message.slice(0,60));}}
  out.push(o);}
 report({total:all.length,out});}
// 문제지 검사: 단원 x 단계 조합마다 문제 수·seed 를 바꿔 넘침·번호·중복·쪽 채움
function sheettest(){const out=[];let run=0;
 for(const u of UNITS.filter(has)){const have=[1,2,3,4].filter(l=>u.types.some(t=>t.lv===l));
  for(let mask=1;mask<1<<have.length;mask++){const lv=have.filter((l,k)=>mask>>k&1),n=[16,30,8,40,20,12][run%6],s=++run;counter=s*7919;U=u;LV=new Set(lv);items=[];$('n').value=n;showAns=false;const o={u:u.id,lv:lv.join(''),n,s};
   try{window.__err=0;generate();for(const a of ['Q','A','R']){if(a==='R'){showAns=false;render();replace(rand(items.length));replace(0);generate();}else if(a==='A'){showAns=true;render();}
     const d=document.body.dataset,c=checkPages();if(+d.err||+d.wide||+d.over||c)o.bad=(o.bad||'')+a+':e'+d.err+'w'+d.wide+'o'+d.over+c+' '+items.map(r=>r.t).join(',')+' ';
     if(a==='Q'){o.got=items.length;o.fill=d.fill;o.k=+d.mink;o.pages=+d.pages;o.dup=items.length-new Set(items.map(key)).size;}}}catch(e){o.bad='throw '+e.message;}out.push(o);}}
 report(out);}
// 글꼴을 다 받을 때까지 기다리되, 늦거나 멈추면 6초 뒤에는 먼저 화면을 그린다(빈 화면 방지). 한 번만 실행.
const onceFonts=(p,fn,ms)=>{let d=false;const g=()=>{if(!d){d=true;fn();}};p.then(g,g);setTimeout(g,ms);};
onceFonts(Promise.all(['400 16px GGDm','400 16px GGDi','400 16px GGDk','700 16px GGDk','400 17px KaTeX_Main','700 17px KaTeX_Main','italic 400 17px KaTeX_Math','400 17px KaTeX_AMS','400 17px KaTeX_Size1','400 17px KaTeX_Size2','400 17px KaTeX_Size3','400 17px KaTeX_Size4'].map(f=>document.fonts.load(f,'1x(+=A−'))),start,6000);

// ---- 문제마다 담기·해설보기 (pick.js)
PickUI.init({key:'ggdPick.high',max:80,
 info:t=>{const u=UNITOF[t];return u?{g:u.subject,gl:u.subject,label:u.subject+' '+u.title}:null;},
 find:(t,s)=>make(TYPE[t],parseInt(s,36)>>>0),
 ans:r=>ansHtml(r),
 href:(list,ids)=>'#u='+UNITOF[list[0].t].id+'&p='+ids.join('_')});
