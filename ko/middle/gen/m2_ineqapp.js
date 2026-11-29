(()=>{})();

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  const SC_ROUND = [
    ['청계산 등산로', '올라갈', '내려올', '등산'], ['북한산 둘레길', '올라갈', '내려올', '산행'], ['관악산 산책로', '올라갈', '내려올', '등산'],
    ['남산 순환로', '올라갈', '내려올', '산책'], ['도봉산 등산로', '올라갈', '내려올', '등산'], ['수락산 산길', '올라갈', '내려올', '산행'],
    ['인왕산 성곽길', '올라갈', '내려올', '등산'], ['아차산 생태길', '올라갈', '내려올', '산책'], ['광교산 등산로', '올라갈', '내려올', '등산'],
    ['무등산 탐방로', '올라갈', '내려올', '산행'], ['계룡산 산책길', '올라갈', '내려올', '등산'], ['팔공산 둘레길', '올라갈', '내려올', '산행'],
    ['소백산 자락길', '올라갈', '내려올', '등산'], ['지리산 둘레길', '올라갈', '내려올', '산행'], ['설악산 탐방로', '올라갈', '내려올', '등산'],
    ['한강 자전거길', '갈', '돌아올', '왕복'], ['호수공원 산책로', '갈', '돌아올', '산책'], ['수목원 탐방로', '갈', '돌아올', '탐방'],
    ['생태공원 둘레길', '갈', '돌아올', '산책'], ['해안 산책로', '갈', '돌아올', '왕복'], ['강변 조깅 코스', '갈', '돌아올', '왕복'],
    ['숲길 트레킹 코스', '갈', '돌아올', '트레킹'], ['저수지 둘레길', '갈', '돌아올', '산책'], ['시민공원 산책길', '갈', '돌아올', '산책'],
    ['자연휴양림 산책로', '갈', '돌아올', '산책'], ['대나무숲 산책길', '갈', '돌아올', '탐방'], ['메타세쿼이아 길', '갈', '돌아올', '산책'],
    ['억새밭 탐방로', '갈', '돌아올', '탐방'], ['편백나무 숲길', '갈', '돌아올', '산책'], ['계곡 탐방로', '올라갈', '내려올', '탐방'],
    ['전망대 오르막길', '올라갈', '내려올', '왕복'], ['산성 탐방로', '올라갈', '내려올', '탐방']
  ];

  ;

  ;

  T.push({
    id: 'm2ineqappc01',
    gen(R) {
      const sc = R.pick(SC_ROUND);
      const v1 = R.int(2, 5), v2 = v1 + R.int(1, 4), t = R.int(2, 6);
      const ans = `$\\frac{x}{${v1}} + \\frac{x}{${v2}} \\le ${t}$`;
      const w = [
        `$\\frac{x}{${v1}} + \\frac{x}{${v2}} \\ge ${t}$`,
        `$${v1}x + ${v2}x \\le ${t}$`,
        `$\\frac{x}{${v2}} - \\frac{x}{${v1}} \\le ${t}$`,
        `$\\frac{2x}{${v1 + v2}} \\le ${t}$`,
        `$${v1}x + ${v2}x \\ge ${t}$`
      ];
      const ch = H.choices(R, ans, w);
      return {
        scene: sc[0],
        question: `${sc[0]}에서 ${sc[3]}${H.josa(sc[3], '을를')} 하는데 ${sc[1]} 때는 시속 $${v1}$km로, ${sc[2]} 때는 같은 길을 시속 $${v2}$km로 걸어서 전체 걸리는 시간을 $${t}$시간 이내로 하려고 합니다. 출발점에서 $x$km 떨어진 지점까지 갔다 온다고 할 때, 문제의 뜻에 맞는 부등식을 고르세요.`,
        choices: ch.choices,
        answer: ch.answer,
        solution: `${sc[1]} 때 걸리는 시간은 $\\frac{x}{${v1}}$시간, ${sc[2]} 때 걸리는 시간은 $\\frac{x}{${v2}}$시간이고 전체 시간이 $${t}$시간 이내이므로 부등식은 $\\frac{x}{${v1}} + \\frac{x}{${v2}} \\le ${t}$이다.`
      };
    }
  });

  ;

  ;

  ;

  ;

  ;

  ;

  return {
    unit: 'm2_ineqapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2ineqappc01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  T.push({
    id: 'x09m2ineqapp01',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const b = R.int(5, 16) * 2;
        const h = R.int(6, 20);
        const S = (b * h) / 2;
        const isSum = R.int(0, 1) === 1;
        const ans = isSum ? b + h : h;
        const question = isSum
          ? `넓이가 $${S}$제곱센티미터 이상인 삼각형이 있습니다. 이 삼각형의 밑변의 길이가 $${b}$cm일 때, 밑변의 길이와 높이의 합은 최소 몇 cm인지 구하세요.`
          : `삼각형의 넓이를 $${S}$제곱센티미터 이상으로 만들려고 합니다. 밑변의 길이가 $${b}$cm일 때, 이 삼각형의 높이의 최솟값은 몇 cm인지 구하세요.`;
        const solution = `삼각형의 높이를 $x$cm라 하면 넓이는 $\\frac{1}{2}\\times ${b}\\times x=${b / 2}x$제곱센티미터이다. $${b / 2}x\\ge ${S}$에서 $x\\ge ${h}$이므로 ${isSum ? `밑변의 길이와 높이의 합의 최솟값은 $${b}+${h}=${ans}$cm` : `높이의 최솟값은 $${ans}$cm`}이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 2) {
        const w = R.int(8, 22);
        const h = R.int(6, 20);
        const P = 2 * (w + h);
        const askSum = R.int(0, 1) === 1;
        const ans = askSum ? w + h : h;
        const question = askSum
          ? `둘레의 길이가 $${P}$cm 이상인 직사각형의 가로의 길이가 $${w}$cm일 때, 가로의 길이와 세로의 길이의 합은 최소 몇 cm인지 구하세요.`
          : `직사각형의 둘레의 길이를 $${P}$cm 이상이 되게 하려고 합니다. 가로의 길이가 $${w}$cm일 때, 세로의 길이는 최소 몇 cm이어야 하는지 구하세요.`;
        const solution = `세로의 길이를 $x$cm라 하면 둘레의 길이는 $2\\left(${w}+x\\right)$cm이다. $2\\left(${w}+x\\right)\\ge ${P}$에서 $${w}+x\\ge ${w + h}$, $x\\ge ${h}$이므로 ${askSum ? `가로의 길이와 세로의 길이의 합은 최소 $${w}+${h}=${ans}$cm` : `세로의 길이는 최소 $${ans}$cm`}이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 3) {
        const d = R.int(4, 15) * 2;
        const h = R.int(8, 25);
        const w = h + d;
        const P = 2 * (w + h);
        const askW = R.int(0, 1) === 1;
        const ans = askW ? w : h;
        const question = askW
          ? `가로의 길이가 세로의 길이보다 $${d}$cm 더 긴 직사각형의 둘레의 길이가 $${P}$cm 이상일 때, 이 직사각형의 가로의 길이는 최소 몇 cm인지 구하세요.`
          : `둘레의 길이가 $${P}$cm 이상인 직사각형이 있습니다. 가로의 길이가 세로의 길이보다 $${d}$cm만큼 더 길 때, 세로의 길이의 최솟값은 몇 cm인지 구하세요.`;
        const solution = askW
          ? `가로의 길이를 $x$cm라 하면 세로의 길이는 $\\left(x-${d}\\right)$cm이다. $2\\left(x+x-${d}\\right)\\ge ${P}$에서 $4x-${2 * d}\\ge ${P}$, $4x\\ge ${P + 2 * d}$이므로 $x\\ge ${w}$이다. 따라서 가로의 길이는 최소 $${ans}$cm이다.`
          : `세로의 길이를 $x$cm라 하면 가로의 길이는 $\\left(x+${d}\\right)$cm이다. $2\\left(x+x+${d}\\right)\\ge ${P}$에서 $4x+${2 * d}\\ge ${P}$, $4x\\ge ${P - 2 * d}$이므로 $x\\ge ${h}$이다. 따라서 세로의 길이의 최솟값은 $${ans}$cm이다.`;
        return { question, answer: ans, solution };
      } else {
        const h = R.int(3, 10) * 2;
        const a = R.int(4, 15);
        const b = R.int(4, 15);
        const S = ((a + b) * h) / 2;
        const askSum = R.int(0, 1) === 1;
        const ans = askSum ? a + b : b;
        const question = askSum
          ? `높이가 $${h}$cm이고 윗변의 길이가 $${a}$cm인 사다리꼴의 넓이를 $${S}$제곱센티미터 이상으로 만들려고 합니다. 이때 윗변과 아랫변의 길이의 합은 최소 몇 cm이어야 하는지 구하세요.`
          : `사다리꼴의 넓이가 $${S}$제곱센티미터 이상이고 높이가 $${h}$cm, 윗변의 길이가 $${a}$cm일 때, 아랫변의 길이의 최솟값은 몇 cm인지 구하세요.`;
        const solution = `아랫변의 길이를 $x$cm라 하면 사다리꼴의 넓이는 $\\frac{1}{2}\\times\\left(${a}+x\\right)\\times ${h}=${h / 2}\\left(${a}+x\\right)$제곱센티미터이다. $${h / 2}\\left(${a}+x\\right)\\ge ${S}$에서 $${a}+x\\ge ${a + b}$, $x\\ge ${b}$이므로 ${askSum ? `윗변과 아랫변의 길이의 합은 최소 $${a + b}$cm` : `아랫변의 길이의 최솟값은 $${b}$cm`}이다.`;
        return { question, answer: ans, solution };
      }
    }
  });

  ;

  ;

  ;

  ;

  ;

  ;

  ;

  return {
    unit: 'm2_ineqapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x09m2ineqapp01"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const SP = (q) => typeof q !== 'string' ? q : q.split(String.fromCharCode(92,32)).join(' ').replace(new RegExp(String.fromCharCode(92,92)+'(times|div|le|ge|pm|angle|triangle)(?=[a-su-zA-Z0-9]{1}(?![a-z]))','g'), String.fromCharCode(92)+'$1 ');
const END = (q) => typeof q !== 'string' ? q : q.replace(/(나타내|써넣으|고치)세요/g, (m, v) => v === '써넣으' ? m : v === '고치' ? '고쳐 보세요' : '나타내어 보세요').replace(/푸세요/g, '풀어 보세요');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = SP(END(TX(r.question))); r.solution = SP(r.solution); if (r.choices) r.choices = r.choices.map(SP); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(c => TX(typeof c === 'string' && !c.includes('$') && new RegExp(String.fromCharCode(92,92)+'(frac|sqrt|times|overline|angle|pi)').test(c) && !/[가-힣]/.test(c) ? '$' + c + '$' : c)); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); const I = r.figure && r.figure.input; if (I) { const same = (x, y) => x !== undefined && x === y; if ([...[].concat(I.dims || []), ...[].concat(I.ticks || []), ...[].concat(I.segments || [])].some(d => same(d.from, d.to) || same(d[0], d[1])) || [].concat(I.angles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2)) || [].concat(I.rightAngles || []).some(g => same(g.p1, g.p2) || same(g.vertex, g.p1) || same(g.vertex, g.p2))) throw new Error('점 이름 겹침'); const L = (I.pointLabels || []).map(x => typeof x === 'string' ? x : x.point); if (I.points && new Set(L).size !== L.length) throw new Error('점 이름 겹침'); } if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
const T = [];


