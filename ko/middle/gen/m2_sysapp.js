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

  ;

  const S_HIK = [
    ['정우', '계룡산', '갑사 코스', '동학사 코스'],
    ['수아', '북한산', '백운대 코스', '우이령 코스'],
    ['태민', '설악산', '오색 코스', '백담사 코스'],
    ['나연', '지리산', '성삼재 코스', '피아골 코스'],
    ['지훈', '관악산', '연주대 코스', '과천 코스'],
    ['소율', '무등산', '증심사 코스', '원효사 코스'],
    ['동현', '소백산', '희방사 코스', '비로사 코스'],
    ['유진', '청계산', '원터골 코스', '옛골 코스']
  ];

  ;


  ;


  T.push({
    id: 'h3sysapp02',
    gen(R) {
      const sc = R.pick(S_HIK);
      const [who, mt, cA, cB] = sc;
      const pairs = [
        [2, 3], [2, 4], [3, 4], [3, 6], [2, 6], [4, 6], [3, 5]
      ];
      const [v1, v2] = R.pick(pairs);

      const x = R.int(2, 9);
      const y = R.int(2, 9);
      const totD = x + y;
      const totMin = Math.round((x / v1 + y / v2) * 60);
      const hrs = Math.floor(totMin / 60), mins = totMin % 60;
      const timeStr = hrs > 0
        ? (mins > 0 ? `$${hrs}$시간 $${mins}$분` : `$${hrs}$시간`)
        : `$${mins}$분`;
      const timeTex = H.frac(totMin, 60);
      const whoGa = who + H.josa(who, '이가');
      const mtEul = mt + H.josa(mt, '을를');
      const mode = R.int(0, 2);

      if (mode === 0) {
        const cor = `$x+y=${totD}$, $\\frac{x}{${v1}}+\\frac{y}{${v2}}=${timeTex}$`;
        const wr = [
          `$x+y=${totD}$, $\\frac{x}{${v2}}+\\frac{y}{${v1}}=${timeTex}$`,
          `$x+y=${totD}$, $${v1}x+${v2}y=${timeTex}$`,
          `$x+y=${timeTex}$, $\\frac{x}{${v1}}+\\frac{y}{${v2}}=${totD}$`,
          `$x-y=${totD}$, $\\frac{x}{${v1}}+\\frac{y}{${v2}}=${timeTex}$`,
          `$x+y=${totD}$, $\\frac{x}{${v1}}-\\frac{y}{${v2}}=${timeTex}$`
        ];
        const ch = H.choices(R, cor, wr);
        return {
          scene: who + ' ' + mt,
          question: `${whoGa} ${mtEul} 등산하는데 올라갈 때는 ${cA}를 시속 $${v1}$km로 걷고, 내려올 때는 ${cB}를 시속 $${v2}$km로 걸어서 전체 $${totD}$km를 걷는 데 총 ${timeStr}이 걸렸습니다. 올라간 거리를 $x$km, 내려온 거리를 $y$km라 할 때, $x$, $y$에 대한 연립방정식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `전체 이동 거리가 $${totD}$km이므로 $x+y=${totD}$이고, 총 걸린 시간이 $${timeTex}$시간이므로 $\\frac{x}{${v1}}+\\frac{y}{${v2}}=${timeTex}$이다.`
        };
      } else {
        const askUp = R.int(0, 1);
        const target = askUp ? '올라간 거리' : '내려온 거리';
        const ans = askUp ? x : y;
        const res = {
          scene: who + ' ' + mt,
          question: `${whoGa} ${mtEul} 등산하는데 올라갈 때는 ${cA}를 시속 $${v1}$km로 걷고, 내려올 때는 ${cB}를 시속 $${v2}$km로 걸어서 전체 $${totD}$km를 걷는 데 모두 ${timeStr}이 걸렸습니다. ${target}는 몇 km인지 구하세요.`,
          answer: ans,
          solution: `올라간 거리를 $x$km, 내려온 거리를 $y$km라 하면\n$x+y=${totD}$, $\\frac{x}{${v1}}+\\frac{y}{${v2}}=${timeTex}$\n두 식을 연립하여 풀면 $x=${x}$, $y=${y}$이므로 ${target}는 $${ans}$km이다.`
        };
        if (mode === 2) {
          res.figure = {
            tool: 'drawTableH1',
            input: {
              headers: ['구분', '올라갈 때', '내려올 때', '전체'],
              rows: [
                ['거리(km)', 'x', 'y', String(totD)],
                ['속력(시속 km)', String(v1), String(v2), '-']
              ]
            }
          };
        }
        return res;
      }
    }
  });


  ;

  return {
    unit: 'm2_sysapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h3sysapp02"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  ;

  ;

  ;

  ;

  ;

  ;

  ;

  T.push({
    id: 'x07m2sysapp08',
    gen(R) {
      const y = R.int(5, 18);
      const k = R.pick([1, 2, 3]);
      const d = k === 1 ? R.int(2, 12) : R.int(-6, 6);
      const x = k * y + d > 2 ? k * y + d : y + 4;
      const realD = x - k * y;
      const perim = 2 * (x + y);
      const area = x * y;
      const relStr = k === 1
        ? (realD > 0 ? `가로의 길이가 세로의 길이보다 $${realD}$cm 더 긴` : `가로의 길이가 세로의 길이보다 $${-realD}$cm 더 짧은`)
        : (realD === 0 ? `가로의 길이가 세로의 길이의 $${k}$배인` : realD > 0 ? `가로의 길이가 세로의 길이의 $${k}$배보다 $${realD}$cm 더 긴` : `가로의 길이가 세로의 길이의 $${k}$배보다 $${-realD}$cm 더 짧은`);
      const eq2 = `x=${H.poly([[k, 'y'], [realD, '']])}`;
      const mode = R.int(0, 2);
      if (mode === 0) {
        const ans = Math.abs(x - y);
        const question = `둘레의 길이가 $${perim}$cm이고 ${relStr} 직사각형이 있습니다. 이 직사각형의 가로의 길이와 세로의 길이의 차는 몇 cm인지 구하세요.`;
        const solution = `가로의 길이를 $x$cm, 세로의 길이를 $y$cm라 하면\n$2\\left(x+y\\right)=${perim}$\n$${eq2}$\n이다. 이를 풀면 $x=${x}$, $y=${y}$이므로 가로와 세로의 길이의 차는 $${ans}$cm이다.`;
        return { question, answer: ans, solution };
      } else if (mode === 1) {
        const a = R.int(1, 5);
        const b = R.int(1, 3);
        const nArea = (x + a) * (y + b);
        const question = `둘레의 길이가 $${perim}$cm인 직사각형에서 ${relStr} 관계가 성립합니다. 이 직사각형의 가로의 길이를 $${a}$cm 늘이고 세로의 길이를 $${b}$cm 늘여서 만든 새로운 직사각형의 넓이는 몇 $\\text{cm}^{2}$인지 구하세요.`.replace('\\text{cm}^{2}', '제곱센티미터');
        const solution = `처음 직사각형의 가로의 길이를 $x$cm, 세로의 길이를 $y$cm라 하면\n$x+y=${x + y}$\n$${eq2}$\n이다. 이를 풀면 $x=${x}$, $y=${y}$이므로 새로운 직사각형의 넓이는 $\\left(${x}+${a}\\right)\\times\\left(${y}+${b}\\right)=${nArea}$(제곱센티미터)이다.`;
        return { question, answer: nArea, solution };
      } else {
        const question = `둘레의 길이가 $${perim}$cm이고 ${relStr} 직사각형이 있습니다. 이 직사각형에 대한 설명으로 옳은 것을 고르세요.`;
        const correct = `직사각형의 넓이는 $${area}$제곱센티미터이다.`;
        const wrongs = [
          `가로의 길이는 $${x + 2}$cm이다.`,
          `세로의 길이는 $${y + 3}$cm이다.`,
          `가로의 길이와 세로의 길이의 차는 $${Math.abs(x - y) + 2}$cm이다.`,
          `직사각형의 넓이는 $${area + x}$제곱센티미터이다.`,
          `가로의 길이는 세로의 길이보다 $${Math.abs(x - y) + 4}$cm 더 길다.`
        ];
        const ch = H.choices(R, correct, wrongs);
        const solution = `가로의 길이를 $x$cm, 세로의 길이를 $y$cm라 하면\n$2\\left(x+y\\right)=${perim}$\n$${eq2}$\n에서 $x=${x}$, $y=${y}$이다. 따라서 직사각형의 넓이는 $${x}\\times ${y}=${area}$(제곱센티미터)이다.`;
        return { question, choices: ch.choices, answer: ch.answer, solution };
      }
    }
  });

  return {
    unit: 'm2_sysapp',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["x07m2sysapp08"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

