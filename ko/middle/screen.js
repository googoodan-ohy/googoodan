const later=f=>requestAnimationFrame(()=>setTimeout(f,0));
const $=id=>document.getElementById(id);
const H0=new URLSearchParams(location.hash.slice(1));
let U,LV=new Set(),items=[],showAns=false,counter=(+H0.get('seed')||Date.now()%1000000)>>>0;
const nextSeed=()=>Math.imul(++counter,2654435761)>>>0;
const rand=n=>{let t=nextSeed();t^=t>>>15;t=Math.imul(t,2246822519)>>>0;t^=t>>>13;return (t>>>0)%n;};
const shuffle=a=>{const c=a.slice();for(let i=c.length-1;i>0;i--){const j=rand(i+1);[c[i],c[j]]=[c[j],c[i]];}return c;};
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
// ---- 단원: 대단원 하나에 생성기 묶음 여러 개
const RAW={};for(const u of UNITS)RAW[u.id]=u;
// 그림에 점 이름·길이가 빠져 풀 수 없는 유형은 내지 않는다(그림을 고치면 여기서 뺀다)
const HIDE=new Set(('f1_71_01_01_m1_f1c_u1_1_1_020 f1_71_01_02_m1_f1e_u1_1_3_020 f1_72_01_01_m1_f1c_u5_1_2_016 f1_72_01_01_m1_f1c_u5_1_3_014 f1_72_01_01_m1_f1e_u4_1_1_007 f1_72_01_01_m1_f1e_u4_1_1_020 f1_72_01_01_m1_f1i_u5_1_3_019 f1_72_01_02_m1_f11a_u4_1_1_009 f1_72_02_01_m1_f11a_u4_1_2_015 f1_72_02_01_m1_f1b_u4_1_1_014 f1_72_02_01_m1_f1b_u4_1_2_014 f1_72_02_01_m1_f1g_u4_1_1_014 f1_72_02_01_m1_f1g_u4_1_3_014 f1_72_02_01_m1_f1h_u4_1_1_013 f1_72_02_01_m1_f1h_u4_1_2_013 f1_72_02_01_m1_f1i_u5_1_2_014 f1_72_02_01_m1_f1i_u5_1_3_014 f1_72_02_01_m1_f1j_u4_1_2_013 f1_72_02_02_m1_f11a_u4_1_1_017 f1_72_02_02_m1_f1e_u4_1_1_016 f1_72_02_02_m1_f1f_u4_1_2_017 f1_72_03_01_m1_f11a_u5_1_1_006 f1_72_03_01_m1_f11a_u5_1_2_005 f1_72_04_02_m1_f1h_u5_2_3_014 f1_82_06_01_m2_f2c_u8_1_1_006 f1_82_06_01_m2_f2c_u8_1_3_005 f1_82_06_01_m2_f2e_u6_1_1_007 f1_82_06_01_m2_f2e_u6_1_3_007 f1_82_06_01_m2_f2f_u6_1_2_002 f1_82_06_01_m2_f2g_u7_1_3_005 f1_82_06_01_m2_f2i_u7_1_3_003').split(' '));
// 그림에 없는 기호를 묻는 문장, 「x+0」 표기를 바로잡는다
const TEXTFIX={
 f1_71_04_02_m1_f1c_u3_2_2_006:r=>{const f=t=>t.replace(/([a-z])\+0(?![\d.])/g,'$1');r.question=f(r.question);if(r.solution)r.solution=f(r.solution);if(r.explanation)r.explanation=f(r.explanation);},
 f1_72_03_01_m1_f1f_u5_1_1_005:r=>{const f=t=>t.split('\\angle x').join('\\angle BIC');r.question=f(r.question);if(r.solution)r.solution=f(r.solution);if(r.explanation)r.explanation=f(r.explanation);},
 f1_72_04_01_m1_f1g_u6_1_2_009:r=>{r.question='아래에 제시된 그림은 원뿔과 그 전개도이다. 전개도에서 부채꼴의 반지름의 길이를 $a\\,\\mathrm{cm}$, 호의 길이를 $b\\pi\\,\\mathrm{cm}$라 할 때, $a+b$의 값을 계산하여라.';}
};
// 눈검수에서 확인된 오류: 간단히 못 고치는 유형은 내지 않고, 문장·표기 오류는 만든 뒤 바로잡는다
const HIDE2=new Set(["f1_71_01_01_m1_f1h_u1_1_1_006", "c1m3expandn058", "f1_71_01_01_m1_f1f_u1_1_1_001", "f1_71_01_01_m1_f1h_u1_1_2_006", "f1_71_02_01_m1_f1b_u1_2_3_016", "f1_71_02_02_m1_f11a_u1_2_3_011", "f1_71_03_01_m1_f1c_u3_1_3_006", "f1_71_03_01_m1_f1e_u2_1_3_009", "f1_71_03_02_m1_f1f_u2_1_3_008", "f1_71_03_02_m1_f1i_u3_1_3_008", "f1_71_04_02_m1_f11a_u2_2_1_004", "f1_71_04_03_m1_f1g_u2_2_2_008", "f1_71_05_01_m1_f1j_u3_1_1_004", "f1_71_05_01_m1_f1j_u3_1_2_002", "f1_71_05_02_m1_f1h_u3_1_2_020", "f1_72_01_01_m1_f1b_u4_1_1_017", "f1_72_01_01_m1_f1b_u4_1_3_004", "f1_72_01_01_m1_f1b_u4_1_3_009", "f1_72_01_01_m1_f1g_u4_1_3_015", "f1_72_01_01_m1_f1j_u4_1_2_003", "f1_72_01_02_m1_f1e_u4_1_1_005", "f1_72_01_03_m1_f11a_u4_1_1_007", "f1_72_01_03_m1_f1h_u4_1_2_011", "f1_72_04_01_m1_f1b_u5_2_1_016", "f1_72_04_01_m1_f1e_u5_2_1_014", "f1_72_04_01_m1_f1f_u5_2_3_016", "f1_72_04_02_m1_f11a_u5_2_1_012", "f1_72_04_02_m1_f11a_u5_2_1_015", "f1_72_04_02_m1_f11a_u5_2_2_012", "f1_72_04_02_m1_f11a_u5_2_3_011", "f1_72_04_02_m1_f1d_u5_2_1_015", "f1_72_04_02_m1_f1d_u5_2_3_009", "f1_72_04_02_m1_f1d_u5_2_3_013", "f1_72_04_02_m1_f1e_u5_2_1_010", "f1_72_04_02_m1_f1e_u5_2_2_013", "f1_72_04_02_m1_f1e_u5_2_3_008", "f1_72_04_02_m1_f1f_u5_2_2_009", "f1_72_04_02_m1_f1g_u6_1_2_013", "f1_72_04_02_m1_f1g_u6_1_3_009", "f1_72_04_02_m1_f1g_u6_1_3_014", "f1_72_04_02_m1_f1h_u5_2_1_017", "f1_72_04_02_m1_f1h_u5_2_2_008", "f1_72_04_02_m1_f1h_u5_2_2_011", "f1_72_04_02_m1_f1h_u5_2_2_015", "f1_72_04_02_m1_f1h_u5_2_3_011", "f1_72_04_02_m1_f1i_u7_1_1_017", "f1_72_04_02_m1_f1i_u7_1_2_012", "f1_72_04_02_m1_f1i_u7_1_3_015", "f1_72_04_02_m1_f1j_u5_2_1_010", "f1_72_04_02_m1_f1j_u5_2_1_013", "f1_72_04_02_m1_f1j_u5_2_2_013", "f1_72_05_02_m1_f1b_u6_1_2_005", "f1_72_05_02_m1_f1b_u6_1_2_006", "f1_72_05_02_m1_f1d_u6_1_1_002", "f1_72_05_03_m1_f1f_u6_1_3_012", "f1_72_05_03_m1_f1h_u6_1_1_011", "f1_72_05_04_m1_f1j_u6_1_1_016", "f1_81_01_02_m2_f2g_u1_1_3_020", "f1_81_01_02_m2_f2j_u1_1_1_016", "f1_81_02_03_m2_f2a_u1_2_1_009", "f1_81_02_03_m2_f2a_u1_2_1_015", "f1_81_02_03_m2_f2a_u1_2_2_009", "f1_81_02_03_m2_f2a_u1_2_2_017", "f1_81_02_03_m2_f2c_u2_1_2_008", "f1_81_02_03_m2_f2d_u1_2_1_012", "f1_81_02_03_m2_f2g_u2_1_1_013", "f1_81_02_03_m2_f2h_u1_2_2_020", "f1_81_02_03_m2_f2i_u2_1_1_019", "f1_81_03_02_m2_f2a_u2_1_1_007", "f1_81_03_02_m2_f2a_u2_1_2_007", "f1_81_03_02_m2_f2c_u3_1_1_018", "f1_81_03_02_m2_f2c_u3_1_3_010", "f1_81_03_02_m2_f2d_u2_1_1_007", "f1_81_03_02_m2_f2d_u2_1_1_008", "f1_81_03_02_m2_f2d_u2_1_1_018", "f1_81_03_02_m2_f2e_u2_1_2_009", "f1_81_03_02_m2_f2e_u2_1_2_020", "f1_81_03_02_m2_f2f_u2_1_1_016", "f1_81_03_02_m2_f2h_u2_1_1_014", "f1_81_03_02_m2_f2h_u2_1_3_008", "f1_81_03_02_m2_f2i_u3_1_1_012", "f1_81_03_02_m2_f2j_u2_2_3_006", "f1_81_04_02_m2_f2d_u2_2_2_003", "f1_81_04_03_m2_f2g_u3_2_3_014", "f1_81_04_03_m2_f2j_u2_3_2_002", "f1_81_05_04_m2_f2a_u3_1_2_017", "f1_81_05_04_m2_f2d_u3_1_1_013", "f1_81_05_04_m2_f2e_u3_1_3_015", "f1_81_05_04_m2_f2g_u4_1_1_017", "f1_81_05_04_m2_f2i_u4_1_2_015", "f1_81_05_05_m2_f2b_u3_1_1_016", "f1_81_05_05_m2_f2f_u3_1_2_017", "f1_81_05_05_m2_f2g_u4_1_3_015", "f1_81_05_05_m2_f2j_u3_1_2_019", "f1_82_01_01_m2_f2i_u5_1_3_003", "f1_82_01_01_m2_f2j_u4_1_1_005", "f1_82_02_02_m2_f2a_u4_1_1_015", "f1_82_03_01_m2_f2a_u5_1_2_002", "f1_82_03_01_m2_f2i_u6_1_1_007", "f1_82_03_02_m2_f2a_u5_1_3_020", "f1_82_03_02_m2_f2h_u5_1_1_002", "f1_82_03_02_m2_f2i_u6_1_1_006", "f1_82_03_02_m2_f2i_u6_1_3_004", "f1_82_03_02_m2_f2j_u5_1_1_002", "f1_82_04_01_m2_f2f_u5_1_1_012", "f1_82_04_01_m2_f2h_u5_1_1_009", "f1_82_04_01_m2_f2i_u6_1_2_014", "f1_82_04_02_m2_f2a_u5_1_3_014", "f1_82_04_02_m2_f2c_u7_1_2_010", "f1_82_04_02_m2_f2f_u5_1_1_011", "f1_82_04_04_m2_f2i_u6_1_3_019", "f1_82_06_01_m2_f2c_u8_1_2_004", "f1_82_06_01_m2_f2d_u6_1_1_001", "f1_82_06_01_m2_f2e_u6_1_2_002", "f1_82_06_01_m2_f2f_u6_1_3_010", "f1_82_06_01_m2_f2g_u7_1_1_007", "f1_82_06_01_m2_f2g_u7_1_3_003", "f1_82_06_01_m2_f2j_u6_1_3_005", "f1_82_06_03_m2_f2b_u6_1_3_013", "f1_82_06_03_m2_f2b_u6_1_3_016", "f1_82_06_03_m2_f2c_u8_1_3_019", "f1_82_06_03_m2_f2d_u6_1_1_014", "f1_82_06_03_m2_f2d_u6_1_1_016", "f1_82_06_03_m2_f2d_u6_1_3_013", "f1_82_06_03_m2_f2d_u6_1_3_015", "f1_82_06_03_m2_f2e_u6_1_2_017", "f1_82_06_03_m2_f2f_u6_1_1_020", "f1_82_06_03_m2_f2f_u6_1_3_005", "f1_82_06_03_m2_f2f_u6_1_3_013", "f1_82_06_03_m2_f2g_u7_1_1_017", "f1_82_06_03_m2_f2g_u7_1_3_014", "f1_82_06_03_m2_f2h_u6_1_1_015", "f1_82_06_03_m2_f2h_u6_1_2_009", "f1_82_06_03_m2_f2h_u6_1_2_014", "f1_82_06_03_m2_f2i_u7_1_2_020", "f1_82_06_03_m2_f2j_u6_1_2_019", "f1_91_03_01_m3_f3g_u2_1_2_018", "f1_91_03_01_m3_f3g_u2_1_3_003", "f1_91_03_01_m3_f3h_u2_1_1_010", "f1_91_03_01_m3_f3h_u2_1_3_002", "f1_91_03_02_m3_f3a_u2_1_3_012", "f1_91_03_02_m3_f3c_u2_1_1_016", "f1_91_03_02_m3_f3f_u2_1_2_020", "f1_91_03_02_m3_f3g_u2_1_2_016", "f1_91_03_02_m3_f3j_u2_1_1_011", "f1_91_04_01_m3_f3a_u2_2_3_015", "f1_91_04_01_m3_f3g_u3_1_2_006", "f1_91_04_01_m3_f3h_u2_2_3_008", "f1_91_04_02_m3_f3a_u2_2_2_019", "f1_91_04_02_m3_f3a_u2_2_3_018", "f1_91_04_02_m3_f3e_u2_2_3_001", "f1_91_04_02_m3_f3f_u2_2_2_018", "f1_91_04_02_m3_f3i_u3_1_1_014", "f1_91_05_02_m3_f3b_u3_1_2_003", "m2syseq01", "x02m2quad08", "x18m3quadeqapp03", "constr10", "f1_71_05_01_m1_f1j_u3_1_2_003", "f1_72_01_01_m1_f1e_u4_1_1_007", "f1_72_01_01_m1_f1h_u4_1_2_018", "f1_72_01_02_m1_f11a_u4_1_1_009", "f1_72_02_01_m1_f1h_u4_1_2_013", "f1_72_04_02_m1_f1h_u5_2_3_014", "f1_82_04_01_m2_f2a_u5_1_1_013", "f1_91_03_02_m3_f3f_u2_1_1_009"]);
const EDITS={"f1_82_01_01_m2_f2e_u4_1_1_001":[["question","&lt;보기&gt;","<보기>",0]],"f1_82_03_01_m2_f2b_u5_1_2_007":[["solution","\\overline{AD}:\\overline{AB}=\\overline{AE}:\\overline{AC}","\\overline{AD}:\\overline{AC}=\\overline{AE}:\\overline{AB}",0],["solution","\\triangle ADE \\sim \\triangle ABC","\\triangle ADE \\sim \\triangle ACB",0]],"f1_81_02_03_m2_f2d_u1_2_3_010":[["solution","$$","$",0]],"x02m2quad05":[["question","서로 다른 것을","서로를",0]],"f1_71_02_02_m1_f1c_u2_1_2_001":[["choices","(\\$[+-]?\\d*[1245789]\\$)으로","$1로",1]],"f1_81_02_03_m2_f2d_u1_2_3_008":[["question","-1x\\^2","-x^2",1]],"f1_82_06_03_m2_f2c_u8_1_3_017":[["question","이 상자에서 [가-힣]+와 [가-힣]+가 차례로","이 상자에서 두 사람이 차례로",1]],"f1_82_06_03_m2_f2i_u7_1_1_016":[["question","\\n","\n",0]],"f1_72_03_02_m1_f11a_u5_1_1_017":[["question",",\\\\mathrm{cm}","\\,\\mathrm{cm}",1]],"f1_72_03_02_m1_f11a_u5_1_3_013":[["question",",\\\\mathrm{cm}","\\,\\mathrm{cm}",1],["solution",",\\\\mathrm{cm}","\\,\\mathrm{cm}",1]],"f1_82_06_01_m2_f2b_u6_1_2_002":[["question","가 되는 경우의 수","인 경우의 수",0]],"f1_91_03_02_m3_f3f_u2_1_1_013":[["question","(?<!\\d)1x","x",1]],"f1_91_05_01_m3_f3b_u3_1_2_002":[["question","-1x","-x",0]],"f1_72_03_02_m1_f1b_u5_1_3_018":[["question",",\\mathrm{cm}","\\,\\mathrm{cm}",0],["solution",",\\mathrm{cm}","\\,\\mathrm{cm}",0]],"h5coord03":[["question","이동 거리","출발점으로부터의 거리",0]],"f1_81_03_02_m2_f2c_u3_1_1_016":[["solution","-1x","-x",0],["question","\\+-","-",1]],"f1_81_03_02_m2_f2j_u2_2_1_011":[["solution","(?<!\\d)1x","x",1]],"f1_81_03_02_m2_f2d_u2_1_3_008":[["question","\\+-","-",1],["solution","\\b1x\\b","x",1]],"f1_72_05_03_m1_f1g_u7_1_2_011":[["question","\\,^{\\circ}","^{\\circ}",0],["solution","\\,^{\\circ}","^{\\circ}",0],["choices","\\,^{\\circ}","^{\\circ}",0],["question","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["choices","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["solution","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0]],"f1_72_05_03_m1_f1g_u7_1_2_010":[["question","\\,^{\\circ}","^{\\circ}",0],["solution","\\,^{\\circ}","^{\\circ}",0],["choices","\\,^{\\circ}","^{\\circ}",0],["question","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["choices","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["solution","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0]],"f1_72_05_02_m1_f1d_u6_1_2_001":[["question","\\,^{\\circ}","^{\\circ}",0],["solution","\\,^{\\circ}","^{\\circ}",0],["choices","\\,^{\\circ}","^{\\circ}",0],["question","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["choices","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["solution","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0]],"f1_72_05_02_m1_f1d_u6_1_2_002":[["question","\\,^{\\circ}","^{\\circ}",0],["solution","\\,^{\\circ}","^{\\circ}",0],["choices","\\,^{\\circ}","^{\\circ}",0],["question","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["choices","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["solution","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0]],"f1_72_05_02_m1_f1d_u6_1_2_003":[["question","\\,^{\\circ}","^{\\circ}",0],["solution","\\,^{\\circ}","^{\\circ}",0],["choices","\\,^{\\circ}","^{\\circ}",0],["question","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["choices","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0],["solution","\\,^{\\circ}\\mathrm{C}","^{\\circ}\\mathrm{C}",0]],"f1_81_02_03_m2_f2c_u2_1_3_018":[["solution","(?<!\\d)1x","x",1]],"f1_71_04_03_m1_f1h_u2_2_2_008":[["question","한 [가-힣]+ 댄스 스포츠 교실","한 댄스 스포츠 교실",1]],"f1_81_02_03_m2_f2d_u1_2_1_010":[["solution","\\$\\$","$",1]],"f1_81_03_02_m2_f2c_u3_1_3_014":[["question","x\\+\\-","x-",1],["question","x\\+0(?!\\d)","x",1],["solution","(?<!\\d)1x","x",1]],"f1_72_05_02_m1_f11a_u6_1_3_017":[["solution","\\dfrac{13}{50}=25\\%","\\dfrac{13}{50}=26\\%",0],["solution","\\dfrac{8}{50}=15\\%","\\dfrac{8}{50}=16\\%",0]],"f1_81_01_01_m2_f2g_u1_1_1_011":[["question","주어진 조건에서 ","",0]],"f1_91_03_02_m3_f3a_u2_1_3_017":[["question","(\\$\\(x-1\\)\\(x\\+\\d*[036]\\)\\$)로","$1으로",1],["question","(\\$\\(x\\+1\\)\\(x\\+\\d*[1245789]\\)\\$)으로","$1로",1]],"f1_81_04_03_m2_f2j_u2_3_1_019":[["question","다고 한다고 한다고 할 때","다고 할 때",0]],"f1_81_05_04_m2_f2f_u3_1_2_015":[["question","&lt;보기&gt;","<보기>",0]],"f1_71_01_02_m1_f1g_u1_1_2_004":[["solution","ㄴ, ㄷ, ㄹ(서로 다른 두 소수는 서로소, $1$은 모든 수와 서로소, 가장 작은 소수는 $2$)만 옳으므로 $3$개이다.","옳은 설명은 $3$개이다.",0]],"f1_81_03_02_m2_f2b_u2_1_1_010":[["solution","(?<!\\d)1x","x",1],["question","+-","-",0]],"f1_81_03_02_m2_f2f_u2_1_1_017":[["solution","-1x","-x",0],["question","+-","-",0]],"f1_81_01_01_m2_f2g_u1_1_2_005":[["question","\\n","\n",0]],"f1_81_03_02_m2_f2a_u2_1_3_011":[["solution","1x","x",0]],"f1_81_03_02_m2_f2c_u3_1_1_017":[["solution","-1x","-x",0]],"f1_81_01_02_m2_f2i_u1_1_3_016":[["question","\\n","\n",0]],"f1_81_01_01_m2_f2g_u1_1_1_008":[["question","\\n","\n",0]],"f1_81_03_01_m2_f2c_u3_1_3_007":[["choices","(?<![0-9])1x","x",1]],"f1_81_04_03_m2_f2h_u2_2_2_002":[["question","(?<![0-9])1x","x",1]],"f1_82_06_03_m2_f2b_u6_1_3_018":[["solution","\\$\\$=\\$([^$]+)\\$\\$","=$1$",1]],"f1_82_06_03_m2_f2c_u8_1_2_017":[["solution","\\$\\$=\\$([^$]+)\\$\\$","=$1$",1]],"f1_82_06_03_m2_f2c_u8_1_1_018":[["solution","\\$\\$=\\$([^$]+)\\$\\$","=$1$",1]],"f1_81_04_03_m2_f2g_u3_2_1_016":[["question","자루","개",0],["question","고르시오을(를) ","",0],["choices","자루","개",0],["solution","자루","개",0]],"f1_91_03_02_m3_f3f_u2_1_1_009":[["choices","\\+\\s*-1x","-x",1]],"f1_71_01_02_m1_f1b_u1_1_3_015":[["solution","(\\$\\d*[013678]\\$)와 서로소","$1과 서로소",1]],"f1_82_06_01_m2_f2a_u6_1_1_003":[["question","\\n","\n",0]]};
function applyEdits(r,id){const L=EDITS[id];if(!L||r.edited)return r;r.edited=1;for(const [f,a,b,x] of L){const g=t=>typeof t!=='string'?t:x?t.replace(new RegExp(a,'g'),b):t.split(a).join(b);if(f==='choices'){if(r.choices)r.choices=r.choices.map(g);}else r[f]=g(r[f]);}return r;}
for(const id of HIDE2)HIDE.add(id);
const BOOK=BOOK_ALL.map(g=>{const types=[],obj={};for(const s of g.subs)for(const id in RAW[s].types){const lv=RAW[s].types[id];if(lv<=4&&!HIDE.has(id)){types.push({id,lv,sub:s});obj[id]=lv;}}return {...g,list:types,types:obj,title:g.big};});
const SUBOF={},UNITOF={};for(const g of BOOK)for(const t of g.list){SUBOF[t.id]=t.sub;UNITOF[t.id]=g;}
// 담아서 만든 문제지: MIX = 묶음 목록(없으면 고른 단원 하나)
let MIX=null;
const itemUnit=r=>UNITOF[r.t].id;
const unitsOf=L=>[...new Set(L)];
function loadUnits(L,cb){const q=L.slice();const go=()=>q.length?loadUnit(q.shift(),go):cb();go();}
// ---- 파일 읽기
const done={},wait={};
function loadScript(src,cb){if(done[src])return cb();if(wait[src])return void wait[src].push(cb);wait[src]=[cb];const s=document.createElement('script');s.src=src;
 s.onload=()=>{done[src]=1;const q=wait[src];delete wait[src];q.forEach(f=>f());};s.onerror=()=>{delete wait[src];s.remove();$('note').textContent='문제를 불러오지 못했습니다. 인터넷 연결을 확인하고 새로고침해 주세요.';};document.body.appendChild(s);}
function loadSub(id,cb){const u=RAW[id];const gen=()=>loadScript('gen/'+id+'.js?v='+u.v,()=>{if(!u.applied){if(u.words)GROUPS.filter(g=>g.types.some(t=>t.id in u.types)).forEach(g=>WORDS_GEN.apply(g));u.applied=1;}
  u.fig?loadScript('fig/'+id+'.js?v='+u.v,cb):cb();});u.words?loadScript('words.js?v='+WORDS_V,gen):gen();}
function loadUnit(g,cb){const L=g.subs.slice();const go=()=>L.length?loadSub(L.shift(),go):cb();go();}
// ---- 글·수식
const pair=p=>(p.match(/\\left(?![a-z])/g)||[]).length===(p.match(/\\right(?![a-z])/g)||[]).length?p:p.replace(/\\(left|right)(?![a-z])/g,'');
// 수식 안의 길이 단위는 바로 세운다(cm^3 같은 표기)
const units=p=>p.split(/(\\(?:text|mathrm)\{[^{}]*\})/).map((x,i)=>i%2?x:x.replace(/(^|[^a-zA-Z\\])(cm|mm|km)(?![a-zA-Z])/g,'$1\\mathrm{$2}')).join('');
const tex=p=>katex.renderToString(units(pair(p)).replace(/(\^\{?)?\\frac(?![a-zA-Z])/g,(m,h)=>h?m:'\\dfrac'),{throwOnError:false,strict:'ignore',output:'html'});
const rich=t=>bookText(String(t)).split('$').map((p,i)=>i%2?'<span class="m">'+tex(p)+'</span>':esc(p).replace(/\n/g,'<br>')).join('');
// 수식 한 덩이가 칸보다 넓으면 그 수식만 줄인다
function shrinkMath(d){for(const m of d.querySelectorAll('.m')){m.style.fontSize='';const P=m.parentElement.closest('div'),c=getComputedStyle(P),room=P.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight);let w=0;m.querySelectorAll('.base').forEach(b=>w=Math.max(w,b.getBoundingClientRect().width/(+($('pages').style.zoom)||1)));
 if(room>0&&w>room){const k=Math.max(.5,room/w*.97);m.style.fontSize=k+'em';m.dataset.k=k.toFixed(2);}}}
// ---- 그림
let figN=0;
function halo(svg){svg=String(svg).replace(/<text\b([^>]*)>/g,(m,a)=>/paint-order|\/$/.test(a)?m:'<text'+a.replace(/\sstroke(-width|-linejoin)?="[^"]*"/g,'')+' stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round" paint-order="stroke">');if(!/<g\b|<defs\b/.test(svg)){const T=[];svg=svg.replace(/<text\b[\s\S]*?<\/text>/g,m=>{T.push(m);return'';}).replace(/<\/svg>\s*$/,()=>T.join('')+'</svg>');}return svg;}
const safe=s=>typeof s==='string'&&s.startsWith('<svg')&&!/<script|<foreignObject|\son\w+=|href=["'](?!#)/i.test(s);
// 표·여러 그래프처럼 HTML 로 온 그림(그 안의 $수식$ 은 조판한다)
function htmlFig(f){if(/<script|<iframe|<img|<foreignObject|\son\w+=|href=/i.test(f)||/NaN|undefined|Infinity/.test(f))throw new Error('그림 불량');return '<div class="htmlfig">'+f.replace(/\$([^$<>]+)\$/g,(m,p)=>'<span class="m">'+tex(p)+'</span>')+'</div>';}
function figSvg(r){const f=r.figure;if(!f)return '';try{if(typeof f==='string'&&/^<(table|div)\b/.test(f))return htmlFig(f);let v=f.tool?halo(window.FIGS[SUBOF[r.t]](f.tool,JSON.parse(JSON.stringify(f.input)))):f;
 if(!safe(v)||/NaN|undefined|Infinity/.test(v))throw new Error('그림 불량');v=GGD_THEME.paint(v,f.tool);const n=++figN;return v.replace(/(\sid="|url\(#|href="#)/g,'$1f'+n+'-');}catch(e){window.__err++;return '<span class="bad">그림 오류</span>';}}
// 그림 속 보통 글자(중앙값)가 어느 문항에서나 같은 크기가 되도록
const FS=15;
function fitFig(box,maxW,maxH){const t=box.querySelector('.htmlfig');if(t){t.style.zoom='';t.style.width=maxW+'px';const k=Math.min(1,maxH*1.6/t.offsetHeight);if(k<1)t.style.zoom=k;return 1;}
 const s=box.querySelector('svg');if(!s)return 1;
 if(!s.dataset.fit){const v=s.viewBox.baseVal;const w=v&&v.width||parseFloat(s.getAttribute('width'))||300,h=v&&v.height||parseFloat(s.getAttribute('height'))||200;
  if(!s.getAttribute('viewBox'))s.setAttribute('viewBox','0 0 '+w+' '+h);
  s.removeAttribute('width');s.removeAttribute('height');s.style.cssText='width:'+w+'px;height:'+h+'px';
  const sz=[...s.querySelectorAll('text')].filter(t=>t.textContent.trim()).map(t=>parseFloat(getComputedStyle(t).fontSize)).sort((a,b)=>a-b),med=sz.length?sz[sz.length>>1]:0;
  for(const e of s.querySelectorAll('rect')){const f=(e.getAttribute('fill')||'').toLowerCase(),st=e.getAttribute('stroke');if((!st||st==='none')&&/^(#fff|#ffffff|white|none|transparent)$/.test(f)){const b=e.getBBox();if(b.width>=w*.9&&b.height>=h*.9)e.style.display='none';}}
  let b=null;try{b=s.getBBox();}catch(e){}
  let W=w,H=h;if(b&&b.width>5&&b.height>5){const p=7;W=b.width+2*p;H=b.height+2*p;s.setAttribute('viewBox',[b.x-p,b.y-p,W,H].join(' '));}
  s.dataset.fit=[med,W,H].join(' ');}
 const [med,w,h]=s.dataset.fit.split(' ').map(Number);
 let k=med?FS/med:Math.min(1,300/w);const want=k;k=Math.min(k,maxW/w,maxH/h)*.8;
 s.style.width=(w*k)+'px';s.style.height=(h*k)+'px';readable(s,k);box.dataset.need=Math.round(w*want);return med?k/want:1;}
// 넓은 그림은 줄여도 글자는 10px 아래로 안 가게, 보기 기호가 축 이름 y 와 겹치면 왼쪽으로 비킨다
function readable(s,k){const T=[...s.querySelectorAll('text')];
 // 글자마다 그려지는 흰 테두리가 앞 글자를 지우지 않게 가늘게
 for(const t of T){if(t.getAttribute('paint-order')==='stroke')t.setAttribute('stroke-width','1.6');
  // 축 단위(km 등)는 바로 세운다
  if(/^(km|cm|mm)$/.test(t.textContent))t.style.fontStyle='normal',t.setAttribute('font-style','normal');}
 if(k<.65)for(const t of T)if(parseFloat(getComputedStyle(t).fontSize)*k<10)t.style.fontSize=(10/k)+'px';
 const Y=T.filter(t=>t.textContent.trim()==='y');if(!Y.length)return;
 for(const t of T){const x=t.textContent.trim(),jamo=/^[ㄱ-ㅎ]\.?$/.test(x);if(!jamo&&!/^\([가-마]\)$/.test(x))continue;const a=t.getBoundingClientRect();for(const y of Y){const b=y.getBoundingClientRect(),o=Math.min(a.right,b.right)-Math.max(a.left,b.left);
   if(o>0&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)){t.setAttribute('transform','translate('+((jamo?b.left-a.right-2:b.right-a.left+4)/k)+' 0)');break;}}}}
// ---- 문항 꼴: 발문(지시문)과 식을 나눠, 같은 지시문은 한 번만 쓴다. h 식 한 줄, f 그 밖
const M1='^\\$([^$]+)\\$';
const RULES=[
 ['[을를] 계산하세요\\.?$','다음을 계산하세요.'],
 ['[을를] 계산한 값을 (구하|고르)세요\\.?$','다음을 계산한 값을 $2세요.'],
 ['의 계산 결과를 고르세요\\.?$','다음의 계산 결과를 고르세요.'],
 ['[을를] 간단히 (?:한 것을|한 식을) 고르세요\\.?$','다음 식을 간단히 한 것을 고르세요.'],
 ['[을를] 간단히 하세요\\.?$','다음 식을 간단히 하세요.'],
 ['[을를] 전개한 (?:것을|식을) 고르세요\\.?$','다음 식을 전개한 것을 고르세요.'],
 ['[을를] 전개하세요\\.?$','다음 식을 전개하세요.'],
 ['[을를] 인수분해한 (?:것을|식을) 고르세요\\.?$','다음 식을 인수분해한 것을 고르세요.'],
 ['[을를] 인수분해하세요\\.?$','다음 식을 인수분해하세요.']
].map(([p,t])=>[new RegExp(M1+p),t]);
const SOLVE=/^(?:다음 )?((?:일차|이차|연립)?(?:방정식|부등식)) \$([^$]+)\$[을를] 푸세요\.?$/;
const PURE=/^\$[^$]+\$$/;
function classify(r){const L=r.question.split('\n').filter(x=>x.trim());let instr=L[0],rest=L.slice(1);
 if(L.length===1){let m;for(const [re,t] of RULES)if(m=L[0].match(re)){instr=t.replace('$2',m[2]||'');rest=['$'+m[1]+'$'];break;}
  if(m=L[0].match(SOLVE)){instr='다음 '+m[1]+(/식$/.test(m[1])?'을':'을')+' 푸세요.';rest=['$'+m[2]+'$'];}}
 else if(/^다음 .*(세요|시오)\.?$/.test(instr)&&!/\$/.test(instr))instr=instr.replace(/\s+/g,' ');
 if(!r.figure&&rest.length===1&&PURE.test(rest[0])&&/(세요|시오)\.?$/.test(instr)){const e=rest[0].slice(1,-1),len=e.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,(m,a,b)=>a.length>b.length?a:b).replace(/\\(left|right)/g,'').replace(/\\[a-z]+/g,'x').replace(/[ {}^_]/g,'').length;
  return {kind:'h',instr,rest,cols:r.choices||len>15||/begin/.test(e)?1:2};}
 return {kind:'f',instr,rest,cols:1};}
const N='①②③④⑤';
const vis=x=>String(x).replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,(m,a,b)=>a.length>b.length?a:b).replace(/\\(left|right)/g,'').replace(/\\[a-zA-Z]+/g,'x').replace(/[$ {}^_]/g,'').length;
function choiceHtml(r){const L=Math.max(...r.choices.map(vis));const k=L<=4?'k5':L<=8?'k3':L<=16?'k2':'k1';
 return '<div class="ch '+k+'">'+r.choices.map((x,i)=>'<div>'+N[i]+' '+rich(x)+'</div>').join('')+'</div>';}
const solHtml=r=>'<div class="sol">'+rich(r.solution)+'</div>';
const answerText=a=>{a=String(a).replace(/^-(?=\d)/,'−');return a.includes('\\')&&!a.includes('$')?rich('$'+a+'$'):rich(a);};
const ansHtml=r=>'<div class="ans"><span class="a">정답 '+(r.choices?N[r.answer-1]:answerText(r.answer))+'</span>'+solHtml(r)+'</div>';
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
function cell(r,no,grouped){const d=document.createElement('div'),L=r.L;d.className='q'+(L.kind==='h'?' calc':'');d.dataset.t=r.t;if(r.s!==undefined)d.dataset.s=(r.s>>>0).toString(36);d.dataset.kind=L.kind;
 let h=grouped?'':'<div class="stem">'+rich(L.instr)+'</div>';
 if(L.kind==='h')h+='<div class="expr">'+rich(L.rest[0])+'</div>';
 else if(L.rest.length)h+=L.rest.length===1&&PURE.test(L.rest[0])?'<div class="expr">'+rich(L.rest[0])+'</div>':'<div class="box">'+L.rest.map(rich).join('<br>')+'</div>';
 if(r.svg)h+='<div class="fig">'+r.svg+'</div>';
 if(r.choices)h+=choiceHtml(r);
 if(showAns)h+=ansHtml(r);else if(L.kind==='h'&&!r.choices)h+='<div class="work"></div>';
 d.innerHTML='<span class="no">'+no+'</span><div class="qb">'+h+'</div><button class="re" hidden aria-hidden="true" tabindex="-1"></button>'+(r.lv?'<span class="lvt">'+r.lv+'단계</span>':'');fixMinus(d);fixFig(d);return d;}
// 2단 편집: 단 폭 348, 반 칸 2열(사이 14), 번호 자리 29
const COL=348,colW=c=>(c===2?(COL-14)/2:COL)-29,FIGH=300,WIDEN=.64;
function fixChoices(el){for(const c of el.querySelectorAll('.ch')){const D=[...c.children];for(const d of D)d.style.whiteSpace='nowrap';
 const bad=()=>c.scrollWidth>c.clientWidth+1||D.some(d=>d.scrollWidth>d.clientWidth+1);
 const wrapped=()=>D.some(d=>Math.abs(d.offsetTop-D[0].offsetTop)>14);
 if(c.classList.contains('k5')&&wrapped()){c.style.columnGap='11px';if(wrapped()){c.style.columnGap='';c.className='ch k3';}}
 if(c.classList.contains('k3')&&bad())c.className='ch k2';
 if(c.classList.contains('k2')&&bad())c.className='ch k1';if(c.classList.contains('k1')&&bad())for(const d of D)d.style.whiteSpace='';}}
const wider=d=>[...d.querySelectorAll('.qb,.expr,.ch>div,.stem,.box,.sol')].some(e=>e.scrollWidth>e.clientWidth+2);
const make1=(t,s)=>{const r=REG[t].make(t,s);r.t=t;r.s=s;return r;};
// 문항을 만들고 반 칸에 들어가는지 잰다
function fixParenJosa(s){if(typeof s!=='string'||s.indexOf('(')<0)return s;const F={'은(는)':['은','는'],'는(은)':['은','는'],'이(가)':['이','가'],'가(이)':['이','가'],'을(를)':['을','를'],'를(을)':['을','를'],'과(와)':['과','와'],'와(과)':['과','와'],'(으)로':['으로','로'],'(이)':['이','']};
const end=(t)=>{const fr=t.match(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{[^{}]*\}\s*\$$/);const u=(fr?fr[1]:t).replace(/\\(?:text|mathrm|left|right|circ)/g,'').match(/[0-9A-Za-z\u3260-\u327B\uAC00-\uD7A3](?=[^0-9A-Za-z\u3260-\u327B\uAC00-\uD7A3]*$)/);if(!u)return null;const c=u[0];if(/[0-9]/.test(c))return '013678'.includes(c)?('178'.includes(c)?8:1):0;if(/[A-Za-z]/.test(c))return /[lr]/i.test(c)?8:(/[mn]/i.test(c)?1:0);if(c>='\u3260'&&c<='\u326D')return 1;if(c>='\u326E'&&c<='\u327B')return 0;return (c.charCodeAt(0)-0xAC00)%28;};
return s.replace(/(\$[^$]*\$|[0-9A-Za-z\u3260-\u327B\uAC00-\uD7A3]['’」』\)\]]*)[ ]?(은\(는\)|는\(은\)|이\(가\)|가\(이\)|을\(를\)|를\(을\)|과\(와\)|와\(과\)|\(으\)로|\(이\)(?=라))/g,(a,w,j)=>{const e=end(w);if(e===null)return a;const has=j==='(으)로'?(e!==0&&e!==8):e!==0;return w+F[j][has?0:1];});}
function fixReportedText(r){if(r)for(const k of ['stem','question','solution','choices'])if(r[k])r[k]=Array.isArray(r[k])?r[k].map(fixParenJosa):fixParenJosa(r[k]);
 const fix=t=>{
  if(typeof t!=='string')return t;
  const hasBatchim=name=>{const c=name.charCodeAt(name.length-1)-0xAC00;return c>=0&&c<=11171&&c%28!==0;};
  return t.replace(/다음과 같이 주어진 문제에서\s*/g,'')
   .replace(/\s*\(정답을 구하여라\.\)/g,'')
   .replace(/\[;\]/g,'[]')
   .replace(/(?<![0-9])1([a-z])(?=\^?\{?2?\}?|\b)/g,'$1')
   .replace(/표준편차을/g,'표준편차를').replace(/표준편차은/g,'표준편차는')
   .replace(/편차을/g,'편차를')
   .replace(/이다\.이다\./g,'이다.')
   .replace(/찬솔와/g,'찬솔과').replace(/태현가/g,'태현이가')
   .replace(/태현는/g,'태현은').replace(/현진는/g,'현진이는')
   .replace(/동현는/g,'동현은').replace(/동현가/g,'동현이가')
   .replace(/(\$?)(\d+)(\$?)(을|를)(?=\s*(?:만족시키는|더한|곱한|뺀|나눈|근호|과|의))/g,(_,open,n,close,particle)=>{
    const last=Number(n)%10,hasBatchim=Number(n)%10===0||[1,3,6,7,8].includes(last);
    return open+n+close+(hasBatchim?'을':'를');
   })
   .replace(/([가-힣]{2,3})(?:은|는)(?= 청소년 문화 센터)/g,(_,n)=>n+(hasBatchim(n)?'은':'는'))
   .replace(/([가-힣]{2,3})(?:은|는)(?= \$\d+\$살이다)/g,(_,n)=>n+(hasBatchim(n)?'은':'는'))
   .replace(/([가-힣]{2,3})(?:은|는)(?= 슈퍼에서)/g,(_,n)=>n+(hasBatchim(n)?'은':'는'))
   .replace(/([가-힣]{2,3})(?:이|가)(?= 산 \$)/g,(_,n)=>n+(hasBatchim(n)?'이':'가'))
   .replace(/([가-힣]{2,3})(과|와) ([가-힣]{2,3})(이|가)(?= 다음과 같이 대화하였다)/g,(_,a,p,b,q)=>a+(hasBatchim(a)?'과':'와')+' '+b+(hasBatchim(b)?'이':'가')
   )
   .replace(/(표준편차|분산|편차)(은|는|이|가|을|를|과|와)/g,(_,n,p)=>{
    const b=hasBatchim(n),pair={은:b?'은':'는',는:b?'은':'는',이:b?'이':'가',가:b?'이':'가',을:b?'을':'를',를:b?'을':'를',과:b?'과':'와',와:b?'과':'와'};
    return n+pair[p];
   });
 };
 for(const k of ['question','solution','explanation'])r[k]=fix(r[k]);
 if(Array.isArray(r.choices))r.choices=r.choices.map(fix);
}
function prepare(r){applyEdits(r,r.t);if(TEXTFIX[r.t]&&!r.fixed){r.fixed=1;TEXTFIX[r.t](r);}fixReportedText(r);r.lv=UNITOF[r.t].types[r.t];r.L=classify(r);r.svg=figSvg(r);if(r.svg.startsWith('<div class="htmlfig"'))r.L.cols=1;
 if(r.L.cols===2){const m=$('meas'),keep=showAns,w=colW(2);let ok=true;for(const a of [false,true]){showAns=a;m.style.width=(w+29)+'px';m.innerHTML='';const d=cell(r,88,false);m.appendChild(d);
   if([...d.querySelectorAll('.m .base')].some(b=>b.getBoundingClientRect().right>d.getBoundingClientRect().right+1))ok=false;}
  showAns=keep;m.innerHTML='';if(!ok)r.L.cols=1;}return r;}
const key=r=>r.question+JSON.stringify(r.figure||'')+(r.choices&&(!/[0-9]/.test(r.question)||/옳|아닌|보기|다음 중/.test(r.question))?[...r.choices].sort().join():'');
function draw(t,used){for(let k=0;k<120;k++){let r;try{r=make1(t.id,nextSeed());}catch(e){continue;}if(CART.awkward(r))continue;if(used.has(key(r)))continue;used.add(key(r));return prepare(r);}return null;}
const group=r=>r.L.kind+r.L.cols+r.L.instr;
const groupable=r=>!r.solo&&(r.L.kind==='h'||!!r.svg||r.L.rest.length>0);
const calc=r=>r.L.kind==='h'&&r.L.cols===2;
// 고른 단계를 돌아가며, 단계 안 유형은 직전 시험지에 없던 것부터. 유형을 모두 쓴 뒤에만 되풀이한다
// 한 단원에서 n 문항
function pick(unit,lvs,n,used,here,prev){
  const levels=shuffle(lvs).map(lv=>({order:shuffle(unit.list.filter(t=>t.lv===lv)).sort((a,b)=>prev.has(a.id)-prev.has(b.id)),i:0})).filter(l=>l.order.length);
  const out=[],familyCount=new Map();let miss=0,li=0,round=1;
  const family=id=>String(id).replace(/_\d{3}$/,'');
  const take=r=>{here.add(key(r));used.add(key(r));out.push(r);const f=family(r.t);familyCount.set(f,(familyCount.get(f)||0)+1);};
  while(out.length<n&&levels.length&&miss<200){if(levels.every(l=>l.i>=round*l.order.length))round++;
   const l=levels[li++%levels.length];if(l.i>=round*l.order.length)continue;const t=l.order[l.i++%l.order.length];
   if((familyCount.get(family(t.id))||0)>=2&&unit.list.some(x=>lvs.includes(x.lv)&&(familyCount.get(family(x.id))||0)<2))continue;
  const r=draw(t,used)||draw(t,here);if(!r){miss++;continue;}
  const have=out.some(x=>group(x)===group(r));take(r);
  // 작은 계산 문항은 한 묶음(2열 4개)을 한 번에
  if(calc(r)&&!have&&n-out.length>=3){let k=1;const pool=shuffle(unit.list.filter(x=>x.lv===t.lv));
   for(let m=0;k<4&&m<pool.length*2;m++){const p=pool[m%pool.length],q=draw(p,used);if(q&&group(q)===group(r)&&(familyCount.get(family(q.t))||0)<2){take(q);k++;}else if(q)used.delete(key(q));}}}
 return arrange(out);}
const wanted=()=>MIX?MIX.reduce((a,b)=>a+b.n,0):+$('n').value;
let busy=false;
function generate(){if(busy)return;const used=new Set(items.map(key)),here=new Set(),prev=new Set(items.map(r=>r.t));
 items=MIX?MIX.flatMap(b=>pick(unitById(b.u),b.l.split('').map(Number),b.n,used,here,prev).map(r=>(r.m=b.u+'.'+b.l,r))):pick(U,[...LV],+$('n').value,used,here,prev);
 const a=showAns;showAns=false;render('',true);if(a){showAns=true;render('');}saveHash();}
// 낮은 단계부터. 같은 지시는 붙인다. 혼자 남은 반 칸 문항은 단 폭으로
function arrange(list){for(const r of list)r.solo=false;const out=[];
 for(const lv of [1,2,3,4]){const g=new Map();let u=0;for(const r of shuffle(list.filter(x=>x.lv===lv))){const k=groupable(r)?group(r):'s'+(u++);if(!g.has(k))g.set(k,[]);g.get(k).push(r);}
  const G=[...g.values()];for(const v of G)if(v.length===1){v[0].solo=true;v[0].L.cols=1;}
  for(const v of shuffle(G))out.push(...v);}
 return out;}
function blocks(){const B=[];let i=0;const run=i=>{let j=i+1;if(groupable(items[i]))while(j<items.length&&groupable(items[j])&&group(items[j])===group(items[i]))j++;return j-i;};
 while(i<items.length){const n=run(i),cols=items[i].L.cols;
  if(n>1){const g={n,text:items[i].L.instr};for(let s=0;s<n;s+=cols){const list=items.slice(i+s,i+Math.min(s+cols,n));B.push({cols:list.length<cols?1:cols,list,g,first:s===0});}i+=n;}
  else{B.push({cols:1,list:[items[i]]});i++;}}
 return B;}
// 문제지 머리: 한 단원이면 그 단원, 여럿이면 「중2 수학 모음」
function head(){const one=a=>[...new Set(a)];if(!MIX)return {em:'중'+U.grade+' '+U.sem+'학기',name:U.big,lv:[...LV]};
 const G=MIX.map(b=>unitById(b.u)),lv=one(MIX.flatMap(b=>b.l.split('').map(Number)));
 if(one(G).length===1)return {em:'중'+G[0].grade+' '+G[0].sem+'학기',name:G[0].big,lv};
 const g=one(G.map(x=>x.grade));return {em:g.length===1?'중'+g[0]:'중학',name:'수학 모음',lv};}
const title=()=>{const h=head(),L=h.lv.sort().join('·'),t=h.name==='수학 모음'?h.em+' '+h.name:h.em.slice(0,2)+' '+h.name;return t+(L?' · '+L+'단계':'');};
// pack: 시험지를 처음 짤 때만, 쪽 끝에 안 들어가는 줄 대신 뒤의 짧은 줄을 당겨 온다(그 순서가 번호가 되고 정답지도 같다)
function render(msg,pack){const box=$('pages');box.innerHTML='';box.style.zoom=1;$('note').textContent=msg||(items.length&&items.length<wanted()?'서로 다른 문제가 '+items.length+'개까지만 나옵니다.':'');
 let body,page=0,side=1,minK=1,no=0;const order=[],heads=new Map();
 const add=()=>{if(!side){side=1;body=body.nextElementSibling;return;}side=0;page++;const p=document.createElement('div');p.className='page';
  p.innerHTML='<div class="ph"><h1><em>'+head().em+'</em>'+esc(head().name)+(showAns?' 정답':'')+'</h1><span>'+(page===1&&!showAns?'이름 ______________      월      일':'')+'</span></div><div class="body"><div class="col"></div><div class="col"></div></div><div class="pf"><b>googoodan<i>.com</i> · 중등단원평가</b><span>'+page+'</span></div>';
  box.appendChild(p);body=p.querySelector('.col');};
 const over=()=>body.scrollHeight>body.clientHeight+1;
 const rp=()=>document.body.classList.contains('rpon');
 const place=b=>{const el=document.createElement('div');el.className='blk';const row=document.createElement('div');row.className='row c'+b.cols;el.appendChild(row);
  let head=null;if(b.g&&(b.first||(!side&&!body.children.length))){head=document.createElement('div');head.className='gh';head.innerHTML='<i>00 ~ 00</i><span>'+rich(b.g.text)+'</span>';fixMinus(head);el.prepend(head);}
  b.list.forEach((r,k)=>row.appendChild(cell(r,no+k+1,!!b.g)));
  body.appendChild(el);fixChoices(el);shrinkMath(el);
  b.list.forEach((r,k)=>{const c=row.children[k],fg=c.querySelector('.fig');if(fg){const w=colW(b.cols);let q=fitFig(fg,w,FIGH);
   // 단 폭에서 글자가 작아지는 그림은 번호 자리까지 넓힌다(단추들 아래에서 시작)
   if(b.cols===1&&q<WIDEN){fg.classList.add('wide');q=fitFig(fg,COL,FIGH);const need=rp()?76:54,top=fg.getBoundingClientRect().top-c.getBoundingClientRect().top;if(top<need)fg.style.marginTop=(8+need-top)+'px';}
   c.dataset.k=q.toFixed(2);}});
  return {el,head};};
 const shrink=(el,floor)=>{for(const c of el.querySelectorAll('.q')){const s=c.querySelector('.fig svg'),e=body.scrollHeight-body.clientHeight;if(!s||e<=0)continue;const h=parseFloat(s.style.height),w=parseFloat(s.style.width),q=+c.dataset.k||1,f=Math.max(Math.min(1,floor/q),(h-e-2)/h);if(f<1){s.style.height=h*f+'px';s.style.width=w*f+'px';c.dataset.k=(q*f).toFixed(2);}}};
 const fits=b=>{const p=place(b);if(over())shrink(p.el,12/FS);if(over()){p.el.remove();return null;}return p;};
 const commit=(b,p)=>{if(b.g){if(!heads.has(b.g))heads.set(b.g,{a:no+1,H:[]});if(p.head)heads.get(b.g).H.push(p.head);}
  for(const c of p.el.querySelectorAll('.q')){c.querySelector('.re').dataset.i=no++;if(c.dataset.k)minK=Math.min(minK,+c.dataset.k);}order.push(...b.list);};
 const Q=blocks();if(Q.length)add();
 while(Q.length){const b=Q[0];let p=fits(b);
  if(!p&&body.children.length){let found=false;
   if(pack&&!(b.g&&!b.first))for(let k=1;k<Math.min(Q.length,16)&&!found;k++){const c=Q[k];if(c.g&&c.g.n>c.list.length)continue;if(c.list[0].lv>b.list[0].lv+1||itemUnit(c.list[0])!==itemUnit(b.list[0]))continue;
    const t=fits(c);if(t){commit(c,t);Q.splice(k,1);found=true;}}
   if(found)continue;add();continue;}
  if(!p){p=place(b);shrink(p.el,.4);if(over()){const s=p.el.querySelector('.sol');if(s){s.style.fontSize='10.5px';s.style.lineHeight='1.45';shrinkMath(p.el);}}}
  commit(b,p);Q.shift();}
 items=order;for(const [g,v] of heads)for(const h of v.H)h.querySelector('i').textContent=v.a+' ~ '+(v.a+g.n-1);
 const P=[...box.querySelectorAll('.col')],used=p=>[...p.children].reduce((a,c)=>a+c.offsetHeight,0),fill=P.map(p=>Math.round(100*used(p)/p.clientHeight));
 P.forEach((p,i)=>{const left=p.clientHeight-used(p);if(left>0&&p.children.length){const x=Math.min(left/p.children.length,i<P.length-2?260:40);const e=Math.max(0,Math.floor(x)-1);for(const c of p.children)c.style.paddingBottom=((c===p.lastElementChild?28:50)+e)+'px';}});
 // 번호를 채운 뒤 몇 px 넘치는 단은 문항 사이에서 그만큼만 줄인다
 for(const p of P){const d=p.scrollHeight-p.clientHeight,c=[...p.children];if(d>0&&d<=8&&c.length>1){const each=Math.ceil(d/(c.length-1));for(const e of c.slice(0,-1))e.style.paddingBottom=(parseFloat(getComputedStyle(e).paddingBottom)-each)+'px';}}
 let wide=0,tall=0;for(const q of box.querySelectorAll('.q'))if(wider(q))wide++;
 for(const p of P)if(p.scrollHeight>p.clientHeight+1)tall++;
 Object.assign(document.body.dataset,{n:items.length,uniq:new Set(items.map(key)).size,wide,over:tall,pages:page,err:window.__err,mink:minK.toFixed(2),fill:fill.join(',')});fit();}
function fit(){const w=$('view').clientWidth-24;$('pages').style.zoom=w>0?Math.min(1,w/794):1;}
// ---- 선택: 학년 -> 학기 -> 대단원 -> 단계
function btns(box,list,on,cb){box.innerHTML='';for(const x of list){const b=document.createElement('button');b.textContent=x.label;b.className=on(x.v)?'on':'';b.disabled=!!x.off;b.setAttribute('aria-pressed',on(x.v));b.onclick=()=>cb(x.v);box.appendChild(b);}}
const has=g=>g.list.length>0;
const first=(g,s)=>BOOK.find(u=>has(u)&&u.grade===g&&u.sem===s)||BOOK.find(u=>has(u)&&u.grade===g);
function paintPick(){btns($('grades'),[1,2,3].map(g=>({v:g,label:'중'+g,off:!BOOK.some(u=>has(u)&&u.grade===g)})),g=>g===U.grade,g=>setUnit(first(g,U.sem).id));
 btns($('sems'),[1,2].map(s=>({v:s,label:s+'학기',off:!BOOK.some(u=>has(u)&&u.grade===U.grade&&u.sem===s)})),s=>s===U.sem,s=>setUnit(first(U.grade,s).id));
 btns($('units'),BOOK.filter(g=>g.grade===U.grade&&g.sem===U.sem).map(g=>({v:g.id,label:g.big+(has(g)?'':' (준비 중)'),off:!has(g)})),id=>id===U.id,id=>setUnit(id));
 btns($('levels'),[1,2,3,4].map(l=>({v:l,label:l+'단계',off:!U.list.some(t=>t.lv===l)})),l=>LV.has(l),l=>{if(LV.has(l)){if(LV.size>1)LV.delete(l);else return;}else LV.add(l);MIX=null;paintPick();later(generate);});}
// 옛 주소의 단원 이름(m1_factor)은 그 단원이 든 대단원으로
const unitById=id=>BOOK.find(g=>has(g)&&(g.id===id||g.subs.includes(id)));
let want=0;
function setUnit(id,lv,cb){const w=++want;busy=true;MIX=null;U=unitById(id)||BOOK.find(has);const have=[...new Set(U.list.map(t=>t.lv))];LV=new Set((lv||[]).filter(l=>have.includes(l)));if(!LV.size)LV=new Set(have);
 items=[];paintPick();$('pages').innerHTML='';delete document.body.dataset.n;$('note').textContent='문제를 불러오는 중입니다.';loadUnit(U,()=>{if(w!==want)return;busy=false;$('note').textContent='';cb?cb():generate();});}
function hashStr(){return 'u='+U.id+'&l='+[...LV].sort().join(',')+'&n='+$('n').value+'&p='+items.map(r=>r.t+'.'+r.s.toString(36)+'!'+(r.solo?'s':'')+r.L.cols).join('_')+(MIX?'&m='+CART.encode(MIX):'')+(showAns?'&ans=1':'')+($('gk').value==='bw'?'&gk=bw':'');}
function saveHash(){try{history.replaceState(null,'','#'+hashStr());}catch(e){}}
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function load(h,cb){const H=new URLSearchParams(h);
 const ids=[];{const raw=H.get('p')||'',re=/([^.!]+)\.([0-9a-z]+)(?:!([^_]*))?(?:_|$)/g;let m,pos=0;while(pos<raw.length&&(m=re.exec(raw))&&m.index===pos){ids.push([m[1],m[2],m[3]]);pos=re.lastIndex;}}
 const known=ids.filter(a=>own(UNITOF,a[0])),mix=CART.decode(H.get('m'));
 // 문항이 모두 한 단원이면 왼쪽 선택도 그 단원으로(옛 주소·신고 주소)
 const only=unitsOf(known.map(a=>UNITOF[a[0]]));
 const u0=!mix.length&&only.length===1?only[0]:unitById(H.get('u')||'')||only[0]||BOOK.find(has);
 if([...$('n').options].some(o=>o.value==H.get('n')))$('n').value=H.get('n');showAns=H.get('ans')=='1';$('ans').textContent=showAns?'시험지':'정답지';
 if(H.get('gk')){$('gk').value=H.get('gk');$('gk').onchange();}
 setUnit(u0.id,(H.get('l')||'').split(',').map(Number),()=>{const w=want;busy=true;
  loadUnits(unitsOf([...known.map(a=>UNITOF[a[0]]),...mix.map(b=>unitById(b.u))]),()=>{if(w!==want)return;busy=false;MIX=mix.length?mix:null;
  const p=known;
  if(p.length){items=p.slice(0,CART.MAX).map(([t,s,f])=>{const r=prepare(make1(t,parseInt(s,36)>>>0));if(f){r.solo=f[0]==='s';r.L.cols=+f.slice(-1)||r.L.cols;}return r;});document.body.dataset.screen='sheet';render(p.length<ids.length?'주소에 있는 문제 가운데 일부는 지금 낼 수 없어 빼고 보여 드립니다.':'');}
  else{generate();if(ids.length)$('note').textContent='주소에 있는 문제는 지금 낼 수 없어 새 문제를 만들었습니다.';}
  if(cb)cb();});});}
function replace(i){if(busy)return;const cur=items[i],here=new Set(items.map(r=>r.t));
 const same=UNITOF[cur.t].list.filter(t=>t.lv===cur.lv),cand=[...shuffle(same.filter(t=>!here.has(t.id))),...shuffle(same.filter(t=>here.has(t.id)&&t.id!==cur.t)),...same.filter(t=>t.id===cur.t)],used=new Set(items.map(key));
 const done=()=>{render('');saveHash();};
 if(calc(cur))for(const t of [same.find(t=>t.id===cur.t),...shuffle(same)]){const r=draw(t,used);if(r&&group(r)===group(cur)){r.m=cur.m;items[i]=r;return done();}}
 for(const t of cand){const r=draw(t,used);if(!r)continue;r.L.cols=1;r.solo=cur.solo||!(cur.L.cols===1&&group(r)===group(cur));r.m=cur.m;items[i]=r;return done();}}
$('n').onchange=()=>{MIX=null;later(generate);};$('again').onclick=()=>later(generate);
$('ans').onclick=()=>{showAns=!showAns;$('ans').textContent=showAns?'시험지':'정답지';render('');saveHash();};
$('print').onclick=()=>window.print();$('go').onclick=()=>{document.body.dataset.screen='sheet';fit();scrollTo(0,0);};$('back').onclick=()=>{document.body.dataset.screen='pick';};
$('gk').onchange=()=>{const bw=$('gk').value==='bw';document.body.classList.toggle('bw',bw);document.body.dataset.gk=bw?'bw':'color';if(items.length)saveHash();};
$('pages').onclick=e=>{const b=e.target.closest('.re');if(b)replace(+b.dataset.i);};
addEventListener('resize',fit);addEventListener('beforeprint',()=>$('pages').style.zoom=1);addEventListener('afterprint',fit);
addEventListener('hashchange',()=>load(location.hash.slice(1)));
// 글꼴을 다 받을 때까지 기다리되, 늦거나 멈추면 6초 뒤에는 먼저 화면을 그린다(빈 화면 방지). 한 번만 실행.
const onceFonts=(p,fn,ms)=>{let d=false;const g=()=>{if(!d){d=true;fn();}};p.then(g,g);setTimeout(g,ms);};
onceFonts(Promise.all(['400 16px GGDm','400 16px GGDi','400 16px GGDk','700 16px GGDk'].map(f=>document.fonts.load(f,'1x−')).concat([...document.fonts].filter(f=>/(KaTeX_(Main|Math|AMS|Size[1-4])|GGDi)/.test(f.family)).map(f=>f.load())).map(p=>p.catch(()=>{}))),()=>{CART.init(CART_API);load(location.hash.slice(1),()=>document.body.dataset.ready=1);},6000);
// 담은 줄을 빼면 만들어 둔 시험지에서도 바로 뺀다(남는 문제의 숫자는 그대로). r.m = 그 문항을 낸 담은 줄
const mixId=b=>b.u+'.'+b.l;
function dropEntries(out){if(!MIX||busy)return;const dead=new Set(out.map(mixId)),left=MIX.filter(b=>!dead.has(mixId(b)));if(left.length===MIX.length)return;
 if(!left.length){showAns=false;$('ans').textContent='정답지';document.body.dataset.screen='pick';setUnit(U.id,[...LV]);return;}
 const keep=new Set();for(const b of left){let need=b.n;const lv=b.l.split('').map(Number),u=unitById(b.u).id;
  // 표시가 있는 문항을 먼저, 주소로 되살린 문항(표시 없음)은 단원·단계로 고른다
  for(const marked of [true,false])for(const r of items){if(need<=0||keep.has(r))continue;if(marked?r.m!==mixId(b):(r.m!==undefined||itemUnit(r)!==u||!lv.includes(r.lv)))continue;keep.add(r);need--;}}
 items=items.filter(r=>keep.has(r));MIX=left;const a=showAns;showAns=false;render('',true);if(a){showAns=true;render('');}saveHash();fit();}
// 담기
function makeMix(list){const w=++want;busy=true;items=[];$('pages').innerHTML='';delete document.body.dataset.n;$('note').textContent='문제를 불러오는 중입니다.';
 document.body.dataset.screen='sheet';showAns=false;$('ans').textContent='정답지';
 loadUnits(unitsOf(list.map(b=>unitById(b.u))),()=>{if(w!==want)return;busy=false;const now=new Set(CART.list().map(mixId));list=list.filter(b=>now.has(mixId(b)));if(!list.length)return setUnit(U.id,[...LV]);MIX=list;generate();$('view').scrollTop=0;document.querySelector('main').scrollTop=0;scrollTo(0,0);});}
const CART_API={key:'ggdMidCart1',
 current:()=>({u:U.id,l:[...LV].sort().join('')}),
 info:b=>{const g=BOOK.find(x=>x.id===b.u&&has(x));return g&&b.l.split('').every(l=>g.list.some(t=>t.lv===+l))?{chip:'중'+g.grade,name:g.big}:null;},
 make:makeMix,removed:dropEntries};

// ---- 문제마다 담기·해설보기 (pick.js)
PickUI.init({key:'ggdPick.mid',max:80,
 info:t=>{const g=UNITOF[t];return g?{g:'m'+g.grade,gl:'중등 '+g.grade+'학년',label:'중'+g.grade+'-'+g.sem+' '+g.big}:null;},
 find:(t,s)=>{if(!REG[t]||!UNITOF[t])return null;return prepare(make1(t,parseInt(s,36)>>>0));},
 ans:r=>ansHtml(r),
 href:(list,ids)=>'#u='+UNITOF[list[0].t].id+'&p='+ids.join('_')});
