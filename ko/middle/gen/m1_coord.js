(()=>{})();

(function (REGISTER0, H) {
const DEC = (m) => { const v = +(+m).toFixed(9); if ((String(v).split('.')[1] || '').length > 4) throw new Error('긴 소수'); return String(v); };
const SUP = { 2: '²', 3: '³' };
const UNIT = (s) => s.replace(/(c?m)\$\^\{([23])\}\$\$/g, (a, u, n) => u + SUP[n]).replace(/(\$[^$]*\\(?:right\)|pi))\s+(c?m)\^\{([23])\}$/, (a, e, u, n) => e + '$ ' + u + SUP[n]).replace(/\$ (c?m)\^\{([23])\}/g, (a, u, n) => '$ ' + u + SUP[n])
  .replace('길이뿐만 아니라 모든 내각의 크기도 같아야', '길이와 모든 내각의 크기가 각각 같아야').replace('크기뿐만 아니라 모든 변의 길이도 같아야', '크기와 모든 변의 길이가 각각 같아야').replace('모두 고른 것을 찾으세요', '모두 고른 것을 고르세요').replace(/\\;/g, '\\quad ');
const VAL = (c) => { const t = c.replace(/\$/g, '').replace(/\\times/g, '*').replace(/\^\{(\d+)\}/g, '**$1'); return /^[\d\s*]+$/.test(t) ? Function('return ' + t)() : c; };
const TX = (s) => typeof s !== 'string' ? s : UNIT(s).replace(/\d+\.\d{7,}/g, DEC).split('$').map((p, i) => i % 2 ? p.replace(/\/\//g, '\\parallel ').replace(/\^\{o\}/g, '^{\\circ}').replace(/\^\{circ\}/g, '^{\\circ}').replace(/\\angle(?=[A-Z])/g, '\\angle ') : p.replace(/\/\//g, '∥')).join('$');
const FIX = (g) => { const orig = g.make; const gd = H.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) { r.choices = r.choices.map(TX); if (new Set(r.choices.map(VAL)).size < r.choices.length) throw new Error('보기 같은 값'); }
  else if (typeof r.answer === 'number') r.answer = +DEC(r.answer.toFixed(10)); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER) {
REGISTER((function (H) {
  const HH = H;
  const T = [];
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  ;
  function evalSign(expr, sa, sb) {
    if (expr === 'a') return sa;
    if (expr === 'b') return sb;
    if (expr === '-a') return -sa;
    if (expr === '-b') return -sb;
    if (expr === 'ab') return sa * sb;
    if (expr === '-ab') return -sa * sb;
    if (expr === '\\frac{a}{b}') return sa * sb;
    if (expr === '-\\frac{a}{b}') return -sa * sb;
    if (expr === 'a+b') return sa === sb ? sa : 0;
    if (expr === 'a-b') return sa !== sb ? sa : 0;
    if (expr === 'b-a') return sb !== sa ? sb : 0;
    if (expr === '-a+b') return sb !== sa ? sb : 0;
    return 1;
  }
  function quadOf(sx, sy) {
    if (sx > 0 && sy > 0) return 1;
    if (sx < 0 && sy > 0) return 2;
    if (sx < 0 && sy < 0) return 3;
    return 4;
  }
  T.push({
    id: 'coord09',
    gen(R) {
      const givQ = R.int(1, 4);
      const givType = R.pick([['a', 'b'], ['-a', 'b'], ['a', '-b'], ['-a', '-b']]);
      const qx = (givQ === 1 || givQ === 4) ? 1 : -1;
      const qy = (givQ === 1 || givQ === 2) ? 1 : -1;
      const sa = givType[0] === 'a' ? qx : -qx;
      const sb = givType[1] === 'b' ? qy : -qy;
      const cands = [
        ['b', 'a'], ['-a', 'b'], ['a', '-b'], ['-a', '-b'], ['-b', '-a'], ['b', '-a'], ['-b', 'a'],
        ['ab', 'a+b'], ['ab', 'a-b'], ['a-b', 'ab'], ['a+b', 'ab'], ['-\\frac{a}{b}', 'b'], ['a', '\\frac{a}{b}']
      ].filter(([ex, ey]) => evalSign(ex, sa, sb) !== 0 && evalSign(ey, sa, sb) !== 0);
      const [tx, ty] = R.pick(cands);
      const sx = evalSign(tx, sa, sb), sy = evalSign(ty, sa, sb);
      const ansQ = quadOf(sx, sy);
      const p1 = R.pick(['P', 'A']);
      const p2 = p1 === 'P' ? 'Q' : 'B';
      return {
        question: `점 $\\mathrm{${p1}}(${givType[0]}, ${givType[1]})$가 제$${givQ}$사분면 위의 점일 때, 점 $\\mathrm{${p2}}\\left(${tx}, ${ty}\\right)$는 제몇 사분면 위의 점인지 구하세요.`,
        answer: ansQ,
        solution: `점 $\\mathrm{${p1}}(${givType[0]}, ${givType[1]})$가 제$${givQ}$사분면 위의 점이므로 $a ${sa > 0 ? '>' : '<'} 0$, $b ${sb > 0 ? '>' : '<'} 0$이다. 따라서 $${tx} ${sx > 0 ? '>' : '<'} 0$, $${ty} ${sy > 0 ? '>' : '<'} 0$이므로 점 $\\mathrm{${p2}}$는 제$${ansQ}$사분면 위의 점이다.`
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
  T.push({
    id: 'coord17',
    gen(R) {
      const shapes = [
        { id: 'narrow_cyl', desc: '밑면의 반지름이 작은 원기둥 모양', g: 'steep_line' },
        { id: 'wide_cyl', desc: '밑면의 반지름이 큰 원기둥 모양', g: 'gentle_line' },
        { id: 'cone_up', desc: '위로 갈수록 넓어지는 원뿔대 모양', g: 'fast_slow' },
        { id: 'cone_down', desc: '위로 갈수록 좁아지는 원뿔대 모양', g: 'slow_fast' },
        { id: 'wide_narrow', desc: '아래쪽은 넓은 원기둥이고 위쪽은 좁은 원기둥인 모양', g: 'gentle_steep' },
        { id: 'narrow_wide', desc: '아래쪽은 좁은 원기둥이고 위쪽은 넓은 원기둥인 모양', g: 'steep_gentle' },
        { id: 'hour_glass', desc: '가운데가 오목하게 좁아졌다가 다시 넓어지는 모양', g: 'slow_fast_slow' },
        { id: 'cyl_cone', desc: '아래쪽은 원기둥이고 위쪽은 위로 갈수록 좁아지는 모양', g: 'line_ then_fast' }
      ];
      const sh = R.pick(shapes);
      const allG = shapes.map(x => x.g);
      const others = R.sample(allG.filter(g => g !== sh.g), 4);
      const five = R.shuffle([sh.g, ...others]);
      const ansIdx = five.indexOf(sh.g);
      const labels = ['ㄱ', 'ㄴ', 'ㄷ', 'ㄹ', 'ㅁ'];
      const W = 290, H = 260;
      let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
      svg += `<rect width="${W}" height="${H}" fill="#fff"/>`;
      const cx = 145, topY = 14, botY = 66;
      if (sh.id === 'narrow_cyl') {
        svg += `<rect x="${cx - 16}" y="${topY}" width="32" height="52" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      } else if (sh.id === 'wide_cyl') {
        svg += `<rect x="${cx - 34}" y="${topY}" width="68" height="52" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      } else if (sh.id === 'cone_up') {
        svg += `<polygon points="${cx - 32},${topY} ${cx + 32},${topY} ${cx + 14},${botY} ${cx - 14},${botY}" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      } else if (sh.id === 'cone_down') {
        svg += `<polygon points="${cx - 12},${topY} ${cx + 12},${topY} ${cx + 32},${botY} ${cx - 32},${botY}" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      } else if (sh.id === 'wide_narrow') {
        svg += `<polygon points="${cx - 14},${topY} ${cx + 14},${topY} ${cx + 14},${topY + 24} ${cx + 32},${topY + 24} ${cx + 32},${botY} ${cx - 32},${botY} ${cx - 32},${topY + 24} ${cx - 14},${topY + 24}" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      } else if (sh.id === 'narrow_wide') {
        svg += `<polygon points="${cx - 32},${topY} ${cx + 32},${topY} ${cx + 32},${topY + 26} ${cx + 14},${topY + 26} ${cx + 14},${botY} ${cx - 14},${botY} ${cx - 14},${topY + 26} ${cx - 32},${topY + 26}" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      } else if (sh.id === 'hour_glass') {
        svg += `<polygon points="${cx - 26},${topY} ${cx + 26},${topY} ${cx + 10},${topY + 26} ${cx + 26},${botY} ${cx - 26},${botY} ${cx - 10},${topY + 26}" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      } else {
        svg += `<polygon points="${cx - 12},${topY} ${cx + 12},${topY} ${cx + 28},${topY + 24} ${cx + 28},${botY} ${cx - 28},${botY} ${cx - 28},${topY + 24}" fill="#e6f2ff" stroke="#000" stroke-width="1.3"/>`;
      }
      const drawG = (g, ox, oy) => {
        if (g === 'steep_line') return `M ${ox} ${oy} L ${ox + 28} ${oy - 48}`;
        if (g === 'gentle_line') return `M ${ox} ${oy} L ${ox + 50} ${oy - 32}`;
        if (g === 'fast_slow') return `M ${ox} ${oy} Q ${ox + 10} ${oy - 42} ${ox + 50} ${oy - 46}`;
        if (g === 'slow_fast') return `M ${ox} ${oy} Q ${ox + 40} ${oy - 6} ${ox + 50} ${oy - 46}`;
        if (g === 'gentle_steep') return `M ${ox} ${oy} L ${ox + 32} ${oy - 18} L ${ox + 48} ${oy - 46}`;
        if (g === 'steep_gentle') return `M ${ox} ${oy} L ${ox + 16} ${oy - 30} L ${ox + 50} ${oy - 46}`;
        if (g === 'slow_fast_slow') return `M ${ox} ${oy} C ${ox + 22} ${oy - 6} ${ox + 26} ${oy - 40} ${ox + 50} ${oy - 46}`;
        return `M ${ox} ${oy} L ${ox + 26} ${oy - 20} Q ${ox + 42} ${oy - 32} ${ox + 50} ${oy - 48}`;
      };
      const pos = [
        [22, 146], [116, 146], [210, 146],
        [65, 236], [165, 236]
      ];
      for (let i = 0; i < 5; i++) {
        const [ox, oy] = pos[i];
        svg += `<text x="${ox - 14}" y="${oy - 48}" font-size="12" font-weight="bold">${labels[i]}</text>`;
        svg += `<line x1="${ox - 4}" y1="${oy}" x2="${ox + 56}" y2="${oy}" stroke="#000" stroke-width="1.1"/>`;
        svg += `<path d="M ${ox + 52} ${oy - 2.5} L ${ox + 56} ${oy} L ${ox + 52} ${oy + 2.5}" fill="none" stroke="#000" stroke-width="1.1"/>`;
        svg += `<line x1="${ox}" y1="${oy + 4}" x2="${ox}" y2="${oy - 52}" stroke="#000" stroke-width="1.1"/>`;
        svg += `<path d="M ${ox - 2.5} ${oy - 48} L ${ox} ${oy - 52} L ${ox + 2.5} ${oy - 48}" fill="none" stroke="#000" stroke-width="1.1"/>`;
        svg += `<text x="${ox - 8}" y="${oy + 11}" font-size="11">O</text>`;
        svg += `<text x="${ox + 52}" y="${oy + 11}" font-size="11" font-family="serif" font-style="italic">x</text>`;
        svg += `<text x="${ox - 10}" y="${oy - 44}" font-size="11" font-family="serif" font-style="italic">y</text>`;
        svg += `<path d="${drawG(five[i], ox, oy)}" fill="none" stroke="#0055cc" stroke-width="1.6"/>`;
      }
      svg += `</svg>`;
      return {
        question: `다음 그림과 같이 ${sh.desc}의 빈 용기에 단위 시간당 일정한 양의 물을 채울 때, 경과 시간 $x$와 물의 높이 $y$ 사이의 관계를 나타낸 그래프로 알맞은 것을 고르세요.`,
        figure: svg,
        choices: labels.map(l => `그래프 ${l}`),
        answer: ansIdx + 1,
        solution: `용기의 폭이 좁을수록 물의 높이가 빠르게 올라가고 넓을수록 느리게 올라가므로 알맞은 그래프는 그래프 ${labels[ansIdx]}이다.`
      };
    }
  });
  return {
    unit: 'm1_coord',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(HH.rng(seed));
    }
  };
})(H));
})(FIX);
})(REGISTER, H);

;

(function (REGISTER, H) {

(function (REGISTER0, H0) {
const J = (x, p) => { try { return H0.josa(x, p); } catch (e) { return p; } };
const H = Object.assign({}, H0, { josa: J, m: (x, p) => '$' + x + '$' + (p ? J(x, p) : '') });
const TX = (s) => typeof s !== 'string' ? s : s.replace(/\$\$/g, '$').replace(/\\[;,]/g, ' ').replace(/(건우|윤서|진수|병호|민호|시우|지수|연우|서아|윤아|수아|지호|준우|은서|예서|태호|민서|현우|재호|승우|지우|서우|민지)이(?=가|네|는|의)/g, '$1').replace(/ \/\/ /g, ' \\parallel ').replace(/\\therefore\s*/g, '').replace(/\\(max|min)/g, '\\mathrm{$1}');
const REG = (g) => { const orig = g.make; const gd = H0.guard({ make(t, s) { const r = orig.call(g, t, s); r.question = TX(r.question); r.solution = TX(r.solution); if (r.choices) r.choices = r.choices.map(TX); if (r.figure && /[0-9]\/[0-9]/.test(JSON.stringify(r.figure.input))) throw new Error('그림 슬래시 분수'); if (/undefined|NaN|\[object/.test(JSON.stringify(r))) throw new Error('값없음'); return r; } }); g.make = (t, s) => gd.make(t, s); REGISTER0(g); };
(function (REGISTER, H) {
REGISTER((function (H) {
  const T = [];

  const NAMES = ['진수','지은','소영','현지','진우','진형','시후','주호','정후','병호','인홍','다연','정호','준영','준희','인수','수정','혜성','민호','지수','서연','도윤','시우','하준','서준','지호','예준','유진','수빈','지민'];
  const PLACES = [
    ['약국','m',400,900,100],['마트','m',300,800,100],['문구점','m',300,900,100],['빵집','m',200,700,100],['우체국','m',400,900,100],
    ['편의점','m',200,600,100],['서점','m',500,900,100],['꽃집','m',300,700,100],['세탁소','m',200,500,100],['체육관','m',500,900,100],
    ['도서관','km',1.2,3.6,0.4],['수영장','km',1.2,3.6,0.4],['헌혈의 집','km',2,6,1],['영화관','km',3,8,1],['병원','km',1.1,3.3,0.2],
    ['박물관','km',2,6,1],['미술관','km',1.5,4.5,0.5],['식물원','km',3,7,1],['과학관','km',2,5,1],['문화센터','km',1.4,2.8,0.2],
    ['할머니 댁','km',4,9,1],['고모 댁','km',3,8,1],['삼촌 댁','km',2,7,1],['친척 집','km',3,6,1],['이모 댁','km',2,5,1],
    ['기차역','km',2,6,1],['버스터미널','km',3,7,1],['생태공원','km',1.6,3.2,0.4],['수목원','km',4,8,1],['전망대','km',2,5,1]
  ];
  constSC101 = [
    ['학교','집','학교 수업이 끝나고 집으로 돌아갈','학교로부터 떨어진 거리를 $y$라',[
      ['도중에 학교로 돌아갔다가 다시 집으로 걸어간','c'],['중간에 멈춰 친구와 이야기를 하다가 다시 집으로 걸어간','b'],
      ['쉬지 않고 일정한 속력으로 계속 집으로 걸어간','a'],['간식을 먹으며 천천히 걷다가 다 먹은 후 속력을 올리며 뛰어간','d'],
      ['빠르게 뛰어가다가 지쳐서 천천히 걸어간','e']]],
    ['집','학교','집에서 학교로 등교할','집으로부터 떨어진 거리를 $y$라',[
      ['도중에 집으로 돌아갔다가 다시 학교로 걸어간','c'],['중간에 멈춰 신호등을 기다리다가 다시 학교로 걸어간','b'],
      ['쉬지 않고 일정한 속력으로 학교로 걸어간','a'],['천천히 걸어가다가 지각할 것 같아 점점 빠르게 뛰어간','d'],
      ['빠르게 뛰어가다가 지쳐서 천천히 걸어간','e']]],
    ['집','도서관','집에서 도서관으로 갈','집으로부터 떨어진 거리를 $y$라',[
      ['도중에 집으로 돌아와 책을 챙겨 다시 도서관으로 간','c'],['중간에 벤치에 앉아 쉬다가 다시 도서관으로 간','b'],
      ['쉬지 않고 같은 속도로 도서관까지 걸어간','a'],['처음에는 천천히 걷다가 점점 빠르게 걸어간','d'],
      ['처음에는 빠르게 걷다가 점점 느리게 걸어간','e']]],
    ['집','공원','집에서 공원으로 산책을 갈','집으로부터 떨어진 거리를 $y$라',[
      ['도중에 집에 물병을 두고 와서 돌아갔다가 다시 공원으로 간','c'],['도중에 멈춰 강아지를 구경하다가 다시 공원으로 간','b'],
      ['쉬지 않고 일정한 속력으로 공원까지 걸어간','a'],['천천히 걷다가 점점 속력을 높여 뛰어간','d'],
      ['빠르게 뛰어가다가 힘이 들어 점점 천천히 걸어간','e']]],
    ['캠핑장','정상','캠핑장에서 산 정상으로 등산할','캠핑장으로부터의 이동 거리를 $y$라',[
      ['도중에 캠핑장으로 되돌아갔다가 다시 정상으로 올라간','c'],['중간에 약수터에서 쉬었다가 다시 정상으로 올라간','b'],
      ['쉬지 않고 일정한 속력으로 정상까지 올라간','a'],['완만한 길을 천천히 걷다가 점점 빠르게 올라간','d'],
      ['처음에는 빠르게 올라가다가 지쳐서 점점 천천히 올라간','e']]],
    ['출발선','결승선','달리기 대회에서 출발선에서 결승선으로 달릴','출발선으로부터 떨어진 거리를 $y$라',[
      ['도중에 출발선으로 돌아갔다가 다시 달린','c'],['도중에 넘어져 잠시 멈추었다가 다시 달린','b'],
      ['처음부터 끝까지 일정한 속력으로 달린','a'],['처음에는 천천히 달리다가 점점 빠르게 달린','d'],
      ['처음에는 빠르게 달리다가 체력이 떨어져 점점 느리게 달린','e']]]
  ];
  ;
  const SC119 = [
    ['달릴','소모되는 열량을 $y$kcal','달렸을','소모되는 열량은 몇 kcal인지'],
    ['운동을 했을','소모되는 열량을 $y$kcal','운동을 했을','소모되는 열량은 몇 kcal인지'],
    ['자전거를 탔을','소모되는 열량을 $y$kcal','자전거를 탔을','소모되는 열량은 몇 kcal인지'],
    ['수영을 했을','소모되는 열량을 $y$kcal','수영을 했을','소모되는 열량은 몇 kcal인지'],
    ['줄넘기를 했을','소모되는 열량을 $y$kcal','줄넘기를 했을','소모되는 열량은 몇 kcal인지'],
    ['등산을 했을','소모되는 열량을 $y$kcal','등산을 했을','소모되는 열량은 몇 kcal인지'],
    ['배드민턴을 쳤을','소모되는 열량을 $y$kcal','배드민턴을 쳤을','소모되는 열량은 몇 kcal인지'],
    ['인라인스케이트를 탔을','소모되는 열량을 $y$kcal','인라인스케이트를 탔을','소모되는 열량은 몇 kcal인지'],
    ['산책을 했을','소모되는 열량을 $y$kcal','산책을 했을','소모되는 열량은 몇 kcal인지'],
    ['에어로빅을 했을','소모되는 열량을 $y$kcal','에어로빅을 했을','소모되는 열량은 몇 kcal인지'],
    ['계단을 올랐을','소모되는 열량을 $y$kcal','계단을 올랐을','소모되는 열량은 몇 kcal인지'],
    ['테니스를 쳤을','소모되는 열량을 $y$kcal','테니스를 쳤을','소모되는 열량은 몇 kcal인지'],
    ['농구를 했을','소모되는 열량을 $y$kcal','농구를 했을','소모되는 열량은 몇 kcal인지'],
    ['축구를 했을','소모되는 열량을 $y$kcal','축구를 했을','소모되는 열량은 몇 kcal인지'],
    ['탁구를 쳤을','소모되는 열량을 $y$kcal','탁구를 쳤을','소모되는 열량은 몇 kcal인지'],
    ['요가를 했을','소모되는 열량을 $y$kcal','요가를 했을','소모되는 열량은 몇 kcal인지'],
    ['배구를 했을','소모되는 열량을 $y$kcal','배구를 했을','소모되는 열량은 몇 kcal인지'],
    ['빠르게 걸었을','소모되는 열량을 $y$kcal','빠르게 걸었을','소모되는 열량은 몇 kcal인지'],
    ['훌라후프를 돌렸을','소모되는 열량을 $y$kcal','훌라후프를 돌렸을','소모되는 열량은 몇 kcal인지'],
    ['스케이트를 탔을','소모되는 열량을 $y$kcal','스케이트를 탔을','소모되는 열량은 몇 kcal인지'],
    ['스키를 탔을','소모되는 열량을 $y$kcal','스키를 탔을','소모되는 열량은 몇 kcal인지'],
    ['보드를 탔을','소모되는 열량을 $y$kcal','보드를 탔을','소모되는 열량은 몇 kcal인지'],
    ['노를 저었을','소모되는 열량을 $y$kcal','노를 저었을','소모되는 열량은 몇 kcal인지'],
    ['암벽 등반을 했을','소모되는 열량을 $y$kcal','암벽 등반을 했을','소모되는 열량은 몇 kcal인지'],
    ['스트레칭을 했을','소모되는 열량을 $y$kcal','스트레칭을 했을','소모되는 열량은 몇 kcal인지'],
    ['필라테스를 했을','소모되는 열량을 $y$kcal','필라테스를 했을','소모되는 열량은 몇 kcal인지'],
    ['검도를 했을','소모되는 열량을 $y$kcal','검도를 했을','소모되는 열량은 몇 kcal인지'],
    ['태권도를 했을','소모되는 열량을 $y$kcal','태권도를 했을','소모되는 열량은 몇 kcal인지'],
    ['유도를 했을','소모되는 열량을 $y$kcal','유도를 했을','소모되는 열량은 몇 kcal인지'],
    ['복싱을 했을','소모되는 열량을 $y$kcal','복싱을 했을','소모되는 열량은 몇 kcal인지']
  ];
  const SC130 = [
    ['자동차를 탈','자동차의 속력의 변화','자동차의 속력을 시속 $y$km','자동차의 속력이'],
    ['기차를 탈','기차의 속력의 변화','기차의 속력을 시속 $y$km','기차의 속력이'],
    ['버스를 탈','버스의 속력의 변화','버스의 속력을 시속 $y$km','버스의 속력이'],
    ['전동 킥보드를 탈','전동 킥보드의 속력의 변화','전동 킥보드의 속력을 시속 $y$km','전동 킥보드의 속력이'],
    ['자전거를 탈','자전거의 속력의 변화','자전거의 속력을 시속 $y$km','자전거의 속력이'],
    ['지하철을 탈','지하철의 속력의 변화','지하철의 속력을 시속 $y$km','지하철의 속력이'],
    ['고속버스를 탈','고속버스의 속력의 변화','고속버스의 속력을 시속 $y$km','고속버스의 속력이'],
    ['모노레일을 탈','모노레일의 속력의 변화','모노레일의 속력을 시속 $y$km','모노레일의 속력이'],
    ['케이블카를 탈','케이블카의 속력의 변화','케이블카의 속력을 시속 $y$km','케이블카의 속력이'],
    ['유람선을 탈','유람선의 속력의 변화','유람선의 속력을 시속 $y$km','유람선의 속력이'],
    ['보트를 탈','보트의 속력의 변화','보트의 속력을 시속 $y$km','보트의 속력이'],
    ['트램을 탈','트램의 속력의 변화','트램의 속력을 시속 $y$km','트램의 속력이'],
    ['스쿠터를 탈','스쿠터의 속력의 변화','스쿠터의 속력을 시속 $y$km','스쿠터의 속력이'],
    ['열차를 탈','열차의 속력의 변화','열차의 속력을 시속 $y$km','열차의 속력이'],
    ['셔틀버스를 탈','셔틀버스의 속력의 변화','셔틀버스의 속력을 시속 $y$km','셔틀버스의 속력이'],
    ['마을버스를 탈','마을버스의 속력의 변화','마을버스의 속력을 시속 $y$km','마을버스의 속력이'],
    ['관광버스를 탈','관광버스의 속력의 변화','관광버스의 속력을 시속 $y$km','관광버스의 속력이'],
    ['수상 택시를 탈','수상 택시의 속력의 변화','수상 택시의 속력을 시속 $y$km','수상 택시의 속력이'],
    ['레일바이크를 탈','레일바이크의 속력의 변화','레일바이크의 속력을 시속 $y$km','레일바이크의 속력이'],
    ['카트를 탈','카트의 속력의 변화','카트의 속력을 시속 $y$km','카트의 속력이'],
    ['택시를 탈','택시의 속력의 변화','택시의 속력을 시속 $y$km','택시의 속력이'],
    ['트럭을 탈','트럭의 속력의 변화','트럭의 속력을 시속 $y$km','트럭의 속력이'],
    ['승합차를 탈','승합차의 속력의 변화','승합차의 속력을 시속 $y$km','승합차의 속력이'],
    ['전기차를 탈','전기차의 속력의 변화','전기차의 속력을 시속 $y$km','전기차의 속력이'],
    ['수소차를 탈','수소차의 속력의 변화','수소차의 속력을 시속 $y$km','수소차의 속력이'],
    ['경전철을 탈','경전철의 속력의 변화','경전철의 속력을 시속 $y$km','경전철의 속력이'],
    ['자기부상열차를 탈','자기부상열차의 속력의 변화','자기부상열차의 속력을 시속 $y$km','자기부상열차의 속력이'],
    ['급행열차를 탈','급행열차의 속력의 변화','급행열차의 속력을 시속 $y$km','급행열차의 속력이'],
    ['통학버스를 탈','통학버스의 속력의 변화','통학버스의 속력을 시속 $y$km','통학버스의 속력이'],
    ['시티투어버스를 탈','시티투어버스의 속력의 변화','시티투어버스의 속력을 시속 $y$km','시티투어버스의 속력이']
  ];
  ;
  const SC143 = [
    ['높이가','이동식 풀장에 물을',60,120,20,'물의'],
    ['높이가','간장통에 간장을',20,40,4,'간장의'],
    ['깊이가','수영장에 물을',100,160,20,'물의'],
    ['높이가','물탱크에 물을',80,160,20,'물의'],
    ['높이가','수조에 물을',40,80,10,'물의'],
    ['높이가','식용유통에 식용유를',25,50,5,'식용유의'],
    ['높이가','우유통에 우유를',30,60,6,'우유의'],
    ['높이가','주스통에 주스를',20,40,4,'주스의'],
    ['깊이가','연못에 물을',120,180,20,'물의'],
    ['높이가','어항에 물을',30,60,6,'물의'],
    ['높이가','보관함에 액체를',40,80,10,'액체의'],
    ['높이가','원통형 용기에 물을',50,100,10,'물의'],
    ['높이가','기름통에 기름을',60,120,15,'기름의'],
    ['높이가','생수통에 물을',40,80,8,'물의'],
    ['높이가','음료수통에 음료수를',25,50,5,'음료수의'],
    ['깊이가','목욕탕에 물을',60,100,10,'물의'],
    ['깊이가','족욕기에 물을',30,50,5,'물의'],
    ['높이가','화병에 물을',20,40,4,'물의'],
    ['높이가','약통에 시럽을',10,20,2,'시럽의'],
    ['높이가','세제통에 세제를',25,50,5,'세제의'],
    ['높이가','샴푸통에 샴푸를',20,30,5,'샴푸의'],
    ['높이가','꿀단지에 꿀을',15,30,3,'꿀의'],
    ['높이가','항아리에 물을',60,100,10,'물의'],
    ['높이가','양동이에 물을',30,50,5,'물의'],
    ['높이가','대야에 물을',20,40,4,'물의'],
    ['높이가','비커에 물을',15,30,3,'물의'],
    ['높이가','실린더에 물을',20,40,4,'물의'],
    ['높이가','플라스크에 용액을',15,30,3,'용액의'],
    ['높이가','급수탑에 물을',120,200,20,'물의'],
    ['깊이가','저수조에 물을',100,180,20,'물의']
  ];


  ;


  ;


  T.push({
    id: 'coordb03', gen(R) {
      const mode = R.int(0, 2);
      const pName = R.pick(['A', 'B', 'C', 'P', 'Q', 'O']);
      const x = pName === 'O' && mode === 0 ? 0 : R.int(-12, 12);
      const y = pName === 'O' && mode === 0 ? 0 : R.int(-12, 12);
      if (mode === 0) {
        const correct = `$${pName}\\left(${x},\\;${y}\\right)$`;
        const wrongs = [
          `$${pName}\\left(${y},\\;${x}\\right)$`,
          `$${pName}\\left(${-x},\\;${y}\\right)$`,
          `$${pName}\\left(${x},\\;${-y}\\right)$`,
          `$${pName}\\left(${-x},\\;${-y}\\right)$`,
          `$${pName}\\left(${x + 1},\\;${y - 1}\\right)$`,
          `$${pName}\\left(${y - 1},\\;${x + 1}\\right)$`
        ];
        const ch = H.choices(R, correct, wrongs);
        const qStyle = R.int(0, 1);
        const qText = qStyle === 0
          ? `$x$좌표가 ${H.m(x, '이고')} $y$좌표가 $${y}$인 점 ${H.m(pName, '을를')} 기호로 바르게 나타낸 것을 고르세요.`
          : `다음 좌표평면 위의 점의 좌표를 기호로 바르게 나타낸 것을 고르세요.\n$x$좌표가 $${x}$, $y$좌표가 $${y}$인 점 $${pName}$`;
        return {
          question: qText, choices: ch.choices, answer: ch.answer,
          solution: `$x$좌표가 $${x}$, $y$좌표가 $${y}$인 점 $${pName}$를 기호로 나타내면 ${correct}이다.`
        };
      } else if (mode === 1) {
        const correct = `$x$좌표: $${x}$, $y$좌표: $${y}$`;
        const wrongs = [
          `$x$좌표: $${y}$, $y$좌표: $${x}$`,
          `$x$좌표: $${-x}$, $y$좌표: $${y}$`,
          `$x$좌표: $${x}$, $y$좌표: $${-y}$`,
          `$x$좌표: $${-x}$, $y$좌표: $${-y}$`,
          `$x$좌표: $${x + 1}$, $y$좌표: $${y}$`,
          `$x$좌표: $${x}$, $y$좌표: $${y - 1}$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `좌표평면 위의 점 $${pName}\\left(${x},\\;${y}\\right)$의 $x$좌표와 $y$좌표를 각각 바르게 구한 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `점 $${pName}\\left(${x},\\;${y}\\right)$의 $x$좌표는 $${x}$, $y$좌표는 $${y}$이다.`
        };
      } else {
        const askX = R.int(0, 1) === 0;
        const ans = askX ? x : y;
        const target = askX ? '$x$좌표' : '$y$좌표';
        return {
          question: `좌표평면 위의 점 $${pName}\\left(${x},\\;${y}\\right)$의 ${H.josa(target, '을를') ? target + '를' : target + '를'} 구하세요.`,
          answer: ans,
          solution: `점 $${pName}\\left(${x},\\;${y}\\right)$의 $x$좌표는 $${x}$, $y$좌표는 $${y}$이므로 구하는 값은 $${ans}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'coordb04', gen(R) {
      const onX = R.int(0, 1) === 0;
      const useFrac = R.int(0, 2) === 0;
      const hasName = R.int(0, 1) === 0;
      const pName = hasName ? R.pick(['A', 'B', 'C', 'P', 'Q']) : '';
      let vTex, vNegTex, vOtherTex;
      if (useFrac) {
        const d = R.pick([2, 3, 4, 5]);
        const n = R.pick([-9, -7, -5, -3, -1, 1, 3, 5, 7]);
        vTex = H.frac(n, d);
        vNegTex = H.frac(-n, d);
        vOtherTex = H.frac(n + d, d);
      } else {
        const v = R.int(-10, 10);
        vTex = String(v);
        vNegTex = String(v === 0 ? 1 : -v);
        vOtherTex = String(v + 2);
      }
      const axisName = onX ? '$x$축' : '$y$축';
      const coordName = onX ? '$x$좌표' : '$y$좌표';
      const xTex = onX ? vTex : '0';
      const yTex = onX ? '0' : vTex;
      const correct = `$${pName}\\left(${xTex},\\;${yTex}\\right)$`;
      const wrongs = [
        `$${pName}\\left(${yTex},\\;${xTex}\\right)$`,
        `$${pName}\\left(${onX ? vNegTex : '0'},\\;${onX ? '0' : vNegTex}\\right)$`,
        `$${pName}\\left(${vTex},\\;${vTex}\\right)$`,
        `$${pName}\\left(${vNegTex},\\;${vTex}\\right)$`,
        `$${pName}\\left(${onX ? vOtherTex : '0'},\\;${onX ? '0' : vOtherTex}\\right)$`,
        `$${pName}\\left(${onX ? '1' : vTex},\\;${onX ? vTex : '1'}\\right)$`
      ];
      const ch = H.choices(R, correct, wrongs);
      const boxMode = R.int(0, 2) === 0;
      const qCore = hasName
        ? `${axisName} 위에 있고 ${coordName}가 $${vTex}$인 점 $${pName}$`
        : `${axisName} 위에 있고 ${coordName}가 $${vTex}$인 점`;
      const question = boxMode
        ? `다음 좌표평면 위의 점의 좌표를 기호로 바르게 나타낸 것을 고르세요.\n${qCore}`
        : `${qCore}의 좌표를 바르게 구한 것을 고르세요.`;
      const zeroCoord = onX ? '$y$좌표가 $0$' : '$x$좌표가 $0$';
      return {
        question, choices: ch.choices, answer: ch.answer,
        solution: `${axisName} 위의 점은 ${zeroCoord}이므로 구하는 점의 좌표는 ${correct}이다.`
      };
    }
  });


  ;


  ;


  ;


  ;


  T.push({
    id: 'coordb09', gen(R) {
      const qGiven = R.int(1, 4);
      const sa = (qGiven === 1 || qGiven === 4) ? 1 : -1;
      const sb = (qGiven === 1 || qGiven === 2) ? 1 : -1;
      const p1 = R.pick(['P', 'A']);
      const p2 = p1 === 'P' ? R.pick(['Q', 'R', 'S', 'T', 'A']) : 'Q';
      const forms = [
        ['b', 'a', sb, sa],
        ['-a', 'b', -sa, sb],
        ['a', '-b', sa, -sb],
        ['-a', '-b', -sa, -sb],
        ['-b', '-a', -sb, -sa],
        ['b', '-a', sb, -sa],
        ['-b', 'a', -sb, sa]
      ];
      const [fx, fy, sx, sy] = R.pick(forms);
      const ansQ = sx > 0 ? (sy > 0 ? 1 : 4) : (sy > 0 ? 2 : 3);
      const askCh = R.int(0, 1) === 0;
      const saSign = sa > 0 ? '>' : '<', sbSign = sb > 0 ? '>' : '<';
      const sxSign = sx > 0 ? '>' : '<', sySign = sy > 0 ? '>' : '<';
      if (askCh) {
        const correct = `제$${ansQ}$사분면`;
        const wrongs = [1, 2, 3, 4].filter(k => k !== ansQ).map(k => `제$${k}$사분면`).concat(['어느 사분면에도 속하지 않는다']);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `점 $${p1}\\left(a,\\;b\\right)$가 제$${qGiven}$사분면 위의 점일 때, 점 $${p2}\\left(${fx},\\;${fy}\\right)$는 어느 사분면 위의 점인지 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `점 $${p1}\\left(a,\\;b\\right)$가 제$${qGiven}$사분면 위의 점이므로 $a${saSign}0$, $b${sbSign}0$이다. 따라서 $${fx}${sxSign}0$, $${fy}${sySign}0$이므로 점 $${p2}\\left(${fx},\\;${fy}\\right)$는 제$${ansQ}$사분면 위의 점이다.`
        };
      } else {
        return {
          question: `점 $${p1}\\left(a,\\;b\\right)$가 제$${qGiven}$사분면 위의 점일 때, 점 $${p2}\\left(${fx},\\;${fy}\\right)$는 제$k$사분면 위의 점입니다. $k$의 값을 구하세요.`,
          answer: ansQ,
          solution: `점 $${p1}\\left(a,\\;b\\right)$가 제$${qGiven}$사분면 위의 점이므로 $a${saSign}0$, $b${sbSign}0$이다. 따라서 $${fx}${sxSign}0$, $${fy}${sySign}0$이므로 점 $${p2}\\left(${fx},\\;${fy}\\right)$는 제$${ansQ}$사분면 위의 점이고 $k=${ansQ}$이다.`
        };
      }
    }
  });


  T.push({
    id: 'coordb10', gen(R) {
      const cases = [

        ['\\left(-a,\\;b\\right)', 2, 1, 1, '\\left(ab,\\;a+b\\right)', 1, 1, '$-a<0$, $b>0$이므로 $a>0$, $b>0$이다. 따라서 $ab>0$, $a+b>0$'],
        ['P\\left(a,\\;b\\right)', 3, -1, -1, 'Q\\left(ab,\\;a+b\\right)', 1, -1, '$a<0$, $b<0$이므로 $ab>0$, $a+b<0$'],
        ['\\left(-a,\\;b\\right)', 3, 1, -1, '\\left(ab,\\;a-b\\right)', -1, 1, '$-a<0$, $b<0$이므로 $a>0$, $b<0$이다. 따라서 $ab<0$, $a-b>0$'],
        ['\\left(a,\\;b\\right)', 4, 1, -1, '\\left(a-b,\\;ab\\right)', 1, -1, '$a>0$, $b<0$이므로 $a-b>0$, $ab<0$'],
        ['P\\left(a,\\;b\\right)', 4, 1, -1, 'A\\left(ab,\\;a-b\\right)', -1, 1, '$a>0$, $b<0$이므로 $ab<0$, $a-b>0$'],
        ['\\left(-a,\\;b\\right)', 2, 1, 1, '\\left(-\\frac{a}{b},\\;b\\right)', -1, 1, '$-a<0$, $b>0$이므로 $a>0$, $b>0$이다. 따라서 $-\\frac{a}{b}<0$, $b>0$'],
        ['P\\left(a,\\;b\\right)', 2, -1, 1, 'Q\\left(a-b,\\;ab\\right)', -1, -1, '$a<0$, $b>0$이므로 $a-b<0$, $ab<0$'],
        ['P\\left(a,\\;b\\right)', 2, -1, 1, 'Q\\left(ab,\\;b-a\\right)', -1, 1, '$a<0$, $b>0$이므로 $ab<0$, $b-a>0$'],
        ['P\\left(a,\\;b\\right)', 1, 1, 1, 'Q\\left(-ab,\\;a+b\\right)', -1, 1, '$a>0$, $b>0$이므로 $-ab<0$, $a+b>0$'],
        ['\\left(a,\\;-b\\right)', 2, -1, -1, '\\left(a+b,\\;ab\\right)', -1, 1, '$a<0$, $-b>0$이므로 $a<0$, $b<0$이다. 따라서 $a+b<0$, $ab>0$'],
        ['\\left(a,\\;-b\\right)', 4, 1, 1, '\\left(a+b,\\;-ab\\right)', 1, -1, '$a>0$, $-b<0$이므로 $a>0$, $b>0$이다. 따라서 $a+b>0$, $-ab<0$'],
        ['\\left(-a,\\;-b\\right)', 1, -1, -1, '\\left(a+b,\\;-ab\\right)', -1, -1, '$-a>0$, $-b>0$이므로 $a<0$, $b<0$이다. 따라서 $a+b<0$, $-ab<0$'],
        ['P\\left(a,\\;b\\right)', 3, -1, -1, 'Q\\left(\\frac{a}{b},\\;a+b\\right)', 1, -1, '$a<0$, $b<0$이므로 $\\frac{a}{b}>0$, $a+b<0$'],
        ['P\\left(a,\\;b\\right)', 4, 1, -1, 'Q\\left(\\frac{b}{a},\\;b-a\\right)', -1, -1, '$a>0$, $b<0$이므로 $\\frac{b}{a}<0$, $b-a<0$']
      ];
      const [gTex, qGiven, , , tTex, sx, sy, desc] = R.pick(cases);
      const ansQ = sx > 0 ? (sy > 0 ? 1 : 4) : (sy > 0 ? 2 : 3);
      const correct = `제$${ansQ}$사분면`;
      const wrongs = [1, 2, 3, 4].filter(k => k !== ansQ).map(k => `제$${k}$사분면`).concat(['어느 사분면에도 속하지 않는다']);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `점 $${gTex}$가 제$${qGiven}$사분면 위의 점일 때, 점 $${tTex}$는 제몇 사분면 위의 점인지 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `점 $${gTex}$가 제$${qGiven}$사분면 위의 점이므로 ${desc}이다. 따라서 점 $${tTex}$는 제$${ansQ}$사분면 위의 점이다.`
      };
    }
  });


  T.push({
    id: 'coordb11', gen(R) {
      const sa = R.pick([1, -1]), sb = R.pick([1, -1]);
      const cond = `$a${sa > 0 ? '>' : '<'}0$, $b${sb > 0 ? '>' : '<'}0$`;
      const forms = [
        ['a', 'b', sa, sb],
        ['b', 'a', sb, sa],
        ['-a', 'b', -sa, sb],
        ['a', '-b', sa, -sb],
        ['-a', '-b', -sa, -sb],
        ['-b', '-a', -sb, -sa],
        ['-b', 'a', -sb, sa],
        ['b', '-a', sb, -sa]
      ];
      const [fx, fy, sx, sy] = R.pick(forms);
      const ansQ = sx > 0 ? (sy > 0 ? 1 : 4) : (sy > 0 ? 2 : 3);
      const correct = `제$${ansQ}$사분면`;
      const wrongs = [1, 2, 3, 4].filter(k => k !== ansQ).map(k => `제$${k}$사분면`).concat(['어느 사분면에도 속하지 않는다']);
      const ch = H.choices(R, correct, wrongs);
      return {
        question: `${cond}일 때, 점 $\\left(${fx},\\;${fy}\\right)$는 어느 사분면 위에 있는지 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `${cond}이므로 $${fx}${sx > 0 ? '>' : '<'}0$, $${fy}${sy > 0 ? '>' : '<'}0$이다. 따라서 점 $\\left(${fx},\\;${fy}\\right)$는 제$${ansQ}$사분면 위에 있다.`
      };
    }
  });


  ;


  ;


  ;


  T.push({
    id: 'coordb15', gen(R) {
      const mode = R.int(0, 1);
      const who = R.pick(NAMES);
      const whoJ = H.josa(who, '이가') ? who + '이가' : who + '가';
      if (mode === 0) {
        const sc = R.pick(SC119);
        const stepX = R.pick([10, 20]);
        const maxIdx = 6;
        const kIdx = R.int(2, 3);
        const s1 = R.pick([100, 150]);
        const s2 = s1 + R.pick([50, 100]);
        const yKnee = kIdx * s1;
        const yMax = yKnee + (maxIdx - kIdx) * s2;
        const askIdx = R.pick([1, 2, 3, 4, 5].filter(i => (i <= kIdx ? i * s1 : yKnee + (i - kIdx) * s2) % 100 === 0));
        const askX = askIdx * stepX;
        const ansY = askIdx <= kIdx ? askIdx * s1 : yKnee + (askIdx - kIdx) * s2;
        const ticksX = [], ticksY = [];
        for (let i = 1; i <= maxIdx; i++) ticksX.push(i * stepX);
        for (let y = 100; y <= yMax; y += 100) ticksY.push(y);
        const fig = {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, (maxIdx + 0.8) * stepX], yRange: [0, yMax + 80],
            grid: { xStep: stepX, yStep: 100 },
            axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
            ticks: { x: ticksX, y: ticksY },
            polylines: [{ points: [[0, 0], [kIdx * stepX, yKnee], [maxIdx * stepX, yMax]], strokeWidth: 2 }]
          }
        };
        return {
          scene: who + ' ' + sc[0],
          question: `다음 그림은 ${whoJ} $x$분 동안 ${sc[0]} 때, ${sc[1]}라 하고 두 변수 $x$, $y$ 사이의 관계를 그래프로 나타낸 것입니다. $${askX}$분 동안 ${sc[2]} 때, ${sc[3]} 구하세요.`,
          figure: fig, answer: ansY,
          solution: `그래프에서 $x=${askX}$일 때 $y=${ansY}$이므로 $${askX}$분 동안 ${sc[2]} 때 소모되는 열량은 $${ansY}$kcal이다.`
        };
      } else {
        const y1 = R.pick([10, 15]);
        const y2 = y1 + R.pick([0, 5]);
        const y3 = y2 + R.pick([10, 15]);
        const pts = [[0, 0], [1, y1], [2, y2], [3, y3], [4, 0]];
        const askT = R.pick([1, 2, 3]);
        const ansY = pts[askT][1];
        const vehs = ['자전거 여행을','도보 여행을','인라인스케이트 주행을','전동 카트 주행을','마라톤 연습을','산책로 왕복을'];
        const veh = R.pick(vehs);
        const fig = {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, 4.5], yRange: [0, 40],
            grid: { xStep: 0.5, yStep: 5 },
            axes: { xLabel: 'x(시간)', yLabel: 'y(km)', showOrigin: true },
            ticks: { x: [1, 2, 3, 4], y: [10, 20, 30] },
            polylines: [{ points: pts, strokeWidth: 2 }]
          }
        };
        return {
          scene: who + ' ' + veh,
          question: `다음 그림은 ${whoJ} 직선 도로로 ${veh} 하는 동안 걸린 시간 $x$시간과 출발 장소로부터의 거리 $y$km 사이의 관계를 나타낸 그래프입니다. 출발 후 $${askT}$시간일 때 출발 장소로부터 떨어진 거리는 몇 km인지 구하세요.`,
          figure: fig, answer: ansY,
          solution: `그래프에서 $x=${askT}$일 때 $y=${ansY}$이므로 출발 후 $${askT}$시간일 때 출발 장소로부터의 거리는 $${ansY}$km이다.`
        };
      }
    }
  });


  T.push({
    id: 'coordb16', gen(R) {
      const who = R.pick(NAMES);
      const whoJ = H.josa(who, '이가') ? who + '이가' : who + '가';
      const [place, unit, dMin, dMax, dStep] = R.pick(PLACES);
      const steps = Math.round((dMax - dMin) / dStep);
      const dist = Number((dMin + R.int(0, steps) * dStep).toFixed(1));
      const t1 = R.pick([5, 10, 15, 20, 25, 30, 40]);
      const stay = R.pick([10, 20, 30, 40, 60, 80, 90, 140]);
      const t2 = t1 + stay;
      const back = R.pick([3, 5, 6, 10, 15, 20, 30, 40]);
      const t3 = t2 + back;

      const askType = R.int(0, 3);
      const fig = {
        tool: 'drawCoordPlaneK12',
        input: {
          xRange: [0, Math.ceil(t3 * 1.15)], yRange: [0, Number((dist * 1.25).toFixed(2))],
          axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
          ticks: { x: [t1, t2, t3], y: [dist] },
          polylines: [{ points: [[0, 0], [t1, dist], [t2, dist], [t3, 0]], strokeWidth: 2 }],
          dropLines: [{ x: t1, y: dist, toX: true, toY: true }, { x: t2, y: dist, toX: true, toY: false }]
        }
      };

      let qAsk, ans, sol;
      const placeRo = H.josa(place, '으로');
      if (askType === 0) {
        qAsk = `${whoJ} 집에서 출발한 지 몇 분 후에 ${place}에 도착하였는지 구하세요.`;
        ans = t1;
        sol = `집으로부터의 거리가 $${dist}$${unit}가 되는 시각은 출발한 지 $${t1}$분 후이므로 $${t1}$분 후에 ${place}에 도착하였다.`;
      } else if (askType === 1) {
        qAsk = `${whoJ} ${place}에 몇 분 동안 머물렀는지 구하세요.`;
        ans = stay;
        sol = `거리가 $${dist}$${unit}로 일정하게 유지된 구간은 $${t1}$분부터 $${t2}$분까지이므로 머문 시간은 $${t2}-${t1}=${stay}$분이다.`;
      } else if (askType === 2) {
        qAsk = `${whoJ} ${place}에서 출발하여 집으로 돌아오는 데 걸린 시간은 몇 분인지 구하세요.`;
        ans = back;
        sol = `${place}에서 집으로 돌아온 구간은 $${t2}$분부터 $${t3}$분까지이므로 걸린 시간은 $${t3}-${t2}=${back}$분이다.`;
      } else {
        qAsk = `$x=${t1}$일 때, $y$의 값을 구하세요.`;
        ans = dist;
        sol = `그래프에서 $x=${t1}$일 때 $y=${dist}$이다.`;
      }

      return {
        scene: `${who} - ${place}`,
        question: `다음 그림은 ${whoJ} 집에서 거리가 $${dist}$${unit}인 ${place}${placeRo} 갔다가 돌아올 때, 집에서 출발한 지 $x$분 후 집으로부터의 거리를 $y$${unit}라 하고 두 변수 $x$, $y$ 사이의 관계를 그래프로 나타낸 것입니다. ${qAsk}`,
        figure: fig, answer: ans, solution: sol
      };
    }
  });


  T.push({
    id: 'coordb17', gen(R) {
      const twoHumps = R.int(0, 1) === 1;
      const who = R.pick(NAMES);
      const whoJ = H.josa(who, '이가') ? who + '이가' : who + '가';
      if (!twoHumps) {
        const sc = R.pick(SC130);
        const v = R.pick([20, 30, 40, 50, 60, 80]);
        const t1 = R.pick([10, 15, 20, 25, 30, 35]);
        const dur = R.pick([20, 25, 30, 35, 40, 50, 60]);
        const t2 = t1 + dur;
        const t3 = t2 + R.pick([10, 15, 20, 25, 30]);
        const fig = {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, Math.ceil(t3 * 1.15)], yRange: [0, Math.ceil(v * 1.25)],
            axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
            ticks: { x: [t1, t2, t3], y: [v] },
            polylines: [{ points: [[0, 0], [t1, v], [t2, v], [t3, 0]], strokeWidth: 2 }],
            dropLines: [{ x: t1, y: v, toX: true, toY: true }, { x: t2, y: v, toX: true, toY: false }]
          }
        };
        return {
          scene: `${who} - ${sc[0]}`,
          question: `다음 그래프는 ${whoJ} ${sc[0]} 때, 경과 시간에 따른 ${sc[1]}를 나타낸 것입니다. $x$분 후 ${sc[2]}라 할 때, ${sc[3]} 몇 분 동안 일정했는지 구하세요.`,
          figure: fig, answer: dur,
          solution: `속력이 시속 $${v}$km로 일정한 구간은 $${t1}$분부터 $${t2}$분까지이므로 $${t2}-${t1}=${dur}$분 동안 일정했다.`
        };
      } else {
        const dests = ['주말농장','할머니 댁','캠핑장','수목원','휴양림','민속촌','박물관','과학관','해수욕장','생태공원'];
        const dest = R.pick(dests);
        const scale = R.pick([1, 5]);
        const t1 = R.int(2, 4) * scale;
        const d1 = R.int(2, 4) * scale;
        const t2 = t1 + d1;
        const t3 = t2 + R.int(2, 4) * scale;
        const t4 = t3 + (scale === 1 ? 1 : 0);
        const t5 = t4 + R.int(2, 3) * scale;
        const d2 = R.int(2, 3) * scale;
        const t6 = t5 + d2;
        const t7 = t6 + R.int(2, 3) * scale;
        const v1 = R.pick([60, 70, 75, 80]);
        const v2 = R.pick([40, 45, 50]);
        const pts = [[0, 0], [t1, v1], [t2, v1], [t3, 0]];
        if (t4 > t3) pts.push([t4, 0]);
        pts.push([t5, v2], [t6, v2], [t7, 0]);
        const ticksX = t4 > t3 ? [t1, t2, t3, t4, t5, t6, t7] : [t1, t2, t3, t5, t6, t7];
        const fig = {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, Math.ceil(t7 * 1.15)], yRange: [0, Math.ceil(v1 * 1.25)],
            axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
            ticks: { x: ticksX, y: [v2, v1] },
            polylines: [{ points: pts, strokeWidth: 2 }],
            dropLines: [
              { x: t1, y: v1, toX: true, toY: true },
              { x: t2, y: v1, toX: true, toY: false },
              { x: t5, y: v2, toX: true, toY: true },
              { x: t6, y: v2, toX: true, toY: false }
            ]
          }
        };
        const ans = d1 + d2;
        return {
          scene: `${who}네 가족 - ${dest}`,
          question: `다음 그래프는 ${who}네 가족이 자동차를 타고 집에서 출발하여 ${dest}에 도착할 때까지 시간에 따른 속력의 변화를 나타낸 것입니다. $x$분 후 자동차의 속력을 시속 $y$km라고 할 때, 집에서 출발하여 ${dest}에 도착할 때까지 자동차의 속력이 일정하게 유지된 시간은 모두 몇 분 동안인지 구하세요. (단, 정지해 있는 시간은 제외합니다.)`,
          figure: fig, answer: ans,
          solution: `속력이 시속 $${v1}$km로 일정하게 유지된 시간은 $${t2}-${t1}=${d1}$분이고, 시속 $${v2}$km로 일정하게 유지된 시간은 $${t6}-${t5}=${d2}$분이다. 따라서 모두 $${d1}+${d2}=${ans}$분 동안이다.`
        };
      }
    }
  });


  ;


  T.push({
    id: 'coordb19', gen(R) {
      const [hWord, cDesc, , , yStep, lWord] = R.pick(SC143);
      const yMax = yStep * 5;
      const flatIdx = R.pick([1, 2, 3]);
      const yFlat = flatIdx * yStep;
      const xStep = R.pick([2, 3, 5]);
      const t1 = xStep;
      const t2 = xStep * 4;
      const t3 = xStep * 7;
      const pts = [
        [0, 0],
        [t1, yFlat],
        [t2, yFlat],
        [xStep * 5, yFlat + (yMax - yFlat) * 0.2],
        [xStep * 6, yFlat + (yMax - yFlat) * 0.55],
        [t3, yMax]
      ];
      const ticksX = [1, 2, 3, 4, 5, 6, 7].map(k => k * xStep);
      const ticksY = [1, 2, 3, 4, 5].map(k => k * yStep);
      const fig = {
        tool: 'drawCoordPlaneK12',
        input: {
          xRange: [0, xStep * 7.8], yRange: [0, yMax + yStep * 0.8],
          grid: { xStep, yStep },
          axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
          ticks: { x: ticksX, y: ticksY },
          polylines: [{ points: pts, strokeWidth: 2 }]
        }
      };
      const askHeight = R.int(0, 1) === 0;
      const ans = askHeight ? yFlat : t2 - t1;
      const qAsk = askHeight
        ? `경과 시간 $${t1}$분부터 $${t2}$분까지는 ${lWord} 높이가 몇 cm로 일정한지 구하세요.`
        : `${lWord} 높이가 $${yFlat}$cm로 일정하게 유지된 시간은 몇 분 동안인지 구하세요.`;
      const sol = askHeight
        ? `그래프에서 경과 시간 $${t1}$분부터 $${t2}$분까지 $y=${yFlat}$로 일정하므로 ${lWord} 높이는 $${yFlat}$cm로 일정하다.`
        : `${lWord} 높이가 $${yFlat}$cm로 일정한 구간은 경과 시간 $${t1}$분부터 $${t2}$분까지이므로 $${t2}-${t1}=${t2 - t1}$분 동안이다.`;
      return {
        scene: `${cDesc} (${yMax}cm)`,
        question: `${hWord} $${yMax}$cm인 ${cDesc} 채우려고 합니다. 경과 시간 $x$분에 따른 ${lWord} 높이를 $y$cm라 할 때, $x$와 $y$ 사이의 관계를 그래프로 나타내면 다음 그림과 같습니다. ${qAsk}`,
        figure: fig, answer: ans, solution: sol
      };
    }
  });


  ;

  return {
    unit: 'm1_coord',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["coordb03","coordb04","coordb09","coordb11","coordb15","coordb16","coordb17","coordb19"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); R(g); }; })(REGISTER), H);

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
    id: 'c1m1coordn113', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const a = R.nz(-9, 9), b = R.int(2, 5), c = R.pick([1, 2, 3, 4, 5, 7]);
        const v = b === 1 ? String(a) : H.frac(a, b);
        const pt = R.pick(['A', 'B', 'C', 'P']);
        const cor = `$${pt}\\left(${v}\\right)$`;
        const w = [
          `$${pt}\\left(${H.frac(-a, b)}\\right)$`, `$${pt}\\left(${H.frac(b, a)}\\right)$`,
          `$${pt}\\left(${H.frac(a + b, b)}\\right)$`, `$${pt}\\left(${H.frac(a - b, b)}\\right)$`,
          `$${pt}\\left(${a}\\right)$`, `$${pt}\\left(${-a}\\right)$`, `$${pt}\\left(${H.frac(a + c, b)}\\right)$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `수직선 위의 점 $${pt}$에 대응하는 수가 $${v}$일 때, 점 $${pt}$의 좌표를 기호로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `점 $${pt}$에 대응하는 수가 $${v}$이므로 기호로 나타내면 ${cor}이다.`
        };
      }
      if (m === 1) {
        const a = R.int(-8, 2), d = R.int(2, 9), dir = R.int(0, 1);
        const ans = dir ? a + d : a - d;
        const word = dir ? '오른쪽' : '왼쪽';
        return {
          question: `수직선 위에서 좌표가 $${a}$인 점으로부터 ${word}으로 $${d}$만큼 떨어진 점의 좌표를 구하세요.`,
          answer: ans,
          solution: `$${a}$에서 ${word}으로 $${d}$만큼 이동한 수는 $${a}${dir ? '+' : '-'}${d}=${ans}$이다.`
        };
      }
      const a = R.int(-7, 2), k = R.int(1, 5), b = a + 2 * k, mid = a + k;
      return {
        question: `수직선 위의 두 점 $A(${a})$, $B(${b})$에 대하여 두 점으로부터 같은 거리에 있는 점의 좌표를 구하세요.`,
        answer: mid,
        solution: `두 점 $A(${a})$, $B(${b})$의 한가운데에 있는 점의 좌표는 $\\frac{${H.par(a)}+${H.par(b)}}{2}=${mid}$이다.`
      };
    }
  });
  T.push({
    id: 'c2m1coordn114', gen(R) {
      const m = R.int(0, 2), x = R.nz(-12, 12), y = R.nz(-12, 12);
      if (m === 0) {
        const pt = R.pick(['A', 'B', 'P', 'Q']);
        const cor = `$${pt}(${x}, ${y})$`;
        const w = [
          `$${pt}(${y}, ${x})$`, `$${pt}(${-x}, ${y})$`, `$${pt}(${x}, ${-y})$`,
          `$${pt}(${-x}, ${-y})$`, `$${pt}(${x + 1}, ${y})$`, `$${pt}(0, ${x})$`, `$${pt}(${y}, 0)$`
        ];
        const ch = H.choices(R, cor, w);
        return {
          question: `좌표평면 위에서 $x$좌표가 $${x}$이고 $y$좌표가 $${y}$인 점 $${pt}$를 기호로 바르게 나타낸 것을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$x$좌표가 $${x}$, $y$좌표가 $${y}$인 점 $${pt}$는 ${cor}로 나타낸다.`
        };
      }
      if (m === 1) {
        const askX = R.int(0, 1);
        const ans = askX ? x : y;
        return {
          question: `좌표평면 위의 점 $P(${x}, ${y})$의 $${askX ? 'x' : 'y'}$좌표를 구하세요.`,
          answer: ans,
          solution: `점 $P(${x}, ${y})$의 $x$좌표는 $${x}$, $y$좌표는 $${y}$이므로 구하는 값은 $${ans}$이다.`
        };
      }
      const op = R.int(0, 1);
      const ans = op ? x + y : x - y;
      return {
        question: `좌표평면 위의 점 $P(${x}, ${y})$의 $x$좌표를 $a$, $y$좌표를 $b$라 할 때, $a${op ? '+' : '-'}b$의 값을 구하세요.`,
        answer: ans,
        solution: `$a=${x}$, $b=${y}$이므로 $a${op ? '+' : '-'}b=${H.par(x)}${op ? '+' : '-'}${H.par(y)}=${ans}$이다.`
      };
    }
  });
  T.push({
    id: 'c1m1coordn115', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const isX = R.int(0, 1), n = R.nz(-9, 9), d = R.int(1, 5);
        const v = H.frac(n, d);
        const cor = isX ? `$\\left(${v}, 0\\right)$` : `$\\left(0, ${v}\\right)$`;
        const w = [
          isX ? `$\\left(0, ${v}\\right)$` : `$\\left(${v}, 0\\right)$`,
          `$\\left(${v}, ${v}\\right)$`,
          isX ? `$\\left(${H.frac(-n, d)}, 0\\right)$` : `$\\left(0, ${H.frac(-n, d)}\\right)$`,
          `$\\left(${H.frac(-n, d)}, ${v}\\right)$`,
          `$\\left(${v}, 1\\right)$`, `$\\left(1, ${v}\\right)$`
        ];
        const ch = H.choices(R, cor, w);
        const axis = isX ? 'x' : 'y';
        return {
          question: `$${axis}$축 위에 있고 $${axis}$좌표가 $${v}$인 점의 좌표를 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `$${axis}$축 위의 점은 $${isX ? 'y' : 'x'}$좌표가 $0$이므로 구하는 점의 좌표는 ${cor}이다.`
        };
      }
      if (m === 1) {
        const isX = R.int(0, 1), a = R.nz(-5, 5), k = R.nz(-8, 8);
        const b = -a * k, c = R.nz(-9, 9);
        const expr = H.poly([[a, 'a'], [b, '']]);
        const pt = isX ? `(${c}, ${expr})` : `(${expr}, ${c})`;
        const axis = isX ? 'x' : 'y';
        return {
          question: `점 $${pt}$${H.josa(pt, '이가')} $${axis}$축 위의 점일 때, 상수 $a$의 값을 구하세요.`,
          answer: k,
          solution: `$${axis}$축 위의 점은 $${isX ? 'y' : 'x'}$좌표가 $0$이므로 $${expr}=0$에서 $a=${k}$이다.`
        };
      }
      const a = R.nz(-8, 8), b = R.nz(-8, 8), c = R.nz(-9, 9), d = R.nz(-9, 9);
      const e1 = H.poly([[1, 'a'], [-a, '']]), e2 = H.poly([[1, 'b'], [-b, '']]);
      return {
        question: `점 $A(${c}, ${e1})$는 $x$축 위의 점이고, 점 $B(${e2}, ${d})$는 $y$축 위의 점일 때, $a+b$의 값을 구하세요.`,
        answer: a + b,
        solution: `$x$축 위의 점의 $y$좌표는 $0$이므로 $${e1}=0$에서 $a=${a}$이고, $y$축 위의 점의 $x$좌표는 $0$이므로 $${e2}=0$에서 $b=${b}$이다. 따라서 $a+b=${a + b}$이다.`
      };
    }
  });
  ;
  T.push({
    id: 'c1m1coordn117', gen(R) {
      const m = R.int(0, 2);
      if (m === 0) {
        const q = R.int(1, 4);
        const sx = (q === 1 || q === 4) ? 1 : -1;
        const sy = (q === 1 || q === 2) ? 1 : -1;
        const x = sx * R.int(1, 15), y = sy * R.int(1, 15);
        return {
          question: `점 $P(${x}, ${y})$는 제몇 사분면 위의 점인지 구하세요.\n(숫자만 쓰세요.)`,
          answer: q,
          solution: `$x$좌표가 ${sx > 0 ? '양수' : '음수'}이고 $y$좌표가 ${sy > 0 ? '양수' : '음수'}이므로 제$${q}$사분면 위의 점이다.`
        };
      }
      if (m === 1) {
        const q = R.int(1, 4);
        const S = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
        const mk = (s, k) => `$\\left(${s[0] * R.int(1, 9) + k}, ${s[1] * R.int(1, 9) + k * s[1]}\\right)$`;
        const cor = mk(S[q - 1], 0);
        const w = [];
        for (let i = 0; i < 4; i++) if (i !== q - 1) w.push(mk(S[i], 0), mk(S[i], i + 1));
        w.push(`$(0, ${R.nz(-8, 8)})$`, `$(${R.nz(-8, 8)}, 0)$`);
        const ch = H.choices(R, cor, w);
        return {
          question: `다음 중 제$${q}$사분면 위의 점을 고르세요.`,
          choices: ch.choices, answer: ch.answer,
          solution: `제$${q}$사분면 위의 점은 ${cor}이다.`
        };
      }
      const isX = R.int(0, 1), v = R.int(-9, 9);
      const cor = isX ? `$(${v}, 0)$` : `$(0, ${v})$`;
      const a = R.int(1, 9), b = R.int(1, 9), c = R.int(1, 9), d = R.int(1, 9);
      const w = [
        `$(${a}, ${b})$`, `$(${-a}, ${b})$`, `$(${-c}, ${-d})$`, `$(${c}, ${-d})$`,
        `$(${a + 1}, ${b + 1})$`, `$(${-a - 1}, ${b + 1})$`
      ];
      const ch = H.choices(R, cor, w);
      return {
        question: `다음 중 어느 사분면에도 속하지 않는 점을 고르세요.`,
        choices: ch.choices, answer: ch.answer,
        solution: `좌표축 위의 점이나 원점은 어느 사분면에도 속하지 않으므로 ${cor}이다.`
      };
    }
  });
  T.push({
    id: 'c1m1coordn118', gen(R) {
      const q1 = R.int(1, 4);
      const S = [[1, 1], [-1, 1], [-1, -1], [1, -1]][q1 - 1];
      const invX = R.int(0, 1) ? -1 : 1, invY = R.int(0, 1) ? -1 : 1;
      const sa = S[0] * invX, sb = S[1] * invY;
      const p1 = `(${invX < 0 ? '-a' : 'a'}, ${invY < 0 ? '-b' : 'b'})`;
      const m = R.int(0, 2);
      let p2, x2, y2;
      if (m === 0) {
        const t = R.int(0, 3);
        if (t === 0) { p2 = `(a, -b)`; x2 = sa; y2 = -sb; }
        else if (t === 1) { p2 = `(-a, b)`; x2 = -sa; y2 = sb; }
        else if (t === 2) { p2 = `(b, a)`; x2 = sb; y2 = sa; }
        else { p2 = `(-b, -a)`; x2 = -sb; y2 = -sa; }
      } else if (m === 1) {
        if (sa === sb) { p2 = `(ab, a+b)`; x2 = sa * sb; y2 = sa; }
        else { p2 = `(ab, a-b)`; x2 = sa * sb; y2 = sa; }
      } else {
        const neg = R.int(0, 1);
        p2 = `\\left(${neg ? '-' : ''}\\frac{a}{b}, ${neg ? 'a' : '-b'}\\right)`;
        x2 = (neg ? -1 : 1) * sa * sb;
        y2 = neg ? sa : -sb;
      }
      const q2 = x2 > 0 ? (y2 > 0 ? 1 : 4) : (y2 > 0 ? 2 : 3);
      return {
        question: `점 $${p1}$${H.josa(p1, '이가')} 제$${q1}$사분면 위의 점일 때, 점 $${p2}$는 제몇 사분면 위의 점인지 구하세요.\n(숫자만 쓰세요.)`,
        answer: q2,
        solution: `점 $${p1}$${H.josa(p1, '이가')} 제$${q1}$사분면 위의 점이므로 $a${sa > 0 ? '>0' : '<0'}$, $b${sb > 0 ? '>0' : '<0'}$이다. 따라서 점 $${p2}$의 $x$좌표는 ${x2 > 0 ? '양수' : '음수'}, $y$좌표는 ${y2 > 0 ? '양수' : '음수'}이므로 제$${q2}$사분면 위의 점이다.`
      };
    }
  });
  T.push({
    id: 'c1m1coordn119', gen(R) {
      const m = R.int(0, 2);
      const sa = R.int(0, 1) ? 1 : -1, sb = R.int(0, 1) ? 1 : -1;
      let cond, p, x, y;
      if (m === 0) {
        cond = `$a${sa > 0 ? '>0' : '<0'}$, $b${sb > 0 ? '>0' : '<0'}$`;
        const t = R.int(0, 2);
        if (t === 0) { p = `(-b, -a)`; x = -sb; y = -sa; }
        else if (t === 1) { p = `(a, -b)`; x = sa; y = -sb; }
        else { p = `(-a, b)`; x = -sa; y = sb; }
      } else if (m === 1) {
        const sb2 = -sa;
        const ineq = sa < sb2 ? (R.int(0, 1) ? 'a-b<0' : 'a<b') : (R.int(0, 1) ? 'a-b>0' : 'a>b');
        cond = `$${ineq}$, $ab<0$`;
        const t = R.int(0, 1);
        if (t === 0) { p = `(a, b)`; x = sa; y = sb2; }
        else { p = `(-a+b, -b)`; x = -sa; y = -sb2; }
      } else {
        const sb2 = sa;
        const ineq = sa > 0 ? (R.int(0, 1) ? 'a+b>0' : '-a-b<0') : (R.int(0, 1) ? 'a+b<0' : '-a-b>0');
        cond = `$${ineq}$, $ab>0$`;
        const t = R.int(0, 1);
        if (t === 0) { p = `(a, b)`; x = sa; y = sb2; }
        else { p = `(a, -b)`; x = sa; y = -sb2; }
      }
      const q = x > 0 ? (y > 0 ? 1 : 4) : (y > 0 ? 2 : 3);
      return {
        question: `${cond}일 때, 점 $${p}$는 제몇 사분면 위의 점인지 구하세요.\n(숫자만 쓰세요.)`,
        answer: q,
        solution: `주어진 조건에서 점 $${p}$의 $x$좌표는 ${x > 0 ? '양수' : '음수'}, $y$좌표는 ${y > 0 ? '양수' : '음수'}이므로 제$${q}$사분면 위의 점이다.`
      };
    }
  });
  ;
  return { unit: 'm1_coord', types: T, make(typeId, seed) { const t = T.find(x => x.id === typeId); return t.gen(H.rng(seed)); } };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c1m1coordn113","c2m1coordn114","c1m1coordn115","c1m1coordn117","c1m1coordn118","c1m1coordn119"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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
    id: 'c2m1coordn121',
    gen(R) {
      const mode = R.int(0, 2);
      const labels = ['①', '②', '③', '④', '⑤'];
      if (mode === 0) {
        const s = R.int(3, 15);
        const xs = [s, s + 1, s + 2, s + 3, s + 4];
        const ys = xs.map(x => H.divisors(x).length);
        const idx = R.int(0, 4);
        const wrongVal = R.pick([1, 2, 3, 4, 5, 6].filter(v => v !== ys[idx]));
        const pts = xs.map((x, i) => ({ x, y: i === idx ? wrongVal : ys[i], r: 3 }));
        const ch = H.choices(R, String(xs[idx]), xs.filter((_, i) => i !== idx).map(String));
        return {
          question: `자연수 $x$의 약수의 개수를 ${H.m('y', '으로')} 할 때, $x$의 값이 $${xs.join('$, $')}$인 경우의 순서쌍 ${H.m('(x, y)', '을를')} 좌표평면 위에 나타낸 것입니다. 그래프에서 잘못 찍힌 점의 $x$좌표를 고르세요.`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [0, s + 5], yRange: [0, 7],
              grid: { xStep: 1, yStep: 1 },
              axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
              ticks: { x: xs, y: [1, 2, 3, 4, 5, 6] },
              points: pts
            }
          },
          choices: ch.choices.map(c => `$${c}$`),
          answer: ch.answer,
          solution: `자연수 $x$의 값이 $${xs.join('$, $')}$일 때 약수의 개수 $y$는 각각 $${ys.join('$, $')}$이다. 따라서 $x=${xs[idx]}$일 때의 점은 $(${xs[idx]}, ${wrongVal})$이 아니라 $(${xs[idx]}, ${ys[idx]})$이어야 하므로 잘못 찍힌 점의 $x$좌표는 $${xs[idx]}$이다.`
        };
      }
      if (mode === 1) {
        const v = R.int(3, 9);
        const r = R.int(0, v - 1);
        const d = 5 * v + r;
        const xs = [0, 1, 2, 3, 4, 5];
        const ys = xs.map(x => d - v * x);
        const idx = R.int(1, 5);
        const wands = [ys[idx] + v, ys[idx] - v, ys[idx] + 2, ys[idx] - 2, d, v * idx, ys[idx] + 5, ys[idx] + 10].filter(n => n >= 0 && n !== ys[idx]);
        const wrongY = wands[0];
        const pts = xs.map((x, i) => ({ x, y: i === idx ? wrongY : ys[i], r: 3 }));
        const yStep = v <= 5 ? 5 : 10;
        const yMax = Math.ceil((d + 5) / yStep) * yStep;
        const yTicks = [];
        for (let t = yStep; t <= yMax - yStep; t += yStep) yTicks.push(t);
        return {
          question: `출발 지점에서 목적지까지의 거리는 $${d}$km이고 한 시간에 $${v}$km씩 이동합니다. $x$시간 후 목적지까지 남은 거리를 $y$km라 할 때, $x$의 값이 $0$, $1$, $2$, $3$, $4$, $5$인 경우를 좌표평면 위에 나타낸 것입니다. 그래프에서 잘못 찍힌 점의 바른 $y$좌표를 구하세요.`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [0, 6], yRange: [0, yMax],
              grid: { xStep: 1, yStep },
              axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
              ticks: { x: [1, 2, 3, 4, 5], y: yTicks },
              points: pts
            }
          },
          answer: ys[idx],
          solution: `$x$시간 동안 이동한 거리는 $${v}x$km이므로 남은 거리는 $y=${d}-${v}x$이다. $x=${idx}$일 때 $y=${d}-${v}\\times ${idx}=${ys[idx]}$이므로 바른 $y$좌표는 $${ys[idx]}$이다.`
        };
      }
      const step = R.pick([2, 3, 4]);
      const xs = [1, 2, 3, 4, 5, 6].map(k => k * step);
      const ys = xs.map(() => R.int(-3, 4));
      let d1 = ys.slice(), d2 = ys.slice(), d3 = ys.slice(), d4 = ys.slice();
      d1[1] = d1[1] >= 4 ? d1[1] - 2 : d1[1] + 2;
      d2[3] = d2[3] <= -3 ? d2[3] + 2 : d2[3] - 2;
      d3[4] = d3[4] >= 3 ? d3[4] - 3 : d3[4] + 2;
      d4 = ys.slice().reverse();
      if (d4.every((v, i) => v === ys[i])) d4[0] = d4[0] >= 4 ? d4[0] - 1 : d4[0] + 1;
      const cand = [ys, d1, d2, d3, d4];
      const order = R.shuffle([0, 1, 2, 3, 4]);
      const ans = order.indexOf(0) + 1;
      const panels = order.map((ci, pi) => ({
        title: labels[pi],
        xRange: [0, step * 7], yRange: [-4, 5],
        grid: { xStep: step, yStep: 1 },
        axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
        ticks: { x: [step * 2, step * 4, step * 6], y: [-2, 2, 4] },
        points: xs.map((x, i) => ({ x, y: cand[ci][i], r: 2.5 }))
      }));
      const pairs = xs.map((x, i) => `(${x}, ${ys[i]})`).join(', ');
      return {
        question: `시각이 $x$시일 때의 기온이 $y^\\circ$C인 순서쌍 $(x, y)$가 다음과 같을 때, 두 변수 $x$, $y$ 사이의 관계를 바르게 나타낸 그래프를 고르세요.\n$${pairs}$`,
        figure: { tool: 'drawCoordPlaneK12', input: { panels, columns: 3 } },
        choices: labels,
        answer: ans,
        solution: `주어진 순서쌍 $${pairs}$을 좌표로 하는 점을 좌표평면 위에 바르게 나타낸 것은 ${labels[ans - 1]}이다.`
      };
    }
  });

  T.push({
    id: 'c2m1coordn122',
    gen(R) {
      const shapes = [
        { pts: [[0, 0], [4, 4]], desc: '일정하게 증가한다' },
        { pts: [[0, 0], [1, 2.4], [2, 3.3], [3, 3.8], [4, 4]], desc: '처음에는 빠르게 증가하다가 점점 느리게 증가한다' },
        { pts: [[0, 0], [1, 0.2], [2, 0.7], [3, 1.6], [4, 4]], desc: '처음에는 느리게 증가하다가 점점 빠르게 증가한다' },
        { pts: [[0, 0], [1.5, 2], [2.7, 2], [4, 4]], desc: '증가하다가 일정 시간 동안 변하지 않은 후 다시 증가한다' },
        { pts: [[0, 4], [4, 0]], desc: '일정하게 감소한다' },
        { pts: [[0, 3], [4, 3]], desc: '변하지 않고 일정하게 유지된다' },
        { pts: [[0, 0], [2, 3.6], [4, 0]], desc: '일정하게 증가하다가 다시 감소하여 $0$이 된다' },
        { pts: [[0, 3.8], [1, 1.6], [2, 0.7], [3, 0.3], [4, 0.1]], desc: '처음에는 빠르게 감소하다가 점점 느리게 감소한다' }
      ];
      const subjects = [
        ['집에서 출발하여 도서관까지 갈 때, 걸린 시간 $x$와 이동한 거리 $y$', '걸린 시간 $x$', '이동한 거리 $y$'],
        ['신제품 출시 후 경과 시간 $x$에 따른 누적 판매량 $y$', '경과 시간 $x$', '누적 판매량 $y$'],
        ['빈 물통에 물을 넣거나 뺄 때, 경과 시간 $x$에 따른 물의 높이 $y$', '경과 시간 $x$', '물의 높이 $y$'],
        ['자동차를 타고 이동할 때, 경과 시간 $x$에 따른 자동차의 속력 $y$', '경과 시간 $x$', '자동차의 속력 $y$'],
        ['기구를 타고 올라갈 때, 경과 시간 $x$에 따른 지면으로부터의 높이 $y$', '경과 시간 $x$', '지면으로부터의 높이 $y$'],
        ['식물을 관찰할 때, 경과 시간 $x$에 따른 변화량 $y$', '경과 시간 $x$', '변화량 $y$'],
        ['휴대 전화를 사용할 때, 경과 시간 $x$에 따른 배터리 잔량 $y$', '경과 시간 $x$', '배터리 잔량 $y$'],
        ['물을 가열하거나 식힐 때, 경과 시간 $x$에 따른 물의 온도 $y$', '경과 시간 $x$', '물의 온도 $y$']
      ];
      const labels = ['①', '②', '③', '④', '⑤'];
      const sub = R.pick(subjects);
      const tIdx = R.int(0, shapes.length - 1);
      const others = R.sample([0, 1, 2, 3, 4, 5, 6, 7].filter(i => i !== tIdx), 4);
      const order = R.shuffle([tIdx, ...others]);
      const ans = order.indexOf(tIdx) + 1;
      const panels = order.map((si, pi) => ({
        title: labels[pi],
        xRange: [0, 4.5], yRange: [0, 4.5],
        axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
        polylines: [{ points: shapes[si].pts, strokeWidth: 2 }]
      }));
      return {
        question: `${sub[0]} 사이의 관계를 나타낸 그래프로 알맞은 것을 고르세요. 단, ${H.m(sub[1], '이가')} 증가할 때 ${H.m(sub[2], '은는')} ${shapes[tIdx].desc}.`,
        figure: { tool: 'drawCoordPlaneK12', input: { panels, columns: 3 } },
        choices: labels,
        answer: ans,
        solution: `${H.m(sub[1], '이가')} 증가할 때 ${H.m(sub[2], '이가')} ${shapes[tIdx].desc}는 조건에 알맞은 그래프는 ${labels[ans - 1]}이다.`
      };
    }
  });

  T.push({
    id: 'c2m1coordn123',
    gen(R) {
      const mode = R.int(0, 3);
      if (mode === 0) {
        const act = R.pick(['자전거를 탔을', '달리기를 했을', '수영을 했을', '줄넘기를 했을']);
        const r1 = R.int(1, 3) * 5;
        const r2 = R.int(4, 7) * 5;
        const y20 = 20 * r1;
        const y40 = y20 + 20 * r2;
        const y60 = y40 + 20 * r1;
        const askIndex = R.int(1, 3);
        const askX = askIndex * 20;
        const ans = [y20, y40, y60][askIndex - 1];
        return {
          question: `다음 그림은 $x$분 동안 ${act} 때 소모되는 열량을 $y$kcal라 하고 두 변수 $x$, $y$ 사이의 관계를 그래프로 나타낸 것입니다. $${askX}$분 동안 ${act} 때 소모되는 열량은 몇 kcal인지 구하세요.`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [0, 70], yRange: [0, y60 + 100],
              grid: { xStep: 10, yStep: 100 },
              axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
              ticks: { x: [20, 40, 60], y: [y20, y40, y60] },
              polylines: [{ points: [[0, 0], [20, y20], [40, y40], [60, y60]], strokeWidth: 2 }],
              dropLines: [{ x: 20, y: y20, toX: true, toY: true }, { x: 40, y: y40, toX: true, toY: true }, { x: 60, y: y60, toX: true, toY: true }]
            }
          },
          answer: ans,
          solution: `그래프에서 $x$좌표가 $${askX}$인 점의 좌표는 $(${askX}, ${ans})$이므로 $${askX}$분 동안 소모되는 열량은 $${ans}$kcal이다.`
        };
      }
      if (mode === 1) {
        const place = R.pick(['도서관', '박물관', '수영장', '서점', '병원', '문구점']);
        const t1 = R.int(2, 6) * 5;
        const stay = R.int(4, 12) * 5;
        const t2 = t1 + stay;
        const back = R.int(2, 6) * 5;
        const t3 = t2 + back;
        const dist = R.int(2, 9) * 100;
        const sub = R.int(0, 2);
        const qList = [
          `집에서 출발하여 ${place}에 도착할 때까지 걸린 시간은 몇 분인지 구하세요.`,
          `${place}에 머문 시간은 몇 분인지 구하세요.`,
          `${place}에서 출발하여 집으로 돌아오는 데 걸린 시간은 몇 분인지 구하세요.`
        ];
        const ans = [t1, stay, back][sub];
        const solList = [
          `$x$의 값이 $0$에서 $${t1}$까지 증가할 때 $y$의 값이 $${dist}$이 되므로 ${place}에 도착할 때까지 걸린 시간은 $${t1}$분이다.`,
          `$x$의 값이 $${t1}$에서 $${t2}$까지 증가할 때 거리가 $${dist}$m로 일정하므로 ${place}에 머문 시간은 $${t2}-${t1}=${stay}$(분)이다.`,
          `$x$의 값이 $${t2}$에서 $${t3}$까지 증가할 때 $y$의 값이 $${dist}$에서 $0$까지 감소하므로 돌아오는 데 걸린 시간은 $${t3}-${t2}=${back}$(분)이다.`
        ];
        return {
          question: `다음 그림은 집에서 거리가 $${dist}$m인 ${place}에 다녀왔을 때, 집에서 출발한 지 $x$분 후 집으로부터의 거리를 $y$m라 하고 두 변수 $x$, $y$ 사이의 관계를 나타낸 그래프입니다. ${qList[sub]}`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [0, t3 + 15], yRange: [0, dist + 200],
              axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
              ticks: { x: [t1, t2, t3], y: [dist] },
              polylines: [{ points: [[0, 0], [t1, dist], [t2, dist], [t3, 0]], strokeWidth: 2 }],
              dropLines: [{ x: t1, y: dist, toX: true, toY: true }, { x: t2, y: dist, toX: true, toY: false }]
            }
          },
          answer: ans,
          solution: solList[sub]
        };
      }
      if (mode === 2) {
        const unit = R.int(2, 5) * 10;
        const t1 = R.int(2, 4);
        const t2 = t1 + R.int(2, 5);
        const t3 = t2 + R.int(2, 4);
        const sec = R.int(0, 2);
        const sName = ['A', 'B', 'C'][sec];
        const ans = [t1, t2 - t1, t3 - t2][sec];
        return {
          question: `다음은 시간에 따른 이동 거리를 나타낸 그래프입니다. $x$초일 때의 이동 거리를 $y$m라 할 때, 구간 ${H.m(sName, '을를')} 이동하는 데 걸린 시간은 몇 초인지 구하세요. (단, 구간 A는 $0$m~$${unit}$m, 구간 B는 $${unit}$m~$${unit * 2}$m, 구간 C는 $${unit * 2}$m~$${unit * 3}$m입니다.)`,
          figure: {
            tool: 'drawCoordPlaneK12',
            input: {
              xRange: [0, t3 + 1], yRange: [0, unit * 3 + unit],
              grid: { xStep: 1, yStep: unit },
              axes: { xLabel: 'x(초)', yLabel: 'y(m)', showOrigin: true },
              ticks: { x: [t1, t2, t3], y: [unit, unit * 2, unit * 3] },
              polylines: [{ points: [[0, 0], [t1, unit], [t2, unit * 2], [t3, unit * 3]], strokeWidth: 2 }],
              dropLines: [{ x: t1, y: unit, toX: true, toY: true }, { x: t2, y: unit * 2, toX: true, toY: true }, { x: t3, y: unit * 3, toX: true, toY: true }]
            }
          },
          answer: ans,
          solution: `구간 ${sName}을 이동한 시간은 그래프에서 $${ans}$초이다.`
        };
      }
      const u = R.int(1, 4) * 5;
      const t1 = R.int(2, 5);
      const t2 = t1 + R.int(3, 6);
      const t3 = t2 + R.int(2, 4);
      const t4 = t3 + R.int(2, 4);
      const h1 = u * 2;
      const h2 = u * 3;
      const h3 = u * 4;
      const askHeight = R.int(0, 1) === 0;
      const ans = askHeight ? h1 : t2 - t1;
      return {
        question: `높이가 $${h3}$cm인 수조에 물을 채우려고 합니다. 경과 시간 $x$분에 따른 물의 높이를 $y$cm라 할 때, 두 변수 $x$, $y$ 사이의 관계를 그래프로 나타내면 다음 그림과 같습니다. ${askHeight ? `경과 시간 $${t1}$분부터 $${t2}$분까지 일정하게 유지되는 물의 높이는 몇 cm인지 구하세요.` : `물의 높이가 $${h1}$cm로 일정하게 유지된 시간은 몇 분 동안인지 구하세요.`}`,
        figure: {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, t4 + 2], yRange: [0, h3 + u],
            grid: { xStep: 2, yStep: u },
            axes: { xLabel: 'x(분)', yLabel: 'y(cm)', showOrigin: true },
            ticks: { x: [t1, t2, t3, t4], y: [u, h1, h2, h3] },
            polylines: [{ points: [[0, 0], [t1, h1], [t2, h1], [t3, h2], [t4, h3]], strokeWidth: 2 }],
            dropLines: [{ x: t1, y: h1, toX: true, toY: true }, { x: t2, y: h1, toX: true, toY: false }, { x: t4, y: h3, toX: true, toY: true }]
          }
        },
        answer: ans,
        solution: askHeight
          ? `경과 시간 $${t1}$분부터 $${t2}$분까지 물의 높이는 $${h1}$cm로 일정하다.`
          : `경과 시간 $${t1}$분부터 $${t2}$분까지 물의 높이가 $${h1}$cm로 일정하므로 유지된 시간은 $${t2}-${t1}=${t2 - t1}$(분)이다.`
      };
    }
  });

  ;

  return {
    unit: 'm1_coord',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["c2m1coordn123"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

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

  const NAMES = ['민수', '지영', '현우', '수진', '태호', '서연', '준호', '유진', '동현', '하은'];

  const SC_MOVE = [
    ['집에서 학교까지 걸어갈', '이동 거리 $y$m라', [
      ['일정한 속력으로 쉬지 않고 걸어간', 'a'],
      ['걸어가다가 도중에 문구점에 들러 잠시 머문 뒤 다시 걸어간', 'b'],
      ['걸어가다가 준비물을 두고 와서 집으로 되돌아갔다가 다시 학교로 간', 'c'],
      ['처음에는 천천히 걷다가 점점 빠르게 뛰어간', 'd'],
      ['처음에는 빠르게 뛰어가다가 힘들어서 점점 천천히 걸어간', 'e']
    ]],
    ['도서관까지 자전거를 타고 갈', '이동 거리 $y$m라', [
      ['일정한 속력으로 페달을 밟아 이동한', 'a'],
      ['가다가 신호등 앞에서 잠시 멈추어 기다린 뒤 다시 출발한', 'b'],
      ['가다가 모자를 떨어뜨려 출발 지점으로 돌아갔다가 다시 출발한', 'c'],
      ['처음에는 천천히 출발하여 속력을 점점 높인', 'd'],
      ['처음에는 빠르게 달리다가 오르막길에서 속력이 점점 줄어든', 'e']
    ]],
    ['산책로를 따라 공원까지 달릴', '이동 거리 $y$m라', [
      ['처음부터 끝까지 일정한 속력으로 달린', 'a'],
      ['달리다가 벤치에서 잠시 쉬었다가 다시 달린', 'b'],
      ['달리다가 출발선으로 되돌아와 물병을 챙겨 다시 달린', 'c'],
      ['천천히 몸을 풀며 걷다가 점점 속력을 높여 달린', 'd'],
      ['전력으로 출발했다가 지쳐서 점점 느리게 달린', 'e']
    ]]
  ];

  const SC_CHANGE = [
    ['경과 시간 $x$분', '기온 $y^{\\circ}C$'],
    ['경과 시간 $x$초', '물체의 속력 초속 $y$ m'],
    ['경과 시간 $x$분', '소리의 크기 $y$dB'],
    ['경과 시간 $x$시간', '강수량 $y$mm'],
    ['경과 시간 $x$분', '배터리 충전량 $y\\%$']
  ];

  const SC_TRIP = [
    ['대전', '기차'],
    ['부산', '고속열차'],
    ['춘천', '버스'],
    ['강릉', '자동차'],
    ['수원', '전철'],
    ['전주', '고속버스']
  ];

  T.push({
    id: 'h5coord01',
    gen(R) {
      const mode = R.int(0, 2);
      const makePt = (type) => {
        const a = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15]);
        const b = R.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 14, 16]);
        const useF = R.int(0, 3) === 0;
        const ax = useF ? H.frac(a, R.pick([2, 3, 5])) : String(a);
        const by = useF ? H.frac(b, R.pick([2, 3, 5])) : String(b);
        if (type === 1) return `\\left(${ax},\\;${by}\\right)`;
        if (type === 2) return `\\left(-${ax},\\;${by}\\right)`;
        if (type === 3) return `\\left(-${ax},\\;-${by}\\right)`;
        if (type === 4) return `\\left(${ax},\\;-${by}\\right)`;
        const zMode = R.int(0, 2);
        if (zMode === 0) return `\\left(${R.int(0, 1) ? ax : '-' + ax},\\;0\\right)`;
        if (zMode === 1) return `\\left(0,\\;${R.int(0, 1) ? by : '-' + by}\\right)`;
        return `\\left(0,\\;0\\right)`;
      };

      if (mode === 0) {
        const target = R.int(0, 4);
        const correct = '$' + makePt(target) + '$';
        const otherTypes = [0, 1, 2, 3, 4].filter(t => t !== target);
        const wrongs = otherTypes.map(t => '$' + makePt(t) + '$');
        const ch = H.choices(R, correct, wrongs);
        const qName = target === 0 ? '어느 사분면에도 속하지 않는 점' : `제$${target}$사분면 위의 점`;
        const solDesc = target === 0
          ? '좌표축 위의 점은 어느 사분면에도 속하지 않는다.'
          : [
              '',
              '제$1$사분면 위의 점은 $x$좌표와 $y$좌표가 모두 양수이다.',
              '제$2$사분면 위의 점은 $x$좌표가 음수, $y$좌표가 양수이다.',
              '제$3$사분면 위의 점은 $x$좌표와 $y$좌표가 모두 음수이다.',
              '제$4$사분면 위의 점은 $x$좌표가 양수, $y$좌표가 음수이다.'
            ][target];
        return {
          question: `다음 점 중에서 ${qName}을 고르세요.`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `${solDesc} 따라서 ${qName}은 ${correct}이다.`
        };
      } else if (mode === 1) {
        const target = R.int(1, 4);
        const ans = R.int(1, 4);
        const otherTypes = [0, 1, 2, 3, 4].filter(t => t !== target);
        const pts = [];
        const add = (p) => { if (!pts.includes(p)) pts.push(p); };
        while (pts.length < ans) add('$' + makePt(target) + '$');
        while (pts.length < 6) add('$' + makePt(R.pick(otherTypes)) + '$');
        const shuffled = R.shuffle(pts);
        return {
          question: `다음 점 중에서 제$${target}$사분면 위의 점은 모두 몇 개인지 구하세요.\n${shuffled.join(', ')}`,
          answer: ans,
          solution: `제$${target}$사분면 위의 점은 ${pts.slice(0, ans).join(', ')}의 $${ans}$개이다.`
        };
      } else {
        const q = R.int(1, 4);
        const sx = (q === 1 || q === 4) ? '+' : '-';
        const sy = (q === 1 || q === 2) ? '+' : '-';
        const correct = `(가) $${sx}$, (나) $${sy}$`;
        const all = [`(가) $+$, (나) $+$`, `(가) $-$, (나) $+$`, `(가) $-$, (나) $-$`, `(가) $+$, (나) $-$`, `(가) $+$, (나) $0$`];
        const ch = H.choices(R, correct, all.filter(x => x !== correct));
        const r1 = [1, 2, 3, 4].map(k => k === q ? '(가)' : ((k === 1 || k === 4) ? '$+$' : '$-$')).join(', ');
        const r2 = [1, 2, 3, 4].map(k => k === q ? '(나)' : ((k === 1 || k === 2) ? '$+$' : '$-$')).join(', ');
        return {
          question: `좌표평면의 제$1$사분면, 제$2$사분면, 제$3$사분면, 제$4$사분면 위에 있는 점의 부호를 차례대로 나열할 때, (가), (나)에 알맞은 부호를 바르게 짝 지은 것을 고르세요.\n[ $x$좌표의 부호 ] : ${r1}\n[ $y$좌표의 부호 ] : ${r2}`,
          choices: ch.choices,
          answer: ch.answer,
          solution: `제$${q}$사분면 위의 점은 $x$좌표의 부호가 $${sx}$, $y$좌표의 부호가 $${sy}$이므로 (가)에 알맞은 부호는 $${sx}$, (나)에 알맞은 부호는 $${sy}$이다.`
        };
      }
    }
  });

  T.push({
    id: 'h5coord02',
    gen(R) {
      const mode = R.int(0, 2);
      const pts = R.sample([-4, -3, -2, -1, 1, 2, 3, 4], 4).sort((a, b) => a - b);
      const pNames = ['A', 'B', 'C', 'D'];
      const denom = R.pick([2, 3]);
      const fIdx = R.int(0, 3);
      const baseInt = pts[fIdx];
      const fNum = baseInt * denom + (baseInt >= 0 ? 1 : -1);
      const fVal = fNum / denom;

      const coords = pts.map((v, i) => (i === fIdx && mode !== 1) ? [fNum, denom] : [v, 1]);
      const tickPoints = {};
      const lines = [{ from: 'L', to: 'R' }];
      const texts = [];
      const dots = [];
      const xCenter = 200;
      const yLine = 70;
      const step = 36;

      tickPoints.L = { x: xCenter - 5.4 * step, y: yLine };
      tickPoints.R = { x: xCenter + 5.4 * step, y: yLine };
      tickPoints.AR1 = { x: xCenter + 5.4 * step - 7, y: yLine - 5 };
      tickPoints.AR2 = { x: xCenter + 5.4 * step - 7, y: yLine + 5 };
      tickPoints.AL1 = { x: xCenter - 5.4 * step + 7, y: yLine - 5 };
      tickPoints.AL2 = { x: xCenter - 5.4 * step + 7, y: yLine + 5 };
      lines.push({ from: 'R', to: 'AR1' }, { from: 'R', to: 'AR2' }, { from: 'L', to: 'AL1' }, { from: 'L', to: 'AL2' });

      for (let k = -5; k <= 5; k++) {
        const tx = xCenter + k * step;
        const tTop = 'T_' + (k + 5);
        const tBot = 'B_' + (k + 5);
        tickPoints[tTop] = { x: tx, y: yLine - 6 };
        tickPoints[tBot] = { x: tx, y: yLine + 6 };
        lines.push({ from: tTop, to: tBot });
        texts.push({ x: tx, y: yLine + 24, text: String(k) });
      }

      for (let i = 0; i < 4; i++) {
        const val = coords[i][0] / coords[i][1];
        const px = xCenter + val * step;
        const pKey = 'P_' + i;
        tickPoints[pKey] = { x: px, y: yLine };
        dots.push(pKey);
        texts.push({ x: px, y: yLine - 16, text: pNames[i] });
      }

      const fig = {
        tool: 'drawGeometryScene',
        input: {
          points: tickPoints,
          lines,
          dots,
          texts
        }
      };

      const texOf = (i) => `${pNames[i]}\\left(${H.frac(coords[i][0], coords[i][1])}\\right)`;

      if (mode === 0) {
        const badIdx = R.int(0, 3);
        const wrongVal = coords[badIdx][1] === 1
          ? H.frac(-coords[badIdx][0], 1)
          : H.frac(coords[badIdx][0] + (coords[badIdx][0] > 0 ? 2 : -2), coords[badIdx][1]);
        const correct = `$${pNames[badIdx]}\\left(${wrongVal}\\right)$`;
        const wrongs = [0, 1, 2, 3].map(i => `$${texOf(i)}$`);
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 수직선 위의 네 점 $A$, $B$, $C$, $D$의 좌표를 기호로 나타낸 것 중 옳지 않은 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `점 $${pNames[badIdx]}$의 좌표는 $${H.frac(coords[badIdx][0], coords[badIdx][1])}$이므로 바르게 나타내면 $${texOf(badIdx)}$이다.`
        };
      } else if (mode === 1) {
        const sum = pts[0] + pts[1] + pts[2] + pts[3];
        return {
          question: `다음 수직선 위의 네 점 $A$, $B$, $C$, $D$의 좌표의 합을 구하세요.`,
          figure: fig,
          answer: sum,
          solution: `네 점의 좌표는 $${texOf(0)}$, $${texOf(1)}$, $${texOf(2)}$, $${texOf(3)}$이므로 좌표의 합은 $${pts[0]}${H.sign(pts[1])}${H.sign(pts[2])}${H.sign(pts[3])}=${sum}$이다.`
        };
      } else {
        const correct = `$${texOf(fIdx)}$`;
        const otherIdxs = [0, 1, 2, 3].filter(i => i !== fIdx);
        const wrongs = [
          `$${pNames[fIdx]}\\left(${H.frac(coords[fIdx][0] + 1, coords[fIdx][1])}\\right)$`,
          `$${pNames[otherIdxs[0]]}\\left(${H.frac(-coords[otherIdxs[0]][0], 1)}\\right)$`,
          `$${pNames[otherIdxs[1]]}\\left(${H.frac(coords[otherIdxs[1]][0] + 1, 1)}\\right)$`,
          `$${pNames[otherIdxs[2]]}\\left(${H.frac(coords[otherIdxs[2]][0] - 1, 1)}\\right)$`
        ];
        const ch = H.choices(R, correct, wrongs);
        return {
          question: `다음 수직선 위의 점의 좌표를 기호로 바르게 나타낸 것을 고르세요.`,
          figure: fig,
          choices: ch.choices,
          answer: ch.answer,
          solution: `네 점의 좌표를 기호로 나타내면 각각 $${texOf(0)}$, $${texOf(1)}$, $${texOf(2)}$, $${texOf(3)}$이므로 옳은 것은 ${correct}이다.`
        };
      }
    }
  });

  T.push({
    id: 'h5coord03',
    gen(R) {
      const curvas = {
        a: [[0, 0], [4, 4]],
        b: [[0, 0], [1.4, 2], [2.6, 2], [4, 4]],
        c: [[0, 0], [1.2, 2.2], [2.2, 0], [4, 4]],
        d: [[0, 0], [1, 0.25], [2, 1], [3, 2.25], [4, 4]],
        e: [[0, 0], [1, 1.75], [2, 3], [3, 3.75], [4, 4]],
        f: [[0, 3.2], [2, 1.2], [4, 3.4]],
        g: [[0, 1.2], [2, 3.4], [4, 1.2]],
        h: [[0, 0], [2.2, 2.8], [4, 2.8]],
        i: [[0, 0], [1.3, 2.8], [2.7, 2.8], [4, 0]],
        j: [[0, 3.8], [1.5, 2.2], [2.7, 2.2], [4, 0.4]],
        k: [[0, 3.8], [1, 1.8], [2, 0.8], [3, 0.35], [4, 0.2]],
        l: [[0, 3.8], [4, 0.2]]
      };

      const subType = R.int(0, 2);
      let question, targetKey, candKeys, solText;

      if (subType === 0) {
        const sc = R.pick(SC_MOVE);
        const [desc, key] = R.pick(sc[2]);
        targetKey = key;
        candKeys = ['a', 'b', 'c', 'd', 'e'];
        question = `학생이 ${sc[0]} 때, 경과 시간 $x$분에 따른 ${sc[1]} 하자. ${desc} 학생의 그래프를 고르세요.`;
        const solMap = {
          a: '일정한 속력으로 이동하면 시간에 따라 거리가 일정하게 증가하는 직선 모양이 된다.',
          b: '도중에 멈추면 시간은 흐르지만 거리는 변하지 않으므로 수평선 구간이 나타난다.',
          c: '출발 지점으로 되돌아가면 거리가 $0$까지 줄어들었다가 다시 증가한다.',
          d: '처음에 천천히 가다가 속력을 높이면 그래프의 기울기가 점점 가팔라진다.',
          e: '처음에 빠르게 가다가 천천히 가면 그래프의 기울기가 점점 완만해진다.'
        };
        solText = solMap[key];
      } else if (subType === 1) {
        const [xName, yName] = R.pick(SC_CHANGE);
        const patterns = [
          ['처음에는 빠르게 증가하다가 점점 느리게 증가할', 'e', '빠르게 증가하다가 느리게 증가하면 그래프의 기울기가 점점 완만해진다.'],
          ['처음에는 느리게 증가하다가 점점 빠르게 증가할', 'd', '느리게 증가하다가 빠르게 증가하면 그래프의 기울기가 점점 가팔라진다.'],
          ['일정하게 증가하다가 어느 순간부터 더 이상 변하지 않고 일정할', 'h', '일정하게 증가하다가 변화가 없으면 직선으로 올라가다가 수평선이 된다.'],
          ['일정하게 감소하다가 다시 일정하게 증가할', 'f', '일정하게 감소하다가 증가하면 내려가는 직선에서 올라가는 직선으로 꺾인다.'],
          ['일정하게 증가하다가 다시 일정하게 감소할', 'g', '일정하게 증가하다가 감소하면 올라가는 직선에서 내려가는 직선으로 꺾인다.'],
          ['처음에는 빠르게 감소하다가 점점 느리게 감소할', 'k', '빠르게 감소하다가 느리게 감소하면 내려가는 기울기가 점점 완만해진다.'],
          ['처음부터 끝까지 일정한 비율로 감소할', 'l', '일정한 비율로 감소하면 오른쪽 아래로 향하는 직선이 된다.']
        ];
        const [pDesc, key, sText] = R.pick(patterns);
        targetKey = key;
        const pool = ['d', 'e', 'f', 'g', 'h', 'k', 'l'].filter(x => x !== key);
        candKeys = [key, ...R.sample(pool, 4)];
        question = `${xName}에 따라 ${yName}${H.josa(yName, '이가')} ${pDesc} 때, 두 변수 $x$, $y$ 사이의 관계를 나타낸 그래프로 알맞은 것을 고르세요.`;
        solText = sText;
      } else {
        const vessel = R.pick(['원기둥 모양의 수조', '직육면체 모양의 물탱크', '밑면이 일정한 기둥 모양의 수영장']);
        const wCases = [
          [
            `물이 가득 찬 ${vessel}에서 일정한 속력으로 물을 빼다가 잠시 멈춘 후 다시 일정한 속력으로 물을 뺐을 때, 경과 시간 $x$분과 수면의 높이 $y$cm 사이의 관계를 나타낸 그래프로 알맞은 것을 고르세요.`,
            'j',
            `${vessel}의 밑면의 넓이가 일정하므로 일정한 속력으로 물을 빼면 수면의 높이가 직선으로 감소하고, 멈춘 동안에는 수평선이 된다.`
          ],
          [
            `비어 있는 ${vessel}에 일정한 속력으로 물을 채우다가 잠시 멈춘 후 일정한 속력으로 물을 모두 뺐을 때, 경과 시간 $x$분과 물의 높이 $y$cm 사이의 관계를 나타낸 그래프로 알맞은 것을 고르세요.`,
            'i',
            `${vessel}의 밑면의 넓이가 일정하므로 물을 일정하게 채우면 높이가 직선으로 증가하고, 멈추면 수평선이 되며, 물을 빼면 높이가 $0$까지 직선으로 감소한다.`
          ],
          [
            `비어 있는 ${vessel}에 일정한 속력으로 물을 채우다가 도중에 잠시 멈춘 후 다시 일정한 속력으로 물을 채웠을 때, 경과 시간 $x$분과 물의 높이 $y$cm 사이의 관계를 나타낸 그래프로 알맞은 것을 고르세요.`,
            'b',
            `${vessel}의 밑면의 넓이가 일정하므로 물을 채우는 구간에서는 높이가 직선으로 증가하고, 멈춘 구간에서는 높이가 일정하게 유지된다.`
          ],
          [
            `비어 있는 ${vessel}에 일정한 속력으로 물을 가득 채운 후 더 이상 물을 넣거나 빼지 않았을 때, 경과 시간 $x$분과 물의 높이 $y$cm 사이의 관계를 나타낸 그래프로 알맞은 것을 고르세요.`,
            'h',
            `${vessel}의 밑면의 넓이가 일정하므로 가득 찰 때까지 높이가 직선으로 증가한 뒤 일정하게 유지된다.`
          ]
        ];
        const [qStr, key, sText] = R.pick(wCases);
        question = qStr;
        targetKey = key;
        candKeys = ['b', 'h', 'i', 'j', 'l'];
        solText = sText;
      }

      const shuffledKeys = R.shuffle(candKeys);
      const ansIdx = shuffledKeys.indexOf(targetKey);
      const titles = ['(가)', '(나)', '(다)', '(라)', '(마)'];
      const panels = shuffledKeys.map((k, idx) => ({
        title: titles[idx],
        xRange: [0, 4.4],
        yRange: [0, 4.4],
        axes: { xLabel: 'x', yLabel: 'y', showOrigin: true },
        polylines: [{ points: curvas[k], strokeWidth: 2 }]
      }));

      return {
        question,
        figure: {
          tool: 'drawCoordPlaneH1',
          input: { panels, columns: 3 }
        },
        choices: titles,
        answer: ansIdx + 1,
        solution: `${solText} 따라서 알맞은 그래프는 ${titles[ansIdx]}이다.`
      };
    }
  });

  ;

  T.push({
    id: 'h5coord05',
    gen(R) {
      const mode = R.int(0, 2);
      if (mode === 0) {
        const unitD = R.pick([40, 50, 60, 80, 100]);
        const t1 = R.int(2, 4);
        const t2 = t1 + R.int(2, 4);
        const t3 = 10;
        const secIdx = R.int(0, 2);
        const secName = ['A', 'B', 'C'][secIdx];
        const times = [t1, t2 - t1, t3 - t2];
        const ans = times[secIdx];
        const veh = R.pick(['자동차의', '모형 자동차의', '드론의', '로봇의', '무인 열차의', '자전거의']);
        const fig = {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, 11],
            yRange: [0, unitD * 3.3],
            grid: { xStep: 1, yStep: unitD / 2 },
            axes: { xLabel: 'x(초)', yLabel: 'y(m)', showOrigin: true },
            ticks: { x: [2, 4, 6, 8, 10], y: [unitD, unitD * 2, unitD * 3] },
            polylines: [{ points: [[0, 0], [t1, unitD], [t2, unitD * 2], [t3, unitD * 3]], strokeWidth: 2 }],
            labels: [
              { x: t1 / 2, y: unitD * 0.7, text: 'A', italic: false },
              { x: (t1 + t2) / 2, y: unitD * 1.7, text: 'B', italic: false },
              { x: (t2 + t3) / 2, y: unitD * 2.7, text: 'C', italic: false }
            ]
          }
        };
        const subRange = [`$0$m에서 $${unitD}$m까지`, `$${unitD}$m에서 $${unitD * 2}$m까지`, `$${unitD * 2}$m에서 $${unitD * 3}$m까지`];
        const subSol = [`$${t1}-0=${t1}$`, `$${t2}-${t1}=${t2 - t1}$`, `$${t3}-${t2}=${t3 - t2}$`][secIdx];
        return {
          question: `다음은 시간에 따른 ${veh} 이동 거리를 나타낸 그래프입니다. $x$초일 때의 이동 거리를 $y$m라 할 때, 구간 $${secName}$를 이동하는 데 걸린 시간은 몇 초인지 구하세요. (단, 이동 거리가 구간 $A$는 ${subRange[0]}, 구간 $B$는 ${subRange[1]}, 구간 $C$는 ${subRange[2]}입니다.)`,
          figure: fig,
          answer: ans,
          solution: `구간 $${secName}$인 ${subRange[secIdx]}를 이동하는 데 걸린 시간은 ${subSol}(초)이다.`
        };
      } else if (mode === 1) {
        const who = R.pick(NAMES);
        const whoJ = who + H.josa(who, '이가');
        const [dest, veh] = R.pick(SC_TRIP);
        const vehJ = veh + H.josa(veh, '을를');
        const yStep = R.pick([2, 3, 4, 5, 8]);
        const y1 = yStep * 2;
        const y2 = yStep * 4;
        const y3 = yStep * 5;
        const t1 = 10, t2 = 15, t3 = 25, t4 = 30, t5 = 40;
        const pts = [[0, 0], [t1, y1], [t2, y1], [t3, y2], [t4, y2], [t5, y3]];
        const askIdx = R.int(0, 2);
        const askT = [t1, t3, t5][askIdx];
        const ans = [y1, y2, y3][askIdx];
        const fig = {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, 45],
            yRange: [0, y3 * 1.15],
            grid: { xStep: 5, yStep: yStep },
            axes: { xLabel: 'x(분)', yLabel: 'y(km)', showOrigin: true },
            ticks: { x: [10, 15, 25, 30, 40], y: [y1, y2, y3] },
            polylines: [{ points: pts, strokeWidth: 2 }],
            dropLines: [
              { x: t1, y: y1, toX: true, toY: true },
              { x: t3, y: y2, toX: true, toY: true },
              { x: t5, y: y3, toX: true, toY: true }
            ]
          }
        };
        return {
          question: `다음 그래프는 ${whoJ} 집에서 출발하여 $${y3}$km 떨어진 ${dest}까지 ${vehJ} 타고 갈 때, ${who}의 이동 시간 $x$분과 이동 거리 $y$km 사이의 관계를 나타낸 것입니다. ${whoJ} 집에서 출발하여 $${askT}$분 동안 이동한 거리는 몇 km인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `그래프에서 $x=${askT}$일 때 $y=${ans}$이므로 출발하여 $${askT}$분 동안 이동한 거리는 $${ans}$km이다.`
        };
      } else {
        const who = R.pick(NAMES);
        const whoJ = who + H.josa(who, '이가');
        const [dest, veh] = R.pick(SC_TRIP);
        const vehJ = veh + H.josa(veh, '을를');
        const speedPer5 = R.pick([3, 4, 5, 6, 8, 10]);
        const totT = R.pick([30, 40, 50, 60]);
        const totD = (totT / 5) * speedPer5;
        const askT = R.pick([10, 15, 20, 25]);
        const ans = (askT / 5) * speedPer5;
        const fig = {
          tool: 'drawCoordPlaneK12',
          input: {
            xRange: [0, totT + 6],
            yRange: [0, totD * 1.15],
            grid: { xStep: 10, yStep: speedPer5 * 2 },
            axes: { xLabel: 'x(분)', yLabel: 'y(km)', showOrigin: true },
            ticks: { x: [10, 20, totT], y: [speedPer5 * 2, speedPer5 * 4, totD] },
            polylines: [{ points: [[0, 0], [totT, totD]], strokeWidth: 2 }],
            dropLines: [{ x: totT, y: totD, toX: true, toY: true }]
          }
        };
        return {
          question: `다음 그래프는 ${whoJ} 집에서 출발하여 $${totD}$km 떨어진 ${dest}까지 ${vehJ} 타고 일정한 속력으로 갈 때, ${who}의 이동 시간 $x$분과 이동 거리 $y$km 사이의 관계를 나타낸 것입니다. ${whoJ} 집에서 출발하여 $${askT}$분 동안 이동한 거리는 몇 km인지 구하세요.`,
          figure: fig,
          answer: ans,
          solution: `$${totT}$분 동안 $${totD}$km를 일정한 속력으로 이동하였으므로 $${askT}$분 동안 이동한 거리는 $\\frac{${totD}}{${totT}}\\times ${askT}=${ans}$(km)이다.`
        };
      }
    }
  });

  ;

  ;

  return {
    unit: 'm1_coord',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return t.gen(H.rng(seed));
    }
  };
})(H));

})(REG, H);
})(REGISTER, H);

})((function (R) { const ok = new Set(["h5coord01","h5coord02","h5coord03","h5coord05"]); return (g) => { g.types = g.types.filter((t) => ok.has(t.id)); if (g.types.length) R(g); }; })(REGISTER), H);