const SC_ADD = [
['사과','개','상자',800,1500],['쿠키','개','상자',1200,1000],['사탕','개','바구니',600,2500],['장미','송이','포장지',500,1000],
['배','개','상자',1500,2000],['초콜릿','개','상자',700,1200],['도넛','개','상자',1100,800],['귤','개','바구니',400,1500],
['백합','송이','바구니',900,2000],['튤립','송이','포장지',700,1200],['마카롱','개','상자',1500,1500],['호두과자','개','봉투',300,500],
['키위','개','상자',900,1500],['자두','개','바구니',600,1200],['복숭아','개','상자',1800,2500],['망고','개','상자',2500,3000],
['머핀','개','상자',1400,1000],['타르트','개','상자',1600,1500],['젤리','봉지','바구니',500,1000],['과자','봉지','상자',900,1200],
['연필','자루','필통',500,2000],['볼펜','자루','케이스',800,1500],['지우개','개','상자',400,1000],['색연필','자루','케이스',600,1800],
['비누','개','상자',1000,1500],['양말','켤레','상자',1500,1000],['손수건','장','상자',1200,1200],['수건','장','상자',2000,2000],
['떡','개','상자',700,1500],['약과','개','바구니',500,1500],['식빵','봉지','봉투',1800,200],['음료수','캔','상자',900,1000]
];

