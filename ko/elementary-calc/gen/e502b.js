// ---- e502b
if(!CALLS['e502b']){CALLS['e502b']=1;try{
REGISTER((function (H) {
  const T = [];

  function primeList(n) {
    const res = [];
    let x = n;
    for (let p = 2; x > 1; p++) {
      while (x % p === 0) {
        res.push(p);
        x /= p;
      }
    }
    return res;
  }

  // Page 1: 곱셈식으로 나타낸 두 수 ㉮, ㉯의 최대공약수와 최소공배수 구하기
  // 학습지 수 범위: 소인수 2, 3, 5, 7의 곱 (3~5개), 두 수의 값 8 ~ 630
  T.push({
    id: 'e502b01',
    name: '여러 수의 곱으로 나타낸 두 수의 최대공약수와 최소공배수',
    pages: [1],
    level: 2,
    gen(R) {
      const pool = [
        [8, 28], [42, 105], [18, 24], [84, 30], [56, 16],
        [36, 60], [90, 315], [40, 60], [210, 630], [72, 90],
        [12, 28], [16, 24], [18, 30], [20, 28], [20, 30],
        [24, 36], [24, 40], [24, 60], [28, 42], [28, 70],
        [30, 42], [30, 45], [30, 70], [36, 48], [36, 54],
        [40, 56], [42, 63], [42, 70], [45, 60], [45, 75],
        [48, 72], [48, 80], [50, 75], [54, 90], [56, 84],
        [60, 84], [60, 90], [63, 105], [70, 105], [84, 126]
      ];
      const pair = R.pick(pool);
      const swap = R.int(0, 1) === 1;
      const a = swap ? pair[1] : pair[0];
      const b = swap ? pair[0] : pair[1];

      const fa = primeList(a);
      const fb = primeList(b);
      const g = H.gcd(a, b);
      const l = H.lcm(a, b);
      const fg = primeList(g);
      const fl = primeList(l);

      const lineA = '㉮ = ' + fa.join(' × ');
      const lineB = '㉯ = ' + fb.join(' × ');
      const tint = R.pick(['주황', '초록', '파랑', '노랑', '분홍', '보라']);

      const figure = {
        tool: 'drawDivBoxE160H',
        input: {
          mode: 'box',
          lines: [lineA, lineB],
          cols: 1,
          boxed: true,
          rounded: true,
          tint,
          align: 'left',
          belowLines: ['최대공약수 : [㉠]', '최소공배수 : [㉡]']
        }
      };

      const correct = '㉠ $' + g + '$, ㉡ $' + l + '$';
      const wCandidates = [
        [l, g],
        [g * 2, l],
        [g, l * 2],
        [g > 2 ? Math.floor(g / 2) : g + 2, l],
        [g, Math.floor(l / 2)],
        [g + 1, l],
        [g, l + g],
        [a, b]
      ];
      const wrongs = [];
      for (const [wg, wl] of wCandidates) {
        if (wg > 0 && wl > 0 && !(wg === g && wl === l)) {
          wrongs.push('㉠ $' + wg + '$, ㉡ $' + wl + '$');
        }
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 수 ㉮와 ㉯의 최대공약수와 최소공배수를 구하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const gExpr = fg.length > 1 ? '$' + fg.join(' \\times ') + '=' + g + '$' : '$' + g + '$';
      const lExpr = '$' + fl.join(' \\times ') + '=' + l + '$';
      const solution = '공통인 곱셈을 찾으면 최대공약수는 ' + gExpr + '이고, 최소공배수는 ' + lExpr + '이다.';

      return { question, figure, choices, answer, solution };
    }
  });

  // Page 2: 공약수로 나누어 두 수의 최대공약수와 최소공배수 구하기
  // 학습지 수 범위: 6 ~ 90 (예: (6, 8), (12, 18), (14, 42), (24, 30), (33, 11), (48, 56), (60, 84), (50, 90))
  T.push({
    id: 'e502b02',
    name: '나눗셈을 이용하여 두 수의 최대공약수와 최소공배수 구하기',
    pages: [2],
    level: 2,
    gen(R) {
      const pool = [
        [6, 8], [12, 18], [14, 42], [24, 30], [33, 11],
        [48, 56], [60, 84], [50, 90], [8, 12], [9, 15],
        [10, 15], [12, 16], [12, 20], [14, 21], [15, 25],
        [16, 24], [18, 24], [18, 27], [20, 28], [20, 30],
        [21, 35], [22, 33], [24, 32], [24, 36], [24, 40],
        [27, 45], [28, 35], [28, 42], [30, 45], [32, 40],
        [32, 48], [35, 49], [36, 48], [36, 54], [36, 60],
        [40, 60], [42, 56], [42, 70], [45, 60], [45, 75],
        [48, 64], [48, 72], [54, 72], [56, 70], [60, 72],
        [60, 90], [63, 84], [64, 80], [70, 84], [72, 90]
      ];
      const pair = R.pick(pool);
      const swap = R.int(0, 1) === 1;
      const a = swap ? pair[1] : pair[0];
      const b = swap ? pair[0] : pair[1];

      const g = H.gcd(a, b);
      const l = H.lcm(a, b);
      const qa = a / g;
      const qb = b / g;
      const fg = primeList(g);

      const figure = {
        tool: 'drawLadderE160H',
        input: {
          steps: [{ d: '', nums: [a, b] }],
          footer: ['최대공약수 : [㉠]', '최소공배수 : [㉡]'],
          boxed: true
        }
      };

      const correct = '㉠ $' + g + '$, ㉡ $' + l + '$';
      const wCandidates = [
        [l, g],
        [g, a * b],
        [g * 2, l],
        [g, l * 2],
        [g > 2 ? Math.floor(g / 2) : g + 2, l],
        [g, Math.floor(l / 2)],
        [qa, l],
        [g, g * (qa + qb)],
        [g + 2, l + g]
      ];
      const wrongs = [];
      for (const [wg, wl] of wCandidates) {
        if (wg > 0 && wl > 0 && !(wg === g && wl === l)) {
          wrongs.push('㉠ $' + wg + '$, ㉡ $' + wl + '$');
        }
      }

      const { choices, answer } = H.choices(R, correct, wrongs);
      const question = '두 수의 최대공약수와 최소공배수를 구하여 ㉠, ㉡에 알맞은 수를 차례로 짝 지은 것을 고르세요.';
      const gPart = fg.length > 1 ? '$' + fg.join(' \\times ') + '=' + g + '$' : '$' + g + '$';
      const lPart = '$' + [...fg, qa, qb].join(' \\times ') + '=' + l + '$';
      const solution = '$' + a + '$' + H.josa(a, '과와') + ' $' + b + '$의 최대공약수는 ' + gPart + '이고, 최소공배수는 ' + lPart + '이다.';

      return { question, figure, choices, answer, solution };
    }
  });

  // 로컬 보정: 수리 도구 사용
  T.forEach(t => { const g = t.gen; t.gen = R => { const r = g(R); if (r.figure && r.figure.tool === 'drawLadderE160H') r.figure.tool += 'Fix2'; return r; }; });
  return {
    unit: 'e502b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e502b',e)}}
