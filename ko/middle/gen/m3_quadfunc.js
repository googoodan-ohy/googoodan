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

  const SCENES_Q = [
    ['sq_area', (R) => ['한 변의 길이가 $x$ cm인 정사각형의 넓이 $y$ $\\text{cm}^{2}$'.replace('\\text{cm}^{2}', '제곱센티미터'), '$y=x^{2}$']],
    ['rect_area1', (R) => { const k = R.int(1, 9); return [`가로의 길이가 $x$ cm이고 세로의 길이가 $(x+${k})$ cm인 직사각형의 넓이 $y$ 제곱센티미터`, `$y=x(x+${k})=x^{2}+${k}x$`]; }],
    ['rect_area2', (R) => { const k = R.int(2, 9); return [`밑변의 길이가 $2x$ cm이고 높이가 $(x+${k})$ cm인 삼각형의 넓이 $y$ 제곱센티미터`, `$y=\\frac{1}{2}\\times 2x\\times(x+${k})=x^{2}+${k}x$`]; }],
    ['dist_quad1', (R) => { const k = R.int(1, 8); return [`시속 $x$ km로 $(x+${k})$시간 동안 달린 거리 $y$ km`, `$y=x(x+${k})=x^{2}+${k}x$`]; }],
    ['dist_quad2', (R) => { const k = R.int(1, 6); return [`분속 $(x+${k})$ m로 $x$분 동안 걸은 거리 $y$ m`, `$y=x(x+${k})=x^{2}+${k}x$`]; }],
    ['cube_surf', (R) => ['한 모서리의 길이가 $x$ cm인 정육면체의 겉넓이 $y$ 제곱센티미터', '$y=6x^{2}$']],
    ['price_quad', (R) => { const k = R.int(1, 5) * 100; return [`한 자루에 $(x+${k})$원인 연필 $x$자루의 값 $y$원`, `$y=x(x+${k})=x^{2}+${k}x$`]; }],
    ['diag_cnt', (R) => ['꼭짓점의 개수가 $x$개인 다각형의 대각선의 총개수 $y$개', '$y=\\frac{1}{2}x(x-3)=\\frac{1}{2}x^{2}-\\frac{3}{2}x$']],
    ['trap_area', (R) => { const k = R.int(1, 7); return [`윗변의 길이가 $x$ cm, 아랫변의 길이가 $(x+${2 * k})$ cm, 높이가 $x$ cm인 사다리꼴의 넓이 $y$ 제곱센티미터`, `$y=\\frac{1}{2}\\times(2x+${2 * k})\\times x=x^{2}+${k}x$`]; }],
    ['rhom_area', (R) => { const k = R.int(2, 8); return [`한 대각선의 길이가 $2x$ cm이고 다른 대각선의 길이가 $(x+${k})$ cm인 마름모의 넓이 $y$ 제곱센티미터`, `$y=\\frac{1}{2}\\times 2x\\times(x+${k})=x^{2}+${k}x$`]; }],
    ['tri_same', (R) => ['밑변의 길이와 높이가 모두 $2x$ cm인 삼각형의 넓이 $y$ 제곱센티미터', '$y=\\frac{1}{2}\\times 2x\\times 2x=2x^{2}$']],
    ['rect_diff', (R) => { const k = R.int(1, 6); return [`세로의 길이가 $x$ cm이고 가로의 길이가 세로보다 ${k} cm 더 긴 직사각형의 넓이 $y$ 제곱센티미터`, `$y=x(x+${k})=x^{2}+${k}x$`]; }],
    ['box_base', (R) => ['밑면의 가로와 세로의 길이가 모두 $x$ cm이고 높이가 $5$ cm인 직육면체의 부피 $y$ 세제곱센티미터', '$y=5x^{2}$']],
    ['handshake', (R) => ['$x$명의 사람이 서로 한 번씩 악수를 할 때 악수의 총횟수 $y$회', '$y=\\frac{1}{2}x(x-1)=\\frac{1}{2}x^{2}-\\frac{1}{2}x$']],
    ['tile_cnt', (R) => { const k = R.int(2, 7); return [`가로에 $x$개, 세로에 $(x+${k})$개씩 바둑돌을 직사각형 모양으로 배열할 때 전체 바둑돌의 개수 $y$개`, `$y=x(x+${k})=x^{2}+${k}x$`]; }],
    ['apple_price', (R) => { const k = R.int(2, 9); return [`한 개에 $100x$원인 사과 $(x+${k})$개의 값 $y$원`, `$y=100x(x+${k})=100x^{2}+${100 * k}x$`]; }]
  ];

  const SCENES_NQ = [
    ['tri_peri', (R) => ['한 변의 길이가 $x$ cm인 정삼각형의 둘레의 길이 $y$ cm', '$y=3x$']],
    ['sq_peri', (R) => ['한 변의 길이가 $x$ cm인 정사각형의 둘레의 길이 $y$ cm', '$y=4x$']],
    ['pent_peri', (R) => ['한 변의 길이가 $x$ cm인 정오각형의 둘레의 길이 $y$ cm', '$y=5x$']],
    ['hex_peri', (R) => ['한 변의 길이가 $x$ cm인 정육각형의 둘레의 길이 $y$ cm', '$y=6x$']],
    ['dist_lin1', (R) => { const v = R.int(2, 12) * 5; return [`시속 $${v}$ km로 $x$시간 동안 달린 거리 $y$ km`, `$y=${v}x$`]; }],
    ['dist_lin2', (R) => { const v = R.int(3, 9) * 10; return [`분속 $${v}$ m로 $x$분 동안 걸은 거리 $y$ m`, `$y=${v}x$`]; }],
    ['time_inv', (R) => { const d = R.int(2, 15) * 10; return [`$${d}$ km의 거리를 시속 $x$ km로 달릴 때 걸리는 시간 $y$시간`, `$y=\\frac{${d}}{x}$`]; }],
    ['rect_peri', (R) => { const k = R.int(2, 9); return [`가로의 길이가 $x$ cm, 세로의 길이가 $${k}$ cm인 직사각형의 둘레의 길이 $y$ cm`, `$y=2x+${2 * k}$`]; }],
    ['rect_lin_area', (R) => { const k = R.int(2, 12); return [`가로의 길이가 $x$ cm, 세로의 길이가 $${k}$ cm인 직사각형의 넓이 $y$ 제곱센티미터`, `$y=${k}x$`]; }],
    ['change_lin', (R) => { const p = R.int(3, 9) * 100, t = R.int(5, 10) * 1000; return [`한 자루에 $${p}$원인 볼펜 $x$자루를 사고 $${t}$원을 냈을 때의 거스름돈 $y$원`, `$y=${t}-${p}x$`]; }],
    ['cube_vol', (R) => ['한 모서리의 길이가 $x$ cm인 정육면체의 부피 $y$ 세제곱센티미터', '$y=x^{3}$']],
    ['cube_edge', (R) => ['한 모서리의 길이가 $x$ cm인 정육면체의 모든 모서리의 길이의 합 $y$ cm', '$y=12x$']],
    ['poly_angle', (R) => ['꼭짓점의 개수가 $x$개인 다각형의 내각의 크기의 합 $y$도', '$y=180(x-2)=180x-360$']],
    ['rect_inv_h', (R) => { const s = R.int(2, 9) * 4; return [`넓이가 $${s}$ 제곱센티미터이고 가로의 길이가 $x$ cm인 직사각형의 세로의 길이 $y$ cm`, `$y=\\frac{${s}}{x}$`]; }],
    ['water_lin', (R) => { const a = R.int(10, 40), b = R.int(2, 8); return [`$${a}$ L의 물이 들어 있는 물통에 매분 $${b}$ L씩 $x$분 동안 물을 넣을 때 전체 물의 양 $y$ L`, `$y=${b}x+${a}$`]; }],
    ['candle_lin', (R) => { const a = R.int(15, 30), b = R.int(1, 3); return [`길이가 $${a}$ cm인 양초에 불을 붙이면 매분 $${b}$ cm씩 짧아질 때 $x$분 후 남은 양초의 길이 $y$ cm`, `$y=${a}-${b}x$`]; }]
  ];


  T.push({
    id: 'm3quadfunca101',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const a = R.nz(-6, 6), b = R.int(-7, 7), c = R.int(-8, 8);
        const useFrac = R.int(0, 1);
        const d = R.int(2, 5);
        const corr = useFrac
          ? `$y=${H.poly([[[a > 0 ? 1 : -1, d], 'x^{2}'], [b, 'x'], [c, '']])}$`
          : `$y=${H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']])}$`;
        const k1 = R.int(5, 35);
        const m1 = R.nz(-5, 5), n1 = R.int(-8, 8);
        const m2 = R.int(1, 4), n2 = R.nz(-5, 5);
        const m3 = R.nz(-6, 6), n3 = R.int(-5, 5);
        const w1 = `$y=${k1}$`;
        const w2 = `$y=${H.poly([[m1, 'x'], [n1, '']])}$`;
        const w3 = `$y=${m2 === 1 ? '' : m2}x^{2}-${m2 === 1 ? '' : m2}x(x${H.sign(n2)})$`;
        const w4 = `$y=\\frac{${Math.abs(m3)}}{x^{2}}${n3 ? H.sign(n3) : ''}$`;
        const w5 = `$y=${H.poly([[R.nz(-4, 4), 'x^{3}'], [R.nz(-4, 4), 'x^{2}']])}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4, w5]);
        return {
          question: `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `우변을 정리하였을 때 $y=ax^{2}+bx+c$ ($a$, $b$, $c$는 상수, $a\\ne 0$) 꼴이 되는 것은 ${corr}이다.`
        };
      }
      if (mode === 2) {

        const k = R.nz(-5, 5), m = R.int(1, 4);
        const wrongType = R.int(1, 3);
        let corr, reason;
        if (wrongType === 1) {
          corr = `$y=${m === 1 ? '' : m}x^{2}-${m === 1 ? '' : m}x(x${H.sign(k)})$`;
          reason = `${corr}을 정리하면 $y=${H.poly([[-m * k, 'x']])}$이므로 일차함수이다.`;
        } else if (wrongType === 2) {
          const c0 = R.int(10, 40);
          corr = `$y=${c0}$`;
          reason = `${corr}은 이차항이 없으므로 이차함수가 아니다.`;
        } else {
          const c1 = R.nz(-6, 6), c2 = R.nz(-5, 5);
          corr = `$y=${H.poly([[c1, 'x'], [c2, '']])}$`;
          reason = `${corr}은 일차함수이므로 이차함수가 아니다.`;
        }
        const q1 = `$y=${H.poly([[R.nz(-6, 6), 'x^{2}'], [R.nz(-5, 5), 'x'], [R.int(-6, 6), '']])}$`;
        const d2 = R.int(2, 6);
        const q2 = `$y=\\frac{x^{2}}{${d2}}${H.sign(R.nz(-6, 6))}x$`;
        const p3 = R.nz(-4, 4);
        const q3 = `$y=(x${H.sign(p3)})^{2}$`;
        const p4 = R.nz(-5, 5), p5 = R.nz(-5, 5);
        const q4 = `$y=x(x${H.sign(p4)})${H.sign(p5)}$`;
        const q5 = `$y=${H.poly([[R.nz(-5, 5), 'x^{2}'], [R.nz(-7, 7), '']])}$`;
        const ch = H.choices(R, corr, [q1, q2, q3, q4, q5]);
        return {
          question: `다음 중 $y$가 $x$에 대한 이차함수가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${reason}`
        };
      }

      const askIsQuad = R.int(0, 1) === 1;
      if (askIsQuad) {
        const [sc, fn] = R.pick(SCENES_Q);
        const [corrText, corrEq] = fn(R);
        const wrongs = R.sample(SCENES_NQ, 4).map(([, f]) => f(R)[0]);
        const ch = H.choices(R, corrText, wrongs);
        return {
          scene: sc,
          question: `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `「${corrText}」를 식으로 나타내면 ${corrEq}이므로 $y$는 $x$에 대한 이차함수이다.`
        };
      } else {
        const [sc, fn] = R.pick(SCENES_NQ);
        const [corrText, corrEq] = fn(R);
        const wrongs = R.sample(SCENES_Q, 4).map(([, f]) => f(R)[0]);
        const ch = H.choices(R, corrText, wrongs);
        return {
          scene: sc,
          question: `다음 중 $y$가 $x$에 대한 이차함수가 아닌 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `「${corrText}」를 식으로 나타내면 ${corrEq}이므로 이차함수가 아니다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca102',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const a = R.nz(-5, 5), b = R.nz(-8, 8), c = R.int(-9, 9);
        const k = R.nz(-4, 4);
        const expr = H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']]);
        const ans = a * k * k + b * k + c;
        return {
          question: `이차함수 $f(x)=${expr}$에 대하여 $f(${k})$의 값을 구하세요.`,
          answer: ans,
          solution: `$f(x)=${expr}$에 $x=${k}$${H.josa(k, '을를')} 대입하면 $f(${k})=${ans}$이다.`
        };
      }
      if (mode === 2) {

        const a = R.nz(-3, 3), b = R.nz(-6, 6), c = R.nz(-6, 6);
        const expr = H.poly([[a, 'x^{2}'], [b, 'x'], [c, '']]);
        const x1 = R.pick([-2, -1, 0, 1, 2, 3]);
        let x2 = R.pick([-2, -1, 0, 1, 2, 3]);
        if (x2 === x1) x2 = x1 === 1 ? -1 : 1;
        const m = R.pick([1, 2, 3]), sgn = R.pick([1, -1]);
        const f1 = a * x1 * x1 + b * x1 + c;
        const f2 = a * x2 * x2 + b * x2 + c;
        const ans = m * f1 + sgn * f2;
        const target = `${m === 1 ? '' : m}f(${x1})${sgn === 1 ? '+' : '-'}f(${x2})`;
        return {
          question: `이차함수 $f(x)=${expr}$에서 $${target}$의 값을 구하세요.`,
          answer: ans,
          solution: `$f(${x1})=${f1}$, $f(${x2})=${f2}$이므로 $${target}=${ans}$이다.`
        };
      }

      const acoef = R.pick([-2, -1, 1, 2, 3]);
      const b = R.nz(-7, 7), aConst = R.nz(-9, 9);
      const x1 = R.pick([-2, -1, 1, 2]), x2 = R.pick([-3, -2, -1, 1, 2, 3]);
      const k1 = x1, k2 = x2 === x1 ? x1 + 1 : x2;
      const y1 = acoef * k1 * k1 + b * k1 + aConst;
      const ans = acoef * k2 * k2 + b * k2 + aConst;
      const expr = `${H.poly([[acoef, 'x^{2}'], [b, 'x']])}+a`;
      return {
        question: `이차함수 $f(x)=${expr}$에서 $f(${k1})=${y1}$일 때, $f(${k2})$의 값을 구하세요. (단, $a$는 상수)`,
        answer: ans,
        solution: `$f(${k1})=${acoef * k1 * k1 + b * k1}+a=${y1}$에서 $a=${aConst}$이므로 $f(${k2})=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadfunca103',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const askUp = R.int(0, 1) === 1;
        const dirText = askUp ? '위로 볼록한' : '아래로 볼록한';
        const makeEq = (pos) => {
          const isFrac = R.int(0, 1) === 1;
          const n = R.int(1, 9), d = isFrac ? R.int(2, 7) : 1;
          const s = pos ? n : -n;
          return `$y=${H.poly([[[s, d], 'x^{2}']])}$`;
        };
        const corr = makeEq(!askUp);
        const wrongs = [];
        while (wrongs.length < 6) {
          const w = makeEq(askUp);
          if (!wrongs.includes(w)) wrongs.push(w);
        }
        const ch = H.choices(R, corr, wrongs);
        return {
          question: `다음 이차함수 중 그래프가 ${dirText} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $y=ax^{2}$의 그래프는 $a${askUp ? '<0' : '>0'}$일 때 ${askUp ? '위로' : '아래로'} 볼록하므로 정답은 ${corr}이다.`
        };
      }
      if (mode === 2) {

        const askNarrow = R.int(0, 1) === 1;
        const pool = [
          [1, 6], [1, 5], [1, 4], [1, 3], [2, 5], [1, 2], [2, 3], [3, 4], [4, 5],
          [1, 1], [4, 3], [3, 2], [5, 3], [2, 1], [5, 2], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1], [8, 1], [9, 1]
        ];
        const idx = R.sample([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], 5).sort((a, b) => a - b);
        const items = idx.map((i) => {
          const [n, d] = pool[i];
          const sgn = R.pick([1, -1]);
          return { val: n / d, eq: `$y=${H.poly([[[sgn * n, d], 'x^{2}']])}$`, absTex: H.frac(n, d) };
        });
        const targetItem = askNarrow ? items[4] : items[0];
        const otherEqs = items.filter((x) => x !== targetItem).map((x) => x.eq);
        const ch = H.choices(R, targetItem.eq, otherEqs);
        return {
          question: `다음 이차함수의 그래프 중 폭이 가장 ${askNarrow ? '좁은' : '넓은'} 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $y=ax^{2}$의 그래프는 $\\left|a\\right|$의 값이 ${askNarrow ? '클수록 폭이 좁으므로' : '작을수록 폭이 넓으므로'} 폭이 가장 ${askNarrow ? '좁은' : '넓은'} 것은 ${targetItem.eq}이다.`
        };
      }

      const isPos = R.int(0, 1) === 1;
      const sgn = isPos ? 1 : -1;
      const pairs = [
        [[2, 1], [1, 2]],
        [[3, 1], [1, 3]],
        [[5, 2], [2, 5]],
        [[3, 2], [1, 1]],
        [[2, 1], [3, 4]],
        [[4, 1], [1, 1]]
      ];
      const [[nNarrow, dNarrow], [nWide, dWide]] = R.pick(pairs);
      const aNarrow = sgn * (nNarrow / dNarrow);
      const aWide = sgn * (nWide / dWide);
      const askNarrowCurve = R.int(0, 1) === 1;
      const targetCurve = askNarrowCurve ? 'ㄱ' : 'ㄴ';
      const eqNarrow = `$y=${H.poly([[[sgn * nNarrow, dNarrow], 'x^{2}']])}$`;
      const eqWide = `$y=${H.poly([[[sgn * nWide, dWide], 'x^{2}']])}$`;
      const corr = askNarrowCurve ? eqNarrow : eqWide;
      const wList = [
        askNarrowCurve ? eqWide : eqNarrow,
        `$y=${H.poly([[[-sgn * nNarrow, dNarrow], 'x^{2}']])}$`,
        `$y=${H.poly([[[-sgn * nWide, dWide], 'x^{2}']])}$`,
        `$y=${H.poly([[[sgn * (nNarrow + 1), dNarrow], 'x^{2}']])}$`,
        `$y=${H.poly([[[-sgn * (nWide + 2), dWide], 'x^{2}']])}$`
      ];
      const ch = H.choices(R, corr, wList);
      const fig = {
        tool: 'drawCoordPlaneK12',
        input: {
          xRange: [-4, 4],
          yRange: isPos ? [-1, 5] : [-5, 1],
          axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
          quadratics: [
            { a: aNarrow, h: 0, k: 0, label: 'ㄱ', strokeWidth: 1.8 },
            { a: aWide, h: 0, k: 0, label: 'ㄴ', strokeWidth: 1.4 }
          ]
        }
      };
      return {
        question: `다음 그림의 두 포물선 ㄱ, ㄴ은 두 이차함수 ${eqNarrow}, ${eqWide}의 그래프를 순서 없이 나타낸 것입니다. 그래프 ${targetCurve}에 알맞은 이차함수의 식을 고르세요.`,
        figure: fig,
        choices: ch.choices,
        answer: ch.answer,
        solution: `$\\left|a\\right|$의 값이 클수록 그래프의 폭이 좁으므로 폭이 더 ${askNarrowCurve ? '좁은 ㄱ' : '넓은 ㄴ'}의 식은 ${corr}이다.`
      };
    }
  });


  T.push({
    id: 'm3quadfunca104',
    gen(R) {
      const mode = R.int(1, 2);
      if (mode === 1) {

        const isFrac = R.int(0, 1) === 1;
        const n = R.int(1, 9), d = isFrac ? R.int(2, 8) : 1;
        const g = H.gcd(n, d);
        const nn = (n / g) * R.pick([1, -1]), dd = d / g;
        const givenEq = `y=${H.poly([[[nn, dd], 'x^{2}']])}`;
        const corr = `$y=${H.poly([[[-nn, dd], 'x^{2}']])}$`;
        const w1 = `$${givenEq}$`;
        const w2 = `$y=${H.poly([[[dd, nn], 'x^{2}']])}$`;
        const w3 = `$y=${H.poly([[[-dd, nn], 'x^{2}']])}$`;
        const w4 = `$y=${H.poly([[[-nn, dd], 'x']])}$`;
        const w5 = `$y=${H.poly([[[nn + (nn > 0 ? 1 : -1), dd], 'x^{2}']])}$`;
        const w6 = `$y=${H.poly([[[-nn - (nn > 0 ? 1 : -1), dd], 'x^{2}']])}$`;
        const ch = H.choices(R, corr, [w1, w2, w3, w4, w5, w6]);
        return {
          question: `이차함수 $${givenEq}$의 그래프와 $x$축에 대하여 서로 대칭인 그래프를 나타내는 이차함수의 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${givenEq}$의 그래프와 $x$축에 대하여 대칭인 그래프는 $y$ 대신 $-y$를 대입한 ${corr}이다.`
        };
      }

      const cand = [
        [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [7, 1],
        [1, 2], [1, 3], [1, 4], [2, 3], [3, 2], [3, 4], [2, 5]
      ];
      const picked = R.sample(cand, 6);
      const pairCount = R.int(1, 3);
      const list = [];
      for (let i = 0; i < pairCount; i++) {
        const [n, d] = picked[i];
        list.push(`$y=${H.poly([[[n, d], 'x^{2}']])}$`);
        list.push(`$y=${H.poly([[[-n, d], 'x^{2}']])}$`);
      }
      const singleCount = 6 - pairCount;
      for (let i = 0; i < singleCount; i++) {
        const [n, d] = picked[pairCount + i];
        const s = R.pick([1, -1]);
        list.push(`$y=${H.poly([[[s * n, d], 'x^{2}']])}$`);
      }
      const shuffled = R.shuffle(list);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅅ', 'ㅇ', 'ㅈ'];
      const box = shuffled.map((eq, idx) => `${labels[idx]}. ${eq}`).join('   ');
      return {
        question: `다음 보기의 이차함수 중 그래프가 $x$축에 서로 대칭인 것은 모두 몇 쌍인지 구하세요.\n${box}`,
        answer: pairCount,
        solution: `이차함수 $y=ax^{2}$의 그래프와 $y=-ax^{2}$의 그래프는 $x$축에 대하여 서로 대칭이므로 $x$축에 대칭인 것은 모두 $${pairCount}$쌍이다.`
      };
    }
  });


  T.push({
    id: 'm3quadfunca105',
    gen(R) {
      const mode = R.int(1, 2);
      const isFrac = R.int(0, 1) === 1;
      const n = R.int(1, 8), d = isFrac ? R.int(2, 7) : 1;
      const g = H.gcd(n, d);
      const sgn = R.pick([1, -1]);
      const nn = sgn * (n / g), dd = d / g;
      const aTex = H.frac(nn, dd);
      const eq = `y=${H.poly([[[nn, dd], 'x^{2}']])}`;
      if (mode === 1) {

        const askVertex = R.int(0, 1) === 1;
        if (askVertex) {
          const corr = `$(0, 0)$`;
          const w1 = `$(0, ${aTex})$`;
          const w2 = `$(${aTex}, 0)$`;
          const w3 = `$(1, ${aTex})$`;
          const w4 = `$(0, ${H.frac(-nn, dd)})$`;
          const ch = H.choices(R, corr, [w1, w2, w3, w4, `$(-1, ${aTex})$`]);
          return {
            question: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표를 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `이차함수 $y=ax^{2}$의 그래프의 꼭짓점의 좌표는 원점인 $(0, 0)$이다.`
          };
        } else {
          const corr = `$x=0$`;
          const w1 = `$y=0$`;
          const w2 = `$x=${aTex}$`;
          const w3 = `$y=${aTex}$`;
          const w4 = `$x=${H.frac(-nn, dd)}$`;
          const ch = H.choices(R, corr, [w1, w2, w3, w4, `$x=1$`]);
          return {
            question: `이차함수 $${eq}$의 그래프의 축의 방정식을 고르세요.`,
            choices: ch.choices,
            answer: ch.answer,
            solution: `이차함수 $${eq}$의 그래프는 $y$축에 대하여 대칭이므로 축의 방정식은 $x=0$이다.`
          };
        }
      }

      const isPos = nn > 0;
      const corrPool = [
        `꼭짓점의 좌표는 $(0, 0)$이고, 축의 방정식은 $x=0$이다.`,
        `$y$축에 대하여 대칭인 포물선이다.`,
        `$x>0$일 때, $x$의 값이 증가하면 $y$의 값은 ${isPos ? '증가' : '감소'}한다.`,
        `$x<0$일 때, $x$의 값이 증가하면 $y$의 값은 ${isPos ? '감소' : '증가'}한다.`,
        `${isPos ? '아래로' : '위로'} 볼록한 포물선이고, 이차함수 $y=${H.poly([[[-nn, dd], 'x^{2}']])}$의 그래프와 $x$축에 서로 대칭이다.`
      ];
      const wrongPool = [
        `꼭짓점의 좌표는 $(0, ${aTex})$이다.`,
        `축의 방정식은 $y=0$이다.`,
        `$x$축에 대하여 대칭인 포물선이다.`,
        `$x>0$일 때, $x$의 값이 증가하면 $y$의 값은 ${isPos ? '감소' : '증가'}한다.`,
        `$x<0$일 때, $x$의 값이 증가하면 $y$의 값은 ${isPos ? '증가' : '감소'}한다.`,
        `${isPos ? '위로' : '아래로'} 볼록한 포물선이다.`
      ];
      const askCorrect = R.int(0, 1) === 1;
      if (askCorrect) {
        const corr = R.pick(corrPool);
        const ch = H.choices(R, corr, wrongPool);
        return {
          question: `다음 중 이차함수 $${eq}$의 그래프에 대한 설명으로 옳은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${eq}$의 그래프는 꼭짓점이 $(0, 0)$, 축의 방정식이 $x=0$($y$축)이고, $a${isPos ? '>0' : '<0'}$이므로 ${corr}`
        };
      } else {
        const corr = R.pick(wrongPool);
        const ch = H.choices(R, corr, corrPool);
        return {
          question: `다음 중 이차함수 $${eq}$의 그래프에 대한 설명으로 옳지 않은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${eq}$의 그래프는 꼭짓점이 $(0, 0)$, 대칭축이 $y$축($x=0$)이고 ${isPos ? '아래로' : '위로'} 볼록하므로 옳지 않은 것은 「${corr}」이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca106',
    gen(R) {
      const mode = R.int(1, 3);
      if (mode === 1) {

        const a = R.nz(-6, 6);
        const x0 = R.nz(-4, 4);
        const ans = a * x0 * x0;
        const eq = `y=${H.poly([[a, 'x^{2}']])}`;
        return {
          question: `이차함수 $${eq}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하세요.`,
          answer: ans,
          solution: `$${eq}$에 $x=${x0}$, $y=k$를 대입하면 $k=${a}\\times${H.par(x0)}^{2}=${ans}$이다.`
        };
      }
      if (mode === 2) {

        const useFrac = R.int(0, 1) === 1;
        if (useFrac) {
          const d = R.pick([2, 3, 4]);
          const n = R.pick([-3, -1, 1, 3]);
          const g = H.gcd(Math.abs(n), d);
          const nn = n / g, dd = d / g;
          const k = R.nz(-5, 5);
          const ans = k * dd * dd;
          const y0 = k * nn * nn;
          const xTex = H.frac(nn, dd);
          return {
            question: `이차함수 $y=ax^{2}$의 그래프가 점 $\\left(${xTex}, ${y0}\\right)$${H.josa(y0, '을를')} 지날 때, 상수 $a$의 값을 구하세요.`,
            answer: ans,
            solution: `$y=ax^{2}$에 $x=${xTex}$, $y=${y0}$${H.josa(y0, '을를')} 대입하면 $${y0}=a\\times\\left(${xTex}\\right)^{2}$이므로 $a=${ans}$이다.`
          };
        } else {
          const x0 = R.nz(-4, 4);
          const ans = R.nz(-8, 8);
          const y0 = ans * x0 * x0;
          return {
            question: `이차함수 $y=ax^{2}$의 그래프가 점 $(${x0}, ${y0})$${H.josa(y0, '을를')} 지날 때, 상수 $a$의 값을 구하세요.`,
            answer: ans,
            solution: `$y=ax^{2}$에 $x=${x0}$, $y=${y0}$${H.josa(y0, '을를')} 대입하면 $${y0}=${x0 * x0}a$이므로 $a=${ans}$이다.`
          };
        }
      }

      const a = R.nz(-4, 4);
      const x1 = R.pick([-3, -2, -1, 1, 2, 3]);
      let x2 = R.pick([-4, -3, -2, 2, 3, 4]);
      if (Math.abs(x2) === Math.abs(x1)) x2 = x1 > 0 ? -4 : 4;
      const y1 = a * x1 * x1;
      const b = a * x2 * x2;
      const ans = a + b;
      return {
        question: `이차함수 $y=ax^{2}$의 그래프가 두 점 $(${x1}, ${y1})$, $(${x2}, b)$를 지날 때, $a+b$의 값을 구하세요. (단, $a$는 상수)`,
        answer: ans,
        solution: `$y=ax^{2}$에 $(${x1}, ${y1})$${H.josa(y1, '을를')} 대입하면 $a=${a}$이고, $(${x2}, b)$를 대입하면 $b=${b}$이므로 $a+b=${ans}$이다.`
      };
    }
  });


  T.push({
    id: 'm3quadfunca107',
    gen(R) {
      const presets = [

        [1, 4, 2, -4],
        [1, 4, -2, 4],
        [1, 2, 2, -4],
        [1, 3, 3, -6],
        [1, 3, -3, 6],
        [1, 1, 1, -2],
        [1, 1, 2, -3],
        [2, 1, 1, -2],
        [-2, 1, 1, -2],
        [-1, 1, 1, -3],
        [-1, 1, 2, -3],
        [-1, 2, 2, -4],
        [-1, 4, 2, -4],
        [-1, 3, 3, -6]
      ];
      const [aNum, aDen, x1, x2] = R.pick(presets);
      const aVal = aNum / aDen;
      const y1 = (aNum * x1 * x1) / aDen;
      const bVal = (aNum * x2 * x2) / aDen;
      const askBoth = aDen === 1 && R.int(0, 1) === 1;
      const xMax = Math.max(Math.abs(x1), Math.abs(x2)) + 1.5;
      const yAbsMax = Math.max(Math.abs(y1), Math.abs(bVal));
      const yRange = aVal > 0 ? [-1.5, yAbsMax + 2] : [-(yAbsMax + 2), 1.5];

      const fig = {
        tool: 'drawCoordPlaneK20A',
        input: {
          xRange: [-xMax, xMax],
          yRange: yRange,
          axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
          quadratics: [{ a: aVal, h: 0, k: 0 }],
          dropLines: [
            { x: x1, y: y1, toX: true, toY: true },
            { x: x2, y: bVal, toX: true, toY: true }
          ],
          ticks: {
            x: [x1, x2].sort((u, v) => u - v),
            y: [
              { val: y1, label: String(y1) },
              { val: bVal, label: 'b' }
            ]
          }
        }
      };

      const aTex = H.frac(aNum, aDen);
      if (askBoth) {
        const ans = aVal + bVal;
        return {
          question: `이차함수 $y=ax^{2}$의 그래프가 다음 그림과 같을 때, $a+b$의 값을 구하세요. (단, $a$는 상수)`,
          figure: fig,
          answer: ans,
          solution: `그래프가 점 $(${x1}, ${y1})$${H.josa(y1, '을를')} 지나므로 $${y1}=a\\times${H.par(x1)}^{2}$에서 $a=${aTex}$이다. 또 점 $(${x2}, b)$를 지나므로 $b=${aTex}\\times${H.par(x2)}^{2}=${bVal}$이어서 $a+b=${ans}$이다.`
        };
      } else {
        return {
          question: `이차함수 $y=ax^{2}$의 그래프가 다음 그림과 같을 때, 점 $(${x2}, b)$에 대하여 $b$의 값을 구하세요. (단, $a$는 상수)`,
          figure: fig,
          answer: bVal,
          solution: `그래프가 점 $(${x1}, ${y1})$${H.josa(y1, '을를')} 지나므로 $${y1}=a\\times${H.par(x1)}^{2}$에서 $a=${aTex}$이다. 따라서 $y=${H.poly([[[aNum, aDen], 'x^{2}']])}$에 $x=${x2}$, $y=b$를 대입하면 $b=${bVal}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm3_quadfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadfunca101", "m3quadfunca102", "m3quadfunca103", "m3quadfunca104", "m3quadfunca105", "m3quadfunca106", "m3quadfunca107"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  function coefA(a) {
    const s = H.frac(a[0], a[1]);
    return s === '1' ? '' : s === '-1' ? '-' : s;
  }

  function quadEq(a, p, q) {
    const ca = coefA(a);
    const pn = p[0], pd = p[1], qn = q[0], qd = q[1];
    let core;
    if (pn === 0) {
      core = ca + 'x^{2}';
    } else {
      const ps = H.frac(-pn, pd);
      const signP = -pn > 0 ? '+' + ps : ps;
      const useBracket = pd !== 1;
      core = ca + (useBracket ? '\\left(x' + signP + '\\right)^{2}' : '(x' + signP + ')^{2}');
    }
    if (qn === 0) return 'y=' + core;
    const qs = H.frac(qn, qd);
    return 'y=' + core + (qn > 0 ? '+' + qs : qs);
  }

  const A_POOL = [
    [1, 1], [-1, 1], [2, 1], [-2, 1], [3, 1], [-3, 1], [4, 1], [-4, 1], [5, 1], [-5, 1], [6, 1], [-6, 1], [7, 1], [-7, 1],
    [1, 2], [-1, 2], [3, 2], [-3, 2], [5, 2], [-5, 2],
    [1, 3], [-1, 3], [2, 3], [-2, 3], [4, 3], [-4, 3], [5, 3], [-5, 3],
    [1, 4], [-1, 4], [3, 4], [-3, 4],
    [1, 5], [-1, 5], [2, 5], [-2, 5], [3, 5], [-3, 5], [4, 5], [-4, 5],
    [1, 6], [-1, 6], [1, 7], [-1, 7], [5, 7], [-5, 7]
  ];

  const PQ_INT = [-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(v => [v, 1]);
  const PQ_FRAC = [
    [1, 2], [-1, 2], [3, 2], [-3, 2], [1, 3], [-1, 3], [2, 3], [-2, 3],
    [1, 4], [-1, 4], [3, 4], [-3, 4], [1, 5], [-1, 5], [2, 5], [-2, 5], [3, 5], [-3, 5],
    [1, 6], [-1, 6], [1, 7], [-1, 7], [5, 7], [-5, 7]
  ];
  const PQ_ALL = PQ_INT.concat(PQ_FRAC);


  T.push({
    id: 'm3quadfunca4801',
    gen(R) {
      const mode = R.int(0, 2);
      const a = R.pick(A_POOL);
      const q = R.pick(mode === 2 ? PQ_INT : PQ_ALL);
      const baseEq = quadEq(a, [0, 1], [0, 1]);
      const movedEq = quadEq(a, [0, 1], q);
      const qTex = H.frac(q[0], q[1]);
      const negQ = [-q[0], q[1]];
      const negQTex = H.frac(negQ[0], negQ[1]);

      if (mode === 0) {
        const cor = '$' + movedEq + '$';
        const w1 = '$' + quadEq(a, [0, 1], negQ) + '$';
        const w2 = '$' + quadEq(a, q, [0, 1]) + '$';
        const w3 = '$' + quadEq(a, negQ, [0, 1]) + '$';
        const w4 = '$' + quadEq([-a[0], a[1]], [0, 1], q) + '$';
        const w5 = '$' + quadEq([-a[0], a[1]], [0, 1], negQ) + '$';
        const w6 = '$' + quadEq(a, q, q) + '$';
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5, w6]);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 ${H.m(qTex, '만큼') ? '$' + qTex + '$만큼' : '$' + qTex + '$만큼'} 평행이동한 그래프를 나타내는 이차함수의 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $${qTex}$만큼 평행이동한 그래프의 식은 $${movedEq}$이다.`
        };
      } else if (mode === 1) {
        const cor = `$y$축의 방향으로 $${qTex}$만큼`;
        const w1 = `$y$축의 방향으로 $${negQTex}$만큼`;
        const w2 = `$x$축의 방향으로 $${qTex}$만큼`;
        const w3 = `$x$축의 방향으로 $${negQTex}$만큼`;
        const aTex = H.frac(a[0], a[1]);
        const w4 = aTex !== qTex && aTex !== negQTex ? `$y$축의 방향으로 $${aTex}$만큼` : `$y$축의 방향으로 $${H.frac(q[0] + q[1], q[1])}$만큼`;
        const w5 = `$x$축의 방향으로 $${H.frac(q[0] + 2 * q[1], q[1])}$만큼`;
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 어느 축의 방향으로 얼마만큼 평행이동한 것인지 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $${qTex}$만큼 평행이동한 것이다.`
        };
      } else {
        const ans = q[0];
        return {
          question: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $k$만큼 평행이동한 것입니다. 상수 $k$의 값을 구하세요.`,
          answer: ans,
          solution: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $${ans}$만큼 평행이동하면 $${movedEq}$이 되므로 $k=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca4802',
    gen(R) {
      const mode = R.int(0, 2);
      const a = R.pick(A_POOL);
      const q = R.pick(PQ_INT);
      const qVal = q[0];
      const baseEq = quadEq(a, [0, 1], [0, 1]);
      const movedEq = quadEq(a, [0, 1], q);
      const aTex = H.frac(a[0], a[1]);

      if (mode === 0) {
        const cor = `$(0, ${qVal})$`;
        const wrongs = [
          `$(0, ${-qVal})$`,
          `$(${qVal}, 0)$`,
          `$(${-qVal}, 0)$`,
          `$(${aTex}, ${qVal})$`,
          `$(0, ${aTex})$`,
          `$(${qVal}, ${-qVal})$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `이차함수 $${movedEq}$의 그래프의 꼭짓점의 좌표를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${movedEq}$의 그래프의 꼭짓점의 좌표는 $(0, ${qVal})$이다.`
        };
      } else if (mode === 1) {
        const cor = `꼭짓점: $(0, ${qVal})$, 축: $x=0$`;
        const wrongs = [
          `꼭짓점: $(0, ${-qVal})$, 축: $x=0$`,
          `꼭짓점: $(${qVal}, 0)$, 축: $x=${qVal}$`,
          `꼭짓점: $(0, ${qVal})$, 축: $x=${qVal}$`,
          `꼭짓점: $(0, ${qVal})$, 축: $y=0$`,
          `꼭짓점: $(${-qVal}, 0)$, 축: $x=${-qVal}$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `이차함수 $${movedEq}$의 그래프에서 꼭짓점의 좌표와 축의 방정식을 바르게 짝 지은 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${movedEq}$의 그래프의 꼭짓점의 좌표는 $(0, ${qVal})$이고 축의 방정식은 $x=0$이다.`
        };
      } else {
        const negQ = [-qVal, 1];
        const cor = `식: $${movedEq}$, 꼭짓점: $(0, ${qVal})$, 축: $x=0$`;
        const wrongs = [
          `식: $${quadEq(a, [0, 1], negQ)}$, 꼭짓점: $(0, ${-qVal})$, 축: $x=0$`,
          `식: $${movedEq}$, 꼭짓점: $(${qVal}, 0)$, 축: $x=${qVal}$`,
          `식: $${quadEq(a, q, [0, 1])}$, 꼭짓점: $(${qVal}, 0)$, 축: $x=${qVal}$`,
          `식: $${movedEq}$, 꼭짓점: $(0, ${qVal})$, 축: $x=${qVal}$`,
          `식: $${quadEq(a, negQ, [0, 1])}$, 꼭짓점: $(0, ${qVal})$, 축: $x=0$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $${qVal}$만큼 평행이동한 그래프를 나타내는 이차함수의 식, 꼭짓점의 좌표, 축의 방정식을 차례로 구한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $${qVal}$만큼 평행이동하면 식은 $${movedEq}$이고, 꼭짓점의 좌표는 $(0, ${qVal})$, 축의 방정식은 $x=0$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca4803',
    gen(R) {
      const mode = R.int(0, 3);
      const vName = R.pick(['a', 'k', 'm', 'q']);

      if (mode === 0) {

        const aInt = R.nz(-5, 5);
        const qVal = R.nz(-8, 8);
        const x0 = R.int(-4, 4);
        const ans = aInt * x0 * x0 + qVal;
        const baseEq = quadEq([aInt, 1], [0, 1], [0, 1]);
        const movedEq = quadEq([aInt, 1], [0, 1], [qVal, 1]);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $${qVal}$만큼 평행이동하면 점 $(${x0}, ${vName})$${H.josa(vName, '을를')} 지납니다. 상수 $${vName}$의 값을 구하세요.`,
          answer: ans,
          solution: `평행이동한 그래프의 식은 $${movedEq}$이다. 이 그래프가 점 $(${x0}, ${vName})$${H.josa(vName, '을를')} 지나므로 $x=${x0}$, $y=${vName}$${H.josa(vName, '을를')} 대입하면 $${vName}=${ans}$이다.`
        };
      } else if (mode === 1) {

        const signA = R.pick([1, -1]);
        const aVal = R.nz(-6, 6);
        const realA = signA * aVal;
        const qVal = R.nz(-8, 8);
        const x0 = R.nz(-3, 3);
        const y0 = realA * x0 * x0 + qVal;
        const baseStr = signA === 1 ? 'y=ax^{2}' : 'y=-ax^{2}';
        const movedStr = signA === 1 ? `y=ax^{2}${H.sign(qVal)}` : `y=-ax^{2}${H.sign(qVal)}`;
        return {
          question: `이차함수 $${baseStr}$의 그래프를 $y$축의 방향으로 $${qVal}$만큼 평행이동한 그래프가 점 ${H.m(`(${x0}, ${y0})`, '을를')} 지날 때, 상수 $a$의 값을 구하세요.`,
          answer: aVal,
          solution: `평행이동한 그래프의 식은 $${movedStr}$이다. 이 그래프가 점 ${H.m(`(${x0}, ${y0})`, '을를')} 지나므로 $${y0}=${signA === 1 ? '' : '-'}a\\times ${H.par(x0)}^{2}${H.sign(qVal)}$에서 $a=${aVal}$이다.`
        };
      } else if (mode === 2) {

        const d = R.pick([1, 2, 3]);
        const n = R.pick(d === 1 ? [-4, -3, -2, -1, 1, 2, 3, 4] : d === 2 ? [-3, -1, 1, 3] : [-2, -1, 1, 2]);
        const mult = R.pick([-2, -1, 1, 2]);
        const x0 = d * mult;
        const ax2 = (n * x0 * x0) / d;
        const qVal = R.nz(-9, 9);
        const y0 = ax2 + qVal;
        const baseEq = quadEq([n, d], [0, 1], [0, 1]);
        const ca = coefA([n, d]);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $${vName}$만큼 평행이동하면 점 ${H.m(`(${x0}, ${y0})`, '을를')} 지납니다. 상수 $${vName}$의 값을 구하세요.`,
          answer: qVal,
          solution: `평행이동한 그래프의 식은 $y=${ca}x^{2}+${vName}$이다. 이 그래프가 점 ${H.m(`(${x0}, ${y0})`, '을를')} 지나므로 $${y0}=${ax2}+${vName}$에서 $${vName}=${qVal}$이다.`
        };
      } else {

        const k = R.pick([2, 3, 5, 6]);
        const d = R.pick([2, 4]);
        const n = R.pick([-3, -1, 1, 3]);
        const qNum = R.nz(-5, 5) * d;

        const yNum = n * k + qNum;
        const ans = qNum / d;
        const baseEq = quadEq([n, d], [0, 1], [0, 1]);
        const xSign = R.pick(['', '-']);
        const xTex = `${xSign}\\sqrt{${k}}`;
        const yTex = H.frac(yNum, d);
        const ptTex = `\\left(${xTex}, ${yTex}\\right)`;
        const ca = coefA([n, d]);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $y$축의 방향으로 $a$만큼 평행이동하면 점 ${H.m(ptTex, '을를')} 지난다고 할 때, 상수 $a$의 값을 구하세요.`,
          answer: ans,
          solution: `평행이동한 그래프의 식은 $y=${ca}x^{2}+a$이다. 점 ${H.m(ptTex, '을를')} 대입하면 $${yTex}=${H.frac(n * k, d)}+a$이므로 $a=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca4804',
    gen(R) {
      const mode = R.int(0, 2);
      const a = R.pick(A_POOL);
      const p = R.pick(mode === 2 ? PQ_INT : PQ_ALL);
      const baseEq = quadEq(a, [0, 1], [0, 1]);
      const movedEq = quadEq(a, p, [0, 1]);
      const pTex = H.frac(p[0], p[1]);
      const negP = [-p[0], p[1]];
      const negPTex = H.frac(negP[0], negP[1]);
      const word = R.pick(['그래프', '포물선']);

      if (mode === 0) {
        const cor = '$' + movedEq + '$';
        const w1 = '$' + quadEq(a, negP, [0, 1]) + '$';
        const w2 = '$' + quadEq(a, [0, 1], p) + '$';
        const w3 = '$' + quadEq(a, [0, 1], negP) + '$';
        const w4 = '$' + quadEq([-a[0], a[1]], p, [0, 1]) + '$';
        const w5 = '$' + quadEq([-a[0], a[1]], negP, [0, 1]) + '$';
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pTex}$만큼 평행이동한 ${word}의 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pTex}$만큼 평행이동한 ${word}의 식은 $${movedEq}$이다.`
        };
      } else if (mode === 1) {
        const cor = `$x$축의 방향으로 $${pTex}$만큼`;
        const w1 = `$x$축의 방향으로 $${negPTex}$만큼`;
        const w2 = `$y$축의 방향으로 $${pTex}$만큼`;
        const w3 = `$y$축의 방향으로 $${negPTex}$만큼`;
        const aTex = H.frac(a[0], a[1]);
        const w4 = aTex !== pTex && aTex !== negPTex ? `$x$축의 방향으로 $${aTex}$만큼` : `$x$축의 방향으로 $${H.frac(p[0] + p[1], p[1])}$만큼`;
        const w5 = `$y$축의 방향으로 $${H.frac(p[0] + 2 * p[1], p[1])}$만큼`;
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 어느 축의 방향으로 얼마만큼 평행이동한 것인지 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pTex}$만큼 평행이동한 것이다.`
        };
      } else {
        const ans = p[0];
        return {
          question: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $k$만큼 평행이동한 것입니다. 상수 $k$의 값을 구하세요.`,
          answer: ans,
          solution: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${ans}$만큼 평행이동하면 $${movedEq}$이 되므로 $k=${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca4805',
    gen(R) {
      const mode = R.int(0, 1);
      const a = R.pick(A_POOL);
      const p = R.pick(mode === 0 ? PQ_ALL : PQ_INT);
      const eq = quadEq(a, p, [0, 1]);
      const pTex = H.frac(p[0], p[1]);
      const negPTex = H.frac(-p[0], p[1]);
      const aTex = H.frac(a[0], a[1]);

      if (mode === 0) {
        const cor = `꼭짓점: $(${pTex}, 0)$, 축: $x=${pTex}$`;
        const wrongs = [
          `꼭짓점: $(${negPTex}, 0)$, 축: $x=${negPTex}$`,
          `꼭짓점: $(0, ${pTex})$, 축: $x=0$`,
          `꼭짓점: $(0, ${negPTex})$, 축: $x=0$`,
          `꼭짓점: $(${pTex}, 0)$, 축: $x=${negPTex}$`,
          `꼭짓점: $(${pTex}, 0)$, 축: $y=${pTex}$`,
          `꼭짓점: $(${aTex}, ${pTex})$, 축: $x=${pTex}$`
        ];
        const ch = H.choices(R, cor, wrongs);
        return {
          question: `이차함수 $${eq}$의 그래프에서 꼭짓점의 좌표와 축의 방정식을 차례로 구한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표는 $(${pTex}, 0)$이고 축의 방정식은 $x=${pTex}$이다.`
        };
      } else {
        const ans = p[0];
        return {
          question: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표가 $(m, n)$이고 축의 방정식이 $x=k$일 때, $m+n+k$의 값을 구하세요.`,
          answer: 2 * ans,
          solution: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표는 $(${ans}, 0)$이고 축의 방정식은 $x=${ans}$이므로 $m=${ans}$, $n=0$, $k=${ans}$이다. 따라서 $m+n+k=${2 * ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca4806',
    gen(R) {
      const mode = R.int(0, 1);

      if (mode === 0) {

        const d = R.pick([1, 2, 3, 5]);
        const n = R.pick(d === 1 ? [-4, -3, -2, -1, 1, 2, 3, 4] : [-2, -1, 1, 2]);
        const pVal = R.nz(-6, 6);
        const mult = R.int(-2, 2);
        const dx = d * mult;
        const x0 = pVal + dx;
        const ans = (n * dx * dx) / d;
        const vName = R.pick(['a', 'k', 'm']);
        const baseEq = quadEq([n, d], [0, 1], [0, 1]);
        const movedEq = quadEq([n, d], [pVal, 1], [0, 1]);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pVal}$만큼 평행이동하면 점 $(${x0}, ${vName})$${H.josa(vName, '을를')} 지납니다. 상수 $${vName}$의 값을 구하세요.`,
          answer: ans,
          solution: `평행이동한 그래프의 식은 $${movedEq}$이다. 이 그래프가 점 $(${x0}, ${vName})$${H.josa(vName, '을를')} 지나므로 $x=${x0}$, $y=${vName}$${H.josa(vName, '을를')} 대입하면 $${vName}=${ans}$이다.`
        };
      } else {

        const aVal = R.nz(-5, 5);
        const pVal = R.nz(-6, 6);
        const dx = R.nz(-3, 3);
        const x0 = pVal + dx;
        const y0 = aVal * dx * dx;
        const signP = -pVal > 0 ? '+' + (-pVal) : String(-pVal);
        return {
          question: `이차함수 $y=ax^{2}$의 그래프를 $x$축의 방향으로 $${pVal}$만큼 평행이동하면 점 ${H.m(`(${x0}, ${y0})`, '을를')} 지난다고 합니다. 상수 $a$의 값을 구하세요.`,
          answer: aVal,
          solution: `평행이동한 그래프의 식은 $y=a(x${signP})^{2}$이다. 이 그래프가 점 ${H.m(`(${x0}, ${y0})`, '을를')} 지나므로 $${y0}=a(${x0}${signP})^{2}=${dx * dx}a$에서 $a=${aVal}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'm3quadfunca4807',
    gen(R) {
      const mode = R.int(0, 2);
      const a = R.pick(A_POOL);
      const p = R.pick(mode === 2 ? PQ_INT : PQ_ALL);
      let q = R.pick(mode === 2 ? PQ_INT : PQ_ALL);
      if (p[0] === q[0] && p[1] === q[1]) q = [-q[0], q[1]];
      const baseEq = quadEq(a, [0, 1], [0, 1]);
      const movedEq = quadEq(a, p, q);
      const pTex = H.frac(p[0], p[1]);
      const qTex = H.frac(q[0], q[1]);
      const negP = [-p[0], p[1]];
      const negQ = [-q[0], q[1]];
      const negPTex = H.frac(negP[0], negP[1]);
      const negQTex = H.frac(negQ[0], negQ[1]);

      if (mode === 0) {

        const cor = '$' + movedEq + '$';
        const w1 = '$' + quadEq(a, negP, q) + '$';
        const w2 = '$' + quadEq(a, p, negQ) + '$';
        const w3 = '$' + quadEq(a, negP, negQ) + '$';
        const w4 = '$' + quadEq(a, q, p) + '$';
        const w5 = '$' + quadEq([-a[0], a[1]], p, q) + '$';
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pTex}$만큼, $y$축의 방향으로 $${qTex}$만큼 평행이동한 그래프를 나타내는 이차함수의 식을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pTex}$만큼, $y$축의 방향으로 $${qTex}$만큼 평행이동한 그래프의 식은 $${movedEq}$이다.`
        };
      } else if (mode === 1) {

        const cor = `$x$축의 방향으로 $${pTex}$만큼, $y$축의 방향으로 $${qTex}$만큼`;
        const w1 = `$x$축의 방향으로 $${negPTex}$만큼, $y$축의 방향으로 $${qTex}$만큼`;
        const w2 = `$x$축의 방향으로 $${pTex}$만큼, $y$축의 방향으로 $${negQTex}$만큼`;
        const w3 = `$x$축의 방향으로 $${negPTex}$만큼, $y$축의 방향으로 $${negQTex}$만큼`;
        const w4 = `$x$축의 방향으로 $${qTex}$만큼, $y$축의 방향으로 $${pTex}$만큼`;
        const w5 = `$x$축의 방향으로 $${negQTex}$만큼, $y$축의 방향으로 $${negPTex}$만큼`;
        const ch = H.choices(R, cor, [w1, w2, w3, w4, w5]);
        return {
          question: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 $x$축과 $y$축의 방향으로 각각 얼마만큼 평행이동한 것인지 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pTex}$만큼, $y$축의 방향으로 $${qTex}$만큼 평행이동한 것이다.`
        };
      } else {

        const pVal = p[0], qVal = q[0];
        const askSum = R.int(0, 1) === 0;
        const ans = askSum ? pVal + qVal : pVal - qVal;
        const expr = askSum ? 'm+n' : 'm-n';
        return {
          question: `이차함수 $${movedEq}$의 그래프는 이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $m$만큼, $y$축의 방향으로 $n$만큼 평행이동한 것입니다. $${expr}$의 값을 구하세요.`,
          answer: ans,
          solution: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 $${pVal}$만큼, $y$축의 방향으로 $${qVal}$만큼 평행이동한 것이므로 $m=${pVal}$, $n=${qVal}$이다. 따라서 $${expr}=${ans}$이다.`
        };
      }
    }
  });

  return {
    unit: 'm3_quadfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadfunca4801", "m3quadfunca4802", "m3quadfunca4803", "m3quadfunca4804", "m3quadfunca4805", "m3quadfunca4806", "m3quadfunca4807"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  function aStr(an, ad) {
    if (ad === 1 && an === 1) return '';
    if (ad === 1 && an === -1) return '-';
    return H.frac(an, ad);
  }
  function stdEq(an, ad, pn, pd, qn, qd) {
    const a = aStr(an, ad);
    const xTerm = pn === 0 ? 'x^{2}' : (pd === 1 ? `(x${H.sign(-pn)})^{2}` : `\\left(x${H.sign(H.frac(-pn, pd))}\\right)^{2}`);
    const qTerm = qn === 0 ? '' : H.sign(H.frac(qn, qd));
    return `y=${a}${xTerm}${qTerm}`;
  }
  ;
  ;


  T.push({
    id: 'm3quadfuncb9801',
    gen(R) {
      const mode = R.int(1, 4);
      if (mode === 1) {
        const isFrac = R.int(0, 1) === 1;
        const an = R.nz(-5, 5), ad = isFrac ? R.pick([2, 3, 4]) : 1;
        const pn = R.nz(-7, 7), pd = isFrac ? R.pick([2, 3, 5]) : 1;
        const qn = R.nz(-8, 8), qd = 1;
        if (H.gcd(an, ad) !== 1 || H.gcd(pn, pd) !== 1) return this.gen(R);
        const eq = stdEq(an, ad, pn, pd, qn, qd);
        const pTex = H.frac(pn, pd), npTex = H.frac(-pn, pd), qTex = H.frac(qn, qd), nqTex = H.frac(-qn, qd);
        const ans = `꼭짓점의 좌표: $\\left(${pTex}, ${qTex}\\right)$, 축의 방정식: $x=${pTex}$`;
        const wrongs = [
          `꼭짓점의 좌표: $\\left(${npTex}, ${qTex}\\right)$, 축의 방정식: $x=${npTex}$`,
          `꼭짓점의 좌표: $\\left(${pTex}, ${nqTex}\\right)$, 축의 방정식: $x=${pTex}$`,
          `꼭짓점의 좌표: $\\left(${npTex}, ${nqTex}\\right)$, 축의 방정식: $x=${npTex}$`,
          `꼭짓점의 좌표: $\\left(${pTex}, ${qTex}\\right)$, 축의 방정식: $x=${npTex}$`,
          `꼭짓점의 좌표: $\\left(${qTex}, ${pTex}\\right)$, 축의 방정식: $x=${qTex}$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표와 축의 방정식을 바르게 구한 것을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표는 $\\left(${pTex}, ${qTex}\\right)$이고, 축의 방정식은 $x=${pTex}$이다.`
        };
      }
      if (mode === 2) {
        const a = R.nz(-6, 6);
        const p = R.nz(-8, 8), q = R.nz(-9, 9);
        const eq = stdEq(a, 1, p, 1, q, 1);
        const askSum = R.int(0, 1) === 1;
        const ans = askSum ? p + q : p - q;
        return {
          question: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표가 $(m, n)$일 때, $${askSum ? 'm+n' : 'm-n'}$의 값을 구하세요.`,
          answer: ans,
          solution: `이차함수 $${eq}$의 그래프의 꼭짓점의 좌표는 $(${p}, ${q})$이므로 $m=${p}$, $n=${q}$이다. 따라서 $${askSum ? 'm+n' : 'm-n'}=${ans}$이다.`
        };
      }
      if (mode === 3) {
        const a = R.nz(-5, 5);
        const dx = R.nz(-7, 7), dy = R.nz(-7, 7);
        const baseEq = stdEq(a, 1, 0, 1, 0, 1);
        const newEq = stdEq(a, 1, dx, 1, dy, 1);
        const ans = `$(${dx}, ${dy})$`;
        const wrongs = [
          `$(${-dx}, ${dy})$`,
          `$(${dx}, ${-dy})$`,
          `$(${-dx}, ${-dy})$`,
          `$(${dy}, ${dx})$`,
          `$(${dx + 1}, ${dy})$`,
          `$(${dx}, ${dy - 1})$`
        ];
        const ch = H.choices(R, ans, wrongs);
        return {
          question: `이차함수 $${baseEq}$의 그래프를 $x$축의 방향으로 ${H.m(dx, '')}만큼, $y$축의 방향으로 ${H.m(dy, '')}만큼 평행이동한 그래프의 꼭짓점의 좌표를 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `평행이동한 그래프의 식은 $${newEq}$이므로 꼭짓점의 좌표는 $(${dx}, ${dy})$이다.`
        };
      }
      const a = R.nz(-4, 4);
      const p = R.nz(-6, 6), q = R.nz(-6, 6);
      const dx = R.nz(-5, 5), dy = R.nz(-5, 5);
      if (p + dx === 0 || q + dy === 0) return this.gen(R);
      const eq = stdEq(a, 1, p, 1, q, 1);
      const np = p + dx, nq = q + dy;
      const newEq = stdEq(a, 1, np, 1, nq, 1);
      const ans = np + nq;
      return {
        question: `이차함수 $${eq}$의 그래프를 $x$축의 방향으로 ${H.m(dx, '')}만큼, $y$축의 방향으로 ${H.m(dy, '')}만큼 평행이동한 그래프의 꼭짓점의 좌표가 $(m, n)$일 때, $m+n$의 값을 구하세요.`,
        answer: ans,
        solution: `평행이동한 그래프의 식은 $y=${aStr(a, 1)}(x${H.sign(-p - dx)})^{2}${H.sign(q)}${H.sign(dy)}$, 즉 $${newEq}$이다. 꼭짓점의 좌표는 $(${np}, ${nq})$이므로 $m+n=${np}${H.sign(nq)}=${ans}$이다.`
      };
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
    unit: 'm3_quadfunc',
    types: T,
    make(typeId, seed) {
      const t = T.find((x) => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["m3quadfuncb9801"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);


/*F1_LINKED*/;(function(R0,H){const keep=new Set(["f1_91_05_01_m3_f3a_u3_1_1_001", "f1_91_05_01_m3_f3a_u3_1_1_002", "f1_91_05_01_m3_f3a_u3_1_2_001", "f1_91_05_01_m3_f3a_u3_1_2_002", "f1_91_05_01_m3_f3a_u3_1_3_001", "f1_91_05_01_m3_f3a_u3_1_3_002", "f1_91_05_01_m3_f3b_u3_1_1_002", "f1_91_05_01_m3_f3b_u3_1_1_003", "f1_91_05_01_m3_f3b_u3_1_2_002", "f1_91_05_01_m3_f3b_u3_1_3_002", "f1_91_05_01_m3_f3c_u4_1_1_001", "f1_91_05_01_m3_f3c_u4_1_2_002", "f1_91_05_01_m3_f3c_u4_1_2_003", "f1_91_05_01_m3_f3c_u4_1_3_001", "f1_91_05_01_m3_f3c_u4_1_3_002", "f1_91_05_01_m3_f3d_u3_1_1_001", "f1_91_05_01_m3_f3d_u3_1_3_001", "f1_91_05_01_m3_f3e_u3_1_1_001", "f1_91_05_01_m3_f3e_u3_1_1_002", "f1_91_05_01_m3_f3e_u3_1_1_003", "f1_91_05_01_m3_f3e_u3_1_2_001", "f1_91_05_01_m3_f3e_u3_1_3_001", "f1_91_05_01_m3_f3f_u3_1_1_001", "f1_91_05_01_m3_f3f_u3_1_2_001", "f1_91_05_01_m3_f3f_u3_1_2_002", "f1_91_05_01_m3_f3g_u4_1_1_002", "f1_91_05_01_m3_f3g_u4_1_2_001", "f1_91_05_01_m3_f3h_u3_1_1_002", "f1_91_05_01_m3_f3h_u3_1_3_001", "f1_91_05_01_m3_f3i_u4_1_2_002", "f1_91_05_01_m3_f3j_u3_1_1_001", "f1_91_05_01_m3_f3j_u3_1_3_001", "f1_91_05_02_m3_f3a_u3_1_1_003", "f1_91_05_02_m3_f3a_u3_1_1_005", "f1_91_05_02_m3_f3a_u3_1_1_006", "f1_91_05_02_m3_f3a_u3_1_1_008", "f1_91_05_02_m3_f3a_u3_1_1_009", "f1_91_05_02_m3_f3a_u3_1_1_014", "f1_91_05_02_m3_f3a_u3_1_2_006", "f1_91_05_02_m3_f3a_u3_1_3_003", "f1_91_05_02_m3_f3a_u3_1_3_009", "f1_91_05_02_m3_f3b_u3_1_1_001", "f1_91_05_02_m3_f3b_u3_1_1_007", "f1_91_05_02_m3_f3b_u3_1_2_003", "f1_91_05_02_m3_f3b_u3_1_2_006"]);const R=g=>{g.types=g.types.filter(t=>keep.has(t.id));if(g.types.length)R0(g)};
(function(REGISTER,H){
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});


function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  const g = gcd(n, d);
  n /= g; d /= g;
  if (d === 1) return String(n);
  return n < 0 ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`;
}
function simplifySqrt(n) {
  n = Math.round(n);
  if (n <= 0) return [0, 1];
  let coef = 1, rad = n;
  for (let i = 2; i * i <= rad; i++) {
    while (rad % (i * i) === 0) {
      coef *= i;
      rad /= i * i;
    }
  }
  return [coef, rad];
}
function fmtSqrt(coef, rad) {
  if (coef === 0) return "0";
  if (rad === 1) return String(coef);
  if (coef === 1) return `\\sqrt{${rad}}`;
  if (coef === -1) return `-\\sqrt{${rad}}`;
  return `${coef}\\sqrt{${rad}}`;
}
function fmtSqrtN(n) {
  const [c, r] = simplifySqrt(n);
  return fmtSqrt(c, r);
}
function makeChoices(correct, distractors) {
  const marks = ['①', '②', '③', '④', '⑤'];
  const pool = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (s && !pool.includes(s)) pool.push(s);
    if (pool.length === 5) break;
  }
  let guard = 0;
  while (pool.length < 5 && guard < 50) {
    guard++;
    const cand = `$${guard + 10}$`;
    if (!pool.includes(cand)) pool.push(cand);
  }
  const shuffled = shuffle(pool);
  const idx = shuffled.indexOf(String(correct));
  return { choices: shuffled, answer: marks[idx] };
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Picture_Tool SVG helpers (기하-수치 동기화 & 인접 각 호 어긋남 처리)
const PT = {
  svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="max-width:100%;height:auto;"><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  },
  line(x1, y1, x2, y2, opts = {}) {
    const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
    const sw = opts.sw || 1.5;
    const col = opts.col || '#111';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
  },
  text(x, y, txt, opts = {}) {
    const fs = opts.fs || 13;
    const anchor = opts.anchor || 'middle';
    const col = opts.col || '#111';
    const italic = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${fs}" font-family="Times New Roman, serif" fill="${col}" stroke="white" stroke-width="3" paint-order="stroke"${italic}>${escHtml(txt)}</text>`;
  },
  dot(x, y, r = 3, col = '#111') {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}"/>`;
  },
  rightAngle(vx, vy, p1x, p1y, p2x, p2y, sz = 9) {
    const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
    const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
    const u1x = (p1x - vx) / d1 * sz, u1y = (p1y - vy) / d1 * sz;
    const u2x = (p2x - vx) / d2 * sz, u2y = (p2y - vy) / d2 * sz;
    return `<path d="M ${(vx + u1x).toFixed(1)},${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)},${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)},${(vy + u2y).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>`;
  },
  angleArc(vx, vy, p1x, p1y, p2x, p2y, r = 20, label = '', col = '#2563eb') {
    let a1 = Math.atan2(p1y - vy, p1x - vx);
    let a2 = Math.atan2(p2y - vy, p2x - vx);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vx + r * Math.cos(a1), sy = vy + r * Math.sin(a1);
    const ex = vx + r * Math.cos(a2), ey = vy + r * Math.sin(a2);
    let out = `<path d="M ${sx.toFixed(1)},${sy.toFixed(1)} A ${r},${r} 0 0,${sweep} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.3"/>`;
    if (label) {
      const mid = a1 + diff / 2;
      const lr = r + 13;
      out += PT.text(vx + lr * Math.cos(mid), vy + lr * Math.sin(mid), label, { fs: 12, col });
    }
    return out;
  },
  // 인접 각 호 어긋남 처리용 반지름 배열
  staggerRadii: [18, 27, 21, 30],
  drawRightTri(opts) {
    // opts: { aLabel, bLabel, cLabel, abLabel, bcLabel, acLabel, angleA, angleB, w, h }
    const w = opts.w || 220, h = opts.h || 180;
    const deg = opts.deg || 38;
    const rad = deg * Math.PI / 180;
    const base = 120;
    const height = Math.min(115, Math.max(45, base * Math.tan(rad)));
    const Cx = 165, Cy = 140;
    const Ax = Cx - base, Ay = Cy;
    const Bx = Cx, By = Cy - height;
    let body = `<polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += PT.rightAngle(Cx, Cy, Ax, Ay, Bx, By, 9);
    if (opts.angleA) body += PT.angleArc(Ax, Ay, Bx, By, Cx, Cy, 22, opts.angleA);
    if (opts.angleB) body += PT.angleArc(Bx, By, Cx, Cy, Ax, Ay, 22, opts.angleB);
    body += PT.text(Ax - 12, Ay + 6, opts.aLabel || 'A');
    body += PT.text(Bx + 6, By - 12, opts.bLabel || 'B');
    body += PT.text(Cx + 12, Cy + 6, opts.cLabel || 'C');
    if (opts.acLabel) body += PT.text((Ax + Cx) / 2, Cy + 16, opts.acLabel, { fs: 12 });
    if (opts.bcLabel) body += PT.text(Cx + 20, (By + Cy) / 2, opts.bcLabel, { fs: 12 });
    if (opts.abLabel) body += PT.text((Ax + Bx) / 2 - 16, (Ay + By) / 2 - 10, opts.abLabel, { fs: 12 });
    return PT.svg(w, h, body);
  },
  drawNumberLine(opts) {
    const w = opts.w || 280, h = opts.h || 70;
    const min = opts.min ?? -3, max = opts.max ?? 5;
    const pad = 25, y = 38;
    const scale = (w - 2 * pad) / (max - min);
    const toX = v => pad + (v - min) * scale;
    let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
    body += `<polygon points="${w - pad + 12},${y} ${w - pad + 5},${y - 4} ${w - pad + 5},${y + 4}" fill="#111"/>`;
    for (let v = min; v <= max; v++) {
      const x = toX(v);
      body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
      body += PT.text(x, y + 16, String(v), { fs: 11 });
    }
    for (const pt of (opts.points || [])) {
      const x = toX(pt.x);
      body += PT.dot(x, y, 4, pt.col || '#dc2626');
      if (pt.label) body += PT.text(x, y - 16, pt.label, { fs: 12, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCoordPlane(opts) {
    const w = opts.w || 220, h = opts.h || 220;
    const xr = opts.xRange || [-5, 5], yr = opts.yRange || [-5, 5];
    const pad = 22;
    const sx = (w - 2 * pad) / (xr[1] - xr[0]);
    const sy = (h - 2 * pad) / (yr[1] - yr[0]);
    const toX = x => pad + (x - xr[0]) * sx;
    const toY = y => h - pad - (y - yr[0]) * sy;
    const ox = toX(0), oy = toY(0);
    let body = '';
    if (opts.grid !== false) {
      for (let x = xr[0]; x <= xr[1]; x++) body += PT.line(toX(x), pad, toX(x), h - pad, { sw: 0.5, col: '#e5e7eb' });
      for (let y = yr[0]; y <= yr[1]; y++) body += PT.line(pad, toY(y), w - pad, toY(y), { sw: 0.5, col: '#e5e7eb' });
    }
    body += PT.line(pad - 6, oy, w - pad + 6, oy, { sw: 1.3 });
    body += PT.line(ox, h - pad + 6, ox, pad - 6, { sw: 1.3 });
    body += PT.text(w - pad + 12, oy, 'x', { fs: 12, italic: true });
    body += PT.text(ox, pad - 12, 'y', { fs: 12, italic: true });
    body += PT.text(ox - 9, oy + 10, 'O', { fs: 11 });
    for (const fn of (opts.curves || [])) {
      let d = '';
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const x = xr[0] + (xr[1] - xr[0]) * i / steps;
        const y = fn.fn(x);
        if (y >= yr[0] - 0.5 && y <= yr[1] + 0.5) {
          const px = toX(x), py = toY(y);
          d += (d === '' ? `M ${px.toFixed(1)},${py.toFixed(1)}` : ` L ${px.toFixed(1)},${py.toFixed(1)}`);
        } else if (d !== '') {
          body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
          d = '';
        }
      }
      if (d !== '') body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
    }
    for (const pt of (opts.points || [])) {
      const px = toX(pt.x), py = toY(pt.y);
      body += PT.dot(px, py, 3.5, pt.col || '#dc2626');
      if (pt.label) body += PT.text(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { fs: 11, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCircleScene(opts) {
    // opts: { r, cx, cy, w, h, lines: [[x1,y1,x2,y2,dash]], points: [{x,y,label,dx,dy}], arcs: [{vx,vy,p1x,p1y,p2x,p2y,r,label}], texts: [{x,y,t}] }
    const w = opts.w || 220, h = opts.h || 200;
    const cx = opts.cx || w / 2, cy = opts.cy || h / 2, r = opts.r || 68;
    let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    if (opts.showCenter !== false) {
      body += PT.dot(cx, cy, 2.5, '#111');
      body += PT.text(cx - 10, cy + 10, 'O', { fs: 12 });
    }
    for (const l of (opts.lines || [])) {
      body += PT.line(l[0], l[1], l[2], l[3], { dash: l[4] || '' });
    }
    for (const a of (opts.arcs || [])) {
      body += PT.angleArc(a.vx, a.vy, a.p1x, a.p1y, a.p2x, a.p2y, a.r || 20, a.label || '');
    }
    for (const ra of (opts.rightAngles || [])) {
      body += PT.rightAngle(ra.vx, ra.vy, ra.p1x, ra.p1y, ra.p2x, ra.p2y, ra.sz || 8);
    }
    for (const p of (opts.points || [])) {
      body += PT.dot(p.x, p.y, 2.8, '#111');
      if (p.label) body += PT.text(p.x + (p.dx || 0), p.y + (p.dy || -12), p.label, { fs: 12 });
    }
    for (const t of (opts.texts || [])) {
      body += PT.text(t.x, t.y, t.t, { fs: t.fs || 12 });
    }
    return PT.svg(w, h, body);
  }
};


function _localizeProblem(res) {
  if (!res || typeof res !== 'object') return res;
  const NAMES_NB = ["수아", "현우", "민수", "윤호", "민지", "지우", "지호", "민서", "민호", "준호", "준희", "지유", "민재", "태호", "시우", "혜수", "지혜", "태희", "민규", "서아", "주희", "윤서", "미희", "은서", "유나", "현서", "승우", "정우", "현수", "지희", "경수", "예지", "준우", "은지", "주호", "은주", "진희", "찬우", "선아", "지아", "예나", "서우", "연우", "건우", "선우", "진우", "시후", "동하", "규하", "서하", "철수", "영희", "영수", "수지", "세아", "채아", "다혜", "예서", "소희", "보미", "소미", "재희", "도희", "도하", "연서", "동규", "가희", "나래", "다해", "라희", "아라", "하리", "수하", "유하", "시하", "태하", "규리", "다희", "건희", "찬희", "승희", "경희", "영서", "민하", "준하", "태우", "재우"];
  const NAMES_B = ["도윤", "지민", "하은", "서준", "예진", "태현", "채원", "서연", "예준", "찬솔", "민준", "재훈", "수진", "지안", "지성", "한빛", "상민", "지연", "지훈", "혜진", "동진", "수빈", "원준", "미란", "태민", "정민", "서진", "성진", "다현", "세영", "하린", "수민", "태성", "미진", "서윤", "재석", "영민", "혜정", "민성", "승현", "경민", "준영", "미영", "나은", "하진", "주형", "지윤", "현진", "소민", "현민", "민정", "하준", "주원", "우진", "현준", "승민", "지환", "도현", "태윤", "재현", "재민", "성민", "성현", "성훈", "동현", "강민", "찬영", "민혁", "민석", "준혁", "승훈", "하윤", "서현", "예은", "예린", "소윤", "유진", "수현", "지원", "나연", "다은", "소연", "채윤", "시은", "가은", "세은", "주은", "아린", "아윤", "지율", "소율", "다인", "한솔", "한결", "라온", "유준", "시윤", "은빈", "가빈", "다빈", "하람", "가람", "나윤"];
  const NOUN_GROUPS = [["도서관", "체육관", "박물관", "미술관", "과학관", "수영장", "운동장", "식물원", "동물원", "영화관", "수족관", "캠핑장", "공연장", "전시장", "복지관", "학원", "공원"], ["문구점", "편의점", "서점", "빵집", "식당", "시장", "화방", "약국"], ["수박", "레몬", "멜론", "자몽"], ["연필", "볼펜", "공책", "형광펜", "필통", "색연필", "수첩", "사인펜"], ["사탕", "초콜릿", "도넛", "머핀", "푸딩", "마카롱", "와플", "베이글"], ["튤립", "카네이션", "백합", "목련", "연꽃", "동백", "벚꽃"], ["소설책", "만화책", "동화책", "위인전", "수필집", "과학책", "역사책"], ["구슬", "바둑돌", "조약돌"], ["마트", "카페", "놀이터", "약수터", "휴게소", "보건소"], ["사과", "포도", "딸기", "복숭아", "바나나", "오렌지", "키위", "망고", "자두", "체리", "참외"], ["지우개", "노트", "색종이", "스티커", "메모지"], ["과자", "쿠키", "젤리", "케이크", "파이", "타르트", "카스텔라", "크래커"], ["우유", "주스", "음료수", "두유", "코코아", "식혜", "보리차"], ["장미", "국화", "개나리", "진달래", "코스모스", "해바라기", "라벤더"]];
  const HOME_BASE_B = ['자택', '별장', '민박'];
  const HOME_BASE_ALL = ['자택', '숙소', '본가'];
  const ELDER_HOME = ['외할머니 댁', '이모 댁', '고모 댁', '삼촌 댁'];

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pickRand = arr => arr[Math.floor(Math.random() * arr.length)];

  // Extract visible text from SVG including 1-char <text> sequences
  function extractSvgText(svg) {
    if (typeof svg !== 'string') return '';
    let out = '';
    const re = /<text\b[^>]*>([^<]*)<\/text>/g;
    let m;
    while ((m = re.exec(svg)) !== null) {
      out += m[1];
    }
    return out + ' ' + svg.replace(/<[^>]+>/g, ' ');
  }

  // Collect all text to build a single consistent mapping per problem
  const parts = [];
  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') parts.push(res[k]);
  }
  if (Array.isArray(res.choices)) {
    for (const c of res.choices) {
      if (typeof c === 'string') parts.push(c);
      else if (c && typeof c.text === 'string') parts.push(c.text);
    }
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') parts.push(extractSvgText(res[k]));
  }
  const corpus = parts.join('\n');
  if (!corpus) return res;

  // Mask LaTeX math $...$ before scanning
  const corpusNoMath = corpus.replace(/\$[^$]*\$/g, ' ');

  // Particle suffix regex for Korean word boundary matching
  const NAME_TAIL = '(?=(?:이?(?:는|은|가|와|과|의|를|을|에게|한테|보다|도|만|랑|이랑|네|씨|군|양|야|아|께|께서|처럼|부터|까지|마저|조차|밖에)(?![가-힣])|이(?=[^가-힣]|$)|[^가-힣]|$))';
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들){0,3}(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundB.push(name);
        used.add(name);
      }
    }
  }

  for (const name of foundNB) {
    const pool = NAMES_NB.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }
  for (const name of foundB) {
    const pool = NAMES_B.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }

  // 2. Scan & map category nouns (same category & same batchim, no collisions)
  for (const grp of NOUN_GROUPS) {
    const found = [];
    for (const w of grp) {
      if (corpusNoMath.includes(w)) { used.add(w);
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath) && corpusNoMath.split(w).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
          found.push(w);
          used.add(w);
        }
      }
    }
    for (const w of found) {
      const pool = grp.filter(x => !used.has(x));
      if (pool.length > 0) {
        const repl = pickRand(pool);
        map.set(w, { repl, isName: false });
        used.add(repl);
      }
    }
  }

  // 3. Contextual home phrases (never bare '집'!)
  const hasJibeuro = /(?<![가-힣])집으로(?![가-힣])/.test(corpusNoMath);
  const hasHomeCtx = hasJibeuro || /(?<![가-힣])집(?:에서|까지| 앞)(?![가-힣])/.test(corpusNoMath);
  const homeBase = hasHomeCtx ? pickRand(hasJibeuro ? HOME_BASE_B : HOME_BASE_ALL) : null;
  const hasHalmeoni = corpusNoMath.includes('할머니 댁');
  const elderRepl = hasHalmeoni ? pickRand(ELDER_HOME) : null;

  if (map.size === 0 && !homeBase && !elderRepl) return res;

  // Precompile replacement regexes (longest first)
  const entries = Array.from(map.entries()).sort((a, b) => b[0].length - a[0].length);
  const compiled = entries.map(([orig, info]) => ({
    orig,
    repl: info.repl,
    re: new RegExp('(?<![가-힣])' + escRe(orig) + (info.isName ? NAME_TAIL : NOUN_TAIL), 'g')
  }));

  function replacePlainText(str) {
    if (typeof str !== 'string' || !str) return str;
    // Protect LaTeX $...$ and HTML tags
    const tokens = [];
    let s = str.replace(/(\$[^$]*\$|<[^>]*>)/g, m => {
      tokens.push(m);
      return `\uE010${tokens.length - 1}\uE011`;
    });
    // Single-pass token substitution to prevent chain-replacement (A->B then B->C)
    const ph = [];
    for (const item of compiled) {
      if (s.includes(item.orig)) {
        s = s.replace(item.re, () => {
          ph.push(item.repl);
          return `\uE012${ph.length - 1}\uE013`;
        });
      }
    }
    if (homeBase) {
      s = s.replace(/(?<![가-힣])집(에서|까지|으로| 앞)(?![가-힣])/g, (_, tail) => {
        ph.push(homeBase + tail);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (elderRepl) {
      s = s.replace(/할머니 댁/g, () => {
        ph.push(elderRepl);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (ph.length > 0) {
      s = s.replace(/\uE012(\d+)\uE013/g, (_, i) => ph[Number(i)]);
    }
    if (tokens.length > 0) {
      s = s.replace(/\uE010(\d+)\uE011/g, (_, i) => tokens[Number(i)]);
    }
    return s;
  }

  function replaceSvg(svg) {
    if (typeof svg !== 'string' || !svg) return svg;
    // 1. Replace normal text nodes inside tags (e.g. <text>민서</text>)
    let s = svg.replace(/>([^<]+)</g, (m, txt) => {
      if (!/[가-힣]/.test(txt)) return m;
      return '>' + replacePlainText(txt) + '<';
    });
    // 2. Replace consecutive 1-char <text ...>c</text> sequences (PT.drawCoordPlaneK22A)
    const textTagRe = /(<text\b[^>]*>)([가-힣])(<\/text>)/g;
    const nodes = [];
    let m;
    while ((m = textTagRe.exec(s)) !== null) {
      const xm = m[1].match(/\bx="([^"]+)"/);
      const ym = m[1].match(/\by="([^"]+)"/);
      nodes.push({
        start: m.index,
        end: m.index + m[0].length,
        open: m[1],
        ch: m[2],
        close: m[3],
        x: xm ? parseFloat(xm[1]) : NaN,
        y: ym ? parseFloat(ym[1]) : NaN
      });
    }
    if (nodes.length >= 2) {
      // Group strictly adjacent <text> tags on the same line (same y, close x)
      const runs = [];
      let cur = [nodes[0]];
      for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1], nxt = nodes[i];
        const gap = s.slice(prev.end, nxt.start);
        const sameLine = (isNaN(prev.x) || isNaN(nxt.x) || isNaN(prev.y) || isNaN(nxt.y))
          ? true
          : (Math.abs(nxt.y - prev.y) < 2.5 && (nxt.x - prev.x) > 0 && (nxt.x - prev.x) < 28);
        if (/^\s*$/.test(gap) && sameLine) {
          cur.push(nxt);
        } else {
          if (cur.length >= 2) runs.push(cur);
          cur = [nxt];
        }
      }
      if (cur.length >= 2) runs.push(cur);

      // Apply replacements right-to-left on char runs (same-length words only so x coords stay exact)
      const edits = [];
      for (const run of runs) {
        const word = run.map(n => n.ch).join('');
        for (const item of compiled) {
          if (item.orig.length === item.repl.length && word.includes(item.orig)) {
            let pos = 0;
            while ((pos = word.indexOf(item.orig, pos)) !== -1) {
              // Check boundary within the run
              const beforeOk = (pos === 0);
              const afterOk = (pos + item.orig.length === word.length) || /^(?:이|는|은|가|와|과|의|를|을|도|만)$/.test(word.slice(pos + item.orig.length));
              if (beforeOk && afterOk) {
                for (let k = 0; k < item.orig.length; k++) {
                  const nd = run[pos + k];
                  edits.push({ start: nd.start, end: nd.end, rep: nd.open + item.repl[k] + nd.close });
                }
              }
              pos += item.orig.length;
            }
          }
        }
      }
      if (edits.length > 0) {
        edits.sort((a, b) => b.start - a.start);
        for (const e of edits) {
          s = s.slice(0, e.start) + e.rep + s.slice(e.end);
        }
      }
    }
    return s;
  }

  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') res[k] = replacePlainText(res[k]);
  }
  if (Array.isArray(res.choices)) {
    res.choices = res.choices.map(c => {
      if (typeof c === 'string') return replacePlainText(c);
      if (c && typeof c.text === 'string') return { ...c, text: replacePlainText(c.text) };
      return c;
    });
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') res[k] = replaceSvg(res[k]);
  }
  return res;
}
// === _localizeProblem END ===

const __F1_F={
"f1_91_05_01_m3_f3a_u3_1_1_001":function() {
  const _l_res = (function() {
  const k1 = randInt(2, 15), k2 = randInt(2, 6), k3 = randInt(2, 8), k4 = randInt(2, 5), k5 = randInt(1, 5);
  const pool = [
    { expr: `$y=\\dfrac{${k1}}{x^{2}}$`, ok: false, reason: '분모에 $x$가 있어 이차함수가 아니다.' },
    { expr: `$y=x^{2}-(${k2}-x)$`, ok: true, reason: '$y=x^{2}+x-' + k2 + '$이므로 이차함수이다.' },
    { expr: `$y=x(x+${k3})$`, ok: true, reason: '$y=x^{2}+' + k3 + 'x$이므로 이차함수이다.' },
    { expr: `$y=${k4}(x-1)+${k5}$`, ok: false, reason: '일차함수이다.' },
    { expr: `$y=x(x^{2}+${k5})$`, ok: false, reason: '삼차함수이다.' },
    { expr: `$y=${k2}x^{2}-(${k2}x^{2}-x+1)$`, ok: false, reason: '$x^{2}$항이 소거되어 일차함수이다.' },
    { expr: `$y=(x+${k4})^{2}-${k5}$`, ok: true, reason: '전개하면 $x^{2}$항이 살아있는 이차함수이다.' }
  ];
  const picked = shuffle(pool).slice(0, 5);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const listStr = picked.map((p, i) => `${marks[i]}. ${p.expr}`).join(' ');
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$에서 이차함수인 것의 개수를 구하시오.\n$<$보기$>$ ${listStr}`;
  const solution = `이차함수인 것은 ${okMarks ? okMarks + '으로' : '없으므로'} 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3a_u3_1_1_002":function() {
  const _l_res = (function() {
  const b = randInt(2, 6), c = randInt(1, 7);
  const x1 = randInt(1, 3), x2 = -randInt(1, 3);
  const f = x => x * x + b * x - c;
  const v1 = f(x1), v2 = f(x2), ans = v1 + v2;
  const stem = `이차함수 $f(x)=x^{2}+${b}x-${c}$에 대하여 $f(${x1})+f(${x2})$의 값을 구하시오.`;
  const solution = `$f(${x1})=${x1}^{2}+${b}\\times(${x1})-${c}=${v1}$, $f(${x2})=(${x2})^{2}+${b}\\times(${x2})-${c}=${v2}$이다.\n따라서 $f(${x1})+f(${x2})=${v1}+(${v2})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3a_u3_1_2_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), h = randInt(2, 6) * 2, d = randInt(2, 7);
  const pool = [
    { txt: `반지름의 길이가 $x\\,\\mathrm{cm}$인 원의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true, eq: `$y=\\pi x^{2}$` },
    { txt: `한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\,\\mathrm{cm}$`, ok: false, eq: `$y=4x$` },
    { txt: `윗변의 길이가 $x\\,\\mathrm{cm}$, 아랫변의 길이가 $${a}x\\,\\mathrm{cm}$, 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: false, eq: `$y=${(1+a)*h/2}x$` },
    { txt: `가로의 길이가 $x\\,\\mathrm{cm}$, 세로의 길이가 $(x+${d})\\,\\mathrm{cm}$인 직사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true, eq: `$y=x^{2}+${d}x$` },
    { txt: `한 변의 길이가 $(x+${a})\\,\\mathrm{cm}$인 정사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true, eq: `$y=(x+${a})^{2}$` },
    { txt: `밑변의 길이가 $${a}x\\,\\mathrm{cm}$, 높이가 $${h}\\,\\mathrm{cm}$인 삼각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: false, eq: `$y=${a*h/2}x$` }
  ];
  const picked = shuffle(pool).slice(0, 4);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
  const cnt = picked.filter(p => p.ok).length;
  const stem = `다음 $<$보기$>$에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const okStr = picked.map((p, i) => p.ok ? `${marks[i]}(${p.eq})` : null).filter(Boolean).join(', ');
  const solution = `이차함수인 것은 ${okStr}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3a_u3_1_2_002":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const b = randInt(2, 9);
  const x = randInt(2, 4);
  const ans = a * x * x + b;
  const stem = `이차함수 $f(x)=${a}x^{2}+${b}$에 대하여 $f(${x})$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 1}$`, `$${ans + 2}$`, `$${-ans}$`]);
  const solution = `$f(${x})=${a}\\times ${x}^{2}+${b}=${a * x * x}+${b}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3a_u3_1_3_001":function() {
  const _l_res = (function() {
  const area = randInt(20, 40), k = randInt(2, 5), spd = randInt(40, 80);
  const pool = [
    { txt: `한 변의 길이가 $x\\,\\mathrm{cm}$인 정육각형의 둘레의 길이 $y\\,\\mathrm{cm}$`, ok: false },
    { txt: `가로의 길이가 $x\\,\\mathrm{cm}$이고 넓이가 $${area}\\,\\mathrm{cm}^{2}$인 직사각형의 세로의 길이 $y\\,\\mathrm{cm}$`, ok: false },
    { txt: `두 대각선의 길이가 $x\\,\\mathrm{cm}$, $${k}x\\,\\mathrm{cm}$인 마름모의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `반지름의 길이가 $x\\,\\mathrm{cm}$인 원의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `자동차가 시속 $${spd}\\,\\mathrm{km}$로 $x$시간 동안 달린 거리 $y\\,\\mathrm{km}$`, ok: false },
    { txt: `한 모서리의 길이가 $x\\,\\mathrm{cm}$인 정육면체의 겉넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true }
  ];
  const picked = shuffle(pool).slice(0, 5);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3a_u3_1_3_002":function() {
  const _l_res = (function() {
  const b = randInt(2, 5), c = randInt(1, 6);
  const x1 = -randInt(2, 4), x2 = randInt(1, 3);
  const f = x => x * x + b * x + c;
  const v1 = f(x1), v2 = f(x2), ans = v1 + v2;
  const stem = `이차함수 $f(x)=x^{2}+${b}x+${c}$에 대하여 $f(${x1})+f(${x2})$의 값을 구하시오.`;
  const solution = `$f(${x1})=(${x1})^{2}+${b}\\times(${x1})+${c}=${v1}$, $f(${x2})=${x2}^{2}+${b}\\times${x2}+${c}=${v2}$이다.\n따라서 $f(${x1})+f(${x2})=${v1}+(${v2})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3b_u3_1_1_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(1, 4);
  const pool = [
    { txt: `$y=\\dfrac{1}{${a}}x$`, ok: false },
    { txt: `$y=\\dfrac{x}{${b}}+${c}$`, ok: false },
    { txt: `$y=${b}-${a}x^{2}$`, ok: true },
    { txt: `$y=${a}x^{2}-(x+${c})^{2}$`, ok: true },
    { txt: `$y=\\dfrac{${c}}{x^{2}}+1$`, ok: false },
    { txt: `$y=x^{2}(x-${b})-x^{3}$`, ok: true }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$ 중 이차함수인 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `정리하였을 때 $y=ax^{2}+bx+c\\,(a\\neq 0)$ 꼴인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3b_u3_1_1_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 5), c = randInt(1, 5);
  const x = -randInt(1, 3);
  const ans = a * x * x + b * x - c;
  const stem = `이차함수 $y=f(x)$에서 $y=${a}x^{2}+${b}x-${c}$일 때, $f(${x})$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`, `$${-ans}$`]);
  const solution = `$f(${x})=${a}\\times(${x})^{2}+${b}\\times(${x})-${c}=${a*x*x}+(${b*x})-${c}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3b_u3_1_2_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const stem = `다음 $<$보기$>$ 중 이차함수인 것을 모두 짝지은 것을 고르시오.\n$<$보기$>$ ㄱ. $y=x^{2}-${k}$ ㄴ. $y=-${k}x+2$ ㄷ. $y=(x+${k})^{2}-x^{2}$ ㄹ. $y=(${k}x+1)^{2}-${k}x^{2}$ ㅁ. $y=\\dfrac{${k}}{x^{2}}$ ㅂ. $y=x(2x-1)+x$`;
  const mc = makeChoices('ㄱ, ㄹ, ㅂ', ['ㄱ, ㄷ, ㄹ', 'ㄱ, ㄷ, ㅁ', 'ㄱ, ㄷ, ㅂ', 'ㄱ, ㄷ, ㄹ, ㅂ']);
  const solution = `ㄱ은 이차함수이고, ㄴ은 일차함수이다.\nㄷ은 정리하면 $y=${2*k}x+${k*k}$로 일차함수이며, ㄹ은 $x^{2}$항의 계수가 $${k*k-k}\\neq 0$인 이차함수, ㅁ은 분수식, ㅂ은 $y=2x^{2}$으로 이차함수이다.\n따라서 이차함수인 것은 ㄱ, ㄹ, ㅂ이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3b_u3_1_2_002":function() {
  const _l_res = (function() {
  const a = -randInt(2, 4), b = randInt(1, 4), c = randInt(2, 7);
  const x1 = randInt(1, 2), x2 = -randInt(1, 3);
  const f = x => a * x * x - b * x + c;
  const v1 = f(x1), v2 = f(x2), ans = v1 + v2;
  const stem = `이차함수 $f(x)=${a}x^{2}-${b}x+${c}$에 대하여 $f(${x1})+f(${x2})$의 값을 구하시오.`;
  const solution = `$f(${x1})=${v1}$, $f(${x2})=${v2}$이므로 $f(${x1})+f(${x2})=${v1}+(${v2})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3b_u3_1_3_002":function() {
  const _l_res = (function() {
  const c = randInt(1, 5);
  const a = randInt(3, 7);
  const f1 = -1 + a - c;
  const x2 = randInt(2, 4);
  const ans = -x2 * x2 + a * x2 - c;
  const stem = `이차함수 $y=f(x)$에서 $y=-x^{2}+ax-${c}$이고 $f(1)=${f1}$일 때, $f(${x2})$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 1}$`, `$${ans + 2}$`]);
  const solution = `$f(1)=-1+a-${c}=${f1}$이므로 $a=${a}$이다.\n따라서 $f(${x2})=-${x2}^{2}+${a}\\times${x2}-${c}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3c_u4_1_1_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const c = randInt(1, 5);
  const correct = `$y=(${k}+x)(${k}-x)$`;
  const dist = [
    `$y=${k}$`,
    `$y=(x-${k})^{2}-x^{2}$`,
    `$y=${k}x^{3}+x$`,
    `$y=${c}x-1$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 이차함수인 것을 고르시오.`;
  const solution = `$y=(${k}+x)(${k}-x)=-x^{2}+${k*k}$이므로 $x$에 대한 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3c_u4_1_1_002":function() {
  const _l_res = (function() {
  const a = -randInt(2, 4), b = randInt(2, 5);
  const f = x => a * x * x + b * x;
  const ans = f(-1) + f(1);
  const stem = `이차함수 $f(x)=${a}x^{2}+${b}x$에 대하여 $f(-1)+f(1)$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 2}$`, `$${ans + 4}$`]);
  const solution = `$f(-1)=${f(-1)}$, $f(1)=${f(1)}$이므로 $f(-1)+f(1)=${f(-1)}+(${f(1)})=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3c_u4_1_2_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const stem = `다음 $<$보기$>$에서 이차함수인 것을 모두 고른 것을 고르시오.\n$<$보기$>$ ㄱ. $y=-${k}x+2$ ㄴ. $y=-x^{2}+${k}x$ ㄷ. $y=-x^{3}+${k}x+1$ ㄹ. $y=x(x+${k})-2$`;
  const mc = makeChoices('ㄴ, ㄹ', ['ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ', 'ㄱ, ㄴ, ㄹ']);
  const solution = `ㄱ은 일차함수, ㄷ은 삼차함수이고, ㄴ과 ㄹ($y=x^{2}+${k}x-2$)은 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3c_u4_1_2_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(2, 6), h = randInt(4, 8);
  const correct = `밑변의 길이가 $${a}x$, 높이가 $${b}x$인 평행사변형의 넓이 $y$`;
  const dist = [
    `한 변의 길이가 $x$인 정사각형의 둘레의 길이 $y$`,
    `가로의 길이가 $${a}x$, 세로의 길이가 $${b}x$인 직사각형의 둘레의 길이 $y$`,
    `윗변의 길이가 $x$, 아랫변의 길이가 $${a}x$, 높이가 $${h}$인 사다리꼴의 넓이 $y$`,
    `반지름의 길이가 $x$인 반원의 둘레의 길이 $y$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르시오.`;
  const solution = `평행사변형의 넓이는 $y=${a}x\\times ${b}x=${a*b}x^{2}$이므로 $y$는 $x$에 대한 이차함수이다. (나머지는 모두 $x$에 대한 일차함수이다.)`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3c_u4_1_2_003":function() {
  const _l_res = (function() {
  const b = randInt(2, 6), x = -1, fval = randInt(1, 5);
  const a = fval - (1 + b);
  const stem = `이차함수 $y=f(x)$에서 $f(x)=x^{2}-${b}x+a$이고 $f(-1)=${fval}$일 때, 상수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${a}$`, [`$${a - 4}$`, `$${a - 2}$`, `$${a + 2}$`, `$${a + 4}$`]);
  const solution = `$f(-1)=(-1)^{2}-${b}\\times(-1)+a=${1+b}+a=${fval}$이므로 $a=${a}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3c_u4_1_3_001":function() {
  const _l_res = (function() {
  const d = randInt(2, 6), s = randInt(4, 12), t = randInt(2, 5);
  const correct = `가로의 길이가 $x\\,\\mathrm{cm}$, 세로의 길이가 $(x+${d})\\,\\mathrm{cm}$인 직사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`;
  const dist = [
    `한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\,\\mathrm{cm}$`,
    `넓이가 $${s}\\,\\mathrm{cm}^{2}$인 직각삼각형의 밑변의 길이 $x\\,\\mathrm{cm}$, 높이 $y\\,\\mathrm{cm}$`,
    `한 모서리의 길이가 $x\\,\\mathrm{cm}$인 정육면체의 부피 $y\\,\\mathrm{cm}^{3}$`,
    `시속 $x\\,\\mathrm{km}$로 $${t}$시간 동안 달린 거리 $y\\,\\mathrm{km}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르시오.`;
  const solution = `직사각형의 넓이는 $y=x(x+${d})=x^{2}+${d}x$이므로 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3c_u4_1_3_002":function() {
  const _l_res = (function() {
  const b = randInt(3, 7), fval = randInt(3, 8);
  const a = fval - (-1 + b);
  const stem = `이차함수 $y=f(x)$에서 $f(x)=-x^{2}+${b}x+a$이고 $f(1)=${fval}$일 때, 상수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${a}$`, [`$${a - 3}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`]);
  const solution = `$f(1)=-1+${b}+a=${fval}$이므로 $a=${a}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3d_u3_1_1_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 6), b = randInt(2, 5), c = randInt(2, 5);
  const pool = [
    { txt: `$y=\\dfrac{1}{x^{2}}$`, ok: false },
    { txt: `$y=-${a}x^{2}+${b}$`, ok: true },
    { txt: `$y=${b}(x-1)+${c}$`, ok: false },
    { txt: `$y=${a}x^{3}-x(${a}x^{2}+${c}x)$`, ok: true },
    { txt: `$y=(x+1)^{2}-x^{2}$`, ok: false },
    { txt: `$y=x(x+${b})-${c}$`, ok: true }
  ];
  const picked = shuffle(pool).slice(0, 5);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$ 중 이차함수인 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3d_u3_1_1_003":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), c = randInt(2, 7);
  const f = x => a * x * x + x - c;
  const ans = f(-2) + f(1);
  const stem = `이차함수 $f(x)=${a}x^{2}+x-${c}$에서 $f(-2)+f(1)$의 값을 구하시오.`;
  const solution = `$f(-2)=${f(-2)}$, $f(1)=${f(1)}$이므로 $f(-2)+f(1)=${f(-2)}+(${f(1)})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3d_u3_1_2_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(1, 4);
  const correct = `$y=(x+${a})(x-${b})$`;
  const dist = [
    `$y=${a}x+${b}$`,
    `$y=${a+b}$`,
    `$y=x^{2}-(x+${b})^{2}$`,
    `$y=\\dfrac{1}{x}+${a}x^{2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 이차함수인 것을 고르시오.`;
  const solution = `$y=(x+${a})(x-${b})=x^{2}+(${a-b})x-${a*b}$이므로 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3d_u3_1_3_001":function() {
  const _l_res = (function() {
  const c = randInt(2, 6), a = randInt(-3, 3) || 2;
  const f2 = 2 * 4 + 2 * a + c;
  const ans = 2 + a + c;
  const stem = `$a$는 상수이다. 이차함수 $f(x)=2x^{2}+ax+${c}$에 대하여 $f(2)=${f2}$일 때, $f(1)$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);
  const solution = `$f(2)=8+2a+${c}=${f2}$에서 $a=${a}$이다.\n따라서 $f(1)=2+(${a})+${c}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3e_u3_1_1_001":function() {
  const _l_res = (function() {
  const a = randInt(2, 5), b = randInt(1, 5);
  const pool = [
    { txt: `$y=x-${a}$`, ok: false },
    { txt: `$y=-${a}x+x^{2}$`, ok: true },
    { txt: `$y=${b}x^{2}-1$`, ok: true },
    { txt: `$y=(x+${a})^{2}-x^{2}$`, ok: false },
    { txt: `$y=x^{2}+${b}$`, ok: true }
  ];
  const picked = shuffle(pool).slice(0, 4);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\n` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3e_u3_1_1_002":function() {
  const _l_res = (function() {
  const k = randInt(2, 6), h = randInt(3, 8);
  const pool = [
    { txt: `반지름의 길이가 $x$인 원의 넓이 $y$`, ok: true },
    { txt: `가로, 세로의 길이가 $x$, $${k}x$인 직사각형의 넓이 $y$`, ok: true },
    { txt: `밑변의 길이가 $x$, 높이가 $${h}$인 삼각형의 넓이 $y$`, ok: false },
    { txt: `한 변의 길이가 $x$인 정사각형의 둘레의 길이 $y$`, ok: false }
  ];
  const picked = shuffle(pool).slice(0, 3);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음에서 $y$를 $x$에 대한 식으로 나타낼 때, $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\n` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `이차함수인 것은 ${okMarks ? okMarks + '으로' : '없으므로'} 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3e_u3_1_1_003":function() {
  const _l_res = (function() {
  const b = randInt(2, 5), c = randInt(2, 7), x = -randInt(2, 3);
  const ans = x * x - b * x + c;
  const stem = `이차함수 $f(x)=x^{2}-${b}x+${c}$에 대하여 $f(${x})$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${-ans}$`, `$${ans - 4}$`, `$${ans + 4}$`, `$${x*x + b*x + c}$`]);
  const solution = `$f(${x})=(${x})^{2}-${b}\\times(${x})+${c}=${x*x}+${-b*x}+${c}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3e_u3_1_2_001":function() {
  const _l_res = (function() {
  const p = randInt(8, 15) * 100, spd = randInt(40, 80), h = randInt(3, 8), area = randInt(12, 30);
  const pool = [
    { txt: `$${p}$원짜리 과자 $x$봉지의 값 $y$원`, ok: false },
    { txt: `시속 $${spd}\\,\\mathrm{km}$로 $x$시간 달린 거리 $y\\,\\mathrm{km}$`, ok: false },
    { txt: `한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `밑면인 원의 반지름의 길이가 $x\\,\\mathrm{cm}$이고, 높이가 $${h}\\,\\mathrm{cm}$인 원기둥의 부피 $y\\,\\mathrm{cm}^{3}$`, ok: true },
    { txt: `넓이가 $${area}\\,\\mathrm{cm}^{2}$인 직사각형의 가로의 길이가 $x\\,\\mathrm{cm}$일 때 세로의 길이 $y\\,\\mathrm{cm}$`, ok: false }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$ 중에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3e_u3_1_3_001":function() {
  const _l_res = (function() {
  const h = randInt(4, 9), r = randInt(3, 7), pct = pick([10, 15, 20, 25]), t = randInt(2, 5);
  const correct = `한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`;
  const dist = [
    `밑변의 길이가 $x\\,\\mathrm{cm}$, 높이가 $${h}\\,\\mathrm{cm}$인 삼각형의 넓이 $y\\,\\mathrm{cm}^{2}$`,
    `밑면인 원의 반지름의 길이가 $${r}\\,\\mathrm{cm}$, 높이가 $x\\,\\mathrm{cm}$인 원기둥의 부피 $y\\,\\mathrm{cm}^{3}$`,
    `농도가 $${pct}\\%$인 설탕물 $x\\,\\mathrm{g}$에 들어 있는 설탕의 양 $y\\,\\mathrm{g}$`,
    `시속 $x\\,\\mathrm{km}$로 $${t}$시간 동안 달린 거리 $y\\,\\mathrm{km}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르시오.`;
  const solution = `정사각형의 넓이는 $y=x^{2}$이므로 $y$는 $x$에 대한 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3f_u3_1_1_001":function() {
  const _l_res = (function() {
  const spd = randInt(50, 80), per = randInt(20, 40), h = randInt(3, 7), save = randInt(10, 30) * 100;
  const correct = `밑면의 반지름의 길이가 $x\\,\\mathrm{cm}$이고, 높이가 $${h}\\,\\mathrm{cm}$인 원기둥의 부피 $y\\,\\mathrm{cm}^{3}$`;
  const dist = [
    `자동차가 시속 $${spd}\\,\\mathrm{km}$의 속력으로 $x$시간 동안 달린 거리 $y\\,\\mathrm{km}$`,
    `둘레의 길이가 $${per}\\,\\mathrm{cm}$, 세로의 길이가 $x\\,\\mathrm{cm}$인 직사각형의 가로의 길이 $y\\,\\mathrm{cm}$`,
    `하루에 $${save}$원씩 저금할 때, $x$일 후에 모인 금액 $y$원`,
    `윗변의 길이가 $x\\,\\mathrm{cm}$, 아랫변의 길이가 $2x\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 사다리꼴의 넓이 $y\\,\\mathrm{cm}^{2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중에서 $y$가 $x$의 이차함수인 것을 고르시오.`;
  const solution = `원기둥의 부피는 $y=${h}\\pi x^{2}$이므로 $x$에 대한 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3f_u3_1_1_002":function() {
  const _l_res = (function() {
  const a = -randInt(2, 4), c = randInt(2, 7);
  const f = x => a * x * x + x - c;
  const ans = f(-1) + f(2);
  const stem = `이차함수 $f(x)=${a}x^{2}+x-${c}$에 대하여 $f(-1)+f(2)$의 값을 구하시오.`;
  const solution = `$f(-1)=${f(-1)}$, $f(2)=${f(2)}$이므로 $f(-1)+f(2)=${f(-1)}+(${f(2)})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3f_u3_1_2_001":function() {
  const _l_res = (function() {
  const d1 = randInt(2, 6), h = randInt(4, 8), distKm = randInt(80, 150);
  const correct = `$x$시간 동안 $${distKm}\\,\\mathrm{km}$를 달린 자동차의 속력 시속 $y\\,\\mathrm{km}$`;
  const dist = [
    `밑변의 길이가 $x\\,\\mathrm{cm}$, 높이가 $(x+${d1})\\,\\mathrm{cm}$인 평행사변형의 넓이 $y\\,\\mathrm{cm}^{2}$`,
    `반지름의 길이가 $(x+1)\\,\\mathrm{cm}$인 구의 겉넓이 $y\\,\\mathrm{cm}^{2}$`,
    `밑면의 반지름의 길이가 $x\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 원기둥의 부피 $y\\,\\mathrm{cm}^{3}$`,
    `윗변의 길이가 $${d1}\\,\\mathrm{cm}$, 아랫변의 길이가 $(x+${h})\\,\\mathrm{cm}$, 높이가 $x\\,\\mathrm{cm}$인 사다리꼴의 넓이 $y\\,\\mathrm{cm}^{2}$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 $y$가 $x$에 대한 이차함수가 아닌 것을 고르시오.`;
  const solution = `속력은 $y=\\dfrac{${distKm}}{x}$이므로 반비례 관계이며 이차함수가 아니다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3f_u3_1_2_002":function() {
  const _l_res = (function() {
  const c = randInt(2, 5), a = randInt(2, 6);
  const f_m1 = -3 + a + c;
  const b = -12 - 2 * a + c;
  const ans = a + b;
  const stem = `이차함수 $f(x)=-3x^{2}-ax+${c}$에서 $f(-1)=${f_m1}$, $f(2)=b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;
  const solution = `$f(-1)=-3+a+${c}=${f_m1}$에서 $a=${a}$이다.\n$b=f(2)=-12-2\\times${a}+${c}=${b}$이므로 $a+b=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3g_u4_1_1_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const correct = `$y=-x(x+${k})$`;
  const dist = [
    `$y=\\dfrac{1}{x^{2}}+${k}$`,
    `$y=(x+1)^{2}-x^{2}$`,
    `$y=x^{3}-(x-1)^{2}$`,
    `$y=\\dfrac{${k}}{x}-5$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 이차함수인 것을 고르시오.`;
  const solution = `$y=-x(x+${k})=-x^{2}-${k}x$이므로 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3g_u4_1_1_002":function() {
  const _l_res = (function() {
  const a = pick([-4, -3, -2, 2, 3]), bCoef = randInt(3, 8), c = randInt(1, 5);
  const f2 = 4 * a + 2 * bCoef + c;
  const b = a - bCoef + c;
  const ans = a - b;
  const stem = `상수 $a$에 대하여 이차함수 $f(x)=ax^{2}+${bCoef}x+${c}$에서 $f(2)=${f2}$, $f(-1)=b$일 때, $a-b$의 값을 구하시오.`;
  const solution = `$f(2)=4a+${2*bCoef}+${c}=${f2}$에서 $a=${a}$이다.\n$b=f(-1)=${a}-${bCoef}+${c}=${b}$이므로 $a-b=${a}-(${b})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3g_u4_1_2_001":function() {
  const _l_res = (function() {
  const spd = randInt(50, 90), h = randInt(8, 20), p = randInt(5, 9) * 100, cntP = randInt(6, 15);
  const pool = [
    { txt: `윗변의 길이가 $4\\,\\mathrm{cm}$, 아랫변의 길이가 $2x\\,\\mathrm{cm}$이고, 높이가 $x\\,\\mathrm{cm}$인 사다리꼴의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `분속 $${spd}\\,\\mathrm{m}$로 $x$분 동안 달린 거리 $y\\,\\mathrm{m}$`, ok: false },
    { txt: `반지름의 길이가 $x\\,\\mathrm{cm}$이고 높이가 $${h}\\,\\mathrm{cm}$인 원기둥의 부피 $y\\,\\mathrm{cm}^{3}$`, ok: true },
    { txt: `한 개에 $${p}$원인 빵 $x$개를 사고 $10000$원을 냈을 때의 거스름돈 $y$원`, ok: false },
    { txt: `연필 $${cntP}$자루의 가격이 $x$원일 때, 연필 한 자루의 가격 $y$원`, ok: false }
  ];
  const marks = ['㉠', '㉡', '㉢', '㉣', '㉤'];
  const cnt = pool.filter(p => p.ok).length;
  const mc = makeChoices(`$${cnt}$`, ['$1$', '$3$', '$4$', '$5$']);
  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것의 개수를 고르시오.\n` + pool.map((p, i) => `${marks[i]} ${p.txt}`).join(' ');
  const solution = `㉠ $y=x^{2}+2x$, ㉢ $y=${h}\\pi x^{2}$으로 이차함수인 것은 ㉠, ㉢의 $2$개이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3h_u3_1_1_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 6);
  const correct = `$y=-x(x-${k})+4$`;
  const dist = [
    `$y=${k}x-3$`,
    `$y=\\dfrac{${k}}{x^{2}}$`,
    `$y=${k}x(x+1)-${k}x^{2}$`,
    `$y=x^{2}(${k}-x)$`
  ];
  const mc = makeChoices(correct, dist);
  const stem = `다음 중 $y$가 $x$의 이차함수인 것을 고르시오.`;
  const solution = `$y=-x(x-${k})+4=-x^{2}+${k}x+4$이므로 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3h_u3_1_1_002":function() {
  const _l_res = (function() {
  const a = randInt(2, 4), b = randInt(2, 6), c = randInt(1, 5), x = randInt(2, 3);
  const ans = a * x * x - b * x + c;
  const stem = `이차함수 $f(x)=${a}x^{2}-${b}x+${c}$에 대하여 $f(${x})$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${-ans}$`, `$${ans - 4}$`, `$${ans + 4}$`, `$${a*x*x + b*x + c}$`]);
  const solution = `$f(${x})=${a}\\times${x}^{2}-${b}\\times${x}+${c}=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3h_u3_1_2_001":function() {
  const _l_res = (function() {
  const k = randInt(2, 5);
  const stem = `다음 $<$보기$>$ 중 $y$가 $x$의 이차함수인 것을 모두 고른 것을 고르시오.\n$<$보기$>$ ㄱ. $y=${k}x-x^{2}$ ㄴ. $y=\\dfrac{${k}}{x}-1$ ㄷ. $y=(x+${k})(x-4)$ ㄹ. $y=x^{3}+x^{2}-2$`;
  const mc = makeChoices('ㄱ, ㄷ', ['ㄱ, ㄴ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄷ, ㄹ']);
  const solution = `ㄱ과 ㄷ($y=x^{2}+(${k-4})x-${4*k}$)이 $x$에 대한 이차함수이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3h_u3_1_2_002":function() {
  const _l_res = (function() {
  const p = randInt(2, 4); // (3a+1)(a-p)=0 => 3a^2 - (3p-1)a - p = 0
  const bCoef = 3 * p - 1;
  const cVal = randInt(2, 6);
  const rhs = cVal - p; // 3a^2 - bCoef*a - cVal = -rhs => 3a^2 - bCoef*a - p = 0
  const stem = `이차함수 $f(x)=3x^{2}-${bCoef}x-${cVal}$에서 $f(a)=${-rhs}$일 때, 정수 $a$의 값을 고르시오.`;
  const mc = makeChoices(`$${p}$`, [`$-1$`, `$0$`, `$${p-1}$`, `$${p+1}$`]);
  const solution = `$3a^{2}-${bCoef}a-${cVal}=${-rhs}$에서 $3a^{2}-${bCoef}a-${p}=0$, $(3a+1)(a-${p})=0$이다.\n$a$는 정수이므로 $a=${p}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3h_u3_1_3_001":function() {
  const _l_res = (function() {
  const d1 = randInt(2, 4), d2 = randInt(3, 6), h = randInt(5, 10), t = randInt(2, 5);
  const pool = [
    { txt: `한 변의 길이가 $x\\,\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\,\\mathrm{cm}$`, ok: false },
    { txt: `가로의 길이가 $(x+${d1})\\,\\mathrm{cm}$, 세로의 길이가 $(x+${d2})\\,\\mathrm{cm}$인 직사각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `밑변의 길이가 $${h}\\,\\mathrm{cm}$, 높이가 $x\\,\\mathrm{cm}$인 삼각형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: false },
    { txt: `반지름의 길이가 $x\\,\\mathrm{cm}$인 원의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `자동차가 시속 $x\\,\\mathrm{km}$로 $${t}$시간 동안 달린 거리 $y\\,\\mathrm{km}$`, ok: false }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$ 중에서 $y$가 $x$의 이차함수인 것은 모두 몇 개인지 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3i_u4_1_1_003":function() {
  const _l_res = (function() {
  const bCoef = randInt(3, 6), a = randInt(2, 5);
  const f1 = -1 + bCoef + a;
  const b = -4 - 2 * bCoef + a;
  const ans = a - b;
  const stem = `상수 $a$에 대하여 이차함수 $f(x)=-x^{2}+${bCoef}x+a$에서 $f(1)=${f1}$, $f(-2)=b$일 때, $a-b$의 값을 고르시오.`;
  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);
  const solution = `$f(1)=-1+${bCoef}+a=${f1}$에서 $a=${a}$이다.\n$b=f(-2)=-4-${2*bCoef}+${a}=${b}$이므로 $a-b=${ans}$이다.`;
  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3i_u4_1_2_002":function() {
  const _l_res = (function() {
  const a = -randInt(2, 4), c = randInt(3, 9);
  const f = x => a * x * x + x + c;
  const ans = f(2) - f(-3);
  const stem = `이차함수 $f(x)=${a}x^{2}+x+${c}$에서 $f(2)-f(-3)$의 값을 구하시오.`;
  const solution = `$f(2)=${f(2)}$, $f(-3)=${f(-3)}$이므로 $f(2)-f(-3)=${f(2)}-(${f(-3)})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3j_u3_1_1_001":function() {
  const _l_res = (function() {
  const d1 = randInt(1, 3), d2 = randInt(4, 6), distKm = randInt(10, 20), stu = randInt(15, 30);
  const pool = [
    { txt: `한 모서리의 길이가 $x\\,\\mathrm{cm}$인 정육면체의 겉넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `밑변의 길이가 $(x+${d1})\\,\\mathrm{cm}$, 높이가 $(x+${d2})\\,\\mathrm{cm}$인 평행사변형의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: true },
    { txt: `윗변의 길이가 $(x+1)\\,\\mathrm{cm}$, 아랫변의 길이가 $(x+3)\\,\\mathrm{cm}$, 높이가 $4\\,\\mathrm{cm}$인 사다리꼴의 넓이 $y\\,\\mathrm{cm}^{2}$`, ok: false },
    { txt: `자전거를 타고 $${distKm}\\,\\mathrm{km}$인 거리를 매분 $x\\,\\mathrm{km}$씩 갈 때 걸리는 시간 $y$분`, ok: false },
    { txt: `학생 $${stu}$명에게 각각 사탕을 $x$개씩 나누어 줄 때 사탕의 총 개수 $y$개`, ok: false }
  ];
  const picked = shuffle(pool);
  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
  const cnt = picked.filter(p => p.ok).length;
  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');
  const stem = `다음 $<$보기$>$ 중 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');
  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;
  return { stem, choices: [], answer: String(cnt), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3j_u3_1_2_001":function() {
  const _l_res = (function() {
  const c = randInt(2, 6);
  const f = x => -0.25 * x * x - x + c;
  const ans = f(-4) - f(2);
  const stem = `이차함수 $f(x)=-\\dfrac{1}{4}x^{2}-x+${c}$에 대하여 $f(-4)-f(2)$의 값을 구하시오.`;
  const solution = `$f(-4)=-${4}+4+${c}=${c}$, $f(2)=-1-2+${c}=${c-3}$이므로 $f(-4)-f(2)=${c}-(${c-3})=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_01_m3_f3j_u3_1_3_001":function() {
  const _l_res = (function() {
  const a = randInt(1, 5), b = randInt(2, 8);
  const f_m1 = 1 - a + b;
  const f_m2 = 4 - 2 * a + b;
  const ans = 4 + 2 * a + b;
  const stem = `이차함수 $f(x)=x^{2}+ax+b$에서 $f(-1)=${f_m1}$, $f(-2)=${f_m2}$일 때, $f(2)$의 값을 구하시오.`;
  const solution = `$1-a+b=${f_m1}$, $4-2a+b=${f_m2}$를 연립하면 $a=${a}$, $b=${b}$이다.\n따라서 $f(2)=4+2\\times${a}+${b}=${ans}$이다.`;
  return { stem, choices: [], answer: String(ans), solution, figure: null };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_05_01_m3_f3a_u3_1_1_001": 2, "f1_91_05_01_m3_f3a_u3_1_1_002": 2, "f1_91_05_01_m3_f3a_u3_1_2_001": 2, "f1_91_05_01_m3_f3a_u3_1_2_002": 2, "f1_91_05_01_m3_f3a_u3_1_3_001": 2, "f1_91_05_01_m3_f3a_u3_1_3_002": 2, "f1_91_05_01_m3_f3b_u3_1_1_002": 2, "f1_91_05_01_m3_f3b_u3_1_1_003": 2, "f1_91_05_01_m3_f3b_u3_1_2_001": 2, "f1_91_05_01_m3_f3b_u3_1_2_002": 2, "f1_91_05_01_m3_f3b_u3_1_3_002": 3, "f1_91_05_01_m3_f3c_u4_1_1_001": 2, "f1_91_05_01_m3_f3c_u4_1_1_002": 2, "f1_91_05_01_m3_f3c_u4_1_2_001": 2, "f1_91_05_01_m3_f3c_u4_1_2_002": 3, "f1_91_05_01_m3_f3c_u4_1_2_003": 2, "f1_91_05_01_m3_f3c_u4_1_3_001": 2, "f1_91_05_01_m3_f3c_u4_1_3_002": 2, "f1_91_05_01_m3_f3d_u3_1_1_001": 2, "f1_91_05_01_m3_f3d_u3_1_1_003": 2, "f1_91_05_01_m3_f3d_u3_1_2_001": 2, "f1_91_05_01_m3_f3d_u3_1_3_001": 2, "f1_91_05_01_m3_f3e_u3_1_1_001": 2, "f1_91_05_01_m3_f3e_u3_1_1_002": 3, "f1_91_05_01_m3_f3e_u3_1_1_003": 2, "f1_91_05_01_m3_f3e_u3_1_2_001": 2, "f1_91_05_01_m3_f3e_u3_1_3_001": 2, "f1_91_05_01_m3_f3f_u3_1_1_001": 2, "f1_91_05_01_m3_f3f_u3_1_1_002": 2, "f1_91_05_01_m3_f3f_u3_1_2_001": 2, "f1_91_05_01_m3_f3f_u3_1_2_002": 3, "f1_91_05_01_m3_f3g_u4_1_1_001": 2, "f1_91_05_01_m3_f3g_u4_1_1_002": 3, "f1_91_05_01_m3_f3g_u4_1_2_001": 2, "f1_91_05_01_m3_f3h_u3_1_1_001": 3, "f1_91_05_01_m3_f3h_u3_1_1_002": 2, "f1_91_05_01_m3_f3h_u3_1_2_001": 3, "f1_91_05_01_m3_f3h_u3_1_2_002": 4, "f1_91_05_01_m3_f3h_u3_1_3_001": 3, "f1_91_05_01_m3_f3i_u4_1_1_003": 3, "f1_91_05_01_m3_f3i_u4_1_2_002": 2, "f1_91_05_01_m3_f3j_u3_1_1_001": 3, "f1_91_05_01_m3_f3j_u3_1_2_001": 3, "f1_91_05_01_m3_f3j_u3_1_3_001": 4};
const __F1_NAMES={"f1_91_05_01_m3_f3a_u3_1_1_001": "추가 변형 f1_91_05_01_m3_f3a_u3_1_1_001", "f1_91_05_01_m3_f3a_u3_1_1_002": "추가 변형 f1_91_05_01_m3_f3a_u3_1_1_002", "f1_91_05_01_m3_f3a_u3_1_2_001": "추가 변형 f1_91_05_01_m3_f3a_u3_1_2_001", "f1_91_05_01_m3_f3a_u3_1_2_002": "추가 변형 f1_91_05_01_m3_f3a_u3_1_2_002", "f1_91_05_01_m3_f3a_u3_1_3_001": "추가 변형 f1_91_05_01_m3_f3a_u3_1_3_001", "f1_91_05_01_m3_f3a_u3_1_3_002": "추가 변형 f1_91_05_01_m3_f3a_u3_1_3_002", "f1_91_05_01_m3_f3b_u3_1_1_002": "추가 변형 f1_91_05_01_m3_f3b_u3_1_1_002", "f1_91_05_01_m3_f3b_u3_1_1_003": "추가 변형 f1_91_05_01_m3_f3b_u3_1_1_003", "f1_91_05_01_m3_f3b_u3_1_2_001": "추가 변형 f1_91_05_01_m3_f3b_u3_1_2_001", "f1_91_05_01_m3_f3b_u3_1_2_002": "추가 변형 f1_91_05_01_m3_f3b_u3_1_2_002", "f1_91_05_01_m3_f3b_u3_1_3_002": "추가 변형 f1_91_05_01_m3_f3b_u3_1_3_002", "f1_91_05_01_m3_f3c_u4_1_1_001": "추가 변형 f1_91_05_01_m3_f3c_u4_1_1_001", "f1_91_05_01_m3_f3c_u4_1_1_002": "추가 변형 f1_91_05_01_m3_f3c_u4_1_1_002", "f1_91_05_01_m3_f3c_u4_1_2_001": "추가 변형 f1_91_05_01_m3_f3c_u4_1_2_001", "f1_91_05_01_m3_f3c_u4_1_2_002": "추가 변형 f1_91_05_01_m3_f3c_u4_1_2_002", "f1_91_05_01_m3_f3c_u4_1_2_003": "추가 변형 f1_91_05_01_m3_f3c_u4_1_2_003", "f1_91_05_01_m3_f3c_u4_1_3_001": "추가 변형 f1_91_05_01_m3_f3c_u4_1_3_001", "f1_91_05_01_m3_f3c_u4_1_3_002": "추가 변형 f1_91_05_01_m3_f3c_u4_1_3_002", "f1_91_05_01_m3_f3d_u3_1_1_001": "추가 변형 f1_91_05_01_m3_f3d_u3_1_1_001", "f1_91_05_01_m3_f3d_u3_1_1_003": "추가 변형 f1_91_05_01_m3_f3d_u3_1_1_003", "f1_91_05_01_m3_f3d_u3_1_2_001": "추가 변형 f1_91_05_01_m3_f3d_u3_1_2_001", "f1_91_05_01_m3_f3d_u3_1_3_001": "추가 변형 f1_91_05_01_m3_f3d_u3_1_3_001", "f1_91_05_01_m3_f3e_u3_1_1_001": "추가 변형 f1_91_05_01_m3_f3e_u3_1_1_001", "f1_91_05_01_m3_f3e_u3_1_1_002": "추가 변형 f1_91_05_01_m3_f3e_u3_1_1_002", "f1_91_05_01_m3_f3e_u3_1_1_003": "추가 변형 f1_91_05_01_m3_f3e_u3_1_1_003", "f1_91_05_01_m3_f3e_u3_1_2_001": "추가 변형 f1_91_05_01_m3_f3e_u3_1_2_001", "f1_91_05_01_m3_f3e_u3_1_3_001": "추가 변형 f1_91_05_01_m3_f3e_u3_1_3_001", "f1_91_05_01_m3_f3f_u3_1_1_001": "추가 변형 f1_91_05_01_m3_f3f_u3_1_1_001", "f1_91_05_01_m3_f3f_u3_1_1_002": "추가 변형 f1_91_05_01_m3_f3f_u3_1_1_002", "f1_91_05_01_m3_f3f_u3_1_2_001": "추가 변형 f1_91_05_01_m3_f3f_u3_1_2_001", "f1_91_05_01_m3_f3f_u3_1_2_002": "추가 변형 f1_91_05_01_m3_f3f_u3_1_2_002", "f1_91_05_01_m3_f3g_u4_1_1_001": "추가 변형 f1_91_05_01_m3_f3g_u4_1_1_001", "f1_91_05_01_m3_f3g_u4_1_1_002": "추가 변형 f1_91_05_01_m3_f3g_u4_1_1_002", "f1_91_05_01_m3_f3g_u4_1_2_001": "추가 변형 f1_91_05_01_m3_f3g_u4_1_2_001", "f1_91_05_01_m3_f3h_u3_1_1_001": "추가 변형 f1_91_05_01_m3_f3h_u3_1_1_001", "f1_91_05_01_m3_f3h_u3_1_1_002": "추가 변형 f1_91_05_01_m3_f3h_u3_1_1_002", "f1_91_05_01_m3_f3h_u3_1_2_001": "추가 변형 f1_91_05_01_m3_f3h_u3_1_2_001", "f1_91_05_01_m3_f3h_u3_1_2_002": "추가 변형 f1_91_05_01_m3_f3h_u3_1_2_002", "f1_91_05_01_m3_f3h_u3_1_3_001": "추가 변형 f1_91_05_01_m3_f3h_u3_1_3_001", "f1_91_05_01_m3_f3i_u4_1_1_003": "추가 변형 f1_91_05_01_m3_f3i_u4_1_1_003", "f1_91_05_01_m3_f3i_u4_1_2_002": "추가 변형 f1_91_05_01_m3_f3i_u4_1_2_002", "f1_91_05_01_m3_f3j_u3_1_1_001": "추가 변형 f1_91_05_01_m3_f3j_u3_1_1_001", "f1_91_05_01_m3_f3j_u3_1_2_001": "추가 변형 f1_91_05_01_m3_f3j_u3_1_2_001", "f1_91_05_01_m3_f3j_u3_1_3_001": "추가 변형 f1_91_05_01_m3_f3j_u3_1_3_001"};
const __F1_IDS=["f1_91_05_01_m3_f3a_u3_1_1_001", "f1_91_05_01_m3_f3a_u3_1_1_002", "f1_91_05_01_m3_f3a_u3_1_2_001", "f1_91_05_01_m3_f3a_u3_1_2_002", "f1_91_05_01_m3_f3a_u3_1_3_001", "f1_91_05_01_m3_f3a_u3_1_3_002", "f1_91_05_01_m3_f3b_u3_1_1_002", "f1_91_05_01_m3_f3b_u3_1_1_003", "f1_91_05_01_m3_f3b_u3_1_2_001", "f1_91_05_01_m3_f3b_u3_1_2_002", "f1_91_05_01_m3_f3b_u3_1_3_002", "f1_91_05_01_m3_f3c_u4_1_1_001", "f1_91_05_01_m3_f3c_u4_1_1_002", "f1_91_05_01_m3_f3c_u4_1_2_001", "f1_91_05_01_m3_f3c_u4_1_2_002", "f1_91_05_01_m3_f3c_u4_1_2_003", "f1_91_05_01_m3_f3c_u4_1_3_001", "f1_91_05_01_m3_f3c_u4_1_3_002", "f1_91_05_01_m3_f3d_u3_1_1_001", "f1_91_05_01_m3_f3d_u3_1_1_003", "f1_91_05_01_m3_f3d_u3_1_2_001", "f1_91_05_01_m3_f3d_u3_1_3_001", "f1_91_05_01_m3_f3e_u3_1_1_001", "f1_91_05_01_m3_f3e_u3_1_1_002", "f1_91_05_01_m3_f3e_u3_1_1_003", "f1_91_05_01_m3_f3e_u3_1_2_001", "f1_91_05_01_m3_f3e_u3_1_3_001", "f1_91_05_01_m3_f3f_u3_1_1_001", "f1_91_05_01_m3_f3f_u3_1_1_002", "f1_91_05_01_m3_f3f_u3_1_2_001", "f1_91_05_01_m3_f3f_u3_1_2_002", "f1_91_05_01_m3_f3g_u4_1_1_001", "f1_91_05_01_m3_f3g_u4_1_1_002", "f1_91_05_01_m3_f3g_u4_1_2_001", "f1_91_05_01_m3_f3h_u3_1_1_001", "f1_91_05_01_m3_f3h_u3_1_1_002", "f1_91_05_01_m3_f3h_u3_1_2_001", "f1_91_05_01_m3_f3h_u3_1_2_002", "f1_91_05_01_m3_f3h_u3_1_3_001", "f1_91_05_01_m3_f3i_u4_1_1_003", "f1_91_05_01_m3_f3i_u4_1_2_002", "f1_91_05_01_m3_f3j_u3_1_1_001", "f1_91_05_01_m3_f3j_u3_1_2_001", "f1_91_05_01_m3_f3j_u3_1_3_001"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_quadfunc",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();
(function(){
let __F1_R;
const __F1_RESETS=[];
const Math=Object.create(globalThis.Math);Object.defineProperty(Math,"random",{value:()=>__F1_R.next()});


function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function gcd(a, b) {
  a = Math.abs(Math.round(a));
  b = Math.abs(Math.round(b));
  while (b) { [a, b] = [b, a % b]; }
  return a || 1;
}
function lcm(a, b) {
  return Math.abs(a * b) / gcd(a, b);
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  const g = gcd(n, d);
  n /= g; d /= g;
  if (d === 1) return String(n);
  return n < 0 ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`;
}
function simplifySqrt(n) {
  n = Math.round(n);
  if (n <= 0) return [0, 1];
  let coef = 1, rad = n;
  for (let i = 2; i * i <= rad; i++) {
    while (rad % (i * i) === 0) {
      coef *= i;
      rad /= i * i;
    }
  }
  return [coef, rad];
}
function fmtSqrt(coef, rad) {
  if (coef === 0) return "0";
  if (rad === 1) return String(coef);
  if (coef === 1) return `\\sqrt{${rad}}`;
  if (coef === -1) return `-\\sqrt{${rad}}`;
  return `${coef}\\sqrt{${rad}}`;
}
function fmtSqrtN(n) {
  const [c, r] = simplifySqrt(n);
  return fmtSqrt(c, r);
}
function makeChoices(correct, distractors) {
  const marks = ['①', '②', '③', '④', '⑤'];
  const pool = [String(correct)];
  for (const d of distractors) {
    const s = String(d);
    if (s && !pool.includes(s)) pool.push(s);
    if (pool.length === 5) break;
  }
  let guard = 0;
  while (pool.length < 5 && guard < 50) {
    guard++;
    const cand = `$${guard + 10}$`;
    if (!pool.includes(cand)) pool.push(cand);
  }
  const shuffled = shuffle(pool);
  const idx = shuffled.indexOf(String(correct));
  return { choices: shuffled, answer: marks[idx] };
}
function escHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Picture_Tool SVG helpers (기하-수치 동기화 & 인접 각 호 어긋남 처리)
const PT = {
  svg(w, h, body) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="max-width:100%;height:auto;"><rect width="100%" height="100%" fill="white"/>${body}</svg>`;
  },
  line(x1, y1, x2, y2, opts = {}) {
    const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
    const sw = opts.sw || 1.5;
    const col = opts.col || '#111';
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${sw}"${dash}/>`;
  },
  text(x, y, txt, opts = {}) {
    const fs = opts.fs || 13;
    const anchor = opts.anchor || 'middle';
    const col = opts.col || '#111';
    const italic = opts.italic ? ' font-style="italic"' : '';
    return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${anchor}" dominant-baseline="middle" font-size="${fs}" font-family="Times New Roman, serif" fill="${col}" stroke="white" stroke-width="3" paint-order="stroke"${italic}>${escHtml(txt)}</text>`;
  },
  dot(x, y, r = 3, col = '#111') {
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${col}"/>`;
  },
  rightAngle(vx, vy, p1x, p1y, p2x, p2y, sz = 9) {
    const d1 = Math.hypot(p1x - vx, p1y - vy) || 1;
    const d2 = Math.hypot(p2x - vx, p2y - vy) || 1;
    const u1x = (p1x - vx) / d1 * sz, u1y = (p1y - vy) / d1 * sz;
    const u2x = (p2x - vx) / d2 * sz, u2y = (p2y - vy) / d2 * sz;
    return `<path d="M ${(vx + u1x).toFixed(1)},${(vy + u1y).toFixed(1)} L ${(vx + u1x + u2x).toFixed(1)},${(vy + u1y + u2y).toFixed(1)} L ${(vx + u2x).toFixed(1)},${(vy + u2y).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.1"/>`;
  },
  angleArc(vx, vy, p1x, p1y, p2x, p2y, r = 20, label = '', col = '#2563eb') {
    let a1 = Math.atan2(p1y - vy, p1x - vx);
    let a2 = Math.atan2(p2y - vy, p2x - vx);
    let diff = a2 - a1;
    while (diff <= -Math.PI) diff += 2 * Math.PI;
    while (diff > Math.PI) diff -= 2 * Math.PI;
    const sweep = diff >= 0 ? 1 : 0;
    const sx = vx + r * Math.cos(a1), sy = vy + r * Math.sin(a1);
    const ex = vx + r * Math.cos(a2), ey = vy + r * Math.sin(a2);
    let out = `<path d="M ${sx.toFixed(1)},${sy.toFixed(1)} A ${r},${r} 0 0,${sweep} ${ex.toFixed(1)},${ey.toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.3"/>`;
    if (label) {
      const mid = a1 + diff / 2;
      const lr = r + 13;
      out += PT.text(vx + lr * Math.cos(mid), vy + lr * Math.sin(mid), label, { fs: 12, col });
    }
    return out;
  },
  // 인접 각 호 어긋남 처리용 반지름 배열
  staggerRadii: [18, 27, 21, 30],
  drawRightTri(opts) {
    // opts: { aLabel, bLabel, cLabel, abLabel, bcLabel, acLabel, angleA, angleB, w, h }
    const w = opts.w || 220, h = opts.h || 180;
    const deg = opts.deg || 38;
    const rad = deg * Math.PI / 180;
    const base = 120;
    const height = Math.min(115, Math.max(45, base * Math.tan(rad)));
    const Cx = 165, Cy = 140;
    const Ax = Cx - base, Ay = Cy;
    const Bx = Cx, By = Cy - height;
    let body = `<polygon points="${Ax.toFixed(1)},${Ay.toFixed(1)} ${Cx.toFixed(1)},${Cy.toFixed(1)} ${Bx.toFixed(1)},${By.toFixed(1)}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    body += PT.rightAngle(Cx, Cy, Ax, Ay, Bx, By, 9);
    if (opts.angleA) body += PT.angleArc(Ax, Ay, Bx, By, Cx, Cy, 22, opts.angleA);
    if (opts.angleB) body += PT.angleArc(Bx, By, Cx, Cy, Ax, Ay, 22, opts.angleB);
    body += PT.text(Ax - 12, Ay + 6, opts.aLabel || 'A');
    body += PT.text(Bx + 6, By - 12, opts.bLabel || 'B');
    body += PT.text(Cx + 12, Cy + 6, opts.cLabel || 'C');
    if (opts.acLabel) body += PT.text((Ax + Cx) / 2, Cy + 16, opts.acLabel, { fs: 12 });
    if (opts.bcLabel) body += PT.text(Cx + 20, (By + Cy) / 2, opts.bcLabel, { fs: 12 });
    if (opts.abLabel) body += PT.text((Ax + Bx) / 2 - 16, (Ay + By) / 2 - 10, opts.abLabel, { fs: 12 });
    return PT.svg(w, h, body);
  },
  drawNumberLine(opts) {
    const w = opts.w || 280, h = opts.h || 70;
    const min = opts.min ?? -3, max = opts.max ?? 5;
    const pad = 25, y = 38;
    const scale = (w - 2 * pad) / (max - min);
    const toX = v => pad + (v - min) * scale;
    let body = PT.line(pad - 10, y, w - pad + 10, y, { sw: 1.4 });
    body += `<polygon points="${w - pad + 12},${y} ${w - pad + 5},${y - 4} ${w - pad + 5},${y + 4}" fill="#111"/>`;
    for (let v = min; v <= max; v++) {
      const x = toX(v);
      body += PT.line(x, y - 4, x, y + 4, { sw: 1.2 });
      body += PT.text(x, y + 16, String(v), { fs: 11 });
    }
    for (const pt of (opts.points || [])) {
      const x = toX(pt.x);
      body += PT.dot(x, y, 4, pt.col || '#dc2626');
      if (pt.label) body += PT.text(x, y - 16, pt.label, { fs: 12, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCoordPlane(opts) {
    const w = opts.w || 220, h = opts.h || 220;
    const xr = opts.xRange || [-5, 5], yr = opts.yRange || [-5, 5];
    const pad = 22;
    const sx = (w - 2 * pad) / (xr[1] - xr[0]);
    const sy = (h - 2 * pad) / (yr[1] - yr[0]);
    const toX = x => pad + (x - xr[0]) * sx;
    const toY = y => h - pad - (y - yr[0]) * sy;
    const ox = toX(0), oy = toY(0);
    let body = '';
    if (opts.grid !== false) {
      for (let x = xr[0]; x <= xr[1]; x++) body += PT.line(toX(x), pad, toX(x), h - pad, { sw: 0.5, col: '#e5e7eb' });
      for (let y = yr[0]; y <= yr[1]; y++) body += PT.line(pad, toY(y), w - pad, toY(y), { sw: 0.5, col: '#e5e7eb' });
    }
    body += PT.line(pad - 6, oy, w - pad + 6, oy, { sw: 1.3 });
    body += PT.line(ox, h - pad + 6, ox, pad - 6, { sw: 1.3 });
    body += PT.text(w - pad + 12, oy, 'x', { fs: 12, italic: true });
    body += PT.text(ox, pad - 12, 'y', { fs: 12, italic: true });
    body += PT.text(ox - 9, oy + 10, 'O', { fs: 11 });
    for (const fn of (opts.curves || [])) {
      let d = '';
      const steps = 80;
      for (let i = 0; i <= steps; i++) {
        const x = xr[0] + (xr[1] - xr[0]) * i / steps;
        const y = fn.fn(x);
        if (y >= yr[0] - 0.5 && y <= yr[1] + 0.5) {
          const px = toX(x), py = toY(y);
          d += (d === '' ? `M ${px.toFixed(1)},${py.toFixed(1)}` : ` L ${px.toFixed(1)},${py.toFixed(1)}`);
        } else if (d !== '') {
          body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
          d = '';
        }
      }
      if (d !== '') body += `<path d="${d}" fill="none" stroke="${fn.col || '#2563eb'}" stroke-width="1.8"/>`;
    }
    for (const pt of (opts.points || [])) {
      const px = toX(pt.x), py = toY(pt.y);
      body += PT.dot(px, py, 3.5, pt.col || '#dc2626');
      if (pt.label) body += PT.text(px + (pt.dx || 10), py + (pt.dy || -10), pt.label, { fs: 11, col: pt.col || '#dc2626' });
    }
    return PT.svg(w, h, body);
  },
  drawCircleScene(opts) {
    // opts: { r, cx, cy, w, h, lines: [[x1,y1,x2,y2,dash]], points: [{x,y,label,dx,dy}], arcs: [{vx,vy,p1x,p1y,p2x,p2y,r,label}], texts: [{x,y,t}] }
    const w = opts.w || 220, h = opts.h || 200;
    const cx = opts.cx || w / 2, cy = opts.cy || h / 2, r = opts.r || 68;
    let body = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#111" stroke-width="1.6"/>`;
    if (opts.showCenter !== false) {
      body += PT.dot(cx, cy, 2.5, '#111');
      body += PT.text(cx - 10, cy + 10, 'O', { fs: 12 });
    }
    for (const l of (opts.lines || [])) {
      body += PT.line(l[0], l[1], l[2], l[3], { dash: l[4] || '' });
    }
    for (const a of (opts.arcs || [])) {
      body += PT.angleArc(a.vx, a.vy, a.p1x, a.p1y, a.p2x, a.p2y, a.r || 20, a.label || '');
    }
    for (const ra of (opts.rightAngles || [])) {
      body += PT.rightAngle(ra.vx, ra.vy, ra.p1x, ra.p1y, ra.p2x, ra.p2y, ra.sz || 8);
    }
    for (const p of (opts.points || [])) {
      body += PT.dot(p.x, p.y, 2.8, '#111');
      if (p.label) body += PT.text(p.x + (p.dx || 0), p.y + (p.dy || -12), p.label, { fs: 12 });
    }
    for (const t of (opts.texts || [])) {
      body += PT.text(t.x, t.y, t.t, { fs: t.fs || 12 });
    }
    return PT.svg(w, h, body);
  }
};


function _localizeProblem(res) {
  if (!res || typeof res !== 'object') return res;
  const NAMES_NB = ["수아", "현우", "민수", "윤호", "민지", "지우", "지호", "민서", "민호", "준호", "준희", "지유", "민재", "태호", "시우", "혜수", "지혜", "태희", "민규", "서아", "주희", "윤서", "미희", "은서", "유나", "현서", "승우", "정우", "현수", "지희", "경수", "예지", "준우", "은지", "주호", "은주", "진희", "찬우", "선아", "지아", "예나", "서우", "연우", "건우", "선우", "진우", "시후", "동하", "규하", "서하", "철수", "영희", "영수", "수지", "세아", "채아", "다혜", "예서", "소희", "보미", "소미", "재희", "도희", "도하", "연서", "동규", "가희", "나래", "다해", "라희", "아라", "하리", "수하", "유하", "시하", "태하", "규리", "다희", "건희", "찬희", "승희", "경희", "영서", "민하", "준하", "태우", "재우"];
  const NAMES_B = ["도윤", "지민", "하은", "서준", "예진", "태현", "채원", "서연", "예준", "찬솔", "민준", "재훈", "수진", "지안", "지성", "한빛", "상민", "지연", "지훈", "혜진", "동진", "수빈", "원준", "미란", "태민", "정민", "서진", "성진", "다현", "세영", "하린", "수민", "태성", "미진", "서윤", "재석", "영민", "혜정", "민성", "승현", "경민", "준영", "미영", "나은", "하진", "주형", "지윤", "현진", "소민", "현민", "민정", "하준", "주원", "우진", "현준", "승민", "지환", "도현", "태윤", "재현", "재민", "성민", "성현", "성훈", "동현", "강민", "찬영", "민혁", "민석", "준혁", "승훈", "하윤", "서현", "예은", "예린", "소윤", "유진", "수현", "지원", "나연", "다은", "소연", "채윤", "시은", "가은", "세은", "주은", "아린", "아윤", "지율", "소율", "다인", "한솔", "한결", "라온", "유준", "시윤", "은빈", "가빈", "다빈", "하람", "가람", "나윤"];
  const NOUN_GROUPS = [["도서관", "체육관", "박물관", "미술관", "과학관", "수영장", "운동장", "식물원", "동물원", "영화관", "수족관", "캠핑장", "공연장", "전시장", "복지관", "학원", "공원"], ["문구점", "편의점", "서점", "빵집", "식당", "시장", "화방", "약국"], ["수박", "레몬", "멜론", "자몽"], ["연필", "볼펜", "공책", "형광펜", "필통", "색연필", "수첩", "사인펜"], ["사탕", "초콜릿", "도넛", "머핀", "푸딩", "마카롱", "와플", "베이글"], ["튤립", "카네이션", "백합", "목련", "연꽃", "동백", "벚꽃"], ["소설책", "만화책", "동화책", "위인전", "수필집", "과학책", "역사책"], ["구슬", "바둑돌", "조약돌"], ["마트", "카페", "놀이터", "약수터", "휴게소", "보건소"], ["사과", "포도", "딸기", "복숭아", "바나나", "오렌지", "키위", "망고", "자두", "체리", "참외"], ["지우개", "노트", "색종이", "스티커", "메모지"], ["과자", "쿠키", "젤리", "케이크", "파이", "타르트", "카스텔라", "크래커"], ["우유", "주스", "음료수", "두유", "코코아", "식혜", "보리차"], ["장미", "국화", "개나리", "진달래", "코스모스", "해바라기", "라벤더"]];
  const HOME_BASE_B = ['자택', '별장', '민박'];
  const HOME_BASE_ALL = ['자택', '숙소', '본가'];
  const ELDER_HOME = ['외할머니 댁', '이모 댁', '고모 댁', '삼촌 댁'];

  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pickRand = arr => arr[Math.floor(Math.random() * arr.length)];

  // Extract visible text from SVG including 1-char <text> sequences
  function extractSvgText(svg) {
    if (typeof svg !== 'string') return '';
    let out = '';
    const re = /<text\b[^>]*>([^<]*)<\/text>/g;
    let m;
    while ((m = re.exec(svg)) !== null) {
      out += m[1];
    }
    return out + ' ' + svg.replace(/<[^>]+>/g, ' ');
  }

  // Collect all text to build a single consistent mapping per problem
  const parts = [];
  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') parts.push(res[k]);
  }
  if (Array.isArray(res.choices)) {
    for (const c of res.choices) {
      if (typeof c === 'string') parts.push(c);
      else if (c && typeof c.text === 'string') parts.push(c.text);
    }
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') parts.push(extractSvgText(res[k]));
  }
  const corpus = parts.join('\n');
  if (!corpus) return res;

  // Mask LaTeX math $...$ before scanning
  const corpusNoMath = corpus.replace(/\$[^$]*\$/g, ' ');

  // Particle suffix regex for Korean word boundary matching
  const NAME_TAIL = '(?=(?:이?(?:는|은|가|와|과|의|를|을|에게|한테|보다|도|만|랑|이랑|네|씨|군|양|야|아|께|께서|처럼|부터|까지|마저|조차|밖에)(?![가-힣])|이(?=[^가-힣]|$)|[^가-힣]|$))';
  const NOUN_TAIL = '(?=(?:은|는|이|가|을|를|의|에|에서|에게|으로|로|와|과|도|만|까지|부터|보다|처럼|마다|이나|나|이라도|라도|랑|이랑|하고|쪽|앞|뒤|옆|안|밖|속|위|아래|값|수|개|원|명|권|송이|자루|봉지|상자|병|잔|통|판|묶음|세트|들){0,3}(?:[^가-힣]|$))';

  const map = new Map();
  const used = new Set();

  // 1. Scan & map names (2-char -> 2-char, same batchim, no collisions)
  const foundNB = [];
  for (const name of NAMES_NB) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundNB.push(name);
        used.add(name);
      }
    }
  }
  const foundB = [];
  for (const name of NAMES_B) {
    if (corpusNoMath.includes(name)) { used.add(name);
      const re = new RegExp('(?<![가-힣])' + escRe(name) + NAME_TAIL);
      if (re.test(corpusNoMath) && corpusNoMath.split(name).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
        foundB.push(name);
        used.add(name);
      }
    }
  }

  for (const name of foundNB) {
    const pool = NAMES_NB.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }
  for (const name of foundB) {
    const pool = NAMES_B.filter(x => !used.has(x));
    if (pool.length > 0) {
      const repl = pickRand(pool);
      map.set(name, { repl, isName: true });
      used.add(repl);
    }
  }

  // 2. Scan & map category nouns (same category & same batchim, no collisions)
  for (const grp of NOUN_GROUPS) {
    const found = [];
    for (const w of grp) {
      if (corpusNoMath.includes(w)) { used.add(w);
        const re = new RegExp('(?<![가-힣])' + escRe(w) + NOUN_TAIL);
        if (re.test(corpusNoMath) && corpusNoMath.split(w).length - 1 === (corpusNoMath.match(new RegExp(re.source, 'g')) || []).length) {
          found.push(w);
          used.add(w);
        }
      }
    }
    for (const w of found) {
      const pool = grp.filter(x => !used.has(x));
      if (pool.length > 0) {
        const repl = pickRand(pool);
        map.set(w, { repl, isName: false });
        used.add(repl);
      }
    }
  }

  // 3. Contextual home phrases (never bare '집'!)
  const hasJibeuro = /(?<![가-힣])집으로(?![가-힣])/.test(corpusNoMath);
  const hasHomeCtx = hasJibeuro || /(?<![가-힣])집(?:에서|까지| 앞)(?![가-힣])/.test(corpusNoMath);
  const homeBase = hasHomeCtx ? pickRand(hasJibeuro ? HOME_BASE_B : HOME_BASE_ALL) : null;
  const hasHalmeoni = corpusNoMath.includes('할머니 댁');
  const elderRepl = hasHalmeoni ? pickRand(ELDER_HOME) : null;

  if (map.size === 0 && !homeBase && !elderRepl) return res;

  // Precompile replacement regexes (longest first)
  const entries = Array.from(map.entries()).sort((a, b) => b[0].length - a[0].length);
  const compiled = entries.map(([orig, info]) => ({
    orig,
    repl: info.repl,
    re: new RegExp('(?<![가-힣])' + escRe(orig) + (info.isName ? NAME_TAIL : NOUN_TAIL), 'g')
  }));

  function replacePlainText(str) {
    if (typeof str !== 'string' || !str) return str;
    // Protect LaTeX $...$ and HTML tags
    const tokens = [];
    let s = str.replace(/(\$[^$]*\$|<[^>]*>)/g, m => {
      tokens.push(m);
      return `\uE010${tokens.length - 1}\uE011`;
    });
    // Single-pass token substitution to prevent chain-replacement (A->B then B->C)
    const ph = [];
    for (const item of compiled) {
      if (s.includes(item.orig)) {
        s = s.replace(item.re, () => {
          ph.push(item.repl);
          return `\uE012${ph.length - 1}\uE013`;
        });
      }
    }
    if (homeBase) {
      s = s.replace(/(?<![가-힣])집(에서|까지|으로| 앞)(?![가-힣])/g, (_, tail) => {
        ph.push(homeBase + tail);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (elderRepl) {
      s = s.replace(/할머니 댁/g, () => {
        ph.push(elderRepl);
        return `\uE012${ph.length - 1}\uE013`;
      });
    }
    if (ph.length > 0) {
      s = s.replace(/\uE012(\d+)\uE013/g, (_, i) => ph[Number(i)]);
    }
    if (tokens.length > 0) {
      s = s.replace(/\uE010(\d+)\uE011/g, (_, i) => tokens[Number(i)]);
    }
    return s;
  }

  function replaceSvg(svg) {
    if (typeof svg !== 'string' || !svg) return svg;
    // 1. Replace normal text nodes inside tags (e.g. <text>민서</text>)
    let s = svg.replace(/>([^<]+)</g, (m, txt) => {
      if (!/[가-힣]/.test(txt)) return m;
      return '>' + replacePlainText(txt) + '<';
    });
    // 2. Replace consecutive 1-char <text ...>c</text> sequences (PT.drawCoordPlaneK22A)
    const textTagRe = /(<text\b[^>]*>)([가-힣])(<\/text>)/g;
    const nodes = [];
    let m;
    while ((m = textTagRe.exec(s)) !== null) {
      const xm = m[1].match(/\bx="([^"]+)"/);
      const ym = m[1].match(/\by="([^"]+)"/);
      nodes.push({
        start: m.index,
        end: m.index + m[0].length,
        open: m[1],
        ch: m[2],
        close: m[3],
        x: xm ? parseFloat(xm[1]) : NaN,
        y: ym ? parseFloat(ym[1]) : NaN
      });
    }
    if (nodes.length >= 2) {
      // Group strictly adjacent <text> tags on the same line (same y, close x)
      const runs = [];
      let cur = [nodes[0]];
      for (let i = 1; i < nodes.length; i++) {
        const prev = nodes[i - 1], nxt = nodes[i];
        const gap = s.slice(prev.end, nxt.start);
        const sameLine = (isNaN(prev.x) || isNaN(nxt.x) || isNaN(prev.y) || isNaN(nxt.y))
          ? true
          : (Math.abs(nxt.y - prev.y) < 2.5 && (nxt.x - prev.x) > 0 && (nxt.x - prev.x) < 28);
        if (/^\s*$/.test(gap) && sameLine) {
          cur.push(nxt);
        } else {
          if (cur.length >= 2) runs.push(cur);
          cur = [nxt];
        }
      }
      if (cur.length >= 2) runs.push(cur);

      // Apply replacements right-to-left on char runs (same-length words only so x coords stay exact)
      const edits = [];
      for (const run of runs) {
        const word = run.map(n => n.ch).join('');
        for (const item of compiled) {
          if (item.orig.length === item.repl.length && word.includes(item.orig)) {
            let pos = 0;
            while ((pos = word.indexOf(item.orig, pos)) !== -1) {
              // Check boundary within the run
              const beforeOk = (pos === 0);
              const afterOk = (pos + item.orig.length === word.length) || /^(?:이|는|은|가|와|과|의|를|을|도|만)$/.test(word.slice(pos + item.orig.length));
              if (beforeOk && afterOk) {
                for (let k = 0; k < item.orig.length; k++) {
                  const nd = run[pos + k];
                  edits.push({ start: nd.start, end: nd.end, rep: nd.open + item.repl[k] + nd.close });
                }
              }
              pos += item.orig.length;
            }
          }
        }
      }
      if (edits.length > 0) {
        edits.sort((a, b) => b.start - a.start);
        for (const e of edits) {
          s = s.slice(0, e.start) + e.rep + s.slice(e.end);
        }
      }
    }
    return s;
  }

  for (const k of ['stem', 'question', 'solution', 'explanation', 'answer']) {
    if (typeof res[k] === 'string') res[k] = replacePlainText(res[k]);
  }
  if (Array.isArray(res.choices)) {
    res.choices = res.choices.map(c => {
      if (typeof c === 'string') return replacePlainText(c);
      if (c && typeof c.text === 'string') return { ...c, text: replacePlainText(c.text) };
      return c;
    });
  }
  for (const k of ['figure', 'svg']) {
    if (typeof res[k] === 'string') res[k] = replaceSvg(res[k]);
  }
  return res;
}
// === _localizeProblem END ===

const __F1_F={
"f1_91_05_02_m3_f3a_u3_1_1_003":function() {
  const _l_res = (function() {
  const wantNarrow = true;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_1_020":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_003":function() {
  const _l_res = (function() {
  const wantNarrow = true;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_005":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3a_u3_1_3_012":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_001":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_1_017":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_003":function() {
  const _l_res = (function() {
  const wantNarrow = false;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_2_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_003":function() {
  const _l_res = (function() {
  const wantNarrow = true;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_005":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3b_u3_1_3_016":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_004":function() {
  const _l_res = (function() {
  const wantNarrow = true;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_005":function() {
  const _l_res = (function() {
  const wantNarrow = false;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_2_019":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_003":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3c_u4_1_3_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_007":function() {
  const _l_res = (function() {
  const wantNarrow = false;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_015":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_016":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_1_017":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_002":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_003":function() {
  const _l_res = (function() {
  const wantNarrow = false;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3d_u3_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_004":function() {
  const _l_res = (function() {
  const wantNarrow = true;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_002":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_005":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_002":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3e_u3_1_3_011":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_003":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_008":function() {
  const _l_res = (function() {
  const wantNarrow = false;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_2_003":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_2_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_3_001":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_3_002":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_3_011":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3f_u3_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_1_003":function() {
  const _l_res = (function() {
  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
  const ans = -a;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_1_020":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_2_002":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_2_003":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_2_005":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_3_001":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_3_002":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_3_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_3_013":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_3_014":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3g_u4_1_3_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_005":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_007":function() {
  const _l_res = (function() {
  const wantNarrow = true;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_2_014":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_003":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,
    choices: [],
    answer: String(y0),
    solution: `$x=${x0}$을 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_005":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3h_u3_1_3_019":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_001":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_002":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_004":function() {
  const _l_res = (function() {
  const wantNarrow = false;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_011":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_1_012":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_001":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_005":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = randInt(-2, 2);
  const q = randInt(-4, 4);
  const x0 = p + pick([-2, -1, 1, 2]);
  const y0 = a * (x0 - p) * (x0 - p) + q;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansExpr = `$${y0}$`;
  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,
    choices,
    answer,
    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_012":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_013":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_015":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_2_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const yInt = a * p * p + q;
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,
    choices: [],
    answer: String(yInt),
    solution: `$x=0$을 대입하면 $y=${a}\\times(${-p})^{2}+(${q})=${yInt}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_3_004":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 0, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;
  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,
    choices,
    answer,
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_3_005":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_3_006":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_3_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -3, -2, 2, 3, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3i_u4_1_3_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_1_002":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_1_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3, 4]);
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$y=${a}${pStr}${qStr}$`;
  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;
  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;
  const d3 = `$y=${-a}${pStr}${qStr}$`;
  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_1_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_1_005":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_1_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_1_013":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_002":function() {
  const _l_res = (function() {
  const wantNarrow = true;
  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);
  const fracs = shuffle(['\\dfrac{1}{2}', '-\\dfrac{1}{3}', '\\dfrac{2}{3}', '-\\dfrac{1}{4}', '\\dfrac{3}{4}']).slice(0, 2);
  const cands = [
    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },
    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },
    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },
    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },
    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }
  ];
  let best = cands[0];
  for (const c of cands) {
    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;
  }
  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));
  return {
    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,
    choices,
    answer,
    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_003":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_004":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_005":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_006":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, 2, 3]);
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = p + q;
  return {
    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_008":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_009":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_2_010":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_3_003":function() {
  const _l_res = (function() {
  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);
  const p = randInt(-3, 3);
  const q = randInt(-4, 4);
  const isX = randInt(0, 1) === 0;
  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);
  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);
  const ansA = -a;
  const ansQ = isX ? -q : q;
  const ansP = isX ? p : -p;
  const target = isX ? `$x$축` : `$y$축`;
  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const d1 = `$y=${a}${pStr}${qStr}$`;
  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;
  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;
  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,
    choices,
    answer,
    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_3_007":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_3_009":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_3_010":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-3, -2, -1, 1, 2, 3]);
  const q = pick([-4, -3, -2, 2, 3, 4]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;
  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;
  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;
  const d3 = `축의 방정식은 $x=${-p}$`;
  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,
    choices,
    answer,
    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_3_018":function() {
  const _l_res = (function() {
  const a = pick([-3, -2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ansExpr = `$(${p}, ${q})$`;
  const { choices, answer } = makeChoices(ansExpr, [
    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`
  ]);
  return {
    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,
    choices,
    answer,
    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,
    figure: ""
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
"f1_91_05_02_m3_f3j_u3_1_3_020":function() {
  const _l_res = (function() {
  const a = pick([-2, -1, 1, 2]);
  const p = pick([-2, -1, 1, 2]);
  const q = pick([-2, -1, 1, 2, 3]);
  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));
  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;
  const qStr = q > 0 ? `+${q}` : `${q}`;
  const ans = a + p + q;
  const fig = PT.drawCoordPlane({
    xRange: [-5, 5], yRange: [-5, 5],
    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],
    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]
  });
  return {
    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,
    choices: [],
    answer: String(ans),
    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,
    figure: fig
  };
})();
  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;
},
};
const __F1_LEVEL={"f1_91_05_02_m3_f3a_u3_1_1_003": 2, "f1_91_05_02_m3_f3a_u3_1_1_004": 2, "f1_91_05_02_m3_f3a_u3_1_1_005": 2, "f1_91_05_02_m3_f3a_u3_1_1_006": 2, "f1_91_05_02_m3_f3a_u3_1_1_007": 2, "f1_91_05_02_m3_f3a_u3_1_1_008": 3, "f1_91_05_02_m3_f3a_u3_1_1_009": 3, "f1_91_05_02_m3_f3a_u3_1_1_010": 3, "f1_91_05_02_m3_f3a_u3_1_1_011": 3, "f1_91_05_02_m3_f3a_u3_1_1_014": 3, "f1_91_05_02_m3_f3a_u3_1_1_020": 4, "f1_91_05_02_m3_f3a_u3_1_2_003": 2, "f1_91_05_02_m3_f3a_u3_1_2_004": 2, "f1_91_05_02_m3_f3a_u3_1_2_005": 2, "f1_91_05_02_m3_f3a_u3_1_2_006": 2, "f1_91_05_02_m3_f3a_u3_1_2_007": 2, "f1_91_05_02_m3_f3a_u3_1_2_008": 3, "f1_91_05_02_m3_f3a_u3_1_2_009": 3, "f1_91_05_02_m3_f3a_u3_1_2_010": 2, "f1_91_05_02_m3_f3a_u3_1_2_011": 2, "f1_91_05_02_m3_f3a_u3_1_2_012": 3, "f1_91_05_02_m3_f3a_u3_1_3_003": 2, "f1_91_05_02_m3_f3a_u3_1_3_004": 2, "f1_91_05_02_m3_f3a_u3_1_3_005": 3, "f1_91_05_02_m3_f3a_u3_1_3_006": 2, "f1_91_05_02_m3_f3a_u3_1_3_007": 2, "f1_91_05_02_m3_f3a_u3_1_3_008": 4, "f1_91_05_02_m3_f3a_u3_1_3_009": 4, "f1_91_05_02_m3_f3a_u3_1_3_010": 3, "f1_91_05_02_m3_f3a_u3_1_3_011": 3, "f1_91_05_02_m3_f3a_u3_1_3_012": 3, "f1_91_05_02_m3_f3b_u3_1_1_001": 2, "f1_91_05_02_m3_f3b_u3_1_1_004": 3, "f1_91_05_02_m3_f3b_u3_1_1_005": 2, "f1_91_05_02_m3_f3b_u3_1_1_006": 3, "f1_91_05_02_m3_f3b_u3_1_1_007": 2, "f1_91_05_02_m3_f3b_u3_1_1_008": 3, "f1_91_05_02_m3_f3b_u3_1_1_009": 2, "f1_91_05_02_m3_f3b_u3_1_1_010": 3, "f1_91_05_02_m3_f3b_u3_1_1_011": 3, "f1_91_05_02_m3_f3b_u3_1_1_012": 3, "f1_91_05_02_m3_f3b_u3_1_1_013": 4, "f1_91_05_02_m3_f3b_u3_1_1_014": 3, "f1_91_05_02_m3_f3b_u3_1_1_015": 3, "f1_91_05_02_m3_f3b_u3_1_1_017": 4, "f1_91_05_02_m3_f3b_u3_1_2_003": 2, "f1_91_05_02_m3_f3b_u3_1_2_004": 2, "f1_91_05_02_m3_f3b_u3_1_2_005": 3, "f1_91_05_02_m3_f3b_u3_1_2_006": 3, "f1_91_05_02_m3_f3b_u3_1_2_007": 4, "f1_91_05_02_m3_f3b_u3_1_2_008": 4, "f1_91_05_02_m3_f3b_u3_1_2_009": 3, "f1_91_05_02_m3_f3b_u3_1_2_010": 3, "f1_91_05_02_m3_f3b_u3_1_2_011": 3, "f1_91_05_02_m3_f3b_u3_1_2_013": 3, "f1_91_05_02_m3_f3b_u3_1_2_018": 4, "f1_91_05_02_m3_f3b_u3_1_3_003": 2, "f1_91_05_02_m3_f3b_u3_1_3_004": 3, "f1_91_05_02_m3_f3b_u3_1_3_005": 3, "f1_91_05_02_m3_f3b_u3_1_3_006": 4, "f1_91_05_02_m3_f3b_u3_1_3_007": 4, "f1_91_05_02_m3_f3b_u3_1_3_009": 3, "f1_91_05_02_m3_f3b_u3_1_3_010": 3, "f1_91_05_02_m3_f3b_u3_1_3_016": 4, "f1_91_05_02_m3_f3c_u4_1_1_003": 3, "f1_91_05_02_m3_f3c_u4_1_1_004": 2, "f1_91_05_02_m3_f3c_u4_1_1_005": 4, "f1_91_05_02_m3_f3c_u4_1_1_006": 4, "f1_91_05_02_m3_f3c_u4_1_1_007": 2, "f1_91_05_02_m3_f3c_u4_1_1_008": 3, "f1_91_05_02_m3_f3c_u4_1_1_009": 4, "f1_91_05_02_m3_f3c_u4_1_1_010": 4, "f1_91_05_02_m3_f3c_u4_1_1_011": 3, "f1_91_05_02_m3_f3c_u4_1_1_012": 4, "f1_91_05_02_m3_f3c_u4_1_1_013": 4, "f1_91_05_02_m3_f3c_u4_1_2_004": 2, "f1_91_05_02_m3_f3c_u4_1_2_005": 3, "f1_91_05_02_m3_f3c_u4_1_2_006": 3, "f1_91_05_02_m3_f3c_u4_1_2_007": 4, "f1_91_05_02_m3_f3c_u4_1_2_008": 3, "f1_91_05_02_m3_f3c_u4_1_2_009": 3, "f1_91_05_02_m3_f3c_u4_1_2_010": 3, "f1_91_05_02_m3_f3c_u4_1_2_011": 4, "f1_91_05_02_m3_f3c_u4_1_2_012": 3, "f1_91_05_02_m3_f3c_u4_1_2_014": 4, "f1_91_05_02_m3_f3c_u4_1_2_019": 4, "f1_91_05_02_m3_f3c_u4_1_3_003": 3, "f1_91_05_02_m3_f3c_u4_1_3_004": 3, "f1_91_05_02_m3_f3c_u4_1_3_005": 3, "f1_91_05_02_m3_f3c_u4_1_3_006": 3, "f1_91_05_02_m3_f3c_u4_1_3_007": 3, "f1_91_05_02_m3_f3c_u4_1_3_008": 3, "f1_91_05_02_m3_f3c_u4_1_3_010": 4, "f1_91_05_02_m3_f3c_u4_1_3_011": 4, "f1_91_05_02_m3_f3c_u4_1_3_012": 4, "f1_91_05_02_m3_f3c_u4_1_3_015": 4, "f1_91_05_02_m3_f3d_u3_1_1_004": 2, "f1_91_05_02_m3_f3d_u3_1_1_005": 2, "f1_91_05_02_m3_f3d_u3_1_1_006": 3, "f1_91_05_02_m3_f3d_u3_1_1_007": 2, "f1_91_05_02_m3_f3d_u3_1_1_008": 2, "f1_91_05_02_m3_f3d_u3_1_1_009": 3, "f1_91_05_02_m3_f3d_u3_1_1_010": 3, "f1_91_05_02_m3_f3d_u3_1_1_011": 3, "f1_91_05_02_m3_f3d_u3_1_1_013": 4, "f1_91_05_02_m3_f3d_u3_1_1_014": 3, "f1_91_05_02_m3_f3d_u3_1_1_015": 3, "f1_91_05_02_m3_f3d_u3_1_1_016": 4, "f1_91_05_02_m3_f3d_u3_1_1_017": 4, "f1_91_05_02_m3_f3d_u3_1_2_003": 2, "f1_91_05_02_m3_f3d_u3_1_2_004": 2, "f1_91_05_02_m3_f3d_u3_1_2_006": 2, "f1_91_05_02_m3_f3d_u3_1_2_007": 3, "f1_91_05_02_m3_f3d_u3_1_2_008": 3, "f1_91_05_02_m3_f3d_u3_1_2_009": 3, "f1_91_05_02_m3_f3d_u3_1_2_010": 3, "f1_91_05_02_m3_f3d_u3_1_2_011": 3, "f1_91_05_02_m3_f3d_u3_1_2_012": 4, "f1_91_05_02_m3_f3d_u3_1_2_013": 3, "f1_91_05_02_m3_f3d_u3_1_3_002": 2, "f1_91_05_02_m3_f3d_u3_1_3_003": 2, "f1_91_05_02_m3_f3d_u3_1_3_004": 3, "f1_91_05_02_m3_f3d_u3_1_3_005": 3, "f1_91_05_02_m3_f3d_u3_1_3_006": 3, "f1_91_05_02_m3_f3d_u3_1_3_009": 4, "f1_91_05_02_m3_f3d_u3_1_3_010": 3, "f1_91_05_02_m3_f3d_u3_1_3_011": 4, "f1_91_05_02_m3_f3d_u3_1_3_012": 4, "f1_91_05_02_m3_f3d_u3_1_3_014": 4, "f1_91_05_02_m3_f3e_u3_1_1_004": 3, "f1_91_05_02_m3_f3e_u3_1_1_006": 3, "f1_91_05_02_m3_f3e_u3_1_1_007": 2, "f1_91_05_02_m3_f3e_u3_1_1_008": 3, "f1_91_05_02_m3_f3e_u3_1_1_009": 3, "f1_91_05_02_m3_f3e_u3_1_1_010": 3, "f1_91_05_02_m3_f3e_u3_1_1_011": 3, "f1_91_05_02_m3_f3e_u3_1_1_012": 3, "f1_91_05_02_m3_f3e_u3_1_1_013": 4, "f1_91_05_02_m3_f3e_u3_1_2_002": 2, "f1_91_05_02_m3_f3e_u3_1_2_004": 2, "f1_91_05_02_m3_f3e_u3_1_2_005": 2, "f1_91_05_02_m3_f3e_u3_1_2_006": 3, "f1_91_05_02_m3_f3e_u3_1_2_007": 4, "f1_91_05_02_m3_f3e_u3_1_2_008": 4, "f1_91_05_02_m3_f3e_u3_1_2_009": 3, "f1_91_05_02_m3_f3e_u3_1_2_010": 3, "f1_91_05_02_m3_f3e_u3_1_2_011": 3, "f1_91_05_02_m3_f3e_u3_1_2_012": 4, "f1_91_05_02_m3_f3e_u3_1_3_002": 2, "f1_91_05_02_m3_f3e_u3_1_3_003": 3, "f1_91_05_02_m3_f3e_u3_1_3_004": 4, "f1_91_05_02_m3_f3e_u3_1_3_006": 4, "f1_91_05_02_m3_f3e_u3_1_3_007": 3, "f1_91_05_02_m3_f3e_u3_1_3_008": 3, "f1_91_05_02_m3_f3e_u3_1_3_009": 3, "f1_91_05_02_m3_f3e_u3_1_3_010": 3, "f1_91_05_02_m3_f3e_u3_1_3_011": 4, "f1_91_05_02_m3_f3f_u3_1_1_003": 3, "f1_91_05_02_m3_f3f_u3_1_1_004": 3, "f1_91_05_02_m3_f3f_u3_1_1_005": 3, "f1_91_05_02_m3_f3f_u3_1_1_006": 3, "f1_91_05_02_m3_f3f_u3_1_1_007": 3, "f1_91_05_02_m3_f3f_u3_1_1_008": 3, "f1_91_05_02_m3_f3f_u3_1_1_009": 4, "f1_91_05_02_m3_f3f_u3_1_1_010": 4, "f1_91_05_02_m3_f3f_u3_1_2_003": 3, "f1_91_05_02_m3_f3f_u3_1_2_004": 3, "f1_91_05_02_m3_f3f_u3_1_2_006": 4, "f1_91_05_02_m3_f3f_u3_1_2_007": 3, "f1_91_05_02_m3_f3f_u3_1_2_008": 4, "f1_91_05_02_m3_f3f_u3_1_2_012": 4, "f1_91_05_02_m3_f3f_u3_1_2_020": 3, "f1_91_05_02_m3_f3f_u3_1_3_001": 3, "f1_91_05_02_m3_f3f_u3_1_3_002": 4, "f1_91_05_02_m3_f3f_u3_1_3_007": 3, "f1_91_05_02_m3_f3f_u3_1_3_010": 3, "f1_91_05_02_m3_f3f_u3_1_3_011": 3, "f1_91_05_02_m3_f3f_u3_1_3_018": 4, "f1_91_05_02_m3_f3g_u4_1_1_003": 3, "f1_91_05_02_m3_f3g_u4_1_1_004": 3, "f1_91_05_02_m3_f3g_u4_1_1_005": 4, "f1_91_05_02_m3_f3g_u4_1_1_006": 4, "f1_91_05_02_m3_f3g_u4_1_1_008": 4, "f1_91_05_02_m3_f3g_u4_1_1_009": 4, "f1_91_05_02_m3_f3g_u4_1_1_020": 4, "f1_91_05_02_m3_f3g_u4_1_2_002": 3, "f1_91_05_02_m3_f3g_u4_1_2_003": 3, "f1_91_05_02_m3_f3g_u4_1_2_004": 3, "f1_91_05_02_m3_f3g_u4_1_2_005": 4, "f1_91_05_02_m3_f3g_u4_1_2_006": 4, "f1_91_05_02_m3_f3g_u4_1_2_008": 4, "f1_91_05_02_m3_f3g_u4_1_2_013": 4, "f1_91_05_02_m3_f3g_u4_1_3_001": 3, "f1_91_05_02_m3_f3g_u4_1_3_002": 4, "f1_91_05_02_m3_f3g_u4_1_3_003": 3, "f1_91_05_02_m3_f3g_u4_1_3_006": 4, "f1_91_05_02_m3_f3g_u4_1_3_013": 4, "f1_91_05_02_m3_f3g_u4_1_3_014": 4, "f1_91_05_02_m3_f3g_u4_1_3_019": 4, "f1_91_05_02_m3_f3h_u3_1_1_003": 4, "f1_91_05_02_m3_f3h_u3_1_1_004": 3, "f1_91_05_02_m3_f3h_u3_1_1_005": 3, "f1_91_05_02_m3_f3h_u3_1_1_006": 3, "f1_91_05_02_m3_f3h_u3_1_1_007": 4, "f1_91_05_02_m3_f3h_u3_1_1_008": 3, "f1_91_05_02_m3_f3h_u3_1_1_009": 3, "f1_91_05_02_m3_f3h_u3_1_1_010": 4, "f1_91_05_02_m3_f3h_u3_1_1_011": 3, "f1_91_05_02_m3_f3h_u3_1_1_012": 4, "f1_91_05_02_m3_f3h_u3_1_2_004": 3, "f1_91_05_02_m3_f3h_u3_1_2_005": 3, "f1_91_05_02_m3_f3h_u3_1_2_006": 3, "f1_91_05_02_m3_f3h_u3_1_2_007": 3, "f1_91_05_02_m3_f3h_u3_1_2_008": 3, "f1_91_05_02_m3_f3h_u3_1_2_009": 3, "f1_91_05_02_m3_f3h_u3_1_2_010": 4, "f1_91_05_02_m3_f3h_u3_1_2_011": 4, "f1_91_05_02_m3_f3h_u3_1_2_012": 4, "f1_91_05_02_m3_f3h_u3_1_2_014": 4, "f1_91_05_02_m3_f3h_u3_1_3_003": 4, "f1_91_05_02_m3_f3h_u3_1_3_004": 3, "f1_91_05_02_m3_f3h_u3_1_3_005": 3, "f1_91_05_02_m3_f3h_u3_1_3_006": 2, "f1_91_05_02_m3_f3h_u3_1_3_007": 4, "f1_91_05_02_m3_f3h_u3_1_3_008": 3, "f1_91_05_02_m3_f3h_u3_1_3_009": 3, "f1_91_05_02_m3_f3h_u3_1_3_010": 4, "f1_91_05_02_m3_f3h_u3_1_3_019": 4, "f1_91_05_02_m3_f3i_u4_1_1_001": 2, "f1_91_05_02_m3_f3i_u4_1_1_002": 3, "f1_91_05_02_m3_f3i_u4_1_1_004": 3, "f1_91_05_02_m3_f3i_u4_1_1_006": 3, "f1_91_05_02_m3_f3i_u4_1_1_007": 3, "f1_91_05_02_m3_f3i_u4_1_1_008": 3, "f1_91_05_02_m3_f3i_u4_1_1_009": 4, "f1_91_05_02_m3_f3i_u4_1_1_010": 4, "f1_91_05_02_m3_f3i_u4_1_1_011": 4, "f1_91_05_02_m3_f3i_u4_1_1_012": 4, "f1_91_05_02_m3_f3i_u4_1_2_001": 2, "f1_91_05_02_m3_f3i_u4_1_2_003": 2, "f1_91_05_02_m3_f3i_u4_1_2_004": 3, "f1_91_05_02_m3_f3i_u4_1_2_005": 3, "f1_91_05_02_m3_f3i_u4_1_2_006": 4, "f1_91_05_02_m3_f3i_u4_1_2_007": 4, "f1_91_05_02_m3_f3i_u4_1_2_008": 4, "f1_91_05_02_m3_f3i_u4_1_2_009": 3, "f1_91_05_02_m3_f3i_u4_1_2_012": 4, "f1_91_05_02_m3_f3i_u4_1_2_013": 4, "f1_91_05_02_m3_f3i_u4_1_2_015": 4, "f1_91_05_02_m3_f3i_u4_1_2_020": 4, "f1_91_05_02_m3_f3i_u4_1_3_004": 4, "f1_91_05_02_m3_f3i_u4_1_3_005": 4, "f1_91_05_02_m3_f3i_u4_1_3_006": 3, "f1_91_05_02_m3_f3i_u4_1_3_007": 4, "f1_91_05_02_m3_f3i_u4_1_3_008": 4, "f1_91_05_02_m3_f3i_u4_1_3_009": 4, "f1_91_05_02_m3_f3i_u4_1_3_020": 4, "f1_91_05_02_m3_f3j_u3_1_1_002": 4, "f1_91_05_02_m3_f3j_u3_1_1_003": 3, "f1_91_05_02_m3_f3j_u3_1_1_004": 4, "f1_91_05_02_m3_f3j_u3_1_1_005": 3, "f1_91_05_02_m3_f3j_u3_1_1_007": 4, "f1_91_05_02_m3_f3j_u3_1_1_013": 3, "f1_91_05_02_m3_f3j_u3_1_2_002": 3, "f1_91_05_02_m3_f3j_u3_1_2_003": 3, "f1_91_05_02_m3_f3j_u3_1_2_004": 4, "f1_91_05_02_m3_f3j_u3_1_2_005": 3, "f1_91_05_02_m3_f3j_u3_1_2_006": 4, "f1_91_05_02_m3_f3j_u3_1_2_007": 4, "f1_91_05_02_m3_f3j_u3_1_2_008": 4, "f1_91_05_02_m3_f3j_u3_1_2_009": 4, "f1_91_05_02_m3_f3j_u3_1_2_010": 4, "f1_91_05_02_m3_f3j_u3_1_3_003": 3, "f1_91_05_02_m3_f3j_u3_1_3_007": 4, "f1_91_05_02_m3_f3j_u3_1_3_009": 4, "f1_91_05_02_m3_f3j_u3_1_3_010": 4, "f1_91_05_02_m3_f3j_u3_1_3_018": 4, "f1_91_05_02_m3_f3j_u3_1_3_020": 3};
const __F1_NAMES={"f1_91_05_02_m3_f3a_u3_1_1_003": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_003", "f1_91_05_02_m3_f3a_u3_1_1_004": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_004", "f1_91_05_02_m3_f3a_u3_1_1_005": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_005", "f1_91_05_02_m3_f3a_u3_1_1_006": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_006", "f1_91_05_02_m3_f3a_u3_1_1_007": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_007", "f1_91_05_02_m3_f3a_u3_1_1_008": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_008", "f1_91_05_02_m3_f3a_u3_1_1_009": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_009", "f1_91_05_02_m3_f3a_u3_1_1_010": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_010", "f1_91_05_02_m3_f3a_u3_1_1_011": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_011", "f1_91_05_02_m3_f3a_u3_1_1_014": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_014", "f1_91_05_02_m3_f3a_u3_1_1_020": "추가 변형 f1_91_05_02_m3_f3a_u3_1_1_020", "f1_91_05_02_m3_f3a_u3_1_2_003": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_003", "f1_91_05_02_m3_f3a_u3_1_2_004": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_004", "f1_91_05_02_m3_f3a_u3_1_2_005": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_005", "f1_91_05_02_m3_f3a_u3_1_2_006": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_006", "f1_91_05_02_m3_f3a_u3_1_2_007": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_007", "f1_91_05_02_m3_f3a_u3_1_2_008": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_008", "f1_91_05_02_m3_f3a_u3_1_2_009": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_009", "f1_91_05_02_m3_f3a_u3_1_2_010": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_010", "f1_91_05_02_m3_f3a_u3_1_2_011": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_011", "f1_91_05_02_m3_f3a_u3_1_2_012": "추가 변형 f1_91_05_02_m3_f3a_u3_1_2_012", "f1_91_05_02_m3_f3a_u3_1_3_003": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_003", "f1_91_05_02_m3_f3a_u3_1_3_004": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_004", "f1_91_05_02_m3_f3a_u3_1_3_005": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_005", "f1_91_05_02_m3_f3a_u3_1_3_006": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_006", "f1_91_05_02_m3_f3a_u3_1_3_007": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_007", "f1_91_05_02_m3_f3a_u3_1_3_008": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_008", "f1_91_05_02_m3_f3a_u3_1_3_009": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_009", "f1_91_05_02_m3_f3a_u3_1_3_010": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_010", "f1_91_05_02_m3_f3a_u3_1_3_011": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_011", "f1_91_05_02_m3_f3a_u3_1_3_012": "추가 변형 f1_91_05_02_m3_f3a_u3_1_3_012", "f1_91_05_02_m3_f3b_u3_1_1_001": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_001", "f1_91_05_02_m3_f3b_u3_1_1_004": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_004", "f1_91_05_02_m3_f3b_u3_1_1_005": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_005", "f1_91_05_02_m3_f3b_u3_1_1_006": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_006", "f1_91_05_02_m3_f3b_u3_1_1_007": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_007", "f1_91_05_02_m3_f3b_u3_1_1_008": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_008", "f1_91_05_02_m3_f3b_u3_1_1_009": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_009", "f1_91_05_02_m3_f3b_u3_1_1_010": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_010", "f1_91_05_02_m3_f3b_u3_1_1_011": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_011", "f1_91_05_02_m3_f3b_u3_1_1_012": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_012", "f1_91_05_02_m3_f3b_u3_1_1_013": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_013", "f1_91_05_02_m3_f3b_u3_1_1_014": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_014", "f1_91_05_02_m3_f3b_u3_1_1_015": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_015", "f1_91_05_02_m3_f3b_u3_1_1_017": "추가 변형 f1_91_05_02_m3_f3b_u3_1_1_017", "f1_91_05_02_m3_f3b_u3_1_2_003": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_003", "f1_91_05_02_m3_f3b_u3_1_2_004": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_004", "f1_91_05_02_m3_f3b_u3_1_2_005": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_005", "f1_91_05_02_m3_f3b_u3_1_2_006": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_006", "f1_91_05_02_m3_f3b_u3_1_2_007": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_007", "f1_91_05_02_m3_f3b_u3_1_2_008": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_008", "f1_91_05_02_m3_f3b_u3_1_2_009": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_009", "f1_91_05_02_m3_f3b_u3_1_2_010": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_010", "f1_91_05_02_m3_f3b_u3_1_2_011": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_011", "f1_91_05_02_m3_f3b_u3_1_2_013": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_013", "f1_91_05_02_m3_f3b_u3_1_2_018": "추가 변형 f1_91_05_02_m3_f3b_u3_1_2_018", "f1_91_05_02_m3_f3b_u3_1_3_003": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_003", "f1_91_05_02_m3_f3b_u3_1_3_004": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_004", "f1_91_05_02_m3_f3b_u3_1_3_005": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_005", "f1_91_05_02_m3_f3b_u3_1_3_006": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_006", "f1_91_05_02_m3_f3b_u3_1_3_007": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_007", "f1_91_05_02_m3_f3b_u3_1_3_009": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_009", "f1_91_05_02_m3_f3b_u3_1_3_010": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_010", "f1_91_05_02_m3_f3b_u3_1_3_016": "추가 변형 f1_91_05_02_m3_f3b_u3_1_3_016", "f1_91_05_02_m3_f3c_u4_1_1_003": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_003", "f1_91_05_02_m3_f3c_u4_1_1_004": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_004", "f1_91_05_02_m3_f3c_u4_1_1_005": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_005", "f1_91_05_02_m3_f3c_u4_1_1_006": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_006", "f1_91_05_02_m3_f3c_u4_1_1_007": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_007", "f1_91_05_02_m3_f3c_u4_1_1_008": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_008", "f1_91_05_02_m3_f3c_u4_1_1_009": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_009", "f1_91_05_02_m3_f3c_u4_1_1_010": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_010", "f1_91_05_02_m3_f3c_u4_1_1_011": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_011", "f1_91_05_02_m3_f3c_u4_1_1_012": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_012", "f1_91_05_02_m3_f3c_u4_1_1_013": "추가 변형 f1_91_05_02_m3_f3c_u4_1_1_013", "f1_91_05_02_m3_f3c_u4_1_2_004": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_004", "f1_91_05_02_m3_f3c_u4_1_2_005": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_005", "f1_91_05_02_m3_f3c_u4_1_2_006": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_006", "f1_91_05_02_m3_f3c_u4_1_2_007": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_007", "f1_91_05_02_m3_f3c_u4_1_2_008": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_008", "f1_91_05_02_m3_f3c_u4_1_2_009": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_009", "f1_91_05_02_m3_f3c_u4_1_2_010": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_010", "f1_91_05_02_m3_f3c_u4_1_2_011": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_011", "f1_91_05_02_m3_f3c_u4_1_2_012": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_012", "f1_91_05_02_m3_f3c_u4_1_2_014": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_014", "f1_91_05_02_m3_f3c_u4_1_2_019": "추가 변형 f1_91_05_02_m3_f3c_u4_1_2_019", "f1_91_05_02_m3_f3c_u4_1_3_003": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_003", "f1_91_05_02_m3_f3c_u4_1_3_004": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_004", "f1_91_05_02_m3_f3c_u4_1_3_005": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_005", "f1_91_05_02_m3_f3c_u4_1_3_006": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_006", "f1_91_05_02_m3_f3c_u4_1_3_007": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_007", "f1_91_05_02_m3_f3c_u4_1_3_008": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_008", "f1_91_05_02_m3_f3c_u4_1_3_010": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_010", "f1_91_05_02_m3_f3c_u4_1_3_011": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_011", "f1_91_05_02_m3_f3c_u4_1_3_012": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_012", "f1_91_05_02_m3_f3c_u4_1_3_015": "추가 변형 f1_91_05_02_m3_f3c_u4_1_3_015", "f1_91_05_02_m3_f3d_u3_1_1_004": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_004", "f1_91_05_02_m3_f3d_u3_1_1_005": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_005", "f1_91_05_02_m3_f3d_u3_1_1_006": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_006", "f1_91_05_02_m3_f3d_u3_1_1_007": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_007", "f1_91_05_02_m3_f3d_u3_1_1_008": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_008", "f1_91_05_02_m3_f3d_u3_1_1_009": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_009", "f1_91_05_02_m3_f3d_u3_1_1_010": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_010", "f1_91_05_02_m3_f3d_u3_1_1_011": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_011", "f1_91_05_02_m3_f3d_u3_1_1_013": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_013", "f1_91_05_02_m3_f3d_u3_1_1_014": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_014", "f1_91_05_02_m3_f3d_u3_1_1_015": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_015", "f1_91_05_02_m3_f3d_u3_1_1_016": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_016", "f1_91_05_02_m3_f3d_u3_1_1_017": "추가 변형 f1_91_05_02_m3_f3d_u3_1_1_017", "f1_91_05_02_m3_f3d_u3_1_2_003": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_003", "f1_91_05_02_m3_f3d_u3_1_2_004": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_004", "f1_91_05_02_m3_f3d_u3_1_2_006": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_006", "f1_91_05_02_m3_f3d_u3_1_2_007": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_007", "f1_91_05_02_m3_f3d_u3_1_2_008": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_008", "f1_91_05_02_m3_f3d_u3_1_2_009": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_009", "f1_91_05_02_m3_f3d_u3_1_2_010": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_010", "f1_91_05_02_m3_f3d_u3_1_2_011": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_011", "f1_91_05_02_m3_f3d_u3_1_2_012": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_012", "f1_91_05_02_m3_f3d_u3_1_2_013": "추가 변형 f1_91_05_02_m3_f3d_u3_1_2_013", "f1_91_05_02_m3_f3d_u3_1_3_002": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_002", "f1_91_05_02_m3_f3d_u3_1_3_003": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_003", "f1_91_05_02_m3_f3d_u3_1_3_004": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_004", "f1_91_05_02_m3_f3d_u3_1_3_005": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_005", "f1_91_05_02_m3_f3d_u3_1_3_006": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_006", "f1_91_05_02_m3_f3d_u3_1_3_009": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_009", "f1_91_05_02_m3_f3d_u3_1_3_010": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_010", "f1_91_05_02_m3_f3d_u3_1_3_011": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_011", "f1_91_05_02_m3_f3d_u3_1_3_012": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_012", "f1_91_05_02_m3_f3d_u3_1_3_014": "추가 변형 f1_91_05_02_m3_f3d_u3_1_3_014", "f1_91_05_02_m3_f3e_u3_1_1_004": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_004", "f1_91_05_02_m3_f3e_u3_1_1_006": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_006", "f1_91_05_02_m3_f3e_u3_1_1_007": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_007", "f1_91_05_02_m3_f3e_u3_1_1_008": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_008", "f1_91_05_02_m3_f3e_u3_1_1_009": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_009", "f1_91_05_02_m3_f3e_u3_1_1_010": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_010", "f1_91_05_02_m3_f3e_u3_1_1_011": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_011", "f1_91_05_02_m3_f3e_u3_1_1_012": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_012", "f1_91_05_02_m3_f3e_u3_1_1_013": "추가 변형 f1_91_05_02_m3_f3e_u3_1_1_013", "f1_91_05_02_m3_f3e_u3_1_2_002": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_002", "f1_91_05_02_m3_f3e_u3_1_2_004": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_004", "f1_91_05_02_m3_f3e_u3_1_2_005": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_005", "f1_91_05_02_m3_f3e_u3_1_2_006": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_006", "f1_91_05_02_m3_f3e_u3_1_2_007": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_007", "f1_91_05_02_m3_f3e_u3_1_2_008": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_008", "f1_91_05_02_m3_f3e_u3_1_2_009": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_009", "f1_91_05_02_m3_f3e_u3_1_2_010": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_010", "f1_91_05_02_m3_f3e_u3_1_2_011": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_011", "f1_91_05_02_m3_f3e_u3_1_2_012": "추가 변형 f1_91_05_02_m3_f3e_u3_1_2_012", "f1_91_05_02_m3_f3e_u3_1_3_002": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_002", "f1_91_05_02_m3_f3e_u3_1_3_003": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_003", "f1_91_05_02_m3_f3e_u3_1_3_004": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_004", "f1_91_05_02_m3_f3e_u3_1_3_006": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_006", "f1_91_05_02_m3_f3e_u3_1_3_007": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_007", "f1_91_05_02_m3_f3e_u3_1_3_008": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_008", "f1_91_05_02_m3_f3e_u3_1_3_009": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_009", "f1_91_05_02_m3_f3e_u3_1_3_010": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_010", "f1_91_05_02_m3_f3e_u3_1_3_011": "추가 변형 f1_91_05_02_m3_f3e_u3_1_3_011", "f1_91_05_02_m3_f3f_u3_1_1_003": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_003", "f1_91_05_02_m3_f3f_u3_1_1_004": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_004", "f1_91_05_02_m3_f3f_u3_1_1_005": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_005", "f1_91_05_02_m3_f3f_u3_1_1_006": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_006", "f1_91_05_02_m3_f3f_u3_1_1_007": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_007", "f1_91_05_02_m3_f3f_u3_1_1_008": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_008", "f1_91_05_02_m3_f3f_u3_1_1_009": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_009", "f1_91_05_02_m3_f3f_u3_1_1_010": "추가 변형 f1_91_05_02_m3_f3f_u3_1_1_010", "f1_91_05_02_m3_f3f_u3_1_2_003": "추가 변형 f1_91_05_02_m3_f3f_u3_1_2_003", "f1_91_05_02_m3_f3f_u3_1_2_004": "추가 변형 f1_91_05_02_m3_f3f_u3_1_2_004", "f1_91_05_02_m3_f3f_u3_1_2_006": "추가 변형 f1_91_05_02_m3_f3f_u3_1_2_006", "f1_91_05_02_m3_f3f_u3_1_2_007": "추가 변형 f1_91_05_02_m3_f3f_u3_1_2_007", "f1_91_05_02_m3_f3f_u3_1_2_008": "추가 변형 f1_91_05_02_m3_f3f_u3_1_2_008", "f1_91_05_02_m3_f3f_u3_1_2_012": "추가 변형 f1_91_05_02_m3_f3f_u3_1_2_012", "f1_91_05_02_m3_f3f_u3_1_2_020": "추가 변형 f1_91_05_02_m3_f3f_u3_1_2_020", "f1_91_05_02_m3_f3f_u3_1_3_001": "추가 변형 f1_91_05_02_m3_f3f_u3_1_3_001", "f1_91_05_02_m3_f3f_u3_1_3_002": "추가 변형 f1_91_05_02_m3_f3f_u3_1_3_002", "f1_91_05_02_m3_f3f_u3_1_3_007": "추가 변형 f1_91_05_02_m3_f3f_u3_1_3_007", "f1_91_05_02_m3_f3f_u3_1_3_010": "추가 변형 f1_91_05_02_m3_f3f_u3_1_3_010", "f1_91_05_02_m3_f3f_u3_1_3_011": "추가 변형 f1_91_05_02_m3_f3f_u3_1_3_011", "f1_91_05_02_m3_f3f_u3_1_3_018": "추가 변형 f1_91_05_02_m3_f3f_u3_1_3_018", "f1_91_05_02_m3_f3g_u4_1_1_003": "추가 변형 f1_91_05_02_m3_f3g_u4_1_1_003", "f1_91_05_02_m3_f3g_u4_1_1_004": "추가 변형 f1_91_05_02_m3_f3g_u4_1_1_004", "f1_91_05_02_m3_f3g_u4_1_1_005": "추가 변형 f1_91_05_02_m3_f3g_u4_1_1_005", "f1_91_05_02_m3_f3g_u4_1_1_006": "추가 변형 f1_91_05_02_m3_f3g_u4_1_1_006", "f1_91_05_02_m3_f3g_u4_1_1_008": "추가 변형 f1_91_05_02_m3_f3g_u4_1_1_008", "f1_91_05_02_m3_f3g_u4_1_1_009": "추가 변형 f1_91_05_02_m3_f3g_u4_1_1_009", "f1_91_05_02_m3_f3g_u4_1_1_020": "추가 변형 f1_91_05_02_m3_f3g_u4_1_1_020", "f1_91_05_02_m3_f3g_u4_1_2_002": "추가 변형 f1_91_05_02_m3_f3g_u4_1_2_002", "f1_91_05_02_m3_f3g_u4_1_2_003": "추가 변형 f1_91_05_02_m3_f3g_u4_1_2_003", "f1_91_05_02_m3_f3g_u4_1_2_004": "추가 변형 f1_91_05_02_m3_f3g_u4_1_2_004", "f1_91_05_02_m3_f3g_u4_1_2_005": "추가 변형 f1_91_05_02_m3_f3g_u4_1_2_005", "f1_91_05_02_m3_f3g_u4_1_2_006": "추가 변형 f1_91_05_02_m3_f3g_u4_1_2_006", "f1_91_05_02_m3_f3g_u4_1_2_008": "추가 변형 f1_91_05_02_m3_f3g_u4_1_2_008", "f1_91_05_02_m3_f3g_u4_1_2_013": "추가 변형 f1_91_05_02_m3_f3g_u4_1_2_013", "f1_91_05_02_m3_f3g_u4_1_3_001": "추가 변형 f1_91_05_02_m3_f3g_u4_1_3_001", "f1_91_05_02_m3_f3g_u4_1_3_002": "추가 변형 f1_91_05_02_m3_f3g_u4_1_3_002", "f1_91_05_02_m3_f3g_u4_1_3_003": "추가 변형 f1_91_05_02_m3_f3g_u4_1_3_003", "f1_91_05_02_m3_f3g_u4_1_3_006": "추가 변형 f1_91_05_02_m3_f3g_u4_1_3_006", "f1_91_05_02_m3_f3g_u4_1_3_013": "추가 변형 f1_91_05_02_m3_f3g_u4_1_3_013", "f1_91_05_02_m3_f3g_u4_1_3_014": "추가 변형 f1_91_05_02_m3_f3g_u4_1_3_014", "f1_91_05_02_m3_f3g_u4_1_3_019": "추가 변형 f1_91_05_02_m3_f3g_u4_1_3_019", "f1_91_05_02_m3_f3h_u3_1_1_003": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_003", "f1_91_05_02_m3_f3h_u3_1_1_004": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_004", "f1_91_05_02_m3_f3h_u3_1_1_005": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_005", "f1_91_05_02_m3_f3h_u3_1_1_006": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_006", "f1_91_05_02_m3_f3h_u3_1_1_007": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_007", "f1_91_05_02_m3_f3h_u3_1_1_008": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_008", "f1_91_05_02_m3_f3h_u3_1_1_009": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_009", "f1_91_05_02_m3_f3h_u3_1_1_010": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_010", "f1_91_05_02_m3_f3h_u3_1_1_011": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_011", "f1_91_05_02_m3_f3h_u3_1_1_012": "추가 변형 f1_91_05_02_m3_f3h_u3_1_1_012", "f1_91_05_02_m3_f3h_u3_1_2_004": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_004", "f1_91_05_02_m3_f3h_u3_1_2_005": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_005", "f1_91_05_02_m3_f3h_u3_1_2_006": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_006", "f1_91_05_02_m3_f3h_u3_1_2_007": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_007", "f1_91_05_02_m3_f3h_u3_1_2_008": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_008", "f1_91_05_02_m3_f3h_u3_1_2_009": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_009", "f1_91_05_02_m3_f3h_u3_1_2_010": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_010", "f1_91_05_02_m3_f3h_u3_1_2_011": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_011", "f1_91_05_02_m3_f3h_u3_1_2_012": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_012", "f1_91_05_02_m3_f3h_u3_1_2_014": "추가 변형 f1_91_05_02_m3_f3h_u3_1_2_014", "f1_91_05_02_m3_f3h_u3_1_3_003": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_003", "f1_91_05_02_m3_f3h_u3_1_3_004": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_004", "f1_91_05_02_m3_f3h_u3_1_3_005": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_005", "f1_91_05_02_m3_f3h_u3_1_3_006": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_006", "f1_91_05_02_m3_f3h_u3_1_3_007": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_007", "f1_91_05_02_m3_f3h_u3_1_3_008": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_008", "f1_91_05_02_m3_f3h_u3_1_3_009": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_009", "f1_91_05_02_m3_f3h_u3_1_3_010": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_010", "f1_91_05_02_m3_f3h_u3_1_3_019": "추가 변형 f1_91_05_02_m3_f3h_u3_1_3_019", "f1_91_05_02_m3_f3i_u4_1_1_001": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_001", "f1_91_05_02_m3_f3i_u4_1_1_002": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_002", "f1_91_05_02_m3_f3i_u4_1_1_004": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_004", "f1_91_05_02_m3_f3i_u4_1_1_006": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_006", "f1_91_05_02_m3_f3i_u4_1_1_007": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_007", "f1_91_05_02_m3_f3i_u4_1_1_008": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_008", "f1_91_05_02_m3_f3i_u4_1_1_009": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_009", "f1_91_05_02_m3_f3i_u4_1_1_010": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_010", "f1_91_05_02_m3_f3i_u4_1_1_011": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_011", "f1_91_05_02_m3_f3i_u4_1_1_012": "추가 변형 f1_91_05_02_m3_f3i_u4_1_1_012", "f1_91_05_02_m3_f3i_u4_1_2_001": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_001", "f1_91_05_02_m3_f3i_u4_1_2_003": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_003", "f1_91_05_02_m3_f3i_u4_1_2_004": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_004", "f1_91_05_02_m3_f3i_u4_1_2_005": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_005", "f1_91_05_02_m3_f3i_u4_1_2_006": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_006", "f1_91_05_02_m3_f3i_u4_1_2_007": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_007", "f1_91_05_02_m3_f3i_u4_1_2_008": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_008", "f1_91_05_02_m3_f3i_u4_1_2_009": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_009", "f1_91_05_02_m3_f3i_u4_1_2_012": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_012", "f1_91_05_02_m3_f3i_u4_1_2_013": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_013", "f1_91_05_02_m3_f3i_u4_1_2_015": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_015", "f1_91_05_02_m3_f3i_u4_1_2_020": "추가 변형 f1_91_05_02_m3_f3i_u4_1_2_020", "f1_91_05_02_m3_f3i_u4_1_3_004": "추가 변형 f1_91_05_02_m3_f3i_u4_1_3_004", "f1_91_05_02_m3_f3i_u4_1_3_005": "추가 변형 f1_91_05_02_m3_f3i_u4_1_3_005", "f1_91_05_02_m3_f3i_u4_1_3_006": "추가 변형 f1_91_05_02_m3_f3i_u4_1_3_006", "f1_91_05_02_m3_f3i_u4_1_3_007": "추가 변형 f1_91_05_02_m3_f3i_u4_1_3_007", "f1_91_05_02_m3_f3i_u4_1_3_008": "추가 변형 f1_91_05_02_m3_f3i_u4_1_3_008", "f1_91_05_02_m3_f3i_u4_1_3_009": "추가 변형 f1_91_05_02_m3_f3i_u4_1_3_009", "f1_91_05_02_m3_f3i_u4_1_3_020": "추가 변형 f1_91_05_02_m3_f3i_u4_1_3_020", "f1_91_05_02_m3_f3j_u3_1_1_002": "추가 변형 f1_91_05_02_m3_f3j_u3_1_1_002", "f1_91_05_02_m3_f3j_u3_1_1_003": "추가 변형 f1_91_05_02_m3_f3j_u3_1_1_003", "f1_91_05_02_m3_f3j_u3_1_1_004": "추가 변형 f1_91_05_02_m3_f3j_u3_1_1_004", "f1_91_05_02_m3_f3j_u3_1_1_005": "추가 변형 f1_91_05_02_m3_f3j_u3_1_1_005", "f1_91_05_02_m3_f3j_u3_1_1_007": "추가 변형 f1_91_05_02_m3_f3j_u3_1_1_007", "f1_91_05_02_m3_f3j_u3_1_1_013": "추가 변형 f1_91_05_02_m3_f3j_u3_1_1_013", "f1_91_05_02_m3_f3j_u3_1_2_002": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_002", "f1_91_05_02_m3_f3j_u3_1_2_003": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_003", "f1_91_05_02_m3_f3j_u3_1_2_004": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_004", "f1_91_05_02_m3_f3j_u3_1_2_005": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_005", "f1_91_05_02_m3_f3j_u3_1_2_006": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_006", "f1_91_05_02_m3_f3j_u3_1_2_007": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_007", "f1_91_05_02_m3_f3j_u3_1_2_008": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_008", "f1_91_05_02_m3_f3j_u3_1_2_009": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_009", "f1_91_05_02_m3_f3j_u3_1_2_010": "추가 변형 f1_91_05_02_m3_f3j_u3_1_2_010", "f1_91_05_02_m3_f3j_u3_1_3_003": "추가 변형 f1_91_05_02_m3_f3j_u3_1_3_003", "f1_91_05_02_m3_f3j_u3_1_3_007": "추가 변형 f1_91_05_02_m3_f3j_u3_1_3_007", "f1_91_05_02_m3_f3j_u3_1_3_009": "추가 변형 f1_91_05_02_m3_f3j_u3_1_3_009", "f1_91_05_02_m3_f3j_u3_1_3_010": "추가 변형 f1_91_05_02_m3_f3j_u3_1_3_010", "f1_91_05_02_m3_f3j_u3_1_3_018": "추가 변형 f1_91_05_02_m3_f3j_u3_1_3_018", "f1_91_05_02_m3_f3j_u3_1_3_020": "추가 변형 f1_91_05_02_m3_f3j_u3_1_3_020"};
const __F1_IDS=["f1_91_05_02_m3_f3a_u3_1_1_003", "f1_91_05_02_m3_f3a_u3_1_1_004", "f1_91_05_02_m3_f3a_u3_1_1_005", "f1_91_05_02_m3_f3a_u3_1_1_006", "f1_91_05_02_m3_f3a_u3_1_1_007", "f1_91_05_02_m3_f3a_u3_1_1_008", "f1_91_05_02_m3_f3a_u3_1_1_009", "f1_91_05_02_m3_f3a_u3_1_1_010", "f1_91_05_02_m3_f3a_u3_1_1_011", "f1_91_05_02_m3_f3a_u3_1_1_014", "f1_91_05_02_m3_f3a_u3_1_1_020", "f1_91_05_02_m3_f3a_u3_1_2_003", "f1_91_05_02_m3_f3a_u3_1_2_004", "f1_91_05_02_m3_f3a_u3_1_2_005", "f1_91_05_02_m3_f3a_u3_1_2_006", "f1_91_05_02_m3_f3a_u3_1_2_007", "f1_91_05_02_m3_f3a_u3_1_2_008", "f1_91_05_02_m3_f3a_u3_1_2_009", "f1_91_05_02_m3_f3a_u3_1_2_010", "f1_91_05_02_m3_f3a_u3_1_2_011", "f1_91_05_02_m3_f3a_u3_1_2_012", "f1_91_05_02_m3_f3a_u3_1_3_003", "f1_91_05_02_m3_f3a_u3_1_3_004", "f1_91_05_02_m3_f3a_u3_1_3_005", "f1_91_05_02_m3_f3a_u3_1_3_006", "f1_91_05_02_m3_f3a_u3_1_3_007", "f1_91_05_02_m3_f3a_u3_1_3_008", "f1_91_05_02_m3_f3a_u3_1_3_009", "f1_91_05_02_m3_f3a_u3_1_3_010", "f1_91_05_02_m3_f3a_u3_1_3_011", "f1_91_05_02_m3_f3a_u3_1_3_012", "f1_91_05_02_m3_f3b_u3_1_1_001", "f1_91_05_02_m3_f3b_u3_1_1_004", "f1_91_05_02_m3_f3b_u3_1_1_005", "f1_91_05_02_m3_f3b_u3_1_1_006", "f1_91_05_02_m3_f3b_u3_1_1_007", "f1_91_05_02_m3_f3b_u3_1_1_008", "f1_91_05_02_m3_f3b_u3_1_1_009", "f1_91_05_02_m3_f3b_u3_1_1_010", "f1_91_05_02_m3_f3b_u3_1_1_011", "f1_91_05_02_m3_f3b_u3_1_1_012", "f1_91_05_02_m3_f3b_u3_1_1_013", "f1_91_05_02_m3_f3b_u3_1_1_014", "f1_91_05_02_m3_f3b_u3_1_1_015", "f1_91_05_02_m3_f3b_u3_1_1_017", "f1_91_05_02_m3_f3b_u3_1_2_003", "f1_91_05_02_m3_f3b_u3_1_2_004", "f1_91_05_02_m3_f3b_u3_1_2_005", "f1_91_05_02_m3_f3b_u3_1_2_006", "f1_91_05_02_m3_f3b_u3_1_2_007", "f1_91_05_02_m3_f3b_u3_1_2_008", "f1_91_05_02_m3_f3b_u3_1_2_009", "f1_91_05_02_m3_f3b_u3_1_2_010", "f1_91_05_02_m3_f3b_u3_1_2_011", "f1_91_05_02_m3_f3b_u3_1_2_013", "f1_91_05_02_m3_f3b_u3_1_2_018", "f1_91_05_02_m3_f3b_u3_1_3_003", "f1_91_05_02_m3_f3b_u3_1_3_004", "f1_91_05_02_m3_f3b_u3_1_3_005", "f1_91_05_02_m3_f3b_u3_1_3_006", "f1_91_05_02_m3_f3b_u3_1_3_007", "f1_91_05_02_m3_f3b_u3_1_3_009", "f1_91_05_02_m3_f3b_u3_1_3_010", "f1_91_05_02_m3_f3b_u3_1_3_016", "f1_91_05_02_m3_f3c_u4_1_1_003", "f1_91_05_02_m3_f3c_u4_1_1_004", "f1_91_05_02_m3_f3c_u4_1_1_005", "f1_91_05_02_m3_f3c_u4_1_1_006", "f1_91_05_02_m3_f3c_u4_1_1_007", "f1_91_05_02_m3_f3c_u4_1_1_008", "f1_91_05_02_m3_f3c_u4_1_1_009", "f1_91_05_02_m3_f3c_u4_1_1_010", "f1_91_05_02_m3_f3c_u4_1_1_011", "f1_91_05_02_m3_f3c_u4_1_1_012", "f1_91_05_02_m3_f3c_u4_1_1_013", "f1_91_05_02_m3_f3c_u4_1_2_004", "f1_91_05_02_m3_f3c_u4_1_2_005", "f1_91_05_02_m3_f3c_u4_1_2_006", "f1_91_05_02_m3_f3c_u4_1_2_007", "f1_91_05_02_m3_f3c_u4_1_2_008", "f1_91_05_02_m3_f3c_u4_1_2_009", "f1_91_05_02_m3_f3c_u4_1_2_010", "f1_91_05_02_m3_f3c_u4_1_2_011", "f1_91_05_02_m3_f3c_u4_1_2_012", "f1_91_05_02_m3_f3c_u4_1_2_014", "f1_91_05_02_m3_f3c_u4_1_2_019", "f1_91_05_02_m3_f3c_u4_1_3_003", "f1_91_05_02_m3_f3c_u4_1_3_004", "f1_91_05_02_m3_f3c_u4_1_3_005", "f1_91_05_02_m3_f3c_u4_1_3_006", "f1_91_05_02_m3_f3c_u4_1_3_007", "f1_91_05_02_m3_f3c_u4_1_3_008", "f1_91_05_02_m3_f3c_u4_1_3_010", "f1_91_05_02_m3_f3c_u4_1_3_011", "f1_91_05_02_m3_f3c_u4_1_3_012", "f1_91_05_02_m3_f3c_u4_1_3_015", "f1_91_05_02_m3_f3d_u3_1_1_004", "f1_91_05_02_m3_f3d_u3_1_1_005", "f1_91_05_02_m3_f3d_u3_1_1_006", "f1_91_05_02_m3_f3d_u3_1_1_007", "f1_91_05_02_m3_f3d_u3_1_1_008", "f1_91_05_02_m3_f3d_u3_1_1_009", "f1_91_05_02_m3_f3d_u3_1_1_010", "f1_91_05_02_m3_f3d_u3_1_1_011", "f1_91_05_02_m3_f3d_u3_1_1_013", "f1_91_05_02_m3_f3d_u3_1_1_014", "f1_91_05_02_m3_f3d_u3_1_1_015", "f1_91_05_02_m3_f3d_u3_1_1_016", "f1_91_05_02_m3_f3d_u3_1_1_017", "f1_91_05_02_m3_f3d_u3_1_2_003", "f1_91_05_02_m3_f3d_u3_1_2_004", "f1_91_05_02_m3_f3d_u3_1_2_006", "f1_91_05_02_m3_f3d_u3_1_2_007", "f1_91_05_02_m3_f3d_u3_1_2_008", "f1_91_05_02_m3_f3d_u3_1_2_009", "f1_91_05_02_m3_f3d_u3_1_2_010", "f1_91_05_02_m3_f3d_u3_1_2_011", "f1_91_05_02_m3_f3d_u3_1_2_012", "f1_91_05_02_m3_f3d_u3_1_2_013", "f1_91_05_02_m3_f3d_u3_1_3_002", "f1_91_05_02_m3_f3d_u3_1_3_003", "f1_91_05_02_m3_f3d_u3_1_3_004", "f1_91_05_02_m3_f3d_u3_1_3_005", "f1_91_05_02_m3_f3d_u3_1_3_006", "f1_91_05_02_m3_f3d_u3_1_3_009", "f1_91_05_02_m3_f3d_u3_1_3_010", "f1_91_05_02_m3_f3d_u3_1_3_011", "f1_91_05_02_m3_f3d_u3_1_3_012", "f1_91_05_02_m3_f3d_u3_1_3_014", "f1_91_05_02_m3_f3e_u3_1_1_004", "f1_91_05_02_m3_f3e_u3_1_1_006", "f1_91_05_02_m3_f3e_u3_1_1_007", "f1_91_05_02_m3_f3e_u3_1_1_008", "f1_91_05_02_m3_f3e_u3_1_1_009", "f1_91_05_02_m3_f3e_u3_1_1_010", "f1_91_05_02_m3_f3e_u3_1_1_011", "f1_91_05_02_m3_f3e_u3_1_1_012", "f1_91_05_02_m3_f3e_u3_1_1_013", "f1_91_05_02_m3_f3e_u3_1_2_002", "f1_91_05_02_m3_f3e_u3_1_2_004", "f1_91_05_02_m3_f3e_u3_1_2_005", "f1_91_05_02_m3_f3e_u3_1_2_006", "f1_91_05_02_m3_f3e_u3_1_2_007", "f1_91_05_02_m3_f3e_u3_1_2_008", "f1_91_05_02_m3_f3e_u3_1_2_009", "f1_91_05_02_m3_f3e_u3_1_2_010", "f1_91_05_02_m3_f3e_u3_1_2_011", "f1_91_05_02_m3_f3e_u3_1_2_012", "f1_91_05_02_m3_f3e_u3_1_3_002", "f1_91_05_02_m3_f3e_u3_1_3_003", "f1_91_05_02_m3_f3e_u3_1_3_004", "f1_91_05_02_m3_f3e_u3_1_3_006", "f1_91_05_02_m3_f3e_u3_1_3_007", "f1_91_05_02_m3_f3e_u3_1_3_008", "f1_91_05_02_m3_f3e_u3_1_3_009", "f1_91_05_02_m3_f3e_u3_1_3_010", "f1_91_05_02_m3_f3e_u3_1_3_011", "f1_91_05_02_m3_f3f_u3_1_1_003", "f1_91_05_02_m3_f3f_u3_1_1_004", "f1_91_05_02_m3_f3f_u3_1_1_005", "f1_91_05_02_m3_f3f_u3_1_1_006", "f1_91_05_02_m3_f3f_u3_1_1_007", "f1_91_05_02_m3_f3f_u3_1_1_008", "f1_91_05_02_m3_f3f_u3_1_1_009", "f1_91_05_02_m3_f3f_u3_1_1_010", "f1_91_05_02_m3_f3f_u3_1_2_003", "f1_91_05_02_m3_f3f_u3_1_2_004", "f1_91_05_02_m3_f3f_u3_1_2_006", "f1_91_05_02_m3_f3f_u3_1_2_007", "f1_91_05_02_m3_f3f_u3_1_2_008", "f1_91_05_02_m3_f3f_u3_1_2_012", "f1_91_05_02_m3_f3f_u3_1_2_020", "f1_91_05_02_m3_f3f_u3_1_3_001", "f1_91_05_02_m3_f3f_u3_1_3_002", "f1_91_05_02_m3_f3f_u3_1_3_007", "f1_91_05_02_m3_f3f_u3_1_3_010", "f1_91_05_02_m3_f3f_u3_1_3_011", "f1_91_05_02_m3_f3f_u3_1_3_018", "f1_91_05_02_m3_f3g_u4_1_1_003", "f1_91_05_02_m3_f3g_u4_1_1_004", "f1_91_05_02_m3_f3g_u4_1_1_005", "f1_91_05_02_m3_f3g_u4_1_1_006", "f1_91_05_02_m3_f3g_u4_1_1_008", "f1_91_05_02_m3_f3g_u4_1_1_009", "f1_91_05_02_m3_f3g_u4_1_1_020", "f1_91_05_02_m3_f3g_u4_1_2_002", "f1_91_05_02_m3_f3g_u4_1_2_003", "f1_91_05_02_m3_f3g_u4_1_2_004", "f1_91_05_02_m3_f3g_u4_1_2_005", "f1_91_05_02_m3_f3g_u4_1_2_006", "f1_91_05_02_m3_f3g_u4_1_2_008", "f1_91_05_02_m3_f3g_u4_1_2_013", "f1_91_05_02_m3_f3g_u4_1_3_001", "f1_91_05_02_m3_f3g_u4_1_3_002", "f1_91_05_02_m3_f3g_u4_1_3_003", "f1_91_05_02_m3_f3g_u4_1_3_006", "f1_91_05_02_m3_f3g_u4_1_3_013", "f1_91_05_02_m3_f3g_u4_1_3_014", "f1_91_05_02_m3_f3g_u4_1_3_019", "f1_91_05_02_m3_f3h_u3_1_1_003", "f1_91_05_02_m3_f3h_u3_1_1_004", "f1_91_05_02_m3_f3h_u3_1_1_005", "f1_91_05_02_m3_f3h_u3_1_1_006", "f1_91_05_02_m3_f3h_u3_1_1_007", "f1_91_05_02_m3_f3h_u3_1_1_008", "f1_91_05_02_m3_f3h_u3_1_1_009", "f1_91_05_02_m3_f3h_u3_1_1_010", "f1_91_05_02_m3_f3h_u3_1_1_011", "f1_91_05_02_m3_f3h_u3_1_1_012", "f1_91_05_02_m3_f3h_u3_1_2_004", "f1_91_05_02_m3_f3h_u3_1_2_005", "f1_91_05_02_m3_f3h_u3_1_2_006", "f1_91_05_02_m3_f3h_u3_1_2_007", "f1_91_05_02_m3_f3h_u3_1_2_008", "f1_91_05_02_m3_f3h_u3_1_2_009", "f1_91_05_02_m3_f3h_u3_1_2_010", "f1_91_05_02_m3_f3h_u3_1_2_011", "f1_91_05_02_m3_f3h_u3_1_2_012", "f1_91_05_02_m3_f3h_u3_1_2_014", "f1_91_05_02_m3_f3h_u3_1_3_003", "f1_91_05_02_m3_f3h_u3_1_3_004", "f1_91_05_02_m3_f3h_u3_1_3_005", "f1_91_05_02_m3_f3h_u3_1_3_006", "f1_91_05_02_m3_f3h_u3_1_3_007", "f1_91_05_02_m3_f3h_u3_1_3_008", "f1_91_05_02_m3_f3h_u3_1_3_009", "f1_91_05_02_m3_f3h_u3_1_3_010", "f1_91_05_02_m3_f3h_u3_1_3_019", "f1_91_05_02_m3_f3i_u4_1_1_001", "f1_91_05_02_m3_f3i_u4_1_1_002", "f1_91_05_02_m3_f3i_u4_1_1_004", "f1_91_05_02_m3_f3i_u4_1_1_006", "f1_91_05_02_m3_f3i_u4_1_1_007", "f1_91_05_02_m3_f3i_u4_1_1_008", "f1_91_05_02_m3_f3i_u4_1_1_009", "f1_91_05_02_m3_f3i_u4_1_1_010", "f1_91_05_02_m3_f3i_u4_1_1_011", "f1_91_05_02_m3_f3i_u4_1_1_012", "f1_91_05_02_m3_f3i_u4_1_2_001", "f1_91_05_02_m3_f3i_u4_1_2_003", "f1_91_05_02_m3_f3i_u4_1_2_004", "f1_91_05_02_m3_f3i_u4_1_2_005", "f1_91_05_02_m3_f3i_u4_1_2_006", "f1_91_05_02_m3_f3i_u4_1_2_007", "f1_91_05_02_m3_f3i_u4_1_2_008", "f1_91_05_02_m3_f3i_u4_1_2_009", "f1_91_05_02_m3_f3i_u4_1_2_012", "f1_91_05_02_m3_f3i_u4_1_2_013", "f1_91_05_02_m3_f3i_u4_1_2_015", "f1_91_05_02_m3_f3i_u4_1_2_020", "f1_91_05_02_m3_f3i_u4_1_3_004", "f1_91_05_02_m3_f3i_u4_1_3_005", "f1_91_05_02_m3_f3i_u4_1_3_006", "f1_91_05_02_m3_f3i_u4_1_3_007", "f1_91_05_02_m3_f3i_u4_1_3_008", "f1_91_05_02_m3_f3i_u4_1_3_009", "f1_91_05_02_m3_f3i_u4_1_3_020", "f1_91_05_02_m3_f3j_u3_1_1_002", "f1_91_05_02_m3_f3j_u3_1_1_003", "f1_91_05_02_m3_f3j_u3_1_1_004", "f1_91_05_02_m3_f3j_u3_1_1_005", "f1_91_05_02_m3_f3j_u3_1_1_007", "f1_91_05_02_m3_f3j_u3_1_1_013", "f1_91_05_02_m3_f3j_u3_1_2_002", "f1_91_05_02_m3_f3j_u3_1_2_003", "f1_91_05_02_m3_f3j_u3_1_2_004", "f1_91_05_02_m3_f3j_u3_1_2_005", "f1_91_05_02_m3_f3j_u3_1_2_006", "f1_91_05_02_m3_f3j_u3_1_2_007", "f1_91_05_02_m3_f3j_u3_1_2_008", "f1_91_05_02_m3_f3j_u3_1_2_009", "f1_91_05_02_m3_f3j_u3_1_2_010", "f1_91_05_02_m3_f3j_u3_1_3_003", "f1_91_05_02_m3_f3j_u3_1_3_007", "f1_91_05_02_m3_f3j_u3_1_3_009", "f1_91_05_02_m3_f3j_u3_1_3_010", "f1_91_05_02_m3_f3j_u3_1_3_018", "f1_91_05_02_m3_f3j_u3_1_3_020"];
const __F1_TYPES=__F1_IDS.map(id=>({id,name:__F1_NAMES[id],level:__F1_LEVEL[id],think:__F1_LEVEL[id],covers:[],gen:function(R){__F1_R=R;let x;for(let k=0;k<32;k++){__F1_RESETS.forEach(reset=>reset());try{x=__F1_F[id]();}catch(e){if(!/Cannot read properties of null/.test(String(e))||!/choices/.test(String(e)))throw e;x=null;}if(x&&typeof x==="object")break;}if(!x||typeof x!=="object")throw Error("empty source result: "+id);const c=Array.isArray(x.choices)&&x.choices.length?x.choices.map(String):undefined;let a=x.answer;if(c){const cm={"①":1,"②":2,"③":3,"④":4,"⑤":5};const str=String(a).trim();if(cm[str])a=cm[str];else if(/^\s*[1-5]\s*$/.test(str))a=Number(str);else if(!Number.isInteger(a)||a<1||a>5){const ix=c.findIndex(v=>v===str);if(ix>=0)a=ix+1;}}return {question:String(x.stem??x.question??""),choices:c,answer:a,solution:String(x.solution??""),figure:x.figure||undefined};}}));
const __F1_BYID=Object.fromEntries(__F1_TYPES.map(t=>[t.id,t]));
REGISTER({unit:"m3_quadfunc",types:__F1_TYPES,make:function(t,seed){const type=__F1_BYID[String(t)];if(!type)throw Error("unknown f1 type "+t);return type.gen(H.rng(seed>>>0));}});
})();

})(R,H);
})(REGISTER,H);

/* TASK_F9_ATTACH_BEGIN */
(()=>{const P="middle_code_bb415626d14b072620d2",A=window.TASK_CODE_PARTS&&window.TASK_CODE_PARTS[P];if(!A)throw Error('middle shared code not loaded: '+P);try{new Function('REGISTER',A.join(''))(REGISTER);}finally{delete window.TASK_CODE_PARTS[P];}})();
/* TASK_F9_ATTACH_END */
// ==BLOCK C2-start==
// dynamic class adapter
(function(REGISTER){
  const __source=(window.__FC2_HELPERS||Object.create(null))["e80de24801c756ff647018241c37e3cbc7e1732566a1f0cb53442ae5568430f6"];if(typeof __source!=="string")throw Error("shared helper missing");
  const __entries = {"fc2_1260":"return (function() {\n  const _l_res = (function() {\n  const k1 = randInt(2, 15), k2 = randInt(2, 6), k3 = randInt(2, 8), k4 = randInt(2, 5), k5 = randInt(1, 5);\n  const pool = [\n    { expr: `$y=\\\\dfrac{${k1}}{x^{2}}$`, ok: false, reason: '분모에 $x$가 있어 이차함수가 아니다.' },\n    { expr: `$y=x^{2}-(${k2}-x)$`, ok: true, reason: '$y=x^{2}+x-' + k2 + '$이므로 이차함수이다.' },\n    { expr: `$y=x(x+${k3})$`, ok: true, reason: '$y=x^{2}+' + k3 + 'x$이므로 이차함수이다.' },\n    { expr: `$y=${k4}(x-1)+${k5}$`, ok: false, reason: '일차함수이다.' },\n    { expr: `$y=x(x^{2}+${k5})$`, ok: false, reason: '삼차함수이다.' },\n    { expr: `$y=${k2}x^{2}-(${k2}x^{2}-x+1)$`, ok: false, reason: '$x^{2}$항이 소거되어 일차함수이다.' },\n    { expr: `$y=(x+${k4})^{2}-${k5}$`, ok: true, reason: '전개하면 $x^{2}$항이 살아있는 이차함수이다.' }\n  ];\n  const picked = shuffle(pool).slice(0, 5);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const listStr = picked.map((p, i) => `${marks[i]}. ${p.expr}`).join(' ');\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$에서 이차함수인 것의 개수를 구하시오.\\n$<$보기$>$ ${listStr}`;\n  const solution = `이차함수인 것은 ${okMarks ? okMarks + '으로' : '없으므로'} 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1261":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(2, 6), c = randInt(1, 7);\n  const x1 = randInt(1, 3), x2 = -randInt(1, 3);\n  const f = x => x * x + b * x - c;\n  const v1 = f(x1), v2 = f(x2), ans = v1 + v2;\n  const stem = `이차함수 $f(x)=x^{2}+${b}x-${c}$에 대하여 $f(${x1})+f(${x2})$의 값을 구하시오.`;\n  const solution = `$f(${x1})=${x1}^{2}+${b}\\\\times(${x1})-${c}=${v1}$, $f(${x2})=(${x2})^{2}+${b}\\\\times(${x2})-${c}=${v2}$이다.\\n따라서 $f(${x1})+f(${x2})=${v1}+(${v2})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1262":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), h = randInt(2, 6) * 2, d = randInt(2, 7);\n  const pool = [\n    { txt: `반지름의 길이가 $x\\\\,\\\\mathrm{cm}$인 원의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true, eq: `$y=\\\\pi x^{2}$` },\n    { txt: `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false, eq: `$y=4x$` },\n    { txt: `윗변의 길이가 $x\\\\,\\\\mathrm{cm}$, 아랫변의 길이가 $${a}x\\\\,\\\\mathrm{cm}$, 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: false, eq: `$y=${(1+a)*h/2}x$` },\n    { txt: `가로의 길이가 $x\\\\,\\\\mathrm{cm}$, 세로의 길이가 $(x+${d})\\\\,\\\\mathrm{cm}$인 직사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true, eq: `$y=x^{2}+${d}x$` },\n    { txt: `한 변의 길이가 $(x+${a})\\\\,\\\\mathrm{cm}$인 정사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true, eq: `$y=(x+${a})^{2}$` },\n    { txt: `밑변의 길이가 $${a}x\\\\,\\\\mathrm{cm}$, 높이가 $${h}\\\\,\\\\mathrm{cm}$인 삼각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: false, eq: `$y=${a*h/2}x$` }\n  ];\n  const picked = shuffle(pool).slice(0, 4);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const stem = `다음 $<$보기$>$에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const okStr = picked.map((p, i) => p.ok ? `${marks[i]}(${p.eq})` : null).filter(Boolean).join(', ');\n  const solution = `이차함수인 것은 ${okStr}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1263":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const b = randInt(2, 9);\n  const x = randInt(2, 4);\n  const ans = a * x * x + b;\n  const stem = `이차함수 $f(x)=${a}x^{2}+${b}$에 대하여 $f(${x})$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 1}$`, `$${ans + 2}$`, `$${-ans}$`]);\n  const solution = `$f(${x})=${a}\\\\times ${x}^{2}+${b}=${a * x * x}+${b}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1264":"return (function() {\n  const _l_res = (function() {\n  const area = randInt(20, 40), k = randInt(2, 5), spd = randInt(40, 80);\n  const pool = [\n    { txt: `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정육각형의 둘레의 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false },\n    { txt: `가로의 길이가 $x\\\\,\\\\mathrm{cm}$이고 넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$인 직사각형의 세로의 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false },\n    { txt: `두 대각선의 길이가 $x\\\\,\\\\mathrm{cm}$, $${k}x\\\\,\\\\mathrm{cm}$인 마름모의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `반지름의 길이가 $x\\\\,\\\\mathrm{cm}$인 원의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `자동차가 시속 $${spd}\\\\,\\\\mathrm{km}$로 $x$시간 동안 달린 거리 $y\\\\,\\\\mathrm{km}$`, ok: false },\n    { txt: `한 모서리의 길이가 $x\\\\,\\\\mathrm{cm}$인 정육면체의 겉넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true }\n  ];\n  const picked = shuffle(pool).slice(0, 5);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1265":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(2, 5), c = randInt(1, 6);\n  const x1 = -randInt(2, 4), x2 = randInt(1, 3);\n  const f = x => x * x + b * x + c;\n  const v1 = f(x1), v2 = f(x2), ans = v1 + v2;\n  const stem = `이차함수 $f(x)=x^{2}+${b}x+${c}$에 대하여 $f(${x1})+f(${x2})$의 값을 구하시오.`;\n  const solution = `$f(${x1})=(${x1})^{2}+${b}\\\\times(${x1})+${c}=${v1}$, $f(${x2})=${x2}^{2}+${b}\\\\times${x2}+${c}=${v2}$이다.\\n따라서 $f(${x1})+f(${x2})=${v1}+(${v2})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1266":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 5), c = randInt(1, 4);\n  const pool = [\n    { txt: `$y=\\\\dfrac{1}{${a}}x$`, ok: false },\n    { txt: `$y=\\\\dfrac{x}{${b}}+${c}$`, ok: false },\n    { txt: `$y=${b}-${a}x^{2}$`, ok: true },\n    { txt: `$y=${a}x^{2}-(x+${c})^{2}$`, ok: true },\n    { txt: `$y=\\\\dfrac{${c}}{x^{2}}+1$`, ok: false },\n    { txt: `$y=x^{2}(x-${b})-x^{3}$`, ok: true }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ', 'ㅂ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$ 중 이차함수인 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `정리하였을 때 $y=ax^{2}+bx+c\\\\,(a\\\\neq 0)$ 꼴인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1267":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 5), c = randInt(1, 5);\n  const x = -randInt(1, 3);\n  const ans = a * x * x + b * x - c;\n  const stem = `이차함수 $y=f(x)$에서 $y=${a}x^{2}+${b}x-${c}$일 때, $f(${x})$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`, `$${-ans}$`]);\n  const solution = `$f(${x})=${a}\\\\times(${x})^{2}+${b}\\\\times(${x})-${c}=${a*x*x}+(${b*x})-${c}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1268":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const stem = `다음 $<$보기$>$ 중 이차함수인 것을 모두 짝지은 것을 고르시오.\\n$<$보기$>$ ㄱ. $y=x^{2}-${k}$ ㄴ. $y=-${k}x+2$ ㄷ. $y=(x+${k})^{2}-x^{2}$ ㄹ. $y=(${k}x+1)^{2}-${k}x^{2}$ ㅁ. $y=\\\\dfrac{${k}}{x^{2}}$ ㅂ. $y=x(2x-1)+x$`;\n  const mc = makeChoices('ㄱ, ㄹ, ㅂ', ['ㄱ, ㄷ, ㄹ', 'ㄱ, ㄷ, ㅁ', 'ㄱ, ㄷ, ㅂ', 'ㄱ, ㄷ, ㄹ, ㅂ']);\n  const solution = `ㄱ은 이차함수이고, ㄴ은 일차함수이다.\\nㄷ은 정리하면 $y=${2*k}x+${k*k}$로 일차함수이며, ㄹ은 $x^{2}$항의 계수가 $${k*k-k}\\\\neq 0$인 이차함수, ㅁ은 분수식, ㅂ은 $y=2x^{2}$으로 이차함수이다.\\n따라서 이차함수인 것은 ㄱ, ㄹ, ㅂ이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1269":"return (function() {\n  const _l_res = (function() {\n  const a = -randInt(2, 4), b = randInt(1, 4), c = randInt(2, 7);\n  const x1 = randInt(1, 2), x2 = -randInt(1, 3);\n  const f = x => a * x * x - b * x + c;\n  const v1 = f(x1), v2 = f(x2), ans = v1 + v2;\n  const stem = `이차함수 $f(x)=${a}x^{2}-${b}x+${c}$에 대하여 $f(${x1})+f(${x2})$의 값을 구하시오.`;\n  const solution = `$f(${x1})=${v1}$, $f(${x2})=${v2}$이므로 $f(${x1})+f(${x2})=${v1}+(${v2})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1270":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(1, 5);\n  const a = randInt(3, 7);\n  const f1 = -1 + a - c;\n  const x2 = randInt(2, 4);\n  const ans = -x2 * x2 + a * x2 - c;\n  const stem = `이차함수 $y=f(x)$에서 $y=-x^{2}+ax-${c}$이고 $f(1)=${f1}$일 때, $f(${x2})$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 1}$`, `$${ans + 2}$`]);\n  const solution = `$f(1)=-1+a-${c}=${f1}$이므로 $a=${a}$이다.\\n따라서 $f(${x2})=-${x2}^{2}+${a}\\\\times${x2}-${c}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1271":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const c = randInt(1, 5);\n  const correct = `$y=(${k}+x)(${k}-x)$`;\n  const dist = [\n    `$y=${k}$`,\n    `$y=(x-${k})^{2}-x^{2}$`,\n    `$y=${k}x^{3}+x$`,\n    `$y=${c}x-1$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 이차함수인 것을 고르시오.`;\n  const solution = `$y=(${k}+x)(${k}-x)=-x^{2}+${k*k}$이므로 $x$에 대한 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1272":"return (function() {\n  const _l_res = (function() {\n  const a = -randInt(2, 4), b = randInt(2, 5);\n  const f = x => a * x * x + b * x;\n  const ans = f(-1) + f(1);\n  const stem = `이차함수 $f(x)=${a}x^{2}+${b}x$에 대하여 $f(-1)+f(1)$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 2}$`, `$${ans - 1}$`, `$${ans + 2}$`, `$${ans + 4}$`]);\n  const solution = `$f(-1)=${f(-1)}$, $f(1)=${f(1)}$이므로 $f(-1)+f(1)=${f(-1)}+(${f(1)})=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1273":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const stem = `다음 $<$보기$>$에서 이차함수인 것을 모두 고른 것을 고르시오.\\n$<$보기$>$ ㄱ. $y=-${k}x+2$ ㄴ. $y=-x^{2}+${k}x$ ㄷ. $y=-x^{3}+${k}x+1$ ㄹ. $y=x(x+${k})-2$`;\n  const mc = makeChoices('ㄴ, ㄹ', ['ㄱ, ㄴ', 'ㄴ, ㄷ', 'ㄷ, ㄹ', 'ㄱ, ㄴ, ㄹ']);\n  const solution = `ㄱ은 일차함수, ㄷ은 삼차함수이고, ㄴ과 ㄹ($y=x^{2}+${k}x-2$)은 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1274":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(2, 6), h = randInt(4, 8);\n  const correct = `밑변의 길이가 $${a}x$, 높이가 $${b}x$인 평행사변형의 넓이 $y$`;\n  const dist = [\n    `한 변의 길이가 $x$인 정사각형의 둘레의 길이 $y$`,\n    `가로의 길이가 $${a}x$, 세로의 길이가 $${b}x$인 직사각형의 둘레의 길이 $y$`,\n    `윗변의 길이가 $x$, 아랫변의 길이가 $${a}x$, 높이가 $${h}$인 사다리꼴의 넓이 $y$`,\n    `반지름의 길이가 $x$인 반원의 둘레의 길이 $y$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르시오.`;\n  const solution = `평행사변형의 넓이는 $y=${a}x\\\\times ${b}x=${a*b}x^{2}$이므로 $y$는 $x$에 대한 이차함수이다. (나머지는 모두 $x$에 대한 일차함수이다.)`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1275":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(2, 6), x = -1, fval = randInt(1, 5);\n  const a = fval - (1 + b);\n  const stem = `이차함수 $y=f(x)$에서 $f(x)=x^{2}-${b}x+a$이고 $f(-1)=${fval}$일 때, 상수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${a}$`, [`$${a - 4}$`, `$${a - 2}$`, `$${a + 2}$`, `$${a + 4}$`]);\n  const solution = `$f(-1)=(-1)^{2}-${b}\\\\times(-1)+a=${1+b}+a=${fval}$이므로 $a=${a}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1276":"return (function() {\n  const _l_res = (function() {\n  const d = randInt(2, 6), s = randInt(4, 12), t = randInt(2, 5);\n  const correct = `가로의 길이가 $x\\\\,\\\\mathrm{cm}$, 세로의 길이가 $(x+${d})\\\\,\\\\mathrm{cm}$인 직사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`;\n  const dist = [\n    `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\\\,\\\\mathrm{cm}$`,\n    `넓이가 $${s}\\\\,\\\\mathrm{cm}^{2}$인 직각삼각형의 밑변의 길이 $x\\\\,\\\\mathrm{cm}$, 높이 $y\\\\,\\\\mathrm{cm}$`,\n    `한 모서리의 길이가 $x\\\\,\\\\mathrm{cm}$인 정육면체의 부피 $y\\\\,\\\\mathrm{cm}^{3}$`,\n    `시속 $x\\\\,\\\\mathrm{km}$로 $${t}$시간 동안 달린 거리 $y\\\\,\\\\mathrm{km}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르시오.`;\n  const solution = `직사각형의 넓이는 $y=x(x+${d})=x^{2}+${d}x$이므로 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1277":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(3, 7), fval = randInt(3, 8);\n  const a = fval - (-1 + b);\n  const stem = `이차함수 $y=f(x)$에서 $f(x)=-x^{2}+${b}x+a$이고 $f(1)=${fval}$일 때, 상수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${a}$`, [`$${a - 3}$`, `$${a - 1}$`, `$${a + 1}$`, `$${a + 2}$`]);\n  const solution = `$f(1)=-1+${b}+a=${fval}$이므로 $a=${a}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1278":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 6), b = randInt(2, 5), c = randInt(2, 5);\n  const pool = [\n    { txt: `$y=\\\\dfrac{1}{x^{2}}$`, ok: false },\n    { txt: `$y=-${a}x^{2}+${b}$`, ok: true },\n    { txt: `$y=${b}(x-1)+${c}$`, ok: false },\n    { txt: `$y=${a}x^{3}-x(${a}x^{2}+${c}x)$`, ok: true },\n    { txt: `$y=(x+1)^{2}-x^{2}$`, ok: false },\n    { txt: `$y=x(x+${b})-${c}$`, ok: true }\n  ];\n  const picked = shuffle(pool).slice(0, 5);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$ 중 이차함수인 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1279":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), c = randInt(2, 7);\n  const f = x => a * x * x + x - c;\n  const ans = f(-2) + f(1);\n  const stem = `이차함수 $f(x)=${a}x^{2}+x-${c}$에서 $f(-2)+f(1)$의 값을 구하시오.`;\n  const solution = `$f(-2)=${f(-2)}$, $f(1)=${f(1)}$이므로 $f(-2)+f(1)=${f(-2)}+(${f(1)})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1280":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(1, 4);\n  const correct = `$y=(x+${a})(x-${b})$`;\n  const dist = [\n    `$y=${a}x+${b}$`,\n    `$y=${a+b}$`,\n    `$y=x^{2}-(x+${b})^{2}$`,\n    `$y=\\\\dfrac{1}{x}+${a}x^{2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 이차함수인 것을 고르시오.`;\n  const solution = `$y=(x+${a})(x-${b})=x^{2}+(${a-b})x-${a*b}$이므로 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1281":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 6), a = randInt(-3, 3) || 2;\n  const f2 = 2 * 4 + 2 * a + c;\n  const ans = 2 + a + c;\n  const stem = `$a$는 상수이다. 이차함수 $f(x)=2x^{2}+ax+${c}$에 대하여 $f(2)=${f2}$일 때, $f(1)$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);\n  const solution = `$f(2)=8+2a+${c}=${f2}$에서 $a=${a}$이다.\\n따라서 $f(1)=2+(${a})+${c}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1282":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 5), b = randInt(1, 5);\n  const pool = [\n    { txt: `$y=x-${a}$`, ok: false },\n    { txt: `$y=-${a}x+x^{2}$`, ok: true },\n    { txt: `$y=${b}x^{2}-1$`, ok: true },\n    { txt: `$y=(x+${a})^{2}-x^{2}$`, ok: false },\n    { txt: `$y=x^{2}+${b}$`, ok: true }\n  ];\n  const picked = shuffle(pool).slice(0, 4);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\\n` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1283":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6), h = randInt(3, 8);\n  const pool = [\n    { txt: `반지름의 길이가 $x$인 원의 넓이 $y$`, ok: true },\n    { txt: `가로, 세로의 길이가 $x$, $${k}x$인 직사각형의 넓이 $y$`, ok: true },\n    { txt: `밑변의 길이가 $x$, 높이가 $${h}$인 삼각형의 넓이 $y$`, ok: false },\n    { txt: `한 변의 길이가 $x$인 정사각형의 둘레의 길이 $y$`, ok: false }\n  ];\n  const picked = shuffle(pool).slice(0, 3);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음에서 $y$를 $x$에 대한 식으로 나타낼 때, $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\\n` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `이차함수인 것은 ${okMarks ? okMarks + '으로' : '없으므로'} 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1284":"return (function() {\n  const _l_res = (function() {\n  const b = randInt(2, 5), c = randInt(2, 7), x = -randInt(2, 3);\n  const ans = x * x - b * x + c;\n  const stem = `이차함수 $f(x)=x^{2}-${b}x+${c}$에 대하여 $f(${x})$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${-ans}$`, `$${ans - 4}$`, `$${ans + 4}$`, `$${x*x + b*x + c}$`]);\n  const solution = `$f(${x})=(${x})^{2}-${b}\\\\times(${x})+${c}=${x*x}+${-b*x}+${c}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1285":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(8, 15) * 100, spd = randInt(40, 80), h = randInt(3, 8), area = randInt(12, 30);\n  const pool = [\n    { txt: `$${p}$원짜리 과자 $x$봉지의 값 $y$원`, ok: false },\n    { txt: `시속 $${spd}\\\\,\\\\mathrm{km}$로 $x$시간 달린 거리 $y\\\\,\\\\mathrm{km}$`, ok: false },\n    { txt: `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `밑면인 원의 반지름의 길이가 $x\\\\,\\\\mathrm{cm}$이고, 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥의 부피 $y\\\\,\\\\mathrm{cm}^{3}$`, ok: true },\n    { txt: `넓이가 $${area}\\\\,\\\\mathrm{cm}^{2}$인 직사각형의 가로의 길이가 $x\\\\,\\\\mathrm{cm}$일 때 세로의 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$ 중에서 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1286":"return (function() {\n  const _l_res = (function() {\n  const h = randInt(4, 9), r = randInt(3, 7), pct = pick([10, 15, 20, 25]), t = randInt(2, 5);\n  const correct = `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`;\n  const dist = [\n    `밑변의 길이가 $x\\\\,\\\\mathrm{cm}$, 높이가 $${h}\\\\,\\\\mathrm{cm}$인 삼각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`,\n    `밑면인 원의 반지름의 길이가 $${r}\\\\,\\\\mathrm{cm}$, 높이가 $x\\\\,\\\\mathrm{cm}$인 원기둥의 부피 $y\\\\,\\\\mathrm{cm}^{3}$`,\n    `농도가 $${pct}\\\\%$인 설탕물 $x\\\\,\\\\mathrm{g}$에 들어 있는 설탕의 양 $y\\\\,\\\\mathrm{g}$`,\n    `시속 $x\\\\,\\\\mathrm{km}$로 $${t}$시간 동안 달린 거리 $y\\\\,\\\\mathrm{km}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것을 고르시오.`;\n  const solution = `정사각형의 넓이는 $y=x^{2}$이므로 $y$는 $x$에 대한 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1287":"return (function() {\n  const _l_res = (function() {\n  const spd = randInt(50, 80), per = randInt(20, 40), h = randInt(3, 7), save = randInt(10, 30) * 100;\n  const correct = `밑면의 반지름의 길이가 $x\\\\,\\\\mathrm{cm}$이고, 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥의 부피 $y\\\\,\\\\mathrm{cm}^{3}$`;\n  const dist = [\n    `자동차가 시속 $${spd}\\\\,\\\\mathrm{km}$의 속력으로 $x$시간 동안 달린 거리 $y\\\\,\\\\mathrm{km}$`,\n    `둘레의 길이가 $${per}\\\\,\\\\mathrm{cm}$, 세로의 길이가 $x\\\\,\\\\mathrm{cm}$인 직사각형의 가로의 길이 $y\\\\,\\\\mathrm{cm}$`,\n    `하루에 $${save}$원씩 저금할 때, $x$일 후에 모인 금액 $y$원`,\n    `윗변의 길이가 $x\\\\,\\\\mathrm{cm}$, 아랫변의 길이가 $2x\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 사다리꼴의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중에서 $y$가 $x$의 이차함수인 것을 고르시오.`;\n  const solution = `원기둥의 부피는 $y=${h}\\\\pi x^{2}$이므로 $x$에 대한 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1288":"return (function() {\n  const _l_res = (function() {\n  const a = -randInt(2, 4), c = randInt(2, 7);\n  const f = x => a * x * x + x - c;\n  const ans = f(-1) + f(2);\n  const stem = `이차함수 $f(x)=${a}x^{2}+x-${c}$에 대하여 $f(-1)+f(2)$의 값을 구하시오.`;\n  const solution = `$f(-1)=${f(-1)}$, $f(2)=${f(2)}$이므로 $f(-1)+f(2)=${f(-1)}+(${f(2)})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1289":"return (function() {\n  const _l_res = (function() {\n  const d1 = randInt(2, 6), h = randInt(4, 8), distKm = randInt(80, 150);\n  const correct = `$x$시간 동안 $${distKm}\\\\,\\\\mathrm{km}$를 달린 자동차의 속력 시속 $y\\\\,\\\\mathrm{km}$`;\n  const dist = [\n    `밑변의 길이가 $x\\\\,\\\\mathrm{cm}$, 높이가 $(x+${d1})\\\\,\\\\mathrm{cm}$인 평행사변형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`,\n    `반지름의 길이가 $(x+1)\\\\,\\\\mathrm{cm}$인 구의 겉넓이 $y\\\\,\\\\mathrm{cm}^{2}$`,\n    `밑면의 반지름의 길이가 $x\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥의 부피 $y\\\\,\\\\mathrm{cm}^{3}$`,\n    `윗변의 길이가 $${d1}\\\\,\\\\mathrm{cm}$, 아랫변의 길이가 $(x+${h})\\\\,\\\\mathrm{cm}$, 높이가 $x\\\\,\\\\mathrm{cm}$인 사다리꼴의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 $y$가 $x$에 대한 이차함수가 아닌 것을 고르시오.`;\n  const solution = `속력은 $y=\\\\dfrac{${distKm}}{x}$이므로 반비례 관계이며 이차함수가 아니다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1290":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 5), a = randInt(2, 6);\n  const f_m1 = -3 + a + c;\n  const b = -12 - 2 * a + c;\n  const ans = a + b;\n  const stem = `이차함수 $f(x)=-3x^{2}-ax+${c}$에서 $f(-1)=${f_m1}$, $f(2)=b$일 때, 상수 $a$, $b$에 대하여 $a+b$의 값을 구하시오.`;\n  const solution = `$f(-1)=-3+a+${c}=${f_m1}$에서 $a=${a}$이다.\\n$b=f(2)=-12-2\\\\times${a}+${c}=${b}$이므로 $a+b=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1291":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const correct = `$y=-x(x+${k})$`;\n  const dist = [\n    `$y=\\\\dfrac{1}{x^{2}}+${k}$`,\n    `$y=(x+1)^{2}-x^{2}$`,\n    `$y=x^{3}-(x-1)^{2}$`,\n    `$y=\\\\dfrac{${k}}{x}-5$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 이차함수인 것을 고르시오.`;\n  const solution = `$y=-x(x+${k})=-x^{2}-${k}x$이므로 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1292":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-4, -3, -2, 2, 3]), bCoef = randInt(3, 8), c = randInt(1, 5);\n  const f2 = 4 * a + 2 * bCoef + c;\n  const b = a - bCoef + c;\n  const ans = a - b;\n  const stem = `상수 $a$에 대하여 이차함수 $f(x)=ax^{2}+${bCoef}x+${c}$에서 $f(2)=${f2}$, $f(-1)=b$일 때, $a-b$의 값을 구하시오.`;\n  const solution = `$f(2)=4a+${2*bCoef}+${c}=${f2}$에서 $a=${a}$이다.\\n$b=f(-1)=${a}-${bCoef}+${c}=${b}$이므로 $a-b=${a}-(${b})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1293":"return (function() {\n  const _l_res = (function() {\n  const spd = randInt(50, 90), h = randInt(8, 20), p = randInt(5, 9) * 100, cntP = randInt(6, 15);\n  const pool = [\n    { txt: `윗변의 길이가 $4\\\\,\\\\mathrm{cm}$, 아랫변의 길이가 $2x\\\\,\\\\mathrm{cm}$이고, 높이가 $x\\\\,\\\\mathrm{cm}$인 사다리꼴의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `분속 $${spd}\\\\,\\\\mathrm{m}$로 $x$분 동안 달린 거리 $y\\\\,\\\\mathrm{m}$`, ok: false },\n    { txt: `반지름의 길이가 $x\\\\,\\\\mathrm{cm}$이고 높이가 $${h}\\\\,\\\\mathrm{cm}$인 원기둥의 부피 $y\\\\,\\\\mathrm{cm}^{3}$`, ok: true },\n    { txt: `한 개에 $${p}$원인 빵 $x$개를 사고 $10000$원을 냈을 때의 거스름돈 $y$원`, ok: false },\n    { txt: `연필 $${cntP}$자루의 가격이 $x$원일 때, 연필 한 자루의 가격 $y$원`, ok: false }\n  ];\n  const marks = ['㉠', '㉡', '㉢', '㉣', '㉤'];\n  const cnt = pool.filter(p => p.ok).length;\n  const mc = makeChoices(`$${cnt}$`, ['$1$', '$3$', '$4$', '$5$']);\n  const stem = `다음 중 $y$가 $x$에 대한 이차함수인 것의 개수를 고르시오.\\n` + pool.map((p, i) => `${marks[i]} ${p.txt}`).join(' ');\n  const solution = `㉠ $y=x^{2}+2x$, ㉢ $y=${h}\\\\pi x^{2}$으로 이차함수인 것은 ㉠, ㉢의 $2$개이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1294":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 6);\n  const correct = `$y=-x(x-${k})+4$`;\n  const dist = [\n    `$y=${k}x-3$`,\n    `$y=\\\\dfrac{${k}}{x^{2}}$`,\n    `$y=${k}x(x+1)-${k}x^{2}$`,\n    `$y=x^{2}(${k}-x)$`\n  ];\n  const mc = makeChoices(correct, dist);\n  const stem = `다음 중 $y$가 $x$의 이차함수인 것을 고르시오.`;\n  const solution = `$y=-x(x-${k})+4=-x^{2}+${k}x+4$이므로 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1295":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(2, 4), b = randInt(2, 6), c = randInt(1, 5), x = randInt(2, 3);\n  const ans = a * x * x - b * x + c;\n  const stem = `이차함수 $f(x)=${a}x^{2}-${b}x+${c}$에 대하여 $f(${x})$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${-ans}$`, `$${ans - 4}$`, `$${ans + 4}$`, `$${a*x*x + b*x + c}$`]);\n  const solution = `$f(${x})=${a}\\\\times${x}^{2}-${b}\\\\times${x}+${c}=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1296":"return (function() {\n  const _l_res = (function() {\n  const k = randInt(2, 5);\n  const stem = `다음 $<$보기$>$ 중 $y$가 $x$의 이차함수인 것을 모두 고른 것을 고르시오.\\n$<$보기$>$ ㄱ. $y=${k}x-x^{2}$ ㄴ. $y=\\\\dfrac{${k}}{x}-1$ ㄷ. $y=(x+${k})(x-4)$ ㄹ. $y=x^{3}+x^{2}-2$`;\n  const mc = makeChoices('ㄱ, ㄷ', ['ㄱ, ㄴ', 'ㄱ, ㄹ', 'ㄴ, ㄷ', 'ㄷ, ㄹ']);\n  const solution = `ㄱ과 ㄷ($y=x^{2}+(${k-4})x-${4*k}$)이 $x$에 대한 이차함수이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1297":"return (function() {\n  const _l_res = (function() {\n  const p = randInt(2, 4);                                           \n  const bCoef = 3 * p - 1;\n  const cVal = randInt(2, 6);\n  const rhs = cVal - p;                                                          \n  const stem = `이차함수 $f(x)=3x^{2}-${bCoef}x-${cVal}$에서 $f(a)=${-rhs}$일 때, 정수 $a$의 값을 고르시오.`;\n  const mc = makeChoices(`$${p}$`, [`$-1$`, `$0$`, `$${p-1}$`, `$${p+1}$`]);\n  const solution = `$3a^{2}-${bCoef}a-${cVal}=${-rhs}$에서 $3a^{2}-${bCoef}a-${p}=0$, $(3a+1)(a-${p})=0$이다.\\n$a$는 정수이므로 $a=${p}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1298":"return (function() {\n  const _l_res = (function() {\n  const d1 = randInt(2, 4), d2 = randInt(3, 6), h = randInt(5, 10), t = randInt(2, 5);\n  const pool = [\n    { txt: `한 변의 길이가 $x\\\\,\\\\mathrm{cm}$인 정사각형의 둘레의 길이 $y\\\\,\\\\mathrm{cm}$`, ok: false },\n    { txt: `가로의 길이가 $(x+${d1})\\\\,\\\\mathrm{cm}$, 세로의 길이가 $(x+${d2})\\\\,\\\\mathrm{cm}$인 직사각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `밑변의 길이가 $${h}\\\\,\\\\mathrm{cm}$, 높이가 $x\\\\,\\\\mathrm{cm}$인 삼각형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: false },\n    { txt: `반지름의 길이가 $x\\\\,\\\\mathrm{cm}$인 원의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `자동차가 시속 $x\\\\,\\\\mathrm{km}$로 $${t}$시간 동안 달린 거리 $y\\\\,\\\\mathrm{km}$`, ok: false }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$ 중에서 $y$가 $x$의 이차함수인 것은 모두 몇 개인지 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1299":"return (function() {\n  const _l_res = (function() {\n  const bCoef = randInt(3, 6), a = randInt(2, 5);\n  const f1 = -1 + bCoef + a;\n  const b = -4 - 2 * bCoef + a;\n  const ans = a - b;\n  const stem = `상수 $a$에 대하여 이차함수 $f(x)=-x^{2}+${bCoef}x+a$에서 $f(1)=${f1}$, $f(-2)=b$일 때, $a-b$의 값을 고르시오.`;\n  const mc = makeChoices(`$${ans}$`, [`$${ans - 4}$`, `$${ans - 2}$`, `$${ans + 2}$`, `$${ans + 4}$`]);\n  const solution = `$f(1)=-1+${bCoef}+a=${f1}$에서 $a=${a}$이다.\\n$b=f(-2)=-4-${2*bCoef}+${a}=${b}$이므로 $a-b=${ans}$이다.`;\n  return { stem, choices: mc.choices, answer: mc.answer, solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1300":"return (function() {\n  const _l_res = (function() {\n  const a = -randInt(2, 4), c = randInt(3, 9);\n  const f = x => a * x * x + x + c;\n  const ans = f(2) - f(-3);\n  const stem = `이차함수 $f(x)=${a}x^{2}+x+${c}$에서 $f(2)-f(-3)$의 값을 구하시오.`;\n  const solution = `$f(2)=${f(2)}$, $f(-3)=${f(-3)}$이므로 $f(2)-f(-3)=${f(2)}-(${f(-3)})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1301":"return (function() {\n  const _l_res = (function() {\n  const d1 = randInt(1, 3), d2 = randInt(4, 6), distKm = randInt(10, 20), stu = randInt(15, 30);\n  const pool = [\n    { txt: `한 모서리의 길이가 $x\\\\,\\\\mathrm{cm}$인 정육면체의 겉넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `밑변의 길이가 $(x+${d1})\\\\,\\\\mathrm{cm}$, 높이가 $(x+${d2})\\\\,\\\\mathrm{cm}$인 평행사변형의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: true },\n    { txt: `윗변의 길이가 $(x+1)\\\\,\\\\mathrm{cm}$, 아랫변의 길이가 $(x+3)\\\\,\\\\mathrm{cm}$, 높이가 $4\\\\,\\\\mathrm{cm}$인 사다리꼴의 넓이 $y\\\\,\\\\mathrm{cm}^{2}$`, ok: false },\n    { txt: `자전거를 타고 $${distKm}\\\\,\\\\mathrm{km}$인 거리를 매분 $x\\\\,\\\\mathrm{km}$씩 갈 때 걸리는 시간 $y$분`, ok: false },\n    { txt: `학생 $${stu}$명에게 각각 사탕을 $x$개씩 나누어 줄 때 사탕의 총 개수 $y$개`, ok: false }\n  ];\n  const picked = shuffle(pool);\n  const marks = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];\n  const cnt = picked.filter(p => p.ok).length;\n  const okMarks = picked.map((p, i) => p.ok ? marks[i] : null).filter(Boolean).join(', ');\n  const stem = `다음 $<$보기$>$ 중 $y$가 $x$에 대한 이차함수인 것의 개수를 구하시오.\\n$<$보기$>$ ` + picked.map((p, i) => `${marks[i]}. ${p.txt}`).join(' ');\n  const solution = `이차함수인 것은 ${okMarks}로 모두 $${cnt}$개이다.`;\n  return { stem, choices: [], answer: String(cnt), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1302":"return (function() {\n  const _l_res = (function() {\n  const c = randInt(2, 6);\n  const f = x => -0.25 * x * x - x + c;\n  const ans = f(-4) - f(2);\n  const stem = `이차함수 $f(x)=-\\\\dfrac{1}{4}x^{2}-x+${c}$에 대하여 $f(-4)-f(2)$의 값을 구하시오.`;\n  const solution = `$f(-4)=-${4}+4+${c}=${c}$, $f(2)=-1-2+${c}=${c-3}$이므로 $f(-4)-f(2)=${c}-(${c-3})=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1303":"return (function() {\n  const _l_res = (function() {\n  const a = randInt(1, 5), b = randInt(2, 8);\n  const f_m1 = 1 - a + b;\n  const f_m2 = 4 - 2 * a + b;\n  const ans = 4 + 2 * a + b;\n  const stem = `이차함수 $f(x)=x^{2}+ax+b$에서 $f(-1)=${f_m1}$, $f(-2)=${f_m2}$일 때, $f(2)$의 값을 구하시오.`;\n  const solution = `$1-a+b=${f_m1}$, $4-2a+b=${f_m2}$를 연립하면 $a=${a}$, $b=${b}$이다.\\n따라서 $f(2)=4+2\\\\times${a}+${b}=${ans}$이다.`;\n  return { stem, choices: [], answer: String(ans), solution, figure: null };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1304":"return (function() {\n  function shuffle(items) {\n    const result = items.slice();\n    for (let i = result.length - 1; i > 0; i--) {\n      const j = Math.floor(Math.random() * (i + 1));\n      [result[i], result[j]] = [result[j], result[i]];\n    }\n    return result;\n  }\n\n  const integers = shuffle([2, 3, 4, 5, 6]).slice(0, 3).map(n => {\n    const a = Math.random() < 0.5 ? -n : n;\n    return { expr: `$y=${a}x^{2}$`, abs: n };\n  });\n\n  const fractions = shuffle([\n    { numerator: 1, denominator: 2 },\n    { numerator: 1, denominator: 3 },\n    { numerator: 2, denominator: 3 },\n    { numerator: 1, denominator: 4 },\n    { numerator: 3, denominator: 4 }\n  ]).slice(0, 2).map(({ numerator, denominator }) => {\n    const sign = Math.random() < 0.5 ? \"-\" : \"\";\n    return {\n      expr: `$y=${sign}\\\\dfrac{${numerator}}{${denominator}}x^{2}$`,\n      abs: numerator / denominator\n    };\n  });\n\n  const candidates = shuffle([...integers, ...fractions]);\n  const bestIndex = candidates.reduce(\n    (best, candidate, i) =>\n      candidate.abs > candidates[best].abs ? i : best,\n    0\n  );\n\n  return {\n    stem: \"다음 이차함수의 그래프 중 폭이 가장 좁은 것을 고르시오.\",\n    choices: candidates.map(candidate => candidate.expr),\n    answer: [\"①\", \"②\", \"③\", \"④\", \"⑤\"][bestIndex],\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$가 클수록 그래프의 폭이 좁아진다. 보기 중 $|a|$가 가장 큰 것은 $${candidates[bestIndex].abs}$이므로 정답은 ${candidates[bestIndex].expr}이다.`\n  };\n})();","fc2_1305":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);\n  const ans = -a;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1306":"return (function(){\n  const pick = values => values[Math.floor(Math.random() * values.length)];\n  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const isX = Math.random() < 0.5;\n\n  const expr = (A, P, Q) => {\n    const square = P > 0 ? `(x-${P})^{2}` : `(x+${-P})^{2}`;\n    const constant = Q > 0 ? `+${Q}` : `${Q}`;\n    return `$y=${A}${square}${constant}$`;\n  };\n\n  const A = isX ? -a : a;\n  const P = isX ? p : -p;\n  const Q = isX ? -q : q;\n  const correct = expr(A, P, Q);\n  const choices = [\n    correct,\n    expr(-A, P, Q),\n    expr(A, -P, Q),\n    expr(A, P, -Q),\n    expr(-A, -P, -Q)\n  ];\n\n  for (let i = choices.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [choices[i], choices[j]] = [choices[j], choices[i]];\n  }\n\n  const axis = isX ? '$x$축' : '$y$축';\n  return {\n    stem: `이차함수 ${expr(a, p, q)}의 그래프와 ${axis}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer: ['①', '②', '③', '④', '⑤'][choices.indexOf(correct)],\n    solution: `${axis}에 대하여 대칭이동하면 ${isX ? '$y$의 부호를 바꾸므로' : '$x$ 대신 $-x$를 대입하므로'} 식은 ${correct}이다.`\n  };\n})();","fc2_1307":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1308":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1309":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1310":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1311":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1312":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1313":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1314":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1315":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = true;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1316":"return (function() {\n  const pick = values => values[Math.floor(Math.random() * values.length)];\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const reflectX = Math.random() < 0.5;\n\n  const expr = (A, P, Q) =>\n    `$y=${A}${P > 0 ? `(x-${P})^{2}` : `(x+${-P})^{2}`}${Q > 0 ? `+${Q}` : Q}$`;\n\n  const correct = reflectX ? [-a, p, -q] : [a, -p, q];\n  const options = [\n    correct,\n    [a, p, q],\n    [-a, -p, -q],\n    [a, p, -q],\n    [-a, p, q]\n  ].map(([A, P, Q]) => expr(A, P, Q));\n\n  const correctExpr = options[0];\n  for (let i = options.length - 1; i > 0; i--) {\n    const j = Math.floor(Math.random() * (i + 1));\n    [options[i], options[j]] = [options[j], options[i]];\n  }\n\n  const axis = reflectX ? '$x$축' : '$y$축';\n  return {\n    stem: `이차함수 ${expr(a, p, q)}의 그래프와 ${axis}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices: options,\n    answer: ['①', '②', '③', '④', '⑤'][options.indexOf(correctExpr)],\n    solution: `${axis}에 대하여 대칭이동하면 ${reflectX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${correctExpr}이다.`\n  };\n})();","fc2_1317":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1318":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1319":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1320":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1321":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1322":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1323":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1324":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1325":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1326":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1327":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);\n  const ans = -a;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1328":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1329":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1330":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1331":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1332":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1333":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1334":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1335":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1337":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1338":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1339":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1340":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1341":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1342":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1343":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1344":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1345":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1346":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1347":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1348":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1349":"return (function() {\n  function shuffle(array) {\n    for (let i = array.length - 1; i > 0; i--) {\n      const j = Math.floor(Math.random() * (i + 1));\n      [array[i], array[j]] = [array[j], array[i]];\n    }\n    return array;\n  }\n\n  const integers = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fractions = shuffle([\n    { tex: \"\\\\dfrac{1}{2}\", abs: 1 / 2 },\n    { tex: \"-\\\\dfrac{1}{3}\", abs: 1 / 3 },\n    { tex: \"\\\\dfrac{2}{3}\", abs: 2 / 3 },\n    { tex: \"-\\\\dfrac{1}{4}\", abs: 1 / 4 },\n    { tex: \"\\\\dfrac{3}{4}\", abs: 3 / 4 }\n  ]).slice(0, 2);\n\n  const candidates = [\n    ...integers.map(n => ({ expr: `$y=${n}x^{2}$`, abs: Math.abs(n) })),\n    ...fractions.map(f => ({ expr: `$y=${f.tex}x^{2}$`, abs: f.abs }))\n  ];\n\n  const best = candidates.reduce((a, b) => b.abs < a.abs ? b : a);\n  const choices = shuffle(candidates.map(c => c.expr));\n  const answer = [\"①\", \"②\", \"③\", \"④\", \"⑤\"][choices.indexOf(best.expr)];\n\n  return {\n    stem: \"다음 이차함수의 그래프 중 폭이 가장 넓은 것을 고르시오.\",\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$가 작을수록 그래프의 폭이 넓어진다. 따라서 정답은 ${best.expr}이다.`\n  };\n})();","fc2_1350":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1351":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1352":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1353":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1354":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1357":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1358":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1359":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1360":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = true;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1362":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1363":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1364":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1365":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1366":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1367":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1368":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1369":"return (function() {\n  function shuffle(items) {\n    for (let i = items.length - 1; i > 0; i--) {\n      const j = Math.floor(Math.random() * (i + 1));\n      [items[i], items[j]] = [items[j], items[i]];\n    }\n    return items;\n  }\n\n  const integers = shuffle([2, 3, 4, 5, 6]).slice(0, 3);\n  const fractions = shuffle([\n    { n: 1, d: 2 }, { n: 1, d: 3 }, { n: 2, d: 3 },\n    { n: 1, d: 4 }, { n: 3, d: 4 }\n  ]).slice(0, 2);\n\n  const candidates = [\n    ...integers.map(n => {\n      const sign = Math.random() < 0.5 ? '-' : '';\n      return { abs: n, expr: `$y=${sign}${n}x^{2}$` };\n    }),\n    ...fractions.map(({ n, d }) => {\n      const sign = Math.random() < 0.5 ? '-' : '';\n      return { abs: n / d, expr: `$y=${sign}\\\\dfrac{${n}}{${d}}x^{2}$` };\n    })\n  ];\n\n  shuffle(candidates);\n  const bestIndex = candidates.reduce(\n    (best, candidate, index) =>\n      candidate.abs > candidates[best].abs ? index : best,\n    0\n  );\n\n  return {\n    stem: '다음 이차함수의 그래프 중 폭이 가장 좁은 것을 고르시오.',\n    choices: candidates.map(candidate => candidate.expr),\n    answer: ['①', '②', '③', '④', '⑤'][bestIndex],\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 클수록 그래프의 폭이 좁아진다. 주어진 계수 중 $|a|$가 가장 큰 것은 ${candidates[bestIndex].expr}이므로 이 그래프의 폭이 가장 좁다.`\n  };\n})();","fc2_1370":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1371":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1372":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1373":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1374":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1375":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1376":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1377":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1378":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1379":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1380":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = false;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1381":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1382":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1383":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1384":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1385":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1386":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1387":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1389":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1390":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1391":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1392":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1393":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1394":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1395":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1396":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1397":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1398":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1399":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1401":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1402":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1403":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = false;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1405":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1407":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1408":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1409":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1410":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1411":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1412":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1413":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1414":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1415":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1416":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1417":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1418":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1419":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1420":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1421":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1423":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);\n  const ans = -a;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1424":"return (function() {\n  const fractions = [\n    { value: 1 / 2, latex: '\\\\dfrac{1}{2}' },\n    { value: -1 / 3, latex: '-\\\\dfrac{1}{3}' },\n    { value: 2 / 3, latex: '\\\\dfrac{2}{3}' },\n    { value: -1 / 4, latex: '-\\\\dfrac{1}{4}' },\n    { value: 3 / 4, latex: '\\\\dfrac{3}{4}' }\n  ];\n  const integers = [-5, -4, -3, -2, 2, 3, 4, 5]\n    .map(value => ({ value, latex: String(value) }));\n\n  function shuffle(items) {\n    for (let i = items.length - 1; i > 0; i--) {\n      const j = Math.floor(Math.random() * (i + 1));\n      [items[i], items[j]] = [items[j], items[i]];\n    }\n    return items;\n  }\n\n  const candidates = shuffle([\n    ...shuffle(fractions).slice(0, 2),\n    ...shuffle(integers).slice(0, 3)\n  ]);\n  let bestIndex = 0;\n  for (let i = 1; i < candidates.length; i++) {\n    if (Math.abs(candidates[i].value) < Math.abs(candidates[bestIndex].value)) {\n      bestIndex = i;\n    }\n  }\n\n  return {\n    stem: '다음 이차함수의 그래프 중 폭이 가장 넓은 것을 고르시오.',\n    choices: candidates.map(item => `$y=${item.latex}x^{2}$`),\n    answer: ['①', '②', '③', '④', '⑤'][bestIndex],\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$가 작을수록 그래프의 폭이 넓어진다. 가장 작은 $|a|$를 가진 함수는 $y=${candidates[bestIndex].latex}x^{2}$이다.`\n  };\n})();","fc2_1426":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1427":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1429":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1430":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1431":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1432":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1433":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = true;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1434":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1435":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1436":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1437":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1438":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1439":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1440":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1441":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1442":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);\n  const ans = -a;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1443":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1444":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1445":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1446":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1448":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1449":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1451":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1452":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1453":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1455":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1456":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1457":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1458":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1459":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1460":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1461":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1463":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1464":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-5, -4, -3, -2, 2, 3, 4, 5]);\n  const ans = -a;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프와 $x$축에 대하여 대칭인 그래프의 식이 $y=ax^{2}$일 때, 상수 $a$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$x$축에 대칭인 그래프는 $a$의 부호가 반대이므로 $a=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1465":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1466":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = false;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1467":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1469":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1470":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1471":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1472":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1473":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1474":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1475":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1476":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1478":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1479":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1480":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1481":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1483":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1484":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1485":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1486":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1487":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1488":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1489":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1490":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1491":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1492":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1494":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1495":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1496":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1497":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1498":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1499":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1500":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1501":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1502":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1503":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1504":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1505":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1506":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1507":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1508":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1509":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1510":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1511":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1513":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1515":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1516":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = true;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1517":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1518":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1519":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1520":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1522":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1523":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1524":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 구하시오.`,\n    choices: [],\n    answer: String(y0),\n    solution: `$x=${x0}$을 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1525":"return (function() {\n  const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));\n  const nonzero = (min, max) => {\n    let n;\n    do { n = rand(min, max); } while (n === 0);\n    return n;\n  };\n  const a = nonzero(-6, 6);\n  const p = nonzero(-3, 3);\n  const q = nonzero(-4, 4);\n  const isX = Math.random() < 0.5;\n\n  const expr = (A, P, Q) =>\n    `$y=${A}(x${P > 0 ? `-${P}` : `+${-P}`})^{2}${Q > 0 ? `+${Q}` : Q}$`;\n\n  const correct = isX ? [-a, p, -q] : [a, -p, q];\n  const options = [\n    correct,\n    [a, p, q],\n    [-a, p, q],\n    [a, p, -q],\n    isX ? [a, -p, q] : [-a, -p, q]\n  ];\n\n  for (let i = options.length - 1; i > 0; i--) {\n    const j = rand(0, i);\n    [options[i], options[j]] = [options[j], options[i]];\n  }\n\n  const index = options.indexOf(correct);\n  const result = expr(...correct);\n  const target = isX ? '$x$축' : '$y$축';\n\n  return {\n    stem: `이차함수 ${expr(a, p, q)}의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices: options.map(values => expr(...values)),\n    answer: ['①', '②', '③', '④', '⑤'][index],\n    solution: isX\n      ? `$x$축에 대하여 대칭이동하면 $y$ 대신 $-y$를 대입한다. 따라서 식은 ${result}이다.`\n      : `$y$축에 대하여 대칭이동하면 $x$ 대신 $-x$를 대입한다. 따라서 식은 ${result}이다.`\n  };\n})();","fc2_1527":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 0, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${aStr}${pStr}${qStr}$`;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const d1 = `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}${pStr}${qStr}$`;\n  const d2 = `$y=${aStr}${p === 0 ? '(x-1)^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${aStr}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d4 = `$y=${aStr}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p >= 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `다음 그림은 이차함수의 그래프이다. 이 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이고 ${a > 0 ? '아래로' : '위로'} 볼록하며 $a=${a}$이므로 식은 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1528":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1529":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1531":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1533":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1534":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = false;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1535":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1537":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1538":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1539":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1540":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1541":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1542":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1543":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1544":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1545":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = randInt(-2, 2);\n  const q = randInt(-4, 4);\n  const x0 = p + pick([-2, -1, 1, 2]);\n  const y0 = a * (x0 - p) * (x0 - p) + q;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansExpr = `$${y0}$`;\n  const { choices, answer } = makeChoices(ansExpr, [`$${y0 + 2}$`, `$${y0 - 2}$`, `$${y0 + 4}$`, `$${-y0}$`]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 점 $(${x0}, k)$를 지날 때, 상수 $k$의 값을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x=${x0}$, $y=k$를 대입하면 $k=${a}\\\\times(${x0 - p})^{2}+(${q})=${y0}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1546":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1547":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1549":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1550":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1552":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1553":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const yInt = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프가 $y$축과 만나는 점의 $y$좌표를 구하시오.`,\n    choices: [],\n    answer: String(yInt),\n    solution: `$x=0$을 대입하면 $y=${a}\\\\times(${-p})^{2}+(${q})=${yInt}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1555":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1556":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1557":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1558":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1559":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -3, -2, 2, 3, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점의 좌표가 $(${p}, ${q})$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1560":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1561":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1562":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3, 4]);\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$y=${a}${pStr}${qStr}$`;\n  const d1 = `$y=${a}${p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`}${qStr}$`;\n  const d2 = `$y=${a}${pStr}${q > 0 ? `-${q}` : `+${-q}`}$`;\n  const d3 = `$y=${-a}${pStr}${qStr}$`;\n  const d4 = `$y=${a}${q > 0 ? `(x-${q})^{2}` : `(x+${-q})^{2}`}${p > 0 ? `+${p}` : `${p}`}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $${p}$만큼, $y$축의 방향으로 $${q}$만큼 평행이동한 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `$x$축 방향으로 $${p}$, $y$축 방향으로 $${q}$만큼 평행이동하면 $y=${a}(x-(${p}))^{2}+(${q})=${a}${pStr}${qStr}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1563":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1564":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1565":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1566":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1567":"return (function() {\n  const _l_res = (function() {\n  const wantNarrow = true;\n  const as = shuffle([-4, -3, -2, 2, 3, 4, 5, -5]).slice(0, 3);\n  const fracs = shuffle(['\\\\dfrac{1}{2}', '-\\\\dfrac{1}{3}', '\\\\dfrac{2}{3}', '-\\\\dfrac{1}{4}', '\\\\dfrac{3}{4}']).slice(0, 2);\n  const cands = [\n    { expr: `$y=${as[0]}x^{2}$`, abs: Math.abs(as[0]) },\n    { expr: `$y=${as[1]}x^{2}$`, abs: Math.abs(as[1]) },\n    { expr: `$y=${as[2]}x^{2}$`, abs: Math.abs(as[2]) },\n    { expr: `$y=${fracs[0]}x^{2}$`, abs: 0.4 },\n    { expr: `$y=${fracs[1]}x^{2}$`, abs: 0.3 }\n  ];\n  let best = cands[0];\n  for (const c of cands) {\n    if (wantNarrow ? c.abs > best.abs : c.abs < best.abs) best = c;\n  }\n  const { choices, answer } = makeChoices(best.expr, cands.map(c => c.expr));\n  return {\n    stem: `다음 이차함수의 그래프 중 폭이 가장 ${wantNarrow ? '좁은' : '넓은'} 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `이차함수 $y=ax^{2}$에서 $|a|$의 값이 ${wantNarrow ? '클수록' : '작을수록'} 그래프의 폭이 ${wantNarrow ? '좁아진다' : '넓어진다'}. 따라서 정답은 ${best.expr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1568":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1569":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1570":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1571":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1572":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, 2, 3]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = p + q;\n  return {\n    stem: `이차함수 $y=${a}x^{2}$의 그래프를 $x$축의 방향으로 $p$만큼, $y$축의 방향으로 $q$만큼 평행이동하면 $y=${a}${pStr}${qStr}$의 그래프와 겹쳐질 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$p=${p}$, $q=${q}$이므로 $p+q=${p}+(${q})=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1573":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1576":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]);\n  const p = randInt(-3, 3);\n  const q = randInt(-4, 4);\n  const isX = randInt(0, 1) === 0;\n  const pStr = p === 0 ? 'x^{2}' : (p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`);\n  const qStr = q === 0 ? '' : (q > 0 ? `+${q}` : `${q}`);\n  const ansA = -a;\n  const ansQ = isX ? -q : q;\n  const ansP = isX ? p : -p;\n  const target = isX ? `$x$축` : `$y$축`;\n  const ansExpr = `$y=${ansA}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const d1 = `$y=${a}${pStr}${qStr}$`;\n  const d2 = `$y=${ansA}${p === 0 ? 'x^{2}' : (p > 0 ? `(x+${p})^{2}` : `(x-${-p})^{2}`)}${qStr}$`;\n  const d3 = `$y=${a}${ansP === 0 ? 'x^{2}' : (ansP > 0 ? `(x-${ansP})^{2}` : `(x+${-ansP})^{2}`)}${ansQ === 0 ? '' : (ansQ > 0 ? `-${Math.abs(ansQ)}` : `+${Math.abs(ansQ)}`)}$`;\n  const d4 = `$y=${ansA + 1}x^{2}${ansQ === 0 ? '' : (ansQ > 0 ? `+${ansQ}` : `${ansQ}`)}$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${a}${pStr}${qStr}$의 그래프와 ${target}에 대하여 대칭인 그래프의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `${target}에 대하여 대칭이동하면 ${isX ? '$y$ 대신 $-y$' : '$x$ 대신 $-x$'}를 대입하므로 식은 ${ansExpr}이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1577":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1578":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1579":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = a > 0 ? `$x>${p}$일 때 증가` : `$x>${p}$일 때 감소`;\n  const d1 = a > 0 ? `$x>${p}$일 때 감소` : `$x>${p}$일 때 증가`;\n  const d2 = `꼭짓점의 좌표는 $(${-p}, ${q})$`;\n  const d3 = `축의 방정식은 $x=${-p}$`;\n  const d4 = `$y$축과 만나는 점의 좌표는 $(0, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [d1, d2, d3, d4]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프에 대한 설명으로 옳은 것을 고르시오.`,\n    choices,\n    answer,\n    solution: `축의 방정식이 $x=${p}$이고 ${a > 0 ? '아래로' : '위로'} 볼록하므로 $x>${p}$일 때 $x$가 증가하면 $y$는 ${a > 0 ? '증가' : '감소'}한다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1580":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-3, -2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const p = pick([-4, -3, -2, -1, 1, 2, 3, 4]);\n  const q = pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${q}, ${p})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}${pStr}${qStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=a(x-p)^{2}+q$ 꼴에서 꼭짓점의 좌표는 $(p, q)$이므로 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1581":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-2, -1, 1, 2, 3]);\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const pStr = p > 0 ? `(x-${p})^{2}` : `(x+${-p})^{2}`;\n  const qStr = q > 0 ? `+${q}` : `${q}`;\n  const ans = a + p + q;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * (x - p) * (x - p) + q, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림과 같은 포물선이 이차함수 $y=a(x-p)^{2}+q$의 그래프일 때, 상수 $a, p, q$에 대하여 $a+p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `꼭짓점이 $(${p}, ${q})$이고 $y=${aStr}${pStr}${qStr}$이므로 $a=${a}, p=${p}, q=${q}$이다. 따라서 $a+p+q=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1582":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1583":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1584":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1585":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1586":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1587":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1588":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1589":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1590":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1591":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1592":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1593":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1594":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = a + b + c;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1595":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1596":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1597":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1598":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1599":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1601":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1602":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1603":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1604":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1605":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1606":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = a + b + c;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1607":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1608":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1609":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1610":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1611":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1612":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1613":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1614":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1615":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1616":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1617":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1618":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1619":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1620":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1621":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1622":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1623":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1624":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1625":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1626":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1627":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1628":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1629":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = a + b + c;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1630":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1634":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1635":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1636":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1637":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1638":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1639":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1640":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1641":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1642":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1643":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1644":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1645":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1646":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1647":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1648":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1649":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1650":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = a + b + c;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1651":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1653":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1654":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1656":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1657":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1658":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1659":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1660":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1661":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1662":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1664":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1665":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1666":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1667":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1668":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1669":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1670":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1671":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1672":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1675":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1676":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1677":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1678":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1679":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1680":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1681":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1682":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1683":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1684":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1685":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1686":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1687":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1688":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1689":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1691":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1694":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1695":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1696":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 $(p, q)$라 할 때, $p+q$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$이므로 $p=${p}, q=${q}$이고 $p+q=${ans}$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1698":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1700":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1701":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1702":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const ans = a + b + c;\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  return {\n    stem: `다음 그림은 이차함수 $y=ax^{2}+bx+c$의 그래프이다. 꼭짓점의 좌표가 $(${p}, ${q})$이고 $(0, ${c})$를 지날 때, $a+b+c$의 값을 구하시오.`,\n    choices: [],\n    answer: String(ans),\n    solution: `$y=${a}(x-(${p}))^{2}+(${q})$을 전개하면 $a=${a}, b=${b}, c=${c}$이므로 $a+b+c=${ans}$이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1703":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1706":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1708":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1709":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1710":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-3, -2, -1, 1, 2, 3]);\n  const q = pick([-4, -3, -2, 2, 3, 4]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b > 0 ? `+${b}x` : `${b}x`;\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const ansExpr = `$(${p}, ${q})$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$(${-p}, ${q})$`, `$(${p}, ${-q})$`, `$(${-p}, ${-q})$`, `$(${p}, ${c})$`\n  ]);\n  return {\n    stem: `이차함수 $y=${aStr}x^{2}${bStr}${cStr}$의 그래프의 꼭짓점의 좌표를 고르시오.`,\n    choices,\n    answer,\n    solution: `$y=${aStr}(x-(${p}))^{2}+(${q})$으로 고치면 꼭짓점의 좌표는 $(${p}, ${q})$이다.`,\n    figure: \"\"\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1711":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();","fc2_1713":"return (function() {\n  const _l_res = (function() {\n  const a = pick([-2, -1, 1, 2]);\n  const p = pick([-2, -1, 1, 2]);\n  const q = pick([-3, -2, -1, 1, 2, 3]);\n  const b = -2 * a * p;\n  const c = a * p * p + q;\n  const aStr = a === 1 ? '' : (a === -1 ? '-' : String(a));\n  const bStr = b === 0 ? '' : (b > 0 ? `+${b}x` : `${b}x`);\n  const cStr = c === 0 ? '' : (c > 0 ? `+${c}` : `${c}`);\n  const fig = PT.drawCoordPlane({\n    xRange: [-5, 5], yRange: [-5, 5],\n    curves: [{ fn: x => a * x * x + b * x + c, col: '#2563eb' }],\n    points: [{ x: p, y: q, label: `(${p}, ${q})`, dx: 14, dy: a > 0 ? 14 : -14 }]\n  });\n  const ansExpr = `$y=${aStr}x^{2}${bStr}${cStr}$`;\n  const { choices, answer } = makeChoices(ansExpr, [\n    `$y=${aStr}x^{2}${b >= 0 ? `-${b || 2}x` : `+${-b}x`}${cStr}$`,\n    `$y=${-a === 1 ? '' : (-a === -1 ? '-' : String(-a))}x^{2}${bStr}${cStr}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `-${c + 1}` : `+${-c + 1}`}$`,\n    `$y=${aStr}x^{2}${bStr}${c >= 0 ? `+${c + 2}` : `${c - 2}`}$`\n  ]);\n  return {\n    stem: `다음 그림과 같이 꼭짓점이 $(${p}, ${q})$이고 $y$절편이 $${c}$인 포물선을 그래프로 하는 이차함수의 식을 고르시오.`,\n    choices,\n    answer,\n    solution: `꼭짓점이 $(${p}, ${q})$이므로 $y=${a}(x-(${p}))^{2}+(${q})$이고, 전개하면 ${ansExpr}이다.`,\n    figure: fig\n  };\n})();\n  return typeof _localizeProblem === 'function' ? _localizeProblem(_l_res) : _l_res;\n})();"};
  const __M = Object.create(Math);
  const __UID_META = {};
  const __taskUidInfo = value => __UID_META[String(value)] || null;
  const __taskUidStarts = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.s.includes(testIndex); };
  const __taskUidEnds = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.e.includes(testIndex); };
  const __taskUidIncludes = (value,testIndex) => { const m=__taskUidInfo(value); return !!m && m.i.includes(testIndex); };
  const __taskUidNumber = value => { const m=__taskUidInfo(value); return m&&m.n ? m.n : String(value).split('#').pop(); };
  const __root = {Math:__M,G:{}}; __root.globalThis=__root; __root.window=__root; __root.self=__root;
  __root.__taskUidStarts=__taskUidStarts; __root.__taskUidEnds=__taskUidEnds; __root.__taskUidIncludes=__taskUidIncludes; __root.__taskUidNumber=__taskUidNumber;
  const __ids = Object.keys(__entries);
  const __fns = (new Function('root','globalThis','window','self','Math','__entries','__ids','__taskUidStarts','__taskUidEnds','__taskUidIncludes','__taskUidNumber', 'with(root){\n'+__source+'\nreturn (function(){ const __taskBoundFns=Object.create(null); for(const __taskId of __ids){ __taskBoundFns[__taskId]=eval("(function(seed){"+String.fromCharCode(10)+(((__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("function")||(__entries[__taskId].trimStart().startsWith("(")?__entries[__taskId].trimStart().slice(1).trimStart():"").startsWith("async function"))?"return ":"")+__entries[__taskId]+String.fromCharCode(10)+"})"); } return __taskBoundFns; })();\n}'))(__root,__root,__root,__root,__M,__entries,__ids,__taskUidStarts,__taskUidEnds,__taskUidIncludes,__taskUidNumber);
  const __PT = __root.PT, __H = __root.H, __G = __root.G;
  const __rng = seed => { let x = seed >>> 0; return () => { x = (x + 0x6D2B79F5) | 0; let t = x; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const __SH = {"fc2_1260":1229050328,"fc2_1261":2169343025,"fc2_1262":2130375227,"fc2_1263":1123451218,"fc2_1264":3502072638,"fc2_1265":869859033,"fc2_1266":1732046637,"fc2_1267":1718171144,"fc2_1268":2986027841,"fc2_1269":3319851047,"fc2_1270":1972019008,"fc2_1271":2531193364,"fc2_1272":256333472,"fc2_1273":2035524610,"fc2_1274":2746902313,"fc2_1275":3518231523,"fc2_1276":1593086695,"fc2_1277":3264657318,"fc2_1278":2884210616,"fc2_1279":2340208054,"fc2_1280":2371069526,"fc2_1281":973216013,"fc2_1282":3193758313,"fc2_1283":3770456406,"fc2_1284":372804767,"fc2_1285":4043405375,"fc2_1286":3197074894,"fc2_1287":2358636222,"fc2_1288":15851500,"fc2_1289":410771907,"fc2_1290":845559485,"fc2_1291":2714763748,"fc2_1292":4042313539,"fc2_1293":2241128522,"fc2_1294":132893776,"fc2_1295":505513359,"fc2_1296":2055081706,"fc2_1297":581002845,"fc2_1298":3081805505,"fc2_1299":952847842,"fc2_1300":2529175000,"fc2_1301":3912386011,"fc2_1302":912181698,"fc2_1303":2660379884,"fc2_1304":678908133,"fc2_1305":2869218113,"fc2_1306":3790882340,"fc2_1307":939124441,"fc2_1308":3174934611,"fc2_1309":7863815,"fc2_1310":867822611,"fc2_1311":1007218934,"fc2_1312":3847079388,"fc2_1313":2311969841,"fc2_1314":2548371504,"fc2_1315":754844300,"fc2_1316":2136015057,"fc2_1317":3347855813,"fc2_1318":1496237207,"fc2_1319":3337836735,"fc2_1320":1867755236,"fc2_1321":3943337751,"fc2_1322":1925555038,"fc2_1323":3782389591,"fc2_1324":3749795524,"fc2_1325":12065860,"fc2_1326":2982436194,"fc2_1327":4216067471,"fc2_1328":3110801196,"fc2_1329":4270526015,"fc2_1330":3221626998,"fc2_1331":2384528933,"fc2_1332":1341460543,"fc2_1333":3792374600,"fc2_1334":2962234146,"fc2_1335":1399671692,"fc2_1337":2733351149,"fc2_1338":2558854143,"fc2_1339":4052677258,"fc2_1340":2624887439,"fc2_1341":3480948413,"fc2_1342":2663424344,"fc2_1343":2928911878,"fc2_1344":2484447891,"fc2_1345":3535578381,"fc2_1346":449869827,"fc2_1347":3274728999,"fc2_1348":2547139270,"fc2_1349":2184773313,"fc2_1350":3103624310,"fc2_1351":1182409138,"fc2_1352":3620191792,"fc2_1353":2279788128,"fc2_1354":1554225731,"fc2_1357":806917994,"fc2_1358":3003488713,"fc2_1359":2211110416,"fc2_1360":543899219,"fc2_1362":1380201322,"fc2_1363":4199001202,"fc2_1364":2437052222,"fc2_1365":1208069528,"fc2_1366":3756681609,"fc2_1367":4101632691,"fc2_1368":228314502,"fc2_1369":4291953892,"fc2_1370":1702080979,"fc2_1371":1189153905,"fc2_1372":256699101,"fc2_1373":2482177297,"fc2_1374":525343648,"fc2_1375":1447277871,"fc2_1376":2489986051,"fc2_1377":3282048408,"fc2_1378":584260357,"fc2_1379":293660523,"fc2_1380":2883455912,"fc2_1381":3091103369,"fc2_1382":2429759450,"fc2_1383":793215864,"fc2_1384":554172395,"fc2_1385":3653771092,"fc2_1386":3752400230,"fc2_1387":3356671291,"fc2_1389":3092935598,"fc2_1390":3350245446,"fc2_1391":3902946595,"fc2_1392":3697936205,"fc2_1393":2597171772,"fc2_1394":3580030194,"fc2_1395":1663661715,"fc2_1396":2007522934,"fc2_1397":2787140115,"fc2_1398":798194634,"fc2_1399":1748266024,"fc2_1401":937897702,"fc2_1402":1927225899,"fc2_1403":2146638886,"fc2_1405":2007487270,"fc2_1407":2758295620,"fc2_1408":2322608344,"fc2_1409":2456420306,"fc2_1410":2220401917,"fc2_1411":2269264102,"fc2_1412":767118602,"fc2_1413":1864185679,"fc2_1414":1198877815,"fc2_1415":2285799342,"fc2_1416":3285910705,"fc2_1417":1484420948,"fc2_1418":2094840107,"fc2_1419":4128960168,"fc2_1420":2780552744,"fc2_1421":1013865320,"fc2_1423":1271261629,"fc2_1424":3927351084,"fc2_1426":3138496268,"fc2_1427":386303,"fc2_1429":682179298,"fc2_1430":1450020437,"fc2_1431":2174321303,"fc2_1432":2702886444,"fc2_1433":2344453303,"fc2_1434":3966680615,"fc2_1435":3264843622,"fc2_1436":3417560216,"fc2_1437":3458174727,"fc2_1438":1582314243,"fc2_1439":1583796986,"fc2_1440":3310810085,"fc2_1441":249971643,"fc2_1442":2888023091,"fc2_1443":2571902371,"fc2_1444":1215898825,"fc2_1445":3622993639,"fc2_1446":1467790650,"fc2_1448":371188291,"fc2_1449":2208893764,"fc2_1451":2102669554,"fc2_1452":2189544449,"fc2_1453":3253552288,"fc2_1455":783724896,"fc2_1456":1596064074,"fc2_1457":1665084470,"fc2_1458":413135440,"fc2_1459":505119168,"fc2_1460":3204942697,"fc2_1461":1195262090,"fc2_1463":4005720352,"fc2_1464":1109118931,"fc2_1465":2645640372,"fc2_1466":3642650992,"fc2_1467":613007813,"fc2_1469":1440699265,"fc2_1470":3530684337,"fc2_1471":2671639740,"fc2_1472":2413591342,"fc2_1473":705446804,"fc2_1474":61662842,"fc2_1475":2967165497,"fc2_1476":733484051,"fc2_1478":173540457,"fc2_1479":3332629733,"fc2_1480":2077707547,"fc2_1481":1048233616,"fc2_1483":284852342,"fc2_1484":3750338502,"fc2_1485":2101685126,"fc2_1486":859402894,"fc2_1487":2363823240,"fc2_1488":1943529329,"fc2_1489":4073086043,"fc2_1490":4089592608,"fc2_1491":3467123405,"fc2_1492":1245640280,"fc2_1494":1785314835,"fc2_1495":2297176415,"fc2_1496":1589057590,"fc2_1497":2415875452,"fc2_1498":3947875480,"fc2_1499":1079572589,"fc2_1500":917943666,"fc2_1501":2911130546,"fc2_1502":3950732665,"fc2_1503":3806058843,"fc2_1504":2564513896,"fc2_1505":2623303537,"fc2_1506":177943474,"fc2_1507":3392829101,"fc2_1508":3254268013,"fc2_1509":3053055594,"fc2_1510":1272777303,"fc2_1511":3613510110,"fc2_1513":3186187605,"fc2_1515":3926311626,"fc2_1516":3225717960,"fc2_1517":157202927,"fc2_1518":2346221404,"fc2_1519":2313373155,"fc2_1520":3089274408,"fc2_1522":2325812471,"fc2_1523":3148838262,"fc2_1524":3424424348,"fc2_1525":903952163,"fc2_1527":1509236884,"fc2_1528":1834383120,"fc2_1529":4258946458,"fc2_1531":1361061115,"fc2_1533":3707379014,"fc2_1534":3410626376,"fc2_1535":3309262576,"fc2_1537":3728629966,"fc2_1538":1918481313,"fc2_1539":2113130896,"fc2_1540":1945294607,"fc2_1541":2090107197,"fc2_1542":3684513519,"fc2_1543":620407503,"fc2_1544":2537941006,"fc2_1545":2822652867,"fc2_1546":918174515,"fc2_1547":1634704689,"fc2_1549":1520354038,"fc2_1550":1382534793,"fc2_1552":1157740789,"fc2_1553":971274813,"fc2_1555":323559302,"fc2_1556":231721946,"fc2_1557":2757112966,"fc2_1558":549222297,"fc2_1559":1063181240,"fc2_1560":493599484,"fc2_1561":1090389282,"fc2_1562":778205834,"fc2_1563":2681154056,"fc2_1564":923268067,"fc2_1565":1702712062,"fc2_1566":3437318305,"fc2_1567":3336567142,"fc2_1568":2893086256,"fc2_1569":2014302618,"fc2_1570":3052529800,"fc2_1571":1121776546,"fc2_1572":57939619,"fc2_1573":2399486071,"fc2_1576":1401851510,"fc2_1577":4253631185,"fc2_1578":2410971718,"fc2_1579":4200208596,"fc2_1580":3712322055,"fc2_1581":509792200,"fc2_1582":607455962,"fc2_1583":3297575292,"fc2_1584":719595357,"fc2_1585":774108195,"fc2_1586":44197257,"fc2_1587":1908367534,"fc2_1588":4179314961,"fc2_1589":3091518497,"fc2_1590":2799977721,"fc2_1591":1385734668,"fc2_1592":4143794159,"fc2_1593":1272722580,"fc2_1594":3714772002,"fc2_1595":1348023711,"fc2_1596":2212662030,"fc2_1597":312986877,"fc2_1598":2096883107,"fc2_1599":4069371568,"fc2_1601":3122699646,"fc2_1602":356379512,"fc2_1603":3405545249,"fc2_1604":3058550768,"fc2_1605":19906573,"fc2_1606":3839575063,"fc2_1607":2867278364,"fc2_1608":2498160129,"fc2_1609":404205140,"fc2_1610":248952096,"fc2_1611":2115184658,"fc2_1612":4064943011,"fc2_1613":4047990453,"fc2_1614":2543207240,"fc2_1615":1556678625,"fc2_1616":722100889,"fc2_1617":74721903,"fc2_1618":2561265887,"fc2_1619":2883998685,"fc2_1620":4165043328,"fc2_1621":2040364345,"fc2_1622":2473871728,"fc2_1623":1413428774,"fc2_1624":2758180324,"fc2_1625":929542983,"fc2_1626":2388989654,"fc2_1627":2210570988,"fc2_1628":2006601631,"fc2_1629":3456428314,"fc2_1630":461845815,"fc2_1634":2450495689,"fc2_1635":1036891835,"fc2_1636":2726485660,"fc2_1637":3244837299,"fc2_1638":2889996159,"fc2_1639":2950360753,"fc2_1640":2157781067,"fc2_1641":3227337706,"fc2_1642":1189697500,"fc2_1643":2170728279,"fc2_1644":2461287251,"fc2_1645":3093467545,"fc2_1646":76615034,"fc2_1647":1144739704,"fc2_1648":2606785127,"fc2_1649":961462291,"fc2_1650":1954937384,"fc2_1651":587891248,"fc2_1653":1635137961,"fc2_1654":2280571450,"fc2_1656":2301377014,"fc2_1657":1170489859,"fc2_1658":2748841665,"fc2_1659":1902762616,"fc2_1660":462332503,"fc2_1661":3791328252,"fc2_1662":1157534958,"fc2_1664":175869805,"fc2_1665":2209208954,"fc2_1666":2975063590,"fc2_1667":2738613485,"fc2_1668":1625967308,"fc2_1669":248221906,"fc2_1670":3512637267,"fc2_1671":3592853645,"fc2_1672":2082414741,"fc2_1675":1519417715,"fc2_1676":3888444879,"fc2_1677":935323699,"fc2_1678":2529765852,"fc2_1679":102363512,"fc2_1680":2551837056,"fc2_1681":2030940256,"fc2_1682":3598543960,"fc2_1683":3901683353,"fc2_1684":3409540981,"fc2_1685":1064659638,"fc2_1686":3343466892,"fc2_1687":1734626408,"fc2_1688":2229508151,"fc2_1689":2370750093,"fc2_1691":762775301,"fc2_1694":2948613519,"fc2_1695":3901078300,"fc2_1696":1884945255,"fc2_1698":2635806031,"fc2_1700":1384035475,"fc2_1701":3344912039,"fc2_1702":1255827926,"fc2_1703":3979397406,"fc2_1706":208847257,"fc2_1708":2348892489,"fc2_1709":108972680,"fc2_1710":202751418,"fc2_1711":4132461404,"fc2_1713":3041503964};
  REGISTER({unit:"m3_quadfunc", types:__ids.map(id=>({id})), make(id,seed){ const key=String(id); if(!__fns[key]) throw Error('unknown class type '+key); const __callSeed=((Math.imul(seed>>>0,0x9e3779b1)^(__SH[key]>>>0))>>>0); __M.random=__rng(__callSeed); if(__H&&typeof __H.setSeed==='function')__H.setSeed(__callSeed); const raw=__fns[key](__PT,__H,__G,seed); if(!raw) throw Error('empty class output '+key); const make=()=>{const c0=raw.c??raw.choices??null,c=Array.isArray(c0)&&c0.length?c0.map(String):null;let a=raw.a??raw.answer;if(c){const s=String(a??'').trim(),ix='①②③④⑤'.indexOf(s);if(ix>=0)a=ix+1;else if(Number.isInteger(Number(a))&&Number(a)>=1&&Number(a)<=c.length)a=Number(a);else{const j=c.findIndex(x=>x.trim()===s);a=j>=0?j+1:a;}}else a=String(a??'');const f=raw.figure??raw.figure_svg??raw.svg??null;return {question:String(raw.q??raw.stem??raw.question??''),choices:c,answer:a,solution:String(raw.e??raw.solution??''),figure:(typeof TASK_RENDER_FIGURE==='function'?TASK_RENDER_FIGURE(f):f)};}; const g=__H&&typeof __H.guard==='function'?__H.guard({make:()=>make()}):null; return g?g.make(key,seed):make(); }});
}) (REGISTER);

// ==BLOCK C2-end==