;

;

;

;

;

;

;

;


T.push({
id: 'm2ineqapp01', gen(R) {
const mode = R.int(0, 2);
if (mode === 0) {
const a = R.int(2, 8), b = R.int(1, 15), cnt = R.int(3, 8);
const isAdd = R.int(0, 1) === 1;
const c = isAdd ? a * cnt + b + R.int(1, a - 1) : a * cnt - b + R.int(1, a - 1);
const text = `어떤 자연수의 ${a}배에 ${H.m(b, '을를')} ${isAdd ? '더하면' : '빼면'} ${c}보다 작다.`;
const rhs = isAdd ? c - b : c + b;
return {
question: `다음을 만족시키는 자연수는 모두 몇 개인지 구하세요.\n${text}`,
answer: cnt,
solution: `어떤 자연수를 $x$라 하면 $${a}x${isAdd ? '+' : '-'}${b} < ${c}$에서 $${a}x < ${rhs}$이다. 이를 만족시키는 자연수는 $1$부터 $${cnt}$까지 모두 $${cnt}$개이다.`
};
} else if (mode === 1) {
const a = R.int(2, 9), b = R.int(5, 25), ans = R.int(4, 15);
const c = a * (ans - 1) + b + R.int(0, a - 1);
return {
question: `어떤 정수의 ${a}배에 ${H.m(b, '을를')} 더한 수는 ${c}보다 크다고 한다. 이를 만족시키는 정수 중에서 가장 작은 수를 구하세요.`,
answer: ans,
solution: `어떤 정수를 $x$라 하면 $${a}x+${b} > ${c}$에서 $${a}x > ${c - b}$이므로 가장 작은 정수는 $${ans}$이다.`
};
} else {
const a1 = R.int(2, 5), a2 = a1 + R.int(2, 4);
const b1 = R.int(3, 12), b2 = R.int(3, 12);
const isSmall = R.int(0, 1) === 1;
const diff = a2 - a1, sumB = b1 + b2;
const q = Math.floor(sumB / diff);
const ans = isSmall ? q + 1 : (sumB % diff === 0 ? q - 1 : q);
if (ans < 1) return this.gen(R);
return {
question: `어떤 자연수의 ${a1}배에 ${H.m(b1, '을를')} 더한 수가 어떤 자연수의 ${a2}배에서 ${H.m(b2, '을를')} 뺀 수보다 ${isSmall ? '작다고' : '크다고'} 할 때, 어떤 자연수 중 가장 ${isSmall ? '작은' : '큰'} 수를 구하세요.`,
answer: ans,
solution: `어떤 자연수를 $x$라 하면 $${a1}x+${b1} ${isSmall ? '<' : '>'} ${a2}x-${b2}$에서 $${diff}x ${isSmall ? '>' : '<'} ${sumB}$이므로 구하는 자연수는 $${ans}$이다.`
};
}
}
});


