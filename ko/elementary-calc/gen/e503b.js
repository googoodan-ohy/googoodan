// ---- e503b
if(!CALLS['e503b']){CALLS['e503b']=1;try{
REGISTER((function (H) {
  const T = [];

  function fStr(w, n, d) {
    return (w ? w + ' ' : '') + n + '/' + d;
  }

  function fTex(w, n, d) {
    return (w ? w : '') + '\\frac{' + n + '}{' + d + '}';
  }

  // Type 1: Page 1 - 분수를 통분하여 두 분수의 크기를 비교하기
  T.push({
    id: 'e503b01',
    name: '통분하여 두 분수의 크기 비교하기',
    pages: [1],
    level: 1,
    gen(R) {
      const denPairs = [
        [3, 5], [4, 5], [6, 18], [7, 2], [8, 4], [9, 15], [10, 15], [12, 3],
        [3, 4], [4, 6], [5, 10], [6, 9], [8, 12], [6, 8], [5, 6], [4, 7],
        [3, 8], [5, 8], [7, 14], [9, 12]
      ];
      let d1, d2, n1, n2, L, tn1, tn2;
      while (true) {
        const pair = R.pick(denPairs);
        if (R.int(0, 1) === 0) { d1 = pair[0]; d2 = pair[1]; }
        else { d1 = pair[1]; d2 = pair[0]; }
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (H.gcd(n1, d1) !== 1 && d1 > 6) n1 = 1;
        if (H.gcd(n2, d2) !== 1 && d2 > 6) n2 = 1;
        if (n1 * d2 !== n2 * d1) break;
      }
      L = H.lcm(d1, d2);
      tn1 = n1 * (L / d1);
      tn2 = n2 * (L / d2);
      const cmp = tn1 > tn2 ? '>' : '<';
      const wcmp = tn1 > tn2 ? '<' : '>';

      const f1 = fStr(0, n1, d1);
      const f2 = fStr(0, n2, d2);
      const tf1 = fTex(0, n1, d1);
      const tf2 = fTex(0, n2, d2);

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'box',
          boxed: false,
          lines: [
            '( ' + f1 + ' , ' + f2 + ' ) -> ( [㉠]/' + L + ' , [㉡]/' + L + ' )',
            '-> ' + f1 + ' (㉢) ' + f2
          ]
        }
      };

      const correct = '$' + tn1 + '$, $' + tn2 + '$, $' + cmp + '$';
      const wrongs = [
        '$' + tn1 + '$, $' + tn2 + '$, $' + wcmp + '$',
        '$' + tn2 + '$, $' + tn1 + '$, $' + cmp + '$',
        '$' + tn2 + '$, $' + tn1 + '$, $' + wcmp + '$',
        '$' + n1 + '$, $' + n2 + '$, $' + cmp + '$',
        '$' + (tn1 + 1) + '$, $' + tn2 + '$, $' + cmp + '$',
        '$' + tn1 + '$, $' + (tn2 + 1) + '$, $' + wcmp + '$'
      ];

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 분수를 통분하여 크기를 비교하려고 합니다. ㉠, ㉡, ㉢에 알맞은 수나 기호를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + tf1 + '=' + fTex(0, tn1, L) + '$, $' + tf2 + '=' + fTex(0, tn2, L) + '$이므로 $' + tf1 + cmp + tf2 + '$이다.'
      };
    }
  });

  // Type 2: Page 2 - 진분수의 크기 비교
  T.push({
    id: 'e503b02',
    name: '분모가 다른 진분수의 크기 비교',
    pages: [2],
    level: 2,
    gen(R) {
      const denPairs = [
        [3, 7], [4, 8], [5, 7], [6, 5], [8, 10], [9, 8], [10, 14],
        [12, 20], [14, 21], [15, 9], [16, 8], [18, 24], [20, 15],
        [4, 6], [6, 9], [8, 12], [9, 12], [6, 10]
      ];

      function makePair(allowEq) {
        while (true) {
          const p = R.pick(denPairs);
          const d1 = R.int(0, 1) ? p[0] : p[1];
          const d2 = d1 === p[0] ? p[1] : p[0];
          const n1 = R.int(1, d1 - 1);
          const n2 = R.int(1, d2 - 1);
          if (!allowEq && n1 * d2 === n2 * d1) continue;
          return { n1, d1, n2, d2 };
        }
      }

      const items = [];
      const used = new Set();
      while (items.length < 5) {
        const p = makePair(false);
        const key = p.n1 + '/' + p.d1 + ',' + p.n2 + '/' + p.d2;
        if (used.has(key)) continue;
        used.add(key);
        items.push(p);
      }

      const cPair = items[0];
      const cCmp = cPair.n1 * cPair.d2 > cPair.n2 * cPair.d1 ? '>' : '<';
      const correct = '$' + fTex(0, cPair.n1, cPair.d1) + ' ' + cCmp + ' ' + fTex(0, cPair.n2, cPair.d2) + '$';

      const wrongs = [];
      for (let i = 1; i < 5; i++) {
        const p = items[i];
        const trueCmp = p.n1 * p.d2 > p.n2 * p.d1 ? '>' : '<';
        const falseCmp = i === 4 ? '=' : (trueCmp === '>' ? '<' : '>');
        wrongs.push('$' + fTex(0, p.n1, p.d1) + ' ' + falseCmp + ' ' + fTex(0, p.n2, p.d2) + '$');
      }
      const w0Cmp = cCmp === '>' ? '<' : '>';
      wrongs.push('$' + fTex(0, cPair.n1, cPair.d1) + ' ' + w0Cmp + ' ' + fTex(0, cPair.n2, cPair.d2) + '$');

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'twoGrid',
          items: [fStr(0, cPair.n1, cPair.d1), fStr(0, cPair.n2, cPair.d2)],
          rounded: true
        }
      };

      const L = H.lcm(cPair.d1, cPair.d2);
      const tn1 = cPair.n1 * (L / cPair.d1);
      const tn2 = cPair.n2 * (L / cPair.d2);

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 분수의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '$' + fTex(0, cPair.n1, cPair.d1) + '=' + fTex(0, tn1, L) + '$, $' + fTex(0, cPair.n2, cPair.d2) + '=' + fTex(0, tn2, L) + '$이므로 ' + correct + '이다.'
      };
    }
  });

  // Type 3: Page 2 - 대분수의 크기 비교
  T.push({
    id: 'e503b03',
    name: '분모가 다른 대분수의 크기 비교',
    pages: [2],
    level: 2,
    gen(R) {
      const denPairs = [
        [5, 11], [7, 14], [9, 7], [8, 10], [12, 8], [16, 12],
        [4, 6], [6, 9], [8, 12], [6, 8], [5, 10], [9, 15], [10, 15]
      ];

      const w = R.int(1, 3);
      let d1, d2, n1, n2;
      while (true) {
        const p = R.pick(denPairs);
        d1 = R.int(0, 1) ? p[0] : p[1];
        d2 = d1 === p[0] ? p[1] : p[0];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        if (n1 * d2 !== n2 * d1) break;
      }

      const L = H.lcm(d1, d2);
      const tn1 = n1 * (L / d1);
      const tn2 = n2 * (L / d2);
      const cmp = tn1 > tn2 ? '>' : '<';
      const wcmp = tn1 > tn2 ? '<' : '>';

      const tf1 = fTex(w, n1, d1);
      const tf2 = fTex(w, n2, d2);

      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'twoGrid',
          items: [fStr(w, n1, d1), fStr(w, n2, d2)],
          rounded: true
        }
      };

      const correct = '$' + tf1 + ' ' + cmp + ' ' + tf2 + '$';
      const wrongs = [
        '$' + tf1 + ' ' + wcmp + ' ' + tf2 + '$',
        '$' + tf1 + ' = ' + tf2 + '$'
      ];

      while (wrongs.length < 5) {
        const p = R.pick(denPairs);
        const wd1 = p[0], wd2 = p[1];
        const wn1 = R.int(1, wd1 - 1), wn2 = R.int(1, wd2 - 1);
        if (wn1 * wd2 === wn2 * wd1) continue;
        const ww = R.int(1, 3);
        const wFalseCmp = wn1 * wd2 > wn2 * wd1 ? '<' : '>';
        const s = '$' + fTex(ww, wn1, wd1) + ' ' + wFalseCmp + ' ' + fTex(ww, wn2, wd2) + '$';
        if (!wrongs.includes(s) && s !== correct) wrongs.push(s);
      }

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '두 대분수의 크기를 바르게 비교한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '자연수 부분이 같으므로 진분수 부분을 통분하여 비교하면 $' + fTex(w, tn1, L) + ' ' + cmp + ' ' + fTex(w, tn2, L) + '$이므로 ' + correct + '이다.'
      };
    }
  });

  // Type 4: Page 3 - 두 분수끼리 통분하여 세 분수의 크기 비교하기
  T.push({
    id: 'e503b04',
    name: '두 분수끼리 통분하여 세 분수의 크기 비교하기',
    pages: [3],
    level: 3,
    gen(R) {
      const denSets = [
        [4, 8, 12], [9, 3, 18], [3, 4, 6], [2, 5, 10], [3, 6, 9],
        [4, 6, 12], [5, 10, 15], [6, 8, 12], [3, 5, 15], [4, 5, 10]
      ];
      let d1, d2, d3, n1, n2, n3;
      while (true) {
        const ds = R.shuffle(R.pick(denSets));
        d1 = ds[0]; d2 = ds[1]; d3 = ds[2];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        n3 = R.int(1, d3 - 1);
        const v1 = n1 / d1, v2 = n2 / d2, v3 = n3 / d3;
        if (Math.abs(v1 - v2) > 1e-6 && Math.abs(v2 - v3) > 1e-6 && Math.abs(v1 - v3) > 1e-6) break;
      }

      const L12 = H.lcm(d1, d2);
      const a1 = n1 * (L12 / d1), a2 = n2 * (L12 / d2);
      const cmp12 = a1 > a2 ? '>' : '<';

      const L23 = H.lcm(d2, d3);
      const b1 = n2 * (L23 / d2), b2 = n3 * (L23 / d3);
      const cmp23 = b1 > b2 ? '>' : '<';

      const L13 = H.lcm(d1, d3);
      const c1 = n1 * (L13 / d1), c2 = n3 * (L13 / d3);
      const cmp13 = c1 > c2 ? '>' : '<';

      const arr = [
        { n: n1, d: d1, val: n1 / d1, str: fStr(0, n1, d1), tex: '$' + fTex(0, n1, d1) + '$' },
        { n: n2, d: d2, val: n2 / d2, str: fStr(0, n2, d2), tex: '$' + fTex(0, n2, d2) + '$' },
        { n: n3, d: d3, val: n3 / d3, str: fStr(0, n3, d3), tex: '$' + fTex(0, n3, d3) + '$' }
      ];
      const sorted = arr.slice().sort((x, y) => x.val - y.val);

      const f1 = arr[0].str, f2 = arr[1].str, f3 = arr[2].str;
      const figure = {
        tool: 'drawFracDiagramE167H',
        input: {
          mode: 'box',
          boxed: true,
          align: 'left',
          lines: [
            '( ' + f1 + ' , ' + f2 + ' ) -> ( ' + a1 + '/' + L12 + ' , ' + a2 + '/' + L12 + ' ) -> ' + f1 + ' ' + cmp12 + ' ' + f2,
            '( ' + f2 + ' , ' + f3 + ' ) -> ( ' + b1 + '/' + L23 + ' , ' + b2 + '/' + L23 + ' ) -> ' + f2 + ' ' + cmp23 + ' ' + f3,
            '( ' + f1 + ' , ' + f3 + ' ) -> ( ' + c1 + '/' + L13 + ' , ' + c2 + '/' + L13 + ' ) -> ' + f1 + ' ' + cmp13 + ' ' + f3,
            '-> [㉠] < [㉡] < [㉢]'
          ]
        }
      };

      const perms = [
        [sorted[0], sorted[1], sorted[2]],
        [sorted[0], sorted[2], sorted[1]],
        [sorted[1], sorted[0], sorted[2]],
        [sorted[1], sorted[2], sorted[0]],
        [sorted[2], sorted[0], sorted[1]],
        [sorted[2], sorted[1], sorted[0]]
      ];
      const correct = perms[0].map(x => x.tex).join(', ');
      const wrongs = perms.slice(1).map(p => p.map(x => x.tex).join(', '));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세 분수의 크기를 비교한 과정입니다. ㉠, ㉡, ㉢에 알맞은 분수를 차례로 짝 지은 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 분수끼리 통분하여 비교한 결과를 종합하면 $' + fTex(0, sorted[0].n, sorted[0].d) + ' < ' + fTex(0, sorted[1].n, sorted[1].d) + ' < ' + fTex(0, sorted[2].n, sorted[2].d) + '$이다.'
      };
    }
  });

  // Type 5: Page 4 - 세 진분수의 크기를 비교하여 큰 분수부터 차례로 쓰기
  T.push({
    id: 'e503b05',
    name: '세 진분수의 크기를 비교하여 큰 분수부터 차례로 고르기',
    pages: [4],
    level: 3,
    gen(R) {
      const denSets = [
        [6, 8, 12], [7, 3, 12], [8, 10, 4], [10, 5, 20],
        [14, 10, 6], [16, 8, 24], [30, 18, 15], [4, 6, 9],
        [6, 9, 12], [5, 10, 15], [8, 12, 16], [9, 12, 18]
      ];
      let d1, d2, d3, n1, n2, n3;
      while (true) {
        const ds = R.shuffle(R.pick(denSets));
        d1 = ds[0]; d2 = ds[1]; d3 = ds[2];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        n3 = R.int(1, d3 - 1);
        const v1 = n1 / d1, v2 = n2 / d2, v3 = n3 / d3;
        if (Math.abs(v1 - v2) > 1e-6 && Math.abs(v2 - v3) > 1e-6 && Math.abs(v1 - v3) > 1e-6) break;
      }

      const arr = [
        { n: n1, d: d1, val: n1 / d1, str: fStr(0, n1, d1), tex: '$' + fTex(0, n1, d1) + '$' },
        { n: n2, d: d2, val: n2 / d2, str: fStr(0, n2, d2), tex: '$' + fTex(0, n2, d2) + '$' },
        { n: n3, d: d3, val: n3 / d3, str: fStr(0, n3, d3), tex: '$' + fTex(0, n3, d3) + '$' }
      ];
      const sorted = arr.slice().sort((x, y) => y.val - x.val);

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'fracList',
          items: [arr[0].str, arr[1].str, arr[2].str],
          cols: 3
        }
      };

      const perms = [
        [sorted[0], sorted[1], sorted[2]],
        [sorted[0], sorted[2], sorted[1]],
        [sorted[1], sorted[0], sorted[2]],
        [sorted[1], sorted[2], sorted[0]],
        [sorted[2], sorted[0], sorted[1]],
        [sorted[2], sorted[1], sorted[0]]
      ];
      const correct = perms[0].map(x => x.tex).join(', ');
      const wrongs = perms.slice(1).map(p => p.map(x => x.tex).join(', '));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세 분수의 크기를 비교하여 큰 분수부터 차례로 바르게 나열한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '두 분수씩 통분하여 크기를 비교하면 $' + fTex(0, sorted[0].n, sorted[0].d) + ' > ' + fTex(0, sorted[1].n, sorted[1].d) + ' > ' + fTex(0, sorted[2].n, sorted[2].d) + '$이므로 큰 분수부터 차례로 쓰면 ' + correct + '이다.'
      };
    }
  });

  // Type 6: Page 4 - 세 대분수의 크기를 비교하여 큰 분수부터 차례로 쓰기
  T.push({
    id: 'e503b06',
    name: '세 대분수의 크기를 비교하여 큰 분수부터 차례로 고르기',
    pages: [4],
    level: 3,
    gen(R) {
      const denSets = [
        [5, 2, 9], [3, 9, 11], [12, 15, 10], [4, 6, 8],
        [6, 8, 12], [5, 10, 15], [4, 5, 10], [6, 9, 18],
        [3, 6, 8], [4, 8, 10]
      ];
      const w = R.int(1, 2);
      let d1, d2, d3, n1, n2, n3;
      while (true) {
        const ds = R.shuffle(R.pick(denSets));
        d1 = ds[0]; d2 = ds[1]; d3 = ds[2];
        n1 = R.int(1, d1 - 1);
        n2 = R.int(1, d2 - 1);
        n3 = R.int(1, d3 - 1);
        const v1 = n1 / d1, v2 = n2 / d2, v3 = n3 / d3;
        if (Math.abs(v1 - v2) > 1e-6 && Math.abs(v2 - v3) > 1e-6 && Math.abs(v1 - v3) > 1e-6) break;
      }

      const arr = [
        { n: n1, d: d1, val: n1 / d1, str: fStr(w, n1, d1), tex: '$' + fTex(w, n1, d1) + '$' },
        { n: n2, d: d2, val: n2 / d2, str: fStr(w, n2, d2), tex: '$' + fTex(w, n2, d2) + '$' },
        { n: n3, d: d3, val: n3 / d3, str: fStr(w, n3, d3), tex: '$' + fTex(w, n3, d3) + '$' }
      ];
      const sorted = arr.slice().sort((x, y) => y.val - x.val);

      const figure = {
        tool: 'drawFracBoxE166H',
        input: {
          mode: 'fracList',
          items: [arr[0].str, arr[1].str, arr[2].str],
          cols: 3
        }
      };

      const perms = [
        [sorted[0], sorted[1], sorted[2]],
        [sorted[0], sorted[2], sorted[1]],
        [sorted[1], sorted[0], sorted[2]],
        [sorted[1], sorted[2], sorted[0]],
        [sorted[2], sorted[0], sorted[1]],
        [sorted[2], sorted[1], sorted[0]]
      ];
      const correct = perms[0].map(x => x.tex).join(', ');
      const wrongs = perms.slice(1).map(p => p.map(x => x.tex).join(', '));

      const ch = H.choices(R, correct, wrongs);
      return {
        question: '세 대분수의 크기를 비교하여 큰 분수부터 차례로 바르게 나열한 것을 고르세요.',
        figure,
        choices: ch.choices,
        answer: ch.answer,
        solution: '자연수 부분이 같으므로 진분수 부분의 크기를 비교하면 $' + fTex(w, sorted[0].n, sorted[0].d) + ' > ' + fTex(w, sorted[1].n, sorted[1].d) + ' > ' + fTex(w, sorted[2].n, sorted[2].d) + '$이다.'
      };
    }
  });

  // 로컬 보정(입력만): 긴 식 둘레 상자는 끔
  T.forEach(t => { if (t.id !== 'e503b04') return; const g = t.gen; t.gen = R => { const r = g(R); r.figure.input.boxed = false; return r; }; });
  return {
    unit: 'e503b',
    types: T,
    make(typeId, seed) {
      const t = T.find(x => x.id === typeId);
      return H.norm(t.gen(H.rng(seed)));
    }
  };
})(H));
;if(typeof NEW_TOOLS!=='undefined')Object.assign(WS,NEW_TOOLS);}catch(e){window.__err++;console.error('e503b',e)}}
