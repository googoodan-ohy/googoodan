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