;


T.push({
id: 'm2ineqapp03', gen(R) {
const mode = R.int(0, 2);
const sc = R.pick(SC_ADD);
const [item, unit, box, p, boxP] = sc;
const ans = R.int(4, 15);
const rem = R.int(0, 3) * 100;
const tot = p * ans + boxP + rem;
if (mode === 0) {
const cor = `$${p}x+${boxP} \\le ${tot}$`;
const wr = [
`$${p}x+${boxP} < ${tot}$`, `$${p}x+${boxP} \\ge ${tot}$`,
`$${boxP}x+${p} \\le ${tot}$`, `$${p}x-${boxP} \\le ${tot}$`
];
const ch = H.choices(R, cor, wr);
return {
question: `한 ${unit}에 ${p}원인 ${item}${H.josa(item, '을를')} ${boxP}원짜리 ${box}에 담아서 ${tot}원 이하의 금액으로 사려고 한다. ${item}의 개수를 $x$라 할 때, 알맞은 부등식을 고르세요.`,
choices: ch.choices, answer: ch.answer, scene: item,
solution: `${item} $x$${unit}의 값 $${p}x$원에 ${box} 값 $${boxP}$원을 더한 금액이 $${tot}$원 이하이므로 ${cor}이다.`
};
} else if (mode === 1) {
return {
question: `한 ${unit}에 ${p}원인 ${item}${H.josa(item, '을를')} ${boxP}원짜리 ${box}에 담아 전체 금액이 ${tot}원 이하가 되게 하려고 할 때, ${item}${H.josa(item, '은는')} 최대 몇 ${unit}까지 살 수 있는지 구하세요.`,
answer: ans, scene: item,
solution: `${item}${H.josa(item, '을를')} $x$${unit} 산다고 하면 $${p}x+${boxP} \\le ${tot}$에서 $${p}x \\le ${tot - boxP}$, $x \\le ${H.frac(tot - boxP, p)}$이므로 최대 $${ans}$${unit}까지 살 수 있다.`
};
} else {
const wItem = R.pick([100, 150, 200, 250, 300]), wBox = R.pick([400, 450, 500, 600]);
const maxCnt = R.int(5, 16);
const totG = wItem * maxCnt + wBox + R.int(0, wItem - 10);
return {
question: `한 개에 ${wItem}g인 ${item}${H.josa(item, '을를')} 무게가 ${wBox}g인 ${box}에 넣은 후 전체 무게가 ${totG}g을 넘지 않게 하려고 할 때, ${box}에 넣을 수 있는 ${item}${H.josa(item, '은는')} 최대 몇 개인지 구하세요.`,
answer: maxCnt, scene: item,
solution: `${item}${H.josa(item, '을를')} $x$개 넣는다고 하면 $${wItem}x+${wBox} \\le ${totG}$에서 $${wItem}x \\le ${totG - wBox}$이므로 최대 $${maxCnt}$개까지 넣을 수 있다.`
};
}
}
});


;


;


;


;


T.push({
id: 'm2ineqapp08', gen(R) {
const mode = R.int(0, 3);
if (mode === 0) {
const base = R.int(4, 15) * 2, h = R.int(5, 18);
const area = (base * h) / 2;
const isAtLeast = R.int(0, 1) === 1;
const word = isAtLeast ? '이상' : '이하', op = isAtLeast ? '\\ge' : '\\le';
return {
question: `밑변의 길이가 $${base}$cm인 삼각형의 넓이가 $${area}$$\text{cm}^{2}$ ${word}이 되게 하려면 높이는 몇 cm ${word}이어야 하는지 구하세요.`.replace('\\text{cm}', 'cm'),
answer: h, scene: '삼각형',
solution: `삼각형의 높이를 $x$cm라 하면 $\\frac{1}{2} \\times ${base} \\times x ${op} ${area}$에서 $x ${op} ${h}$이므로 높이는 $${h}$cm ${word}이어야 한다.`
};
} else if (mode === 1) {
const w = R.int(8, 25), h = R.int(6, 20);
const P = 2 * (w + h);
return {
question: `가로의 길이가 $${w}$cm인 직사각형이 있다. 이 직사각형의 둘레의 길이가 $${P}$cm 이상이 되게 하려면 세로의 길이는 몇 cm 이상이어야 하는지 구하세요.`,
answer: h, scene: '직사각형',
solution: `세로의 길이를 $x$cm라 하면 $2(${w}+x) \\ge ${P}$에서 $x \\ge ${h}$이므로 세로의 길이는 $${h}$cm 이상이어야 한다.`
};
} else if (mode === 2) {
const diff = R.int(8, 30), h = R.int(15, 50);
const P = 2 * (2 * h + diff);
return {
question: `가로의 길이가 세로의 길이보다 $${diff}$cm 더 긴 직사각형이 있다. 이 직사각형의 둘레의 길이가 $${P}$cm 이상이 되게 하려고 할 때, 세로의 길이는 몇 cm 이상이어야 하는지 구하세요.`,
answer: h, scene: '직사각형',
solution: `세로의 길이를 $x$cm라 하면 가로의 길이는 $(x+${diff})$cm이므로 $2(x+x+${diff}) \\ge ${P}$에서 $4x \\ge ${P - 2 * diff}$, $x \\ge ${h}$이다.`
};
} else {
const top = R.int(5, 16), h = R.int(3, 10) * 2, bot = R.int(4, 16);
const area = ((top + bot) * h) / 2;
return {
question: `윗변의 길이가 $${top}$cm이고 높이가 $${h}$cm인 사다리꼴이 있다. 이 사다리꼴의 넓이가 $${area}$cm$^{2}$ 이상일 때, 아랫변의 길이는 몇 cm 이상이어야 하는지 구하세요.`,
answer: bot, scene: '사다리꼴',
solution: `아랫변의 길이를 $x$cm라 하면 $\\frac{1}{2} \\times (${top}+x) \\times ${h} \\ge ${area}$에서 $${top}+x \\ge ${top + bot}$, $x \\ge ${bot}$이다.`
};
}
}
});


;

return { unit: 'm2_ineqapp', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m2ineqapp01","m2ineqapp03"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

